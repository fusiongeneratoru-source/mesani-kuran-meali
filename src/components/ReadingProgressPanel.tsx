import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronUp,
  Download,
  FileJson,
  NotebookPen,
  Play,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  formatShortTurkishDate,
  type LastReadPosition,
  type OverallReadingStats,
  type ReadingPieStats,
} from '../lib/studyNotes';
import { filterMealSurahs } from '../lib/mealHelpers';
import type { MealSurahSummary } from '../types/corpus';

interface ReadingPieChartProps {
  title: string;
  subtitle?: string;
  stats: ReadingPieStats;
  accentColor?: 'lapis' | 'bronze';
  size?: number;
  testId?: string;
}

export const ReadingPieChart: React.FC<ReadingPieChartProps> = ({
  title,
  subtitle,
  stats,
  accentColor = 'lapis',
  size = 92,
  testId,
}) => {
  const strokeWidth = 11;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const fraction =
    stats.totalCount > 0 ? Math.min(1, Math.max(0, stats.readCount / stats.totalCount)) : 0;
  const dashOffset = circumference * (1 - fraction);

  const strokeClass =
    accentColor === 'bronze'
      ? 'stroke-[#854D0E] dark:stroke-[#F59E0B]'
      : 'stroke-[#1E3A8A] dark:stroke-[#7AA2F7]';
  const swatchClass =
    accentColor === 'bronze'
      ? 'bg-[#854D0E] dark:bg-[#F59E0B]'
      : 'bg-[#1E3A8A] dark:bg-[#7AA2F7]';

  const pctFormatted = `%${stats.readPct.toFixed(1).replace('.', ',')}`;

  return (
    <div data-testid={testId} className="flex items-center gap-4 min-w-0">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label={`${title}: ${stats.readCount} okundu, ${stats.remainingCount} kaldı (${pctFormatted})`}
          className="-rotate-90"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            className="stroke-stone-200 dark:stroke-stone-800"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap={fraction > 0 && fraction < 1 ? 'round' : 'butt'}
            className={`${strokeClass} transition-[stroke-dashoffset] duration-300`}
          />
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-mono text-xs font-semibold text-stone-950 dark:text-stone-50 tabular-nums">
            {pctFormatted}
          </span>
        </div>
      </div>

      <div className="min-w-0 flex-1 space-y-1.5">
        <div>
          <h3 className="text-xs font-semibold text-stone-900 dark:text-stone-100 truncate">
            {title}
          </h3>
          {subtitle && (
            <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate">{subtitle}</p>
          )}
        </div>
        <div className="space-y-1 text-xs">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-stone-600 dark:text-stone-300">
              <span aria-hidden="true" className={`h-2 w-2 rounded-xs ${swatchClass}`} />
              Okunan
            </span>
            <span className="font-mono font-semibold text-stone-950 dark:text-stone-50 tabular-nums">
              {stats.readCount.toLocaleString('tr-TR')}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-stone-500 dark:text-stone-400">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-xs bg-stone-300 dark:bg-stone-700"
              />
              Kalan
            </span>
            <span className="font-mono font-medium text-stone-700 dark:text-stone-300 tabular-nums">
              {stats.remainingCount.toLocaleString('tr-TR')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ReadingProgressStripProps {
  overallStats: OverallReadingStats;
  activeSurahName: string;
  activeSurahNumber: number;
  activeSurahStats: ReadingPieStats;
  lastRead: LastReadPosition | null;
  nextUnread: { surah: number; ayah: number; ref: string; surahName: string } | null;
  notesCount: number;
  onResumeLastRead: () => void;
  onJumpNextUnread: () => void;
  onToggleSurahAllRead: (markAsRead: boolean) => void;
  onOpenNotes: () => void;
}

export const ReadingProgressStrip: React.FC<ReadingProgressStripProps> = ({
  overallStats,
  activeSurahName,
  activeSurahNumber,
  activeSurahStats,
  lastRead,
  nextUnread,
  notesCount,
  onResumeLastRead,
  onJumpNextUnread,
  onToggleSurahAllRead,
  onOpenNotes,
}) => {
  const isCurrentSurahFullyRead =
    activeSurahStats.totalCount > 0 && activeSurahStats.readCount === activeSurahStats.totalCount;

  return (
    <section
      aria-label="Okuma takibi ve kaldığın yerden devam et"
      data-testid="meal-reading-progress-panel"
      className="mt-6 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-5"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        {/* Overall Quran Pie Chart */}
        <div className="lg:col-span-4 lg:border-r lg:border-stone-200/80 lg:dark:border-stone-800/80 lg:pr-5">
          <ReadingPieChart
            testId="overall-reading-pie"
            title="Genel Kur'an Okuma"
            subtitle={`${overallStats.completedSurahs} / ${overallStats.totalSurahs} sure tamamlandı`}
            stats={overallStats}
            accentColor="lapis"
          />
        </div>

        {/* Active Surah Pie Chart */}
        <div className="lg:col-span-4 lg:border-r lg:border-stone-200/80 lg:dark:border-stone-800/80 lg:pr-5 space-y-2.5">
          <ReadingPieChart
            testId="active-surah-reading-pie"
            title={`${activeSurahNumber}. ${activeSurahName} Suresi`}
            subtitle={`Toplam ${activeSurahStats.totalCount} ayet`}
            stats={activeSurahStats}
            accentColor="bronze"
          />
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <button
              type="button"
              data-testid="toggle-surah-read-all-btn"
              onClick={() => onToggleSurahAllRead(!isCurrentSurahFullyRead)}
              className="inline-flex items-center gap-1.5 rounded border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] px-2.5 py-1 text-[11px] font-medium text-stone-800 dark:text-stone-200 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors whitespace-nowrap"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              {isCurrentSurahFullyRead
                ? 'Surenin tiklerini kaldır'
                : 'Bu sureyi okundu işaretle'}
            </button>
          </div>
        </div>

        {/* Resume Where You Left Off + Quick Notes Link */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-900 dark:text-stone-100">
                <Bookmark className="h-3.5 w-3.5 text-[#1E3A8A] dark:text-[#7AA2F7]" />
                Kaldığın Yerden Devam Et
              </p>
              {lastRead ? (
                <p
                  data-testid="last-read-summary"
                  className="mt-1 text-xs text-stone-600 dark:text-stone-300"
                >
                  <span className="font-mono font-semibold text-[#1E3A8A] dark:text-[#7AA2F7] tabular-nums">
                    {lastRead.ref}
                  </span>{' '}
                  · {lastRead.surah}. {lastRead.surahName} Suresi
                  {lastRead.updatedAt && (
                    <span className="block text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">
                      Son kayıt: {formatShortTurkishDate(lastRead.updatedAt)}
                    </span>
                  )}
                </p>
              ) : (
                <p
                  data-testid="last-read-summary"
                  className="mt-1 text-xs text-stone-500 dark:text-stone-400"
                >
                  Herhangi bir ayeti okundu işaretlediğinizde veya ayraç koyduğunuzda konumunuz
                  burada saklanır.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {lastRead ? (
              <button
                type="button"
                data-testid="resume-last-read-btn"
                onClick={onResumeLastRead}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1E3A8A] dark:bg-[#3B68D4] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#172D6B] dark:hover:bg-[#2F59BD] transition-colors whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5" />
                Devam Et ({lastRead.ref})
              </button>
            ) : nextUnread ? (
              <button
                type="button"
                data-testid="resume-last-read-btn"
                onClick={onJumpNextUnread}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1E3A8A] dark:bg-[#3B68D4] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#172D6B] dark:hover:bg-[#2F59BD] transition-colors whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5" />
                Okumaya Başla ({nextUnread.ref})
              </button>
            ) : null}

            {lastRead && nextUnread && nextUnread.ref !== lastRead.ref && (
              <button
                type="button"
                data-testid="jump-next-unread-btn"
                onClick={onJumpNextUnread}
                className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3 py-2 text-xs font-medium text-stone-800 dark:text-stone-200 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors whitespace-nowrap"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Sıradaki ({nextUnread.ref})
              </button>
            )}

            <button
              type="button"
              data-testid="open-notes-from-meal-btn"
              onClick={onOpenNotes}
              className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] px-3 py-2 text-xs font-medium text-stone-800 dark:text-stone-200 hover:border-[#854D0E] dark:hover:border-[#F59E0B] hover:text-[#854D0E] dark:hover:text-[#F59E0B] transition-colors whitespace-nowrap"
            >
              <NotebookPen className="h-3.5 w-3.5" />
              Notlar ({notesCount})
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

interface MealJsonExportDrawerProps {
  open: boolean;
  onClose: () => void;
  surahs: MealSurahSummary[];
  activeSurahNumber: number;
  activeSurahName: string;
}

export const MealJsonExportDrawer: React.FC<MealJsonExportDrawerProps> = ({
  open,
  onClose,
  surahs,
  activeSurahNumber,
  activeSurahName,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSet, setSelectedSet] = useState<Set<number>>(
    () => new Set([activeSurahNumber])
  );

  const filteredSurahs = useMemo(
    () => filterMealSurahs(surahs, searchQuery),
    [surahs, searchQuery]
  );

  if (!open) return null;

  const selectedSorted = Array.from(selectedSet).sort((a, b) => a - b);
  const selectedQuery = selectedSorted.join(',');

  const toggleSurahSelection = (surahNum: number) => {
    setSelectedSet((prev) => {
      const next = new Set(prev);
      if (next.has(surahNum)) {
        next.delete(surahNum);
      } else {
        next.add(surahNum);
      }
      return next;
    });
  };

  const selectAllVisible = () => {
    setSelectedSet((prev) => {
      const next = new Set(prev);
      for (const s of filteredSurahs) {
        next.add(s.surah);
      }
      return next;
    });
  };

  const clearSelection = () => {
    setSelectedSet(new Set());
  };

  return (
    <div
      data-testid="meal-export-drawer"
      className="border-t border-stone-200 dark:border-stone-800 pt-4 space-y-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-950 dark:text-stone-50">
            <FileJson className="h-4 w-4 text-[#1E3A8A] dark:text-[#7AA2F7]" />
            Meal JSON Dışa Aktarma Merkezi
          </h3>
          <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
            Tüm 114 sureyi tek dosyada toplu indirebilir, seçtiğiniz sureleri birleştirebilir veya
            istediğiniz sureyi tek tek JSON olarak kaydedebilirsiniz.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dışa aktarma panelini kapat"
          className="rounded p-1 text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-700 dark:hover:text-stone-200"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Primary Quick Export Actions */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <a
          href="/api/meal/export/all"
          download
          data-testid="meal-export-all-btn"
          className="flex items-center justify-between gap-3 rounded-md border border-[#1E3A8A]/30 dark:border-[#7AA2F7]/40 bg-[#1E3A8A] dark:bg-[#2A4B8D] px-4 py-3 text-white hover:bg-[#172D6B] dark:hover:bg-[#3B68D4] transition-colors"
        >
          <div className="min-w-0">
            <p className="text-xs font-semibold">Tüm Kur&apos;an Meali (Toplu)</p>
            <p className="text-[11px] text-blue-100 tabular-nums">
              {surahs.length} Sure · 6.236 Ayet · Tek JSON
            </p>
          </div>
          <Download className="h-4 w-4 shrink-0" />
        </a>

        <a
          href={`/api/meal/${activeSurahNumber}/json`}
          download
          data-testid="meal-export-current-btn"
          className="flex items-center justify-between gap-3 rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] px-4 py-3 text-stone-900 dark:text-stone-100 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] transition-colors"
        >
          <div className="min-w-0">
            <p className="text-xs font-semibold truncate">
              Aktif Sure ({activeSurahNumber}. {activeSurahName})
            </p>
            <p className="text-[11px] text-stone-500 dark:text-stone-400">
              Tekil sure JSON dosyası
            </p>
          </div>
          <Download className="h-4 w-4 shrink-0 text-[#1E3A8A] dark:text-[#7AA2F7]" />
        </a>

        {selectedSorted.length > 0 ? (
          <a
            href={`/api/meal/export/selected?surahs=${encodeURIComponent(selectedQuery)}`}
            download
            data-testid="meal-export-selected-btn"
            className="flex items-center justify-between gap-3 rounded-md border border-[#854D0E]/40 dark:border-[#F59E0B]/40 bg-[#854D0E]/10 dark:bg-[#F59E0B]/15 px-4 py-3 text-[#854D0E] dark:text-[#F59E0B] hover:bg-[#854D0E]/15 dark:hover:bg-[#F59E0B]/25 transition-colors"
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold">
                Seçili Sureleri İndir ({selectedSorted.length})
              </p>
              <p className="text-[11px] opacity-85 truncate">
                Sure no: {selectedSorted.slice(0, 8).join(', ')}
                {selectedSorted.length > 8 ? '…' : ''}
              </p>
            </div>
            <Download className="h-4 w-4 shrink-0" />
          </a>
        ) : (
          <div className="flex items-center justify-between gap-3 rounded-md border border-dashed border-stone-300 dark:border-stone-700 bg-stone-50/70 dark:bg-[#181613]/50 px-4 py-3 text-stone-500 dark:text-stone-400">
            <div className="min-w-0">
              <p className="text-xs font-medium">Seçili Sure Yok</p>
              <p className="text-[11px]">Aşağıdan istediğiniz sureleri işaretleyin</p>
            </div>
          </div>
        )}
      </div>

      {/* Selective Multi-Surah & Individual Surah Download List */}
      <div className="space-y-3 border-t border-stone-200/70 dark:border-stone-800/70 pt-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-sm">
            <label htmlFor="export-surah-search" className="sr-only">
              Dışa aktarılacak sureyi ara
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400"
            />
            <input
              id="export-surah-search"
              data-testid="export-surah-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Sure seç veya tek indir (örn. Yâsîn, 36, İhlâs)..."
              className="w-full rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] py-1.5 pl-8 pr-3 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={selectAllVisible}
              className="rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-2.5 py-1 text-stone-700 dark:text-stone-300 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7]"
            >
              Görünenleri Seç ({filteredSurahs.length})
            </button>
            <button
              type="button"
              onClick={clearSelection}
              disabled={selectedSet.size === 0}
              className="rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-2.5 py-1 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 disabled:opacity-40"
            >
              Seçimi Temizle
            </button>
          </div>
        </div>

        <div className="max-h-60 overflow-y-auto grid grid-cols-1 gap-1.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pr-1">
          {filteredSurahs.map((s) => {
            const checked = selectedSet.has(s.surah);
            return (
              <div
                key={s.surah}
                className={`flex items-center justify-between gap-2 rounded-md border px-2.5 py-1.5 text-xs transition-colors ${
                  checked
                    ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A]/5 dark:bg-[#7AA2F7]/10'
                    : 'border-stone-200 dark:border-stone-800 bg-[#F9F7F2]/60 dark:bg-[#181613]/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleSurahSelection(s.surah)}
                  data-testid={`export-select-surah-${s.surah}`}
                  aria-pressed={checked}
                  className="flex items-center gap-2 min-w-0 flex-1 text-left"
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      checked
                        ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A] dark:bg-[#3B68D4] text-white'
                        : 'border-stone-300 dark:border-stone-600 bg-white dark:bg-[#1C1A17]'
                    }`}
                  >
                    {checked && <Check className="h-3 w-3" />}
                  </span>
                  <span className="truncate font-medium text-stone-900 dark:text-stone-100">
                    <span className="font-mono tabular-nums text-stone-500 dark:text-stone-400 mr-1">
                      {s.surah}.
                    </span>
                    {s.name}
                  </span>
                </button>

                <a
                  href={`/api/meal/${s.surah}/json`}
                  download
                  title={`${s.surah}. ${s.name} Suresini tek başına JSON indir`}
                  aria-label={`${s.surah}. ${s.name} Suresini JSON indir`}
                  data-testid={`export-single-surah-${s.surah}`}
                  className="shrink-0 rounded p-1 text-stone-500 dark:text-stone-400 hover:bg-stone-200/70 dark:hover:bg-stone-800 hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface MealExportToggleButtonProps {
  open: boolean;
  onToggle: () => void;
}

export const MealExportToggleButton: React.FC<MealExportToggleButtonProps> = ({
  open,
  onToggle,
}) => (
  <button
    type="button"
    onClick={onToggle}
    aria-expanded={open}
    data-testid="meal-export-toggle-btn"
    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
      open
        ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A] dark:bg-[#3B68D4] text-white'
        : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] text-stone-800 dark:text-stone-200 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7]'
    }`}
  >
    <FileJson className="h-3.5 w-3.5" />
    <span>JSON Dışa Aktar</span>
    {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
  </button>
);
