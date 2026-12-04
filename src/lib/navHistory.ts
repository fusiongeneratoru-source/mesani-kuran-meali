import { SURAH_NAMES } from './corpusParser';

export type NavTab =
  | 'catalog'
  | 'meal'
  | 'cards'
  | 'notes'
  | 'mesani'
  | 'particles'
  | 'ayahs'
  | 'stages'
  | 'qa';
export type MealNavSubTab = 'reader' | 'search' | 'glossary' | 'notes';
export type MealReadFilterMode = 'all' | 'unread' | 'read';
export type MesaniNavMode = 'pairs' | 'map' | 'compare';

export interface NavOriginHint {
  anchorTestId?: string | null;
  ayahRef?: string | null;
}

export interface NavSnapshot {
  activeTab: NavTab;
  selectedSlug: string | null;
  mealSurah: number;
  mealSubTab: MealNavSubTab;
  mealAyahPage: number;
  mealInSurahQuery: string;
  mealShowAllAyahs?: boolean;
  mealReadFilter?: MealReadFilterMode;
  mealGlobalQuery?: string;
  workbenchRef: string;
  mesaniMode: MesaniNavMode;
  mapSlug: string;
  compareLeft: string;
  compareRight: string;
  scrollY: number;
  anchorTestId?: string | null;
  anchorAyahRef?: string | null;
}

export const MAX_NAV_HISTORY = 50;

export function areNavSnapshotsSameView(a: NavSnapshot, b: NavSnapshot): boolean {
  return (
    a.activeTab === b.activeTab &&
    a.selectedSlug === b.selectedSlug &&
    a.mealSurah === b.mealSurah &&
    a.mealSubTab === b.mealSubTab &&
    a.mealAyahPage === b.mealAyahPage &&
    a.mealInSurahQuery === b.mealInSurahQuery &&
    Boolean(a.mealShowAllAyahs) === Boolean(b.mealShowAllAyahs) &&
    (a.mealReadFilter ?? 'all') === (b.mealReadFilter ?? 'all') &&
    (a.mealGlobalQuery ?? '') === (b.mealGlobalQuery ?? '') &&
    a.workbenchRef === b.workbenchRef &&
    a.mesaniMode === b.mesaniMode &&
    a.mapSlug === b.mapSlug &&
    a.compareLeft === b.compareLeft &&
    a.compareRight === b.compareRight
  );
}

export function pushNavHistory(
  stack: NavSnapshot[],
  current: NavSnapshot,
  next: NavSnapshot
): NavSnapshot[] {
  if (areNavSnapshotsSameView(current, next)) {
    return stack;
  }
  const updated = [...stack, current];
  if (updated.length > MAX_NAV_HISTORY) {
    return updated.slice(updated.length - MAX_NAV_HISTORY);
  }
  return updated;
}

export function popNavHistory(
  stack: NavSnapshot[]
): { previous: NavSnapshot | null; remaining: NavSnapshot[] } {
  if (stack.length === 0) {
    return { previous: null, remaining: [] };
  }
  const previous = stack[stack.length - 1];
  return {
    previous,
    remaining: stack.slice(0, stack.length - 1),
  };
}

export function getBackButtonLabel(previous: NavSnapshot | null): string {
  if (!previous) {
    return 'Kök Sözlüğüne Dön';
  }
  if (previous.selectedSlug) {
    return 'Önceki Köke Dön';
  }
  switch (previous.activeTab) {
    case 'meal': {
      if (previous.mealSubTab === 'search') {
        return previous.anchorAyahRef
          ? `Meal Aramasına Dön (${previous.anchorAyahRef})`
          : 'Meal Aramasına Dön';
      }
      if (previous.mealSubTab === 'glossary') return 'Arı Türkçe Hafızaya Dön';
      const surahName = SURAH_NAMES[previous.mealSurah];
      if (previous.anchorAyahRef) {
        return surahName
          ? `${previous.mealSurah}. ${surahName} (${previous.anchorAyahRef}) Ayetine Dön`
          : `${previous.anchorAyahRef} Ayetine Dön`;
      }
      return surahName
        ? `${previous.mealSurah}. ${surahName} Mealine Dön`
        : 'Türkçe Meale Dön';
    }
    case 'cards':
      return 'Kök Kartlarına Dön';
    case 'notes':
      return 'Notlar Bölümüne Dön';
    case 'ayahs':
      return `Ayet Masasına Dön (${previous.workbenchRef})`;
    case 'mesani':
      return previous.mesaniMode === 'map'
        ? 'Kavram Haritasına Dön'
        : previous.mesaniMode === 'compare'
          ? 'Kök Kıyaslamasına Dön'
          : 'Mesânî Ağına Dön';
    case 'particles':
      return 'Köksüz Katmana Dön';
    case 'stages':
      return 'Çalışma & Etaplara Dön';
    case 'qa':
      return 'Soru Sor Ekranına Dön';
    case 'catalog':
    default:
      return 'Kök Sözlüğüne Dön';
  }
}
