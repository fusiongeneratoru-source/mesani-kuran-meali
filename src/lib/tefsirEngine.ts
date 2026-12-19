import {
  canonicalArabicRoot,
  extractArabicRootFromOpposite,
  SURAH_NAMES,
} from './corpusParser';
import {
  getHurufOpeningForRef,
  HURUF_LETTER_NAMES_TR,
  HURUF_METHODOLOGY_NOTE_TR,
  HURUF_MUQATTAAT_OPENINGS,
  type SurahHurufMuqattaatStats,
} from './hurufMuqattaatStats';
import { getRevelationRank } from './revelationOrder';
import { getSpecialAyahCommentary } from './tefsirSpecialNotes';
import type {
  MealAyahEntry,
  MealMesaniBlock,
  MealWordInfo,
  RootSummary,
  TefsirAyahEntry,
  TefsirCrossRef,
  TefsirFurukNote,
  TefsirHurufMuqattaatCommentary,
  TefsirLensCommentary,
  TefsirMode,
  TefsirRootBreakdown,
  TefsirRulesDocument,
  TefsirStructuralNote,
  TefsirSurahProfileData,
} from '../types/corpus';

export interface FirstRevelationRootInfo {
  rootCanon: string;
  rootArabic: string;
  surah: number;
  ayah: number;
  ref: string;
  surahName: string;
  revelationRank: number;
}

export interface NormalizedMesaniBlock {
  index: number;
  range_label: string;
  title: string;
  theme: string;
  start_ayah: number;
  end_ayah: number;
}

export interface TefsirRootRecordInput {
  summary: RootSummary;
  physicalCore: string;
  unifiedCore: string;
  anchorAyahs: string[];
  oppositeRootsRaw: string[];
  furukPairedConcepts: string[];
  furukDifference: string;
}

export interface TefsirOccurrenceInput {
  surah: number;
  ayah: number;
  ref: string;
  surahName: string;
  wordPosition: number;
  targetWordUthmani: string;
  literalIrab: string;
  contextualMeaning: string;
}

export interface TefsirEngineContext {
  profile: TefsirSurahProfileData;
  surahAyahs: MealAyahEntry[];
  mesaniBlocks: NormalizedMesaniBlock[];
  mode: TefsirMode;
  surahHurufStats?: SurahHurufMuqattaatStats | null;
  getRootByArabic: (rootArabic: string) => TefsirRootRecordInput | null;
  getRootBySlug: (slug: string) => TefsirRootRecordInput | null;
  getSlugByArabic: (rootArabic: string) => string | null;
  getFirstRevelation: (rootArabic: string) => FirstRevelationRootInfo | null;
  getOccurrencesBySlug: (slug: string) => TefsirOccurrenceInput[];
  getAyahOccurrencesForRef: (ref: string) => Map<string, TefsirOccurrenceInput>;
  getMealTurkishByRef: (ref: string) => string | null;
  getWordInfosForRef: (ref: string) => MealWordInfo[];
}

const GENERIC_ROOTS_CANON = new Set(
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

/**
 * Chronological revelation order of the 29 Hurûf-u Mukattaa surahs (1..29).
 */
const HURUF_SURAH_REVELATION_RANK_MAP: ReadonlyMap<number, number> = (() => {
  const uniqueSurahs = Array.from(new Set(HURUF_MUQATTAAT_OPENINGS.map((o) => o.surah)));
  uniqueSurahs.sort((a, b) => getRevelationRank(a) - getRevelationRank(b));
  return new Map(uniqueSurahs.map((s, idx) => [s, idx + 1]));
})();

const TOTAL_HURUF_SURAHS = HURUF_SURAH_REVELATION_RANK_MAP.size;

const BANNED_META_PATTERNS: RegExp[] = [
  /\bKural\s+\d+(?:[-–\/]\d+)*\b[^.;]*[.;]?/gi,
  /\bFaz\s+[123]\b/gi,
  /\bKonsey\b/gi,
  /\bTabula Rasa\b/gi,
  /\bJapon Balığı\b/gi,
  /\bmeal_auditor\b/gi,
  /\baudit_stage_[12]\b/gi,
  /\brev[iİ]zyon(?:u)?\b/gi,
  /\bv\d+\.\d+\b/gi,
  /\b%100\s+(?:korundu|Arı Türkçe|ifade birliği)\b/gi,
  /\bdışlandı\b/gi,
  /\bçapraz kök(?:ü)?\b/gi,
  /\bGlossary\b/gi,
];

const BANNED_TECH_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\bfabrika ayarı\b/gi, 'özgün yaratılış düzeni'],
  [/\bkalibrasyon\b/gi, 'ölçü ayarı'],
  [/\byazılım\b/gi, 'iç düzen'],
  [/\balgoritma\b/gi, 'tutarlı kural zinciri'],
  [/\bfrekans\b/gi, 'uyum düzeyi'],
  [/\bsinyal\b/gi, 'işaret'],
];

const CLASSICAL_LEXICON_LEADIN_PATTERNS: RegExp[] = [
  /(?:Lisânü['’]?l-Arab|Mekâyîs(?:ü['’]?l-Luga)?|Râgıb(?:\s+el-İsfahânî)?|İbn\s+Fâris|el-Ayn|Müfredât)[^.:;]{0,90}?(?:göre|ayrımına\s+göre|aktardığı(?:na)?\s+göre|vurguladığı(?:na)?\s+göre|belirttiği(?:ne)?\s+göre|tanımına\s+göre|der\s+ki|kaydeder\s+ki)\s*[:,]?\s*/gi,
  /(?:İbn\s+Fâris|Râgıb(?:\s+el-İsfahânî)?)\s*(?:['’]in|['’]ın|['’]un|['’]ün)?\s*(?:Mekâyîs(?:ü['’]?l-Luga)?|Müfredât|Lisânü['’]?l-Arab)?[^.:;]{0,65}?(?:tespit ettiği|belirttiği|vurguladığı|kaydettiği|tanımladığı)\s+(?:üzere|gibi)\s*[:,]?\s*/gi,
  /(?:Lisânü['’]?l-Arab|Mekâyîs(?:ü['’]?l-Luga)?|Râgıb(?:\s+el-İsfahânî)?|İbn\s+Fâris|el-Ayn|Müfredât)(?:['’](?:da|de|ta|te|ın|in|un|ün|a|e))?\s*[:,]?\s*/gi,
];

const NON_SPLITTING_ABBREV_RE = /(?:örn|vb|vs|bkz|dr|prof|hz|m\.ö|m\.s|yy|s|c|m|[IVX]{1,4}|\d)\.$/i;

/**
 * Splits Turkish prose into sentences while respecting parentheses, quotes,
 * abbreviations (örn., vb.), and Roman/Arabic ordinal numbers (I., II., 1.).
 */
function splitSentencesSafe(text: string): string[] {
  const sentences: string[] = [];
  let parenDepth = 0;
  let inDoubleQuote = false;
  let inCurlyQuote = false;
  let inGuillemet = false;
  let start = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(') {
      parenDepth += 1;
      continue;
    }
    if (ch === ')') {
      parenDepth = Math.max(0, parenDepth - 1);
      continue;
    }
    if (ch === '"') {
      inDoubleQuote = !inDoubleQuote;
      continue;
    }
    if (ch === '“') {
      inCurlyQuote = true;
      continue;
    }
    if (ch === '”') {
      inCurlyQuote = false;
      continue;
    }
    if (ch === '«') {
      inGuillemet = true;
      continue;
    }
    if (ch === '»') {
      inGuillemet = false;
      continue;
    }

    if (
      (ch === '.' || ch === '!' || ch === '?') &&
      parenDepth === 0 &&
      !inDoubleQuote &&
      !inCurlyQuote &&
      !inGuillemet
    ) {
      const next = text[i + 1];
      if (!next || /\s/.test(next)) {
        const candidate = text.slice(start, i + 1).trim();
        if (ch === '.' && NON_SPLITTING_ABBREV_RE.test(candidate)) {
          continue;
        }
        if (candidate) {
          sentences.push(candidate);
        }
        let j = i + 1;
        while (j < text.length && /\s/.test(text[j])) j++;
        start = j;
        i = j - 1;
      }
    }
  }

  const tail = text.slice(start).trim();
  if (tail) {
    sentences.push(tail);
  }
  return sentences.length > 0 ? sentences : [text];
}

/**
 * Truncates text cleanly without leaving unclosed parentheses, quotes, or dangling separators.
 */
function truncateBalanced(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;

  let cut = text.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(' ');
  if (lastSpace > Math.floor(maxLen * 0.48)) {
    cut = cut.slice(0, lastSpace);
  }
  cut = cut.replace(/[,;:\-–—/\s]+$/, '');

  // If truncated inside an unclosed parenthesis, drop the incomplete parenthetical if enough text remains
  const openParens = (cut.match(/\(/g) || []).length;
  const closeParens = (cut.match(/\)/g) || []).length;
  if (openParens > closeParens) {
    const lastOpen = cut.lastIndexOf('(');
    if (lastOpen >= 32) {
      cut = cut.slice(0, lastOpen).replace(/[,;:\-–—/\s]+$/, '');
    } else {
      cut = `${cut})`;
    }
  }

  // Balance straight double quotes
  const doubleQuotes = (cut.match(/"/g) || []).length;
  if (doubleQuotes % 2 === 1) {
    const lastQuote = cut.lastIndexOf('"');
    if (lastQuote >= 32 && cut.length - lastQuote < 28) {
      cut = cut.slice(0, lastQuote).replace(/[,;:\-–—/\s]+$/, '');
    } else {
      cut = `${cut}…"`;
      return cut;
    }
  }

  // Balance curly double quotes
  const openCurly = (cut.match(/“/g) || []).length;
  const closeCurly = (cut.match(/”/g) || []).length;
  if (openCurly > closeCurly) {
    const lastOpen = cut.lastIndexOf('“');
    if (lastOpen >= 32 && cut.length - lastOpen < 28) {
      cut = cut.slice(0, lastOpen).replace(/[,;:\-–—/\s]+$/, '');
    } else {
      cut = `${cut}…”`;
      return cut;
    }
  }

  // Balance guillemets
  const openGuill = (cut.match(/«/g) || []).length;
  const closeGuill = (cut.match(/»/g) || []).length;
  if (openGuill > closeGuill) {
    const lastOpen = cut.lastIndexOf('«');
    if (lastOpen >= 32 && cut.length - lastOpen < 28) {
      cut = cut.slice(0, lastOpen).replace(/[,;:\-–—/\s]+$/, '');
    } else {
      cut = `${cut}…»`;
      return cut;
    }
  }

  // If trailing single-quote opener (preceded by space or start, not apostrophe inside a word)
  const leadingSingleQuotes = (cut.match(/(?:^|[\s(])'/g) || []).length;
  const closingSingleQuotes = (cut.match(/'(?:$|[\s.,;:!?)])/g) || []).length;
  if (leadingSingleQuotes > closingSingleQuotes) {
    const lastSingle = cut.lastIndexOf("'");
    if (lastSingle >= 32 && cut.length - lastSingle < 28) {
      cut = cut.slice(0, lastSingle).replace(/[,;:\-–—/\s]+$/, '');
    } else {
      cut = `${cut}…'`;
      return cut;
    }
  }

  cut = cut.replace(/[,;:\-–—/\s]+$/, '');
  return /[.!?…]$/.test(cut) ? cut : `${cut}…`;
}

/**
 * Strips markdown, technical citations, internal editorial/audit tags, and banned jargon
 * so every sentence shown to the reader is calm, clear, plain Turkish.
 */
export function cleanForBeginnerReader(raw: string | null | undefined, maxLen = 420): string {
  if (!raw || typeof raw !== 'string') return '';
  let text = raw
    .replace(/\*\*/g, '')
    .replace(/__/g, '')
    .replace(/\*([^*\n]+)\*/g, '$1')
    .replace(/\*/g, '')
    .replace(/`+/g, '')
    .replace(/\.{3,}/g, '…')
    .replace(/^\s*\d+\)\s*/g, '')
    .replace(/(?:^|\s)\d+\)\s+/g, ' ')
    .replace(
      /\([^)]*?(?:BDB|CAD|\bCAL\b|Strong|H\d{3,5}|Mekâyîs|Lisân|Râgıb|İbn\s+Fâris|el-Ayn|Müfredât|v\d+\.\d+|Kural\s+\d+)[^)]*\)/gi,
      ''
    )
    .replace(/^[؀-ۿ\-]+\s+kökü\s+Kur['’]?an(?:'daki|daki)\s+[^,.:;]+?(?:tamamında|geçişinde|geçişte|ayetlerde)\s*/i, '')
    .trim();

  for (const rx of CLASSICAL_LEXICON_LEADIN_PATTERNS) {
    text = text.replace(rx, '');
  }
  for (const rx of BANNED_META_PATTERNS) {
    text = text.replace(rx, '');
  }
  for (const [rx, replacement] of BANNED_TECH_REPLACEMENTS) {
    text = text.replace(rx, replacement);
  }

  text = text
    .replace(/\(\s*\)/g, '')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/([,.;:])\s*([,.;:])+/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[,;:\-\s]+/, '');

  if (!text) return '';

  if (text.length > maxLen) {
    const sentences = splitSentencesSafe(text);
    let acc = '';
    for (const s of sentences) {
      if (acc.length === 0) {
        acc = s;
      } else if (acc.length + 1 + s.length <= maxLen) {
        acc = `${acc} ${s}`;
      } else {
        break;
      }
    }
    if (acc.length > maxLen) {
      acc = truncateBalanced(acc, maxLen);
    }
    text = acc;
  }

  text = text.charAt(0).toLocaleUpperCase('tr-TR') + text.slice(1);
  if (!/[.!?…”"»']$/.test(text)) {
    text = `${text}.`;
  }
  return text;
}

function conciseClause(raw: string, maxLen = 175): string {
  const cleaned = cleanForBeginnerReader(raw, maxLen + 45);
  if (!cleaned) return '';
  const firstSentence = splitSentencesSafe(cleaned)[0] || cleaned;
  if (firstSentence.length <= maxLen) return firstSentence;
  // Only split on semicolon if it is outside parentheses/quotes
  let parenDepth = 0;
  let inQuote = false;
  let semiIdx = -1;
  for (let i = 0; i < firstSentence.length; i++) {
    const ch = firstSentence[i];
    if (ch === '(') parenDepth++;
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === '"') inQuote = !inQuote;
    else if (ch === ';' && parenDepth === 0 && !inQuote) {
      semiIdx = i;
      break;
    }
  }
  if (semiIdx >= 40 && semiIdx <= maxLen) {
    const semi = firstSentence.slice(0, semiIdx).trim();
    return /[.!?…”"»']$/.test(semi) ? semi : `${semi}.`;
  }
  return truncateBalanced(firstSentence, maxLen);
}

/**
 * Extracts a crisp concept label (without lengthy parenthetical subtitles)
 * for smooth beginner prose, while the full concept_name remains in headings.
 */
function shortConceptLabel(conceptName: string | null | undefined): string {
  if (!conceptName) return '';
  const cleaned = conceptName.replace(/\*\*/g, '').replace(/`+/g, '').trim();
  const parenIdx = cleaned.indexOf('(');
  const base = (parenIdx > 2 ? cleaned.slice(0, parenIdx) : cleaned)
    .replace(/[()]/g, '')
    .trim()
    .replace(/[,;:\-–—]+$/, '')
    .trim();
  if (base.length <= 44) return base;
  const slashParts = base.split('/').map((s) => s.trim()).filter(Boolean);
  if (slashParts.length > 1 && slashParts[0].length <= 40) {
    return slashParts.slice(0, 2).join(' / ').slice(0, 44).trim();
  }
  const cut = base.slice(0, 43);
  const lastSpace = cut.lastIndexOf(' ');
  return `${lastSpace > 18 ? cut.slice(0, lastSpace) : cut}…`;
}

function isNearDuplicateText(a: string, b: string): boolean {
  const norm = (s: string) =>
    s
      .toLocaleLowerCase('tr-TR')
      .replace(/[^a-zçğıöşü0-9]+/g, ' ')
      .trim();
  const na = norm(a);
  const nb = norm(b);
  if (!na || !nb) return false;
  if (na === nb) return true;
  if (na.length >= 45 && nb.length >= 45 && (na.startsWith(nb.slice(0, 50)) || nb.startsWith(na.slice(0, 50)))) {
    return true;
  }
  return false;
}

export function parseMesaniBlockRange(
  rawRange: string,
  surahAyahCount: number
): { start: number; end: number } | null {
  const cleaned = (rawRange || '').trim();
  if (!cleaned) return null;
  // Matches "1:1-4", "1-39", "96:6-14", "110:1", "5"
  const m = cleaned.match(/(?:\d+\s*:\s*)?(\d+)(?:\s*[-–—]\s*(?:\d+\s*:\s*)?(\d+))?/);
  if (!m) return null;
  const start = Math.max(1, Math.min(surahAyahCount, Number.parseInt(m[1], 10)));
  const endRaw = m[2] ? Number.parseInt(m[2], 10) : start;
  const end = Math.max(start, Math.min(surahAyahCount, endRaw));
  if (!Number.isFinite(start) || !Number.isFinite(end)) return null;
  return { start, end };
}

export function normalizeMesaniBlocks(
  rawBlocks: MealMesaniBlock[] | undefined,
  surahNum: number,
  surahAyahCount: number,
  fallbackSummary: string
): NormalizedMesaniBlock[] {
  const parsed: NormalizedMesaniBlock[] = [];
  for (let i = 0; i < (rawBlocks || []).length; i++) {
    const b = rawBlocks![i];
    const rangeStr = b.block || b.ayah_range || b.range || '';
    const range = parseMesaniBlockRange(rangeStr, surahAyahCount);
    const title = cleanForBeginnerReader(b.title || b.theme || b.summary || '', 160).replace(/\.$/, '');
    const theme = cleanForBeginnerReader(b.theme || b.summary || b.title || '', 300);
    if (!range || !theme) continue;
    parsed.push({
      index: parsed.length + 1,
      range_label: `${surahNum}:${range.start}${range.end !== range.start ? `–${range.end}` : ''}`,
      title: title || `${surahNum}:${range.start}–${range.end} Bölümü`,
      theme,
      start_ayah: range.start,
      end_ayah: range.end,
    });
  }

  if (parsed.length === 0) {
    parsed.push({
      index: 1,
      range_label: `${surahNum}:1${surahAyahCount > 1 ? `–${surahAyahCount}` : ''}`,
      title: 'Surenin Ana Bütünlüğü',
      theme: cleanForBeginnerReader(fallbackSummary, 280) || 'Surenin tek parça halinde işlediği ana bütünlük.',
      start_ayah: 1,
      end_ayah: surahAyahCount,
    });
  }

  return parsed;
}

export function findMesaniBlockForAyah(
  blocks: NormalizedMesaniBlock[],
  ayahNum: number
): NormalizedMesaniBlock {
  const exact = blocks.find((b) => ayahNum >= b.start_ayah && ayahNum <= b.end_ayah);
  if (exact) return exact;
  // Nearest preceding block fallback
  let nearest = blocks[0];
  for (const b of blocks) {
    if (b.start_ayah <= ayahNum) nearest = b;
  }
  return nearest;
}

function formatSurahName(surah: number): string {
  return SURAH_NAMES[surah] || `Sure ${surah}`;
}

function formatHyphenRoot(raw: string): string {
  const canon = canonicalArabicRoot(raw);
  return canon ? Array.from(canon).join('-') : raw;
}

/**
 * Builds calm, balanced, respectful two-sided Hurûf-u Mukattaa commentary
 * covering ALL 30 openings across 29 surahs (20 standalone + 10 composite).
 */
function buildHurufMuqattaatTefsir(
  ayah: MealAyahEntry,
  nextAyah: MealAyahEntry | null,
  ctx: TefsirEngineContext
): TefsirHurufMuqattaatCommentary | null {
  const spec = getHurufOpeningForRef(ayah.ref);
  if (!spec) return null;

  const isStandalone = (ayah.roots_arabic || []).length === 0;
  const turkishReading = spec.letters.map((l) => HURUF_LETTER_NAMES_TR[l] ?? l).join('-');
  const revOpeningRank = HURUF_SURAH_REVELATION_RANK_MAP.get(spec.surah) ?? 1;

  const statsEntry = ctx.surahHurufStats?.entries.find((e) => e.ref === ayah.ref) ?? null;
  const totalSurahLetters = ctx.surahHurufStats?.total_surah_letters ?? 0;
  const letters =
    statsEntry?.letters ??
    spec.letters.map((letter) => ({
      letter,
      turkish_name: HURUF_LETTER_NAMES_TR[letter] ?? letter,
      count: 0,
      share_pct: 0,
    }));
  const openingTotal = statsEntry?.opening_letters_total ?? 0;
  const openingSharePct = statsEntry?.opening_letters_share_pct ?? 0;
  const methodologyNote = ctx.surahHurufStats?.methodology_note ?? HURUF_METHODOLOGY_NOTE_TR;

  let ortakZemin: string;
  if (ayah.ref === '42:1') {
    ortakZemin = `${spec.arabic} (${turkishReading}), Kur'an'da 29 surenin başında yer alan 30 kesik harf (hurûf-u mukattaa) açılışından biridir. Tek tek harf adlarıyla okunur; Şûrâ Suresinde benzersiz biçimde hemen ardından 42:2 ayetindeki ikinci harf açılışı (عٓسٓقٓ / Ayn-Sîn-Kâf) ve 42:3'teki açık vahiy bildirimi gelir.`;
  } else if (ayah.ref === '42:2') {
    ortakZemin = `${spec.arabic} (${turkishReading}), Şûrâ Suresinin 42:1'deki Hâ-Mîm açılışını tamamlayan ikinci kesik harf ayetidir. Tek tek harf adlarıyla okunur ve hemen ardından gelen 42:3 ayeti doğrudan vahiy ve hikmet bildirimine geçer.`;
  } else if (isStandalone) {
    const nextHint = nextAyah
      ? ` ve hemen ardından gelen ${nextAyah.ref} ayeti doğrudan surenin ana vahiy mesajına geçer`
      : '';
    ortakZemin = `${spec.arabic} (${turkishReading}), Kur'an'da 29 surenin başında yer alan 30 kesik harf (hurûf-u mukattaa) açılışından biridir. Kelime biçiminde değil tek tek harf adlarıyla okunur${nextHint}.`;
  } else {
    ortakZemin = `${spec.arabic} (${turkishReading}), Kur'an'da 29 surenin başında yer alan 30 kesik harf (hurûf-u mukattaa) açılışından biridir. Bu surede harf açılışı bağımsız bir ayet olarak değil, aynı ayet içindeki açık vahiy bildirimiyle birlikte gelir ve tek tek harf adlarıyla okunur.`;
  }

  const klasikVeIhtiyatli =
    'Klasik tefsir geleneğinin ve dil merkezli ihtiyatlı yaklaşımın önemli bir bölümü, bu harfleri dinleyicinin dikkatini toplayan bilinçli bir açılış ve Kur’an’ın herkesin bildiği alfabe harfleriyle örülü benzersiz bir söz olduğuna işaret eden belâgat girişi olarak değerlendirir. Bu harflerin daha derin veya özel bir hikmeti varsa, kesin bilgisini tevazuyla Allah’a bırakır (“en doğrusunu Allah bilir”).';

  let yapisalVeIstatistiksel: string;
  if (totalSurahLetters > 0 && openingTotal > 0) {
    const shareStr = openingSharePct.toFixed(1).replace('.', ',');
    const letterDesc =
      letters.length === 1
        ? `${letters[0].turkish_name} (${letters[0].letter}) harfi bu surede Rasm-ı Osmânî yazımında toplam ${letters[0].count.toLocaleString('tr-TR')} kez geçer (suredeki ${totalSurahLetters.toLocaleString('tr-TR')} harfin %${shareStr}’i)`
        : `${turkishReading} harfleri bu surede Rasm-ı Osmânî yazımında toplam ${openingTotal.toLocaleString('tr-TR')} kez geçer (suredeki ${totalSurahLetters.toLocaleString('tr-TR')} harfin %${shareStr}’i)`;
    yapisalVeIstatistiksel = `Yapısal, sesbilimsel ve sayısal örüntüleri inceleyen araştırmacılar ise bu harflerin açtıkları surelerdeki dağılım yoğunluğuna, ses ahengine ve sureler arası metin simetrisine dikkat çeker. Doğrudan doğrulanabilen metin ölçümüne göre ${letterDesc}.`;
  } else {
    yapisalVeIstatistiksel =
      'Yapısal, sesbilimsel ve sayısal örüntüleri inceleyen araştırmacılar ise bu harflerin açtıkları surelerdeki dağılım yoğunluğuna, ses ahengine ve sureler arası metin simetrisine dikkat çeker; bu ölçümler Rasm-ı Osmânî metni üzerinden şeffaf biçimde izlenebilir.';
  }

  const dengeNotu =
    'İki yaklaşım da Kur’an metnine duyulan saygının farklı okuma pencereleridir: İhtiyatlı gelenek kesinleşmemiş yorumlara mesafeli dururken, yapısal araştırmalar metnin harf düzeyindeki düzenini inceler. Hangi pencereden bakılırsa bakılsın, herkesin birleştiği açık zemin bu açılışın hemen ardından gelen muhkem mesajı doğru anlamak ve hayata taşımaktır.';

  return {
    arabic: spec.arabic,
    turkish_reading: turkishReading,
    is_standalone: isStandalone,
    revelation_opening_rank: revOpeningRank,
    total_opening_surahs: TOTAL_HURUF_SURAHS,
    ortak_zemin: ortakZemin,
    klasik_ve_ihtiyatli_yaklasim: klasikVeIhtiyatli,
    yapisal_ve_istatistiksel_yaklasim: yapisalVeIstatistiksel,
    denge_notu: dengeNotu,
    letters,
    opening_letters_total: openingTotal,
    opening_letters_share_pct: openingSharePct,
    total_surah_letters: totalSurahLetters,
    methodology_note: methodologyNote,
  };
}

function buildRootBreakdowns(
  ayah: MealAyahEntry,
  ctx: TefsirEngineContext
): TefsirRootBreakdown[] {
  const occMap = ctx.getAyahOccurrencesForRef(ayah.ref);
  const seenCanon = new Set<string>();
  const results: TefsirRootBreakdown[] = [];

  for (const rawRoot of ayah.roots_arabic || []) {
    const canon = canonicalArabicRoot(rawRoot);
    if (!canon || seenCanon.has(canon)) continue;
    seenCanon.add(canon);

    const record = ctx.getRootByArabic(rawRoot);
    if (!record) continue;

    const occ = occMap.get(canon);
    const firstRev = ctx.getFirstRevelation(rawRoot);

    const zitKokler: TefsirRootBreakdown['zit_kokler'] = [];
    const seenOpp = new Set<string>();
    for (const oppRaw of record.oppositeRootsRaw || []) {
      const oppArabic = extractArabicRootFromOpposite(oppRaw);
      if (!oppArabic) continue;
      const oppCanon = canonicalArabicRoot(oppArabic);
      if (!oppCanon || oppCanon === canon || seenOpp.has(oppCanon)) continue;
      seenOpp.add(oppCanon);
      const oppSlug = ctx.getSlugByArabic(oppArabic);
      const oppRecord = oppSlug ? ctx.getRootBySlug(oppSlug) : null;
      zitKokler.push({
        root: formatHyphenRoot(oppArabic),
        slug: oppSlug,
        concept_name: oppRecord?.summary.concept_name ?? null,
      });
    }

    const somutKok = cleanForBeginnerReader(record.physicalCore, 260) ||
      cleanForBeginnerReader(record.unifiedCore, 240);
    const tekCekirdek = cleanForBeginnerReader(record.unifiedCore, 280) || somutKok;

    let ayettekiRolu = '';
    if (occ?.contextualMeaning) {
      const candidate = cleanForBeginnerReader(occ.contextualMeaning, 220);
      if (
        candidate &&
        !isNearDuplicateText(candidate, tekCekirdek) &&
        !isNearDuplicateText(candidate, somutKok)
      ) {
        ayettekiRolu = candidate;
      }
    }
    if (!ayettekiRolu && occ?.targetWordUthmani) {
      const irabNoLemma = (occ.literalIrab || '')
        .replace(/·\s*Lemma:\s*[^·)]+/gi, '')
        .replace(/Lemma:\s*\S+/gi, '')
        .replace(/\(\s*[؀-ۿ\-\s]+\s*\)/g, '')
        .replace(/·\s*[؀-ۿ\-]+/g, '')
        .replace(/\(\s*\)/g, '')
        .replace(/\s*·\s*$/, '')
        .trim();
      const irabClean = irabNoLemma
        ? cleanForBeginnerReader(irabNoLemma, 120).replace(/\.$/, '')
        : '';
      ayettekiRolu = irabClean
        ? `Ayette "${occ.targetWordUthmani}" (${irabClean}) biçiminde geçer ve bu kökün tek çekirdek anlamını doğrudan cümlenin akışına taşır.`
        : `Ayette "${occ.targetWordUthmani}" biçiminde geçer ve bu kökün tek çekirdek anlamını doğrudan cümlenin akışına taşır.`;
    }
    if (!ayettekiRolu) {
      ayettekiRolu = `Bu ayette ${formatHyphenRoot(rawRoot)} kökü, tüm Kur'an boyunca taşıdığı tek çekirdek anlamla doğrudan iş görür.`;
    }

    results.push({
      root: formatHyphenRoot(rawRoot),
      root_latin: record.summary.root_latin,
      slug: record.summary.slug,
      concept_name: record.summary.concept_name,
      somut_kok: somutKok,
      tek_cekirdek: tekCekirdek,
      ayetteki_rolu: ayettekiRolu,
      target_word_uthmani: occ?.targetWordUthmani,
      zit_kokler: zitKokler.slice(0, 3),
      ilk_inis: firstRev
        ? {
            ref: firstRev.ref,
            surah: firstRev.surah,
            surah_name: firstRev.surahName,
            revelation_rank: firstRev.revelationRank,
            is_this_ayah: firstRev.ref === ayah.ref,
            is_this_surah: firstRev.surah === ayah.surah,
          }
        : null,
    });
  }

  return results;
}

function isMultiEntryEtymologyBlock(note: string): boolean {
  if (!note) return false;
  // Detect grouped dictionary blocks like "شُعَيْب (11 geçiş): ..." or "لَا: ... | لَمْ: ..."
  if (/[؀-ۿ]+\s*\(\d+\s*geçiş\)/i.test(note)) return true;
  if (/^\s*[؀-ۿ]{1,10}\s*:/m.test(note)) return true;
  if (/;\s*[؀-ۿ]{1,10}\s*:/.test(note)) return true;
  return false;
}

function buildStructuralNotes(wordInfos: MealWordInfo[]): TefsirStructuralNote[] {
  const notes: TefsirStructuralNote[] = [];
  const seenWords = new Set<string>();

  for (const w of wordInfos) {
    if (w.is_pause_mark) continue;
    // Skip root, unknown, and muqattaat (muqattaat has its own dedicated balanced commentary panel)
    if (w.kind === 'root' || w.kind === 'unknown' || w.kind === 'muqattaat') continue;
    const key = `${w.kind}:${w.word_rasm}`;
    if (seenWords.has(key)) continue;

    // Prioritize high-value structural elements: proper names, prepositions/particles, functional words with rich meaning
    const isValuable =
      w.kind === 'proper_name' ||
      w.kind === 'particle' ||
      (w.kind === 'functional' && (w.short_meaning?.length ?? 0) >= 18);

    if (!isValuable) continue;
    seenWords.add(key);

    const shortClean = (w.short_meaning || '').trim();
    const detailClean = (w.detail_note || '').trim();
    const shouldAppendDetail =
      detailClean.length > 0 &&
      shortClean.length < 28 &&
      detailClean.length > shortClean.length &&
      !isMultiEntryEtymologyBlock(detailClean) &&
      !isNearDuplicateText(shortClean, detailClean);

    const rawText = shouldAppendDetail
      ? `${shortClean}. ${detailClean}`
      : shortClean || (!isMultiEntryEtymologyBlock(detailClean) ? detailClean : '');

    const explanation = cleanForBeginnerReader(rawText, 210);
    if (!explanation) continue;

    notes.push({
      word: w.word_uthmani,
      category: w.category_label || 'Yapısal Öğe',
      explanation,
    });
    if (notes.length >= 4) break;
  }

  return notes;
}

function buildSameAyahFuruk(
  ayah: MealAyahEntry,
  ctx: TefsirEngineContext
): TefsirFurukNote[] {
  const notes: TefsirFurukNote[] = [];
  const seenPairs = new Set<string>();
  const seenExplanations = new Set<string>();
  const ayahRootCanons = new Set(
    (ayah.roots_arabic || []).map((r) => canonicalArabicRoot(r)).filter(Boolean)
  );

  // Special intra-root pattern Furuk: Rahmân vs Rahîm (ر-ح-م fa'lân vs fa'îl)
  if (
    /(?:ال|ٱل)رحمن/.test(ayah.rasm) &&
    /(?:ال|ٱل)رحيم/.test(ayah.rasm)
  ) {
    const rahmanExp =
      'İkisi de "ana rahminin savunmasız canlıyı sarıp yaşatması" kökünden gelir ama eşanlamlı değildir: Rahmân bütün varlığı ayrım gözetmeksizin koşulsuz sarıp yaşatmayı, Rahîm ise bilinçli yönelişle kurulan sürekli koruma ve esirgemeyi anlatır.';
    notes.push({
      pair_label: 'Rahmân ↔ Rahîm (Aynı kökten iki ayrı kapsam)',
      explanation: rahmanExp,
    });
    seenExplanations.add(rahmanExp.slice(0, 80).toLocaleLowerCase('tr-TR'));
  }

  for (const rawRoot of ayah.roots_arabic || []) {
    const canon = canonicalArabicRoot(rawRoot);
    const rec = ctx.getRootByArabic(rawRoot);
    if (!rec || !rec.furukDifference) continue;

    for (const pairedRaw of rec.furukPairedConcepts || []) {
      const pairedArabic = extractArabicRootFromOpposite(pairedRaw);
      if (!pairedArabic) continue;
      const pairedCanon = canonicalArabicRoot(pairedArabic);
      if (!pairedCanon || pairedCanon === canon || !ayahRootCanons.has(pairedCanon)) {
        continue;
      }
      const pairKey = [canon, pairedCanon].sort().join('::');
      if (seenPairs.has(pairKey)) continue;
      seenPairs.add(pairKey);

      const pairedRec = ctx.getRootByArabic(pairedArabic);
      const explanation = cleanForBeginnerReader(rec.furukDifference, 260);
      if (!explanation) continue;

      // Prevent emitting identical furukDifference paragraphs multiple times on the same ayah
      const expKey = explanation
        .toLocaleLowerCase('tr-TR')
        .replace(/[^a-zçğıöşü0-9]+/g, ' ')
        .trim()
        .slice(0, 80);
      if (seenExplanations.has(expKey)) continue;
      seenExplanations.add(expKey);

      notes.push({
        pair_label: `${shortConceptLabel(rec.summary.concept_name)} (${formatHyphenRoot(rawRoot)}) ↔ ${
          shortConceptLabel(pairedRec?.summary.concept_name) || formatHyphenRoot(pairedArabic)
        } (${formatHyphenRoot(pairedArabic)})`,
        explanation,
      });
      if (notes.length >= 3) return notes;
    }
  }

  return notes;
}

function buildSadeAnlatim(
  ayah: MealAyahEntry,
  roots: TefsirRootBreakdown[],
  structuralNotes: TefsirStructuralNote[],
  furukNotes: TefsirFurukNote[],
  hurufTefsir: TefsirHurufMuqattaatCommentary | null
): string {
  if (hurufTefsir?.is_standalone) {
    return `Bu ayet, Kur'an'ın 29 suresinin başında tek tek harf adlarıyla okunan açılış harflerinden (hurûf-u mukattaa) oluşur (${hurufTefsir.turkish_reading}). Bu harfler üzerine hem klasik ihtiyatlı tefsir yaklaşımı (dikkat toplama ve nihai hikmeti Allah'a bırakma) hem de sure içi harf ve yapı düzenini inceleyen çalışmalar farklı okuma pencereleri sunar. Okur için en berrak ve ortak zemin, bu özel açılışın hemen ardından gelen apaçık mesaja odaklanmaktır.`;
  }

  const parts: string[] = [];

  // 1. Direct plain-language restatement anchored to the sealed meal
  if (hurufTefsir && !hurufTefsir.is_standalone) {
    parts.push(
      `Bu ayet, tek tek harf adlarıyla okunan ${hurufTefsir.turkish_reading} (${hurufTefsir.arabic}) kesik harf açılışıyla başlar ve hemen ardından şu açık mesajı verir: "${ayah.meal_turkish}"`
    );
  } else {
    parts.push(
      `Bu ayet doğrudan şu açık mesajı verir: "${ayah.meal_turkish}"`
    );
  }

  // 2. Unpack concrete physical images of up to 2–3 central roots for a beginner
  const thematicRoots = roots.filter(
    (r) => !GENERIC_ROOTS_CANON.has(canonicalArabicRoot(r.root))
  );
  const focusRoots = (thematicRoots.length > 0 ? thematicRoots : roots).slice(0, 2);

  if (focusRoots.length > 0) {
    const rootExplainers = focusRoots.map((r) => {
      const shortCore = conciseClause(r.somut_kok || r.tek_cekirdek, 150);
      const label = shortConceptLabel(r.concept_name) || r.root;
      return `"${label}" kavramının dayandığı ${r.root} kökü gündelik hayatta şu somut karşılıktan gelir: ${shortCore}`;
    });
    parts.push(rootExplainers.join(' '));
  }

  // 3. Highlight contrast or Furûk if available
  if (furukNotes.length > 0) {
    parts.push(
      `Ayette yan yana gelen kavramlar birbirinin tekrarı değildir: ${conciseClause(
        furukNotes[0].explanation,
        195
      )}`
    );
  } else {
    const rootWithOpp = focusRoots.find((r) => r.zit_kokler.length > 0);
    if (rootWithOpp) {
      const opp = rootWithOpp.zit_kokler[0];
      const oppShort = shortConceptLabel(opp.concept_name);
      const oppLabel = oppShort ? `${oppShort} (${opp.root})` : opp.root;
      const rootShort = shortConceptLabel(rootWithOpp.concept_name) || rootWithOpp.root;
      parts.push(
        `Bu anlamın zihinde tam oturması için Kur'an'ın karşısına koyduğu zıt kutba bakılır: ${rootShort} (${rootWithOpp.root}) kavramının tam tersi ${oppLabel} olarak kurulur; böylece kavram belirsiz kalmaz.`
      );
    }
  }

  // 4. Mention key structural direction / proper name if helpful
  if (structuralNotes.length > 0 && parts.length < 4) {
    const firstStruct = structuralNotes[0];
    parts.push(
      `Cümledeki "${firstStruct.word}" (${firstStruct.category.toLocaleLowerCase('tr-TR')}) ifadesi anlamın yönünü netleştirir: ${conciseClause(
        firstStruct.explanation,
        150
      )}`
    );
  }

  return parts.join(' ');
}

function buildStandartLens(
  ayah: MealAyahEntry,
  prevAyah: MealAyahEntry | null,
  nextAyah: MealAyahEntry | null,
  block: NormalizedMesaniBlock,
  totalBlocks: number,
  profile: TefsirSurahProfileData,
  hurufTefsir: TefsirHurufMuqattaatCommentary | null
): TefsirLensCommentary {
  const positionInBlock =
    ayah.ayah === block.start_ayah && ayah.ayah === block.end_ayah
      ? 'tek ayetlik bağımsız eksenini'
      : ayah.ayah === block.start_ayah
        ? 'açılış adımını'
        : ayah.ayah === block.end_ayah
          ? 'kapanış ve toparlama halkasını'
          : 'iç akışındaki taşıyıcı halkalarından birini';

  const parts: string[] = [];
  parts.push(
    `Standart (Mushaf) düzeninde ${profile.surah}. sure olan ${profile.name} Suresinin ${ayah.ayah}. ayeti, surenin ${totalBlocks} ana bölümünden ${block.index}. bölümünün (${block.range_label}) ${positionInBlock} oluşturur. Bu bölümün ana konusu şudur: ${block.theme}`
  );

  if (prevAyah) {
    parts.push(
      `Hemen önceki ${prevAyah.ref} ayetinde kurulan "${conciseClause(prevAyah.meal_turkish, 115)}" çizgisini doğrudan devralır.`
    );
  } else if (profile.mushaf_prev_surah) {
    parts.push(
      `Surenin ilk ayeti olarak, kitap sırasındaki önceki sure olan ${profile.mushaf_prev_surah}. ${formatSurahName(
        profile.mushaf_prev_surah
      )} Suresinin ardından yeni bir ana başlık açar.`
    );
  } else {
    parts.push(
      `Bütün Kur'an'ın ilk açılış cümlesi olarak, kitaba başlarken okurun zihnindeki temel dengeyi kurar.`
    );
  }

  if (nextAyah) {
    parts.push(
      `Ardından gelen ${nextAyah.ref} ayetine ("${conciseClause(nextAyah.meal_turkish, 105)}") doğal bir akışla bağlanır.`
    );
  } else if (profile.mushaf_next_surah) {
    parts.push(
      `Surenin son ayeti olarak anlatımı mühürler ve Mushaf sırasındaki sonraki sure olan ${profile.mushaf_next_surah}. ${formatSurahName(
        profile.mushaf_next_surah
      )} Suresine geçiş zemini oluşturur.`
    );
  } else {
    parts.push(
      `Kur'an'ın Mushaf düzenindeki son ayeti olarak kitabın bütün mimarisini tamamlar.`
    );
  }

  const highlights: string[] = [
    `Mushaf bölümü: ${profile.mushaf_section_label}`,
    `Sure içi blok: ${block.index}/${totalBlocks} · ${block.range_label} (${block.title})`,
  ];
  if (hurufTefsir) {
    highlights.push(
      `Kesik harf açılışı: ${hurufTefsir.arabic} (${hurufTefsir.turkish_reading}) · 29 surelik açılış serisinin bir halkası`
    );
  }
  if (prevAyah && nextAyah) {
    highlights.push(`Yakın komşuluk akışı: ${prevAyah.ref} → ${ayah.ref} → ${nextAyah.ref}`);
  } else if (!prevAyah && profile.mushaf_prev_surah) {
    highlights.push(
      `Mushaf geçişi: ${profile.mushaf_prev_surah}. ${formatSurahName(profile.mushaf_prev_surah)} → ${profile.surah}. ${profile.name}`
    );
  } else if (!nextAyah && profile.mushaf_next_surah) {
    highlights.push(
      `Sonraki Mushaf adımı: ${profile.surah}. ${profile.name} → ${profile.mushaf_next_surah}. ${formatSurahName(profile.mushaf_next_surah)}`
    );
  }

  return {
    mode: 'mushaf',
    title: 'Kitap Sırasına Göre Bağlam',
    position_label: `Kitap #${profile.surah} · ${profile.name} ${ayah.ref} (${ayah.ayah}/${profile.ayah_count})`,
    block_label: `Bölüm ${block.index}/${totalBlocks} · ${block.range_label}`,
    block_theme: block.theme,
    commentary: parts.join(' '),
    highlights,
  };
}

function buildInisLens(
  ayah: MealAyahEntry,
  roots: TefsirRootBreakdown[],
  structuralNotes: TefsirStructuralNote[],
  profile: TefsirSurahProfileData,
  hurufTefsir: TefsirHurufMuqattaatCommentary | null
): TefsirLensCommentary {
  const revRank = profile.revelation_rank;
  const firstHere = roots.filter((r) => r.ilk_inis?.is_this_ayah);
  const firstInSurah = roots.filter(
    (r) => r.ilk_inis && !r.ilk_inis.is_this_ayah && r.ilk_inis.is_this_surah
  );
  const earlierRoots = roots.filter(
    (r) => r.ilk_inis && r.ilk_inis.revelation_rank < revRank
  );

  const parts: string[] = [];
  parts.push(
    `İniş (Nüzûl) sırasına göre ${revRank}. sırada inen ${profile.name} Suresi, ${profile.period} dönemin "${profile.nuzul_phase_label}" aşamasına aittir.`
  );

  if (revRank === 1) {
    parts.push(
      `Bu ayet vahiy tarihinin ilk basamağında yer alır; dinleyici henüz sonraki surelerdeki ayrıntılı kavramlarla karşılaşmadığı için mesaj doğrudan temel insan bilincine seslenir.`
    );
  } else {
    const prevName = profile.revelation_prev_surah
      ? `${profile.revelation_prev_surah}. ${formatSurahName(profile.revelation_prev_surah)}`
      : '';
    parts.push(
      `Bu ayet indiğinde dinleyici, ${prevName ? `${prevName} dahil ` : ''}daha önce inmiş ${
        revRank - 1
      } surelik birikimi zihninde taşımaktadır.`
    );
  }

  if (firstHere.length > 0) {
    const names = firstHere
      .slice(0, 4)
      .map((r) => `${shortConceptLabel(r.concept_name) || r.root} (${r.root})`)
      .join(', ');
    parts.push(
      `Vahiy tarihinde ilk kez bu ayette açılan kök kavramlar vardır: ${names}. Okur bu kavramların çekirdek anlamıyla iniş sürecinde ilk defa burada tanışır.`
    );
  } else if (earlierRoots.length > 0) {
    const earliest = [...earlierRoots]
      .sort((a, b) => (a.ilk_inis!.revelation_rank) - (b.ilk_inis!.revelation_rank))
      .slice(0, 2);
    const trace = earliest
      .map(
        (r) =>
          `${shortConceptLabel(r.concept_name) || r.root} (${r.root}, ilk iniş: ${r.ilk_inis!.revelation_rank}. iniş · ${r.ilk_inis!.surah_name} ${r.ilk_inis!.ref})`
      )
      .join(' ve ');
    parts.push(
      `Bu ayetteki kavramlar yeni icat edilmez; daha önceki inişlerde temeli atılan çekirdekler (${trace}) burada yeni bir yaşam bağlamında derinleştirilerek aynı tek mekanizmayı doğrular.`
    );
  } else if (firstInSurah.length > 0) {
    const sample = firstInSurah[0];
    parts.push(
      `Bu ayette kullanılan ${shortConceptLabel(sample.concept_name) || sample.root} (${sample.root}) kavramı, ilk kez yine bu surenin daha erken ayetlerinden ${sample.ilk_inis!.ref}'te açılmıştı ve burada pekiştirilir.`
    );
  } else if (hurufTefsir) {
    const milestoneNote =
      hurufTefsir.revelation_opening_rank === 1
        ? '; vahiy tarihinde kesik harf açılışının ilk örneğidir'
        : profile.surah === 2
          ? '; aynı zamanda Medenî dönemin ilk kesik harfli suresidir'
          : '';
    parts.push(
      `Kesik harf (hurûf-u mukattaa) açılışlarının iniş kronolojisinde bu sure ${hurufTefsir.revelation_opening_rank}. sırada yer alır (toplam ${hurufTefsir.total_opening_surahs} sure içinde${milestoneNote}). Bu açılış, vahyin bu aşamasında dinleyicinin dikkatini hemen ardından gelecek açık mesaja toplar.`
    );
  } else if (structuralNotes.length > 0) {
    const wordsLabel = structuralNotes
      .slice(0, 2)
      .map((n) => n.word)
      .join(' ve ');
    parts.push(
      `Bu kısa ayette bağımsız fiil veya isim kökü yerine doğrudan ${wordsLabel} yapı öğeleri öne çıkar ve surenin bu iniş aşamasındaki vurgusunu keskinleştirir.`
    );
  }

  const highlights: string[] = [
    `İniş aşaması: ${profile.nuzul_phase_label}`,
    `Kronolojik konum: ${revRank}. iniş / 114 sure (${profile.period})`,
  ];
  if (hurufTefsir) {
    highlights.push(
      `Kesik harf iniş sırası: ${hurufTefsir.revelation_opening_rank}/${hurufTefsir.total_opening_surahs} (${hurufTefsir.turkish_reading})`
    );
  }
  if (firstHere.length > 0) {
    highlights.push(
      `İlk kez bu ayette inen kökler (${firstHere.length}): ${firstHere
        .slice(0, 4)
        .map((r) => r.root)
        .join(' · ')}`
    );
  } else if (earlierRoots.length > 0) {
    const oldest = [...earlierRoots].sort(
      (a, b) => a.ilk_inis!.revelation_rank - b.ilk_inis!.revelation_rank
    )[0];
    highlights.push(
      `En erken kök temeli: ${oldest.root} → ${oldest.ilk_inis!.revelation_rank}. iniş (${oldest.ilk_inis!.surah_name} ${oldest.ilk_inis!.ref})`
    );
  }

  return {
    mode: 'revelation',
    title: 'İniş Sırasına Göre Bağlam',
    position_label: `İniş #${revRank} · ${profile.period} · ${profile.name} ${ayah.ref}`,
    block_label: profile.nuzul_phase_label,
    block_theme: profile.nuzul_phase_description,
    commentary: parts.join(' '),
    highlights,
  };
}

function buildCrossRefProofs(
  ayah: MealAyahEntry,
  roots: TefsirRootBreakdown[],
  ctx: TefsirEngineContext
): TefsirCrossRef[] {
  const proofs: TefsirCrossRef[] = [];
  const usedRefs = new Set<string>([ayah.ref]);
  const currentRevRank = ctx.profile.revelation_rank;

  // Prefer thematic roots over generic function roots
  const prioritizedRoots = [
    ...roots.filter((r) => !GENERIC_ROOTS_CANON.has(canonicalArabicRoot(r.root))),
    ...roots.filter((r) => GENERIC_ROOTS_CANON.has(canonicalArabicRoot(r.root))),
  ];

  // Helper to classify chronology tag cleanly
  const makeChronoMeta = (targetSurah: number): {
    tag: TefsirCrossRef['chronology_tag'];
    label: string;
    revRank: number;
  } => {
    const revRank = getRevelationRank(targetSurah);
    if (targetSurah === ayah.surah) {
      return { tag: 'same_surah', label: 'Aynı Sure İçi Paralel', revRank };
    }
    if (ctx.mode === 'revelation') {
      if (revRank < currentRevRank) {
        return {
          tag: 'earlier',
          label: `Önceki İniş Temeli (İniş #${revRank})`,
          revRank,
        };
      }
      return {
        tag: 'later',
        label: `Sonraki İniş Doğrulaması (İniş #${revRank})`,
        revRank,
      };
    }
    return {
      tag: 'general',
      label: `Kur'an İçi Kanıt (Mushaf #${targetSurah})`,
      revRank,
    };
  };

  // 1. Same-root confirming ayahs (up to 3)
  for (const r of prioritizedRoots) {
    if (proofs.length >= 3) break;
    if (!r.slug) continue;
    const occs = ctx.getOccurrencesBySlug(r.slug);
    if (!occs || occs.length === 0) continue;

    const record = ctx.getRootBySlug(r.slug);
    const anchorSet = new Set(
      (record?.anchorAyahs || [])
        .map((a) => {
          const m = a.match(/(\d{1,3}:\d{1,3})/);
          return m ? m[1] : '';
        })
        .filter(Boolean)
    );

    const candidates = occs.filter(
      (o) => !usedRefs.has(o.ref) && Boolean(ctx.getMealTurkishByRef(o.ref))
    );
    if (candidates.length === 0) continue;

    // Sort candidates differently depending on active mode!
    const sorted = [...candidates].sort((a, b) => {
      const aOther = a.surah !== ayah.surah ? 1 : 0;
      const bOther = b.surah !== ayah.surah ? 1 : 0;
      if (aOther !== bOther) return bOther - aOther;

      if (ctx.mode === 'revelation') {
        const aRev = getRevelationRank(a.surah);
        const bRev = getRevelationRank(b.surah);
        const aEarlier = aRev < currentRevRank ? 1 : 0;
        const bEarlier = bRev < currentRevRank ? 1 : 0;
        if (aEarlier !== bEarlier) return bEarlier - aEarlier;
        const aAnchor = anchorSet.has(a.ref) ? 1 : 0;
        const bAnchor = anchorSet.has(b.ref) ? 1 : 0;
        if (aAnchor !== bAnchor) return bAnchor - aAnchor;
        return aRev - bRev;
      }

      const aAnchor = anchorSet.has(a.ref) ? 1 : 0;
      const bAnchor = anchorSet.has(b.ref) ? 1 : 0;
      if (aAnchor !== bAnchor) return bAnchor - aAnchor;
      return a.surah - b.surah || a.ayah - b.ayah;
    });

    const chosen = sorted[0];
    const meal = ctx.getMealTurkishByRef(chosen.ref);
    if (!meal) continue;

    usedRefs.add(chosen.ref);
    const chrono = makeChronoMeta(chosen.surah);

    proofs.push({
      kind: 'same_root',
      chronology_tag: chrono.tag,
      chronology_label: chrono.label,
      ref: chosen.ref,
      surah: chosen.surah,
      surah_name: chosen.surahName,
      revelation_rank: chrono.revRank,
      meal_turkish: meal,
      root_arabic: r.root,
      root_slug: r.slug,
      concept_name: r.concept_name,
      reason:
        ctx.mode === 'revelation' && chrono.tag === 'earlier'
          ? `${shortConceptLabel(r.concept_name) || r.root} (${r.root}) kökünün daha önce ${chrono.revRank}. inişte kurulan aynı tek çekirdek anlamını gösterir.`
          : `${shortConceptLabel(r.concept_name) || r.root} (${r.root}) kökünün başka bir surede hiçbir çelişki olmadan aynı çekirdekle çalıştığını doğrular.`,
    });
  }

  // 2. Mesânî opposite verifying ayahs (up to 2)
  let oppCount = 0;
  for (const r of prioritizedRoots) {
    if (oppCount >= 2 || proofs.length >= 5) break;
    for (const opp of r.zit_kokler) {
      if (oppCount >= 2 || proofs.length >= 5) break;
      if (!opp.slug) continue;
      const occs = ctx.getOccurrencesBySlug(opp.slug);
      if (!occs || occs.length === 0) continue;

      const candidates = occs.filter(
        (o) => !usedRefs.has(o.ref) && Boolean(ctx.getMealTurkishByRef(o.ref))
      );
      if (candidates.length === 0) continue;

      // Prefer same-surah Mesânî contrast first (e.g. 96:10 vs 96:13!), else earliest/clearest
      const sorted = [...candidates].sort((a, b) => {
        const aSame = a.surah === ayah.surah ? 1 : 0;
        const bSame = b.surah === ayah.surah ? 1 : 0;
        if (aSame !== bSame) return bSame - aSame;
        if (ctx.mode === 'revelation') {
          const aEarlier = getRevelationRank(a.surah) < currentRevRank ? 1 : 0;
          const bEarlier = getRevelationRank(b.surah) < currentRevRank ? 1 : 0;
          if (aEarlier !== bEarlier) return bEarlier - aEarlier;
        }
        return a.surah - b.surah || a.ayah - b.ayah;
      });

      const chosen = sorted[0];
      const meal = ctx.getMealTurkishByRef(chosen.ref);
      if (!meal) continue;

      usedRefs.add(chosen.ref);
      const chrono = makeChronoMeta(chosen.surah);
      oppCount += 1;

      proofs.push({
        kind: 'mesani_opposite',
        chronology_tag: chrono.tag,
        chronology_label:
          chosen.surah === ayah.surah
            ? 'Aynı Surede Zıt Kutup (Mesânî)'
            : `Zıt Kutup Doğrulaması (${ctx.mode === 'revelation' ? `İniş #${chrono.revRank}` : `Mushaf #${chosen.surah}`})`,
        ref: chosen.ref,
        surah: chosen.surah,
        surah_name: chosen.surahName,
        revelation_rank: chrono.revRank,
        meal_turkish: meal,
        root_arabic: opp.root,
        root_slug: opp.slug,
        concept_name: opp.concept_name || opp.root,
        reason: `Bu ayetteki ${shortConceptLabel(r.concept_name) || r.root} (${r.root}) kökünün Kur'an içi zıddı olan ${
          shortConceptLabel(opp.concept_name) || opp.root
        } (${opp.root}) kavramını göstererek anlamı tersinden doğrular.`,
      });
    }
  }

  return proofs;
}

/**
 * Synthesizes a complete, zero-contradiction, beginner-friendly Tafsir entry for a single ayah.
 */
export function synthesizeAyahTefsir(
  ayahIndex: number,
  ctx: TefsirEngineContext
): TefsirAyahEntry {
  const ayah = ctx.surahAyahs[ayahIndex];
  const prevAyah = ayahIndex > 0 ? ctx.surahAyahs[ayahIndex - 1] : null;
  const nextAyah =
    ayahIndex < ctx.surahAyahs.length - 1 ? ctx.surahAyahs[ayahIndex + 1] : null;

  const wordInfos = ctx.getWordInfosForRef(ayah.ref);
  const hurufTefsir = buildHurufMuqattaatTefsir(ayah, nextAyah, ctx);
  const ozelAciklama = getSpecialAyahCommentary(ayah.ref);
  const kokAnalizi = buildRootBreakdowns(ayah, ctx);
  const yapisalOgeler = buildStructuralNotes(wordInfos);
  const ayniAyetFuruk = buildSameAyahFuruk(ayah, ctx);
  const sadeAnlatim = buildSadeAnlatim(
    ayah,
    kokAnalizi,
    yapisalOgeler,
    ayniAyetFuruk,
    hurufTefsir
  );

  const block = findMesaniBlockForAyah(ctx.mesaniBlocks, ayah.ayah);
  const standartLens = buildStandartLens(
    ayah,
    prevAyah,
    nextAyah,
    block,
    ctx.mesaniBlocks.length,
    ctx.profile,
    hurufTefsir
  );
  const inisLens = buildInisLens(
    ayah,
    kokAnalizi,
    yapisalOgeler,
    ctx.profile,
    hurufTefsir
  );

  const activeLens = ctx.mode === 'revelation' ? inisLens : standartLens;
  const alternateLens = ctx.mode === 'revelation' ? standartLens : inisLens;

  const dogrulamaAyetleri = buildCrossRefProofs(ayah, kokAnalizi, ctx);

  return {
    surah: ayah.surah,
    ayah: ayah.ayah,
    ref: ayah.ref,
    arabic_uthmani: ayah.arabic_uthmani,
    rasm: ayah.rasm,
    meal_turkish: ayah.meal_turkish,
    sade_anlatim: sadeAnlatim,
    huruf_muqattaat_tefsiri: hurufTefsir,
    ozel_aciklama: ozelAciklama,
    kok_analizi: kokAnalizi,
    yapisal_ogeler: yapisalOgeler,
    ayni_ayet_furuk: ayniAyetFuruk,
    active_lens: activeLens,
    alternate_lens: alternateLens,
    dogrulama_ayetleri: dogrulamaAyetleri,
  };
}

/**
 * Parses TEFSIR_PROMPT.md into clean structured sections for in-app transparency.
 */
export function parseTefsirRulesMarkdown(markdown: string): TefsirRulesDocument {
  const lines = (markdown || '').split(/\r?\n/);
  let title = "Tabula Rasa Kur'an Tefsir Anayasası";
  const sections: Array<{ heading: string; body: string }> = [];
  let currentHeading = '';
  let currentLines: string[] = [];

  const flush = () => {
    if (currentHeading && currentLines.length > 0) {
      sections.push({
        heading: currentHeading,
        body: currentLines.join('\n').trim(),
      });
    }
    currentLines = [];
  };

  for (const line of lines) {
    if (line.startsWith('# ') && !currentHeading) {
      title = line.replace(/^#\s+/, '').trim();
      continue;
    }
    if (line.startsWith('## ')) {
      flush();
      currentHeading = line.replace(/^##\s+/, '').trim();
      continue;
    }
    if (line.trim() === '---') continue;
    if (currentHeading) {
      currentLines.push(line);
    }
  }
  flush();

  return {
    title,
    version: '1.0',
    sections,
  };
}
