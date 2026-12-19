import type { NavTab } from './navHistory';

export interface PrimaryNavItem {
  id: NavTab;
  label: string;
}

export interface ToolNavItem {
  id: NavTab;
  label: string;
  description: string;
}

export type DossierSectionTab = 'overview' | 'philology' | 'all';

/**
 * Clean 4-item primary navigation for Detailed mode.
 * Secondary research tools live in the structured "Araçlar" menu so the top bar
 * stays calm, scannable, and single-line across desktop viewports.
 */
export const PRIMARY_NAV_ITEMS: readonly PrimaryNavItem[] = [
  { id: 'catalog', label: 'Kök Sözlüğü' },
  { id: 'meal', label: 'Türkçe Çeviri' },
  { id: 'tefsir', label: 'Kur’an Açıklaması' },
  { id: 'cards', label: 'Kök Kartları' },
  { id: 'notes', label: 'Notlar' },
] as const;

export const TOOLS_NAV_ITEMS: readonly ToolNavItem[] = [
  {
    id: 'ayahs',
    label: 'Ayet Masası',
    description: 'Herhangi bir ayeti kelime kelime ve kökleriyle incele',
  },
  {
    id: 'mesani',
    label: 'Karşıt Kavramlar',
    description: 'Zıt kavram çiftleri, kavram haritası ve iki kökü yan yana karşılaştırma',
  },
  {
    id: 'particles',
    label: 'Edatlar ve İsimler',
    description: 'Edatlar, bağlaçlar, özel isimler ve kesik harfler',
  },
  {
    id: 'stages',
    label: 'Çalışma Listeleri',
    description: 'Kaydettiğin kök listesi ve tematik çalışma dizileri',
  },
] as const;

export const QUICK_ROOT_SEARCHES: readonly string[] = [
  'secde',
  'sabır',
  'şükür',
  'takvâ',
  'namaz',
] as const;

export function isToolNavTab(tab: NavTab): boolean {
  return TOOLS_NAV_ITEMS.some((item) => item.id === tab);
}

export function getActiveToolItem(tab: NavTab): ToolNavItem | null {
  return TOOLS_NAV_ITEMS.find((item) => item.id === tab) ?? null;
}

export function countPhilologySections(input: {
  dictCount: number;
  semiticCount: number;
  hasMesaniDetails: boolean;
  hasFurukDetails: boolean;
  grammarCount: number;
  derivativesCount: number;
}): number {
  let count = 0;
  if (input.dictCount > 0) count += 1;
  if (input.semiticCount > 0) count += 1;
  if (input.hasMesaniDetails) count += 1;
  if (input.hasFurukDetails) count += 1;
  if (input.grammarCount > 0) count += 1;
  if (input.derivativesCount > 0) count += 1;
  return count;
}
