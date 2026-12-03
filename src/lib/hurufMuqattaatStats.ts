/**
 * Pure Hurûf-u Mukattaa (disjoined opening letters) letter-frequency engine
 * computed strictly from the surah's Rasm-ı Osmânî / Uthmani ayah text.
 */

export interface HurufLetterCount {
  /** Canonical Arabic base letter (e.g. 'ا', 'ل', 'م', 'ق') */
  letter: string;
  /** Unambiguous Turkish letter name (e.g. 'Elif', 'Lâm', 'Mîm', 'Kâf') */
  turkish_name: string;
  /** Total occurrences of this letter across all ayahs of the surah (Basmala excluded) */
  count: number;
  /** Share of this letter among all Rasm-ı Osmânî letters in the surah (0-100) */
  share_pct: number;
}

export interface SurahHurufMuqattaatEntry {
  /** Ayah reference where this Hurûf-u Mukattaa opening appears (e.g. '2:1', '42:1', '42:2') */
  ref: string;
  /** Ayah number within the surah (1, or 2 for 42:2) */
  ayah: number;
  /** Uthmani display form (e.g. 'الٓمٓ', 'قٓ') */
  arabic: string;
  /** Readable Turkish transliteration (e.g. 'Elif-Lâm-Mîm', 'Kâf') */
  turkish_reading: string;
  /** Exact counts for each individual letter in this opening */
  letters: HurufLetterCount[];
  /** Sum of counts for the letters in this opening */
  opening_letters_total: number;
  /** Share of this opening's letters among all Rasm-ı Osmânî letters in the surah */
  opening_letters_share_pct: number;
}

export interface SurahHurufMuqattaatStats {
  surah: number;
  /** One entry for 28 surahs; two entries for Surah 42 Şûrâ (42:1 حمٓ and 42:2 عٓسٓقٓ) */
  entries: SurahHurufMuqattaatEntry[];
  /** Combined unique letters across the surah's openings (useful for 42 Şûrâ: ح م ع س ق) */
  combined_letters: HurufLetterCount[];
  /** Combined sum of all Hurûf-u Mukattaa letters appearing in this surah */
  combined_total: number;
  /** Share of combined Hurûf-u Mukattaa letters among all surah letters */
  combined_share_pct: number;
  /** Total Rasm-ı Osmânî letters across all ayahs of this surah (Basmala excluded) */
  total_surah_letters: number;
  /** Transparent counting methodology note in Turkish */
  methodology_note: string;
}

export interface HurufComboSurahBreakdown {
  surah: number;
  surah_name: string;
  ref: string;
  letters: HurufLetterCount[];
  letters_total: number;
  total_surah_letters: number;
  share_pct: number;
}

export interface HurufOpeningSpec {
  surah: number;
  ayah: number;
  ref: string;
  arabic: string;
  letters: string[];
}

export const HURUF_LETTER_NAMES_TR: Record<string, string> = {
  ا: 'Elif',
  ح: 'Hâ',
  ر: 'Râ',
  س: 'Sîn',
  ص: 'Sâd',
  ط: 'Tâ',
  ع: 'Ayn',
  ق: 'Kâf',
  ك: 'Kef',
  ل: 'Lâm',
  م: 'Mîm',
  ن: 'Nûn',
  ه: 'He',
  ي: 'Yâ',
};

/**
 * Exhaustive list of all 30 Hurûf-u Mukattaa openings across 29 surahs of the Qur'an.
 */
export const HURUF_MUQATTAAT_OPENINGS: readonly HurufOpeningSpec[] = [
  { surah: 2, ayah: 1, ref: '2:1', arabic: 'الٓمٓ', letters: ['ا', 'ل', 'م'] },
  { surah: 3, ayah: 1, ref: '3:1', arabic: 'الٓمٓ', letters: ['ا', 'ل', 'م'] },
  { surah: 7, ayah: 1, ref: '7:1', arabic: 'الٓمٓصٓ', letters: ['ا', 'ل', 'م', 'ص'] },
  { surah: 10, ayah: 1, ref: '10:1', arabic: 'الٓر', letters: ['ا', 'ل', 'ر'] },
  { surah: 11, ayah: 1, ref: '11:1', arabic: 'الٓر', letters: ['ا', 'ل', 'ر'] },
  { surah: 12, ayah: 1, ref: '12:1', arabic: 'الٓر', letters: ['ا', 'ل', 'ر'] },
  { surah: 13, ayah: 1, ref: '13:1', arabic: 'الٓمٓر', letters: ['ا', 'ل', 'م', 'ر'] },
  { surah: 14, ayah: 1, ref: '14:1', arabic: 'الٓر', letters: ['ا', 'ل', 'ر'] },
  { surah: 15, ayah: 1, ref: '15:1', arabic: 'الٓر', letters: ['ا', 'ل', 'ر'] },
  { surah: 19, ayah: 1, ref: '19:1', arabic: 'كٓهيعٓصٓ', letters: ['ك', 'ه', 'ي', 'ع', 'ص'] },
  { surah: 20, ayah: 1, ref: '20:1', arabic: 'طه', letters: ['ط', 'ه'] },
  { surah: 26, ayah: 1, ref: '26:1', arabic: 'طسٓمٓ', letters: ['ط', 'س', 'م'] },
  { surah: 27, ayah: 1, ref: '27:1', arabic: 'طسٓ', letters: ['ط', 'س'] },
  { surah: 28, ayah: 1, ref: '28:1', arabic: 'طسٓمٓ', letters: ['ط', 'س', 'م'] },
  { surah: 29, ayah: 1, ref: '29:1', arabic: 'الٓمٓ', letters: ['ا', 'ل', 'م'] },
  { surah: 30, ayah: 1, ref: '30:1', arabic: 'الٓمٓ', letters: ['ا', 'ل', 'م'] },
  { surah: 31, ayah: 1, ref: '31:1', arabic: 'الٓمٓ', letters: ['ا', 'ل', 'م'] },
  { surah: 32, ayah: 1, ref: '32:1', arabic: 'الٓمٓ', letters: ['ا', 'ل', 'م'] },
  { surah: 36, ayah: 1, ref: '36:1', arabic: 'يسٓ', letters: ['ي', 'س'] },
  { surah: 38, ayah: 1, ref: '38:1', arabic: 'صٓ', letters: ['ص'] },
  { surah: 40, ayah: 1, ref: '40:1', arabic: 'حمٓ', letters: ['ح', 'م'] },
  { surah: 41, ayah: 1, ref: '41:1', arabic: 'حمٓ', letters: ['ح', 'م'] },
  { surah: 42, ayah: 1, ref: '42:1', arabic: 'حمٓ', letters: ['ح', 'م'] },
  { surah: 42, ayah: 2, ref: '42:2', arabic: 'عٓسٓقٓ', letters: ['ع', 'س', 'ق'] },
  { surah: 43, ayah: 1, ref: '43:1', arabic: 'حمٓ', letters: ['ح', 'م'] },
  { surah: 44, ayah: 1, ref: '44:1', arabic: 'حمٓ', letters: ['ح', 'م'] },
  { surah: 45, ayah: 1, ref: '45:1', arabic: 'حمٓ', letters: ['ح', 'م'] },
  { surah: 46, ayah: 1, ref: '46:1', arabic: 'حمٓ', letters: ['ح', 'م'] },
  { surah: 50, ayah: 1, ref: '50:1', arabic: 'قٓ', letters: ['ق'] },
  { surah: 68, ayah: 1, ref: '68:1', arabic: 'نٓ', letters: ['ن'] },
];

export const HURUF_METHODOLOGY_NOTE_TR =
  'Rasm-ı Osmânî yazımı esas alınarak sure ayetleri içindeki toplam geçiş sayıları hesaplanmıştır (besmele hariç; elif «ا، أ، إ، آ، ٱ» ve yâ «ي، ى، ئ» yazılış varyantları dahildir).';

const OPENINGS_BY_SURAH = new Map<number, HurufOpeningSpec[]>();
const OPENING_BY_REF = new Map<string, HurufOpeningSpec>();

for (const spec of HURUF_MUQATTAAT_OPENINGS) {
  const list = OPENINGS_BY_SURAH.get(spec.surah) ?? [];
  list.push(spec);
  OPENINGS_BY_SURAH.set(spec.surah, list);
  OPENING_BY_REF.set(spec.ref, spec);
}

export function getHurufOpeningsForSurah(surahNumber: number): HurufOpeningSpec[] {
  return OPENINGS_BY_SURAH.get(surahNumber) ?? [];
}

export function getHurufOpeningForRef(ref: string): HurufOpeningSpec | null {
  return OPENING_BY_REF.get(ref) ?? null;
}

/**
 * Map a single Unicode character to its canonical Rasm-ı Osmânî Arabic base letter,
 * or return null if it is whitespace, diacritic, pause mark, tatweel, or non-Arabic.
 */
export function canonicalizeRasmLetter(ch: string): string | null {
  const cp = ch.codePointAt(0);
  if (cp === undefined) return null;

  // Alef family: ا (0627), أ (0623), إ (0625), آ (0622), ٱ (0671)
  if (cp === 0x0627 || cp === 0x0623 || cp === 0x0625 || cp === 0x0622 || cp === 0x0671) {
    return 'ا';
  }
  // Ya family in Uthmani Rasm: ي (064A), dotless ya / alef maqsura ى (0649), ya-seat hamza ئ (0626)
  if (cp === 0x064a || cp === 0x0649 || cp === 0x0626) {
    return 'ي';
  }
  // Waw-seat hamza ؤ (0624) -> و
  if (cp === 0x0624) {
    return 'و';
  }
  // Standalone hamza ء (0621)
  if (cp === 0x0621) {
    return 'ء';
  }
  // Base Arabic consonants ب..غ (0628..063A) and ف..و (0641..0648)
  // Excludes tatweel ـ (0640) and all combining harakat/pause marks (064B..065F, 0670, 06D6..06ED)
  if ((cp >= 0x0628 && cp <= 0x063a) || (cp >= 0x0641 && cp <= 0x0648)) {
    return ch;
  }
  return null;
}

/**
 * Count canonical Rasm-ı Osmânî base letters across an array of ayah texts.
 */
export function countRasmLettersInAyahs(
  ayahs: ReadonlyArray<{ rasm?: string; arabic_uthmani?: string }>
): { counts: Map<string, number>; totalLetters: number } {
  const counts = new Map<string, number>();
  let totalLetters = 0;

  for (const ayah of ayahs) {
    const source = ayah.rasm && ayah.rasm.trim().length > 0 ? ayah.rasm : ayah.arabic_uthmani ?? '';
    for (const ch of source) {
      const canonical = canonicalizeRasmLetter(ch);
      if (!canonical) continue;
      counts.set(canonical, (counts.get(canonical) ?? 0) + 1);
      totalLetters += 1;
    }
  }

  return { counts, totalLetters };
}

function roundShare(count: number, total: number): number {
  if (total <= 0) return 0;
  return Number(((count / total) * 100).toFixed(1));
}

function formatTurkishReading(letters: readonly string[]): string {
  return letters.map((l) => HURUF_LETTER_NAMES_TR[l] ?? l).join('-');
}

/**
 * Compute full Hurûf-u Mukattaa frequency statistics for a surah,
 * or return null if the surah does not open with Hurûf-u Mukattaa.
 */
export function computeSurahHurufMuqattaatStats(
  surahNumber: number,
  ayahs: ReadonlyArray<{ rasm?: string; arabic_uthmani?: string }>
): SurahHurufMuqattaatStats | null {
  const specs = getHurufOpeningsForSurah(surahNumber);
  if (specs.length === 0) return null;

  const { counts, totalLetters } = countRasmLettersInAyahs(ayahs);

  const entries: SurahHurufMuqattaatEntry[] = specs.map((spec) => {
    const letters: HurufLetterCount[] = spec.letters.map((letter) => {
      const count = counts.get(letter) ?? 0;
      return {
        letter,
        turkish_name: HURUF_LETTER_NAMES_TR[letter] ?? letter,
        count,
        share_pct: roundShare(count, totalLetters),
      };
    });
    const openingTotal = letters.reduce((sum, item) => sum + item.count, 0);
    return {
      ref: spec.ref,
      ayah: spec.ayah,
      arabic: spec.arabic,
      turkish_reading: formatTurkishReading(spec.letters),
      letters,
      opening_letters_total: openingTotal,
      opening_letters_share_pct: roundShare(openingTotal, totalLetters),
    };
  });

  const seenCombined = new Set<string>();
  const combinedLetters: HurufLetterCount[] = [];
  for (const entry of entries) {
    for (const item of entry.letters) {
      if (seenCombined.has(item.letter)) continue;
      seenCombined.add(item.letter);
      combinedLetters.push(item);
    }
  }

  const combinedTotal = combinedLetters.reduce((sum, item) => sum + item.count, 0);

  return {
    surah: surahNumber,
    entries,
    combined_letters: combinedLetters,
    combined_total: combinedTotal,
    combined_share_pct: roundShare(combinedTotal, totalLetters),
    total_surah_letters: totalLetters,
    methodology_note: HURUF_METHODOLOGY_NOTE_TR,
  };
}

/**
 * Format a compact Turkish summary string for a single Hurûf-u Mukattaa entry
 * (used in word-lookup popovers and accessibility labels).
 */
export function formatHurufEntrySummary(
  entry: SurahHurufMuqattaatEntry,
  surahName: string
): string {
  const parts = entry.letters.map(
    (l) => `${l.turkish_name} (${l.letter}): ${l.count.toLocaleString('tr-TR')}`
  );
  if (entry.letters.length === 1) {
    const only = entry.letters[0];
    return `${surahName} Suresi içinde ${only.turkish_name} (${only.letter}) harfi toplam ${only.count.toLocaleString('tr-TR')} kez geçer (%${only.share_pct.toFixed(1).replace('.', ',')}).`;
  }
  return `${surahName} Suresi içi geçiş sayıları — ${parts.join(', ')} · Toplam ${entry.opening_letters_total.toLocaleString('tr-TR')} geçiş (%${entry.opening_letters_share_pct.toFixed(1).replace('.', ',')}).`;
}
