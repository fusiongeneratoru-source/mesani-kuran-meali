import React from 'react';
import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../lib/viewPrefs';

export type ActiveTab =
  | 'catalog'
  | 'meal'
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
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  onNavigate,
  theme,
  onToggleTheme,
}) => {
  const navItems: Array<{ id: ActiveTab; label: string }> = [
    { id: 'catalog', label: 'Kök Sözlüğü' },
    { id: 'meal', label: 'Faz 2 Meal' },
    { id: 'notes', label: 'Notlar' },
    { id: 'ayahs', label: 'Ayet Masası' },
    { id: 'mesani', label: 'Mesânî & Kıyas' },
    { id: 'particles', label: 'Köksüz Katman' },
    { id: 'stages', label: 'Çalışma & Etap' },
  ];

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/90 dark:border-stone-800/90 bg-[#F9F7F2]/95 dark:bg-[#131210]/95 backdrop-blur-sm transition-colors">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 sm:gap-6 px-4 py-3 md:py-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('catalog')}
          className="font-serif text-xl font-semibold tracking-tight text-stone-900 dark:text-stone-50 whitespace-nowrap shrink-0 hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7]"
        >
          Tabula Rasa
        </button>

        {/* Zone 2: 6 single-line nav links */}
        <nav aria-label="Ana gezinme" className="hidden md:flex items-center gap-5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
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
        </nav>

        {/* Zone 3: Theme toggle + primary action */}
        <div className="flex items-center gap-2 shrink-0">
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

          <button
            type="button"
            onClick={() => onNavigate('qa')}
            aria-current={activeTab === 'qa' ? 'page' : undefined}
            className={`px-4 py-2 text-xs font-semibold tracking-wide rounded-md whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7] ${
              activeTab === 'qa'
                ? 'bg-[#1E3A8A] dark:bg-[#3B68D4] text-white'
                : 'bg-stone-900 dark:bg-stone-100 text-[#F9F7F2] dark:text-stone-950 hover:bg-[#1E3A8A] dark:hover:bg-[#7AA2F7] dark:hover:text-stone-950'
            }`}
          >
            Soru Sor
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Mobil gezinme"
        className="flex md:hidden items-center gap-5 overflow-x-auto border-t border-stone-200/80 dark:border-stone-800/80 px-4 py-2.5"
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
    </header>
  );
};
