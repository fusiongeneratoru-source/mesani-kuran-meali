import type {
  DerivativeItem,
  GrammarRuleEntry,
  ParticlesMapData,
  PrepositionEntry,
  ParticleFurukEntry,
  RootlessConceptEntry,
  RootSummary,
} from '../types/corpus';

const ARABIC_DIACRITICS_REGEX = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
const ARABIC_ALEF_VARIANTS = /[أإآٱ]/g;
const TURKISH_MAP: Record<string, string> = {
  ç: 'c',
  Ç: 'c',
  ğ: 'g',
  Ğ: 'g',
  ı: 'i',
  İ: 'i',
  I: 'i',
  ö: 'o',
  Ö: 'o',
  ş: 's',
  Ş: 's',
  ü: 'u',
  Ü: 'u',
  â: 'a',
  Â: 'a',
  î: 'i',
  Î: 'i',
  û: 'u',
  Û: 'u',
  ē: 'e',
  ā: 'a',
  ī: 'i',
  ū: 'u',
};

/**
 * Normalizes Arabic, Turkish, and Latin text for resilient fuzzy lookup.
 * Strips Arabic diacritics, normalizes alef forms, folds Turkish diacritics,
 * and collapses hyphens/punctuation so `كفر` matches `ك-ف-ر` and `sukur` matches `şükür`.
 */
export function normalizeSearchText(input: string): string {
  if (!input) return '';
  let out = input
    .replace(ARABIC_DIACRITICS_REGEX, '')
    .replace(ARABIC_ALEF_VARIANTS, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه');

  out = out.replace(/[çÇğĞıİIöÖşŞüÜâÂîÎûÛēāīū]/g, (ch) => TURKISH_MAP[ch] ?? ch);
  return out
    .toLowerCase()
    .replace(/[-–—_`'’‘"“”()[\]{}.,;:!?/\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Compact Arabic root canonicalizer: strips hyphens, spaces, and diacritics
 * to produce a stable root key (e.g. "ك-ف-ر" -> "كفر").
 */
export function canonicalArabicRoot(root: string): string {
  if (!root) return '';
  return root
    .replace(ARABIC_DIACRITICS_REGEX, '')
    .replace(ARABIC_ALEF_VARIANTS, 'ا')
    .replace(/[\s\-–—]/g, '')
    .trim();
}

/**
 * Extracts the leading Arabic root sequence (e.g. "ش-ك-ر") from a Mesânî opposite entry
 * like "ش-ك-ر (Ş-K-R)" or "أ-ي-ي (E-Y-Y — Çift Yönlü...)".
 */
export function extractArabicRootFromOpposite(raw: string): string {
  if (!raw) return '';
  const match = raw.match(/([\u0621-\u064A](?:-[\u0621-\u064A]){1,4})/);
  if (match) return match[1];
  const bareArabic = raw.match(/([\u0621-\u064A]{2,5})/);
  return bareArabic ? bareArabic[1] : '';
}

/**
 * Normalizes heterogeneous `derivatives` (array or record) into a flat display list.
 */
export function normalizeDerivatives(raw: unknown): DerivativeItem[] {
  if (!raw) return [];
  if (Array.isArray(raw)) {
    return raw
      .map((item): DerivativeItem | null => {
        if (typeof item === 'string') {
          const splitIdx = item.indexOf(':');
          if (splitIdx > 0) {
            return {
              form: item.slice(0, splitIdx).trim(),
              meaning: item.slice(splitIdx + 1).trim(),
            };
          }
          return { form: item.trim(), meaning: '' };
        }
        if (item && typeof item === 'object') {
          const rec = item as Record<string, unknown>;
          const form = String(rec.form ?? rec.word ?? rec.arabic ?? rec.term ?? '').trim();
          const meaning = String(rec.meaning ?? rec.definition ?? rec.description ?? '').trim();
          if (form || meaning) return { form: form || 'Türev', meaning };
        }
        return null;
      })
      .filter((x): x is DerivativeItem => x !== null);
  }
  if (typeof raw === 'object') {
    return Object.entries(raw as Record<string, unknown>)
      .map(([k, v]) => ({
        form: k.trim(),
        meaning: typeof v === 'string' ? v.trim() : JSON.stringify(v),
      }))
      .filter((item) => item.form.length > 0);
  }
  return [];
}

/**
 * Normalizes heterogeneous `grammar_and_branch_rules` (string or record) into structured entries.
 */
export function normalizeGrammarRules(raw: unknown): GrammarRuleEntry[] {
  if (!raw) return [];
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    return trimmed ? [{ label: 'Bab ve Harf-i Cer İşleyişi', detail: trimmed }] : [];
  }
  if (typeof raw === 'object' && !Array.isArray(raw)) {
    return Object.entries(raw as Record<string, unknown>)
      .map(([k, v]) => ({
        label: k.replace(/_/g, ' ').trim(),
        detail: typeof v === 'string' ? v.trim() : JSON.stringify(v),
      }))
      .filter((entry) => entry.detail.length > 0);
  }
  return [];
}

/**
 * Cleans markdown emphasis and inline code backticks for clean prose rendering.
 */
export function stripMarkdownFormatting(text: string): string {
  return text
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .replace(/\*([^*]+)\*/g, '$1')
    .trim();
}

export interface InlineToken {
  type: 'text' | 'bold' | 'arabic' | 'code';
  value: string;
}

const HAS_ARABIC_REGEX = /[\u0600-\u06FF]/;

/**
 * Splits corpus prose containing `**bold**` and `` `code/arabic` `` markers
 * into structured inline tokens so components render clean typography with zero raw markdown.
 */
export function parseInlineTokens(input: string): InlineToken[] {
  if (!input) return [];
  const tokens: InlineToken[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      pushArabicAwareText(tokens, input.slice(lastIndex, match.index));
    }
    const raw = match[0];
    if (raw.startsWith('**') && raw.endsWith('**')) {
      const inner = raw.slice(2, -2);
      tokens.push({ type: 'bold', value: inner.replace(/`/g, '') });
    } else if (raw.startsWith('`') && raw.endsWith('`')) {
      const inner = raw.slice(1, -1);
      tokens.push({
        type: HAS_ARABIC_REGEX.test(inner) ? 'arabic' : 'code',
        value: inner,
      });
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    pushArabicAwareText(tokens, input.slice(lastIndex));
  }

  return tokens;
}

function pushArabicAwareText(tokens: InlineToken[], segment: string) {
  if (!segment) return;
  if (!HAS_ARABIC_REGEX.test(segment)) {
    tokens.push({ type: 'text', value: segment });
    return;
  }
  const arabicRuns = /([\u0600-\u06FF][\u0600-\u06FF\s\u0640\-–—]*[\u0600-\u06FF]|[\u0600-\u06FF])/g;
  let cursor = 0;
  let m: RegExpExecArray | null;
  while ((m = arabicRuns.exec(segment)) !== null) {
    if (m.index > cursor) {
      tokens.push({ type: 'text', value: segment.slice(cursor, m.index) });
    }
    tokens.push({ type: 'arabic', value: m[0] });
    cursor = arabicRuns.lastIndex;
  }
  if (cursor < segment.length) {
    tokens.push({ type: 'text', value: segment.slice(cursor) });
  }
}

/**
 * Parses `data/EDAT_VE_HARFICER_HARITASI.md` into typed prepositions, particle furûk rules,
 * and rootless/loan key concepts.
 */
export function parseParticlesMarkdown(markdown: string): ParticlesMapData {
  const prepositions: PrepositionEntry[] = [];
  const furuk_rules: ParticleFurukEntry[] = [];
  const rootless_concepts: RootlessConceptEntry[] = [];

  const lines = markdown.split(/\r?\n/);
  let section: 'none' | 'prepositions' | 'furuk' | 'rootless' = 'none';

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.startsWith('### 1.')) {
      section = 'prepositions';
      continue;
    }
    if (line.startsWith('### 2.')) {
      section = 'furuk';
      continue;
    }
    if (line.startsWith('### 3.')) {
      section = 'rootless';
      continue;
    }

    if (section === 'prepositions' && line.startsWith('|')) {
      const cells = line
        .split('|')
        .slice(1, -1)
        .map((c) => c.trim());
      if (cells.length >= 4 && !cells[0].startsWith(':') && !cells[0].startsWith('-') && !cells[0].includes('Harf-i Cer')) {
        const anchor_ayahs = cells[3]
          .split(',')
          .map((s) => stripMarkdownFormatting(s))
          .filter(Boolean);
        prepositions.push({
          arabic: stripMarkdownFormatting(cells[0]),
          core_vector: stripMarkdownFormatting(cells[1]),
          mechanical_function: stripMarkdownFormatting(cells[2]),
          anchor_ayahs,
        });
      }
    } else if (section === 'furuk' && line.startsWith('* ')) {
      const content = line.slice(2).trim();
      const colonMatch = content.match(/^\*\*(.+?):\*\*\s*(.+)$/);
      if (colonMatch) {
        furuk_rules.push({
          title: stripMarkdownFormatting(colonMatch[1]),
          explanation: stripMarkdownFormatting(colonMatch[2]),
        });
      } else {
        const idx = content.indexOf(':');
        if (idx > 0) {
          furuk_rules.push({
            title: stripMarkdownFormatting(content.slice(0, idx)),
            explanation: stripMarkdownFormatting(content.slice(idx + 1)),
          });
        }
      }
    } else if (section === 'rootless' && line.startsWith('|')) {
      const cells = line
        .split('|')
        .slice(1, -1)
        .map((c) => c.trim());
      if (cells.length >= 4 && !cells[0].startsWith(':') && !cells[0].startsWith('-') && !cells[0].includes('Kavram')) {
        const occ = Number.parseInt(stripMarkdownFormatting(cells[1]).replace(/\D/g, ''), 10) || 0;
        rootless_concepts.push({
          arabic: stripMarkdownFormatting(cells[0]),
          occurrences: occ,
          etymology: stripMarkdownFormatting(cells[2]),
          core_meaning: stripMarkdownFormatting(cells[3]),
        });
      }
    }
  }

  return {
    prepositions,
    furuk_rules,
    rootless_concepts,
    proper_names: [],
    huruf_muqattaat: null,
  };
}

/**
 * Parses `data/particles_and_prepositions.json` (v3.1) into typed five-layer rootless data:
 * Harf-i Cer, Logical & Structural Particles, Rootless Concepts, 77 Proper Names (PN),
 * and 14 Hurûf-u Mukattaa (INL) combinations.
 */
export function parseParticlesJson(raw: unknown): ParticlesMapData {
  if (!raw || typeof raw !== 'object') {
    return {
      prepositions: [],
      furuk_rules: [],
      rootless_concepts: [],
      proper_names: [],
      huruf_muqattaat: null,
    };
  }
  const obj = raw as Record<string, unknown>;
  const meta = (obj.meta ?? {}) as Record<string, unknown>;

  const prepositions: PrepositionEntry[] = [];
  const rawPreps = (obj.prepositions_harf_i_cer ?? {}) as Record<string, Record<string, unknown>>;
  for (const [arabic, info] of Object.entries(rawPreps)) {
    if (!info || typeof info !== 'object') continue;
    prepositions.push({
      arabic: arabic.trim(),
      latin: typeof info.latin === 'string' ? info.latin.trim() : undefined,
      corpus_lemmas: Array.isArray(info.corpus_lemmas)
        ? info.corpus_lemmas.map((l) => String(l).trim()).filter(Boolean)
        : [],
      core_vector: String(info.core_vector ?? '').trim(),
      mechanical_function: String(info.mechanical_rule ?? info.mechanical_function ?? '').trim(),
      anchor_ayahs: Array.isArray(info.quranic_anchors)
        ? info.quranic_anchors.map((a) => String(a).trim()).filter(Boolean)
        : [],
    });
  }

  const furuk_rules: ParticleFurukEntry[] = [];
  const rawLogical = (obj.logical_and_structural_particles ?? {}) as Record<
    string,
    Record<string, unknown>
  >;
  for (const [title, info] of Object.entries(rawLogical)) {
    if (!info || typeof info !== 'object') continue;
    furuk_rules.push({
      title: title.trim(),
      category: typeof info.category === 'string' ? info.category.trim() : undefined,
      corpus_lemmas: Array.isArray(info.corpus_lemmas)
        ? info.corpus_lemmas.map((l) => String(l).trim()).filter(Boolean)
        : [],
      explanation: String(info.mechanical_difference ?? info.explanation ?? '').trim(),
      anchor_ayahs: Array.isArray(info.quranic_anchors)
        ? info.quranic_anchors.map((a) => String(a).trim()).filter(Boolean)
        : [],
    });
  }

  const rootless_concepts: RootlessConceptEntry[] = [];
  const rawRootless = (obj.rootless_core_concepts_in_corpus ?? {}) as Record<
    string,
    Record<string, unknown>
  >;
  for (const [arabic, info] of Object.entries(rawRootless)) {
    if (!info || typeof info !== 'object') continue;
    rootless_concepts.push({
      arabic: arabic.trim(),
      corpus_lemmas: Array.isArray(info.corpus_lemmas)
        ? info.corpus_lemmas.map((l) => String(l).trim()).filter(Boolean)
        : [],
      occurrences: Number(info.occurrences ?? 0) || 0,
      etymology: String(info.etymology_and_cognates ?? info.etymology ?? '').trim(),
      core_meaning: String(info.tabula_rasa_core ?? info.core_meaning ?? '').trim(),
    });
  }
  rootless_concepts.sort((a, b) => b.occurrences - a.occurrences);

  const proper_names: ParticlesMapData['proper_names'] = [];
  const rawPn = (obj.rootless_proper_names_and_figures ?? {}) as Record<
    string,
    Record<string, unknown>
  >;
  for (const [arabic, info] of Object.entries(rawPn)) {
    if (!info || typeof info !== 'object') continue;
    proper_names.push({
      arabic: arabic.trim(),
      corpus_lemmas: Array.isArray(info.corpus_lemmas)
        ? info.corpus_lemmas.map((l) => String(l).trim()).filter(Boolean)
        : [],
      occurrences: Number(info.occurrences ?? 0) || 0,
      etymology: String(info.etymology_and_cognates ?? '').trim(),
      core_meaning: String(info.tabula_rasa_core ?? '').trim(),
    });
  }
  proper_names.sort((a, b) => b.occurrences - a.occurrences);

  let huruf_muqattaat: ParticlesMapData['huruf_muqattaat'] = null;
  const rawInl = obj.huruf_muqattaat_inl as Record<string, unknown> | undefined;
  if (rawInl && typeof rawInl === 'object') {
    const inlMeta = (rawInl.meta ?? {}) as Record<string, unknown>;
    const rawCombos = (rawInl.combinations ?? {}) as Record<string, Record<string, unknown>>;
    const combinations = Object.entries(rawCombos)
      .map(([arabic, info]) => ({
        arabic: arabic.trim(),
        corpus_lemmas: Array.isArray(info?.corpus_lemmas)
          ? info.corpus_lemmas.map((l) => String(l).trim()).filter(Boolean)
          : [],
        occurrences: Number(info?.occurrences ?? 0) || 0,
        refs: Array.isArray(info?.refs) ? info.refs.map((r) => String(r).trim()).filter(Boolean) : [],
      }))
      .sort((a, b) => b.occurrences - a.occurrences);

    huruf_muqattaat = {
      total_occurrences: Number(inlMeta.total_occurrences ?? 30),
      unique_combinations: Number(inlMeta.unique_combinations ?? combinations.length),
      surah_count: Number(inlMeta.surah_count ?? 29),
      tabula_rasa_rule: String(inlMeta.tabula_rasa_rule ?? '').trim(),
      combinations,
    };
  }

  return {
    version: typeof meta.version === 'string' ? meta.version : undefined,
    prepositions,
    furuk_rules,
    rootless_concepts,
    proper_names,
    huruf_muqattaat,
  };
}

/**
 * Extracts the first `surah:ayah` reference (e.g. "1:1" from "1:1 (بِسْمِ)" or "2:31" from "2:31-37").
 */
export function extractAyahRefFromText(text: string): string | null {
  if (!text) return null;
  const match = text.match(/(\d{1,3})\s*:\s*(\d{1,3})/);
  if (!match) return null;
  const surah = Number(match[1]);
  const ayah = Number(match[2]);
  if (surah < 1 || surah > 114 || ayah < 1 || ayah > 286) return null;
  return `${surah}:${ayah}`;
}

/**
 * Strips Arabic tashkeel / diacritical marks and Quranic pause marks to expose bare Rasm-ı Osmânî.
 */
export function stripTashkeel(text: string): string {
  if (!text) return '';
  return text
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u06DF-\u06E8\u06EA-\u06ED]/g, '')
    .trim();
}

const UTHMANI_BASMALA_RE = /^ب[\u064B-\u065F]*سْمِ\s+ٱللَّهِ\s+ٱلرَّحْمَٰنِ\s+ٱلرَّحِيمِ\s+/;

/**
 * Strips the surah-opening Basmala header from ayah 1 of surahs other than 1 (Fâtiha) and 9 (Tevbe),
 * keeping token positions aligned 1-to-1 with `quranic-corpus-morphology-0.4.txt`
 * (including shadda-marked Basmala openings in 95:1 and 97:1).
 */
export function stripSurahBasmala(surah: number, ayah: number, text: string): string {
  if (ayah === 1 && surah !== 1 && surah !== 9 && UTHMANI_BASMALA_RE.test(text)) {
    return text.replace(UTHMANI_BASMALA_RE, '').trim();
  }
  return text.trim();
}

export const BUCKWALTER_TO_ARABIC: Record<string, string> = {
  A: 'أ',
  b: 'ب',
  t: 'ت',
  v: 'ث',
  j: 'ج',
  H: 'ح',
  x: 'خ',
  d: 'د',
  '*': 'ذ',
  r: 'ر',
  z: 'ز',
  s: 'س',
  $: 'ش',
  S: 'ص',
  D: 'ض',
  T: 'ط',
  Z: 'ظ',
  E: 'ع',
  g: 'غ',
  f: 'ف',
  q: 'ق',
  k: 'ك',
  l: 'ل',
  m: 'م',
  n: 'ن',
  h: 'ه',
  w: 'و',
  y: 'ي',
  "'": 'أ',
  '>': 'أ',
  '<': 'إ',
  '&': 'ؤ',
  '}': 'ئ',
  Y: 'ى',
};

/**
 * Converts a Buckwalter root string (e.g. `kfr`, `Alh`) into hyphenated Arabic letters (`ك-ف-ر`, `أ-ل-ه`).
 */
export function buckwalterRootToArabic(bw: string): string {
  if (!bw) return '';
  return [...bw].map((ch) => BUCKWALTER_TO_ARABIC[ch] ?? ch).join('-');
}

export interface ParsedMorphologyFeatures {
  rootBw: string | null;
  lemma: string;
  pos: string;
}

/**
 * Parses the feature column of a line in `quranic-corpus-morphology-0.4.txt`
 * (e.g. `STEM|POS:V|PERF|ROOT:kfr|LEM:kafara|3MS`).
 */
export function parseMorphologyFeatures(features: string): ParsedMorphologyFeatures {
  if (!features) return { rootBw: null, lemma: '', pos: '' };
  let rootBw: string | null = null;
  let lemma = '';
  let pos = '';
  const parts = features.split('|');
  for (const part of parts) {
    if (part.startsWith('ROOT:')) {
      rootBw = part.slice(5);
    } else if (part.startsWith('LEM:')) {
      lemma = part.slice(4);
    } else if (part.startsWith('POS:')) {
      pos = part.slice(4);
    }
  }
  return { rootBw, lemma, pos };
}

export const SURAH_NAMES: Record<number, string> = {
  1: 'Fâtiha', 2: 'Bakara', 3: 'Âl-i İmrân', 4: 'Nisâ', 5: 'Mâide',
  6: 'En’âm', 7: 'A’râf', 8: 'Enfâl', 9: 'Tevbe', 10: 'Yûnus',
  11: 'Hûd', 12: 'Yûsuf', 13: 'Ra’d', 14: 'İbrâhîm', 15: 'Hicr',
  16: 'Nahl', 17: 'İsrâ', 18: 'Kehf', 19: 'Meryem', 20: 'Tâhâ',
  21: 'Enbiyâ', 22: 'Hac', 23: 'Mü’minûn', 24: 'Nûr', 25: 'Furkān',
  26: 'Şuarâ', 27: 'Neml', 28: 'Kasas', 29: 'Ankebût', 30: 'Rûm',
  31: 'Lokmân', 32: 'Secde', 33: 'Ahzâb', 34: 'Sebe’', 35: 'Fâtır',
  36: 'Yâsîn', 37: 'Sâffât', 38: 'Sâd', 39: 'Zümer', 40: 'Mü’min',
  41: 'Fussilet', 42: 'Şûrâ', 43: 'Zuhruf', 44: 'Duhân', 45: 'Câsiye',
  46: 'Ahkāf', 47: 'Muhammed', 48: 'Fetih', 49: 'Hucurât', 50: 'Kāf',
  51: 'Zâriyât', 52: 'Tûr', 53: 'Necm', 54: 'Kamer', 55: 'Rahmân',
  56: 'Vâkıa', 57: 'Hadîd', 58: 'Mücâdele', 59: 'Haşr', 60: 'Mümtehine',
  61: 'Saf', 62: 'Cuma', 63: 'Münâfikūn', 64: 'Tegābün', 65: 'Talâk',
  66: 'Tahrîm', 67: 'Mülk', 68: 'Kalem', 69: 'Hâkka', 70: 'Meâric',
  71: 'Nûh', 72: 'Cin', 73: 'Müzzemmil', 74: 'Müddessir', 75: 'Kıyâmet',
  76: 'İnsân', 77: 'Mürselât', 78: 'Nebe’', 79: 'Nâziât', 80: 'Abese',
  81: 'Tekvîr', 82: 'İnfitâr', 83: 'Mutaffifîn', 84: 'İnşikāk', 85: 'Bürûc',
  86: 'Târık', 87: 'A’lâ', 88: 'Gāşiye', 89: 'Fecr', 90: 'Beled',
  91: 'Şems', 92: 'Leyl', 93: 'Duhâ', 94: 'İnşirâh', 95: 'Tîn',
  96: 'Alak', 97: 'Kadir', 98: 'Beyyine', 99: 'Zilzâl', 100: 'Âdiyât',
  101: 'Kāria', 102: 'Tekâsür', 103: 'Asr', 104: 'Hümeze', 105: 'Fîl',
  106: 'Kureyş', 107: 'Mâûn', 108: 'Kevser', 109: 'Kâfirûn', 110: 'Nasr',
  111: 'Tebbet', 112: 'İhlâs', 113: 'Felak', 114: 'Nâs',
};

/**
 * Extracts total locked root count from `LOCKED_ROOTS_SUMMARY.md` header or row count.
 */
export function parseLockedSummaryCount(markdown: string): number {
  const headerMatch = markdown.match(/Toplam Mühürlü Kök:\*\*\s*([\d.,]+)/i);
  if (headerMatch) {
    const parsed = Number.parseInt(headerMatch[1].replace(/[.,]/g, ''), 10);
    if (!Number.isNaN(parsed) && parsed > 0) return parsed;
  }
  const rows = markdown
    .split(/\r?\n/)
    .filter((l) => l.startsWith('| `') && l.includes('|'));
  return rows.length;
}

export type RootSortKey = 'rank' | 'frequency' | 'ayahs' | 'alpha';

/**
 * Filters and sorts RootSummary items deterministically.
 */
export function filterAndSortRoots(
  roots: RootSummary[],
  query: string,
  stageId: string,
  sortBy: RootSortKey
): RootSummary[] {
  const qNorm = normalizeSearchText(query);
  const qCompact = qNorm.replace(/\s+/g, '');

  const filtered = roots.filter((item) => {
    if (stageId && stageId !== 'all' && item.stage_id !== stageId) {
      return false;
    }
    if (!qNorm) return true;

    const arabicCompact = canonicalArabicRoot(item.root);
    const latinCompact = normalizeSearchText(item.root_latin).replace(/\s+/g, '');
    const haystack = normalizeSearchText(
      `${item.root} ${item.root_latin} ${item.concept_name} ${item.unified_core_mechanism} ${item.physical_core}`
    );

    return (
      haystack.includes(qNorm) ||
      arabicCompact.includes(qCompact) ||
      latinCompact.includes(qCompact)
    );
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (sortBy === 'frequency') {
      return b.total_occurrences - a.total_occurrences || a.rank - b.rank;
    }
    if (sortBy === 'ayahs') {
      return b.unique_ayahs_count - a.unique_ayahs_count || a.rank - b.rank;
    }
    if (sortBy === 'alpha') {
      return a.concept_name.localeCompare(b.concept_name, 'tr');
    }
    return a.rank - b.rank || b.total_occurrences - a.total_occurrences;
  });

  return sorted;
}

/**
 * Deterministic chronological ordering for all 30 Faz 1 stages:
 * top_100 -> second_100 -> etap_2_5 -> etap_3 -> etap_3c..3z -> etap_3aa..3ab..
 */
export function orderStageId(id: string): number {
  if (id === 'top_100') return 1;
  if (id === 'second_100') return 2;
  if (id === 'etap_2_5') return 3;
  if (id === 'etap_3') return 4;
  const single = id.match(/^etap_3([a-z])$/i);
  if (single) return 10 + (single[1].toLowerCase().charCodeAt(0) - 96);
  const dbl = id.match(/^etap_3([a-z])([a-z])$/i);
  if (dbl) {
    const hi = dbl[1].toLowerCase().charCodeAt(0) - 96;
    const lo = dbl[2].toLowerCase().charCodeAt(0) - 96;
    return 40 + hi * 26 + lo;
  }
  return 9999;
}

/**
 * Human-readable stage label from stage filename stem (e.g. `top_100` -> `Etap 1 (İlk 100)`, `etap_3ab` -> `Etap 3AB`).
 */
export function formatStageLabel(stageId: string): string {
  if (stageId === 'top_100') return 'Etap 1 (İlk 100)';
  if (stageId === 'second_100') return 'Etap 2 (İkinci 100)';
  if (stageId === 'etap_2_5') return 'Etap 2.5';
  if (stageId === 'etap_3') return 'Etap 3A/3B';
  const m = stageId.match(/^etap_3([a-z]{1,2})$/i);
  if (m) return `Etap 3${m[1].toUpperCase()}`;
  return stageId.replace(/_/g, ' ');
}
