import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronDown, Moon, Sun } from 'lucide-react';
import type { AppViewMode, ThemeMode } from '../lib/viewPrefs';
import {
  getActiveToolItem,
  PRIMARY_NAV_ITEMS,
  TOOLS_NAV_ITEMS,
} from '../lib/navStructure';

export type ActiveTab =
  | 'catalog'
  | 'meal'
  | 'tefsir'
  | 'cards'
  | 'notes'
  | 'mesani'
  | 'particles'
  | 'ayahs'
  | 'stages'
  | 'qa';

interface TopBarProps {
  activeTab: ActiveTab;
  onNavigate: (tab: ActiveTab) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  viewMode: AppViewMode;
  onSetViewMode: (mode: AppViewMode) => void;
  backBar?: {
    label: string;
    onBack: () => void;
  } | null;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  onNavigate,
  theme,
  onToggleTheme,
  viewMode,
  onSetViewMode,
  backBar,
}) => {
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const toolsContainerRef = useRef<HTMLDivElement | null>(null);

  const isDark = theme === 'dark';
  const isSimple = viewMode === 'simple';
  const activeTool = getActiveToolItem(activeTab);

  useEffect(() => {
    if (!toolsOpen && !mobileToolsOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setToolsOpen(false);
        setMobileToolsOpen(false);
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      if (
        toolsOpen &&
        toolsContainerRef.current &&
        !toolsContainerRef.current.contains(e.target as Node)
      ) {
        setToolsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handlePointerDown);
    };
  }, [toolsOpen, mobileToolsOpen]);

  useEffect(() => {
    setToolsOpen(false);
    setMobileToolsOpen(false);
  }, [activeTab, viewMode]);

  const handleSelectNav = (tab: ActiveTab) => {
    setToolsOpen(false);
    setMobileToolsOpen(false);
    onNavigate(tab);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/90 dark:border-stone-800/90 bg-[#F9F7F2]/95 dark:bg-[#131210]/95 backdrop-blur-sm transition-colors">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 sm:gap-5 px-4 py-3 md:py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelectNav(isSimple ? 'meal' : 'catalog')}
          className="inline-flex items-baseline gap-2 font-serif text-xl font-semibold tracking-tight text-stone-900 dark:text-stone-50 whitespace-nowrap shrink-0 hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7]"
        >
          <span>Tabula Rasa</span>
        </button>

        {/* Zone 2: Clean 5-item primary nav + structured "Araçlar" dropdown (or 2-item Simple nav) */}
        {isSimple ? (
          <nav aria-label="Basit mod gezinme" className="flex items-center gap-5">
            {([
              { id: 'meal', label: 'Türkçe Çeviri' },
              { id: 'tefsir', label: 'Kur’an Açıklaması' },
            ] as const).map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#1E3A8A] dark:text-[#7AA2F7] after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-[#1E3A8A] dark:after:bg-[#7AA2F7]'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        ) : (
          <nav aria-label="Ana gezinme" className="hidden lg:flex items-center gap-5">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7] ${
                    isActive
                      ? 'text-[#1E3A8A] dark:text-[#7AA2F7] after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-[#1E3A8A] dark:after:bg-[#7AA2F7]'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            {/* Research Tools Dropdown */}
            <div ref={toolsContainerRef} className="relative">
              <button
                type="button"
                data-testid="nav-tools-trigger"
                aria-expanded={toolsOpen}
                aria-haspopup="menu"
                onClick={() => setToolsOpen((v) => !v)}
                className={`relative inline-flex items-center gap-1 py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7] ${
                  activeTool
                    ? 'text-[#1E3A8A] dark:text-[#7AA2F7] after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-[#1E3A8A] dark:after:bg-[#7AA2F7]'
                    : toolsOpen
                      ? 'text-stone-950 dark:text-stone-50'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
                }`}
              >
                <span>{activeTool ? activeTool.label : 'Araçlar'}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${toolsOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {toolsOpen && (
                <div
                  role="menu"
                  aria-label="Araştırma araçları"
                  data-testid="nav-tools-menu"
                  className="absolute right-0 mt-3 w-80 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-2 shadow-xl"
                >
                  <p className="px-3 pt-1.5 pb-2 text-[11px] font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500">
                    Araştırma Araçları
                  </p>
                  <div className="space-y-0.5">
                    {TOOLS_NAV_ITEMS.map((tool) => {
                      const isActive = activeTab === tool.id;
                      return (
                        <button
                          key={tool.id}
                          type="button"
                          role="menuitem"
                          data-testid={`nav-tool-${tool.id}`}
                          onClick={() => handleSelectNav(tool.id)}
                          className={`w-full rounded-lg px-3 py-2.5 text-left transition-colors ${
                            isActive
                              ? 'bg-[#1E3A8A]/10 dark:bg-[#7AA2F7]/15 text-[#1E3A8A] dark:text-[#7AA2F7]'
                              : 'text-stone-900 dark:text-stone-100 hover:bg-[#F4F1EA] dark:hover:bg-[#24211D]'
                          }`}
                        >
                          <div className="text-sm font-medium leading-snug">{tool.label}</div>
                          <p className="mt-0.5 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                            {tool.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </nav>
        )}

        {/* Zone 3: Basit/Detaylı Mode Switch + Theme Toggle + Detailed QA Action */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Görünüm modu"
            data-testid="view-mode-switch"
            className="inline-flex items-center rounded-md border border-stone-300/90 dark:border-stone-700 bg-[#F2EFE8] dark:bg-[#24211D] p-0.5"
          >
            <button
              type="button"
              data-testid="view-mode-simple"
              aria-pressed={isSimple}
              onClick={() => onSetViewMode('simple')}
              title="Basit Mod: Yalnızca Türkçe Çeviri ve Kur’an Açıklaması"
              className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7] ${
                isSimple
                  ? 'bg-white dark:bg-[#1C1A17] text-[#1E3A8A] dark:text-[#7AA2F7] font-semibold shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
              }`}
            >
              Basit
            </button>
            <button
              type="button"
              data-testid="view-mode-detailed"
              aria-pressed={!isSimple}
              onClick={() => onSetViewMode('detailed')}
              title="Detaylı Mod: Kök Sözlüğü, Ayet Masası ve tüm inceleme araçları"
              className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7] ${
                !isSimple
                  ? 'bg-white dark:bg-[#1C1A17] text-[#1E3A8A] dark:text-[#7AA2F7] font-semibold shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
              }`}
            >
              Detaylı
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            data-testid="theme-toggle-btn"
            aria-label={isDark ? 'Aydınlık temaya geç' : 'Karanlık temaya geç'}
            title={isDark ? 'Aydınlık tema' : 'Karanlık tema'}
            className="inline-flex items-center justify-center rounded-md border border-stone-300/90 dark:border-stone-700 bg-white/80 dark:bg-[#1C1A17] p-2 text-stone-700 dark:text-stone-200 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {!isSimple && (
            <button
              type="button"
              onClick={() => handleSelectNav('qa')}
              aria-current={activeTab === 'qa' ? 'page' : undefined}
              className={`px-3.5 py-2 text-xs font-semibold tracking-wide rounded-md whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7] ${
                activeTab === 'qa'
                  ? 'bg-[#1E3A8A] dark:bg-[#3B68D4] text-white'
                  : 'bg-stone-900 dark:bg-stone-100 text-[#F9F7F2] dark:text-stone-950 hover:bg-[#1E3A8A] dark:hover:bg-[#7AA2F7] dark:hover:text-stone-950'
              }`}
            >
              Soru Sor
            </button>
          )}
        </div>
      </div>

      {/* Compact mobile/tablet navigation row (Detailed mode only) */}
      {!isSimple && (
        <div className="lg:hidden border-t border-stone-200/80 dark:border-stone-800/80">
          <nav
            aria-label="Mobil gezinme"
            className="flex items-center gap-4 overflow-x-auto px-4 py-2.5"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-xs font-medium whitespace-nowrap shrink-0 py-1 ${
                    isActive
                      ? 'text-[#1E3A8A] dark:text-[#7AA2F7] underline underline-offset-4'
                      : 'text-stone-600 dark:text-stone-400'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              data-testid="mobile-nav-tools-trigger"
              aria-expanded={mobileToolsOpen}
              onClick={() => setMobileToolsOpen((v) => !v)}
              className={`inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap shrink-0 py-1 ${
                activeTool || mobileToolsOpen
                  ? 'text-[#1E3A8A] dark:text-[#7AA2F7] underline underline-offset-4'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              <span>{activeTool ? activeTool.label : 'Araçlar'}</span>
              <ChevronDown
                className={`h-3 w-3 transition-transform ${mobileToolsOpen ? 'rotate-180' : ''}`}
              />
            </button>
          </nav>

          {mobileToolsOpen && (
            <div
              data-testid="mobile-nav-tools-panel"
              className="border-t border-stone-200/80 dark:border-stone-800/80 bg-white dark:bg-[#1C1A17] px-4 py-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2"
            >
              {TOOLS_NAV_ITEMS.map((tool) => {
                const isActive = activeTab === tool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => handleSelectNav(tool.id)}
                    className={`rounded-lg px-3 py-2 text-left transition-colors ${
                      isActive
                        ? 'bg-[#1E3A8A]/10 dark:bg-[#7AA2F7]/15 text-[#1E3A8A] dark:text-[#7AA2F7]'
                        : 'text-stone-900 dark:text-stone-100 hover:bg-[#F4F1EA] dark:hover:bg-[#24211D]'
                    }`}
                  >
                    <div className="text-xs font-semibold">{tool.label}</div>
                    <p className="mt-0.5 text-[11px] leading-snug text-stone-500 dark:text-stone-400">
                      {tool.description}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Sticky contextual return bar so Back remains accessible even when scrolled deep into a target surah */}
      {backBar && (
        <div className="border-t border-stone-200/80 dark:border-stone-800/80 bg-[#F4F1EA]/90 dark:bg-[#181613]/95">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={backBar.onBack}
              data-testid="contextual-back-btn"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 dark:text-stone-200 hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
              <span>{backBar.label}</span>
            </button>
          </div>
        </div>
      )}

      {/* Sticky contextual return bar so Back remains accessible even when scrolled deep into a target surah */}
      {backBar && (
        <div className="border-t border-stone-200/80 dark:border-stone-800/80 bg-[#F4F1EA]/90 dark:bg-[#181613]/95">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={backBar.onBack}
              data-testid="contextual-back-btn"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 dark:text-stone-200 hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
              <span>{backBar.label}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
