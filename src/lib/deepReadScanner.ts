export interface AyahPreflightInput {
  ref: string;
  meal: string;
  morphSegments: string[];
  watchWords: string[];
}

export interface SealedRootCheckRule {
  bwRoot: string;
  arRoot: string;
  hint: string;
  /** Optional regex that flags suspicious old Turkish wording when this root appears */
  suspectMealRe?: RegExp;
}

export const SEALED_ROOT_CHECK_RULES: ReadonlyArray<SealedRootCheckRule> = [
  {
    bwRoot: 'yqn',
    arRoot: 'ي-ق-ن',
    hint: 'ي-ق-ن → "kesin bilgiye ermek" (kesinkes inanmak değil)',
    suspectMealRe: /kesinkes\s+inan/iu,
  },
  {
    bwRoot: '$Er',
    arRoot: 'ش-ع-ر',
    hint: 'ش-ع-ر → "algılamak" (ayırt etmek / fark etmek değil)',
    suspectMealRe: /ayırt\s+etm|fark\s+etm/iu,
  },
  {
    bwRoot: 'Hkm',
    arRoot: 'ح-ك-م',
    hint: 'حَكِيم → "yerli yerince düzen kuran" (sağlam kuran yerine kontrol)',
    suspectMealRe: /yerli\s+yerince\s+sağlam\s+kuran/iu,
  },
  {
    bwRoot: 'bEv',
    arRoot: 'ب-ع-ث',
    hint: 'ب-ع-ث → "ayağa kaldırmak / görevle göndermek" (diriltmek YASAK)',
    suspectMealRe: /dirilt/iu,
  },
  {
    bwRoot: 'Efw',
    arRoot: 'ع-ف-و',
    hint: 'ع-ف-و → "üzerinden silip geçmek" (affet/bağışla kontrol)',
    suspectMealRe: /affet|bağışla/iu,
  },
  {
    bwRoot: 'sbt',
    arRoot: 'س-ب-ت',
    hint: 'س-ب-ت → "dinlenme günü" (cumartesi YASAK)',
    suspectMealRe: /cumartesi/iu,
  },
  {
    bwRoot: 'SlH',
    arRoot: 'ص-ل-ح',
    hint: 'Bab I صَٰلِحِينَ = onarıcı kimseler · Bab IV إِصْلَٰح = iyileştirip onarmak',
    suspectMealRe: /barış\s+ve\s+iyilik\s+kuran/iu,
  },
  {
    bwRoot: 'Drr',
    arRoot: 'ض-ر-ر',
    hint: 'ٱلضَّرَّآءُ = yıkıcı sıkıntı · Bab III ضِرَار = kötülüğe uğratmak',
    suspectMealRe: /darlık|zarar/iu,
  },
  {
    bwRoot: 'nsw',
    arRoot: 'ن-س-و',
    hint: 'نِسَآء = kadınlar (ز-و-ج eşler ile karıştırılmasın)',
    suspectMealRe: /eşleriniz|eşleri\b/iu,
  },
  {
    bwRoot: 'mlk',
    arRoot: 'م-ل-ك',
    hint: 'م-ل-ك ≠ ق-د-ر (güç yetirmek değil; elinde tutmak / yetkisi bulunmak)',
    suspectMealRe: /egemen\s+yönetim|güç\s+yetir/iu,
  },
];

export function analyzeAyahPreflight(input: AyahPreflightInput): string[] {
  const { meal, morphSegments, watchWords } = input;
  const flags: string[] = [];

  const hasQwlVerb = morphSegments.some(
    (s) => s.includes('|R:qwl') && (s.includes('[V:') || s.includes('IMPV'))
  );
  if (hasQwlVerb && !meal.includes('"')) {
    flags.push('KONUŞMA TIRNAĞI KONTROLÜ: ق-و-ل fiili var ama çift tırnak (") yok');
  }

  const hasKull = morphSegments.some(
    (s) => s.includes('|R:kll') || s.includes('|R:jmE') || s.includes('|R:kff')
  );
  if (!hasKull && /(?<![\p{L}])(bütün|tüm)(?![\p{L}])/iu.test(meal)) {
    flags.push('EK SÖZCÜK KONTROLÜ: Arapçada كُلّ/جَمِيع/كَافَّة yokken "bütün/tüm" geçiyor');
  }

  for (const w of watchWords) {
    const re = new RegExp(`(?<![\\p{L}])${w}(?![\\p{L}])`, 'iu');
    if (re.test(meal)) {
      flags.push(`UYARI SÖZCÜĞÜ (Arı Türkçe / Dolgu): "${w}"`);
    }
  }

  for (const rule of SEALED_ROOT_CHECK_RULES) {
    const hasRoot = morphSegments.some((s) => s.includes(`|R:${rule.bwRoot}`));
    if (hasRoot && rule.suspectMealRe && rule.suspectMealRe.test(meal)) {
      flags.push(`MÜHÜRLÜ KÖK UYUMU (${rule.arRoot}): ${rule.hint}`);
    }
  }

  if (/[()]/.test(meal)) flags.push('YASAK: Parantez bulundu!');
  if (/[—–]/.test(meal)) flags.push('YASAK: Uzun çizgi (—/–) bulundu!');
  const qCount = (meal.match(/"/g) || []).length;
  if (qCount % 2 !== 0) flags.push(`YASAK: Dengesiz çift tırnak (${qCount})`);
  const withoutDeKi = meal.replace(/De ki:/gi, '');
  if (/(?<![\p{L}])ki(?![\p{L}])/iu.test(withoutDeKi)) {
    flags.push('YASAK: Farsça "ki" bulundu!');
  }

  return flags;
}

export function buildSurahPacketPlan(
  surahNum: number,
  sealedAyah: number,
  totalAyahs: number,
  packetSize = 5
): string[] {
  const packets: string[] = [];
  const step = Math.max(1, packetSize);
  let cur = Math.max(1, sealedAyah + 1);
  while (cur <= totalAyahs) {
    const end = Math.min(totalAyahs, cur + step - 1);
    packets.push(cur === end ? `${surahNum}:${cur}` : `${surahNum}:${cur}-${end}`);
    cur = end + 1;
  }
  return packets;
}

export interface ContextWindowRanges {
  before: number[];
  after: number[];
}

export function computeContextWindow(
  minAyah: number,
  maxAyah: number,
  totalAyahs: number,
  radius = 2
): ContextWindowRanges {
  const safeRadius = Math.max(0, radius);
  const before: number[] = [];
  for (let a = Math.max(1, minAyah - safeRadius); a < minAyah; a++) {
    before.push(a);
  }
  const after: number[] = [];
  for (let a = maxAyah + 1; a <= Math.min(totalAyahs, maxAyah + safeRadius); a++) {
    after.push(a);
  }
  return { before, after };
}

export interface RawMesaniBlock {
  block?: string;
  range?: string;
  ayah_range?: string;
  title?: string;
  theme?: string;
  summary?: string;
}

export interface NormalizedMesaniBlock {
  range: string;
  title: string;
  summary: string;
}

function parseBlockAyahBounds(rawRange: string): { start: number; end: number } | null {
  const m = rawRange.match(/(?:\d+\s*:\s*)?(\d+)\s*[-–—]\s*(?:\d+\s*:\s*)?(\d+)/);
  if (m) {
    return { start: Number(m[1]), end: Number(m[2]) };
  }
  const single = rawRange.match(/(?:\d+\s*:\s*)?(\d+)/);
  if (single) {
    const n = Number(single[1]);
    return { start: n, end: n };
  }
  return null;
}

export function findMatchingMesaniBlocks(
  blocks: RawMesaniBlock[] | undefined,
  minAyah: number,
  maxAyah: number
): NormalizedMesaniBlock[] {
  if (!Array.isArray(blocks) || blocks.length === 0) return [];
  const matched: NormalizedMesaniBlock[] = [];
  for (const b of blocks) {
    const range = String(b.range ?? b.block ?? b.ayah_range ?? '').trim();
    const bounds = parseBlockAyahBounds(range);
    if (!bounds) continue;
    if (bounds.end >= minAyah && bounds.start <= maxAyah) {
      matched.push({
        range,
        title: String(b.title ?? '').trim(),
        summary: String(b.summary ?? b.theme ?? '').trim(),
      });
    }
  }
  return matched;
}
