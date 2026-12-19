import type {
  AyahWordMatch,
  AyahWordToken,
  MealWordInfo,
  ParticlesMapData,
  PrepositionEntry,
  ProperNameEntry,
  RawMorphSegment,
  RootlessConceptEntry,
  WordMorphSegment,
} from '../types/corpus';
import {
  getProperNameByArabicSurface,
  getProperNameByLemma,
} from './properNamesDictionary';

export type { MealWordInfo, RawMorphSegment, WordMorphSegment };

interface FunctionalLexiconEntry {
  category: string;
  shortBadge: string;
  title: string;
  meaning: string;
  detailNote?: string;
}

interface AffixDescriptor {
  label: string;
  meaning: string;
  shortPhrase: string;
  defaultArabic: string;
}

interface StemDescriptor {
  kind: 'particle' | 'proper_name' | 'muqattaat' | 'functional';
  category: string;
  shortBadge: string;
  title: string;
  meaning: string;
  segmentLabel: string;
  segmentMeaning: string;
  detailNote?: string;
}

/**
 * Convert Quranic Arabic Corpus (QAC) Buckwalter transliteration piece into readable Arabic.
 */
const QAC_BUCKWALTER_MAP: Record<string, string> = {
  "'": 'ء',
  '>': 'أ',
  '&': 'ؤ',
  '<': 'إ',
  '}': 'ئ',
  A: 'ا',
  b: 'ب',
  p: 'ة',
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
  Y: 'ى',
  y: 'ي',
  F: 'ً',
  N: 'ٌ',
  K: 'ٍ',
  a: 'َ',
  u: 'ُ',
  i: 'ِ',
  '~': 'ّ',
  o: 'ْ',
  '^': 'ٓ',
  '#': 'ء',
  '`': 'ٰ',
  '{': 'ٱ',
  ':': '',
  '@': '',
  '"': '',
  '[': '',
  ';': '',
  ',': '',
  '.': '',
  '!': '',
  '-': '',
  '+': '',
  '%': '',
  ']': '',
  '_': '',
};

export function buckwalterSegmentToArabic(bw: string): string {
  if (!bw) return '';
  let out = '';
  for (let i = 0; i < bw.length; i += 1) {
    const ch = bw[i];
    out += QAC_BUCKWALTER_MAP[ch] ?? '';
  }
  return out.trim();
}

/**
 * Normalize Arabic surface forms for reliable matching against rootless particles,
 * proper names, and common functional words (pronouns, relatives, negations).
 */
export function normalizeArabicWordForLookup(raw: string): string {
  return raw
    .replace(/[\u064B-\u065F\u0640\u0670\u06D6-\u06ED\u0610-\u061A\u06E5\u06E6]/g, '')
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/[ئؤ]/g, 'ء')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\u0621-\u064A]/g, '')
    .trim();
}

/**
 * All 24 QAC prefix patterns appearing across the entire 77,429-word Quranic corpus.
 */
const PREFIX_DESCRIPTORS: Record<string, AffixDescriptor> = {
  'DET|Al+': {
    label: 'Belirlilik Takısı',
    meaning: 'belirli / o (tanımlık)',
    shortPhrase: '',
    defaultArabic: 'الـ',
  },
  'CONJ|w:CONJ+': {
    label: 'Atıf Bağlacı',
    meaning: 've',
    shortPhrase: 've',
    defaultArabic: 'وَ',
  },
  'CONJ|f:CONJ+': {
    label: 'Sıralı Atıf Bağlacı',
    meaning: 'ardından / ve hemen',
    shortPhrase: 'ardından',
    defaultArabic: 'فَـ',
  },
  'REM|f:REM+': {
    label: 'Geçiş / Başlangıç Bağlacı',
    meaning: 'öyleyse / bunun üzerine / işte',
    shortPhrase: 'öyleyse',
    defaultArabic: 'فَـ',
  },
  'REM|w:REM+': {
    label: 'Yeni Cümle Bağlacı',
    meaning: 've / öte yandan',
    shortPhrase: 've',
    defaultArabic: 'وَ',
  },
  'CIRC|w:CIRC+': {
    label: 'Durum (Hâl) Bağlacı',
    meaning: '... hâlde / iken',
    shortPhrase: '... hâlde',
    defaultArabic: 'وَ',
  },
  'SUP|f:SUP+': {
    label: 'Akış / Pekiştirme Bağlacı',
    meaning: 'işte / nitekim',
    shortPhrase: 'işte',
    defaultArabic: 'فَـ',
  },
  'SUP|w:SUP+': {
    label: 'Akış Bağlacı',
    meaning: 've',
    shortPhrase: 've',
    defaultArabic: 'وَ',
  },
  'RSLT|f:RSLT+': {
    label: 'Sonuç (Cevap) Bağlacı',
    meaning: 'o hâlde / bunun sonucunda',
    shortPhrase: 'o hâlde',
    defaultArabic: 'فَـ',
  },
  'CAUS|f:CAUS+': {
    label: 'Sebep Bağlacı',
    meaning: 'böylece / dolayısıyla',
    shortPhrase: 'böylece',
    defaultArabic: 'فَـ',
  },
  'COM|w:COM+': {
    label: 'Birliktelik Bağlacı',
    meaning: 'ile birlikte',
    shortPhrase: 'ile birlikte',
    defaultArabic: 'وَ',
  },
  'P|bi+': {
    label: 'Harf-i Cer (بِـ)',
    meaning: 'ile / aracılığıyla / -de',
    shortPhrase: 'ile',
    defaultArabic: 'بِـ',
  },
  'P|l:P+': {
    label: 'Aidiyet / Yönelim Harf-i Ceri (لِـ)',
    meaning: 'için / -e / -a ait',
    shortPhrase: 'için',
    defaultArabic: 'لِـ',
  },
  'P|ka+': {
    label: 'Benzetme Harf-i Ceri (كَـ)',
    meaning: 'gibi / benzeri',
    shortPhrase: 'gibi',
    defaultArabic: 'كَـ',
  },
  'P|w:P+': {
    label: 'Yemin Harf-i Ceri (وَ)',
    meaning: '... üzerine tanık olsun / ant olsun',
    shortPhrase: 'ant olsun',
    defaultArabic: 'وَ',
  },
  'P|ta+': {
    label: 'Yemin Harf-i Ceri (تَـ)',
    meaning: '... üzerine tanık olsun / ant olsun',
    shortPhrase: 'ant olsun',
    defaultArabic: 'تَـ',
  },
  'PRP|l:PRP+': {
    label: 'Amaç / Gerekçe Eki (لِـ)',
    meaning: '... diye / ... için',
    shortPhrase: '... için',
    defaultArabic: 'لِـ',
  },
  'IMPV|l:IMPV+': {
    label: 'Emir Lâmı (لْـ)',
    meaning: '... -sın / ... yapsın',
    shortPhrase: 'emriyle',
    defaultArabic: 'لْـ',
  },
  'EMPH|l:EMPH+': {
    label: 'Pekiştirme / Vurgu Lâmı (لَـ)',
    meaning: 'kesinlikle / elbette',
    shortPhrase: 'kesinlikle',
    defaultArabic: 'لَـ',
  },
  'INTG|A:INTG+': {
    label: 'Soru Ön Eki (أَ)',
    meaning: '-mı / -mi? (soru)',
    shortPhrase: 'acaba / -mı',
    defaultArabic: 'أَ',
  },
  'EQ|A:EQ+': {
    label: 'Eşitlik Soru Eki (أَ)',
    meaning: 'ister ... ister ...',
    shortPhrase: 'ister',
    defaultArabic: 'أَ',
  },
  'VOC|ya+': {
    label: 'Seslenme Ön Eki (يَا)',
    meaning: 'Ey!',
    shortPhrase: 'Ey',
    defaultArabic: 'يَا',
  },
  'VOC|ha+': {
    label: 'Dikkat / Uyarı Ön Eki (هَا)',
    meaning: 'işte / bakınız',
    shortPhrase: 'işte',
    defaultArabic: 'هَا',
  },
  'FUT|sa+': {
    label: 'Yakın Gelecek Eki (سَـ)',
    meaning: 'yakında / -ecek',
    shortPhrase: 'yakında',
    defaultArabic: 'سَـ',
  },
};

/**
 * Pronominal suffix metadata (person + number + gender) for QAC PRON tags.
 */
interface PronInfo {
  label: string;
  subj: string;
  dat: string;   // ona, onlara, sana...
  abl: string;   // ondan, onlardan, senden...
  loc: string;   // onda, onlarda, sende...
  gen: string;   // onun, onların, senin...
  instr: string; // onunla, onlarla, seninle...
  acc: string;   // onu, onları, seni...
  summary: string;
}

const PRONOUN_TABLE: Record<string, PronInfo> = {
  '1S': {
    label: '1. Tekil Kişi Zamiri',
    subj: 'ben',
    dat: 'bana',
    abl: 'benden',
    loc: 'bende',
    gen: 'benim',
    instr: 'benimle',
    acc: 'beni',
    summary: 'ben / beni / bana / benim',
  },
  '1P': {
    label: '1. Çoğul Kişi Zamiri',
    subj: 'biz',
    dat: 'bize',
    abl: 'bizden',
    loc: 'bizde',
    gen: 'bizim',
    instr: 'bizimle',
    acc: 'bizi',
    summary: 'biz / bizi / bize / bizim',
  },
  '2MS': {
    label: '2. Tekil Eril Kişi Zamiri',
    subj: 'sen',
    dat: 'sana',
    abl: 'senden',
    loc: 'sende',
    gen: 'senin',
    instr: 'seninle',
    acc: 'seni',
    summary: 'sen / seni / sana / senin',
  },
  '2FS': {
    label: '2. Tekil Dişil Kişi Zamiri',
    subj: 'sen (dişil)',
    dat: 'sana',
    abl: 'senden',
    loc: 'sende',
    gen: 'senin',
    instr: 'seninle',
    acc: 'seni',
    summary: 'sen / seni / sana / senin',
  },
  '2D': {
    label: '2. İkil Kişi Zamiri',
    subj: 'ikiniz',
    dat: 'ikinize',
    abl: 'ikinizden',
    loc: 'ikinizde',
    gen: 'ikinizin',
    instr: 'ikinizle',
    acc: 'ikinizi',
    summary: 'ikiniz / ikinizi / ikinize',
  },
  '2MD': {
    label: '2. İkil Eril Kişi Zamiri',
    subj: 'ikiniz',
    dat: 'ikinize',
    abl: 'ikinizden',
    loc: 'ikinizde',
    gen: 'ikinizin',
    instr: 'ikinizle',
    acc: 'ikinizi',
    summary: 'ikiniz / ikinizi / ikinize',
  },
  '2FD': {
    label: '2. İkil Dişil Kişi Zamiri',
    subj: 'ikiniz',
    dat: 'ikinize',
    abl: 'ikinizden',
    loc: 'ikinizde',
    gen: 'ikinizin',
    instr: 'ikinizle',
    acc: 'ikinizi',
    summary: 'ikiniz / ikinizi / ikinize',
  },
  '2MP': {
    label: '2. Çoğul Kişi Zamiri',
    subj: 'siz',
    dat: 'size',
    abl: 'sizden',
    loc: 'sizde',
    gen: 'sizin',
    instr: 'sizinle',
    acc: 'sizi',
    summary: 'siz / sizi / size / sizin',
  },
  '2FP': {
    label: '2. Çoğul Dişil Kişi Zamiri',
    subj: 'sizler (kadınlar)',
    dat: 'size',
    abl: 'sizden',
    loc: 'sizde',
    gen: 'sizin',
    instr: 'sizinle',
    acc: 'sizi',
    summary: 'sizler (kadınlar) / size / sizin',
  },
  '3MS': {
    label: '3. Tekil Eril Kişi Zamiri',
    subj: 'o',
    dat: 'ona',
    abl: 'ondan',
    loc: 'onda',
    gen: 'onun',
    instr: 'onunla',
    acc: 'onu',
    summary: 'o / onu / ona / onun',
  },
  '3FS': {
    label: '3. Tekil Dişil Kişi Zamiri',
    subj: 'o (dişil)',
    dat: 'ona',
    abl: 'ondan',
    loc: 'onda',
    gen: 'onun',
    instr: 'onunla',
    acc: 'onu',
    summary: 'o / onu / ona / onun',
  },
  '3D': {
    label: '3. İkil Kişi Zamiri',
    subj: 'o ikisi',
    dat: 'o ikisine',
    abl: 'o ikisinden',
    loc: 'o ikisinde',
    gen: 'o ikisinin',
    instr: 'o ikisiyle',
    acc: 'o ikisini',
    summary: 'o ikisi / o ikisine / o ikisinin',
  },
  '3MD': {
    label: '3. İkil Eril Kişi Zamiri',
    subj: 'o ikisi',
    dat: 'o ikisine',
    abl: 'o ikisinden',
    loc: 'o ikisinde',
    gen: 'o ikisinin',
    instr: 'o ikisiyle',
    acc: 'o ikisini',
    summary: 'o ikisi / o ikisine / o ikisinin',
  },
  '3FD': {
    label: '3. İkil Dişil Kişi Zamiri',
    subj: 'o ikisi (dişil)',
    dat: 'o ikisine',
    abl: 'o ikisinden',
    loc: 'o ikisinde',
    gen: 'o ikisinin',
    instr: 'o ikisiyle',
    acc: 'o ikisini',
    summary: 'o ikisi / o ikisine / o ikisinin',
  },
  '3MP': {
    label: '3. Çoğul Kişi Zamiri',
    subj: 'onlar',
    dat: 'onlara',
    abl: 'onlardan',
    loc: 'onlarda',
    gen: 'onların',
    instr: 'onlarla',
    acc: 'onları',
    summary: 'onlar / onları / onlara / onların',
  },
  '3FP': {
    label: '3. Çoğul Dişil Kişi Zamiri',
    subj: 'onlar (kadınlar)',
    dat: 'onlara',
    abl: 'onlardan',
    loc: 'onlarda',
    gen: 'onların',
    instr: 'onlarla',
    acc: 'onları',
    summary: 'onlar (kadınlar) / onlara / onların',
  },
};

/**
 * Exhaustive lexicon of ALL non-PN / non-INL rootless stems appearing in QAC morphology.
 * Keyed by `${pos}|${lemma}` (exact match) with fallback by `lemma` below.
 */
const STEM_BY_POS_LEMMA: Record<string, StemDescriptor> = {
  // Prepositions (Harf-i Cer)
  'P|min': {
    kind: 'particle',
    category: 'Köksüz Katman · Harf-i Cer',
    shortBadge: 'edat',
    title: 'min (مِنْ)',
    meaning: 'Başlangıç noktası, kaynak, ayrılma veya bir bütünden parça ("-den / -dan / içinden") bildirir.',
    segmentLabel: 'Harf-i Cer',
    segmentMeaning: '-den / -dan (kaynak, ayrılma)',
  },
  'P|fiY': {
    kind: 'particle',
    category: 'Köksüz Katman · Harf-i Cer',
    shortBadge: 'edat',
    title: 'fî (فِي)',
    meaning: 'İçinde yer alma, kap/alan kuşatması ve süreç içi konum ("içinde / -de") bildirir.',
    segmentLabel: 'Harf-i Cer',
    segmentMeaning: 'içinde / -de (zarfiyet)',
  },
  'P|EalaY`': {
    kind: 'particle',
    category: 'Köksüz Katman · Harf-i Cer',
    shortBadge: 'edat',
    title: 'alâ (عَلَىٰ)',
    meaning: 'Üzerinde konumlanma, üstünlük, yükümlülük veya karşıt yönelim ("üzerinde / üzerine / aleyhine") bildirir.',
    segmentLabel: 'Harf-i Cer',
    segmentMeaning: 'üzerinde / üzerine',
  },
  'P|<ilaY`': {
    kind: 'particle',
    category: 'Köksüz Katman · Harf-i Cer',
    shortBadge: 'edat',
    title: 'ilâ (إِلَىٰ)',
    meaning: 'Yönelme ve varış hedefi ("-e / -a doğru") belirtir.',
    segmentLabel: 'Harf-i Cer',
    segmentMeaning: '-e / -a doğru (yönelim)',
  },
  'P|Ean': {
    kind: 'particle',
    category: 'Köksüz Katman · Harf-i Cer',
    shortBadge: 'edat',
    title: 'an (عَنْ)',
    meaning: 'Bir merkezden uzaklaşma, aşma, ayrılma veya bir konu hakkında olma ("-den uzak / hakkında") bildirir.',
    segmentLabel: 'Harf-i Cer',
    segmentMeaning: '-den uzak / hakkında',
  },
  'P|Hat~aY`': {
    kind: 'particle',
    category: 'Köksüz Katman · Harf-i Cer',
    shortBadge: 'edat',
    title: 'hattâ (حَتَّىٰ)',
    meaning: 'Son sınır ve varış noktası ("-inceye değin / ta ki") belirtir.',
    segmentLabel: 'Sınır Edatı',
    segmentMeaning: '-inceye değin / ta ki',
  },
  'P|maE2': {
    kind: 'particle',
    category: 'Köksüz Katman · Harf-i Cer / Zarf',
    shortBadge: 'edat',
    title: 'mea (مَعَ)',
    meaning: 'Eş zamanlı birliktelik ve ortaklık ("ile birlikte / yanında") bildirir.',
    segmentLabel: 'Birliktelik Edatı',
    segmentMeaning: 'ile birlikte / yanında',
  },
  'LOC|maE': {
    kind: 'particle',
    category: 'Köksüz Katman · Birliktelik Zarfı',
    shortBadge: 'zarf',
    title: 'mea (مَعَ)',
    meaning: 'Eş zamanlı birliktelik, yoldaşlık ve ortak konum ("ile birlikte / yanında") bildirir.',
    segmentLabel: 'Birliktelik Zarfı',
    segmentMeaning: 'ile birlikte / yanında',
  },
  'LOC|laday': {
    kind: 'particle',
    category: 'Köksüz Katman · Konum Zarfı',
    shortBadge: 'zarf',
    title: 'ledâ / ledey- (لَدَىٰ / لَدَيْـ)',
    meaning: 'Doğrudan katında, huzurunda veya elinin altında bulunma ("yanında / katında") bildirir.',
    segmentLabel: 'Konum Zarfı',
    segmentMeaning: 'yanında / katında',
  },
  'LOC|ladaY': {
    kind: 'particle',
    category: 'Köksüz Katman · Konum Zarfı',
    shortBadge: 'zarf',
    title: 'ledâ (لَدَىٰ)',
    meaning: 'Doğrudan yanında, eşiğinde veya huzurunda bulunma ("yanında / katında") bildirir.',
    segmentLabel: 'Konum Zarfı',
    segmentMeaning: 'yanında / katında',
  },
  'LOC|vam~': {
    kind: 'functional',
    category: 'Konum Zarfı',
    shortBadge: 'zarf',
    title: 'semme (ثَمَّ)',
    meaning: 'Uzak mekân işareti ("orada / işte orada") bildirir.',
    segmentLabel: 'Mekân Zarfı',
    segmentMeaning: 'orada / işte orada',
  },
  'LOC|>ayon': {
    kind: 'functional',
    category: 'Konum Zarfı',
    shortBadge: 'zarf',
    title: 'eyne (أَيْنَ)',
    meaning: 'Mekân ve konum belirtir ("nerede / her nerede").',
    segmentLabel: 'Mekân Zarfı',
    segmentMeaning: 'nerede / her nerede',
  },
  'LOC|hunaAlik': {
    kind: 'functional',
    category: 'Mekân / Zaman Zarfı',
    shortBadge: 'zarf',
    title: 'hünâlike (هُنَالِكَ)',
    meaning: 'Uzak nokta veya belirli an işareti ("işte orada / o noktada") bildirir.',
    segmentLabel: 'Mekân Zarfı',
    segmentMeaning: 'işte orada / o noktada',
  },
  'LOC|*uw': {
    kind: 'particle',
    category: 'Köksüz Katman · Yön / Sahip Kalıbı',
    shortBadge: 'kavram',
    title: 'zâte (ذَاتَ)',
    meaning: 'Yön, taraf veya nitelik sahipliği ("tarafına / yönüne / sahibi") belirtir.',
    segmentLabel: 'Yön / Nitelik Kalıbı',
    segmentMeaning: 'tarafına / sahibi',
  },

  // Relative Pronouns (İlgi Zamirleri)
  'REL|{l~a*iY': {
    kind: 'functional',
    category: 'İlgi Zamiri',
    shortBadge: 'ilgi',
    title: 'ellezî / elletî / ellezîne (الّذي / الّذين)',
    meaning: 'Cümle içi niteleme ve bağlantı kuran ilgi zamiri ("o kimse / o şey ki / ... yapanlar").',
    segmentLabel: 'İlgi Zamiri',
    segmentMeaning: 'o kimse ki / ... yapanlar',
  },
  'REL|{l~a`^_#iY': {
    kind: 'functional',
    category: 'İlgi Zamiri (Dişil Çoğul)',
    shortBadge: 'ilgi',
    title: 'ellâî (اللّائي)',
    meaning: 'Çoğul dişil ilgi zamiri ("... olan kadınlar").',
    segmentLabel: 'İlgi Zamiri (Dişil Çoğul)',
    segmentMeaning: '... olan kadınlar',
  },
  'REL|maA': {
    kind: 'functional',
    category: 'İlgi Zamiri (Şeyler İçin)',
    shortBadge: 'ilgi',
    title: 'mâ (ما)',
    meaning: 'Cansızlar, kavramlar veya genel durumlar için ilgi zamiri ("olan şey / ne ki / her ne").',
    segmentLabel: 'İlgi Zamiri',
    segmentMeaning: 'olan şey / her ne',
  },
  'REL|man': {
    kind: 'functional',
    category: 'İlgi Zamiri (Kişiler İçin)',
    shortBadge: 'ilgi',
    title: 'men (مَن)',
    meaning: 'Bilinçli varlıklar için ilgi zamiri ("kimse / o kimse ki / ... olanlar").',
    segmentLabel: 'İlgi Zamiri',
    segmentMeaning: 'kimse / o kimse ki',
  },
  "REL|>uwlaA^'": {
    kind: 'functional',
    category: 'İlgi / İşaret Zamiri',
    shortBadge: 'işaret',
    title: 'ülâi (أولاء)',
    meaning: 'Çoğul işaret/ilgi zamiri ("işte bunlar / şunlar").',
    segmentLabel: 'Çoğul İşaret Zamiri',
    segmentMeaning: 'işte bunlar / şunlar',
  },
  'REL|ha`*aA': {
    kind: 'functional',
    category: 'İşaret / İlgi Zamiri',
    shortBadge: 'işaret',
    title: 'hâulâi (هؤلاء)',
    meaning: 'Yakın çoğul işaret zamiri ("işte bunlar").',
    segmentLabel: 'Yakın Çoğul İşaret',
    segmentMeaning: 'işte bunlar',
  },

  // Demonstratives (İşaret Zamirleri)
  'DEM|*a`lik': {
    kind: 'functional',
    category: 'İşaret Zamiri (Uzak)',
    shortBadge: 'işaret',
    title: 'zâlike / tilke (ذلك / تلك)',
    meaning: 'Uzak veya yüksek değer taşıyan işaret zamiri ("işte o / şu / işte bunlar").',
    segmentLabel: 'Uzak İşaret Zamiri',
    segmentMeaning: 'işte o / şu',
  },
  'DEM|ha`*aA': {
    kind: 'functional',
    category: 'İşaret Zamiri (Yakın)',
    shortBadge: 'işaret',
    title: 'hâzâ / hâzihî (هذا / هذه)',
    meaning: 'Yakın işaret zamiri ("bu / işte bu / işte bunlar").',
    segmentLabel: 'Yakın İşaret Zamiri',
    segmentMeaning: 'bu / işte bu',
  },
  'DEM|>uwla`^}ik': {
    kind: 'functional',
    category: 'İşaret Zamiri (Uzak Çoğul)',
    shortBadge: 'işaret',
    title: 'ülâike (أولئك)',
    meaning: 'Uzak çoğul işaret zamiri ("işte onlar / şunlar").',
    segmentLabel: 'Uzak Çoğul İşaret Zamiri',
    segmentMeaning: 'işte onlar',
  },
  "DEM|>uwlaA^'": {
    kind: 'functional',
    category: 'İşaret Zamiri (Çoğul)',
    shortBadge: 'işaret',
    title: 'ülâiküm (أولئكم)',
    meaning: 'Çoğul işaret zamiri ("işte onlar / şunlar").',
    segmentLabel: 'Çoğul İşaret Zamiri',
    segmentMeaning: 'işte onlar',
  },
  'DEM|tilokum': {
    kind: 'functional',
    category: 'İşaret Zamiri (İkil Muhatap)',
    shortBadge: 'işaret',
    title: 'tilkümâ (تلكما)',
    meaning: 'İki muhataba yönelik uzak işaret zamiri ("işte o / şu").',
    segmentLabel: 'İşaret Zamiri',
    segmentMeaning: 'işte o (ikiniz için)',
  },
  'DEM|*aA': {
    kind: 'functional',
    category: 'İşaret Zamiri',
    shortBadge: 'işaret',
    title: 'zâ (ذا)',
    meaning: 'Yalın işaret zamiri ("şu / bu / kimdir ki").',
    segmentLabel: 'İşaret Zamiri',
    segmentMeaning: 'şu / bu',
  },
  'DEM|hunaA': {
    kind: 'functional',
    category: 'Mekân İşaret Zarfı',
    shortBadge: 'işaret',
    title: 'hünâ (هنا)',
    meaning: 'Yakın mekân işareti ("burada / işte burada").',
    segmentLabel: 'Mekân İşareti',
    segmentMeaning: 'burada',
  },
  'DEM|ha`*a`n': {
    kind: 'functional',
    category: 'İşaret Zamiri (Yakın İkil)',
    shortBadge: 'işaret',
    title: 'hâzâni (هذان)',
    meaning: 'Yakın ikil eril işaret zamiri ("işte bu ikisi").',
    segmentLabel: 'İkil İşaret Zamiri',
    segmentMeaning: 'bu ikisi',
  },
  'DEM|ha`ka*aA': {
    kind: 'functional',
    category: 'İşaret / Benzetme Kalıbı',
    shortBadge: 'işaret',
    title: 'hâkezâ (هكذا)',
    meaning: 'Tarz ve durum işareti ("tıpkı böyle / işte bu biçimde").',
    segmentLabel: 'Benzetme İşareti',
    segmentMeaning: 'tıpkı böyle',
  },
  'DEM|ha`tayon': {
    kind: 'functional',
    category: 'İşaret Zamiri (Yakın İkil Dişil)',
    shortBadge: 'işaret',
    title: 'hâteyni (هاتين)',
    meaning: 'Yakın ikil dişil işaret zamiri ("bu iki ...").',
    segmentLabel: 'İkil Dişil İşaret Zamiri',
    segmentMeaning: 'bu ikisi (dişil)',
  },
  'DEM|*a`nik': {
    kind: 'functional',
    category: 'İşaret Zamiri (Uzak İkil)',
    shortBadge: 'işaret',
    title: 'zânike (ذانك)',
    meaning: 'Uzak ikil eril işaret zamiri ("işte o ikisi").',
    segmentLabel: 'İkil İşaret Zamiri',
    segmentMeaning: 'işte o ikisi',
  },

  // Accusative / Emphasis Particles (Hurûf-u Müşebbehe bi'l-Fiil)
  'ACC|<in~': {
    kind: 'particle',
    category: 'Pekiştirme Edatı',
    shortBadge: 'vurgu',
    title: 'inne (إِنَّ)',
    meaning: 'Cümle başında kesinlik ve gerçeklik vurgusu ("kuşkusuz / gerçek şu ki") kurar.',
    segmentLabel: 'Pekiştirme Edatı',
    segmentMeaning: 'kuşkusuz / gerçek şu ki',
  },
  'ACC|>an~': {
    kind: 'particle',
    category: 'Bağlama / Pekiştirme Edatı',
    shortBadge: 'bağlaç',
    title: 'enne (أَنَّ)',
    meaning: 'Yan cümleyi kesinlik vurgusuyla ana yargıya bağlar ("... olduğunu / şüphesiz ... olduğu").',
    segmentLabel: 'Bağlama Edatı',
    segmentMeaning: '... olduğunu / şüphesiz ki',
  },
  'ACC|laEal~': {
    kind: 'particle',
    category: 'Amaç / Beklenti Edatı',
    shortBadge: 'amaç',
    title: 'lealle (لَعَلَّ)',
    meaning: 'Amaç, beklenti ve sonuç yönelimi ("böylece ... olasınız / umulur ki") bildirir.',
    segmentLabel: 'Amaç / Beklenti Edatı',
    segmentMeaning: 'böylece / umulur ki',
  },
  'ACC|l~aEal~': {
    kind: 'particle',
    category: 'Amaç / Beklenti Edatı',
    shortBadge: 'amaç',
    title: 'lealle (لَعَلَّ)',
    meaning: 'Amaç, beklenti ve sonuç yönelimi ("böylece / umulur ki") bildirir.',
    segmentLabel: 'Amaç / Beklenti Edatı',
    segmentMeaning: 'böylece / umulur ki',
  },
  'ACC|la`kin~': {
    kind: 'particle',
    category: 'Karşıtlık / Düzeltme Edatı',
    shortBadge: 'bağlaç',
    title: 'lâkinne (لَٰكِنَّ)',
    meaning: 'Önceki yargıyı dengeleyen güçlü karşıtlık ve düzeltme ("ancak / buna karşılık") bildirir.',
    segmentLabel: 'Karşıtlık Edatı',
    segmentMeaning: 'ancak / buna karşılık',
  },
  'ACC|la`kin': {
    kind: 'particle',
    category: 'Karşıtlık / Düzeltme Edatı',
    shortBadge: 'bağlaç',
    title: 'lâkin (لَٰكِن)',
    meaning: 'Önceki yargıyı dengeleyen karşıtlık ("ancak / ne var ki") bildirir.',
    segmentLabel: 'Karşıtlık Edatı',
    segmentMeaning: 'ancak / ne var ki',
  },
  'ACC|ka>an~': {
    kind: 'particle',
    category: 'Benzetme Edatı',
    shortBadge: 'benzetme',
    title: 'keenne (كَأَنَّ)',
    meaning: 'Güçlü benzetme ve zihinsel canlandırma ("sanki / tıpkı ... gibi") kurar.',
    segmentLabel: 'Benzetme Edatı',
    segmentMeaning: 'sanki / tıpkı ... gibi',
  },
  'ACC|layot': {
    kind: 'particle',
    category: 'Temenni / Pişmanlık Edatı',
    shortBadge: 'temenni',
    title: 'leyte (لَيْتَ)',
    meaning: 'Gerçekleşmesi zor arzu veya geriye dönük pişmanlık ("keşke!") bildirir.',
    segmentLabel: 'Temenni Edatı',
    segmentMeaning: 'keşke',
  },
  'ACC|wayoka>an~': {
    kind: 'particle',
    category: 'Şaşkınlık / Fark Ediş Edatı',
    shortBadge: 'ünlem',
    title: 'veykeenne (وَيْكَأَنَّ)',
    meaning: 'Ani fark ediş, hayret ve ibret ünlemi ("meğer / hayret doğrusu, görülüyor ki!").',
    segmentLabel: 'Hayret / Fark Ediş Kalıbı',
    segmentMeaning: 'meğer / hayret doğrusu',
  },

  // Negation, Prohibition, Restriction, Exception
  'NEG|laA': {
    kind: 'particle',
    category: 'Olumsuzlama Edatı',
    shortBadge: 'olumsuz',
    title: 'lâ (لَا)',
    meaning: 'Genel olumsuzlama ("değil / yoktur / -maz") bildirir.',
    segmentLabel: 'Olumsuzlama Edatı',
    segmentMeaning: 'değil / yoktur',
  },
  'PRO|laA': {
    kind: 'particle',
    category: 'Yasaklama (Nehiy) Edatı',
    shortBadge: 'yasak',
    title: 'lâ (لَا — Nehiy)',
    meaning: 'Doğrudan yasaklama ve sakındırma ("yapma / etmeyin / -masın") bildirir.',
    segmentLabel: 'Yasaklama Edatı',
    segmentMeaning: 'yapma / -mayın (yasak)',
  },
  'NEG|maA': {
    kind: 'particle',
    category: 'Olumsuzlama Edatı',
    shortBadge: 'olumsuz',
    title: 'mâ (مَا)',
    meaning: 'Durum veya geçmiş eylemi olumsuzlar ("değildir / -madı").',
    segmentLabel: 'Olumsuzlama Edatı',
    segmentMeaning: 'değildir / -madı',
  },
  'NEG|lam': {
    kind: 'particle',
    category: 'Geçmiş Olumsuzlama Edatı',
    shortBadge: 'olumsuz',
    title: 'lem (لَمْ)',
    meaning: 'Muzari fiili geçmiş zamanda kesin olarak olumsuzlar ("-madı / hiç gerçekleşmedi").',
    segmentLabel: 'Geçmiş Olumsuzlama',
    segmentMeaning: '-madı / -medi',
  },
  'NEG|lan': {
    kind: 'particle',
    category: 'Gelecek Olumsuzlama Edatı',
    shortBadge: 'olumsuz',
    title: 'len (لَن)',
    meaning: 'Gelecek zamanda kesin ve kararlı olumsuzlama ("asla -mayacak / kesinlikle olmayacak") bildirir.',
    segmentLabel: 'Gelecek Olumsuzlama',
    segmentMeaning: 'asla -mayacak',
  },
  'NEG|<in': {
    kind: 'particle',
    category: 'Olumsuzlama Edatı (İn-i Nâfiye)',
    shortBadge: 'olumsuz',
    title: 'in (إِنْ — Olumsuz)',
    meaning: 'Bağlamda "değildir / ancak" anlamıyla kesin olumsuzlama kurar.',
    segmentLabel: 'Olumsuzlama Edatı',
    segmentMeaning: 'değildir / ancak',
  },
  'NEG|l~am~aA': {
    kind: 'particle',
    category: 'Henüz Olumsuzlama Edatı',
    shortBadge: 'olumsuz',
    title: 'lemmâ (لَمَّا)',
    meaning: 'Şimdiye kadar henüz gerçekleşmemiş olma ("henüz -madı") bildirir.',
    segmentLabel: 'Olumsuzlama Edatı',
    segmentMeaning: 'henüz -madı',
  },
  'NEG|kaY': {
    kind: 'particle',
    category: 'Amaç + Olumsuzlama Kalıbı',
    shortBadge: 'amaç',
    title: 'key-lâ (كَيْلَا)',
    meaning: 'Olumsuz amaç ve önlem ("... olmasın diye") bildirir.',
    segmentLabel: 'Amaç Edatı',
    segmentMeaning: '... olmasın diye',
  },
  'RES|<il~aA': {
    kind: 'particle',
    category: 'Tahsis / Sınırlama Edatı',
    shortBadge: 'istisna',
    title: 'illâ (إِلَّا)',
    meaning: 'Olumsuzlama sonrası hükmü tek hedefe odaklar ("yalnızca / ancak / başka değil").',
    segmentLabel: 'Sınırlama Edatı',
    segmentMeaning: 'yalnızca / ancak',
  },
  'EXP|<il~aA': {
    kind: 'particle',
    category: 'İstisna Edatı',
    shortBadge: 'istisna',
    title: 'illâ (إِلَّا)',
    meaning: 'Genel hükümden belirli bir kesimi hariç tutar ("dışında / hariç / ancak").',
    segmentLabel: 'İstisna Edatı',
    segmentMeaning: 'dışında / hariç',
  },
  'EXP|l~am~aA': {
    kind: 'particle',
    category: 'İstisna / Sınırlama Edatı',
    shortBadge: 'istisna',
    title: 'lemmâ (لَمَّا — İstisna)',
    meaning: 'Olumsuzlama sonrası "ancak / yalnızca" anlamında sınırlama kurar.',
    segmentLabel: 'Sınırlama Edatı',
    segmentMeaning: 'ancak / yalnızca',
  },

  // Conditions & Time (Koşul ve Zaman Edatları)
  'COND|<in': {
    kind: 'particle',
    category: 'Koşul (Şart) Edatı',
    shortBadge: 'koşul',
    title: 'in (إِنْ)',
    meaning: 'Olası koşul cümlesi kurar ("eğer ... ise").',
    segmentLabel: 'Koşul Edatı',
    segmentMeaning: 'eğer / -ise',
  },
  'COND|<iyn': {
    kind: 'particle',
    category: 'Koşul (Şart) Edatı',
    shortBadge: 'koşul',
    title: 'in (إِنْ)',
    meaning: 'Olası koşul cümlesi kurar ("eğer ... ise").',
    segmentLabel: 'Koşul Edatı',
    segmentMeaning: 'eğer / -ise',
  },
  'COND|<il~am': {
    kind: 'particle',
    category: 'Koşul + Olumsuzlama',
    shortBadge: 'koşul',
    title: 'illâ / illem (إِلَّمْ)',
    meaning: 'Olumsuz koşul bileşimi ("eğer ... -mazlarsa").',
    segmentLabel: 'Olumsuz Koşul',
    segmentMeaning: 'eğer ... -mazsa',
  },
  'COND|law': {
    kind: 'particle',
    category: 'Varsayım (İmkânsız Koşul) Edatı',
    shortBadge: 'koşul',
    title: 'lev (لَوْ)',
    meaning: 'Gerçekleşmemiş varsayım ve karşı-olgusal koşul ("olsaydı / keşke olsaydı") kurar.',
    segmentLabel: 'Varsayım Edatı',
    segmentMeaning: 'olsaydı / şayet',
  },
  'COND|lawolaA^': {
    kind: 'particle',
    category: 'Engelleyici Koşul Edatı',
    shortBadge: 'koşul',
    title: 'levlâ (لَوْلَا)',
    meaning: 'Bir etkenin yokluğu hâlinde doğacak sonucu belirtir ("... olmasaydı").',
    segmentLabel: 'Koşul Edatı',
    segmentMeaning: '... olmasaydı',
  },
  'COND|man': {
    kind: 'particle',
    category: 'Koşul Zamiri (Kişi)',
    shortBadge: 'koşul',
    title: 'men (مَن — Koşul)',
    meaning: 'Genel kural koyan kişi koşulu ("kim ... yaparsa").',
    segmentLabel: 'Koşul Zamiri',
    segmentMeaning: 'kim ... ise',
  },
  'COND|maA': {
    kind: 'particle',
    category: 'Koşul Zamiri (Şey)',
    shortBadge: 'koşul',
    title: 'mâ (مَا — Koşul)',
    meaning: 'Genel kural koyan nesne/eylem koşulu ("her ne ... yaparsanız").',
    segmentLabel: 'Koşul Zamiri',
    segmentMeaning: 'her ne ... ise',
  },
  'COND|{l~a*iY': {
    kind: 'functional',
    category: 'Koşul İşlevli İlgi Zamiri',
    shortBadge: 'ilgi',
    title: 'ellezî / ellezîne (الّذين)',
    meaning: 'Genel kural niteliği taşıyan ilgi zamiri ("... yapan kimseler var ya").',
    segmentLabel: 'İlgi Zamiri',
    segmentMeaning: '... yapanlar',
  },
  'COND|>am~aA': {
    kind: 'particle',
    category: 'Ayrım / Koşul Edatı',
    shortBadge: 'koşul',
    title: 'emmâ (أَمَّا)',
    meaning: 'Konuyu bölerek her kesimi ayrı ayrı değerlendirir ("... gelince / ama ... ise").',
    segmentLabel: 'Ayrım Edatı',
    segmentMeaning: '... gelince',
  },
  'COND|<im~aA': {
    kind: 'particle',
    category: 'Pekiştirilmiş Koşul Edatı',
    shortBadge: 'koşul',
    title: 'immâ (إِمَّا)',
    meaning: 'Koşul (إِنْ) ve vurgu (مَا) birleşimi ("eğer mutlaka / şayet").',
    segmentLabel: 'Koşul Edatı',
    segmentMeaning: 'şayet / eğer mutlaka',
  },
  'COND|>ayon': {
    kind: 'particle',
    category: 'Mekân Koşul Edatı',
    shortBadge: 'koşul',
    title: 'eynemâ (أَيْنَمَا)',
    meaning: 'Mekân bağımsız koşul ("her nereye / her nerede olursanız").',
    segmentLabel: 'Mekân Koşulu',
    segmentMeaning: 'her nerede',
  },
  'COND|mahomaA': {
    kind: 'particle',
    category: 'Kapsayıcı Koşul Edatı',
    shortBadge: 'koşul',
    title: 'mehmâ (مَهْمَا)',
    meaning: 'Sınırsız kapsayıcı koşul ("her ne kadar / ne getirirsen getir").',
    segmentLabel: 'Kapsayıcı Koşul',
    segmentMeaning: 'her ne ... olursa olsun',
  },
  'COND|<i*aA': {
    kind: 'particle',
    category: 'Zaman / Koşul Edatı',
    shortBadge: 'koşul',
    title: 'izâ (إِذَا)',
    meaning: 'Gerçekleşecek an veya koşul ("-dığı zaman / -dığında") belirtir.',
    segmentLabel: 'Zaman / Koşul Edatı',
    segmentMeaning: '-dığı zaman / -dığında',
  },
  'COND|>aY~': {
    kind: 'particle',
    category: 'Seçenekli Koşul Edatı',
    shortBadge: 'koşul',
    title: 'eyyemâ (أَيَّمَا)',
    meaning: 'İki veya daha çok seçenekten hangisi olursa olsun koşul kurar ("hangisini ... ise").',
    segmentLabel: 'Koşul Edatı',
    segmentMeaning: 'hangisi olursa olsun',
  },
  'T|<i*aA': {
    kind: 'particle',
    category: 'Zaman / Koşul Zarfı',
    shortBadge: 'zaman',
    title: 'izâ (إِذَا)',
    meaning: 'Kesin gerçekleşecek gelecek veya tekrarlanan zaman anı ("-dığı zaman / -dığında") bildirir.',
    segmentLabel: 'Zaman Zarfı',
    segmentMeaning: '-dığı zaman / -dığında',
  },
  'T|<i*': {
    kind: 'particle',
    category: 'Geçmiş Zaman Zarfı',
    shortBadge: 'zaman',
    title: 'iz (إِذْ)',
    meaning: 'Geçmişte yaşanmış belirli bir sahneyi anımsatır ("o vakit / hani bir zaman").',
    segmentLabel: 'Geçmiş Zaman Zarfı',
    segmentMeaning: 'o vakit / hani',
  },
  'T|lam~aA': {
    kind: 'particle',
    category: 'Zaman Bağlacı',
    shortBadge: 'zaman',
    title: 'lemmâ (لَمَّا)',
    meaning: 'Geçmişte bir olayın gerçekleştiği tam anı bağlar ("-dığı zaman / -ınca").',
    segmentLabel: 'Zaman Bağlacı',
    segmentMeaning: '-dığı zaman / -ınca',
  },
  'T|yawoma}i*': {
    kind: 'particle',
    category: 'Bileşik Zaman Zarfı',
    shortBadge: 'zaman',
    title: 'yevmeizin (يَوْمَئِذٍ)',
    meaning: 'İki unsurdan (يَوْمَ: gün + إِذٍ: o an) oluşan bileşik zarf ("işte o gün / o aşamada").',
    segmentLabel: 'Bileşik Zaman Zarfı',
    segmentMeaning: 'işte o gün / o aşamada',
  },
  'T|_#a`n': {
    kind: 'particle',
    category: 'Şimdiki Zaman Zarfı',
    shortBadge: 'zaman',
    title: 'el-âne (الآن)',
    meaning: 'İçinde bulunulan tam an ("şimdi / şu anda") bildirir.',
    segmentLabel: 'Zaman Zarfı',
    segmentMeaning: 'şimdi / şu anda',
  },
  'T|hunaAlik': {
    kind: 'particle',
    category: 'Zaman / Durum Zarfı',
    shortBadge: 'zaman',
    title: 'hünâlike (هُنَالِكَ)',
    meaning: 'O kritik anı ve konumu işaret eder ("işte orada / o anda").',
    segmentLabel: 'Zaman / Konum Zarfı',
    segmentMeaning: 'işte orada / o anda',
  },
  'T|>ay~aAn': {
    kind: 'particle',
    category: 'Zaman Soru Zarfı',
    shortBadge: 'soru',
    title: 'eyyâne (أَيَّانَ)',
    meaning: 'Büyük ve merak edilen bir olayın zamanını sorar ("ne zaman?").',
    segmentLabel: 'Zaman Soru Zarfı',
    segmentMeaning: 'ne zaman?',
  },

  // Conjunctions, Subordinators, Certainty, Discourse Particles
  'CONJ|vum~': {
    kind: 'particle',
    category: 'Sıralama Bağlacı',
    shortBadge: 'bağlaç',
    title: 'sümme (ثُمَّ)',
    meaning: 'Zaman aralığı ve kademeli aşama sırası ("sonra / ardından") bildirir.',
    segmentLabel: 'Sıralama Bağlacı',
    segmentMeaning: 'sonra / ardından',
  },
  'CONJ|>aw': {
    kind: 'particle',
    category: 'Seçenek Bağlacı',
    shortBadge: 'bağlaç',
    title: 'ev (أَوْ)',
    meaning: 'Seçenek, alternatif veya yaklaşıklık ("veya / ya da") kurar.',
    segmentLabel: 'Seçenek Bağlacı',
    segmentMeaning: 'veya / ya da',
  },
  'CONJ|>am': {
    kind: 'particle',
    category: 'Soru Seçenek / Karşılaştırma Bağlacı',
    shortBadge: 'bağlaç',
    title: 'em (أَمْ)',
    meaning: 'Soru cümlesinde alternatif karşılaştırması veya "yoksa ... mı?" geçişi kurar.',
    segmentLabel: 'Karşılaştırma Bağlacı',
    segmentMeaning: 'yoksa / veya (soruda)',
  },
  'CONJ|bal': {
    kind: 'particle',
    category: 'Düzeltme Bağlacı',
    shortBadge: 'bağlaç',
    title: 'bel (بَلْ)',
    meaning: 'Önceki iddiayı çevirip gerçeği öne çıkarır ("hayır / tersine / üstelik").',
    segmentLabel: 'Düzeltme Bağlacı',
    segmentMeaning: 'hayır / tersine',
  },
  'RET|bal': {
    kind: 'particle',
    category: 'Düzeltme / İdrâb Edatı',
    shortBadge: 'bağlaç',
    title: 'bel (بَلْ)',
    meaning: 'Önceki yanlış varsayımı reddedip gerçeği vurgular ("hayır, tersine / aksine").',
    segmentLabel: 'Düzeltme Edatı',
    segmentMeaning: 'hayır, tersine',
  },
  'INC|bal': {
    kind: 'particle',
    category: 'Düzeltme / Başlangıç Edatı',
    shortBadge: 'bağlaç',
    title: 'bel (بَلْ)',
    meaning: 'Sözü yeni ve daha gerçek bir düzleme çevirir ("tersine / dahası").',
    segmentLabel: 'Başlangıç / Düzeltme Edatı',
    segmentMeaning: 'tersine / dahası',
  },
  'AMD|la`kin': {
    kind: 'particle',
    category: 'Karşıtlık / Dengeleme Bağlacı',
    shortBadge: 'bağlaç',
    title: 'lâkin (لَٰكِن)',
    meaning: 'Önceki yargıyı dengeleyen karşıtlık ve açıklama ("ancak / ne var ki") getirir.',
    segmentLabel: 'Karşıtlık Bağlacı',
    segmentMeaning: 'ancak / ne var ki',
  },
  'SUB|>an': {
    kind: 'particle',
    category: 'Mastar / Yan Cümle Edatı',
    shortBadge: 'bağlaç',
    title: 'en (أَنْ)',
    meaning: 'Fiili isim-fiile dönüştürerek yan cümle kurar ("-ması / -mesini / -mek").',
    segmentLabel: 'Mastar Edatı',
    segmentMeaning: '-mesi / -mek üzere',
  },
  'INT|>an': {
    kind: 'particle',
    category: 'Açıklama (Tefsir) Edatı',
    shortBadge: 'bağlaç',
    title: 'en (أَنْ — Açıklama)',
    meaning: 'Bir çağrı, işaret veya bildirimin içeriğini aktarır ("... diye / şöyle ki").',
    segmentLabel: 'Açıklama Edatı',
    segmentMeaning: '... diye / şöyle ki',
  },
  'SUB|maA': {
    kind: 'particle',
    category: 'Mastar / Süre Edatı',
    shortBadge: 'bağlaç',
    title: 'mâ (مَا — Mastariyye)',
    meaning: 'Fiili olgu veya süreye dönüştürür ("-dığı sürece / -ması sebebiyle").',
    segmentLabel: 'Mastar / Süre Edatı',
    segmentMeaning: '-dığı sürece / -ması',
  },
  'SUB|law': {
    kind: 'particle',
    category: 'Dilek / Yan Cümle Edatı',
    shortBadge: 'bağlaç',
    title: 'lev (لَوْ)',
    meaning: 'İstek fiillerinden sonra arzu ve beklenti yan cümlesi kurar ("keşke ... olsa").',
    segmentLabel: 'Dilek Edatı',
    segmentMeaning: '... olsa / keşke',
  },
  'SUB|kaY': {
    kind: 'particle',
    category: 'Amaç Edatı',
    shortBadge: 'amaç',
    title: 'key (كَيْ)',
    meaning: 'Doğrudan amaç ve hedef bildirir ("... diye / ... olsun diye").',
    segmentLabel: 'Amaç Edatı',
    segmentMeaning: '... diye / amacıyla',
  },
  'PREV|maA': {
    kind: 'particle',
    category: 'Sınırlama / Kâffe Eki (مَا)',
    shortBadge: 'vurgu',
    title: 'mâ (مَا — Kâffe)',
    meaning: 'Önündeki edatla birleşip anlamı odaklar (Örn: إِنَّمَا = "yalnızca / ancak", كَأَنَّمَا = "sanki").',
    segmentLabel: 'Sınırlama Eki',
    segmentMeaning: 'yalnızca / odaklayıcı',
  },
  'SUP|maA': {
    kind: 'particle',
    category: 'Pekiştirme / Genelleme Eki (مَا)',
    shortBadge: 'vurgu',
    title: 'mâ (مَا — Pekiştirme)',
    meaning: 'Önündeki edat veya kavramı belirsizlik/kapsam yönünden pekiştirir ("herhangi bir / ne olursa").',
    segmentLabel: 'Pekiştirme Eki',
    segmentMeaning: 'herhangi bir / pekiştirme',
  },
  'CERT|qad': {
    kind: 'particle',
    category: 'Gerçekleşme / Vurgu Edatı',
    shortBadge: 'vurgu',
    title: 'kad (قَدْ)',
    meaning: 'Geçmiş fiilde kesin gerçekleşme ("gerçekten / elbette -dı"), geniş zamanda olasılık veya sık tekrar vurgular.',
    segmentLabel: 'Vurgu Edatı',
    segmentMeaning: 'gerçekten / elbette',
  },
  'CERT|<in': {
    kind: 'particle',
    category: 'Pekiştirme Edatı (İn-i Muhaffefe)',
    shortBadge: 'vurgu',
    title: 'in (إِنْ — Pekiştirme)',
    meaning: 'Hafifletilmiş pekiştirme edatı ("gerçekten / kuşkusuz") bildirir.',
    segmentLabel: 'Pekiştirme Edatı',
    segmentMeaning: 'gerçekten / kuşkusuz',
  },
  'CERT|<il~aA': {
    kind: 'particle',
    category: 'Kesin Sınırlama Edatı',
    shortBadge: 'istisna',
    title: 'illâ (إِلَّا)',
    meaning: 'Kesin sınırlama ve koşul ("ancak / yalnızca ... olması hâlinde") bildirir.',
    segmentLabel: 'Sınırlama Edatı',
    segmentMeaning: 'ancak / yalnızca',
  },
  'INC|Hat~aY`': {
    kind: 'particle',
    category: 'Başlangıç / Varış Edatı',
    shortBadge: 'edat',
    title: 'hattâ (حَتَّىٰ)',
    meaning: 'Sürecin ulaştığı dönüm noktasını açar ("sonunda / nihayet ... olunca").',
    segmentLabel: 'Dönüm Noktası Edatı',
    segmentMeaning: 'sonunda / nihayet',
  },
  'INC|>alaA^': {
    kind: 'particle',
    category: 'Dikkat Çekme (Tenbih) Edatı',
    shortBadge: 'uyarı',
    title: 'elâ (ألا)',
    meaning: 'Dinleyicinin dikkatini sarsıcı bir gerçeğe toplar ("dikkat edin! / iyi bilin ki!").',
    segmentLabel: 'Dikkat Edatı',
    segmentMeaning: 'dikkat edin / iyi bilin ki',
  },
  'EXL|>am~aA': {
    kind: 'particle',
    category: 'Ayrıştırma / Detaylandırma Edatı',
    shortBadge: 'bağlaç',
    title: 'emmâ (أَمَّا)',
    meaning: 'Konunun kollarını ayrıntılandırır ("... gelince").',
    segmentLabel: 'Ayrıştırma Edatı',
    segmentMeaning: '... gelince',
  },
  'EXL|<im~aA': {
    kind: 'particle',
    category: 'Seçenek / Ayrım Edatı',
    shortBadge: 'bağlaç',
    title: 'immâ (إِمَّا)',
    meaning: 'İki açık seçenek sunar ("ya ... ya da ...").',
    segmentLabel: 'Seçenek Edatı',
    segmentMeaning: 'ya / ya da',
  },
  'FUT|sawof': {
    kind: 'particle',
    category: 'Gelecek Zaman Edatı',
    shortBadge: 'gelecek',
    title: 'sevfe (سَوْفَ)',
    meaning: 'Muzari fiile kesin ve geniş vadeli gelecek anlamı ("yakında / ileride mutlaka -ecek") katar.',
    segmentLabel: 'Gelecek Edatı',
    segmentMeaning: 'ileride / mutlaka -ecek',
  },
  'EXH|lawolaA^': {
    kind: 'particle',
    category: 'Teşvik / Sitem Edatı',
    shortBadge: 'soru',
    title: 'levlâ (لَوْلَا)',
    meaning: 'Teşvik veya kınayıcı soru sorar ("neden ... olmasın? / keşke ... olsaydı!").',
    segmentLabel: 'Teşvik / Sitem Edatı',
    segmentMeaning: 'neden ... değil / keşke',
  },
  'AVR|kal~aA': {
    kind: 'particle',
    category: 'Kesin Reddiye Edatı',
    shortBadge: 'reddiye',
    title: 'kellâ (كَلَّا)',
    meaning: 'Önceki yanlış tutumu sertçe kesip reddeder ("asla! / hayır, hiç de öyle değil!").',
    segmentLabel: 'Kesin Reddiye',
    segmentMeaning: 'asla / hayır!',
  },
  'ANS|balaY`': {
    kind: 'particle',
    category: 'Olumlu Onay Edatı',
    shortBadge: 'onay',
    title: 'belâ (بَلَىٰ)',
    meaning: 'Olumsuz bir soruyu veya iddiayı tersine çevirip onaylar ("hayır, elbette / kesinlikle evet").',
    segmentLabel: 'Onay Edatı',
    segmentMeaning: 'hayır, elbette / evet',
  },
  'ANS|naEam': {
    kind: 'particle',
    category: 'Cevap / Onay Edatı',
    shortBadge: 'onay',
    title: 'neam (نَعَمْ)',
    meaning: 'Doğrudan onay ve kabul bildirir ("evet!").',
    segmentLabel: 'Onay Edatı',
    segmentMeaning: 'evet',
  },
  'ANS|<iY': {
    kind: 'particle',
    category: 'Yeminli Onay Edatı',
    shortBadge: 'onay',
    title: 'î (إِى)',
    meaning: 'Yeminle birlikte kullanılan güçlü onay edatı ("evet! ... üzerine ant olsun").',
    segmentLabel: 'Yeminli Onay',
    segmentMeaning: 'evet (yeminle)',
  },
  'ANS|<i*FA': {
    kind: 'particle',
    category: 'Sonuç / Cevap Edatı',
    shortBadge: 'sonuç',
    title: 'izen (إِذًا)',
    meaning: 'Önceki varsayıma bağlı mantıksal sonuç ("o takdirde / öyleyse") bildirir.',
    segmentLabel: 'Sonuç Edatı',
    segmentMeaning: 'o takdirde / öyleyse',
  },
  'SUR|<i*FA': {
    kind: 'particle',
    category: 'Sonuç / Anlık Tepki Edatı',
    shortBadge: 'sonuç',
    title: 'izen (إِذًا)',
    meaning: 'Koşul veya diyalog sonucunda doğan kesin sonuç ("o takdirde / o zaman") bildirir.',
    segmentLabel: 'Sonuç Edatı',
    segmentMeaning: 'o takdirde / o zaman',
  },
  'SUR|<i*aA2': {
    kind: 'particle',
    category: 'Ansızın (Fücâiyye) Edatı',
    shortBadge: 'ani durum',
    title: 'izâ (إِذَا — Ansızın)',
    meaning: 'Beklenmedik ve anlık bir manzarayı sahneler ("bir de ne görsünler / ansızın").',
    segmentLabel: 'Ani Durum Edatı',
    segmentMeaning: 'bir de bakarsın / ansızın',
  },
  'SUR|<i*aA': {
    kind: 'particle',
    category: 'Ansızın (Fücâiyye) Edatı',
    shortBadge: 'ani durum',
    title: 'izâ (إِذَا — Ansızın)',
    meaning: 'Anlık ve çarpıcı bir durum değişimini gösterir ("ansızın / bir de bakarsın").',
    segmentLabel: 'Ani Durum Edatı',
    segmentMeaning: 'ansızın / bir de bakarsın',
  },

  // Interrogatives (Soru Edatları)
  'INTG|maA': {
    kind: 'particle',
    category: 'Soru Zamiri',
    shortBadge: 'soru',
    title: 'mâ (مَا — Soru)',
    meaning: 'Nesne, olgu veya mahiyet sorar ("ne? / nedir?").',
    segmentLabel: 'Soru Zamiri',
    segmentMeaning: 'ne / nedir?',
  },
  'INTG|hal': {
    kind: 'particle',
    category: 'Soru Edatı',
    shortBadge: 'soru',
    title: 'hel (هَلْ)',
    meaning: 'Doğrudan evet/hayır sorusu veya retorik vurgu ("-mı / -mi? / hiç ... olur mu?") kurar.',
    segmentLabel: 'Soru Edatı',
    segmentMeaning: '-mı / -mi?',
  },
  'INTG|man': {
    kind: 'particle',
    category: 'Soru Zamiri (Kişi)',
    shortBadge: 'soru',
    title: 'men (مَن — Soru)',
    meaning: 'Kişi veya fail sorar ("kim? / kimdir?").',
    segmentLabel: 'Soru Zamiri',
    segmentMeaning: 'kim / kimdir?',
  },
  'INTG|>aY~': {
    kind: 'particle',
    category: 'Soru Sıfatı / Zamiri',
    shortBadge: 'soru',
    title: 'eyyü / eyyi (أَيُّ / أَيِّ)',
    meaning: 'Seçenekler arasından belirleme sorar ("hangi / hangisi?").',
    segmentLabel: 'Soru Zamiri',
    segmentMeaning: 'hangi / hangisi?',
  },
  'INTG|maA*aA': {
    kind: 'particle',
    category: 'Bileşik Soru Zamiri',
    shortBadge: 'soru',
    title: 'mâzâ (مَاذَا)',
    meaning: 'Güçlü ve doğrudan içerik sorusu ("neyi? / ne?").',
    segmentLabel: 'Bileşik Soru Zamiri',
    segmentMeaning: 'ne / neyi?',
  },
  'INTG|kam': {
    kind: 'particle',
    category: 'Nicelik Soru / Çokluk Edatı',
    shortBadge: 'soru',
    title: 'kem (كَمْ)',
    meaning: 'Sayı, miktar veya çokluk sorar ("kaç / ne kadar / nice!").',
    segmentLabel: 'Nicelik Edatı',
    segmentMeaning: 'kaç / ne kadar / nice',
  },
  'INTG|>ayon': {
    kind: 'particle',
    category: 'Mekân Soru Zarfı',
    shortBadge: 'soru',
    title: 'eyne (أَيْنَ)',
    meaning: 'Yer ve konum sorar ("nerede? / nereye?").',
    segmentLabel: 'Mekân Soru Zarfı',
    segmentMeaning: 'nerede / nereye?',
  },
  'INTG|mataY`': {
    kind: 'particle',
    category: 'Zaman Soru Zarfı',
    shortBadge: 'soru',
    title: 'metâ (مَتَىٰ)',
    meaning: 'Zaman sorar ("ne zaman?").',
    segmentLabel: 'Zaman Soru Zarfı',
    segmentMeaning: 'ne zaman?',
  },
  'INTG|>ay~aAn': {
    kind: 'particle',
    category: 'Zaman Soru Zarfı',
    shortBadge: 'soru',
    title: 'eyyâne (أَيَّانَ)',
    meaning: 'Büyük ve merakla beklenen bir olayın zamanını sorar ("ne zaman?").',
    segmentLabel: 'Zaman Soru Zarfı',
    segmentMeaning: 'ne zaman?',
  },

  // Detached Object Pronoun & Vocatives & Rootless Functional Nouns
  'PRON|<iy~aA': {
    kind: 'functional',
    category: 'Ayrık Tahsis Nesne Zamiri',
    shortBadge: 'zamir',
    title: 'iyyâ- (إِيَّاكَ / إِيَّاهُ)',
    meaning: 'Nesneyi fiilin önüne alarak güçlü tahsis ("yalnızca sana / yalnızca O\'na") kurar.',
    segmentLabel: 'Ayrık Nesne Zamiri',
    segmentMeaning: 'yalnızca ... (tahsis)',
  },
  'N|>ay~uhaA': {
    kind: 'functional',
    category: 'Seslenme / Hitap Kalıbı',
    shortBadge: 'seslenme',
    title: 'eyyühâ (أَيُّهَا)',
    meaning: 'Topluluğa veya belirli bir muhataba doğrudan hitap ("Ey ... olanlar!").',
    segmentLabel: 'Hitap Kalıbı',
    segmentMeaning: 'ey ... olanlar',
  },
  'N|>ay~atuhaA': {
    kind: 'functional',
    category: 'Seslenme / Hitap Kalıbı (Dişil)',
    shortBadge: 'seslenme',
    title: 'eyyetühâ (أَيَّتُهَا)',
    meaning: 'Dişil muhataba doğrudan hitap ("Ey ...!").',
    segmentLabel: 'Dişil Hitap Kalıbı',
    segmentMeaning: 'ey ... (dişil hitap)',
  },
  'N|>aY~': {
    kind: 'functional',
    category: 'Soru / Belirleme İsmi',
    shortBadge: 'soru',
    title: 'eyy / eyyi (أَيّ)',
    meaning: 'Tür, nitelik veya seçenek belirler ("hangi / ne tür").',
    segmentLabel: 'Belirleme İsmi',
    segmentMeaning: 'hangi / ne tür',
  },
  'N|*uw': {
    kind: 'particle',
    category: 'Köksüz Katman · Sahiplik İsmi',
    shortBadge: 'kavram',
    title: 'zû / zî / zâ (ذُو / ذِى / ذَا)',
    meaning: 'Bir niteliğe, güce veya konuma sahip olmayı belirtir ("sahibi / ... taşıyan").',
    segmentLabel: 'Sahiplik İsmi',
    segmentMeaning: 'sahibi / ... taşıyan',
  },
  'N|*aA': {
    kind: 'particle',
    category: 'Köksüz Katman · Sahiplik İsmi',
    shortBadge: 'kavram',
    title: 'zât / zevâ (ذَات / ذَوَا)',
    meaning: 'Dişil veya ikil sahiplik ve nitelik taşıyıcılığı ("sahibi / ... olan").',
    segmentLabel: 'Sahiplik İsmi',
    segmentMeaning: 'sahibi / ... olan',
  },
  'ADJ|*uw': {
    kind: 'particle',
    category: 'Köksüz Katman · Sahiplik Sıfatı',
    shortBadge: 'kavram',
    title: 'zî (ذِى)',
    meaning: 'Nitelik ve güç sahipliği ("sahibi / ... taşıyan").',
    segmentLabel: 'Sahiplik Sıfatı',
    segmentMeaning: 'sahibi / taşıyan',
  },
  'N|wayol': {
    kind: 'particle',
    category: 'Köksüz Katman · Uyarı / Hüsran Ünlemi',
    shortBadge: 'ünlem',
    title: 'veyl (وَيْل)',
    meaning: 'Ağır yıkım, hüsran ve acı sonuç uyarısı ("yazıklar olsun / ağır yıkım!").',
    segmentLabel: 'Yıkım / Uyarı Ünlemi',
    segmentMeaning: 'yazıklar olsun / ağır yıkım',
  },
  'N|ka>ay~in': {
    kind: 'functional',
    category: 'Çokluk Edatı',
    shortBadge: 'nicelik',
    title: 'keeyyin (كَأَيِّن)',
    meaning: 'Büyük sayı ve çokluk vurgular ("nice / ne kadar çok!").',
    segmentLabel: 'Çokluk Edatı',
    segmentMeaning: 'nice / ne kadar çok',
  },
  'N|kam': {
    kind: 'functional',
    category: 'Çokluk Edatı',
    shortBadge: 'nicelik',
    title: 'kem (كَمْ)',
    meaning: 'Haber çokluğu bildirir ("nice / ne kadar çok!").',
    segmentLabel: 'Çokluk Edatı',
    segmentMeaning: 'nice / ne kadar çok',
  },
  'N|r~ub': {
    kind: 'particle',
    category: 'Olasılık / Nicelik Edatı',
    shortBadge: 'edat',
    title: 'rubemâ (رُبَمَا)',
    meaning: 'İleride gerçekleşecek pişmanlık veya olasılık ("nice kez / belki bir gün").',
    segmentLabel: 'Olasılık Edatı',
    segmentMeaning: 'nice kez / belki',
  },
  'N|>amos': {
    kind: 'particle',
    category: 'Köksüz Katman · Zaman İsmi',
    shortBadge: 'zaman',
    title: 'ems (أَمْس)',
    meaning: 'Hemen önceki gün ("dün").',
    segmentLabel: 'Zaman İsmi',
    segmentMeaning: 'dün',
  },
  'N|hayohaAt': {
    kind: 'particle',
    category: 'Köksüz Katman · İsim-Fiil Ünlemi',
    shortBadge: 'ünlem',
    title: 'heyhât (هَيْهَاتَ)',
    meaning: 'Uzaklık ve imkânsızlık ünlemi ("ne kadar uzak! / heyhat!").',
    segmentLabel: 'Uzaklık Ünlemi',
    segmentMeaning: 'ne kadar uzak / heyhat',
  },
  'IMPN|haA^&um': {
    kind: 'particle',
    category: 'Köksüz Katman · Emir İsim-Fiili',
    shortBadge: 'ünlem',
    title: 'hâüm (هَاؤُمُ)',
    meaning: 'Sevinç ve açıklıkla sunuş çağrısı ("alın! / buyurun!").',
    segmentLabel: 'Emir İsim-Fiili',
    segmentMeaning: 'alın / buyurun',
  },
};

/**
 * Fallback functional lexicon for callers without QAC morphSegments (e.g. unit tests / offline).
 */
const COMMON_FUNCTIONAL_WORDS: Record<string, FunctionalLexiconEntry> = {
  في: { category: 'Harf-i Cer', shortBadge: 'edat', title: 'fî (في)', meaning: 'İçinde, zarfiyet, kapsama alanı belirtir.' },
  من: { category: 'Harf-i Cer / Edat', shortBadge: 'edat', title: 'min / men (مِن / مَن)', meaning: 'Başlangıç noktası ("-den/-dan") veya "kim / o kimse" anlamı verir.' },
  الي: { category: 'Harf-i Cer', shortBadge: 'edat', title: 'ilâ (إلى)', meaning: 'Yönelme ve varış hedefi ("-e/-a doğru") bildirir.' },
  علي: { category: 'Harf-i Cer', shortBadge: 'edat', title: 'alâ (على)', meaning: 'Üzerinde olma, üstünlük veya sorumluluk yükü ("üzerine") bildirir.' },
  عن: { category: 'Harf-i Cer', shortBadge: 'edat', title: 'an (عن)', meaning: 'Bir kaynaktan ayrılma, uzaklaşma veya hakkında olma bildirir.' },
  حتي: { category: 'Edat', shortBadge: 'edat', title: 'hattâ (حتى)', meaning: 'Sınır ve varış noktası ("-inceye değin / ta ki") belirtir.' },
  ان: { category: 'Pekiştirme / Koşul Edatı', shortBadge: 'vurgu', title: 'inne / en / in (إنّ / أن / إن)', meaning: 'Vurgulu kesinlik ("kuşkusuz"), bağlama veya koşul ("ise") bildirir.' },
  انما: { category: 'Sınırlama Edatı', shortBadge: 'vurgu', title: 'innemâ (إنّما)', meaning: 'Hükmü tek noktaya odaklar ("yalnızca / ancak").' },
  لا: { category: 'Olumsuzlama Edatı', shortBadge: 'olumsuz', title: 'lâ (لا)', meaning: 'Olumsuzlama veya yasaklama ("yoktur / yapma") bildirir.' },
  ما: { category: 'İlgi / Olumsuzlama Edatı', shortBadge: 'ilgi', title: 'mâ (ما)', meaning: 'Bağlama göre "olan şey / ne / değildir" anlamı taşır.' },
  لم: { category: 'Olumsuzlama Edatı', shortBadge: 'olumsuz', title: 'lem (لم)', meaning: 'Geçmiş zamanda kesin olumsuzlama ("-madı / -medi") bildirir.' },
  لن: { category: 'Olumsuzlama Edatı', shortBadge: 'olumsuz', title: 'len (لن)', meaning: 'Gelecek zamanda kesin olumsuzlama ("kesinlikle -mayacak") bildirir.' },
  الا: { category: 'İstisna Edatı', shortBadge: 'istisna', title: 'illâ (إلّا)', meaning: 'İstisna ve tahsis ("dışında / yalnızca") bildirir.' },
  او: { category: 'Bağlaç', shortBadge: 'bağlaç', title: 'ev (أو)', meaning: 'Seçenek ve alternatif ("ya da") bağlacıdır.' },
  ام: { category: 'Karşılaştırma Bağlacı', shortBadge: 'bağlaç', title: 'em (أَمْ)', meaning: 'Soru cümlesinde karşılaştırma veya "yoksa" geçişi kurar.' },
  ثم: { category: 'Bağlaç', shortBadge: 'bağlaç', title: 'sümme (ثم)', meaning: 'Zaman aralığı ve aşama sırası ("sonra / ardından") bildirir.' },
  بل: { category: 'Düzeltme Bağlacı', shortBadge: 'bağlaç', title: 'bel (بل)', meaning: 'Önceki yargıyı düzeltip gerçeğe çevirir ("hayır / tersine").' },
  قد: { category: 'Pekiştirme Edatı', shortBadge: 'vurgu', title: 'kad (قد)', meaning: 'Geçmişte gerçekleşmiş kesinlik, geniş zamanda olasılık vurgular.' },
  لكن: { category: 'Karşıtlık Bağlacı', shortBadge: 'bağlaç', title: 'lâkin (لكن)', meaning: 'Önceki yargıyı dengeleyen karşıtlık ("ancak / buna karşılık") bildirir.' },
  اذا: { category: 'Zaman / Koşul Edatı', shortBadge: 'zaman', title: 'izâ (إذا)', meaning: 'Kesin gerçekleşecek zaman veya koşul ("-dığında / zaman") bildirir.' },
  اذ: { category: 'Zaman Edatı', shortBadge: 'zaman', title: 'iz (إذ)', meaning: 'Geçmişteki belirli bir anı ("o vakit / hani") hatırlatır.' },
  لو: { category: 'Varsayım Edatı', shortBadge: 'koşul', title: 'lev (لو)', meaning: 'Gerçekleşmemiş koşul ve varsayım ("olsaydı") kurar.' },
  لولا: { category: 'Koşul Edatı', shortBadge: 'koşul', title: 'levlâ (لولا)', meaning: '"Olmasaydı" veya teşvik sorusu ("neden olmasın") anlamı verir.' },
  الذي: { category: 'İlgi Zamiri', shortBadge: 'ilgi', title: 'ellezî (الّذي)', meaning: 'Tekil eril ilgi zamiri ("o kimse / o şey ki").' },
  التي: { category: 'İlgi Zamiri', shortBadge: 'ilgi', title: 'elletî (الّتي)', meaning: 'Tekil dişil ilgi zamiri ("o kimse / o şey ki").' },
  الذين: { category: 'İlgi Zamiri', shortBadge: 'ilgi', title: 'ellezîne (الّذين)', meaning: 'Çoğul ilgi zamiri ("... yapanlar / o kimseler").' },
  اللاتي: { category: 'İlgi Zamiri', shortBadge: 'ilgi', title: 'ellâtî (الّلاتي)', meaning: 'Çoğul dişil ilgi zamiri ("... olan kadınlar").' },
  هو: { category: 'Kişi Zamiri', shortBadge: 'zamir', title: 'hüve (هو)', meaning: 'Üçüncü tekil eril kişi zamiri ("O").' },
  هي: { category: 'Kişi Zamiri', shortBadge: 'zamir', title: 'hiye (هي)', meaning: 'Üçüncü tekil dişil kişi zamiri ("O").' },
  هم: { category: 'Kişi Zamiri', shortBadge: 'zamir', title: 'hüm (هم)', meaning: 'Üçüncü çoğul kişi zamiri ("Onlar").' },
  هن: { category: 'Kişi Zamiri', shortBadge: 'zamir', title: 'hünne (هنّ)', meaning: 'Üçüncü çoğul dişil kişi zamiri ("Onlar").' },
  انت: { category: 'Kişi Zamiri', shortBadge: 'zamir', title: 'ente / enti (أنت)', meaning: 'İkinci tekil kişi zamiri ("Sen").' },
  انتم: { category: 'Kişi Zamiri', shortBadge: 'zamir', title: 'entüm (أنتم)', meaning: 'İkinci çoğul kişi zamiri ("Siz / Sizler").' },
  نحن: { category: 'Kişi Zamiri', shortBadge: 'zamir', title: 'nahnü (نحن)', meaning: 'Birinci çoğul kişi zamiri ("Biz").' },
  انا: { category: 'Kişi Zamiri', shortBadge: 'zamir', title: 'ene (أنا)', meaning: 'Birinci tekil kişi zamiri ("Ben").' },
  اياك: { category: 'Ayrık Nesne Zamiri', shortBadge: 'zamir', title: 'iyyâke (إيّاك)', meaning: 'Öne alınmış tahsis zamiri ("Yalnızca sana / yalnızca seni").' },
  ذلك: { category: 'İşaret Zamiri', shortBadge: 'işaret', title: 'zâlike (ذلك)', meaning: 'Uzak ve yüce işaret zamiri ("işte o / bu").' },
  ذلكم: { category: 'İşaret Zamiri', shortBadge: 'işaret', title: 'zâliküm (ذَٰلِكُمْ)', meaning: 'Çoğul muhataba yönelik uzak işaret zamiri ("işte o").' },
  تلك: { category: 'İşaret Zamiri', shortBadge: 'işaret', title: 'tilke (تلك)', meaning: 'Dişil/çoğul işaret zamiri ("işte bunlar / şunlar").' },
  هذا: { category: 'İşaret Zamiri', shortBadge: 'işaret', title: 'hâzâ (هذا)', meaning: 'Yakın eril işaret zamiri ("bu").' },
  هذه: { category: 'İşaret Zamiri', shortBadge: 'işaret', title: 'hâzihî (هذه)', meaning: 'Yakın dişil işaret zamiri ("bu").' },
  اولءك: { category: 'İşaret Zamiri', shortBadge: 'işaret', title: 'ülâike (أُو۟لَٰٓئِكَ)', meaning: 'Çoğul işaret zamiri ("işte onlar").' },
  اوليك: { category: 'İşaret Zamiri', shortBadge: 'işaret', title: 'ülâike (أولئك)', meaning: 'Çoğul işaret zamiri ("işte onlar").' },
  هءلاء: { category: 'İşaret Zamiri', shortBadge: 'işaret', title: 'hâulâi (هَٰٓؤُلَآءِ)', meaning: 'Yakın çoğul işaret zamiri ("işte bunlar").' },
  هولا: { category: 'İşaret Zamiri', shortBadge: 'işaret', title: 'hâulâi (هؤلاء)', meaning: 'Yakın çoğul işaret zamiri ("işte bunlar").' },
  يا: { category: 'Seslenme Edatı', shortBadge: 'seslenme', title: 'yâ (يا)', meaning: 'Doğrudan seslenme ve dikkat toplama ("Ey!").' },
  يايها: { category: 'Seslenme Kalıbı', shortBadge: 'seslenme', title: 'yâ eyyühâ (يا أيّها)', meaning: 'Topluluğa güçlü hitap kalıbı ("Ey ... olanlar!").' },
  هل: { category: 'Soru Edatı', shortBadge: 'soru', title: 'hel (هل)', meaning: 'Evet/hayır sorusu ("-mı / -mi").' },
  لعل: { category: 'Umut / Amaç Edatı', shortBadge: 'amaç', title: 'lealle (لعلّ)', meaning: 'Amaç ve beklenti ("böylece / umulur") bildirir.' },
  لعلكم: { category: 'Umut / Amaç Edatı', shortBadge: 'amaç', title: 'lealleküm (لعلّكم)', meaning: '"Böylece siz ... olasınız" amaç ve beklenti kalıbı.' },
  لعلهم: { category: 'Umut / Amaç Edatı', shortBadge: 'amaç', title: 'leallehüm (لعلّهم)', meaning: '"Böylece onlar ... olalar" amaç ve beklenti kalıbı.' },
  له: { category: 'Edat + Zamir', shortBadge: 'edat+zamir', title: 'lehû (له)', meaning: '"Ona / Onundur / Onun için" aidiyet ve yönelim.' },
  لها: { category: 'Edat + Zamir', shortBadge: 'edat+zamir', title: 'lehâ (لها)', meaning: '"Ona / Onundur / Onun için" aidiyet ve yönelim.' },
  لهم: { category: 'Edat + Zamir', shortBadge: 'edat+zamir', title: 'lehüm (لهم)', meaning: '"Onlara / Onlar için" aidiyet ve yönelim.' },
  لكم: { category: 'Edat + Zamir', shortBadge: 'edat+zamir', title: 'leküm (لكم)', meaning: '"Size / Sizin için" aidiyet ve yönelim.' },
  لك: { category: 'Edat + Zamir', shortBadge: 'edat+zamir', title: 'leke (لك)', meaning: '"Sana / Senin için" aidiyet ve yönelim.' },
  لي: { category: 'Edat + Zamir', shortBadge: 'edat+zamir', title: 'lî (لي)', meaning: '"Bana / Benim için" aidiyet ve yönelim.' },
  لنا: { category: 'Edat + Zamir', shortBadge: 'edat+zamir', title: 'lenâ (لنا)', meaning: '"Bize / Bizim için" aidiyet ve yönelim.' },
  فيه: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'fîhi (فيه)', meaning: '"Onun içinde / onda" zarfiyet bildirir.' },
  فيها: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'fîhâ (فيها)', meaning: '"Orada / onun içinde" zarfiyet bildirir.' },
  منه: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'minhü (منه)', meaning: '"Ondan" kaynak/ayrılma bildirir.' },
  منها: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'minhâ (منها)', meaning: '"Ondan / onun içinden" kaynak/ayrılma bildirir.' },
  منهم: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'minhüm (منهم)', meaning: '"Onlardan / içlerinden" kaynak/bölüm bildirir.' },
  منكم: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'minküm (منكم)', meaning: '"Sizden / içinizden" kaynak/bölüm bildirir.' },
  به: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'bihî (به)', meaning: '"Onunla / ona" araç veya bağlanma bildirir.' },
  بها: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'bihâ (بها)', meaning: '"Onunla / orada" araç veya bağlanma bildirir.' },
  بهم: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'bihim (بهم)', meaning: '"Onlarla / onlara" araç veya bağlanma bildirir.' },
  عليهم: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'aleyhim (عليهم)', meaning: '"Onların üzerine / onlara" yönelim veya yükümlülük bildirir.' },
  عليكم: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'aleyküm (عليكم)', meaning: '"Sizin üzerinize / size" yönelim veya yükümlülük bildirir.' },
  عليه: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'aleyhi (عليه)', meaning: '"Onun üzerine / ona" yönelim veya yükümlülük bildirir.' },
  عليك: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'aleyke (عليك)', meaning: '"Senin üzerine / sana" yönelim veya yükümlülük bildirir.' },
  علينا: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'aleynâ (علينا)', meaning: '"Bizim üzerimize / bize" yönelim veya yükümlülük bildirir.' },
  اليه: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'ileyhi (إليه)', meaning: '"Ona doğru / ona" varış yönelimi.' },
  اليهم: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'ileyhim (إليهم)', meaning: '"Onlara doğru / onlara" varış yönelimi.' },
  اليك: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'ileyke (إليك)', meaning: '"Sana doğru / sana" varış yönelimi.' },
  اليكم: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'ileyküm (إليكم)', meaning: '"Size doğru / size" varış yönelimi.' },
  عنهم: { category: 'Harf-i Cer + Zamir', shortBadge: 'edat+zamir', title: 'anhüm (عنهم)', meaning: '"Onlardan / onların üzerinden" ayrılma.' },
  عما: { category: 'Harf-i Cer + İlgi Zamiri', shortBadge: 'edat', title: 'ammâ (عَمَّا)', meaning: '"... hakkında / ... olan şeylerden" ayrılma ve konu bağlacı.' },
  انهم: { category: 'Edat + Zamir', shortBadge: 'edat+zamir', title: 'innehüm (إنّهم)', meaning: '"Kuşkusuz onlar" vurgulu bildirim.' },
  انه: { category: 'Edat + Zamir', shortBadge: 'edat+zamir', title: 'innehû (إنّه)', meaning: '"Kuşkusuz o" vurgulu bildirim.' },
  انكم: { category: 'Edat + Zamir', shortBadge: 'edat+zamir', title: 'inneküm (إنّكم)', meaning: '"Kuşkusuz siz" vurgulu bildirim.' },
  اننا: { category: 'Edat + Zamir', shortBadge: 'edat+zamir', title: 'innenâ (إنّنا)', meaning: '"Kuşkusuz biz" vurgulu bildirim.' },
  انك: { category: 'Edat + Zamir', shortBadge: 'edat+zamir', title: 'inneke (إنّك)', meaning: '"Kuşkusuz sen" vurgulu bildirim.' },
  اني: { category: 'Edat + Zamir', shortBadge: 'edat+zamir', title: 'innî (إنّي)', meaning: '"Kuşkusuz ben" vurgulu bildirim.' },
  فان: { category: 'Bağlaç + Edat', shortBadge: 'bağlaç', title: 'fe-in / fe-inne (فإن / فإنّ)', meaning: '"Öyleyse eğer / kuşkusuz" sonuç bağlantısı.' },
  وان: { category: 'Bağlaç + Edat', shortBadge: 'bağlaç', title: 've-in / ve-inne (وإن / وإنّ)', meaning: '"Ve eğer / ve kuşkusuz" bağlantısı.' },
  وما: { category: 'Bağlaç + Edat', shortBadge: 'bağlaç', title: 've-mâ (وما)', meaning: '"Ve ... olmayan / ve ne ki" bağlantısı.' },
  ولا: { category: 'Bağlaç + Olumsuzlama', shortBadge: 'olumsuz', title: 've-lâ (ولا)', meaning: '"Ve ... değil / ne de" olumsuzlama bağlacı.' },
  فلا: { category: 'Bağlaç + Olumsuzlama', shortBadge: 'olumsuz', title: 'fe-lâ (فلا)', meaning: '"Öyleyse ... değil / artık ... yapma" sonuç yasağı.' },
  فمن: { category: 'Bağlaç + Zamir', shortBadge: 'koşul', title: 'fe-men (فمن)', meaning: '"Artık kim ... ise" koşul bağlantısı.' },
  ومن: { category: 'Bağlaç + Zamir', shortBadge: 'bağlaç', title: 've-men / ve-min (ومن)', meaning: '"Ve kim ... ise" veya "ve ...-den" bağlantısı.' },
  بما: { category: 'Harf-i Cer + Edat', shortBadge: 'edat', title: 'bi-mâ (بما)', meaning: '"... sebebiyle / ... olan şeyle" araç ve neden bağlacı.' },
  مما: { category: 'Harf-i Cer + Edat', shortBadge: 'edat', title: 'mimmâ (ممّا)', meaning: '"... olan şeylerden" bölüm ve kaynak bağlacı.' },
  فيما: { category: 'Harf-i Cer + Edat', shortBadge: 'edat', title: 'fîmâ (فيما)', meaning: '"... konusunda / içinde" alan bağlacı.' },
  لما: { category: 'Zaman / Edat', shortBadge: 'zaman', title: 'lemmâ / limâ (لمّا / لما)', meaning: '"-dığı zaman / henüz değil" veya "... için".' },
  كما: { category: 'Benzetme Edatı', shortBadge: 'benzetme', title: 'kemâ (كما)', meaning: '"... gibi / tıpkı ... biçimde" benzetme bağlacı.' },
  كذلك: { category: 'Benzetme Kalıbı', shortBadge: 'işaret', title: 'kezâlike (كذلك)', meaning: '"İşte böylece" karşılaştırmalı sonuç kalıbı.' },
  يومءذ: { category: 'Zaman Zarfı', shortBadge: 'zaman', title: 'yevmeizin (يَوْمَئِذٍ)', meaning: '"İşte o gün / o aşamada" bileşik zaman zarfı.' },
  لله: { category: 'Harf-i Cer + Özel Ad', shortBadge: 'edat', title: 'lillâhi (لِلّهِ)', meaning: '"Allah\'a özgüdür / Allah içindir" aidiyet ve yöneliş.' },
  بالله: { category: 'Harf-i Cer + Özel Ad', shortBadge: 'edat', title: 'billâhi (بِاللّهِ)', meaning: '"Allah\'a / Allah ile" güven ve dayanak bağı.' },
};

function candidateVariants(norm: string): string[] {
  const out = [norm];
  if (norm.length >= 3 && /^[وفبلكا]/.test(norm)) {
    out.push(norm.slice(1));
  }
  if (norm.length >= 4 && /^(ول|وب|فل|فب|ال)/.test(norm)) {
    out.push(norm.slice(2));
  }
  return out;
}

function extractFeatureValue(features: string, prefix: string): string {
  const parts = features.split('|');
  for (const part of parts) {
    if (part.startsWith(prefix)) {
      return part.slice(prefix.length);
    }
  }
  return '';
}

function extractPronKey(features: string): string | null {
  const parts = features.split('|');
  for (const part of parts) {
    if (part.startsWith('PRON:')) {
      return part.slice(5);
    }
    if (PRONOUN_TABLE[part]) {
      return part;
    }
  }
  return null;
}

function describePrefixSegment(seg: RawMorphSegment): {
  segment: WordMorphSegment;
  key: string;
  shortPhrase: string;
} {
  const match = seg.features.match(/PREFIX\|([^|]+)/);
  const tag = match ? match[1] : '';
  const key = `${seg.pos}|${tag}`;
  const desc = PREFIX_DESCRIPTORS[key];
  const arabic = buckwalterSegmentToArabic(seg.form) || desc?.defaultArabic || seg.form;

  if (desc) {
    return {
      key,
      shortPhrase: desc.shortPhrase,
      segment: {
        role: 'prefix',
        arabic,
        pos: seg.pos,
        label: desc.label,
        meaning: desc.meaning,
      },
    };
  }

  return {
    key,
    shortPhrase: '',
    segment: {
      role: 'prefix',
      arabic,
      pos: seg.pos,
      label: `Ön Ek (${seg.pos})`,
      meaning: 'bağlantı / ön ek',
    },
  };
}

function describeSuffixSegment(seg: RawMorphSegment): {
  segment: WordMorphSegment;
  pronKey: string | null;
  tag: string;
} {
  const match = seg.features.match(/SUFFIX\|([^|]+)/);
  const tag = match ? match[1] : '';
  const rawArabic = buckwalterSegmentToArabic(seg.form);
  const arabic = rawArabic ? `ـ${rawArabic}` : seg.form;

  const pronKey = extractPronKey(seg.features);
  if (pronKey && PRONOUN_TABLE[pronKey]) {
    const p = PRONOUN_TABLE[pronKey];
    return {
      pronKey,
      tag,
      segment: {
        role: 'suffix',
        arabic,
        pos: seg.pos,
        label: p.label,
        meaning: p.summary,
      },
    };
  }

  if (tag === '+n:EMPH') {
    return {
      pronKey: null,
      tag,
      segment: {
        role: 'suffix',
        arabic: rawArabic ? `ـ${rawArabic}` : 'ـنَّ',
        pos: seg.pos,
        label: 'Pekiştirme Nûnu',
        meaning: 'kesinlikle / mutlaka',
      },
    };
  }

  if (tag === '+VOC') {
    return {
      pronKey: null,
      tag,
      segment: {
        role: 'suffix',
        arabic: rawArabic ? `ـ${rawArabic}` : 'ـمَّ',
        pos: seg.pos,
        label: 'Seslenme Eki',
        meaning: 'Ey ...!',
      },
    };
  }

  if (seg.pos === 'P' && tag === 'l:P+') {
    return {
      pronKey: null,
      tag,
      segment: {
        role: 'suffix',
        arabic: rawArabic || 'لِـ',
        pos: seg.pos,
        label: 'Yönelim Eki (لِـ)',
        meaning: '-e / için',
      },
    };
  }

  return {
    pronKey: null,
    tag,
    segment: {
      role: 'suffix',
      arabic,
      pos: seg.pos,
      label: `Son Ek (${seg.pos})`,
      meaning: 'ek',
    },
  };
}

function pickIndividualGroupedLabel(
  groupedArabic: string,
  stemVariants: string[],
  fallbackArabic: string
): string {
  if (!groupedArabic.includes('/')) return groupedArabic;
  const parts = groupedArabic
    .split('/')
    .map((p) => p.trim())
    .filter(Boolean);
  for (const part of parts) {
    const partNorm = normalizeArabicWordForLookup(part);
    if (partNorm && stemVariants.includes(partNorm)) {
      return part;
    }
  }
  return fallbackArabic || parts[0] || groupedArabic;
}

function matchEntryByArabicParts(arabicField: string, variants: string[]): boolean {
  const parts = arabicField
    .split(/[/()،,]/)
    .map((p) => normalizeArabicWordForLookup(p))
    .filter(Boolean);
  return variants.some((v) => parts.includes(v));
}

function findProperNameByLemmaOrSurface(
  lemmaBw: string,
  variants: string[],
  particles: ParticlesMapData
): ProperNameEntry | null {
  if (lemmaBw) {
    for (const pn of particles.proper_names) {
      if ((pn.corpus_lemmas ?? []).includes(lemmaBw)) return pn;
    }
  }
  for (const pn of particles.proper_names) {
    if (matchEntryByArabicParts(pn.arabic, variants)) return pn;
    const normLemmas = (pn.corpus_lemmas ?? [])
      .map((l) => normalizeArabicWordForLookup(buckwalterSegmentToArabic(l) || l))
      .filter(Boolean);
    if (variants.some((v) => normLemmas.includes(v))) return pn;
  }
  return null;
}

function findRootlessConceptByLemmaOrSurface(
  lemmaBw: string,
  variants: string[],
  particles: ParticlesMapData
): RootlessConceptEntry | null {
  if (lemmaBw) {
    for (const rc of particles.rootless_concepts) {
      if ((rc.corpus_lemmas ?? []).includes(lemmaBw)) return rc;
    }
  }
  for (const rc of particles.rootless_concepts) {
    if (matchEntryByArabicParts(rc.arabic, variants)) return rc;
    const normLemmas = (rc.corpus_lemmas ?? [])
      .map((l) => normalizeArabicWordForLookup(buckwalterSegmentToArabic(l) || l))
      .filter(Boolean);
    if (variants.some((v) => normLemmas.includes(v))) return rc;
  }
  return null;
}

function findPrepositionByLemmaOrSurface(
  lemmaBw: string,
  variants: string[],
  particles: ParticlesMapData
): PrepositionEntry | null {
  if (lemmaBw) {
    for (const prep of particles.prepositions) {
      if ((prep.corpus_lemmas ?? []).includes(lemmaBw)) return prep;
    }
  }
  for (const prep of particles.prepositions) {
    const firstPart = prep.arabic.split(/[(\s/]+/)[0] ?? prep.arabic;
    const prepAr = normalizeArabicWordForLookup(firstPart);
    if (prepAr && (variants[0] === prepAr || (prepAr.length >= 2 && variants.includes(prepAr)))) {
      return prep;
    }
  }
  return null;
}

function findFurukNoteByLemma(lemmaBw: string, particles: ParticlesMapData): string | undefined {
  if (!lemmaBw) return undefined;
  for (const rule of particles.furuk_rules) {
    if ((rule.corpus_lemmas ?? []).includes(lemmaBw)) {
      return rule.explanation;
    }
  }
  return undefined;
}

function capitalizeFirst(s: string): string {
  if (!s) return s;
  return s[0].toLocaleUpperCase('tr-TR') + s.slice(1);
}

/**
 * Synthesize a natural Turkish compound gloss when a preposition/particle combines with
 * a pronominal suffix or clitic prefix (e.g. مِنْهَا, عَلَيْكُمْ, فَبِأَىِّ, لِّلَّذِينَ, إِنَّهُمْ).
 */
function synthesizeCompoundMeaning(
  prefixKeys: string[],
  prefixPhrases: string[],
  stemPos: string,
  stemLemma: string,
  stemBaseMeaning: string,
  suffixPronKey: string | null,
  hasMultipleStems: boolean,
  allSegments: WordMorphSegment[]
): string | null {
  const pron = suffixPronKey ? PRONOUN_TABLE[suffixPronKey] : null;
  const leadPrefixes = prefixPhrases.filter(Boolean);
  const lead = leadPrefixes.length > 0 ? `${leadPrefixes.join(' ')} ` : '';

  // Case 1: Pure prefix + pronoun suffix without lexical stem (e.g. لَهُ, لَكُمْ, بِهِ, بِهَا, لِى, وَبِهِ)
  if (!stemPos && pron) {
    const prepKey = [...prefixKeys].reverse().find((k) => k.startsWith('P|'));
    const otherLeads = prefixKeys
      .filter((k) => k !== prepKey)
      .map((k) => PREFIX_DESCRIPTORS[k]?.shortPhrase ?? '')
      .filter(Boolean);
    const otherLead = otherLeads.length > 0 ? `${otherLeads.join(' ')} ` : '';

    if (prepKey === 'P|l:P+') {
      return `${capitalizeFirst(otherLead + pron.dat)} / ${pron.gen} için (aidiyet ve yönelim).`;
    }
    if (prepKey === 'P|bi+') {
      return `${capitalizeFirst(otherLead + pron.instr)} / ${pron.dat} (araç, bitişme ve dayanak).`;
    }
    if (prepKey === 'P|ka+') {
      return `${capitalizeFirst(otherLead + pron.gen)} gibi (benzetme).`;
    }
    return `${capitalizeFirst(otherLead + pron.summary)}.`;
  }

  // Case 2: Stem + pronoun suffix (e.g. مِنْهَا, عَلَيْكُمْ, إِلَيْهِمْ, إِنَّهُمْ, لَعَلَّكُمْ, مَعَهُ, إِيَّاكَ)
  if (pron && !hasMultipleStems) {
    if (stemPos === 'P' && stemLemma === 'min') {
      return `${capitalizeFirst(lead + pron.abl)} / ${pron.gen} içinden (kaynak ve ayrılma).`;
    }
    if (stemPos === 'P' && stemLemma === 'fiY') {
      return `${capitalizeFirst(lead + pron.loc)} / ${pron.gen} içinde (zarfiyet).`;
    }
    if (stemPos === 'P' && stemLemma === 'EalaY`') {
      return `${capitalizeFirst(lead + pron.gen)} üzerine / ${pron.dat} (yönelim ve yükümlülük).`;
    }
    if (stemPos === 'P' && stemLemma === '<ilaY`') {
      return `${capitalizeFirst(lead + pron.dat)} doğru / ${pron.dat} (varış yönelimi).`;
    }
    if (stemPos === 'P' && stemLemma === 'Ean') {
      return `${capitalizeFirst(lead + pron.abl)} / ${pron.gen} hakkında (ayrılma).`;
    }
    if ((stemPos === 'LOC' && stemLemma === 'maE') || (stemPos === 'P' && stemLemma === 'maE2')) {
      return `${capitalizeFirst(lead + pron.instr)} birlikte / ${pron.gen} yanında.`;
    }
    if (stemPos === 'LOC' && (stemLemma === 'laday' || stemLemma === 'ladaY')) {
      return `${capitalizeFirst(lead + pron.gen)} yanında / katında.`;
    }
    if (stemPos === 'ACC' && stemLemma === '<in~') {
      return `${capitalizeFirst(lead)}kuşkusuz ${pron.subj} (vurgulu bildirim).`;
    }
    if (stemPos === 'ACC' && stemLemma === '>an~') {
      return `${capitalizeFirst(lead)}${pron.gen} ... olduğu / kuşkusuz ${pron.subj}.`;
    }
    if (stemPos === 'ACC' && (stemLemma === 'laEal~' || stemLemma === 'l~aEal~')) {
      return `${capitalizeFirst(lead)}böylece ${pron.subj} ... (amaç ve beklenti).`;
    }
    if (stemPos === 'ACC' && (stemLemma === 'la`kin~' || stemLemma === 'la`kin')) {
      return `${capitalizeFirst(lead)}ancak ${pron.subj} (karşıtlık ve düzeltme).`;
    }
    if (stemPos === 'ACC' && stemLemma === 'ka>an~') {
      return `${capitalizeFirst(lead)}sanki ${pron.subj} (güçlü benzetme).`;
    }
    if (stemPos === 'ACC' && stemLemma === 'layot') {
      return `${capitalizeFirst(lead)}keşke ${pron.subj} (pişmanlık / temenni).`;
    }
    if (stemPos === 'PRON' && stemLemma === '<iy~aA') {
      return `${capitalizeFirst(lead)}yalnızca ${pron.dat} / yalnızca ${pron.acc} (öne alınmış tahsis).`;
    }
  }

  // Case 3: Multi-stem compound words like عَمَّا (عَنْ + مَا), مِمَّا (مِنْ + مَا), فِيمَا (فِي + مَا), إِنَّمَا (إِنَّ + مَا), كَأَنَّمَا, أَيْنَمَا, يَٰٓأَيُّهَا
  if (hasMultipleStems) {
    const pieces = allSegments
      .map((s) => `${s.arabic} (${s.meaning.split('/')[0].trim()})`)
      .join(' + ');
    return `Bileşik yapı: ${pieces}.`;
  }

  // Case 4: Prefix + stem (e.g. أَوَلَمْ, فَبِأَىِّ, لِّلَّذِينَ, وَلَئِنْ, فَلَا, وَمَا, كَذَٰلِكَ)
  if (prefixKeys.length > 0 && stemPos) {
    const pieces = allSegments
      .filter((s) => s.pos !== 'DET')
      .map((s) => `${s.arabic} (${s.meaning.split('/')[0].trim()})`)
      .join(' + ');
    if (pieces) {
      return `${pieces} — ${stemBaseMeaning}`;
    }
  }

  return null;
}

/**
 * Resolve a non-root word with exact QAC morphological segments (100% coverage across all 27,462
 * non-root words in the Quran) and graceful fallback when segments are omitted.
 */
export function resolveNonRootWord(
  wordUthmani: string,
  wordRasm: string,
  index: number,
  particles: ParticlesMapData,
  morphSegments?: RawMorphSegment[]
): MealWordInfo {
  const norm = normalizeArabicWordForLookup(wordUthmani);
  const variants = candidateVariants(norm);

  // 0. If QAC morphological segments are provided, perform exact corpus-grounded decomposition
  if (morphSegments && morphSegments.length > 0) {
    const segments: WordMorphSegment[] = [];
    const prefixKeys: string[] = [];
    const prefixPhrases: string[] = [];
    const stemRawSegs: RawMorphSegment[] = [];
    let suffixPronKey: string | null = null;
    let hasVocPrefix = false;

    for (const seg of morphSegments) {
      if (seg.features.includes('PREFIX|')) {
        const p = describePrefixSegment(seg);
        segments.push(p.segment);
        prefixKeys.push(p.key);
        if (p.shortPhrase) prefixPhrases.push(p.shortPhrase);
        if (seg.pos === 'VOC') hasVocPrefix = true;
      } else if (seg.features.includes('SUFFIX|')) {
        const sf = describeSuffixSegment(seg);
        segments.push(sf.segment);
        if (sf.pronKey && !suffixPronKey) suffixPronKey = sf.pronKey;
      } else {
        stemRawSegs.push(seg);
      }
    }

    // 0a. Hurûf-u Mukattaa (POS === 'INL')
    if (stemRawSegs.some((s) => s.pos === 'INL')) {
      const combo = particles.huruf_muqattaat?.combinations.find(
        (c) => normalizeArabicWordForLookup(c.arabic) === norm
      );
      const comboArabic = combo?.arabic ?? wordUthmani;
      const stemSeg: WordMorphSegment = {
        role: 'stem',
        arabic: wordUthmani,
        pos: 'INL',
        label: 'Hurûf-u Mukattaa',
        meaning: 'Sure başı bağımsız harf dizisi',
      };
      return {
        index,
        word_uthmani: wordUthmani,
        word_rasm: wordRasm,
        is_pause_mark: false,
        kind: 'muqattaat',
        title: `Hurûf-u Mukattaa (${comboArabic})`,
        category_label: 'Köksüz Katman · Hurûf-u Mukattaa',
        short_badge: 'mukattaa',
        short_meaning:
          particles.huruf_muqattaat?.tabula_rasa_rule ??
          'Sure başında yer alan, kök türetimine zorlanmayan bağımsız harf dizisidir.',
        detail_note: combo
          ? `Kur'an'da ${combo.occurrences} kez geçer (${combo.refs.slice(0, 4).join(', ')}).`
          : undefined,
        segments: [stemSeg],
        pos: 'INL',
      };
    }

    // 0b. Pure affix word (no STEM segment in QAC — e.g. لَهُ, لَكُمْ, بِهِ, بِهَا, لِى, وَبِهِ, فَلَهُمْ)
    if (stemRawSegs.length === 0) {
      const hasPrep = prefixKeys.some((k) => k.startsWith('P|'));
      const pron = suffixPronKey ? PRONOUN_TABLE[suffixPronKey] : null;
      const synthesized =
        synthesizeCompoundMeaning(
          prefixKeys,
          prefixPhrases,
          '',
          '',
          '',
          suffixPronKey,
          false,
          segments
        ) ??
        segments.map((s) => `${s.arabic} (${s.meaning})`).join(' + ');

      // Pull scholarly note from the primary preposition if present
      let prepNote: string | undefined;
      if (prefixKeys.includes('P|bi+')) {
        prepNote = particles.prepositions.find((p) => p.arabic.startsWith('بِ'))?.mechanical_function;
      } else if (prefixKeys.includes('P|l:P+')) {
        prepNote = particles.prepositions.find((p) => p.arabic.startsWith('لِ'))?.mechanical_function;
      } else if (prefixKeys.includes('P|ka+')) {
        prepNote = particles.prepositions.find((p) => p.arabic.startsWith('كَ'))?.mechanical_function;
      }

      return {
        index,
        word_uthmani: wordUthmani,
        word_rasm: wordRasm,
        is_pause_mark: false,
        kind: 'functional',
        title: wordUthmani,
        category_label: hasPrep && pron ? 'Harf-i Cer + Kişi Zamiri' : 'Eklemeli Yapısal Kelime',
        short_badge: hasPrep && pron ? 'edat+zamir' : pron ? 'zamir' : 'edat',
        short_meaning: synthesized,
        detail_note: prepNote,
        segments,
        pos: morphSegments.map((s) => s.pos).join('+'),
      };
    }

    // 0c. Build stem descriptors for every STEM segment (usually 1, sometimes 2 like عَمَّا = عَنْ + مَا or إِنَّمَا = إِنَّ + مَا)
    let primaryKind: MealWordInfo['kind'] = 'functional';
    let primaryCategory = 'Yapısal Kelime';
    let primaryBadge = 'edat';
    let primaryTitle = wordUthmani;
    let primaryMeaning = '';
    let primaryDetail: string | undefined;
    let primaryLemma = '';
    let primaryPos = '';

    const stemSegments: WordMorphSegment[] = [];

    for (let sIdx = 0; sIdx < stemRawSegs.length; sIdx += 1) {
      const rawStem = stemRawSegs[sIdx];
      const lemmaBw = extractFeatureValue(rawStem.features, 'LEM:');
      const stemArabic = buckwalterSegmentToArabic(rawStem.form) || wordUthmani;
      const stemNorm = normalizeArabicWordForLookup(stemArabic);
      const stemVariants = [stemNorm, ...variants].filter(Boolean);

      let resolvedDesc: {
        kind: MealWordInfo['kind'];
        category: string;
        shortBadge: string;
        title: string;
        meaning: string;
        segLabel: string;
        segMeaning: string;
        detail?: string;
      } | null = null;

      // Priority 1: Proper Name (PN) — prefer individual dictionary entry over lumped buckets
      if (rawStem.pos === 'PN') {
        const dictPn =
          getProperNameByLemma(lemmaBw) ??
          getProperNameByArabicSurface(stemArabic) ??
          getProperNameByArabicSurface(wordUthmani);
        if (dictPn) {
          resolvedDesc = {
            kind: 'proper_name',
            category: `Özel İsim · ${dictPn.category_label}`,
            shortBadge: 'özel ad',
            title: `${dictPn.turkish} (${dictPn.arabic})`,
            meaning: `${dictPn.origin_meaning} ${dictPn.quran_role}`,
            segLabel: `Özel İsim (${dictPn.category_label})`,
            segMeaning: dictPn.turkish,
            detail: `${dictPn.translation_principle} Kur’an’da ${dictPn.occurrences} kez geçer.`,
          };
        } else {
          const pn = findProperNameByLemmaOrSurface(lemmaBw, stemVariants, particles);
          const rc = !pn ? findRootlessConceptByLemmaOrSurface(lemmaBw, stemVariants, particles) : null;
          if (pn) {
            const cleanName = pickIndividualGroupedLabel(pn.arabic, stemVariants, stemArabic);
            resolvedDesc = {
              kind: 'proper_name',
              category: 'Özel İsim',
              shortBadge: 'özel ad',
              title: cleanName,
              meaning: pn.core_meaning,
              segLabel: 'Özel İsim',
              segMeaning: cleanName,
              detail: pn.etymology || undefined,
            };
          } else if (rc) {
            const cleanName = pickIndividualGroupedLabel(rc.arabic, stemVariants, stemArabic);
            resolvedDesc = {
              kind: 'proper_name',
              category: 'Özel İsim / Kavram',
              shortBadge: 'özel ad',
              title: cleanName,
              meaning: rc.core_meaning,
              segLabel: 'Özel İsim / Kavram',
              segMeaning: cleanName,
              detail: rc.etymology || undefined,
            };
          }
        }
      }

      // Priority 2: Standalone Personal Pronoun (PRON with empty LEM)
      if (!resolvedDesc && rawStem.pos === 'PRON' && !lemmaBw) {
        const pKey = extractPronKey(rawStem.features);
        const p = pKey ? PRONOUN_TABLE[pKey] : null;
        if (p) {
          resolvedDesc = {
            kind: 'functional',
            category: p.label,
            shortBadge: 'zamir',
            title: `${stemArabic} (${capitalizeFirst(p.subj)})`,
            meaning: `${capitalizeFirst(p.subj)} — ${p.label.toLocaleLowerCase('tr-TR')}.`,
            segLabel: p.label,
            segMeaning: p.subj,
          };
        }
      }

      // Priority 3: Exact POS|LEM lookup in our exhaustive 139-stem lexicon (preferred over broad grouped buckets)
      if (!resolvedDesc) {
        const exactKey = `${rawStem.pos}|${lemmaBw}`;
        const hit = STEM_BY_POS_LEMMA[exactKey];
        if (hit) {
          const prepMatch =
            rawStem.pos === 'P' || (rawStem.pos === 'LOC' && lemmaBw === 'maE')
              ? findPrepositionByLemmaOrSurface(lemmaBw, stemVariants, particles)
              : null;
          const rcMatch =
            rawStem.pos === 'N' || rawStem.pos === 'ADJ' || rawStem.pos === 'IMPN'
              ? findRootlessConceptByLemmaOrSurface(lemmaBw, stemVariants, particles)
              : null;
          const furukNote = findFurukNoteByLemma(lemmaBw, particles);
          resolvedDesc = {
            kind: hit.kind,
            category: hit.category,
            shortBadge: hit.shortBadge,
            title: hit.title,
            meaning: prepMatch?.core_vector || hit.meaning,
            segLabel: hit.segmentLabel,
            segMeaning: hit.segmentMeaning,
            detail:
              prepMatch?.mechanical_function ||
              rcMatch?.etymology ||
              furukNote ||
              hit.detailNote,
          };
        }
      }

      // Priority 4: Rootless material/theological concepts (N/ADJ/IMPN like تَابُوت, إِسْتَبْرَق, سُنْدُس, بَرْزَخ, يَاقُوت, etc.)
      if (!resolvedDesc && (rawStem.pos === 'N' || rawStem.pos === 'ADJ' || rawStem.pos === 'IMPN')) {
        const rc = findRootlessConceptByLemmaOrSurface(lemmaBw, stemVariants, particles);
        if (rc) {
          const cleanName = pickIndividualGroupedLabel(rc.arabic, stemVariants, stemArabic);
          resolvedDesc = {
            kind: 'particle',
            category: 'Köksüz Katman · Kavram',
            shortBadge: 'kavram',
            title: cleanName,
            meaning: rc.core_meaning,
            segLabel: 'Köksüz Kavram',
            segMeaning: cleanName,
            detail: rc.etymology || undefined,
          };
        }
      }

      // Priority 5: Preposition match via particles_and_prepositions.json
      if (!resolvedDesc && rawStem.pos === 'P') {
        const prep = findPrepositionByLemmaOrSurface(lemmaBw, stemVariants, particles);
        if (prep) {
          resolvedDesc = {
            kind: 'particle',
            category: 'Köksüz Katman · Harf-i Cer',
            shortBadge: 'edat',
            title: prep.latin ? `${prep.arabic} (${prep.latin})` : prep.arabic,
            meaning: prep.core_vector,
            segLabel: 'Harf-i Cer',
            segMeaning: prep.core_vector,
            detail: prep.mechanical_function,
          };
        }
      }

      // Priority 6: Fallback by lemma across STEM_BY_POS_LEMMA
      if (!resolvedDesc && lemmaBw) {
        const fallbackHit = Object.entries(STEM_BY_POS_LEMMA).find(
          ([k]) => k.endsWith(`|${lemmaBw}`)
        )?.[1];
        if (fallbackHit) {
          resolvedDesc = {
            kind: fallbackHit.kind,
            category: fallbackHit.category,
            shortBadge: fallbackHit.shortBadge,
            title: fallbackHit.title,
            meaning: fallbackHit.meaning,
            segLabel: fallbackHit.segmentLabel,
            segMeaning: fallbackHit.segmentMeaning,
            detail: findFurukNoteByLemma(lemmaBw, particles) || fallbackHit.detailNote,
          };
        }
      }

      if (resolvedDesc) {
        stemSegments.push({
          role: 'stem',
          arabic: stemArabic,
          pos: rawStem.pos,
          label: resolvedDesc.segLabel,
          meaning: resolvedDesc.segMeaning,
        });

        // Pick primary metadata (prefer PN / rootless concept / first substantive stem)
        if (sIdx === 0 || (resolvedDesc.kind === 'proper_name' && primaryKind !== 'proper_name')) {
          primaryKind = resolvedDesc.kind;
          primaryCategory = resolvedDesc.category;
          primaryBadge = resolvedDesc.shortBadge;
          primaryTitle = resolvedDesc.title;
          primaryMeaning = resolvedDesc.meaning;
          primaryDetail = resolvedDesc.detail ?? primaryDetail;
          primaryLemma = lemmaBw;
          primaryPos = rawStem.pos;
        }
      }
    }

    if (stemSegments.length > 0 && primaryMeaning) {
      // Re-assemble ordered segments: prefixes -> stems -> suffixes
      const orderedSegments: WordMorphSegment[] = [];
      let stemCursor = 0;
      for (const raw of morphSegments) {
        if (raw.features.includes('PREFIX|')) {
          orderedSegments.push(describePrefixSegment(raw).segment);
        } else if (raw.features.includes('SUFFIX|')) {
          orderedSegments.push(describeSuffixSegment(raw).segment);
        } else if (stemSegments[stemCursor]) {
          orderedSegments.push(stemSegments[stemCursor]);
          stemCursor += 1;
        }
      }

      // Special polish for compound particles like إِنَّمَا, كَأَنَّمَا, رُبَمَا, يَٰٓأَيُّهَا
      const isVocativePhrase =
        hasVocPrefix &&
        stemRawSegs.some((s) => {
          const l = extractFeatureValue(s.features, 'LEM:');
          return l === '>ay~uhaA' || l === '>ay~atuhaA';
        });

      const isInnama =
        stemRawSegs.length === 2 &&
        extractFeatureValue(stemRawSegs[0].features, 'LEM:') === '<in~' &&
        extractFeatureValue(stemRawSegs[1].features, 'LEM:') === 'maA';

      const isKaannama =
        stemRawSegs.length === 2 &&
        extractFeatureValue(stemRawSegs[0].features, 'LEM:') === 'ka>an~' &&
        extractFeatureValue(stemRawSegs[1].features, 'LEM:') === 'maA';

      let finalTitle = primaryTitle;
      let finalCategory = primaryCategory;
      let finalBadge = primaryBadge;
      let finalMeaning = primaryMeaning;

      if (isVocativePhrase) {
        finalTitle = `yâ eyyühâ (${wordUthmani})`;
        finalCategory = 'Seslenme / Hitap Kalıbı';
        finalBadge = 'seslenme';
        finalMeaning = 'Topluluğa veya muhataba güçlü, doğrudan seslenme kalıbı ("Ey ... olanlar!").';
      } else if (isInnama) {
        finalTitle = 'innemâ (إِنَّمَا)';
        finalCategory = 'Sınırlama / Tahsis Edatı';
        finalBadge = 'vurgu';
        finalMeaning = 'Hükmü tek noktaya odaklayan sınırlama edatı ("yalnızca / ancak / sadece").';
        primaryDetail =
          findFurukNoteByLemma('<in~', particles) ??
          particles.furuk_rules.find((r) => r.title.includes('إِنَّمَا'))?.explanation ??
          primaryDetail;
      } else if (isKaannama) {
        finalTitle = 'keennemâ (كَأَنَّمَا)';
        finalCategory = 'Güçlü Benzetme Kalıbı';
        finalBadge = 'benzetme';
        finalMeaning = 'Bütüncül durum benzetmesi ("sanki / tıpkı ... gibi").';
      } else if (primaryKind !== 'proper_name' && primaryKind !== 'muqattaat') {
        const hasExtraAffixes =
          prefixKeys.filter((k) => k !== 'DET|Al+').length > 0 ||
          Boolean(suffixPronKey) ||
          stemRawSegs.length > 1;
        if (hasExtraAffixes) {
          const synthesized = synthesizeCompoundMeaning(
            prefixKeys,
            prefixPhrases,
            primaryPos,
            primaryLemma,
            primaryMeaning,
            suffixPronKey,
            stemRawSegs.length > 1,
            orderedSegments
          );
          if (synthesized) {
            finalMeaning = synthesized;
          }
          if (suffixPronKey && (primaryPos === 'P' || primaryPos === 'ACC' || primaryPos === 'LOC')) {
            finalCategory = `${primaryCategory} + Zamir`;
            finalBadge = 'edat+zamir';
          }
        }
      }

      const readableLemma = primaryLemma
        ? buckwalterSegmentToArabic(primaryLemma) || primaryLemma
        : undefined;

      return {
        index,
        word_uthmani: wordUthmani,
        word_rasm: wordRasm,
        is_pause_mark: false,
        kind: primaryKind,
        title: finalTitle,
        category_label: finalCategory,
        short_badge: finalBadge,
        short_meaning: finalMeaning,
        detail_note: primaryDetail,
        segments: orderedSegments,
        lemma: readableLemma,
        pos: primaryPos || undefined,
      };
    }
  }

  // --- Fallback path (when morphSegments is not provided) ---

  // 1. Check Huruf-u Muqattaat first
  if (particles.huruf_muqattaat) {
    for (const combo of particles.huruf_muqattaat.combinations) {
      if (normalizeArabicWordForLookup(combo.arabic) === norm) {
        return {
          index,
          word_uthmani: wordUthmani,
          word_rasm: wordRasm,
          is_pause_mark: false,
          kind: 'muqattaat',
          title: `Hurûf-u Mukattaa (${combo.arabic})`,
          category_label: 'Köksüz Katman · Hurûf-u Mukattaa',
          short_badge: 'mukattaa',
          short_meaning: particles.huruf_muqattaat.tabula_rasa_rule,
          detail_note: `Kur'an'da ${combo.occurrences} kez geçer (${combo.refs.slice(0, 4).join(', ')}).`,
        };
      }
    }
  }

  // 2. Check Proper Names — prefer individual dictionary entry first
  const dictPnFallback =
    getProperNameByArabicSurface(wordUthmani) ?? getProperNameByArabicSurface(wordRasm);
  if (dictPnFallback) {
    return {
      index,
      word_uthmani: wordUthmani,
      word_rasm: wordRasm,
      is_pause_mark: false,
      kind: 'proper_name',
      title: `${dictPnFallback.turkish} (${dictPnFallback.arabic})`,
      category_label: `Özel İsim · ${dictPnFallback.category_label}`,
      short_badge: 'özel ad',
      short_meaning: `${dictPnFallback.origin_meaning} ${dictPnFallback.quran_role}`,
      detail_note: `${dictPnFallback.translation_principle} Kur’an’da ${dictPnFallback.occurrences} kez geçer.`,
    };
  }

  const pnHit = findProperNameByLemmaOrSurface('', variants, particles);
  if (pnHit) {
    return {
      index,
      word_uthmani: wordUthmani,
      word_rasm: wordRasm,
      is_pause_mark: false,
      kind: 'proper_name',
      title: pnHit.arabic,
      category_label: 'Özel İsim',
      short_badge: 'özel ad',
      short_meaning: pnHit.core_meaning,
      detail_note: pnHit.etymology,
    };
  }

  // 3. Check Rootless Concepts (v3.1)
  const rcHit = findRootlessConceptByLemmaOrSurface('', variants, particles);
  if (rcHit) {
    return {
      index,
      word_uthmani: wordUthmani,
      word_rasm: wordRasm,
      is_pause_mark: false,
      kind: 'particle',
      title: rcHit.arabic,
      category_label: 'Köksüz Katman · Kavram',
      short_badge: 'kavram',
      short_meaning: rcHit.core_meaning,
      detail_note: rcHit.etymology,
    };
  }

  // 4. Check Prepositions (v3.1)
  const prepHit = findPrepositionByLemmaOrSurface('', variants, particles);
  if (prepHit) {
    return {
      index,
      word_uthmani: wordUthmani,
      word_rasm: wordRasm,
      is_pause_mark: false,
      kind: 'particle',
      title: prepHit.latin ? `${prepHit.arabic} (${prepHit.latin})` : prepHit.arabic,
      category_label: 'Köksüz Katman · Harf-i Cer / Edat',
      short_badge: 'edat',
      short_meaning: prepHit.core_vector,
      detail_note: prepHit.mechanical_function,
    };
  }

  // 5. Disambiguate إِنَّا ("Kuşkusuz biz") from أَنَا ("Ben") before diacritic-folded lookup
  if (
    (norm === 'انا' || norm === 'وانا' || norm === 'فانا') &&
    (/(?:^|[وف][\u064B-\u065F]*)إِ?نّ/.test(wordUthmani) || /نَّ[اآ]/.test(wordUthmani))
  ) {
    return {
      index,
      word_uthmani: wordUthmani,
      word_rasm: wordRasm,
      is_pause_mark: false,
      kind: 'functional',
      title: 'innâ (إنّا)',
      category_label: 'Edat + Zamir',
      short_badge: 'edat+zamir',
      short_meaning: '"Kuşkusuz biz" vurgulu bildirim.',
    };
  }

  // 6. Check Functional Lexicon
  for (const v of variants) {
    const hit = COMMON_FUNCTIONAL_WORDS[v];
    if (hit) {
      return {
        index,
        word_uthmani: wordUthmani,
        word_rasm: wordRasm,
        is_pause_mark: false,
        kind: 'functional',
        title: hit.title,
        category_label: hit.category,
        short_badge: hit.shortBadge,
        short_meaning: hit.meaning,
        detail_note: hit.detailNote,
      };
    }
  }

  return {
    index,
    word_uthmani: wordUthmani,
    word_rasm: wordRasm,
    is_pause_mark: false,
    kind: 'unknown',
    title: wordUthmani,
    category_label: 'Yapısal / Bağlamsal Kelime',
    short_badge: 'yapısal',
    short_meaning:
      'Bu kelime ayette bağlamsal veya yapısal (edat/zamir/eklemeli) görev üstlenir. Ayet Masasında tüm ayet dokusuyla birlikte inceleyebilirsiniz.',
  };
}

/**
 * Build piece-by-piece morphological breakdown for a root word when it carries prefixes/suffixes.
 */
function buildRootWordSegments(
  match: AyahWordMatch,
  morphSegments?: RawMorphSegment[]
): WordMorphSegment[] | undefined {
  if (!morphSegments || morphSegments.length <= 1) return undefined;
  const conceptClean = match.concept_name.split('(')[0].trim();
  const segments: WordMorphSegment[] = [];
  for (const raw of morphSegments) {
    if (raw.features.includes('PREFIX|')) {
      segments.push(describePrefixSegment(raw).segment);
    } else if (raw.features.includes('SUFFIX|')) {
      segments.push(describeSuffixSegment(raw).segment);
    } else {
      segments.push({
        role: 'stem',
        arabic: buckwalterSegmentToArabic(raw.form) || match.target_word_uthmani,
        pos: raw.pos,
        label: `Mühürlü Kök · ${match.root}`,
        meaning: conceptClean,
      });
    }
  }
  // Only return if there is at least one prefix or suffix alongside the stem
  return segments.some((s) => s.role !== 'stem') ? segments : undefined;
}

/**
 * Convert aligned AyahWordToken[] (from alignAyahWords) into MealWordInfo[]
 * combining locked root dossiers with QAC morphology + v3.1 rootless/particle lookups.
 */
export function buildMealWordInfos(
  tokens: AyahWordToken[],
  rasmWords: string[],
  particles: ParticlesMapData,
  morphSegmentsByWordPos?: Map<number, RawMorphSegment[]>
): MealWordInfo[] {
  let wordCursor = 0; // 0-based non-pause word index (matches QAC wordPos = wordCursor + 1)
  return tokens.map((tok) => {
    if (tok.isPauseMark) {
      return {
        index: tok.index,
        word_uthmani: tok.text,
        word_rasm: tok.text,
        is_pause_mark: true,
        kind: 'unknown',
        title: tok.text,
        category_label: 'Vakıf İşareti',
        short_meaning: 'Tilavet durak işareti.',
      };
    }

    const rasmFallback = rasmWords[wordCursor] ?? tok.text;
    const qacWordPos = wordCursor + 1;
    const wordMorph = morphSegmentsByWordPos?.get(qacWordPos);
    wordCursor += 1;

    if (tok.match) {
      const m: AyahWordMatch = tok.match;
      const conceptClean = m.concept_name.split('(')[0].trim();
      const shortMeaning =
        m.contextual_meaning ||
        m.target_word_literal_irab ||
        m.unified_core_mechanism ||
        m.physical_core ||
        conceptClean;
      const detailNote =
        m.physical_core && m.physical_core !== shortMeaning
          ? `Fiziksel çekirdek: ${m.physical_core}`
          : m.unified_core_mechanism && m.unified_core_mechanism !== shortMeaning
            ? m.unified_core_mechanism
            : undefined;
      const rootMorph = morphSegmentsByWordPos?.get(m.word_position) ?? wordMorph;

      return {
        index: tok.index,
        word_uthmani: tok.text,
        word_rasm: m.target_word_rasm || rasmFallback,
        is_pause_mark: false,
        kind: 'root',
        title: conceptClean,
        category_label: `Mühürlü Kök · ${m.root} (${m.root_latin})`,
        short_badge: m.root_latin,
        short_meaning: shortMeaning,
        detail_note: detailNote,
        segments: buildRootWordSegments(m, rootMorph),
        root: m.root,
        root_latin: m.root_latin,
        slug: m.slug,
        lemma: m.lemma,
        pos: m.pos,
        literal_irab: m.target_word_literal_irab,
      };
    }

    return resolveNonRootWord(tok.text, rasmFallback, tok.index, particles, wordMorph);
  });
}
