import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronRight,
  Download,
  Expand,
  Moon,
  RotateCcw,
  Save,
  Shrink,
  SlidersHorizontal,
  Sun,
  Undo2,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  FONT_SIZE_DEFAULT,
  FONT_SIZE_MAX,
  FONT_SIZE_MIN,
  FONT_SIZE_PRESETS,
  formatSavedTime,
  QA_LEVEL_LABELS,
  QA_LEVEL_ORDER,
  STARTUP_TAB_LABELS,
  STARTUP_TAB_ORDER,
  THEME_LABELS,
  THEME_ORDER,
  VIEW_MODE_LABELS,
  VIEW_MODE_ORDER,
  WIDTH_MODE_LABELS,
  ZOOM_DEFAULT,
  ZOOM_MAX,
  ZOOM_MIN,
  type AppSettings,
  type AppViewMode,
  type PageWidthMode,
  type StartupTab,
  type ThemeMode,
} from '../lib/viewPrefs';
import type { QaExplanationLevel } from '../types/corpus';

interface ViewportControlsProps {
  settings: AppSettings;
  hasUnsavedChanges: boolean;
  savedAt: string | null;
  favoritesCount: number;
  onSetTheme: (theme: ThemeMode) => void;
  onSetViewMode: (mode: AppViewMode) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onZoomReset: () => void;
  onFontIncrease: () => void;
  onFontDecrease: () => void;
  onFontReset: () => void;
  onSetFontSize: (size: number) => void;
  onSetWidth: (mode: PageWidthMode) => void;
  onSetQaLevel: (level: QaExplanationLevel) => void;
  onSetDefaultTab: (tab: StartupTab) => void;
  onSaveAll: () => void;
  onRevertUnsaved: () => void;
  onResetDefaults: () => void;
  onExportBackup: () => void;
  onImportBackup: (rawJson: string) => { ok: boolean; message: string };
}

export const ViewportControls: React.FC<ViewportControlsProps> = ({
  settings,
  hasUnsavedChanges,
  savedAt,
  favoritesCount,
  onSetTheme,
  onSetViewMode,
  onZoomIn,
  onZoomOut,
  onZoomReset,
  onFontIncrease,
  onFontDecrease,
  onFontReset,
  onSetFontSize,
  onSetWidth,
  onSetQaLevel,
  onSetDefaultTab,
  onSaveAll,
  onRevertUnsaved,
  onResetDefaults,
  onExportBackup,
  onImportBackup,
}) => {
  const [collapsed, setCollapsed] = useState(true);
  const [panelOpen, setPanelOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [statusNote, setStatusNote] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setCanFullscreen(Boolean(document.fullscreenEnabled));
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    if (!panelOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanelOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [panelOpen]);

  const triggerSave = () => {
    onSaveAll();
    setJustSaved(true);
    setStatusNote({ kind: 'ok', text: 'Tüm ayarlar tarayıcıya kaydedildi.' });
    window.setTimeout(() => setJustSaved(false), 2400);
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted inside embedded iframes; ignore safely
    }
  };

  const handleImportFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const result = onImportBackup(text);
      setStatusNote({ kind: result.ok ? 'ok' : 'error', text: result.message });
    };
    reader.onerror = () => {
      setStatusNote({ kind: 'error', text: 'Dosya okunurken bir hata oluştu.' });
    };
    reader.readAsText(file, 'utf-8');
  };

  const formattedSavedTime = formatSavedTime(savedAt);

  if (collapsed) {
    return (
      <div className="viewport-dock fixed bottom-4 right-4 z-40">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label="Görünüm ve ayar araç çubuğunu aç"
          data-testid="viewport-dock-expand"
          className="inline-flex items-center gap-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white/95 dark:bg-[#1C1A17]/95 px-3 py-2 font-medium text-stone-800 dark:text-stone-100 shadow-md backdrop-blur-xs hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span className="text-xs font-medium">Görünüm</span>
          {(settings.zoom !== ZOOM_DEFAULT || settings.fontSize !== FONT_SIZE_DEFAULT) && (
            <span className="font-mono text-[11px] text-stone-500 dark:text-stone-400 tabular-nums">
              %{settings.zoom} · {settings.fontSize}px
            </span>
          )}
          {hasUnsavedChanges && (
            <span
              className="h-2 w-2 rounded-full bg-[#1E3A8A] dark:bg-[#7AA2F7]"
              title="Kaydedilmemiş ayar değişiklikleri var"
            />
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="viewport-dock fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 max-w-[calc(100vw-2rem)]">
      {/* Anchored Full Settings Panel */}
      {panelOpen && (
        <section
          role="dialog"
          aria-label="Tüm görünüm ve çalışma ayarları"
          data-testid="settings-panel"
          className="w-[348px] max-w-[calc(100vw-2rem)] max-h-[76vh] overflow-y-auto rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] text-stone-800 dark:text-stone-200 shadow-2xl"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stone-200 dark:border-stone-800 bg-[#F9F7F2]/95 dark:bg-[#181613]/95 px-4 py-3 backdrop-blur-xs">
            <div>
              <h2 className="font-serif text-base font-semibold text-stone-950 dark:text-stone-50">
                Görünüm ve Tercih Ayarları
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                {hasUnsavedChanges
                  ? 'Kaydedilmemiş değişiklikler var'
                  : formattedSavedTime
                    ? `Son kayıt: ${formattedSavedTime}`
                    : 'Varsayılan ayarlar aktif'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPanelOpen(false)}
              aria-label="Ayarlar panelini kapat"
              className="rounded-md p-1.5 text-stone-500 dark:text-stone-400 hover:bg-stone-200/70 dark:hover:bg-stone-800 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="divide-y divide-stone-100 dark:divide-stone-800 px-4 py-2">
            {/* 0. Theme Mode */}
            <div className="py-3 space-y-2">
              <span className="block text-xs font-semibold uppercase tracking-wide text-stone-600 dark:text-stone-400">
                Tema
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {THEME_ORDER.map((mode) => {
                  const active = settings.theme === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => onSetTheme(mode)}
                      data-testid={`settings-theme-${mode}`}
                      className={`inline-flex items-center justify-center gap-1.5 rounded px-2 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-stone-900 dark:bg-stone-100 text-[#F9F7F2] dark:text-stone-950'
                          : 'border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-950 dark:hover:text-stone-50'
                      }`}
                    >
                      {mode === 'dark' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
                      <span>{THEME_LABELS[mode]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 0.5 View Mode (Basit / Detaylı) */}
            <div className="py-3 space-y-2">
              <span className="block text-xs font-semibold uppercase tracking-wide text-stone-600 dark:text-stone-400">
                Görünüm Modu
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {VIEW_MODE_ORDER.map((mode) => {
                  const active = settings.viewMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => onSetViewMode(mode)}
                      data-testid={`settings-viewmode-${mode}`}
                      className={`inline-flex items-center justify-center rounded px-2 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-stone-900 dark:bg-stone-100 text-[#F9F7F2] dark:text-stone-950'
                          : 'border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-950 dark:hover:text-stone-50'
                      }`}
                    >
                      {VIEW_MODE_LABELS[mode]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 1. Font Size */}
            <div className="py-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-stone-600 dark:text-stone-400">
                  Font Büyüklüğü
                </span>
                <span className="font-mono text-xs font-semibold text-[#1E3A8A] dark:text-[#7AA2F7] tabular-nums">
                  {settings.fontSize}px
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onFontDecrease}
                  disabled={settings.fontSize <= FONT_SIZE_MIN}
                  aria-label="Yazı boyutunu küçült"
                  className="rounded border border-stone-200 dark:border-stone-700 px-2.5 py-1 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-35"
                >
                  A-
                </button>
                <div className="grid flex-1 grid-cols-4 gap-1">
                  {FONT_SIZE_PRESETS.map((preset) => {
                    const active = settings.fontSize === preset.size;
                    return (
                      <button
                        key={preset.size}
                        type="button"
                        onClick={() => onSetFontSize(preset.size)}
                        data-testid={`font-preset-${preset.size}`}
                        className={`rounded px-1.5 py-1 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-stone-900 dark:bg-stone-100 text-[#F9F7F2] dark:text-stone-950'
                            : 'border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-950 dark:hover:text-stone-50'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={onFontIncrease}
                  disabled={settings.fontSize >= FONT_SIZE_MAX}
                  aria-label="Yazı boyutunu büyüt"
                  className="rounded border border-stone-200 dark:border-stone-700 px-2.5 py-1 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-35"
                >
                  A+
                </button>
              </div>
            </div>

            {/* 2. Page Zoom */}
            <div className="py-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-stone-600 dark:text-stone-400">
                  Sayfa Yakınlaştırma
                </span>
                <span className="font-mono text-xs font-semibold text-[#1E3A8A] dark:text-[#7AA2F7] tabular-nums">
                  %{settings.zoom}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onZoomOut}
                  disabled={settings.zoom <= ZOOM_MIN}
                  className="rounded border border-stone-200 dark:border-stone-700 px-2.5 py-1 text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-35"
                >
                  -%10
                </button>
                <button
                  type="button"
                  onClick={onZoomReset}
                  className="flex-1 rounded border border-stone-200 dark:border-stone-700 px-2 py-1 font-mono text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"
                >
                  %100 Sıfırla
                </button>
                <button
                  type="button"
                  onClick={onZoomIn}
                  disabled={settings.zoom >= ZOOM_MAX}
                  className="rounded border border-stone-200 dark:border-stone-700 px-2.5 py-1 text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-35"
                >
                  +%10
                </button>
              </div>
            </div>

            {/* 3. Page Width */}
            <div className="py-3 space-y-2">
              <span className="block text-xs font-semibold uppercase tracking-wide text-stone-600 dark:text-stone-400">
                Sayfa Genişliği
              </span>
              <div className="grid grid-cols-3 gap-1">
                {(['standard', 'wide', 'full'] as PageWidthMode[]).map((mode) => {
                  const active = settings.widthMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => onSetWidth(mode)}
                      className={`rounded px-2 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-stone-900 dark:bg-stone-100 text-[#F9F7F2] dark:text-stone-950'
                          : 'border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-950 dark:hover:text-stone-50'
                      }`}
                    >
                      {WIDTH_MODE_LABELS[mode]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. AI Q&A Explanation Depth */}
            <div className="py-3 space-y-2">
              <span className="block text-xs font-semibold uppercase tracking-wide text-stone-600 dark:text-stone-400">
                Yapay Zeka Anlatım Düzeyi
              </span>
              <div className="grid grid-cols-3 gap-1">
                {QA_LEVEL_ORDER.map((lvl) => {
                  const active = settings.qaLevel === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => onSetQaLevel(lvl)}
                      data-testid={`settings-qa-level-${lvl}`}
                      className={`rounded px-2 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#1E3A8A] dark:bg-[#3B68D4] text-white'
                          : 'border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-950 dark:hover:text-stone-50'
                      }`}
                    >
                      {QA_LEVEL_LABELS[lvl]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Default Startup Tab */}
            <div className="py-3 space-y-2">
              <label
                htmlFor="default-startup-tab"
                className="block text-xs font-semibold uppercase tracking-wide text-stone-600 dark:text-stone-400"
              >
                Açılış Sekmesi
              </label>
              <select
                id="default-startup-tab"
                data-testid="settings-default-tab"
                value={settings.defaultTab}
                onChange={(e) => onSetDefaultTab(e.target.value as StartupTab)}
                className="w-full rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#161412] px-2.5 py-1.5 text-xs font-medium text-stone-800 dark:text-stone-100 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
              >
                {STARTUP_TAB_ORDER.map((tab) => (
                  <option key={tab} value={tab}>
                    {STARTUP_TAB_LABELS[tab]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Save & Backup Footer */}
          <div className="border-t border-stone-200 dark:border-stone-800 bg-[#F9F7F2]/80 dark:bg-[#181613]/90 px-4 py-3 space-y-2.5">
            {statusNote && (
              <div
                role="status"
                data-testid="settings-status-note"
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium ${
                  statusNote.kind === 'ok'
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800/70'
                    : 'bg-red-50 dark:bg-red-950/60 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-800/70'
                }`}
              >
                {statusNote.text}
              </div>
            )}

            <button
              type="button"
              onClick={triggerSave}
              data-testid="panel-save-settings-btn"
              className={`w-full inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                hasUnsavedChanges
                  ? 'bg-[#1E3A8A] dark:bg-[#3B68D4] text-white hover:bg-[#172E6E] dark:hover:bg-[#4F7BE8] shadow-xs'
                  : 'bg-stone-900 dark:bg-stone-100 text-[#F9F7F2] dark:text-stone-950 hover:bg-stone-800 dark:hover:bg-stone-200'
              }`}
            >
              {justSaved && !hasUnsavedChanges ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Tüm Ayarlar Kaydedildi</span>
                </>
              ) : (
                <>
                  <Save className="h-3.5 w-3.5" />
                  <span>Tüm Ayarları Kaydet</span>
                </>
              )}
            </button>

            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex items-center gap-1">
                {hasUnsavedChanges && (
                  <button
                    type="button"
                    onClick={() => {
                      onRevertUnsaved();
                      setStatusNote({ kind: 'ok', text: 'Kaydedilen ayarlara geri dönüldü.' });
                    }}
                    className="inline-flex items-center gap-1 rounded border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-2 py-1 text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"
                  >
                    <Undo2 className="h-3 w-3" />
                    <span>Geri Al</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onResetDefaults();
                    setStatusNote({
                      kind: 'ok',
                      text: 'Varsayılan değerler yüklendi. Kalıcı olması için Kaydet’e basın.',
                    });
                  }}
                  data-testid="reset-all-settings-btn"
                  className="inline-flex items-center gap-1 rounded border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-2 py-1 text-xs font-medium text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-900 dark:hover:text-stone-50"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Varsayılanlar</span>
                </button>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    onExportBackup();
                    setStatusNote({
                      kind: 'ok',
                      text: `Ayarlar ve ${favoritesCount} favori kök yedeklendi.`,
                    });
                  }}
                  data-testid="export-settings-btn"
                  title="Tüm ayarları ve favori kökleri JSON olarak indir"
                  className="inline-flex items-center gap-1 rounded border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-2 py-1 text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"
                >
                  <Download className="h-3 w-3" />
                  <span>Yedekle</span>
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  data-testid="import-settings-btn"
                  title="JSON yedek dosyasından ayarları geri yükle"
                  className="inline-flex items-center gap-1 rounded border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-2 py-1 text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"
                >
                  <Upload className="h-3 w-3" />
                  <span>Yükle</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportFileChange}
                  className="hidden"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Floating Compact Bottom-Right Dock */}
      <aside
        aria-label="Sayfa yakınlaştırma, font boyutu ve genişletme araçları"
        data-testid="viewport-dock"
        className="max-w-full rounded-lg border border-stone-300/95 dark:border-stone-700 bg-white/95 dark:bg-[#1C1A17]/95 text-stone-800 dark:text-stone-200 shadow-lg backdrop-blur-xs"
      >
        <div className="flex items-center divide-x divide-stone-200 dark:divide-stone-800">
          {/* Zoom Controls */}
          <div className="flex items-center gap-0.5 px-1 sm:px-1.5 py-1.5" role="group" aria-label="Yakınlaştırma">
            <button
              type="button"
              onClick={onZoomOut}
              disabled={settings.zoom <= ZOOM_MIN}
              title="Uzaklaştır (Alt + -)"
              aria-label="Sayfayı uzaklaştır"
              data-testid="zoom-out-btn"
              className="rounded p-1 sm:p-1.5 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-950 dark:hover:text-stone-50 disabled:cursor-not-allowed disabled:opacity-35 transition-colors"
            >
              <ZoomOut className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>

            <button
              type="button"
              onClick={onZoomReset}
              title="Yakınlaştırmayı %100'e sıfırla (Alt + 0)"
              aria-label={`Geçerli yakınlaştırma yüzde ${settings.zoom}, sıfırlamak için tıklayın`}
              data-testid="zoom-reset-btn"
              className={`min-w-[40px] sm:min-w-[46px] rounded px-1 sm:px-1.5 py-1 font-mono text-xs font-semibold tabular-nums transition-colors ${
                settings.zoom !== ZOOM_DEFAULT
                  ? 'bg-[#1E3A8A]/10 dark:bg-[#7AA2F7]/15 text-[#1E3A8A] dark:text-[#7AA2F7]'
                  : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              %{settings.zoom}
            </button>

            <button
              type="button"
              onClick={onZoomIn}
              disabled={settings.zoom >= ZOOM_MAX}
              title="Yakınlaştır (Alt + +)"
              aria-label="Sayfayı yakınlaştır"
              data-testid="zoom-in-btn"
              className="rounded p-1 sm:p-1.5 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-950 dark:hover:text-stone-50 disabled:cursor-not-allowed disabled:opacity-35 transition-colors"
            >
              <ZoomIn className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
          </div>

          {/* Font Size Controls */}
          <div className="flex items-center gap-0.5 px-1 sm:px-1.5 py-1.5" role="group" aria-label="Font büyüklüğü">
            <button
              type="button"
              onClick={onFontDecrease}
              disabled={settings.fontSize <= FONT_SIZE_MIN}
              title="Font boyutunu küçült"
              aria-label="Font boyutunu küçült"
              data-testid="font-dec-btn"
              className="rounded px-1.5 py-1 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-950 dark:hover:text-stone-50 disabled:cursor-not-allowed disabled:opacity-35 transition-colors"
            >
              A-
            </button>

            <button
              type="button"
              onClick={onFontReset}
              title="Font boyutunu 16px varsayılana sıfırla"
              aria-label={`Geçerli font boyutu ${settings.fontSize} piksel, sıfırlamak için tıklayın`}
              data-testid="font-reset-btn"
              className={`min-w-[38px] sm:min-w-[44px] rounded px-1 py-1 font-mono text-xs font-semibold tabular-nums transition-colors ${
                settings.fontSize !== FONT_SIZE_DEFAULT
                  ? 'bg-[#854D0E]/10 dark:bg-[#F59E0B]/15 text-[#854D0E] dark:text-[#F59E0B]'
                  : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              {settings.fontSize}px
            </button>

            <button
              type="button"
              onClick={onFontIncrease}
              disabled={settings.fontSize >= FONT_SIZE_MAX}
              title="Font boyutunu büyüt"
              aria-label="Font boyutunu büyüt"
              data-testid="font-inc-btn"
              className="rounded px-1.5 py-1 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-950 dark:hover:text-stone-50 disabled:cursor-not-allowed disabled:opacity-35 transition-colors"
            >
              A+
            </button>
          </div>

          {/* Desktop Page Width Expansion Controls */}
          <div className="hidden md:flex items-center gap-1 px-2 py-1.5" role="group" aria-label="Sayfa genişliği">
            <div className="flex items-center gap-0.5">
              {(['standard', 'wide', 'full'] as PageWidthMode[]).map((mode) => {
                const active = settings.widthMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onSetWidth(mode)}
                    aria-pressed={active}
                    data-testid={`width-mode-${mode}`}
                    className={`rounded px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-stone-900 dark:bg-stone-100 text-[#F9F7F2] dark:text-stone-950'
                        : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-950 dark:hover:text-stone-50'
                    }`}
                  >
                    {WIDTH_MODE_LABELS[mode]}
                  </button>
                );
              })}
            </div>

            {canFullscreen && (
              <button
                type="button"
                onClick={() => void toggleFullscreen()}
                title={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran'}
                aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran moduna geç'}
                data-testid="fullscreen-btn"
                className={`rounded p-1.5 transition-colors ${
                  isFullscreen
                    ? 'bg-[#1E3A8A]/10 dark:bg-[#7AA2F7]/15 text-[#1E3A8A] dark:text-[#7AA2F7]'
                    : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-950 dark:hover:text-stone-50'
                }`}
              >
                {isFullscreen ? <Shrink className="h-4 w-4" /> : <Expand className="h-4 w-4" />}
              </button>
            )}
          </div>

          {/* Save & Settings Drawer Controls */}
          <div className="flex items-center gap-1 px-1.5 py-1.5" role="group" aria-label="Ayarları kaydet ve yönet">
            <button
              type="button"
              onClick={triggerSave}
              title={hasUnsavedChanges ? 'Değişiklikleri kalıcı olarak kaydet' : 'Tüm ayarlar kaydedildi'}
              aria-label="Tüm ayarları kaydet"
              data-testid="save-settings-btn"
              className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                hasUnsavedChanges
                  ? 'bg-[#1E3A8A] dark:bg-[#3B68D4] text-white hover:bg-[#172E6E] dark:hover:bg-[#4F7BE8]'
                  : justSaved
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800/70'
                    : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-950 dark:hover:text-stone-50'
              }`}
            >
              {justSaved && !hasUnsavedChanges ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {justSaved && !hasUnsavedChanges ? 'Kaydedildi' : 'Kaydet'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPanelOpen((v) => !v)}
              aria-expanded={panelOpen}
              title="Tüm ayarlar ve yedekleme"
              aria-label="Tüm ayarlar panelini aç"
              data-testid="open-settings-btn"
              className={`rounded p-1.5 transition-colors ${
                panelOpen
                  ? 'bg-stone-900 dark:bg-stone-100 text-[#F9F7F2] dark:text-stone-950'
                  : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-950 dark:hover:text-stone-50'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setPanelOpen(false);
                setCollapsed(true);
              }}
              title="Araç çubuğunu gizle"
              aria-label="Görünüm araç çubuğunu gizle"
              data-testid="viewport-dock-collapse"
              className="rounded p-1 text-stone-400 dark:text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-700 dark:hover:text-stone-200 transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};
