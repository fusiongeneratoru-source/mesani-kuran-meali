import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Compass,
  Grid,
  Layers,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  formatSurahOptionLabel,
  sortMealSurahs,
} from '../lib/revelationOrder';
import { getSpecialAyahCommentary } from '../lib/tefsirSpecialNotes';
import { extractProperNamesFromText } from '../lib/properNamesDictionary';
import { ProperNameInfoPanel, ProperNameText } from './ProperNameText';
import type { NavOriginHint } from '../lib/navHistory';
import type {
  TefsirAyahEntry,
  TefsirMode,
  TefsirOverviewResponse,
  TefsirSearchHit,
  TefsirSurahDetail,
} from '../types/corpus';

export const TEFSIR_MODE_STORAGE_KEY = 'tabula-rasa-tefsir-mode-v1';

// Module-level caches for instant navigation & Back restoration
let cachedTefsirOverview: TefsirOverviewResponse | null = null;
const cachedTefsirSurahMap = new Map<string, TefsirSurahDetail>();

const READER_PRINCIPLES: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: '1. Duru ve Anlaşılır Türkçe',
    body: 'Açıklamalar, ağır akademik terimler yerine herkesin rahatça okuyup anlayabileceği sade bir Türkçe ile yazılır.',
  },
  {
    title: '2. Kelime Kökünde Tutarlılık',
    body: 'Kur’an’da aynı Arapça kökten gelen kelimeler, temel anlamları korunarak her yerde birbiriyle tutarlı biçimde ele alınır.',
  },
  {
    title: '3. Kur’an’ı Kur’an ile Açıklamak',
    body: 'Bir ayet incelenirken benzer kavramların ve karşıt anlamların geçtiği diğer ayetlerle birlikte değerlendirilir.',
  },
  {
    title: '4. İki Farklı Okuma Sırası',
    body: 'Her sureyi hem alıştığınız kitap sırasına göre (Fâtiha’dan Nâs’a) hem de iniş sırasına göre (Alak’tan Nasr’a) okuyabilirsiniz.',
  },
  {
    title: '5. Kesik Harflerde Dengeli Yaklaşım',
    body: 'Sure başlarındaki kesik harflerde (Elif-Lâm-Mîm, Yâ-Sîn gibi) hem klasik ihtiyatlı görüş hem de yapısal harf sayımı yaklaşımı birbirini dışlamadan, saygılı bir dille birlikte sunulur.',
  },
];

const AYAHS_PER_PAGE = 20;

interface TefsirViewProps {
  selectedSurah?: number;
  onSelectedSurahChange?: (surah: number) => void;
  mode?: TefsirMode;
  onModeChange?: (mode: TefsirMode) => void;
  jumpTargetRef?: string | null;
  onClearJumpTarget?: () => void;
  restoredAnchorTestId?: string | null;
  onSelectRoot: (slug: string, origin?: NavOriginHint) => void;
  onOpenAyahWorkbench: (ref: string, origin?: NavOriginHint) => void;
  onJumpToMealAyah: (surah: number, ayah?: number | null, origin?: NavOriginHint) => void;
}

function parseStoredTefsirMode(): TefsirMode {
  try {
    const raw = window.localStorage.getItem(TEFSIR_MODE_STORAGE_KEY);
    return raw === 'revelation' ? 'revelation' : 'mushaf';
  } catch {
    return 'mushaf';
  }
}

export const TefsirView: React.FC<TefsirViewProps> = ({
  selectedSurah: controlledSurah,
  onSelectedSurahChange,
  mode: controlledMode,
  onModeChange,
  jumpTargetRef,
  onClearJumpTarget,
  restoredAnchorTestId,
  onSelectRoot,
  onOpenAyahWorkbench,
  onJumpToMealAyah,
}) => {
  const [internalSurah, setInternalSurah] = useState<number>(controlledSurah ?? 1);
  const [internalMode, setInternalMode] = useState<TefsirMode>(() =>
    controlledMode ?? parseStoredTefsirMode()
  );

  const selectedSurah = controlledSurah ?? internalSurah;
  const mode = controlledMode ?? internalMode;

  const setSelectedSurah = (next: number) => {
    setInternalSurah(next);
    onSelectedSurahChange?.(next);
  };

  const setMode = (next: TefsirMode) => {
    setInternalMode(next);
    try {
      window.localStorage.setItem(TEFSIR_MODE_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    onModeChange?.(next);
  };

  const [overview, setOverview] = useState<TefsirOverviewResponse | null>(cachedTefsirOverview);
  const [detail, setDetail] = useState<TefsirSurahDetail | null>(
    () => cachedTefsirSurahMap.get(`${selectedSurah}:${mode}`) ?? null
  );
  const [loading, setLoading] = useState<boolean>(!detail);
  const [error, setError] = useState<string | null>(null);

  const [viewSection, setViewSection] = useState<'reader' | 'search'>('reader');
  const [showSurahIndex, setShowSurahIndex] = useState<boolean>(false);
  const [indexFilter, setIndexFilter] = useState<string>('');
  const [indexPeriod, setIndexPeriod] = useState<'all' | 'Mekkî' | 'Medenî'>('all');

  const [showRasm, setShowRasm] = useState<boolean>(false);
  const [inSurahQuery, setInSurahQuery] = useState<string>('');
  const [selectedBlockIndex, setSelectedBlockIndex] = useState<number | null>(null);
  const [ayahPage, setAyahPage] = useState<number>(1);
  const [showAllAyahs, setShowAllAyahs] = useState<boolean>(false);

  const [compareSurahIntro, setCompareSurahIntro] = useState<boolean>(false);
  const [comparedAyahs, setComparedAyahs] = useState<Record<string, boolean>>({});
  const [expandedRootsByAyah, setExpandedRootsByAyah] = useState<Record<string, boolean>>({});

  // Global search state
  const [globalQuery, setGlobalQuery] = useState<string>('');
  const [searchResults, setSearchResults] = useState<{
    total: number;
    items: TefsirSearchHit[];
  } | null>(null);
  const [searching, setSearching] = useState<boolean>(false);

  // Principles modal state
  const [rulesOpen, setRulesOpen] = useState<boolean>(false);

  // Active highlighted ayah & deferred scroll target after cross-ref jump
  const [highlightedRef, setHighlightedRef] = useState<string | null>(null);
  const [pendingScrollRef, setPendingScrollRef] = useState<string | null>(null);

  // Load overview once
  useEffect(() => {
    if (cachedTefsirOverview) {
      setOverview(cachedTefsirOverview);
      return;
    }
    let cancelled = false;
    fetch('/api/tefsir')
      .then((r) => {
        if (!r.ok) throw new Error('Tefsir dizini yüklenemedi.');
        return r.json();
      })
      .then((data: TefsirOverviewResponse) => {
        if (cancelled) return;
        cachedTefsirOverview = data;
        setOverview(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Tefsir dizini yüklenemedi.');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Load selected surah + mode detail
  useEffect(() => {
    const key = `${selectedSurah}:${mode}`;
    const cached = cachedTefsirSurahMap.get(key);
    if (cached) {
      setDetail(cached);
      setLoading(false);
      setError(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    fetch(`/api/tefsir/${selectedSurah}?mode=${mode}`)
      .then((r) => {
        if (!r.ok) throw new Error('Sure tefsiri yüklenemedi.');
        return r.json();
      })
      .then((data: TefsirSurahDetail) => {
        if (cancelled) return;
        cachedTefsirSurahMap.set(key, data);
        setDetail(data);
        setLoading(false);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Sure tefsiri yüklenemedi.');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedSurah, mode]);

  // Handle jump target ref (e.g. from MealView or Cross-Ref click)
  useEffect(() => {
    if (!jumpTargetRef || !detail) return;
    const [sStr, aStr] = jumpTargetRef.split(':');
    const targetSurah = Number.parseInt(sStr ?? '', 10);
    const targetAyah = Number.parseInt(aStr ?? '', 10);
    if (targetSurah !== detail.surah || !Number.isInteger(targetAyah)) return;

    setViewSection('reader');
    setInSurahQuery('');
    setSelectedBlockIndex(null);
    const targetPage = Math.max(1, Math.ceil(targetAyah / AYAHS_PER_PAGE));
    setAyahPage(targetPage);
    setHighlightedRef(jumpTargetRef);

    const timer = window.setTimeout(() => {
      const el = document.querySelector(`[data-testid="tefsir-ayah-${jumpTargetRef}"]`);
      if (el instanceof HTMLElement) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      onClearJumpTarget?.();
    }, 120);

    const clearHighlight = window.setTimeout(() => {
      setHighlightedRef(null);
    }, 2800);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(clearHighlight);
    };
  }, [jumpTargetRef, detail, onClearJumpTarget]);

  // Execute deferred scroll once the target surah has loaded (prevents cross-ref jump race condition)
  useEffect(() => {
    if (!pendingScrollRef || loading || !detail) return;
    const [sStr, aStr] = pendingScrollRef.split(':');
    const targetSurah = Number.parseInt(sStr ?? '', 10);
    const targetAyah = Number.parseInt(aStr ?? '', 10);
    if (targetSurah !== detail.surah || !Number.isInteger(targetAyah)) return;

    const targetPage = Math.max(1, Math.ceil(targetAyah / AYAHS_PER_PAGE));
    setAyahPage(targetPage);
    setHighlightedRef(pendingScrollRef);

    const refToScroll = pendingScrollRef;
    let rafId = 0;
    const timer = window.setTimeout(() => {
      rafId = window.requestAnimationFrame(() => {
        const el = document.querySelector(`[data-testid="tefsir-ayah-${refToScroll}"]`);
        if (el instanceof HTMLElement) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        setPendingScrollRef(null);
      });
    }, 80);

    const clearHighlight = window.setTimeout(() => {
      setHighlightedRef((curr) => (curr === refToScroll ? null : curr));
    }, 3000);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(clearHighlight);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pendingScrollRef, detail, loading]);

  // Debounced global search
  useEffect(() => {
    if (viewSection !== 'search') return;
    const trimmed = globalQuery.trim();
    if (trimmed.length < 2) {
      setSearchResults(null);
      return;
    }
    let cancelled = false;
    const timer = window.setTimeout(() => {
      setSearching(true);
      fetch(
        `/api/tefsir/search?q=${encodeURIComponent(trimmed)}&mode=${mode}&limit=35`
      )
        .then((r) => (r.ok ? r.json() : { total: 0, items: [] }))
        .then((data: { total: number; items: TefsirSearchHit[] }) => {
          if (!cancelled) {
            setSearchResults(data);
            setSearching(false);
          }
        })
        .catch(() => {
          if (!cancelled) setSearching(false);
        });
    }, 220);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [globalQuery, mode, viewSection]);

  const sortedSurahs = useMemo(() => {
    if (!overview) return [];
    return sortMealSurahs(overview.surahs, mode);
  }, [overview, mode]);

  const filteredIndexSurahs = useMemo(() => {
    const q = indexFilter.trim().toLocaleLowerCase('tr-TR');
    return sortedSurahs.filter((s) => {
      if (indexPeriod !== 'all' && s.period !== indexPeriod) return false;
      if (!q) return true;
      return (
        s.name.toLocaleLowerCase('tr-TR').includes(q) ||
        String(s.surah) === q ||
        String(s.revelation_rank) === q ||
        s.ozet_sade.toLocaleLowerCase('tr-TR').includes(q)
      );
    });
  }, [sortedSurahs, indexFilter, indexPeriod]);

  const filteredAyahs = useMemo(() => {
    if (!detail) return [];
    let list = detail.ayahs;
    if (selectedBlockIndex !== null) {
      const blk = detail.mesani_blocks.find((b) => b.index === selectedBlockIndex);
      if (blk) {
        list = list.filter((a) => a.ayah >= blk.start_ayah && a.ayah <= blk.end_ayah);
      }
    }
    const q = inSurahQuery.trim().toLocaleLowerCase('tr-TR');
    if (q) {
      list = list.filter((a) => {
        if (a.ref === q || String(a.ayah) === q) return true;
        if (a.meal_turkish.toLocaleLowerCase('tr-TR').includes(q)) return true;
        if (a.sade_anlatim.toLocaleLowerCase('tr-TR').includes(q)) return true;
        if (a.active_lens.commentary.toLocaleLowerCase('tr-TR').includes(q)) return true;
        if (a.kok_analizi.some((k) => k.root.includes(q) || k.concept_name.toLocaleLowerCase('tr-TR').includes(q))) {
          return true;
        }
        if (
          a.yapisal_ogeler.some(
            (y) =>
              y.word.includes(q) ||
              y.category.toLocaleLowerCase('tr-TR').includes(q) ||
              y.explanation.toLocaleLowerCase('tr-TR').includes(q)
          )
        ) {
          return true;
        }
        if (a.huruf_muqattaat_tefsiri) {
          const h = a.huruf_muqattaat_tefsiri;
          if (
            h.arabic.includes(q) ||
            h.turkish_reading.toLocaleLowerCase('tr-TR').includes(q) ||
            h.ortak_zemin.toLocaleLowerCase('tr-TR').includes(q) ||
            h.klasik_ve_ihtiyatli_yaklasim.toLocaleLowerCase('tr-TR').includes(q) ||
            h.yapisal_ve_istatistiksel_yaklasim.toLocaleLowerCase('tr-TR').includes(q) ||
            h.denge_notu.toLocaleLowerCase('tr-TR').includes(q)
          ) {
            return true;
          }
        }
        const specialNote = a.ozel_aciklama ?? getSpecialAyahCommentary(a.ref);
        if (specialNote) {
          const o = specialNote;
          if (
            o.title.toLocaleLowerCase('tr-TR').includes(q) ||
            o.intro.toLocaleLowerCase('tr-TR').includes(q) ||
            o.summary_note.toLocaleLowerCase('tr-TR').includes(q) ||
            o.key_points.some(
              (kp) =>
                (kp.arabic && kp.arabic.includes(q)) ||
                kp.label.toLocaleLowerCase('tr-TR').includes(q) ||
                kp.explanation.toLocaleLowerCase('tr-TR').includes(q)
            ) ||
            o.perspectives.some(
              (p) =>
                p.heading.toLocaleLowerCase('tr-TR').includes(q) ||
                p.body.toLocaleLowerCase('tr-TR').includes(q)
            )
          ) {
            return true;
          }
        }
        return false;
      });
    }
    return list;
  }, [detail, selectedBlockIndex, inSurahQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredAyahs.length / AYAHS_PER_PAGE));
  const safePage = Math.min(ayahPage, totalPages);
  const visibleAyahs = useMemo(() => {
    if (showAllAyahs || filteredAyahs.length <= AYAHS_PER_PAGE) return filteredAyahs;
    const start = (safePage - 1) * AYAHS_PER_PAGE;
    return filteredAyahs.slice(start, start + AYAHS_PER_PAGE);
  }, [filteredAyahs, showAllAyahs, safePage]);

  const handleSelectSurah = (surahNum: number, targetAyah?: number) => {
    setSelectedSurah(surahNum);
    setViewSection('reader');
    setShowSurahIndex(false);
    setInSurahQuery('');
    setSelectedBlockIndex(null);
    setCompareSurahIntro(false);
    setAyahPage(targetAyah ? Math.max(1, Math.ceil(targetAyah / AYAHS_PER_PAGE)) : 1);

    if (targetAyah) {
      setPendingScrollRef(`${surahNum}:${targetAyah}`);
    } else {
      setPendingScrollRef(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSwitchMode = (nextMode: TefsirMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setSelectedBlockIndex(null);
    setCompareSurahIntro(false);
  };

  const toggleCompareAyah = (ref: string) => {
    setComparedAyahs((prev) => ({ ...prev, [ref]: !prev[ref] }));
  };

  const toggleExpandRoots = (ref: string) => {
    setExpandedRootsByAyah((prev) => ({ ...prev, [ref]: !prev[ref] }));
  };

  const isRevelation = mode === 'revelation';

  return (
    <div
      data-testid="tefsir-view"
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* Editorial Header */}
      <header className="border-b border-stone-200 dark:border-stone-800 pb-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-stone-950 dark:text-stone-50">
              Kur’an Açıklaması
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              Ayetleri duru bir Türkçeyle, kelime kökleri ve Kur’an içi bağlantılarıyla birlikte
              okuyun.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="tefsir-rules-btn"
              onClick={() => setRulesOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3 py-2 text-xs font-medium text-stone-700 dark:text-stone-200 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Açıklama İlkeleri</span>
            </button>
            <button
              type="button"
              data-testid="tefsir-search-tab-btn"
              onClick={() => setViewSection((v) => (v === 'search' ? 'reader' : 'search'))}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                viewSection === 'search'
                  ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A] dark:bg-[#3B68D4] text-white'
                  : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] text-stone-700 dark:text-stone-200 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7]'
              }`}
            >
              <Search className="h-3.5 w-3.5" />
              <span>{viewSection === 'search' ? 'Okumaya Dön' : 'Açıklamalarda Ara'}</span>
            </button>
          </div>
        </div>

        {/* Dual-Perspective Lens Selector */}
        <div
          role="group"
          aria-label="Açıklama okuma sırası"
          data-testid="tefsir-mode-switcher"
          className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          <button
            type="button"
            data-testid="tefsir-mode-mushaf"
            aria-pressed={!isRevelation}
            onClick={() => handleSwitchMode('mushaf')}
            className={`group rounded-lg border p-4 text-left transition-all ${
              !isRevelation
                ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-white dark:bg-[#1C1A17] shadow-xs'
                : 'border-stone-200 dark:border-stone-800 bg-[#F4F1EA]/70 dark:bg-[#181613]/80 hover:border-stone-300 dark:hover:border-stone-700'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookOpen
                  className={`h-4 w-4 ${
                    !isRevelation
                      ? 'text-[#1E3A8A] dark:text-[#7AA2F7]'
                      : 'text-stone-500 dark:text-stone-400'
                  }`}
                />
                <span
                  className={`text-sm font-semibold ${
                    !isRevelation
                      ? 'text-[#1E3A8A] dark:text-[#7AA2F7]'
                      : 'text-stone-800 dark:text-stone-200'
                  }`}
                >
                  Kitap Sırasına Göre Açıklama
                </span>
              </div>
              <span className="text-[11px] font-medium uppercase tracking-wider text-stone-500 dark:text-stone-400">
                1. Fâtiha → 114. Nâs
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
              Surelerin kitaptaki sırasına, ana bölümlerine ve ayetler arası akışa göre okuma.
            </p>
          </button>

          <button
            type="button"
            data-testid="tefsir-mode-revelation"
            aria-pressed={isRevelation}
            onClick={() => handleSwitchMode('revelation')}
            className={`group rounded-lg border p-4 text-left transition-all ${
              isRevelation
                ? 'border-[#78350F] dark:border-[#E5A95C] bg-white dark:bg-[#1C1A17] shadow-xs'
                : 'border-stone-200 dark:border-stone-800 bg-[#F4F1EA]/70 dark:bg-[#181613]/80 hover:border-stone-300 dark:hover:border-stone-700'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Compass
                  className={`h-4 w-4 ${
                    isRevelation
                      ? 'text-[#78350F] dark:text-[#E5A95C]'
                      : 'text-stone-500 dark:text-stone-400'
                  }`}
                />
                <span
                  className={`text-sm font-semibold ${
                    isRevelation
                      ? 'text-[#78350F] dark:text-[#E5A95C]'
                      : 'text-stone-800 dark:text-stone-200'
                  }`}
                >
                  İniş Sırasına Göre Açıklama
                </span>
              </div>
              <span className="text-[11px] font-medium uppercase tracking-wider text-stone-500 dark:text-stone-400">
                1. Alak → 114. Nasr
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
              Surelerin iniş sırasına ve kavramların zaman içinde nasıl yerleştiğine göre okuma.
            </p>
          </button>
        </div>

        {/* Navigation Control Strip */}
        {viewSection === 'reader' && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor="tefsir-surah-select" className="sr-only">
                Sure seçin
              </label>
              <select
                id="tefsir-surah-select"
                data-testid="tefsir-surah-select"
                value={selectedSurah}
                onChange={(e) => handleSelectSurah(Number.parseInt(e.target.value, 10))}
                className="rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3 py-2 text-sm font-medium text-stone-900 dark:text-stone-100 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
              >
                {sortedSurahs.map((s) => (
                  <option key={s.surah} value={s.surah}>
                    {formatSurahOptionLabel(s, mode)}
                  </option>
                ))}
              </select>

              <button
                type="button"
                data-testid="tefsir-surah-index-btn"
                onClick={() => setShowSurahIndex((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3 py-2 text-xs font-medium text-stone-700 dark:text-stone-200 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] transition-colors"
              >
                <Grid className="h-3.5 w-3.5" />
                <span>{showSurahIndex ? 'Dizini Kapat' : '114 Sure Dizini'}</span>
              </button>

              {isRevelation && selectedSurah !== 96 && (
                <button
                  type="button"
                  data-testid="tefsir-jump-first-revelation"
                  onClick={() => handleSelectSurah(96)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#78350F]/30 dark:border-[#E5A95C]/40 bg-[#78350F]/5 dark:bg-[#E5A95C]/10 px-2.5 py-2 text-xs font-medium text-[#78350F] dark:text-[#E5A95C] hover:bg-[#78350F]/10 transition-colors"
                >
                  <span>1. İniş: Alak’tan Başla</span>
                </button>
              )}

              {!isRevelation && selectedSurah !== 1 && (
                <button
                  type="button"
                  data-testid="tefsir-jump-first-mushaf"
                  onClick={() => handleSelectSurah(1)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#1E3A8A]/30 dark:border-[#7AA2F7]/40 bg-[#1E3A8A]/5 dark:bg-[#7AA2F7]/10 px-2.5 py-2 text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:bg-[#1E3A8A]/10 transition-colors"
                >
                  <span>1. Sure: Fâtiha’dan Başla</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-stone-400" />
                <input
                  type="search"
                  value={inSurahQuery}
                  onChange={(e) => {
                    setInSurahQuery(e.target.value);
                    setAyahPage(1);
                  }}
                  placeholder="Sure içinde ara..."
                  data-testid="tefsir-insurah-filter"
                  className="w-44 sm:w-52 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] pl-8 pr-3 py-1.5 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
                />
              </div>

              <button
                type="button"
                data-testid="tefsir-rasm-toggle"
                aria-pressed={showRasm}
                onClick={() => setShowRasm((v) => !v)}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  showRasm
                    ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A]/10 dark:bg-[#7AA2F7]/15 text-[#1E3A8A] dark:text-[#7AA2F7]'
                    : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-stone-50'
                }`}
              >
                {showRasm ? 'Rasm (Harekesiz)' : 'Harekeli Metin'}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Collapsible 114-Surah Index Panel */}
      {showSurahIndex && viewSection === 'reader' && (
        <section
          aria-label="114 Sure Dizini"
          data-testid="tefsir-surah-index-panel"
          className="mt-6 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 dark:border-stone-800 pb-4">
            <div>
              <h2 className="font-serif text-lg font-semibold text-stone-900 dark:text-stone-50">
                {isRevelation
                  ? 'İniş Sırasına Göre 114 Sure'
                  : 'Kitap Sırasına Göre 114 Sure'}
              </h2>
              <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                Bir sure seçerek açıklamasını okuyun.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="search"
                value={indexFilter}
                onChange={(e) => setIndexFilter(e.target.value)}
                placeholder="Sure adı veya numarası..."
                className="rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#131210] px-3 py-1.5 text-xs text-stone-900 dark:text-stone-100 focus:border-[#1E3A8A] focus:outline-none"
              />
              {(['all', 'Mekkî', 'Medenî'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setIndexPeriod(p)}
                  className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    indexPeriod === p
                      ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A]/10 dark:bg-[#7AA2F7]/15 text-[#1E3A8A] dark:text-[#7AA2F7]'
                      : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400'
                  }`}
                >
                  {p === 'all' ? 'Tümü (114)' : p}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid max-h-96 grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
            {filteredIndexSurahs.map((s) => {
              const active = s.surah === selectedSurah;
              return (
                <button
                  key={s.surah}
                  type="button"
                  onClick={() => handleSelectSurah(s.surah)}
                  className={`flex items-center justify-between gap-2 rounded-md border px-3 py-2.5 text-left transition-colors ${
                    active
                      ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A]/8 dark:bg-[#7AA2F7]/12'
                      : 'border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 hover:bg-[#F9F7F2] dark:hover:bg-[#24211D]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-xs font-semibold tabular-nums text-stone-400 dark:text-stone-500">
                        {isRevelation ? `#${s.revelation_rank}` : `${s.surah}.`}
                      </span>
                      <span className="truncate text-sm font-medium text-stone-900 dark:text-stone-100">
                        {s.name}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">
                      {isRevelation ? `Mushaf ${s.surah}` : `İniş #${s.revelation_rank}`} · {s.period} ·{' '}
                      {s.ayah_count} ayet
                    </p>
                  </div>
                  <span
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-base text-stone-700 dark:text-stone-300 shrink-0"
                  >
                    {s.arabic_name}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Global Tefsir Search Mode */}
      {viewSection === 'search' ? (
        <section data-testid="tefsir-global-search" className="mt-8 space-y-6">
          <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-5">
            <label
              htmlFor="tefsir-global-search-input"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400"
            >
              Tüm Ayet Açıklamalarında Ara ({isRevelation ? 'İniş Sırasına Göre' : 'Kitap Sırasına Göre'})
            </label>
            <div className="relative mt-2.5">
              <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
              <input
                id="tefsir-global-search-input"
                type="search"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Örn: merhamet, taşkınlık, şükür, 96:1, ana yol..."
                className="w-full rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#131210] pl-10 pr-4 py-2.5 text-sm text-stone-900 dark:text-stone-100 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
              <span>Örnek aramalar:</span>
              {['merhamet', 'oku', 'ölçü', 'koruma', 'huruf-u mukattaa', '96:1'].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setGlobalQuery(term)}
                  className="underline decoration-stone-300 dark:decoration-stone-700 underline-offset-4 hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7]"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          {searching ? (
            <div className="space-y-3">
              <div className="h-24 rounded-lg bg-stone-200/50 dark:bg-stone-800/50" />
              <div className="h-24 rounded-lg bg-stone-200/50 dark:bg-stone-800/50" />
            </div>
          ) : searchResults ? (
            <div className="space-y-3">
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                Toplam {searchResults.total} eşleşme bulundu ({searchResults.items.length} gösteriliyor).
              </p>
              {searchResults.items.map((hit) => (
                <article
                  key={hit.ref}
                  className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-stone-600 dark:text-stone-300">
                      <span>
                        {hit.surah}. {hit.surah_name} ({hit.ref})
                      </span>
                      <span className="text-stone-300 dark:text-stone-700">·</span>
                      <span>
                        İniş #{hit.revelation_rank} · {hit.period}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectSurah(hit.surah, hit.ayah)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline"
                    >
                      <span>Açıklamada Aç</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p
                    dir="rtl"
                    lang="ar"
                    className="mt-3 font-arabic text-xl leading-loose text-stone-900 dark:text-stone-100"
                  >
                    {hit.arabic_uthmani}
                  </p>
                  <p className="mt-2 font-serif text-base leading-relaxed text-stone-800 dark:text-stone-200">
                    <ProperNameText text={hit.meal_turkish} />
                  </p>
                  {hit.snippet && hit.snippet !== hit.meal_turkish && (
                    <p className="mt-2 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                      {hit.snippet.split(' — ')[0]}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : null}
        </section>
      ) : error ? (
        <div
          role="alert"
          className="mt-8 rounded-md border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/50 p-4 text-sm text-red-800 dark:text-red-300"
        >
          {error}
        </div>
      ) : loading || !detail ? (
        <div className="mt-8 space-y-4">
          <div className="h-44 rounded-lg bg-stone-200/50 dark:bg-stone-800/50" />
          <div className="h-72 rounded-lg bg-stone-200/40 dark:bg-stone-800/40" />
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {/* Surah Editorial Introduction Sheet */}
          <section
            data-testid="tefsir-surah-intro"
            className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-6 sm:p-8"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between border-b border-stone-200 dark:border-stone-800 pb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
                  {isRevelation
                    ? `İniş #${detail.revelation_rank} / 114 · ${detail.period} · Kitap #${detail.mushaf_rank}`
                    : `Kitap #${detail.mushaf_rank} / 114 · ${detail.period} · İniş #${detail.revelation_rank}`}
                </p>
                <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-stone-950 dark:text-stone-50">
                  {detail.surah}. {detail.name} Suresi Açıklaması
                </h2>
                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                  {detail.ayah_count} ayet · {detail.unique_roots_count} kök kelime
                </p>
              </div>
              <div
                dir="rtl"
                lang="ar"
                className="font-arabic text-3xl sm:text-4xl text-stone-800 dark:text-stone-200 shrink-0"
              >
                {detail.arabic_name}
              </div>
            </div>

            {/* Plain-Language Overview */}
            <div className="mt-5 max-w-3xl">
              <h3 className="text-[11px] font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                Sure Özeti
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
                {detail.ozet_sade}
              </p>
            </div>

            {/* Hurûf-u Mukattaa Surah-Level Indicator (for all 29 opening surahs) */}
            {detail.huruf_muqattaat && detail.huruf_muqattaat.entries.length > 0 && (
              <div
                data-testid="tefsir-surah-huruf-summary"
                className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-md border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#151311] px-4 py-3"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-700 dark:text-stone-300">
                  <span className="font-semibold uppercase tracking-wider text-[11px] text-[#78350F] dark:text-[#E5A95C]">
                    Kesik Harfler (Hurûf-u Mukattaa)
                  </span>
                  <span className="text-stone-300 dark:text-stone-700">·</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-stone-900 dark:text-stone-100">
                    {detail.huruf_muqattaat.entries.map((entry, idx) => (
                      <React.Fragment key={entry.ref}>
                        {idx > 0 && <span className="text-stone-400">·</span>}
                        <span dir="rtl" lang="ar" className="font-arabic text-base">
                          {entry.arabic}
                        </span>
                        <span className="text-stone-600 dark:text-stone-400">
                          ({entry.turkish_reading})
                        </span>
                      </React.Fragment>
                    ))}
                  </span>
                  <span className="text-stone-300 dark:text-stone-700">·</span>
                  <span className="tabular-nums text-stone-600 dark:text-stone-400">
                    Sure içi toplam:{' '}
                    <strong className="font-semibold text-stone-800 dark:text-stone-200">
                      {detail.huruf_muqattaat.combined_total.toLocaleString('tr-TR')}
                    </strong>{' '}
                    / {detail.huruf_muqattaat.total_surah_letters.toLocaleString('tr-TR')} harf (%
                    {detail.huruf_muqattaat.combined_share_pct.toFixed(1).replace('.', ',')})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectSurah(detail.surah, detail.huruf_muqattaat!.entries[0].ayah)}
                  className="text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline shrink-0"
                >
                  Açıklamasına git ({detail.huruf_muqattaat.entries[0].ref}) →
                </button>
              </div>
            )}

            {/* Active Perspective Commentary (+ Optional Side-by-Side Comparison) */}
            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3
                  className={`text-xs font-semibold uppercase tracking-wider ${
                    isRevelation
                      ? 'text-[#78350F] dark:text-[#E5A95C]'
                      : 'text-[#1E3A8A] dark:text-[#7AA2F7]'
                  }`}
                >
                  {isRevelation ? 'İniş Sırasına Göre Sure Bağlamı' : 'Kitap Sırasına Göre Sure Bağlamı'}
                </h3>
                <button
                  type="button"
                  data-testid="tefsir-compare-surah-intro-btn"
                  onClick={() => setCompareSurahIntro((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-stone-300 hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
                >
                  <Columns2 className="h-3.5 w-3.5" />
                  <span>
                    {compareSurahIntro
                      ? 'Karşılaştırmayı Gizle'
                      : isRevelation
                        ? 'Kitap Sırasıyla Karşılaştır'
                        : 'İniş Sırasıyla Karşılaştır'}
                  </span>
                </button>
              </div>

              <div
                className={`mt-2.5 grid gap-4 ${
                  compareSurahIntro ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                <div
                  className={`rounded-md border p-4 ${
                    isRevelation
                      ? 'border-[#78350F]/25 dark:border-[#E5A95C]/30 bg-[#78350F]/[0.03] dark:bg-[#E5A95C]/[0.05]'
                      : 'border-[#1E3A8A]/25 dark:border-[#7AA2F7]/30 bg-[#1E3A8A]/[0.03] dark:bg-[#7AA2F7]/[0.05]'
                  }`}
                >
                  <p className="text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                    {detail.active_intro}
                  </p>
                </div>

                {compareSurahIntro && (
                  <div className="rounded-md border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#131210] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      {isRevelation ? 'Kitap Sırasına Göre Sure Bağlamı' : 'İniş Sırasına Göre Sure Bağlamı'}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                      {detail.alternate_intro}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Revelation-mode Highlight: Roots First Introduced in This Surah */}
            {isRevelation && detail.first_revelation_root_samples.length > 0 && (
              <div
                data-testid="tefsir-first-revelation-roots"
                className="mt-6 border-t border-stone-200 dark:border-stone-800 pt-5"
              >
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#78350F] dark:text-[#E5A95C]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    Kur’an İnişinde İlk Kez Bu Surede Açılan Kökler ({detail.first_revelation_roots_count} kök)
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {detail.first_revelation_root_samples.slice(0, 6).map((item) => (
                    <div
                      key={`${item.root}-${item.first_ref}`}
                      className="flex items-start justify-between gap-3 border-b border-stone-100 dark:border-stone-800/80 pb-2.5"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            dir="rtl"
                            lang="ar"
                            className="font-arabic text-base font-semibold whitespace-nowrap text-stone-900 dark:text-stone-100"
                          >
                            {item.root}
                          </span>
                          <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                            İlk geçiş: {item.first_ref}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                          {item.core_short}
                        </p>
                      </div>
                      {item.slug && (
                        <button
                          type="button"
                          onClick={() => onSelectRoot(item.slug!)}
                          className="shrink-0 text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline"
                        >
                          Dosya →
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Mesânî Blocks Filter Strip */}
            {detail.mesani_blocks.length > 0 && (
              <div className="mt-6 border-t border-stone-200 dark:border-stone-800 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    <Layers className="h-3.5 w-3.5" />
                    <span>Surenin Ana Bölümleri ({detail.mesani_blocks.length})</span>
                  </div>
                  {selectedBlockIndex !== null && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedBlockIndex(null);
                        setAyahPage(1);
                      }}
                      className="text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline"
                    >
                      Tüm bölümleri göster
                    </button>
                  )}
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {detail.mesani_blocks.map((blk) => {
                    const active = selectedBlockIndex === blk.index;
                    return (
                      <button
                        key={blk.index}
                        type="button"
                        onClick={() => {
                          setSelectedBlockIndex(active ? null : blk.index);
                          setAyahPage(1);
                        }}
                        className={`rounded-md border px-3.5 py-2.5 text-left transition-colors ${
                          active
                            ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A]/8 dark:bg-[#7AA2F7]/12'
                            : 'border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700'
                        }`}
                      >
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                          Bölüm {blk.index} · {blk.range_label}
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-stone-800 dark:text-stone-200 line-clamp-2">
                          {blk.theme}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Key Takeaway Principles */}
            {detail.temel_ilkeler.length > 0 && (
              <div className="mt-6 border-t border-stone-200 dark:border-stone-800 pt-5">
                <h3 className="text-[11px] font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                  Öne Çıkan Mesajlar
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  {detail.temel_ilkeler.map((ilke, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="font-semibold tabular-nums text-stone-400 dark:text-stone-500">
                        0{i + 1}.
                      </span>
                      <span>{ilke}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* Pagination Header for Long Surahs */}
          {filteredAyahs.length > AYAHS_PER_PAGE && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-y border-stone-200 dark:border-stone-800 py-3 text-xs">
              <span className="text-stone-600 dark:text-stone-400">
                {showAllAyahs
                  ? `Toplam ${filteredAyahs.length} ayetin tamamı gösteriliyor`
                  : `Sayfa ${safePage} / ${totalPages} (${filteredAyahs.length} ayet)`}
              </span>
              <div className="flex items-center gap-2">
                {!showAllAyahs && (
                  <>
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => {
                        setAyahPage((p) => Math.max(1, p - 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1 rounded border border-stone-300 dark:border-stone-700 px-2.5 py-1 font-medium text-stone-700 dark:text-stone-200 disabled:opacity-40"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      <span>Önceki</span>
                    </button>
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => {
                        setAyahPage((p) => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1 rounded border border-stone-300 dark:border-stone-700 px-2.5 py-1 font-medium text-stone-700 dark:text-stone-200 disabled:opacity-40"
                    >
                      <span>Sonraki</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setShowAllAyahs((v) => !v)}
                  className="rounded border border-stone-300 dark:border-stone-700 px-2.5 py-1 font-medium text-stone-700 dark:text-stone-200 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7]"
                >
                  {showAllAyahs ? 'Sayfalı Görünüm' : 'Tümünü Göster'}
                </button>
              </div>
            </div>
          )}

          {/* Ayah-by-Ayah Editorial Tafsir Cards */}
          <div className="space-y-6">
            {visibleAyahs.length === 0 ? (
              <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-8 text-center text-sm text-stone-500 dark:text-stone-400">
                Filtreye uyan ayet bulunamadı.
              </div>
            ) : (
              visibleAyahs.map((ayah) => (
                <TefsirAyahCard
                  key={ayah.ref}
                  ayah={ayah}
                  isRevelation={isRevelation}
                  showRasm={showRasm}
                  isCompared={Boolean(comparedAyahs[ayah.ref])}
                  rootsExpanded={Boolean(expandedRootsByAyah[ayah.ref])}
                  isHighlighted={
                    highlightedRef === ayah.ref ||
                    restoredAnchorTestId === `tefsir-ayah-${ayah.ref}`
                  }
                  onToggleCompare={() => toggleCompareAyah(ayah.ref)}
                  onToggleExpandRoots={() => toggleExpandRoots(ayah.ref)}
                  onSelectRoot={(slug) =>
                    onSelectRoot(slug, {
                      anchorTestId: `tefsir-ayah-${ayah.ref}`,
                      ayahRef: ayah.ref,
                    })
                  }
                  onOpenWorkbench={() =>
                    onOpenAyahWorkbench(ayah.ref, {
                      anchorTestId: `tefsir-ayah-${ayah.ref}`,
                      ayahRef: ayah.ref,
                    })
                  }
                  onOpenInMeal={() =>
                    onJumpToMealAyah(ayah.surah, ayah.ayah, {
                      anchorTestId: `tefsir-ayah-${ayah.ref}`,
                      ayahRef: ayah.ref,
                    })
                  }
                  onJumpToCrossRef={(targetSurah, targetAyah) =>
                    handleSelectSurah(targetSurah, targetAyah)
                  }
                />
              ))
            )}
          </div>

          {/* Bottom Pagination for Long Surahs */}
          {!showAllAyahs && filteredAyahs.length > AYAHS_PER_PAGE && (
            <div className="flex items-center justify-between border-t border-stone-200 dark:border-stone-800 pt-4 text-xs">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => {
                  setAyahPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3 py-2 font-medium text-stone-700 dark:text-stone-200 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Önceki Ayet Sayfası</span>
              </button>
              <span className="text-stone-500 dark:text-stone-400">
                Sayfa {safePage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => {
                  setAyahPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3 py-2 font-medium text-stone-700 dark:text-stone-200 disabled:opacity-40"
              >
                <span>Sonraki Ayet Sayfası</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* End-of-Surah Previous / Next Surah Navigation */}
          <nav
            aria-label="Sureler arası geçiş"
            data-testid="tefsir-surah-footer-nav"
            className="border-t border-stone-200 dark:border-stone-800 pt-6"
          >
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
              {detail.surah}. {detail.name} Suresi açıklamasının sonu ·{' '}
              {isRevelation ? 'İniş sırasına göre geçiş' : 'Kitap sırasına göre geçiş'}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {detail.prev_surah ? (
                <button
                  type="button"
                  data-testid="tefsir-prev-surah-btn"
                  onClick={() => handleSelectSurah(detail.prev_surah!.surah)}
                  className="flex items-center justify-between gap-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-4 text-left hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ArrowLeft className="h-4 w-4 shrink-0 text-stone-500 dark:text-stone-400" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        Önceki Sure ({isRevelation ? `İniş #${detail.prev_surah.revelation_rank}` : `Kitap #${detail.prev_surah.mushaf_rank}`})
                      </div>
                      <div className="mt-0.5 truncate font-serif text-base font-semibold text-stone-900 dark:text-stone-100">
                        {detail.prev_surah.surah}. {detail.prev_surah.name} Suresi
                      </div>
                      <div className="text-[11px] text-stone-500 dark:text-stone-400">
                        {detail.prev_surah.period} · {detail.prev_surah.ayah_count} ayet
                      </div>
                    </div>
                  </div>
                  <span
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-xl text-stone-600 dark:text-stone-300 shrink-0"
                  >
                    {detail.prev_surah.arabic_name}
                  </span>
                </button>
              ) : (
                <div className="rounded-lg border border-dashed border-stone-200 dark:border-stone-800 p-4 text-xs text-stone-400 dark:text-stone-500 flex items-center">
                  {isRevelation
                    ? 'İniş sırasının ilk suresindesiniz (1. İniş: Alak).'
                    : 'Kitap sırasının ilk suresindesiniz (1. Sure: Fâtiha).'}
                </div>
              )}

              {detail.next_surah ? (
                <button
                  type="button"
                  data-testid="tefsir-next-surah-btn"
                  onClick={() => handleSelectSurah(detail.next_surah!.surah)}
                  className="flex items-center justify-between gap-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-4 text-right hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] transition-colors"
                >
                  <span
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-xl text-stone-600 dark:text-stone-300 shrink-0"
                  >
                    {detail.next_surah.arabic_name}
                  </span>
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        Sonraki Sure ({isRevelation ? `İniş #${detail.next_surah.revelation_rank}` : `Kitap #${detail.next_surah.mushaf_rank}`})
                      </div>
                      <div className="mt-0.5 truncate font-serif text-base font-semibold text-stone-900 dark:text-stone-100">
                        {detail.next_surah.surah}. {detail.next_surah.name} Suresi
                      </div>
                      <div className="text-[11px] text-stone-500 dark:text-stone-400">
                        {detail.next_surah.period} · {detail.next_surah.ayah_count} ayet
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-stone-500 dark:text-stone-400" />
                  </div>
                </button>
              ) : (
                <div className="rounded-lg border border-dashed border-stone-200 dark:border-stone-800 p-4 text-xs text-stone-400 dark:text-stone-500 flex items-center justify-end">
                  {isRevelation
                    ? 'İniş sırasının son suresindesiniz (114. İniş: Nasr).'
                    : 'Kitap sırasının son suresindesiniz (114. Sure: Nâs).'}
                </div>
              )}
            </div>
          </nav>
        </div>
      )}

      {/* Concise Plain-Turkish Principles Modal */}
      {rulesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Açıklama İlkeleri"
          data-testid="tefsir-rules-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-xs"
          onClick={() => setRulesOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-xl border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#1C1A17] p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-stone-950 dark:text-stone-50">
                  Açıklama İlkeleri
                </h2>
                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                  Ayetlerin nasıl açıklandığına dair beş temel yaklaşım.
                </p>
              </div>
              <button
                type="button"
                aria-label="Kapat"
                onClick={() => setRulesOpen(false)}
                className="rounded-md p-1.5 text-stone-500 hover:bg-stone-200/70 dark:hover:bg-stone-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {READER_PRINCIPLES.map((item) => (
                <div
                  key={item.title}
                  className="border-b border-stone-200/70 dark:border-stone-800 pb-4 last:border-b-0 last:pb-0"
                >
                  <h3 className="font-serif text-base font-semibold text-stone-900 dark:text-stone-100">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface TefsirAyahCardProps {
  ayah: TefsirAyahEntry;
  isRevelation: boolean;
  showRasm: boolean;
  isCompared: boolean;
  rootsExpanded: boolean;
  isHighlighted: boolean;
  onToggleCompare: () => void;
  onToggleExpandRoots: () => void;
  onSelectRoot: (slug: string) => void;
  onOpenWorkbench: () => void;
  onOpenInMeal: () => void;
  onJumpToCrossRef: (surah: number, ayah: number) => void;
}

const TefsirAyahCard: React.FC<TefsirAyahCardProps> = ({
  ayah,
  isRevelation,
  showRasm,
  isCompared,
  rootsExpanded,
  isHighlighted,
  onToggleCompare,
  onToggleExpandRoots,
  onSelectRoot,
  onOpenWorkbench,
  onOpenInMeal,
  onJumpToCrossRef,
}) => {
  const visibleRoots =
    rootsExpanded || ayah.kok_analizi.length <= 4
      ? ayah.kok_analizi
      : ayah.kok_analizi.slice(0, 4);

  const properNamesInAyah = useMemo(
    () => extractProperNamesFromText(ayah.meal_turkish),
    [ayah.meal_turkish]
  );

  const filteredStructuralElements = useMemo(
    () =>
      properNamesInAyah.length > 0
        ? ayah.yapisal_ogeler.filter(
            (el) => !el.category.toLocaleLowerCase('tr-TR').includes('özel isim')
          )
        : ayah.yapisal_ogeler,
    [ayah.yapisal_ogeler, properNamesInAyah.length]
  );

  return (
    <article
      data-testid={`tefsir-ayah-${ayah.ref}`}
      className={`rounded-lg border bg-white dark:bg-[#1C1A17] p-5 sm:p-7 transition-all ${
        isHighlighted
          ? 'border-[#1E3A8A] dark:border-[#7AA2F7] ring-2 ring-[#1E3A8A]/20 dark:ring-[#7AA2F7]/25'
          : 'border-stone-200 dark:border-stone-800'
      }`}
    >
      {/* Top Accession Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 dark:border-stone-800/80 pb-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-sm font-semibold text-stone-900 dark:text-stone-100">
            {ayah.ref}
          </span>
          <span className="text-stone-300 dark:text-stone-700">·</span>
          <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
            {ayah.active_lens.position_label}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <button
            type="button"
            data-testid={`tefsir-compare-ayah-${ayah.ref}`}
            onClick={onToggleCompare}
            className="inline-flex items-center gap-1 font-medium text-stone-600 dark:text-stone-300 hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
          >
            <Columns2 className="h-3.5 w-3.5" />
            <span>
              {isCompared
                ? 'Karşılaştırmayı Kapat'
                : isRevelation
                  ? 'Kitap Sırasıyla Karşılaştır'
                  : 'İniş Sırasıyla Karşılaştır'}
            </span>
          </button>
          <button
            type="button"
            onClick={onOpenInMeal}
            className="font-medium text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
          >
            Çeviride Gör
          </button>
          <button
            type="button"
            onClick={onOpenWorkbench}
            className="font-medium text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
          >
            Ayet Masası
          </button>
        </div>
      </div>

      {/* Arabic Text & Turkish Translation */}
      <div className="mt-5 space-y-3">
        <p
          dir="rtl"
          lang="ar"
          className="font-arabic text-2xl sm:text-[28px] leading-[2.1] text-stone-950 dark:text-stone-50"
        >
          {showRasm ? ayah.rasm : ayah.arabic_uthmani}
        </p>
        <p className="font-serif text-lg sm:text-[19px] leading-relaxed text-stone-900 dark:text-stone-100">
          <ProperNameText text={ayah.meal_turkish} />
        </p>
      </div>

      {/* 1. Plain-Language Explanation */}
      <section className="mt-6 border-t border-stone-100 dark:border-stone-800/80 pt-5 max-w-3xl">
        <h3 className="text-[11px] font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
          Kısa Açıklama
        </h3>
        <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
          {ayah.sade_anlatim}
        </p>
      </section>

      {/* 1b. Balanced, Two-Sided Hurûf-u Mukattaa Commentary (All 30 Openings / 29 Surahs) */}
      {ayah.huruf_muqattaat_tefsiri && (
        <section
          data-testid={`tefsir-huruf-box-${ayah.ref}`}
          className="mt-5 rounded-lg border border-stone-200 dark:border-stone-800 bg-[#F9F7F2]/90 dark:bg-[#151311] p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200/80 dark:border-stone-800 pb-3">
            <div className="flex flex-wrap items-baseline gap-2.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#78350F] dark:text-[#E5A95C]">
                Kesik Harfler (Hurûf-u Mukattaa)
              </h4>
              <span
                dir="rtl"
                lang="ar"
                className="font-arabic text-xl font-semibold text-stone-900 dark:text-stone-100"
              >
                {ayah.huruf_muqattaat_tefsiri.arabic}
              </span>
              <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
                ({ayah.huruf_muqattaat_tefsiri.turkish_reading})
              </span>
            </div>
            <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400 tabular-nums">
              İniş açılış sırası: {ayah.huruf_muqattaat_tefsiri.revelation_opening_rank}/
              {ayah.huruf_muqattaat_tefsiri.total_opening_surahs} sure
            </span>
          </div>

          <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-stone-800 dark:text-stone-200">
            <span className="font-semibold text-stone-900 dark:text-stone-100">Ortak zemin: </span>
            {ayah.huruf_muqattaat_tefsiri.ortak_zemin}
          </p>

          <div className="mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-md border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-3.5">
              <h5 className="text-[11px] font-semibold uppercase tracking-wider text-[#1E3A8A] dark:text-[#7AA2F7]">
                Klasik ve İhtiyatlı Yaklaşım
              </h5>
              <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-stone-700 dark:text-stone-300">
                {ayah.huruf_muqattaat_tefsiri.klasik_ve_ihtiyatli_yaklasim}
              </p>
            </div>

            <div className="rounded-md border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-3.5">
              <h5 className="text-[11px] font-semibold uppercase tracking-wider text-[#78350F] dark:text-[#E5A95C]">
                Yapısal ve Sayısal Yaklaşım
              </h5>
              <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-stone-700 dark:text-stone-300">
                {ayah.huruf_muqattaat_tefsiri.yapisal_ve_istatistiksel_yaklasim}
              </p>
            </div>
          </div>

          {ayah.huruf_muqattaat_tefsiri.total_surah_letters > 0 &&
            ayah.huruf_muqattaat_tefsiri.letters.length > 0 && (
              <div className="mt-3.5 border-t border-stone-200/80 dark:border-stone-800 pt-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-600 dark:text-stone-400">
                  <span className="font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    Bu Suredeki Harf Sayıları
                  </span>
                  <span className="tabular-nums">
                    Açılış harfleri toplamı:{' '}
                    <strong className="font-semibold text-stone-800 dark:text-stone-200">
                      {ayah.huruf_muqattaat_tefsiri.opening_letters_total.toLocaleString('tr-TR')}
                    </strong>{' '}
                    / {ayah.huruf_muqattaat_tefsiri.total_surah_letters.toLocaleString('tr-TR')} (%
                    {ayah.huruf_muqattaat_tefsiri.opening_letters_share_pct
                      .toFixed(1)
                      .replace('.', ',')}
                    )
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
                  {ayah.huruf_muqattaat_tefsiri.letters.map((item) => (
                    <div
                      key={item.letter}
                      className="flex items-center justify-between gap-2 rounded border border-stone-200/80 dark:border-stone-800 bg-white dark:bg-[#1C1A17] px-2.5 py-1.5"
                    >
                      <div className="flex items-baseline gap-1.5">
                        <span
                          dir="rtl"
                          lang="ar"
                          className="font-arabic text-lg font-semibold text-stone-900 dark:text-stone-100"
                        >
                          {item.letter}
                        </span>
                        <span className="text-[11px] text-stone-500 dark:text-stone-400">
                          {item.turkish_name}
                        </span>
                      </div>
                      <div className="text-right tabular-nums">
                        <div className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                          {item.count.toLocaleString('tr-TR')}
                        </div>
                        <div className="text-[10px] text-stone-500 dark:text-stone-400">
                          %{item.share_pct.toFixed(1).replace('.', ',')}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          <p className="mt-3 border-t border-stone-200/80 dark:border-stone-800 pt-2.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
            <span className="font-semibold text-stone-800 dark:text-stone-200">
              Denge ve ortak odak:{' '}
            </span>
            {ayah.huruf_muqattaat_tefsiri.denge_notu}
          </p>
        </section>
      )}

      {/* 1c. Dedicated Special Ayah Commentary (e.g. Bakara 2:31) */}
      {(() => {
        const specialNote = ayah.ozel_aciklama ?? getSpecialAyahCommentary(ayah.ref);
        if (!specialNote) return null;
        return (
          <section
            data-testid={`tefsir-special-box-${ayah.ref}`}
            className="mt-5 rounded-lg border border-stone-200 dark:border-stone-800 bg-[#F9F7F2]/90 dark:bg-[#151311] p-4 sm:p-5"
          >
            <div className="border-b border-stone-200/80 dark:border-stone-800 pb-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1E3A8A] dark:text-[#7AA2F7]">
                Özel Ayet Açıklaması
              </p>
              <h4 className="mt-1 font-serif text-base sm:text-lg font-semibold text-stone-950 dark:text-stone-50">
                {specialNote.title}
              </h4>
            </div>

            <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-stone-800 dark:text-stone-200">
              {specialNote.intro}
            </p>

            {specialNote.key_points.length > 0 && (
              <div className="mt-4 border-t border-stone-200/80 dark:border-stone-800 pt-3.5">
                <h5 className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Ayetteki Kilit Dil ve Kök İpuçları
                </h5>
                <dl className="mt-2.5 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {specialNote.key_points.map((point, idx) => {
                    const isOddLast =
                      specialNote.key_points.length % 2 === 1 &&
                      idx === specialNote.key_points.length - 1;
                    return (
                      <div
                        key={point.label}
                        className={`rounded-md border border-stone-200/80 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-3 ${
                          isOddLast ? 'md:col-span-2' : ''
                        }`}
                      >
                        <dt className="flex flex-wrap items-baseline gap-2">
                          {point.arabic && (
                            <span
                              dir="rtl"
                              lang="ar"
                              className="font-arabic text-lg font-semibold text-stone-950 dark:text-stone-50"
                            >
                              {point.arabic}
                            </span>
                          )}
                          <span className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                            {point.label}
                          </span>
                        </dt>
                        <dd className="mt-1.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                          {point.explanation}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            )}

            {specialNote.perspectives.length > 0 && (
              <div className="mt-4 border-t border-stone-200/80 dark:border-stone-800 pt-3.5">
                <h5 className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Farklı Yaklaşımların Dil Açısından Değerlendirmesi
                </h5>
                <div className="mt-2.5 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {specialNote.perspectives.map((p) => (
                    <div
                      key={p.heading}
                      className="rounded-md border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-3.5"
                    >
                      <h6
                        className={`text-[11px] font-semibold uppercase tracking-wider ${
                          p.tone === 'primary'
                            ? 'text-[#1E3A8A] dark:text-[#7AA2F7]'
                            : 'text-[#78350F] dark:text-[#E5A95C]'
                        }`}
                      >
                        {p.heading}
                      </h6>
                      <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-stone-700 dark:text-stone-300">
                        {p.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <p className="mt-3.5 border-t border-stone-200/80 dark:border-stone-800 pt-3 text-xs sm:text-[13px] leading-relaxed text-stone-700 dark:text-stone-300">
              <span className="font-semibold text-stone-900 dark:text-stone-100">
                Bağlam ve çeviri ilkesi:{' '}
              </span>
              {specialNote.summary_note}
            </p>
          </section>
        );
      })()}

      {/* 2. Active Perspective Commentary (+ Side-by-Side Comparison) */}
      <section className="mt-5">
        <div
          className={`grid gap-4 ${
            isCompared ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          <div
            className={`rounded-md border p-4 ${
              isRevelation
                ? 'border-[#78350F]/25 dark:border-[#E5A95C]/30 bg-[#78350F]/[0.03] dark:bg-[#E5A95C]/[0.05]'
                : 'border-[#1E3A8A]/25 dark:border-[#7AA2F7]/30 bg-[#1E3A8A]/[0.03] dark:bg-[#7AA2F7]/[0.05]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4
                className={`text-xs font-semibold uppercase tracking-wider ${
                  isRevelation
                    ? 'text-[#78350F] dark:text-[#E5A95C]'
                    : 'text-[#1E3A8A] dark:text-[#7AA2F7]'
                }`}
              >
                {isRevelation ? 'İniş Sırasına Göre Bağlam' : 'Kitap Sırasına Göre Bağlam'}
              </h4>
              {ayah.active_lens.block_label && (
                <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                  {ayah.active_lens.block_label}
                </span>
              )}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-stone-800 dark:text-stone-200">
              {ayah.active_lens.commentary}
            </p>
            {ayah.active_lens.highlights.length > 0 && (
              <ul className="mt-2.5 space-y-1 text-xs text-stone-600 dark:text-stone-400">
                {ayah.active_lens.highlights.map((h, i) => (
                  <li key={i}>• {h}</li>
                ))}
              </ul>
            )}
          </div>

          {isCompared && (
            <div
              data-testid={`tefsir-alternate-lens-${ayah.ref}`}
              className="rounded-md border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#131210] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300">
                  {isRevelation ? 'Kitap Sırasına Göre Bağlam' : 'İniş Sırasına Göre Bağlam'}
                </h4>
                {ayah.alternate_lens.block_label && (
                  <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                    {ayah.alternate_lens.block_label}
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                {ayah.alternate_lens.commentary}
              </p>
              {ayah.alternate_lens.highlights.length > 0 && (
                <ul className="mt-2.5 space-y-1 text-xs text-stone-500 dark:text-stone-400">
                  {ayah.alternate_lens.highlights.map((h, i) => (
                    <li key={i}>• {h}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 3. Single-Core Root Mechanisms, Proper Names & Furûk / Structural Notes */}
      {(ayah.kok_analizi.length > 0 ||
        ayah.ayni_ayet_furuk.length > 0 ||
        properNamesInAyah.length > 0 ||
        filteredStructuralElements.length > 0) && (
        <section className="mt-6 border-t border-stone-100 dark:border-stone-800/80 pt-5">
          {ayah.kok_analizi.length > 0 && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[11px] font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                  Ayetteki Kök Kelimeler ({ayah.kok_analizi.length})
                </h3>
                {ayah.kok_analizi.length > 4 && (
                  <button
                    type="button"
                    onClick={onToggleExpandRoots}
                    className="text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline"
                  >
                    {rootsExpanded
                      ? 'Daha az kök göster'
                      : `Tüm ${ayah.kok_analizi.length} kökü göster`}
                  </button>
                )}
              </div>

              <dl className="mt-3 divide-y divide-stone-100 dark:divide-stone-800/80">
                {visibleRoots.map((root) => (
                  <div key={root.root} className="py-3 first:pt-1 last:pb-0">
                    <dt className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span
                          dir="rtl"
                          lang="ar"
                          className="font-arabic text-lg font-semibold whitespace-nowrap text-stone-950 dark:text-stone-50"
                        >
                          {root.root}
                        </span>
                        <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                          {root.concept_name}
                        </span>
                        {root.target_word_uthmani && (
                          <span
                            dir="rtl"
                            lang="ar"
                            className="font-arabic text-sm text-stone-500 dark:text-stone-400"
                          >
                            ({root.target_word_uthmani})
                          </span>
                        )}
                        {isRevelation && root.ilk_inis && (
                          <span
                            className={`text-[11px] font-medium ${
                              root.ilk_inis.is_this_ayah
                                ? 'text-[#78350F] dark:text-[#E5A95C]'
                                : 'text-stone-500 dark:text-stone-400'
                            }`}
                          >
                            {root.ilk_inis.is_this_ayah
                              ? '· İniş tarihinde ilk kez burada açılıyor'
                              : `· İlk iniş: ${root.ilk_inis.surah_name} ${root.ilk_inis.ref} (#${root.ilk_inis.revelation_rank})`}
                          </span>
                        )}
                      </div>

                      {root.slug && (
                        <button
                          type="button"
                          onClick={() => onSelectRoot(root.slug!)}
                          className="text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline shrink-0"
                        >
                          Kök Dosyası →
                        </button>
                      )}
                    </dt>

                    <dd className="mt-1.5 space-y-1 text-xs sm:text-[13px] leading-relaxed text-stone-700 dark:text-stone-300">
                      <p>
                        <span className="font-semibold text-stone-900 dark:text-stone-100">
                          Temel anlamı:{' '}
                        </span>
                        {root.somut_kok}
                      </p>
                      {root.tek_cekirdek !== root.somut_kok && (
                        <p>
                          <span className="font-semibold text-stone-900 dark:text-stone-100">
                            Genel karşılığı:{' '}
                          </span>
                          {root.tek_cekirdek}
                        </p>
                      )}
                      {root.ayetteki_rolu &&
                        root.ayetteki_rolu !== root.tek_cekirdek &&
                        root.ayetteki_rolu !== root.somut_kok && (
                          <p>
                            <span className="font-semibold text-stone-900 dark:text-stone-100">
                              Bu ayette:{' '}
                            </span>
                            {root.ayetteki_rolu}
                          </p>
                        )}
                      {root.zit_kokler.length > 0 && (
                        <p className="text-stone-600 dark:text-stone-400">
                          <span className="font-semibold text-stone-800 dark:text-stone-200">
                            Karşıt kavram:{' '}
                          </span>
                          {root.zit_kokler.map((opp, idx) => (
                            <React.Fragment key={opp.root}>
                              {idx > 0 && ' · '}
                              {opp.slug ? (
                                <button
                                  type="button"
                                  onClick={() => onSelectRoot(opp.slug!)}
                                  className="underline decoration-stone-300 dark:decoration-stone-700 underline-offset-2 hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7]"
                                >
                                  {opp.concept_name ? `${opp.concept_name} (${opp.root})` : opp.root}
                                </button>
                              ) : (
                                <span>
                                  {opp.concept_name ? `${opp.concept_name} (${opp.root})` : opp.root}
                                </span>
                              )}
                            </React.Fragment>
                          ))}
                        </p>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          )}

          {/* Same-Ayah Distinctions */}
          {ayah.ayni_ayet_furuk.length > 0 && (
            <div
              className={
                ayah.kok_analizi.length > 0
                  ? 'mt-4 border-t border-stone-100 dark:border-stone-800/80 pt-3.5'
                  : ''
              }
            >
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                <Scale className="h-3.5 w-3.5" />
                <span>Yakın Kavramlar Arasındaki Fark</span>
              </div>
              <div className="mt-2 space-y-2">
                {ayah.ayni_ayet_furuk.map((f, i) => (
                  <p
                    key={i}
                    className="text-xs sm:text-[13px] leading-relaxed text-stone-700 dark:text-stone-300"
                  >
                    <span className="font-semibold text-stone-900 dark:text-stone-100">
                      {f.pair_label}:{' '}
                    </span>
                    {f.explanation}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Dedicated Proper Names Information Panel */}
          {properNamesInAyah.length > 0 && (
            <div
              data-testid={`tefsir-proper-names-${ayah.ref}`}
              className={
                ayah.kok_analizi.length > 0 || ayah.ayni_ayet_furuk.length > 0
                  ? 'mt-4 border-t border-stone-100 dark:border-stone-800/80 pt-3.5'
                  : ''
              }
            >
              <ProperNameInfoPanel names={properNamesInAyah} />
            </div>
          )}

          {/* Structural Elements (Prepositions, Logical Particles) */}
          {filteredStructuralElements.length > 0 && (
            <div
              className={
                ayah.kok_analizi.length > 0 ||
                ayah.ayni_ayet_furuk.length > 0 ||
                properNamesInAyah.length > 0
                  ? 'mt-4 border-t border-stone-100 dark:border-stone-800/80 pt-3.5'
                  : ''
              }
            >
              <h4 className="text-[11px] font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                {properNamesInAyah.length > 0 ? 'Yapısal Edatlar ve Öğeler' : 'Edatlar ve Özel İsimler'}
              </h4>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {filteredStructuralElements.map((el, i) => (
                  <div
                    key={`${el.word}-${i}`}
                    className="text-xs leading-relaxed text-stone-700 dark:text-stone-300"
                  >
                    <span
                      dir="rtl"
                      lang="ar"
                      className="font-arabic text-base font-semibold text-stone-900 dark:text-stone-100"
                    >
                      {el.word}
                    </span>{' '}
                    <span className="text-stone-500 dark:text-stone-400">({el.category}):</span>{' '}
                    {el.explanation}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* 4. Related Cross-Ayah Proofs */}
      {ayah.dogrulama_ayetleri.length > 0 && (
        <section className="mt-6 border-t border-stone-100 dark:border-stone-800/80 pt-5">
          <h3 className="text-[11px] font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
            İlgili Diğer Ayetler
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
            {ayah.dogrulama_ayetleri.map((proof) => {
              const targetAyahNum = Number.parseInt(proof.ref.split(':')[1] ?? '1', 10) || 1;
              return (
                <div
                  key={`${proof.kind}-${proof.ref}-${proof.root_arabic}`}
                  className="rounded-md border border-stone-200/90 dark:border-stone-800 bg-[#F9F7F2]/80 dark:bg-[#151311] p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      {proof.chronology_label}
                    </span>
                    <button
                      type="button"
                      onClick={() => onJumpToCrossRef(proof.surah, targetAyahNum)}
                      className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline"
                    >
                      <span>
                        {proof.surah_name} {proof.ref}
                      </span>
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                  <p className="mt-2 font-serif text-sm leading-relaxed text-stone-900 dark:text-stone-100">
                    “<ProperNameText text={proof.meal_turkish} />”
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                    {proof.reason}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
};
