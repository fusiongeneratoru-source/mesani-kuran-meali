import fs from 'node:fs/promises';
import path from 'node:path';
import {
  MUSHAF_SURAH_ORDER,
  REVELATION_SURAH_ORDER,
  getRevelationRank,
} from '../src/lib/revelationOrder';
import { canonicalArabicRoot, SURAH_NAMES } from '../src/lib/corpusParser';

interface RawMealBlock {
  block?: string;
  ayah_range?: string;
  range?: string;
  title?: string;
  theme?: string;
  summary?: string;
}

interface RawMealAyah {
  surah: number;
  ayah: number;
  ref: string;
  arabic_uthmani: string;
  rasm: string;
  roots_arabic: string[];
  meal_turkish: string;
}

interface RawMealSurahFile {
  meta: {
    surah: number;
    name: string;
    arabic_name?: string;
    name_ar?: string;
    revelation?: string;
    ayah_count: number;
    unique_roots_count?: number;
  };
  mesani_blocks?: RawMealBlock[];
  ayahs: RawMealAyah[];
}

interface LockedRootRaw {
  root_latin?: string;
  concept_name?: string;
  physical_core?: string;
  unified_core_mechanism?: string;
}

export type NuzulPhaseId =
  | 'early_meccan'
  | 'middle_meccan'
  | 'late_meccan'
  | 'early_medinan'
  | 'late_medinan';

export interface SurahTefsirProfile {
  surah: number;
  name: string;
  arabic_name: string;
  ayah_count: number;
  unique_roots_count: number;
  mushaf_rank: number;
  revelation_rank: number;
  period: 'Mekkî' | 'Medenî';
  nuzul_phase_id: NuzulPhaseId;
  nuzul_phase_label: string;
  nuzul_phase_description: string;
  mushaf_section_label: string;
  ozet_sade: string;
  standart_giris: string;
  inis_giris: string;
  mushaf_prev_surah: number | null;
  mushaf_next_surah: number | null;
  revelation_prev_surah: number | null;
  revelation_next_surah: number | null;
  first_revelation_roots_count: number;
  first_revelation_root_samples: Array<{
    root: string;
    first_ref: string;
    core_short: string;
  }>;
  signature_roots: Array<{
    root: string;
    count: number;
    core_short: string;
  }>;
  temel_ilkeler: string[];
}

const GENERIC_FUNCTION_ROOTS = new Set(
  [
    'ق-و-ل',
    'ك-و-ن',
    'أ-ل-ه',
    'ش-ي-أ',
    'ك-ل-ل',
    'ع-ن-د',
    'ق-ب-ل',
    'ب-ع-د',
    'غ-ي-ر',
    'ب-ي-ن',
    'م-ث-ل',
    'ي-و-م',
    'أ-ي-ي',
    'و-ح-د',
  ].map((r) => canonicalArabicRoot(r))
);

const PROPER_NOUN_PREFIXES = [
  'Allah',
  'Adem',
  'Âdem',
  'Nuh',
  'Nûh',
  'İbrahim',
  'İbrâhim',
  'İsmail',
  'İshak',
  'Yakup',
  'Yusuf',
  'Yûsuf',
  'Musa',
  'Mûsâ',
  'Harun',
  'Davud',
  'Süleyman',
  'İsa',
  'İsâ',
  'Meryem',
  'Firavun',
  'Kâbe',
  'İsrailoğulları',
  'Kur’an',
  'Kur\'an',
  'Mekke',
  'Medine',
  'Ayetel',
  'Talut',
  'Calut',
  'Hud',
  'Hûd',
  'Salih',
  'Sâlih',
  'Lut',
  'Lût',
  'Şuayb',
  'Eyyub',
  'Yunus',
  'Zekeriya',
  'Yahya',
  'Lokman',
  'Zülkarneyn',
  'Ashab',
  'Kureyş',
  'Seba',
  'Sebe',
  'Rum',
  'Rûm',
];

function formatHyphenRoot(raw: string): string {
  const canon = canonicalArabicRoot(raw);
  if (!canon) return raw;
  return Array.from(canon).join('-');
}

function getNuzulPhase(rank: number): {
  id: NuzulPhaseId;
  label: string;
  description: string;
} {
  if (rank <= 35) {
    return {
      id: 'early_meccan',
      label: 'Evre I · Erken Mekkî Uyanış (İniş 1–35)',
      description:
        'Kur’an’ın ilk hitap dönemidir. İnsanın varoluş kökeni, okuma ve düşünme sorumluluğu, kendini her şeye yeterli sanma yanılgısı, yoksulu gözetme, dürüstlük ve eksiksiz karşılık bilinci bu evrede yalın ve çarpıcı kök kavramlarla kurulur.',
    };
  }
  if (rank <= 68) {
    return {
      id: 'middle_meccan',
      label: 'Evre II · Orta Mekkî Kıssa, Vicdan ve Direnç (İniş 36–68)',
      description:
        'İlk uyanış çağrısına karşı toplumsal direncin büyüdüğü aşamadır. Geçmiş toplulukların ve elçilerin deneyimleri, akıl yürütme ve kanıt sorgulaması, baskı karşısında dirayet ve çelişkisiz iç bütünlük bu evrede işlenir.',
    };
  }
  if (rank <= 86) {
    return {
      id: 'late_meccan',
      label: 'Evre III · Geç Mekkî Sistematik Dünya Görüşü (İniş 69–86)',
      description:
        'Mekke döneminin olgunlaşma ve toparlanma evresidir. Doğadaki ölçü ve düzen, tarihin sürekliliği, ekonomik ve ahlaki ölçü-tartı adaleti bir bütün halinde örülerek yeni bir toplumsal aşamaya zemin hazırlanır.',
    };
  }
  if (rank <= 102) {
    return {
      id: 'early_medinan',
      label: 'Evre IV · Erken Medenî Toplumsal Sözleşme ve Ortak Düzen (İniş 87–102)',
      description:
        'Mekke’de 86 sure boyunca kurulan çekirdek kavramların artık somut bir şehir ve ortak yaşam düzenine dönüştüğü evredir. Sözleşme bilinci, paylaşım ekonomisi, aile hukuku, adil savunma ve toplumsal dayanışma ilkeleri burada açılır.',
    };
  }
  return {
    id: 'late_medinan',
    label: 'Evre V · Geç Medenî Ahlak, Hukuk ve Tamamlanma (İniş 103–114)',
    description:
      'Vahyin son olgunlaşma ve tamamlama aşamasıdır. Toplumsal ahlakın ince ayrımları, sözünde durma sorumluluğu, iç tutarlılık denetimi ve bütün mesajın son mühürlenmesi bu evrede gerçekleşir.',
  };
}

function getMushafSectionLabel(surah: number): string {
  if (surah === 1) return 'Kitabın Açılış Anahtarı (Fâtiha)';
  if (surah >= 2 && surah <= 7) return 'Kurucu Büyük Sureler Dizisi (2–7)';
  if (surah >= 8 && surah <= 16) return 'Tarihsel Yüzleşme ve Evrensel Yasa Dizisi (8–16)';
  if (surah >= 17 && surah <= 28) return 'Elçilik, Akıl ve Tarihsel Kıssa Dizisi (17–28)';
  if (surah >= 29 && surah <= 39) return 'İç Tutarlılık, Doğa Kanıtları ve Bilinç Dizisi (29–39)';
  if (surah >= 40 && surah <= 46) return 'Hâ-Mîm Sistemi ve Kanıt Bütünlüğü Dizisi (40–46)';
  if (surah >= 47 && surah <= 66) return 'Toplumsal Ahlak, Sözleşme ve Direnç Dizisi (47–66)';
  if (surah >= 67 && surah <= 77) return 'Varoluş, Sorumluluk ve Karşılık Bilinci Dizisi (67–77)';
  return 'Kısa, Vurucu Kapanış ve Öz Hatırlatma Sureleri (78–114)';
}

/**
 * Cleans markdown, technical jargon, and extracts a complete, beginner-readable core summary.
 */
function shortenCoreForBeginner(raw: string): string {
  if (!raw) return '';
  let text = raw
    .replace(/\*\*/g, '')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/__/g, '')
    .replace(/`+/g, '')
    .replace(/\([^)]*?(?:Form|Bab|H\d+|BDB|CAD|\bCAL\b|Mekâyîs|Lisân|Râgıb|İbn\s+Fâris|el-Ayn|Müfredât|v\d+\.\d+|[\u0600-\u06FF])[^)]*\)/gi, '')
    .replace(/^[؀-ۿ\-]+\s+kökü\s+(?:Mekâyîs['’]?(?:in|ten)?[^,.:;]*?(?:koruyarak|göre)\s*)?Kur['’]?an(?:'daki|daki)?\s+[^,.:;]+?(?:tamamında|geçişinde|geçişte|ayetlerde)\s*/i, '')
    .replace(/(?:İbn\s+Fâris|Râgıb(?:\s+el-İsfahânî)?|Lisânü['’]?l-Arab|Mekâyîs(?:ü['’]?l-Luga)?|el-Ayn|Müfredât)[^.:;]{0,90}?(?:göre|birleşir|çekirdeğinde|tespit ettiği|belirttiği|vurguladığı|der\s+ki|kaydeder\s+ki)[^:]*[:,]?\s*/gi, '')
    .replace(/(?:Mekâyîs(?:ü['’]?l-Luga)?|Lisânü['’]?l-Arab|Râgıb(?:\s+el-İsfahânî)?|İbn\s+Fâris|el-Ayn|Müfredât)(?:['’](?:in|ın|un|ün|e|a|ten|tan|ta|te|da|de))?\s*[:,]?\s*/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  // Prefer the first full sentence if concise
  const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);
  let chosen = sentences[0] || text;
  if (chosen.length > 185) {
    // Try splitting cleanly at semicolon or colon first
    const clause = chosen.split(/[;]/)[0]?.trim() || chosen;
    if (clause.length >= 45 && clause.length <= 185) {
      chosen = clause;
    } else {
      const cut = chosen.slice(0, 175);
      const lastSpace = cut.lastIndexOf(' ');
      chosen = `${(lastSpace > 70 ? cut.slice(0, lastSpace) : cut).replace(/[,;:\-\s]+$/, '')}…`;
    }
  }
  chosen = chosen.replace(/[.]+$/, '').trim();
  if (!chosen) return '';
  return chosen.charAt(0).toLocaleUpperCase('tr-TR') + chosen.slice(1);
}

function cleanBlockTheme(raw: string): string {
  return raw
    .replace(/\*\*/g, '')
    .replace(/\bKural\s+\d+(?:[-–]\d+)?\b/gi, '')
    .replace(/\bFaz\s+[123]\b/gi, '')
    .replace(/\bKonsey\b/gi, '')
    .replace(/\bv\d+\.\d+\b/gi, '')
    .replace(/\bTabula Rasa\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[.,;:\-\s]+|[.,;:\-\s]+$/g, '');
}

function lowerFirstIfNotProper(text: string): string {
  const t = text.trim();
  if (!t) return '';
  for (const proper of PROPER_NOUN_PREFIXES) {
    if (t.startsWith(proper)) return t;
  }
  return t.charAt(0).toLocaleLowerCase('tr-TR') + t.slice(1);
}

function toSentenceCase(text: string): string {
  if (!text) return '';
  const trimmed = text.trim();
  return trimmed.charAt(0).toLocaleUpperCase('tr-TR') + trimmed.slice(1);
}

function ensurePeriod(text: string): string {
  const t = text.trim();
  if (!t) return '';
  return /[.!?…]$/.test(t) ? t : `${t}.`;
}

function formatSurahRefLabel(surah: number): string {
  const name = SURAH_NAMES[surah] || `Sure ${surah}`;
  return `${surah}. ${name}`;
}

async function main() {
  const dataDir = path.resolve(process.cwd(), 'data');
  const surahsDir = path.join(dataDir, 'meal', 'surahs');
  const lockedRootsRaw = JSON.parse(
    await fs.readFile(path.join(dataDir, 'locked_roots.json'), 'utf-8')
  ) as { locked_roots?: Record<string, LockedRootRaw> };

  const lockedRootsMap = new Map<string, LockedRootRaw>();
  for (const [k, v] of Object.entries(lockedRootsRaw.locked_roots || {})) {
    lockedRootsMap.set(canonicalArabicRoot(k), v);
  }

  const files = (await fs.readdir(surahsDir))
    .filter((f) => f.endsWith('.json'))
    .sort();

  const surahDataByNum = new Map<number, RawMealSurahFile>();
  for (const file of files) {
    const raw = JSON.parse(
      await fs.readFile(path.join(surahsDir, file), 'utf-8')
    ) as RawMealSurahFile;
    if (raw?.meta?.surah) {
      surahDataByNum.set(raw.meta.surah, raw);
    }
  }

  if (surahDataByNum.size !== 114) {
    throw new Error(`Expected 114 surah meal files, found ${surahDataByNum.size}`);
  }

  // Compute exact first revelation appearance of every root across REVELATION_SURAH_ORDER
  const firstAppearanceByRoot = new Map<
    string,
    { surah: number; ayah: number; ref: string; revelationRank: number }
  >();
  const firstRootsPerSurah = new Map<
    number,
    Array<{ root: string; first_ref: string; core_short: string }>
  >();

  for (let idx = 0; idx < REVELATION_SURAH_ORDER.length; idx++) {
    const surahNum = REVELATION_SURAH_ORDER[idx];
    const revRank = idx + 1;
    const sData = surahDataByNum.get(surahNum)!;
    const introducedHere: Array<{ root: string; first_ref: string; core_short: string }> = [];

    for (const ayah of sData.ayahs) {
      for (const rawRoot of ayah.roots_arabic || []) {
        const canon = canonicalArabicRoot(rawRoot);
        if (!canon || firstAppearanceByRoot.has(canon)) continue;
        firstAppearanceByRoot.set(canon, {
          surah: surahNum,
          ayah: ayah.ayah,
          ref: ayah.ref,
          revelationRank: revRank,
        });
        const locked = lockedRootsMap.get(canon);
        const coreShort = shortenCoreForBeginner(
          locked?.unified_core_mechanism || locked?.physical_core || ''
        );
        introducedHere.push({
          root: formatHyphenRoot(canon),
          first_ref: ayah.ref,
          core_short: coreShort,
        });
      }
    }
    firstRootsPerSurah.set(surahNum, introducedHere);
  }

  const profiles: Record<string, SurahTefsirProfile> = {};

  for (let surahNum = 1; surahNum <= 114; surahNum++) {
    const sData = surahDataByNum.get(surahNum)!;
    const surahName = sData.meta.name || SURAH_NAMES[surahNum] || `Sure ${surahNum}`;
    const arabicName = sData.meta.arabic_name || sData.meta.name_ar || '';
    const ayahCount = sData.ayahs.length;
    const revRank = getRevelationRank(surahNum);
    const period: 'Mekkî' | 'Medenî' = revRank <= 86 ? 'Mekkî' : 'Medenî';
    const phase = getNuzulPhase(revRank);
    const mushafSection = getMushafSectionLabel(surahNum);

    // Count roots in this surah
    const rootCounts = new Map<string, number>();
    for (const ayah of sData.ayahs) {
      for (const rawRoot of ayah.roots_arabic || []) {
        const canon = canonicalArabicRoot(rawRoot);
        if (!canon) continue;
        rootCounts.set(canon, (rootCounts.get(canon) ?? 0) + 1);
      }
    }
    const uniqueRootsCount = rootCounts.size;

    // Pick signature roots (non-generic first, then fallback if tiny surah)
    const sortedRoots = Array.from(rootCounts.entries()).sort((a, b) => b[1] - a[1]);
    const thematicRoots = sortedRoots.filter(([r]) => !GENERIC_FUNCTION_ROOTS.has(r));
    const chosenRoots = (thematicRoots.length >= 4 ? thematicRoots : sortedRoots).slice(0, 6);
    const signatureRoots = chosenRoots.map(([canon, count]) => {
      const locked = lockedRootsMap.get(canon);
      return {
        root: formatHyphenRoot(canon),
        count,
        core_short: shortenCoreForBeginner(
          locked?.unified_core_mechanism || locked?.physical_core || ''
        ),
      };
    });

    const blocks = (sData.mesani_blocks || [])
      .map((b) => {
        const text = cleanBlockTheme(b.title || b.theme || b.summary || '');
        const detail = cleanBlockTheme(b.theme || b.summary || b.title || '');
        return { title: text, detail };
      })
      .filter((b) => b.detail.length > 0);

    // Build plain-language summary (ozet_sade) preserving proper nouns
    const firstBlock = blocks[0]?.detail || '';
    const lastBlock = blocks.length > 1 ? blocks[blocks.length - 1]?.detail : '';
    const midBlock = blocks.length > 2 ? blocks[Math.floor(blocks.length / 2)]?.detail : '';

    let ozetSade: string;
    if (blocks.length === 1) {
      ozetSade = `${surahName} Suresi, ${ayahCount} ayet boyunca tek bir bütün halinde şu ana konuyu işler: ${ensurePeriod(
        toSentenceCase(firstBlock)
      )} Bu surede ${uniqueRootsCount} farklı Arapça kök, hiçbir ayette birbiriyle çelişmeden tek bir çekirdek anlam düzeni içinde bir araya gelir.`;
    } else if (blocks.length === 2) {
      ozetSade = `${surahName} Suresi, ${ayahCount} ayetlik yapısını iki ana bölüm üzerinde kurar. İlk bölümde ${lowerFirstIfNotProper(
        firstBlock
      )} ele alınır; ikinci bölümde ise ${lowerFirstIfNotProper(
        lastBlock
      )} üzerinden tablo tamamlanır.`;
    } else {
      ozetSade = `${surahName} Suresi, ${ayahCount} ayetten oluşan kapsamlı bir akışla ${blocks.length} ana bölüme ayrılır. Sure, ${lowerFirstIfNotProper(
        firstBlock
      )} konusuyla açılır; orta bölümde ${lowerFirstIfNotProper(
        midBlock
      )} başlığını derinleştirir ve ${lowerFirstIfNotProper(
        lastBlock
      )} vurgusuyla kapanır.`;
    }

    // Mushaf neighbors
    const mushafPrev = surahNum > 1 ? MUSHAF_SURAH_ORDER[surahNum - 2] : null;
    const mushafNext = surahNum < 114 ? MUSHAF_SURAH_ORDER[surahNum] : null;

    // Revelation neighbors
    const revPrev = revRank > 1 ? REVELATION_SURAH_ORDER[revRank - 2] : null;
    const revNext = revRank < 114 ? REVELATION_SURAH_ORDER[revRank] : null;

    // Build Standart (Mushaf) Surah Introduction
    const mushafNeighborSentence =
      surahNum === 1
        ? `Kitabın en başında yer alır ve hemen ardından gelen ${formatSurahRefLabel(
            2
          )} Suresinin ayrıntılı yol haritasına giriş kapısı açar.`
        : surahNum === 114
          ? `${formatSurahRefLabel(
              113
            )} Suresinin hemen ardından gelerek Kur’an’ın nihai kitap düzenini insanın iç dünyasına yönelik korunma bilinciyle mühürler.`
          : `Kitap diziliminde ${formatSurahRefLabel(
              mushafPrev!
            )} Suresinin hemen ardından gelir ve okuyucuyu ${formatSurahRefLabel(
              mushafNext!
            )} Suresine hazırlayan bir köprü görevi görür.`;

    const standartGiris = `Standart (Mushaf) sırasında ${surahNum}. sırada yer alan ${surahName} Suresi, "${mushafSection}" bölümü içinde okunur. ${mushafNeighborSentence} Sure içindeki ${blocks.length} ana Mesânî bölümü, kavramları hem kendi iç akışıyla hem de karşıt kavramların aynasında dengeli biçimde kurar; böylece dini hiç bilmeyen bir okur bile ayetleri sırayla okuduğunda ana fikri kopmadan izleyebilir.`;

    // Build İniş (Nüzûl) Surah Introduction
    const introducedList = firstRootsPerSurah.get(surahNum) || [];
    const introducedCount = introducedList.length;
    const revNeighborSentence =
      revRank === 1
        ? `Vahiy tarihinin ilk adımıdır; kendisinden önce inmiş başka bir sure yoktur ve ardından ${formatSurahRefLabel(
            revNext!
          )} Suresi ile ilk uyanış çizgisi sürer.`
        : revRank === 114
          ? `23 yıllık iniş sürecinin son (114.) halkasıdır; kendisinden önce inen ${formatSurahRefLabel(
              revPrev!
            )} Suresi dahil 113 surelik birikimin tamamını özetleyen bir kapanış niteliği taşır.`
          : `Hemen önce inen ${formatSurahRefLabel(
              revPrev!
            )} Suresinin bıraktığı yerden devam eder ve bir sonraki iniş aşaması olan ${formatSurahRefLabel(
              revNext!
            )} Suresine kavramsal zemin hazırlar.`;

    const introducedSentence =
      introducedCount > 0
        ? `Kur’an’ın iniş tarihinde ${introducedCount} farklı kök kavram ilk kez bu surede ortaya çıkar; okur bu kelimelerle vahiy boyunca ilk defa burada tanışır.`
        : `Bu surede kullanılan tüm ${uniqueRootsCount} kök, daha önce inen ${revRank - 1} surede okuyucuya zaten tanıtılmış kavramlardır; burada yeni bir kavram icat edilmez, bilinen çekirdekler bu dönemin bağlamında derinleştirilir.`;

    const inisGiris = `İniş (Nüzûl) sırasına göre ${revRank}. sırada inen ${surahName} Suresi, ${period} dönemdedir ve "${phase.label}" aşamasına aittir. ${revNeighborSentence} ${phase.description} ${introducedSentence}`;

    // Build beginner takeaway principles (temel_ilkeler)
    const temelIlkeler: string[] = [];
    for (const b of blocks.slice(0, 3)) {
      const sentence = ensurePeriod(toSentenceCase(b.title || b.detail));
      if (sentence && !temelIlkeler.includes(sentence)) {
        temelIlkeler.push(sentence);
      }
    }
    if (signatureRoots.length > 0) {
      const top2 = signatureRoots
        .slice(0, 2)
        .map((r) => `${r.root} (${r.core_short})`)
        .join(' • ');
      temelIlkeler.push(`Öne çıkan çekirdek kökler: ${top2}`);
    }

    profiles[String(surahNum)] = {
      surah: surahNum,
      name: surahName,
      arabic_name: arabicName,
      ayah_count: ayahCount,
      unique_roots_count: uniqueRootsCount,
      mushaf_rank: surahNum,
      revelation_rank: revRank,
      period,
      nuzul_phase_id: phase.id,
      nuzul_phase_label: phase.label,
      nuzul_phase_description: phase.description,
      mushaf_section_label: mushafSection,
      ozet_sade: ozetSade,
      standart_giris: standartGiris,
      inis_giris: inisGiris,
      mushaf_prev_surah: mushafPrev,
      mushaf_next_surah: mushafNext,
      revelation_prev_surah: revPrev,
      revelation_next_surah: revNext,
      first_revelation_roots_count: introducedCount,
      first_revelation_root_samples: introducedList
        .filter((item) => !GENERIC_FUNCTION_ROOTS.has(canonicalArabicRoot(item.root)))
        .slice(0, 8),
      signature_roots: signatureRoots,
      temel_ilkeler: temelIlkeler.slice(0, 4),
    };
  }

  const outDir = path.join(dataDir, 'tefsir');
  await fs.mkdir(outDir, { recursive: true });
  const outPath = path.join(outDir, 'surah_tefsir_profiles.json');
  const payload = {
    version: '1.0',
    constitution: 'TEFSIR_PROMPT.md',
    surahs_count: Object.keys(profiles).length,
    total_roots_tracked_chronologically: firstAppearanceByRoot.size,
    generated_at: new Date().toISOString(),
    profiles,
  };

  await fs.writeFile(outPath, JSON.stringify(payload, null, 2), 'utf-8');
  console.log(
    `Generated ${outPath}: ${payload.surahs_count} surahs, ${payload.total_roots_tracked_chronologically} chronological roots tracked.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
