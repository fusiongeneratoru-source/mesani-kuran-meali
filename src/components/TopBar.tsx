import React from 'react';
import { Moon, Sun } from 'lucide-react';
import type { AppViewMode, ThemeMode } from '../lib/viewPrefs';

export type ActiveTab =
  | 'catalog'
  | 'meal'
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
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  onNavigate,
  theme,
  onToggleTheme,
  viewMode,
  onSetViewMode,
}) => {
  const navItems: Array<{ id: ActiveTab; label: string }> = [
    { id: 'catalog', label: 'Kök Sözlüğü' },
    { id: 'meal', label: 'Türkçe Meal' },
    { id: 'cards', label: 'Kök Kartları' },
    { id: 'notes', label: 'Notlar' },
    { id: 'ayahs', label: 'Ayet Masası' },
    { id: 'mesani', label: 'Mesânî & Kıyas' },
    { id: 'particles', label: 'Köksüz Katman' },
    { id: 'stages', label: 'Çalışma & Etap' },
  ];

  const isDark = theme === 'dark';
  const isSimple = viewMode === 'simple';

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/90 dark:border-stone-800/90 bg-[#F9F7F2]/95 dark:bg-[#131210]/95 backdrop-blur-sm transition-colors">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 sm:gap-5 px-4 py-3 md:py-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate(isSimple ? 'meal' : 'catalog')}
          className="inline-flex items-baseline gap-2 font-serif text-xl font-semibold tracking-tight text-stone-900 dark:text-stone-50 whitespace-nowrap shrink-0 hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7]"
        >
          <span>Tabula Rasa</span>
          {isSimple && (
            <span className="font-sans text-xs font-medium tracking-wide text-stone-500 dark:text-stone-400">
              · Türkçe Meal
            </span>
          )}
        </button>

        {/* Zone 2: Detailed-mode single-line nav links */}
        {!isSimple && (
          <nav aria-label="Ana gezinme" className="hidden xl:flex items-center gap-3.5">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7] ${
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
              title="Basit Mod: Yalnızca Türkçe Meal (okuma, not ve sesli dinleme)"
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
              title="Detaylı Mod: Kök Sözlüğü, Ayet Masası, Mesânî ve tüm araştırma araçları"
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
              onClick={() => onNavigate('qa')}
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
        <nav
          aria-label="Mobil gezinme"
          className="flex xl:hidden items-center gap-5 overflow-x-auto border-t border-stone-200/80 dark:border-stone-800/80 px-4 py-2.5"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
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
        </nav>
      )}
    </header>
  );
};
