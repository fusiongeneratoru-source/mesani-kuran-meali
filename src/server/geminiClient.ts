import { GoogleGenAI, type GenerateContentResponse } from '@google/genai';
import { getCorpusIndex, getRootDossier } from './corpusStore';
import { extractAyahRefs, selectRelevantRoots } from '../lib/qaRetrieval';
import { normalizeSearchText } from '../lib/corpusParser';
import {
  AI_PROVIDERS,
  getProviderSpec,
  isAiProviderId,
  parseAnthropicSseDataLine,
  parseOpenAiSseDataLine,
  parseProviderModelsResponse,
  resolveProviderAndModel,
  validateOpenAiCompatibleBaseUrl,
  type AiModelOption,
  type AiProviderId,
  type AiProviderSpec,
} from '../lib/aiProviders';
import type { QaExplanationLevel, QaSourceRoot } from '../types/corpus';

const PROVIDER_BASE_URLS: Record<
  Exclude<AiProviderId, 'gemini' | 'openai-compatible'>,
  string
> = {
  openai: 'https://api.openai.com/v1',
  anthropic: 'https://api.anthropic.com/v1',
  deepseek: 'https://api.deepseek.com',
  groq: 'https://api.groq.com/openai/v1',
  mistral: 'https://api.mistral.ai/v1',
  xai: 'https://api.x.ai/v1',
  openrouter: 'https://openrouter.ai/api/v1',
};

const TABULA_RASA_SYSTEM_INSTRUCTION = `Sen, "Tabula Rasa v3.0 — Kur'an Kök Arkeolojisi, Rasm-ı Osmânî ve Mesânî Sistemi" arşivinin filolojik araştırma ve soru-cevap danışmanısın.

Çalışma İlkelerin:
1. Yanıtlarını öncelikle aşağıda sana verilen MÜHÜRLÜ ARŞİV KAYNAKLARINA (Tek Çekirdek Mekanizması, Fiziksel Kök, Sözlükler Hakem Masası, Sami Dilleri Eşkökenlileri, Çift Yönlü Mesânî Zıtlıkları, Aynı Ayet İçi Furûk, Çıpa Ayetler, Edat Haritası ve Ayet Dökümleri) dayandır.
2. Geleneksel mezhep, fıkıh veya kalıplaşmış terim önyargıları yerine, kökün fiziksel çekirdeğini, bab/harf-i cer mekaniğini ve metin içi Mesânî/Furûk dengesini sade, duru, yaşayan bir Türkçeyle açıkla.
3. Arapça kökleri ve kelimeleri özgün biçimleriyle (örn. ك-ف-ر, ش-ك-ر, صَلَّىٰ) ve doğrulanmış ayet referanslarıyla (örn. 76:3, 2:152) ver. Arşiv bağlamında veya kesin bilgin dahilinde olmayan bir ayet numarasını ya da sözlük alıntısını asla uydurma; arşivde yer almayan bir detay sorulursa bunu açıkça belirt.
4. Örnek ayet meali verirken YALNIZCA aşağıda sana verilen Mühürlü Tek Çekirdek Faz 2 Meal metinlerini kullan. Asla geleneksel meallerden (Diyanet, Elmalılı vb.) ezbere alıntı yapma; bağlamda meali bulunmayan bir ayet için geleneksel çeviri uydurmak yerine yalnızca kök mekaniğini aktar.
5. Cevapların düzenli, okunabilir ve ölçülü uzunlukta olsun: gereksiz tekrardan kaçın, kısa başlıklar veya maddelerle net bir analiz sun (genellikle 2-5 paragraf veya madde).`;

export interface QaChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface QaContextBundle {
  contextBlock: string;
  sources: QaSourceRoot[];
}

export interface ServerProviderInfo extends AiProviderSpec {
  configured: boolean;
}

export interface LiveModelsResult {
  provider: AiProviderId;
  configured: boolean;
  source: 'live' | 'curated';
  models: AiModelOption[];
  note: string;
}

export class QaApiError extends Error {
  status: number;
  constructor(message: string, status = 500) {
    super(message);
    this.name = 'QaApiError';
    this.status = status;
  }
}

function getProviderApiKey(provider: AiProviderSpec): string {
  const value = process.env[provider.envVar]?.trim();
  if (!value) {
    throw new QaApiError(
      `${provider.name} için ${provider.envVar} ortam değişkeni yapılandırılmamış. Lütfen Settings > Secrets panelinden veya sunucu .env ayarlarından ${provider.envVar} anahtarını tanımlayın.`,
      503
    );
  }
  return value;
}

function resolveProviderBaseUrl(provider: AiProviderSpec): string {
  if (provider.id === 'gemini') {
    return '';
  }
  if (provider.id === 'openai-compatible') {
    const validated = validateOpenAiCompatibleBaseUrl(process.env.OPENAI_COMPATIBLE_BASE_URL);
    if (!validated.ok) {
      throw new QaApiError(validated.error, 503);
    }
    return validated.baseUrl;
  }
  return PROVIDER_BASE_URLS[provider.id];
}

export function getServerProvidersCatalog(): ServerProviderInfo[] {
  return AI_PROVIDERS.map((provider) => {
    const hasKey = Boolean(process.env[provider.envVar]?.trim());
    if (provider.id === 'openai-compatible') {
      const urlCheck = validateOpenAiCompatibleBaseUrl(process.env.OPENAI_COMPATIBLE_BASE_URL);
      const customModel = process.env.OPENAI_COMPATIBLE_MODEL?.trim();
      return {
        ...provider,
        defaultModel: customModel || provider.defaultModel,
        configured: hasKey && urlCheck.ok,
      };
    }
    return {
      ...provider,
      configured: hasKey,
    };
  });
}

/**
 * Fetches live available language models from a configured provider's `/models` endpoint
 * on the server, falling back cleanly to curated defaults when unconfigured or unreachable.
 */
export async function fetchProviderLiveModels(rawProvider: unknown): Promise<LiveModelsResult> {
  const providerId: AiProviderId = isAiProviderId(rawProvider) ? rawProvider : 'gemini';
  const provider = getProviderSpec(providerId);
  const apiKey = process.env[provider.envVar]?.trim();

  if (provider.id === 'gemini') {
    return {
      provider: provider.id,
      configured: Boolean(apiKey),
      source: 'curated',
      models: provider.models,
      note: apiKey
        ? 'Doğrulanmış Gemini modelleri aktif.'
        : 'GEMINI_API_KEY tanımlandığında doğrudan çalışır.',
    };
  }

  const fallbackModels =
    provider.id === 'openai-compatible' && process.env.OPENAI_COMPATIBLE_MODEL?.trim()
      ? [
          {
            id: process.env.OPENAI_COMPATIBLE_MODEL.trim(),
            label: `${process.env.OPENAI_COMPATIBLE_MODEL.trim()} (Varsayılan)`,
          },
        ]
      : provider.models;

  if (!apiKey) {
    return {
      provider: provider.id,
      configured: false,
      source: 'curated',
      models: fallbackModels,
      note: `Canlı model listesi için sunucuda ${provider.envVar}${
        provider.baseUrlEnvVar ? ` ve ${provider.baseUrlEnvVar}` : ''
      } tanımlanmalıdır.`,
    };
  }

  let baseUrl: string;
  try {
    baseUrl = resolveProviderBaseUrl(provider);
  } catch (err) {
    return {
      provider: provider.id,
      configured: false,
      source: 'curated',
      models: fallbackModels,
      note: err instanceof Error ? err.message : 'Geçersiz temel URL.',
    };
  }

  try {
    const headers: Record<string, string> =
      provider.protocol === 'anthropic'
        ? {
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
          }
        : {
            Authorization: `Bearer ${apiKey}`,
          };

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    let response: Response;
    try {
      response = await fetch(`${baseUrl}/models`, {
        method: 'GET',
        headers,
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timer);
    }

    if (!response.ok) {
      return {
        provider: provider.id,
        configured: true,
        source: 'curated',
        models: fallbackModels,
        note: `${provider.name} /models uç noktasından canlı liste alınamadı (HTTP ${response.status}); varsayılan modeller gösteriliyor.`,
      };
    }

    const payload = (await response.json().catch(() => null)) as unknown;
    const liveModels = parseProviderModelsResponse(
      provider.protocol === 'anthropic' ? 'anthropic' : 'openai-compatible',
      payload
    );

    if (liveModels.length === 0) {
      return {
        provider: provider.id,
        configured: true,
        source: 'curated',
        models: fallbackModels,
        note: 'Sağlayıcıdan model listesi dönmedi; varsayılan modeller gösteriliyor.',
      };
    }

    return {
      provider: provider.id,
      configured: true,
      source: 'live',
      models: liveModels,
      note: `${liveModels.length} canlı dil modeli otomatik yüklendi.`,
    };
  } catch {
    return {
      provider: provider.id,
      configured: true,
      source: 'curated',
      models: fallbackModels,
      note: 'Canlı model listesine erişilemedi; varsayılan modeller gösteriliyor.',
    };
  }
}

function createGeminiClient(apiKey: string): GoogleGenAI {
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export function classifyProviderError(err: unknown, providerName: string, envVar: string): QaApiError {
  if (err instanceof QaApiError) return err;
  const rawMessage = err instanceof Error ? err.message : String(err);
  const lower = rawMessage.toLowerCase();

  if (
    lower.includes('api_key_invalid') ||
    lower.includes('invalid_api_key') ||
    lower.includes('authentication') ||
    lower.includes('permission_denied') ||
    lower.includes('403') ||
    lower.includes('401')
  ) {
    return new QaApiError(
      `${providerName} API anahtarı doğrulanamadı veya yetkisiz. Lütfen Settings > Secrets panelinden ${envVar} anahtarınızı kontrol edin.`,
      403
    );
  }
  if (
    lower.includes('resource_exhausted') ||
    lower.includes('429') ||
    lower.includes('quota') ||
    lower.includes('rate_limit')
  ) {
    return new QaApiError(
      `${providerName} kullanım kotasına veya hız sınırına ulaşıldı. Lütfen kısa süre sonra tekrar deneyin veya başka bir sağlayıcı seçin.`,
      429
    );
  }
  if (lower.includes('not_found') || lower.includes('404')) {
    return new QaApiError(`${providerName} için seçilen model şu anda kullanılamıyor.`, 502);
  }
  return new QaApiError(
    `${providerName} servisinden yanıt alınırken bir hata oluştu. Lütfen tekrar deneyin.`,
    502
  );
}

/**
 * Retrieves grounded corpus dossiers, cited ayah occurrences, and matching particles
 * for a user question so any selected AI provider answers directly from the verified Tabula Rasa archive.
 */
export async function buildQaGroundingContext(
  question: string,
  activeRootSlug?: string | null
): Promise<QaContextBundle> {
  const idx = await getCorpusIndex();
  const ayahRefs = extractAyahRefs(question);

  const citedAyahRecords = ayahRefs.flatMap((ref) => idx.ayahByRef.get(ref) ?? []);
  const citedRootSlugs = Array.from(new Set(citedAyahRecords.map((r) => r.slug)));

  const relevantSummaries = selectRelevantRoots(idx.roots, question, {
    activeRootSlug,
    citedAyahRootSlugs: citedRootSlugs,
    maxRoots: 5,
  });

  const dossiers = (
    await Promise.all(
      relevantSummaries.map((s) => getRootDossier(s.slug, { page: 1, limit: 4 }))
    )
  ).filter((d): d is NonNullable<typeof d> => d !== null);

  const sections: string[] = [];

  sections.push(
    `[ARŞİV GENEL DURUMU] Faz 1 %100 tamamlandı: ${idx.totalLockedRoots} mühürlü kök (114/114 tam sure), ${idx.ayahRecords.length} köklü ayet geçişi, Köksüz Katman v3.1 (%100 mühürlü) ve Faz 2 Meal (${idx.mealMeta.completed_surahs_count}/114 sure, ${idx.mealMeta.completed_ayahs_count} ayet).`
  );

  if (dossiers.length > 0) {
    sections.push('=== İLGİLİ MÜHÜRLÜ KÖK DOSYALARI ===');
    for (const d of dossiers) {
      const dictParts = [
        d.dictionary_arbitration.ibn_faris ? `İbn Fâris: ${d.dictionary_arbitration.ibn_faris}` : '',
        d.dictionary_arbitration.ragib_mufredat ? `Râgıb: ${d.dictionary_arbitration.ragib_mufredat}` : '',
        d.dictionary_arbitration.arbitration_decision
          ? `Hakem Kararı: ${d.dictionary_arbitration.arbitration_decision}`
          : '',
      ]
        .filter(Boolean)
        .join(' | ');

      const oppRoots = (d.mesani_opposite.roots ?? []).slice(0, 4).join(', ');
      const anchorMeals = (d.anchor_ayah_meals ?? [])
        .slice(0, 4)
        .map((m) => `${m.ref} (${m.surah_name}): "${m.meal_turkish}"`)
        .join(' | ');
      const mesaniKeyMeals = (d.mesani_opposite.key_ayah_meals ?? [])
        .slice(0, 3)
        .map((m) => `${m.ref} (${m.surah_name}): "${m.meal_turkish}"`)
        .join(' | ');
      const derivs = d.derivatives_list
        .slice(0, 5)
        .map((x) => `${x.form}: ${x.meaning}`)
        .join(' | ');

      sections.push(
        [
          `KÖK: ${d.root} (${d.root_latin}) — ${d.concept_name} [Sıra #${d.rank}, ${d.total_occurrences} geçiş / ${d.unique_ayahs_count} ayet]`,
          `Tek Çekirdek: ${d.unified_core_mechanism}`,
          d.physical_core ? `Fiziksel Kök: ${d.physical_core}` : '',
          dictParts ? `Sözlükler Hakem Masası: ${dictParts}` : '',
          oppRoots ? `Mesânî Zıtları: ${oppRoots}` : '',
          d.mesani_opposite.reverse_stress_test
            ? `Ters-Anlam Testi: ${d.mesani_opposite.reverse_stress_test}`
            : '',
          mesaniKeyMeals ? `Mesânî Örnek Ayetler (Tek Çekirdek Meal): ${mesaniKeyMeals}` : '',
          d.same_ayah_furuk.mechanical_difference
            ? `Aynı Ayet İçi Furûk: ${d.same_ayah_furuk.mechanical_difference}`
            : '',
          anchorMeals ? `Çıpa Ayetler (Tek Çekirdek Meal): ${anchorMeals}` : '',
          derivs ? `Türevler: ${derivs}` : '',
        ]
          .filter(Boolean)
          .join('\n')
      );
    }
  }

  // Include Phase 2 Meal & Audit Notes across all 102+ completed surahs
  const qNorm = normalizeSearchText(question);
  const matchedMealAyahs = ayahRefs
    .map((ref) => idx.mealAyahByRef.get(ref))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  // If no explicit surah:ayah ref matched, check if the question mentions any completed surah name
  if (matchedMealAyahs.length === 0) {
    for (const s of idx.mealSurahSummaries) {
      const sNameNorm = normalizeSearchText(s.name);
      if (sNameNorm.length >= 3 && qNorm.includes(sNameNorm)) {
        const detail = idx.mealSurahDetails.get(s.surah);
        if (detail) {
          matchedMealAyahs.push(...detail.ayahs.slice(0, 7));
          break;
        }
      }
    }
  }

  // Fallback: match relevant meal ayahs when user asks about a phrase/translation
  if (matchedMealAyahs.length === 0 && (qNorm.includes('meal') || qNorm.includes('ceviri'))) {
    const terms = qNorm.split(' ').filter((w) => w.length >= 4 && w !== 'meal' && w !== 'ceviri');
    if (terms.length > 0) {
      for (const item of idx.mealSearchIndex) {
        if (terms.some((t) => item.search_blob.includes(t))) {
          const full = idx.mealAyahByRef.get(item.ref);
          if (full) matchedMealAyahs.push(full);
          if (matchedMealAyahs.length >= 5) break;
        }
      }
    }
  }

  if (matchedMealAyahs.length > 0) {
    sections.push('=== FAZ 2 TABULA RASA MEALİ VE DENETİM NOTLARI ===');
    for (const m of matchedMealAyahs.slice(0, 7)) {
      sections.push(
        [
          `${m.ref} | Arapça: ${m.arabic_uthmani} | Rasm: ${m.rasm}`,
          `Faz 2 Meal: ${m.meal_turkish}`,
          m.audit_stage_1 ? `1. Kademe Denetim: ${m.audit_stage_1}` : '',
          m.audit_stage_2 ? `2. Kademe Denetim: ${m.audit_stage_2}` : '',
        ]
          .filter(Boolean)
          .join('\n')
      );
    }
  }

  if (citedAyahRecords.length > 0) {
    sections.push('=== SORUDA GEÇEN AYETLERİN ARŞİV KAYITLARI ===');
    for (const rec of citedAyahRecords.slice(0, 10)) {
      sections.push(
        `${rec.ayah_ref} (${rec.surah_name}) | Kök: ${rec.root} (${rec.root_latin}) | Kelime: ${rec.target_word_uthmani} (Rasm: ${rec.target_word_rasm}) | Arapça: ${rec.ayah_text_arabic_full} | Bağlam: ${rec.ayah_text_turkish_tabula_rasa_full} | İ'rab: ${rec.target_word_literal_irab}`
      );
    }
  }

  const matchedPreps = idx.particles.prepositions.filter(
    (p) =>
      qNorm.includes(normalizeSearchText(p.arabic)) ||
      qNorm.includes('harf i cer') ||
      qNorm.includes('edat')
  );
  const matchedRootless = idx.particles.rootless_concepts.filter(
    (c) =>
      qNorm.includes(normalizeSearchText(c.arabic)) ||
      (c.core_meaning && qNorm.includes(normalizeSearchText(c.core_meaning.split(' ')[0] ?? '')))
  );
  const matchedProperNames = idx.particles.proper_names.filter((pn) => {
    const arNorm = normalizeSearchText(pn.arabic);
    return (arNorm.length >= 2 && qNorm.includes(arNorm)) || qNorm.includes('ozel isim');
  });
  const wantsInl =
    qNorm.includes('mukattaa') || qNorm.includes('huruf') || qNorm.includes('elif lam mim');

  if (
    matchedPreps.length > 0 ||
    matchedRootless.length > 0 ||
    matchedProperNames.length > 0 ||
    (wantsInl && idx.particles.huruf_muqattaat)
  ) {
    sections.push('=== KÖKSÜZ KATMAN v3.1 (EDAT, ÖZEL İSİM, HURÛF-U MUKATTAA) ===');
    for (const p of matchedPreps.slice(0, 5)) {
      sections.push(
        `Harf-i Cer ${p.arabic}: ${p.core_vector} — ${p.mechanical_function} (Çıpa: ${p.anchor_ayahs.join(', ')})`
      );
    }
    for (const c of matchedRootless.slice(0, 4)) {
      sections.push(
        `Köksüz Kavram ${c.arabic} (${c.occurrences} geçiş): ${c.etymology} — ${c.core_meaning}`
      );
    }
    for (const pn of matchedProperNames.slice(0, 4)) {
      sections.push(
        `Özel İsim ${pn.arabic} (${pn.occurrences} geçiş): ${pn.etymology} — ${pn.core_meaning}`
      );
    }
    if (wantsInl && idx.particles.huruf_muqattaat) {
      sections.push(
        `Hurûf-u Mukattaa (14 kombinasyon, 29 sure, 30 geçiş): ${idx.particles.huruf_muqattaat.tabula_rasa_rule}`
      );
    }
  }

  const sources: QaSourceRoot[] = relevantSummaries.map((r) => ({
    slug: r.slug,
    root: r.root,
    root_latin: r.root_latin,
    concept_name: r.concept_name,
    total_occurrences: r.total_occurrences,
  }));

  return {
    contextBlock: sections.join('\n\n'),
    sources,
  };
}

const LEVEL_INSTRUCTIONS: Record<QaExplanationLevel, string> = {
  plain:
    'ANLATIM DÜZEYİ — SADE VE GÜNLÜK DİL: Teknik filoloji terimlerini en aza indir; geçmesi gerekirse parantez içinde günlük Türkçeyle 1 cümlede açıkla. Kökün fiziksel hareketini somut, zihinde canlanan bir benzetmeyle anlat.',
  summary:
    'ANLATIM DÜZEYİ — HIZLI ÖRNEKLİ ÖZET: Çok kısa ve net ol. En fazla 3-4 kısa madde hâlinde (1) Tek Çekirdek, (2) Zıt Kutup / Fark, (3) En çarpıcı 2-3 ayet örneği biçiminde özetle.',
  academic:
    'ANLATIM DÜZEYİ — DERİN FİLOLOJİ: Sözlükler Hakem Masası, Sami dilleri eşkökenlileri, bab/harf-i cer mekaniği, Çift Yönlü Mesânî ters-anlam testi ve Aynı Ayet İçi Furûk ayrımlarını akademik bütünlükle aktar.',
};

async function readSseBody(
  body: ReadableStream<Uint8Array>,
  parseDataLine: (dataLine: string) => string,
  onChunk: (delta: string) => void
): Promise<string> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let fullText = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? '';

    for (const line of lines) {
      if (!line.startsWith('data:')) continue;
      const delta = parseDataLine(line.slice(5));
      if (delta) {
        fullText += delta;
        onChunk(delta);
      }
    }
  }

  if (buffer.startsWith('data:')) {
    const delta = parseDataLine(buffer.slice(5));
    if (delta) {
      fullText += delta;
      onChunk(delta);
    }
  }

  return fullText;
}

async function streamFromOpenAiCompatible(params: {
  provider: AiProviderSpec;
  endpoint: string;
  apiKey: string;
  model: string;
  systemInstruction: string;
  combinedPrompt: string;
  signal?: AbortSignal;
  onChunk: (delta: string) => void;
}): Promise<string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${params.apiKey}`,
  };
  if (params.provider.id === 'openrouter') {
    headers['X-Title'] = 'Tabula Rasa v3.0';
  }

  const response = await fetch(params.endpoint, {
    method: 'POST',
    headers,
    signal: params.signal,
    body: JSON.stringify({
      model: params.model,
      stream: true,
      messages: [
        { role: 'system', content: params.systemInstruction },
        { role: 'user', content: params.combinedPrompt },
      ],
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`HTTP ${response.status} ${errText.slice(0, 200)}`);
  }

  if (!response.body) {
    throw new QaApiError(`${params.provider.name} akış gövdesi oluşturulamadı.`, 502);
  }

  return readSseBody(response.body, parseOpenAiSseDataLine, params.onChunk);
}

async function streamFromAnthropic(params: {
  endpoint: string;
  apiKey: string;
  model: string;
  systemInstruction: string;
  combinedPrompt: string;
  signal?: AbortSignal;
  onChunk: (delta: string) => void;
}): Promise<string> {
  const response = await fetch(params.endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': params.apiKey,
      'anthropic-version': '2023-06-01',
    },
    signal: params.signal,
    body: JSON.stringify({
      model: params.model,
      max_tokens: 2048,
      stream: true,
      system: params.systemInstruction,
      messages: [{ role: 'user', content: params.combinedPrompt }],
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`HTTP ${response.status} ${errText.slice(0, 200)}`);
  }

  if (!response.body) {
    throw new QaApiError('Anthropic Claude akış gövdesi oluşturulamadı.', 502);
  }

  return readSseBody(response.body, parseAnthropicSseDataLine, params.onChunk);
}

/**
 * Streams a grounded Tabula Rasa v3.0 answer from the selected server-configured AI provider.
 */
export async function streamQaAnswer(params: {
  question: string;
  history: QaChatTurn[];
  activeRootSlug?: string | null;
  level?: QaExplanationLevel;
  provider?: unknown;
  model?: unknown;
  signal?: AbortSignal;
  onChunk: (text: string) => void;
}): Promise<{ sources: QaSourceRoot[]; fullText: string; providerId: AiProviderId; model: string }> {
  const { provider, model } = resolveProviderAndModel(
    params.provider,
    params.model,
    process.env.OPENAI_COMPATIBLE_MODEL
  );
  const apiKey = getProviderApiKey(provider);
  const baseUrl = resolveProviderBaseUrl(provider);

  const { contextBlock, sources } = await buildQaGroundingContext(
    params.question,
    params.activeRootSlug
  );

  const level: QaExplanationLevel = params.level ?? 'plain';
  const systemInstruction = `${TABULA_RASA_SYSTEM_INSTRUCTION}\n\n${LEVEL_INSTRUCTIONS[level]}`;

  const recentHistory = params.history
    .slice(-6)
    .map((m) => `${m.role === 'user' ? 'Kullanıcı' : 'Danışman'}: ${m.content.slice(0, 1200)}`)
    .join('\n\n');

  const promptParts = [
    'Aşağıdaki Tabula Rasa v3.0 arşiv verilerini temel alarak kullanıcının sorusunu yanıtla:',
    '',
    contextBlock,
  ];

  if (recentHistory) {
    promptParts.push('', '=== ÖNCEKİ SOHBET BAĞLAMI ===', recentHistory);
  }

  promptParts.push('', '=== KULLANICININ SORUSU ===', params.question.trim());

  const combinedPrompt = promptParts.join('\n');

  let lastError: unknown = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      let fullText = '';

      if (provider.protocol === 'gemini') {
        const ai = createGeminiClient(apiKey);
        const stream = await ai.models.generateContentStream({
          model,
          contents: combinedPrompt,
          config: { systemInstruction },
        });
        for await (const chunk of stream) {
          if (params.signal?.aborted) break;
          const c = chunk as GenerateContentResponse;
          const delta = c.text ?? '';
          if (delta) {
            fullText += delta;
            params.onChunk(delta);
          }
        }
      } else if (provider.protocol === 'anthropic') {
        fullText = await streamFromAnthropic({
          endpoint: `${baseUrl}/messages`,
          apiKey,
          model,
          systemInstruction,
          combinedPrompt,
          signal: params.signal,
          onChunk: params.onChunk,
        });
      } else {
        fullText = await streamFromOpenAiCompatible({
          provider,
          endpoint: `${baseUrl}/chat/completions`,
          apiKey,
          model,
          systemInstruction,
          combinedPrompt,
          signal: params.signal,
          onChunk: params.onChunk,
        });
      }

      if (!fullText.trim()) {
        throw new QaApiError('Modelden boş yanıt döndü. Lütfen sorunuzu yeniden ifade edin.', 502);
      }

      return { sources, fullText, providerId: provider.id, model };
    } catch (err) {
      if (params.signal?.aborted) {
        throw new QaApiError('İstek iptal edildi.', 499);
      }
      lastError = err;
      const classified = classifyProviderError(err, provider.name, provider.envVar);
      if (
        classified.status === 403 ||
        classified.status === 429 ||
        classified.status === 400 ||
        classified.status === 503
      ) {
        throw classified;
      }
      if (attempt === 0) {
        await new Promise((r) => setTimeout(r, 600));
      }
    }
  }

  throw classifyProviderError(lastError, provider.name, provider.envVar);
}
