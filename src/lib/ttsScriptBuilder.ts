export type TtsEmotionId =
  | 'besmele_acilis'
  | 'yemin_vurgulu'
  | 'uyari_celal'
  | 'rahmet_mujde'
  | 'dua_yakaris'
  | 'soru_tefekkur'
  | 'kissa_anlati'
  | 'hukum_ogut';

export type TtsImpactLevel = 'normal' | 'vurgulu' | 'cok_vurucu';

export interface TtsVoiceRecommendation {
  role: 'male' | 'female';
  voice_name: string;
  alternative_voice: string;
  gender_tr: string;
  character_tr: string;
  base_style_en: string;
}

export interface TtsEmotionProfile {
  id: TtsEmotionId;
  label_tr: string;
  tone_tr: string;
  style_modifier_en: string;
  default_impact: TtsImpactLevel;
}

export interface RawMealAyahInput {
  surah: number;
  ayah: number;
  ref: string;
  meal_turkish: string;
  roots_arabic?: string[];
}

export interface RawMealSurahInput {
  surah: number;
  name: string;
  arabic_name: string;
  revelation: string;
  ayahs: RawMealAyahInput[];
}

export interface AyahTtsEntry {
  ref: string;
  surah: number;
  ayah: number;
  meal_turkish: string;
  emotion: TtsEmotionId;
  emotion_tr: string;
  impact_level: TtsImpactLevel;
  style_male: string;
  style_female: string;
  tts_text: string;
}

export interface AiStudioChunk {
  chunk_index: number;
  total_chunks: number;
  ayah_range: string;
  ayah_refs: string[];
  dominant_emotion: TtsEmotionId;
  dominant_emotion_tr: string;
  impact_level: TtsImpactLevel;
  style_male: string;
  style_female: string;
  char_count: number;
  estimated_seconds: number;
  paste_text: string;
}

export interface SurahTtsScript {
  surah: number;
  name: string;
  arabic_name: string;
  revelation: string;
  ayah_count: number;
  dominant_emotion: TtsEmotionId;
  dominant_emotion_tr: string;
  surah_style_male: string;
  surah_style_female: string;
  ai_studio_chunks: AiStudioChunk[];
  ayahs: AyahTtsEntry[];
}

export const GEMINI_38_TTS_MODEL = 'gemini-3.8-flash-tts';
export const AI_STUDIO_TTS_URL = 'https://aistudio.google.com/generate-speech?model=gemini-3.8-flash-tts';

export const RECOMMENDED_QURAN_VOICES: {
  male: TtsVoiceRecommendation;
  female: TtsVoiceRecommendation;
} = {
  male: {
    role: 'male',
    voice_name: 'Charon',
    alternative_voice: 'Orus',
    gender_tr: 'Erkek',
    character_tr:
      'Derin, vakur, pes bariton; sakin ama güçlü ağırlığa sahip, Kur\'an mealine yakışan dingin ve güven veren Türkçe okuyuş.',
    base_style_en:
      'Speak in natural, clear, dignified Istanbul Turkish with a deep, calm baritone voice suitable for solemn Quran translation narration',
  },
  female: {
    role: 'female',
    voice_name: 'Sulafat',
    alternative_voice: 'Kore',
    gender_tr: 'Kadın',
    character_tr:
      'Sıcak, duru, yumuşak orta ton; yavaş ve tefekkürlü Türkçe anlatımda çok doğal akış ve zarif ağırlık sağlar.',
    base_style_en:
      'Speak in natural, clear, warm Istanbul Turkish with a smooth, poised, serene female voice suitable for reverent Quran translation narration',
  },
};

export const TTS_EMOTION_PROFILES: Record<TtsEmotionId, TtsEmotionProfile> = {
  besmele_acilis: {
    id: 'besmele_acilis',
    label_tr: 'Huşûlu Açılış ve Besmele',
    tone_tr: 'Derin saygı, dingin başlangıç, berrak ve tane tane okuyuş',
    style_modifier_en:
      'deeply reverent, calm, unhurried opening; warm solemn dignity, crisp articulation, gentle measured pace',
    default_impact: 'vurgulu',
  },
  yemin_vurgulu: {
    id: 'yemin_vurgulu',
    label_tr: 'Kozmik Yemin ve Sarsıcı Vurgu',
    tone_tr: 'Keskin, vakur, gür ve sarsıcı odaklanma; kısa çarpıcı duraklamalar',
    style_modifier_en:
      'commanding, resonant, crisp gravitas on each oath; awe-inspiring authority, deliberate impactful pauses, never rushed',
    default_impact: 'cok_vurucu',
  },
  uyari_celal: {
    id: 'uyari_celal',
    label_tr: 'Celâl, Uyarı ve Hesap',
    tone_tr: 'Ağırbaşlı, ciddi, derin sarsıcı etki; bağırmadan yüksek ağırlık',
    style_modifier_en:
      'solemn, weighty, deeply serious gravity; firm resonant tone, deliberate slower pace, striking dramatic weight without shouting',
    default_impact: 'cok_vurucu',
  },
  rahmet_mujde: {
    id: 'rahmet_mujde',
    label_tr: 'Rahmet, Esenlik ve Müjde',
    tone_tr: 'Sıcak, ferahlatıcı, huzur veren ve gönül açıcı ton',
    style_modifier_en:
      'warm, serene, compassionate flow; comforting luminous warmth, heartfelt sincerity, peaceful gentle cadence',
    default_impact: 'normal',
  },
  dua_yakaris: {
    id: 'dua_yakaris',
    label_tr: 'Dua, Yakarış ve İçten Yöneliş',
    tone_tr: 'Alçakgönüllü, samimi, yumuşak ve kalpten yakaran ton',
    style_modifier_en:
      'humble, intimate, heartfelt supplication; soft reverent tone, sincere emotional warmth, unhurried contemplative cadence',
    default_impact: 'vurgulu',
  },
  soru_tefekkur: {
    id: 'soru_tefekkur',
    label_tr: 'Sorgulama ve Derin Tefekkür',
    tone_tr: 'Vicdana seslenen, düşündürücü, berrak soru vurgulu anlatım',
    style_modifier_en:
      'thought-provoking, reflective, piercing rhetorical inquiry; articulate upward emphasis on questions, calm persuasive depth inviting contemplation',
    default_impact: 'vurgulu',
  },
  kissa_anlati: {
    id: 'kissa_anlati',
    label_tr: 'Kıssa ve Canlı Anlatı',
    tone_tr: 'Akıcı, doğal hikâyeleme; diyaloglarda ölçülü ton geçişi',
    style_modifier_en:
      'expressive, dignified documentary storytelling; natural narrative flow, subtle tonal nuance for quoted speech, vivid yet reverent delivery',
    default_impact: 'normal',
  },
  hukum_ogut: {
    id: 'hukum_ogut',
    label_tr: 'İlke, Ölçü ve Dengeli Öğüt',
    tone_tr: 'Berrak, net, dengeli ve güven veren bilge anlatım',
    style_modifier_en:
      'clear, balanced, wise authoritative narration; crisp diction, steady dignified tempo, calm moral clarity',
    default_impact: 'normal',
  },
};

function foldTr(input: string): string {
  return input
    .replace(/[İIı]/g, 'i')
    .replace(/[Çç]/g, 'c')
    .replace(/[Ğğ]/g, 'g')
    .replace(/[Öö]/g, 'o')
    .replace(/[Şş]/g, 's')
    .replace(/[Üü]/g, 'u')
    .replace(/[Ââ]/g, 'a')
    .replace(/[Îî]/g, 'i')
    .replace(/[Ûû]/g, 'u')
    .toLowerCase();
}

const OATH_RE =
  /^(andolsun|yemin olsun|tanik olsun|sahit olsun|safa[gk]a|goklere|gunese|geceye|gunduze|incire|zeytine|zamana|asra|kaleme|yildiza|kusa|sira sira|kosup soluyan)/i;

const DUA_RE =
  /\b(rabbimiz|rabbim|ey rabbimiz|ey rabbim|bizi besleyip olgunlastiran|beni besleyip olgunlastiran|koruyup buyutenimiz|koruyup buyutenim|yalniz sana|yalniz senden|bize yol goster|dosdogru ana yola yoneltip eristir|bagisla bizi|bizi bagisla|bizi affet|bizi ortup koru|bizi esirge|bize yardim et|yanlislarimizi ortup koru|siginirim|sana yonel|bizi koru|atesin acisindan koru|atesin agir karsiligindan koru|merhamet et|bize ver|bize esenlik|gonullerimizi egriltme|sorumlu tutma|uzerimize agir bir yuk yukleme)\b/i;

const UYARI_RE =
  /\b(yaziklar olsun|agir yikim|yikim olsun|yikim|ates|alev|yakici karsilik|agir karsilik|acili karsilik|cetin karsilik|alcaltici karsilik|karsilik cukuru|ezip ufalayan|firlatilip atilacak|azap|sarsinti|sarsildiginda|yarilip acildiginda|kiyamet|hesap gunu|karsilik gunu|yargi gunu|cehennem|cahim|yakici|kavurucu|gercegi orten|yalanlayan|yalanlayip|yitim|zulum|zalim|haksizlik eden|siniri asan|kibir|buyuklen|sakinin|korkun|felaket|helak|azgin|dusman|lanet|husrana|kaybedenler|zincir|kaynar|duman|titreyerek|parcalandiginda|yarildiginda|duzlenip|utanc|ceza|hesaba cekil|bozgunculuk|cetin bir gun|yok, oyle degil)\b/i;

const RAHMET_RE =
  /\b(esenlik korusu|esenlik korulari|esenlik yurdu|esenlik olsun|esenlik|kurtulus erisi|bahce|bahceler|sarip yasatan|koruyup esirgeyen|kusatici.*esirgeme|bagislama|bagislayan|ortup koruyan|ustun iyilik|koklu iyilik|guzellik|nimet|sevinc|mujde|mujdele|huzur|selamet|ferahlik|bereket|sifa|hosnut|guzel karsilik|bol karsilik|odul|altindan irmaklar|altlarindan irmaklar|aydinlik|nur|bilincli ovgu|sukur|sukreden|iyilik yapan|korunup sakinan|kendini koruyup sakinan)\b/i;

const KISSA_RE =
  /\b(dedi ki|dediler ki|soyle dedi|soyle dediler|demisti|hani |musa|ibrahim|yusuf|nuh|firavun|meryem|isa|davud|suleyman|adem|lut|salih|hud|suayb|yunus|eyyub|zekeriya|yahya|harun|ismail|ishak|yakub|karun|calut|talut|ashab|magara)\b/i;

const STRONG_IMPACT_RE =
  /\b(hayir!|sakin!|yok, oyle degil|iste o gun|yaziklar olsun|agir yikim|tanik olsun|andolsun|suphesiz|kusku[sz]uz|kesinkes|kesinlikle|asla|elbette|ne korkunc|ne agir|ne buyuk|ne guzel|gercekten|mutlaka)\b/i;

/**
 * Classifies an ayah's Quranic tone/emotion profile and dramatic impact level
 * from its Turkish meal text, surah position, and punctuation.
 */
export function classifyAyahEmotion(ayah: RawMealAyahInput): {
  emotion: TtsEmotionId;
  impact_level: TtsImpactLevel;
} {
  const raw = ayah.meal_turkish.trim();
  const norm = foldTr(raw);

  // 1. Fatiha 1:1 (Basmala) or classic opening praise
  if (ayah.surah === 1 && ayah.ayah === 1) {
    return { emotion: 'besmele_acilis', impact_level: 'vurgulu' };
  }
  if (ayah.ayah === 1 && /^butun varligi kosulsuz sarip yasatan/.test(norm)) {
    return { emotion: 'besmele_acilis', impact_level: 'vurgulu' };
  }

  // 2. Cosmic / solemn oaths (very prominent in Makki surahs)
  if (
    OATH_RE.test(norm) ||
    (ayah.ayah <= 8 && /\b(andolsun|tanik olsun|yemin olsun)\b/.test(norm))
  ) {
    return { emotion: 'yemin_vurgulu', impact_level: 'cok_vurucu' };
  }

  // 3. Prayers and heartfelt supplications
  if (DUA_RE.test(norm)) {
    return {
      emotion: 'dua_yakaris',
      impact_level:
        raw.includes('!') || norm.includes('yalniz sana') || norm.includes('bizi affet')
          ? 'cok_vurucu'
          : 'vurgulu',
    };
  }

  // Score semantic signals so mixed ayahs pick the strongest dominant tone
  const uyariHits = (norm.match(new RegExp(UYARI_RE.source, 'gi')) ?? []).length;
  const rahmetHits = (norm.match(new RegExp(RAHMET_RE.source, 'gi')) ?? []).length;
  const kissaHits = (norm.match(new RegExp(KISSA_RE.source, 'gi')) ?? []).length;
  const hasQuote = /['"«»“”]/.test(raw) && /\b(dedi|dediler|soyledi|seslendi|haykirdi|sordu|der)\b/.test(norm);
  const hasQuestion = raw.includes('?');
  const hasExclamation = raw.includes('!');
  const hasStrongImpact = STRONG_IMPACT_RE.test(norm);

  // 4. Direct narrative / prophetic stories with dialogue
  if (hasQuote || kissaHits >= 2) {
    const impact: TtsImpactLevel =
      uyariHits >= 2 || hasStrongImpact ? 'cok_vurucu' : hasQuestion || hasExclamation ? 'vurgulu' : 'normal';
    return { emotion: 'kissa_anlati', impact_level: impact };
  }

  // 5. Rhetorical inquiry / reflection questions
  if (hasQuestion && uyariHits < 2) {
    return {
      emotion: 'soru_tefekkur',
      impact_level: hasStrongImpact || uyariHits >= 1 ? 'cok_vurucu' : 'vurgulu',
    };
  }

  // 6. Warning / accountability / eschatological awe
  if (uyariHits >= 1 && uyariHits >= rahmetHits) {
    return {
      emotion: 'uyari_celal',
      impact_level: uyariHits >= 2 || hasExclamation || hasStrongImpact ? 'cok_vurucu' : 'vurgulu',
    };
  }

  // 7. Mercy / serenity / glad tidings
  if (rahmetHits >= 1) {
    return {
      emotion: 'rahmet_mujde',
      impact_level: hasStrongImpact || rahmetHits >= 2 ? 'vurgulu' : 'normal',
    };
  }

  // 8. Narrative mention without quote
  if (kissaHits >= 1) {
    return { emotion: 'kissa_anlati', impact_level: hasExclamation ? 'vurgulu' : 'normal' };
  }

  // 9. Opening ayah of a surah with Huruf-u Muqattaat or clear opening statement
  if (ayah.ayah === 1 && raw.length <= 75) {
    return { emotion: 'besmele_acilis', impact_level: 'vurgulu' };
  }

  // 10. Default: clear, wise principles / guidance
  return {
    emotion: 'hukum_ogut',
    impact_level: hasStrongImpact ? 'vurgulu' : 'normal',
  };
}

export function buildVoiceStylePrompt(role: 'male' | 'female', emotion: TtsEmotionId): string {
  const voice = RECOMMENDED_QURAN_VOICES[role];
  const profile = TTS_EMOTION_PROFILES[emotion];
  return `${voice.base_style_en}; ${profile.style_modifier_en}.`;
}

/**
 * Formats a single verbatim Turkish ayah with subtle, dignified Gemini 3.8 Flash TTS
 * inline angle-bracket prosody tags (`<short pause>`, `<breath>`).
 * Keeps every single word of `meal_turkish` 100% intact.
 */
export function formatAyahForGemini38Tts(
  mealTurkish: string,
  emotion: TtsEmotionId,
  impact: TtsImpactLevel
): string {
  let text = mealTurkish.trim().replace(/\s+/g, ' ');
  if (!text) return '';

  // Add subtle `<short pause>` after semicolons and em-dashes for natural breath phrasing
  text = text.replace(/;\s+/g, '; <short pause> ');
  text = text.replace(/\s+—\s+/g, ' — <short pause> ');

  // Add a `<short pause>` before high-impact contrast pivots in longer ayahs
  if (text.length >= 65) {
    text = text.replace(
      /,\s+(oysa|ancak|fakat|işte o gün|işte onlar|işte bu|ne var ki|ama)\b/gi,
      ', <short pause> $1'
    );
  }

  // Add a gentle `<short pause>` after exclamation pivots inside multi-clause sentences
  text = text.replace(/!\s+(?=[A-ZÇĞİÖŞÜ])/g, '! <short pause> ');

  // Add a subtle `<breath>` ONLY on dramatic openings/climaxes so it feels natural and never overused
  if (
    impact === 'cok_vurucu' &&
    (emotion === 'yemin_vurgulu' || emotion === 'uyari_celal' || emotion === 'dua_yakaris') &&
    text.length >= 35
  ) {
    text = `<breath> ${text}`;
  }

  // Deduplicate accidental adjacent tags
  text = text.replace(/(<short pause>\s*){2,}/g, '<short pause> ');

  return text.trim();
}

function pickDominantEmotion(emotions: TtsEmotionId[]): TtsEmotionId {
  const counts = new Map<TtsEmotionId, number>();
  for (const e of emotions) {
    counts.set(e, (counts.get(e) ?? 0) + 1);
  }
  let best: TtsEmotionId = 'hukum_ogut';
  let bestCount = -1;
  for (const [e, c] of counts.entries()) {
    if (c > bestCount) {
      best = e;
      bestCount = c;
    }
  }
  return best;
}

function pickMaxImpact(impacts: TtsImpactLevel[]): TtsImpactLevel {
  if (impacts.includes('cok_vurucu')) return 'cok_vurucu';
  if (impacts.includes('vurgulu')) return 'vurgulu';
  return 'normal';
}

/**
 * Builds the complete Gemini 3.8 Flash TTS script for a surah, including:
 * - Per-ayah emotion, impact level, style prompts, and tagged TTS text
 * - Fast paste-ready AI Studio chunks (surah-based, capped at both ~5,000 chars and ~420s / 7 min
 *   so long surahs never hit Gemini Flash TTS's 8,192 input-token or ~655s audio output limits)
 */
export function buildSurahTtsScript(
  surahInput: RawMealSurahInput,
  maxChunkChars = 5000,
  maxChunkSeconds = 420
): SurahTtsScript {
  const ayahs: AyahTtsEntry[] = surahInput.ayahs.map((a) => {
    const { emotion, impact_level } = classifyAyahEmotion(a);
    const profile = TTS_EMOTION_PROFILES[emotion];
    return {
      ref: a.ref || `${surahInput.surah}:${a.ayah}`,
      surah: surahInput.surah,
      ayah: a.ayah,
      meal_turkish: a.meal_turkish.trim(),
      emotion,
      emotion_tr: profile.label_tr,
      impact_level,
      style_male: buildVoiceStylePrompt('male', emotion),
      style_female: buildVoiceStylePrompt('female', emotion),
      tts_text: formatAyahForGemini38Tts(a.meal_turkish, emotion, impact_level),
    };
  });

  // Group ayahs into fast, safe AI Studio copy-paste chunks (never split mid-ayah)
  const rawChunks: AyahTtsEntry[][] = [];
  let current: AyahTtsEntry[] = [];
  let currentChars = 0;
  let currentSpokenChars = 0;

  for (let i = 0; i < ayahs.length; i += 1) {
    const entry = ayahs[i];
    const separatorLen = current.length > 0 ? 14 : 0; // ` <long pause>\n`
    const nextChars = currentChars + separatorLen + entry.tts_text.length;
    const nextSpokenChars = currentSpokenChars + entry.meal_turkish.length;
    const nextEstimatedSecs = Math.max(
      3,
      Math.round(nextSpokenChars / 11.5 + (current.length + 1) * 0.9)
    );
    const prevEmotion = current.length > 0 ? current[current.length - 1].emotion : entry.emotion;
    const emotionShifted = current.length >= 4 && entry.emotion !== prevEmotion;

    const shouldSplit =
      current.length > 0 &&
      (nextChars > maxChunkChars ||
        nextEstimatedSecs > maxChunkSeconds ||
        (emotionShifted && currentChars >= Math.round(maxChunkChars * 0.85)));

    if (shouldSplit) {
      rawChunks.push(current);
      current = [entry];
      currentChars = entry.tts_text.length;
      currentSpokenChars = entry.meal_turkish.length;
    } else {
      current.push(entry);
      currentChars = nextChars;
      currentSpokenChars = nextSpokenChars;
    }
  }
  if (current.length > 0) {
    rawChunks.push(current);
  }

  const ai_studio_chunks: AiStudioChunk[] = rawChunks.map((group, idx) => {
    const dominant_emotion = pickDominantEmotion(group.map((g) => g.emotion));
    const impact_level = pickMaxImpact(group.map((g) => g.impact_level));
    const firstAyah = group[0].ayah;
    const lastAyah = group[group.length - 1].ayah;
    const ayah_range = firstAyah === lastAyah ? `${firstAyah}` : `${firstAyah}-${lastAyah}`;
    // Place `<long pause>` between ayahs so recitation breathes naturally and allows easy per-ayah MP3 splitting
    const paste_text = group.map((g) => g.tts_text).join(' <long pause>\n');
    // Calm Turkish Quran narration averages ~11.5 spoken chars/sec + ~0.9s per ayah pause
    const spokenChars = group.reduce((sum, g) => sum + g.meal_turkish.length, 0);
    const estimated_seconds = Math.max(3, Math.round(spokenChars / 11.5 + group.length * 0.9));

    return {
      chunk_index: idx + 1,
      total_chunks: rawChunks.length,
      ayah_range,
      ayah_refs: group.map((g) => g.ref),
      dominant_emotion,
      dominant_emotion_tr: TTS_EMOTION_PROFILES[dominant_emotion].label_tr,
      impact_level,
      style_male: buildVoiceStylePrompt('male', dominant_emotion),
      style_female: buildVoiceStylePrompt('female', dominant_emotion),
      char_count: paste_text.length,
      estimated_seconds,
      paste_text,
    };
  });

  const dominant_emotion = pickDominantEmotion(ayahs.map((a) => a.emotion));

  return {
    surah: surahInput.surah,
    name: surahInput.name,
    arabic_name: surahInput.arabic_name,
    revelation: surahInput.revelation,
    ayah_count: ayahs.length,
    dominant_emotion,
    dominant_emotion_tr: TTS_EMOTION_PROFILES[dominant_emotion].label_tr,
    surah_style_male: buildVoiceStylePrompt('male', dominant_emotion),
    surah_style_female: buildVoiceStylePrompt('female', dominant_emotion),
    ai_studio_chunks,
    ayahs,
  };
}

/**
 * Formats a SurahTtsScript into a clean copy-pasteable TXT guide for Google AI Studio.
 */
export function formatSurahScriptAsTxt(script: SurahTtsScript): string {
  const lines: string[] = [];
  const padNum = String(script.surah).padStart(3, '0');
  lines.push('================================================================================');
  lines.push(
    `SURE ${padNum}: ${script.name.toUpperCase()} (${script.arabic_name}) · ${script.ayah_count} AYET · ${script.revelation}`
  );
  lines.push(`Baskın Duygu Tonu: ${script.dominant_emotion_tr}`);
  lines.push(`AI Studio Linki  : ${AI_STUDIO_TTS_URL}`);
  lines.push(
    `Önerilen Sesler  : Erkek = ${RECOMMENDED_QURAN_VOICES.male.voice_name} (alt: ${RECOMMENDED_QURAN_VOICES.male.alternative_voice}) | Kadın = ${RECOMMENDED_QURAN_VOICES.female.voice_name} (alt: ${RECOMMENDED_QURAN_VOICES.female.alternative_voice})`
  );
  lines.push('================================================================================');
  lines.push('');

  for (const chunk of script.ai_studio_chunks) {
    lines.push(
      `--- PARÇA ${chunk.chunk_index}/${chunk.total_chunks} | Ayetler: ${script.surah}:${chunk.ayah_range} | Ton: ${chunk.dominant_emotion_tr} | Etki: ${chunk.impact_level} | ~${chunk.estimated_seconds} sn ---`
    );
    lines.push(`[STYLE - ERKEK (${RECOMMENDED_QURAN_VOICES.male.voice_name})]:`);
    lines.push(chunk.style_male);
    lines.push('');
    lines.push(`[STYLE - KADIN (${RECOMMENDED_QURAN_VOICES.female.voice_name})]:`);
    lines.push(chunk.style_female);
    lines.push('');
    lines.push('[YAPIŞTIRILACAK METİN (AI Studio Text kutusuna doğrudan yapıştırın)]:');
    lines.push(chunk.paste_text);
    lines.push('');
  }

  return lines.join('\n');
}
