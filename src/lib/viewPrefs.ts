import type { LearningPathItem, QaExplanationLevel } from '../types/corpus';
import {
  DEFAULT_AI_PROVIDER,
  getProviderSpec,
  resolveProviderAndModel,
  type AiProviderId,
} from './aiProviders';

export type PageWidthMode = 'standard' | 'wide' | 'full';
export type ThemeMode = 'light' | 'dark';
export type AppViewMode = 'simple' | 'detailed';
export type StartupTab =
  | 'catalog'
  | 'meal'
  | 'tefsir'
  | 'cards'
  | 'notes'
  | 'ayahs'
  | 'mesani'
  | 'particles'
  | 'stages'
  | 'qa';

export interface AppSettings {
  theme: ThemeMode;
  viewMode: AppViewMode;
  zoom: number;
  fontSize: number;
  widthMode: PageWidthMode;
  qaLevel: QaExplanationLevel;
  qaProvider: AiProviderId;
  qaModel: string;
  defaultTab: StartupTab;
}

export interface StoredSettingsEnvelope {
  version: 2;
  savedAt: string | null;
  settings: AppSettings;
}

export interface SettingsBackupPayload {
  version: 2;
  exportedAt: string;
  settings: AppSettings;
  favorites: LearningPathItem[];
}

export const ZOOM_MIN = 80;
export const ZOOM_MAX = 140;
export const ZOOM_STEP = 10;
export const ZOOM_DEFAULT = 100;

export const FONT_SIZE_MIN = 13;
export const FONT_SIZE_MAX = 22;
export const FONT_SIZE_STEP = 1;
export const FONT_SIZE_DEFAULT = 16;

export const FONT_SIZE_PRESETS: Array<{ size: number; label: string }> = [
  { size: 14, label: 'Küçük' },
  { size: 16, label: 'Normal' },
  { size: 18, label: 'Büyük' },
  { size: 20, label: 'Çok Büyük' },
];

export const THEME_ORDER: ThemeMode[] = ['light', 'dark'];

export const THEME_LABELS: Record<ThemeMode, string> = {
  light: 'Aydınlık',
  dark: 'Karanlık',
};

export const VIEW_MODE_ORDER: AppViewMode[] = ['simple', 'detailed'];

export const VIEW_MODE_LABELS: Record<AppViewMode, string> = {
  simple: 'Basit Mod',
  detailed: 'Detaylı Mod',
};

export const DEFAULT_APP_SETTINGS: AppSettings = {
  theme: 'light',
  viewMode: 'detailed',
  zoom: ZOOM_DEFAULT,
  fontSize: FONT_SIZE_DEFAULT,
  widthMode: 'standard',
  qaLevel: 'plain',
  qaProvider: DEFAULT_AI_PROVIDER,
  qaModel: getProviderSpec(DEFAULT_AI_PROVIDER).defaultModel,
  defaultTab: 'catalog',
};

export const WIDTH_MODE_ORDER: PageWidthMode[] = ['standard', 'wide', 'full'];

export const WIDTH_MODE_LABELS: Record<PageWidthMode, string> = {
  standard: 'Standart',
  wide: 'Geniş',
  full: 'Tam Genişlik',
};

export const QA_LEVEL_ORDER: QaExplanationLevel[] = ['plain', 'summary', 'academic'];

export const QA_LEVEL_LABELS: Record<QaExplanationLevel, string> = {
  plain: 'Sade Dil',
  summary: 'Örnekli Özet',
  academic: 'Derin Filoloji',
};

export const STARTUP_TAB_ORDER: StartupTab[] = [
  'catalog',
  'meal',
  'tefsir',
  'cards',
  'notes',
  'ayahs',
  'mesani',
  'particles',
  'stages',
  'qa',
];

export const STARTUP_TAB_LABELS: Record<StartupTab, string> = {
  catalog: 'Kök Sözlüğü',
  meal: 'Türkçe Çeviri',
  tefsir: 'Kur’an Açıklaması',
  cards: 'Kök Kartları',
  notes: 'Notlar',
  ayahs: 'Ayet Masası',
  mesani: 'Karşıt Kavramlar',
  particles: 'Edatlar ve İsimler',
  stages: 'Çalışma Listeleri',
  qa: 'Soru Sor',
};

export function toggleTheme(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

export function toggleViewMode(current: AppViewMode): AppViewMode {
  return current === 'simple' ? 'detailed' : 'simple';
}

export function clampZoom(value: number): number {
  if (!Number.isFinite(value)) return ZOOM_DEFAULT;
  const snapped = Math.round(value / ZOOM_STEP) * ZOOM_STEP;
  return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, snapped));
}

export function stepZoom(current: number, direction: 'in' | 'out'): number {
  const delta = direction === 'in' ? ZOOM_STEP : -ZOOM_STEP;
  return clampZoom(current + delta);
}

export function clampFontSize(value: number): number {
  if (!Number.isFinite(value)) return FONT_SIZE_DEFAULT;
  const rounded = Math.round(value / FONT_SIZE_STEP) * FONT_SIZE_STEP;
  return Math.min(FONT_SIZE_MAX, Math.max(FONT_SIZE_MIN, rounded));
}

export function stepFontSize(current: number, direction: 'up' | 'down'): number {
  const delta = direction === 'up' ? FONT_SIZE_STEP : -FONT_SIZE_STEP;
  return clampFontSize(current + delta);
}

export function cycleWidthMode(current: PageWidthMode): PageWidthMode {
  const idx = WIDTH_MODE_ORDER.indexOf(current);
  if (idx < 0) return 'wide';
  return WIDTH_MODE_ORDER[(idx + 1) % WIDTH_MODE_ORDER.length];
}

export function sanitizeSettings(raw: Partial<AppSettings> | null | undefined): AppSettings {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_APP_SETTINGS };

  const theme: ThemeMode = raw.theme === 'dark' ? 'dark' : 'light';
  const viewMode: AppViewMode = raw.viewMode === 'simple' ? 'simple' : 'detailed';
  const zoom = typeof raw.zoom === 'number' ? clampZoom(raw.zoom) : ZOOM_DEFAULT;
  const fontSize =
    typeof raw.fontSize === 'number' ? clampFontSize(raw.fontSize) : FONT_SIZE_DEFAULT;
  const widthMode: PageWidthMode =
    typeof raw.widthMode === 'string' &&
    WIDTH_MODE_ORDER.includes(raw.widthMode as PageWidthMode)
      ? (raw.widthMode as PageWidthMode)
      : 'standard';
  const qaLevel: QaExplanationLevel =
    typeof raw.qaLevel === 'string' &&
    QA_LEVEL_ORDER.includes(raw.qaLevel as QaExplanationLevel)
      ? (raw.qaLevel as QaExplanationLevel)
      : 'plain';
  const resolvedAi = resolveProviderAndModel(raw.qaProvider, raw.qaModel);
  const defaultTab: StartupTab =
    typeof raw.defaultTab === 'string' &&
    STARTUP_TAB_ORDER.includes(raw.defaultTab as StartupTab)
      ? (raw.defaultTab as StartupTab)
      : 'catalog';

  return {
    theme,
    viewMode,
    zoom,
    fontSize,
    widthMode,
    qaLevel,
    qaProvider: resolvedAi.provider.id,
    qaModel: resolvedAi.model,
    defaultTab,
  };
}

export function areSettingsEqual(a: AppSettings, b: AppSettings): boolean {
  return (
    a.theme === b.theme &&
    a.viewMode === b.viewMode &&
    a.zoom === b.zoom &&
    a.fontSize === b.fontSize &&
    a.widthMode === b.widthMode &&
    a.qaLevel === b.qaLevel &&
    a.qaProvider === b.qaProvider &&
    a.qaModel === b.qaModel &&
    a.defaultTab === b.defaultTab
  );
}

export function parseStoredSettings(
  rawV2: string | null,
  legacyRawV1?: string | null
): StoredSettingsEnvelope {
  if (rawV2) {
    try {
      const parsed = JSON.parse(rawV2) as Partial<StoredSettingsEnvelope> & Partial<AppSettings>;
      if (parsed && typeof parsed === 'object') {
        const candidate = parsed.settings && typeof parsed.settings === 'object' ? parsed.settings : parsed;
        return {
          version: 2,
          savedAt: typeof parsed.savedAt === 'string' ? parsed.savedAt : null,
          settings: sanitizeSettings(candidate),
        };
      }
    } catch {
      // Fall through to legacy or default
    }
  }

  if (legacyRawV1) {
    try {
      const legacy = JSON.parse(legacyRawV1) as Partial<AppSettings>;
      return {
        version: 2,
        savedAt: null,
        settings: sanitizeSettings(legacy),
      };
    } catch {
      // Fall through to default
    }
  }

  return {
    version: 2,
    savedAt: null,
    settings: { ...DEFAULT_APP_SETTINGS },
  };
}

export function serializeSettingsBackup(
  settings: AppSettings,
  favorites: LearningPathItem[]
): string {
  const payload: SettingsBackupPayload = {
    version: 2,
    exportedAt: new Date().toISOString(),
    settings: sanitizeSettings(settings),
    favorites: Array.isArray(favorites) ? favorites : [],
  };
  return JSON.stringify(payload, null, 2);
}

export function parseSettingsBackup(raw: string):
  | { ok: true; settings: AppSettings; favorites: LearningPathItem[] | null }
  | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(raw) as Partial<SettingsBackupPayload> & Partial<AppSettings>;
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'Geçersiz ayar dosyası biçimi.' };
    }

    const candidateSettings =
      parsed.settings && typeof parsed.settings === 'object' ? parsed.settings : parsed;

    const hasRecognizedField =
      typeof candidateSettings.theme === 'string' ||
      typeof candidateSettings.viewMode === 'string' ||
      typeof candidateSettings.zoom === 'number' ||
      typeof candidateSettings.fontSize === 'number' ||
      typeof candidateSettings.widthMode === 'string' ||
      typeof candidateSettings.qaLevel === 'string' ||
      typeof candidateSettings.qaProvider === 'string' ||
      typeof candidateSettings.defaultTab === 'string';

    if (!hasRecognizedField) {
      return { ok: false, error: 'Dosyada tanınan bir Tabula Rasa ayarı bulunamadı.' };
    }

    let favorites: LearningPathItem[] | null = null;
    if (Array.isArray(parsed.favorites)) {
      favorites = parsed.favorites.filter(
        (item): item is LearningPathItem =>
          Boolean(item) &&
          typeof item === 'object' &&
          typeof item.slug === 'string' &&
          typeof item.root === 'string' &&
          typeof item.concept_name === 'string'
      );
    }

    return {
      ok: true,
      settings: sanitizeSettings(candidateSettings),
      favorites,
    };
  } catch {
    return { ok: false, error: 'JSON dosyası okunamadı. Lütfen geçerli bir yedek seçin.' };
  }
}

export function formatSavedTime(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
}
