export type MealSurahOrder = 'mushaf' | 'revelation';

export const MEAL_SURAH_ORDER_STORAGE_KEY = 'tabula-rasa-meal-surah-order-v1';

/**
 * Classic 114-surah revelation order (Nüzûl Sırası — Ezher / Diyanet standardı).
 * Mekki sureler: 1–86 (Alak -> Mutaffifîn)
 * Medeni sureler: 87–114 (Bakara -> Nasr)
 */
export const REVELATION_SURAH_ORDER: readonly number[] = [
  // Mekki (1–86)
  96, 68, 73, 74, 1, 111, 81, 87, 92, 89,
  93, 94, 103, 100, 108, 102, 107, 109, 105, 113,
  114, 112, 53, 80, 97, 91, 85, 95, 106, 101,
  75, 104, 77, 50, 90, 86, 54, 38, 7, 72,
  36, 25, 35, 19, 20, 56, 26, 27, 28, 17,
  10, 11, 12, 15, 6, 37, 31, 34, 39, 40,
  41, 42, 43, 44, 45, 46, 51, 88, 18, 16,
  71, 14, 21, 23, 32, 52, 67, 69, 70, 78,
  79, 82, 84, 30, 29, 83,
  // Medeni (87–114)
  2, 8, 3, 33, 60, 4, 99, 57, 47, 13,
  55, 76, 65, 98, 59, 24, 22, 63, 58, 49,
  66, 64, 61, 62, 48, 5, 9, 110,
] as const;

export const MUSHAF_SURAH_ORDER: readonly number[] = Array.from(
  { length: 114 },
  (_, idx) => idx + 1
);

const REVELATION_RANK_MAP: ReadonlyMap<number, number> = new Map(
  REVELATION_SURAH_ORDER.map((surahNumber, idx) => [surahNumber, idx + 1])
);

export function getRevelationRank(surahNumber: number): number {
  return REVELATION_RANK_MAP.get(surahNumber) ?? surahNumber;
}

export function getOrderedSurahNumbers(order: MealSurahOrder): readonly number[] {
  return order === 'revelation' ? REVELATION_SURAH_ORDER : MUSHAF_SURAH_ORDER;
}

export function sortMealSurahs<T extends { surah: number }>(
  surahs: readonly T[],
  order: MealSurahOrder
): T[] {
  if (order === 'revelation') {
    return [...surahs].sort((a, b) => getRevelationRank(a.surah) - getRevelationRank(b.surah));
  }
  return [...surahs].sort((a, b) => a.surah - b.surah);
}

export function parseStoredSurahOrder(raw: string | null | undefined): MealSurahOrder {
  return raw === 'revelation' ? 'revelation' : 'mushaf';
}

export function formatSurahOptionLabel(
  surah: { surah: number; name: string; ayah_count: number },
  order: MealSurahOrder
): string {
  if (order === 'revelation') {
    const rank = getRevelationRank(surah.surah);
    return `${rank}. İniş · ${surah.name} [${surah.surah}] (${surah.ayah_count} ayet)`;
  }
  return `${surah.surah}. ${surah.name} (${surah.ayah_count} ayet)`;
}
