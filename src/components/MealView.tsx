import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  Grid,
  Layers,
  NotebookPen,
  Pause,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import { FormattedText } from './FormattedText';
import { ProperNameText } from './ProperNameText';
import { TermHint } from './TermHint';
import { AyahStudyNoteCard } from './AyahStudyNoteCard';
import { MealGlossaryPanel } from './MealGlossaryPanel';
import { MealAudioBar, MealAudioFloatingDock } from './MealAudioControls';
import {
  MealExportToggleButton,
  MealJsonExportDrawer,
  ReadingProgressStrip,
} from './ReadingProgressPanel';
import { useMealAudioPlayer } from '../hooks/useMealAudioPlayer';
import { getAyahStudyNote } from '../lib/ayahStudyNotes';
import { SURAH_NAMES } from '../lib/corpusParser';
import {
  filterMealSurahs,
  filterSurahAyahs,
  getAdjacentSurah,
} from '../lib/mealHelpers';
import {
  formatSurahOptionLabel,
  getRevelationRank,
  MEAL_SURAH_ORDER_STORAGE_KEY,
  parseStoredSurahOrder,
  sortMealSurahs,
  type MealSurahOrder,
} from '../lib/revelationOrder';
import { isQuranicPauseMark } from '../lib/studyHelpers';
import {
  computeOverallReadingStats,
  computeSurahReadingStats,
  findNextUnreadPosition,
  formatShortTurkishDate,
  type ReadingProgressState,
  type StudyNote,
} from '../lib/studyNotes';
import type {
  MealReadFilterMode,
  MealSelectedWordSnapshot,
  NavOriginHint,
} from '../lib/navHistory';
import type { MealWordInfo } from '../lib/wordLookup';
import type {
  MealOverviewResponse,
  MealSearchHit,
  MealSurahDetail,
  MealSurahSummary,
} from '../types/corpus';

export type MealSubTab = 'reader' | 'search' | 'glossary' | 'notes';

// Module-level cache so returning via Back restores the exact surah, search hits, word card & ayah immediately with zero skeleton flash
let cachedMealOverview: MealOverviewResponse | null = null;
const cachedMealSurahMap = new Map<number, MealSurahDetail>();
const cachedMealSearchMap = new Map<string, { items: MealSearchHit[]; total: number }>();
const cachedMealWordsMap = new Map<string, MealWordInfo[]>();

interface MealViewProps {
  simpleMode?: boolean;
  notesPanel?: React.ReactNode;
  selectedSurah?: number;
  onSelectedSurahChange?: (surah: number) => void;
  subTab?: MealSubTab;
  onSubTabChange?: (tab: MealSubTab) => void;
  ayahPage?: number;
  onAyahPageChange?: (page: number) => void;
  inSurahQuery?: string;
  onInSurahQueryChange?: (q: string) => void;
  showAllAyahs?: boolean;
  onShowAllAyahsChange?: (showAll: boolean) => void;
  readFilter?: MealReadFilterMode;
  onReadFilterChange?: (filter: MealReadFilterMode) => void;
  globalQuery?: string;
  onGlobalQueryChange?: (q: string) => void;
  selectedWord?: MealSelectedWordSnapshot | null;
  onSelectedWordChange?: (word: MealSelectedWordSnapshot | null) => void;
  restoredAnchorTestId?: string | null;
  jumpTargetRef?: string | null;
  onClearJumpTarget?: () => void;
  notes: StudyNote[];
  readingProgress: ReadingProgressState;
  onToggleReadAyah: (surah: number, ayah: number, surahName?: string) => void;
  onSetSurahReadStatus: (
    surah: number,
    ayahCount: number,
    markAsRead: boolean,
    surahName?: string
  ) => void;
  onBookmarkAyah: (surah: number, ayah: number, surahName?: string) => void;
  onQuickCreateNote: (input: {
    title: string;
    content: string;
    ayahRef?: string | null;
    tags?: string;
  }) => void;
  onDeleteNote: (id: string) => void;
  onOpenNotes: () => void;
  onSelectRoot: (slug: string, origin?: NavOriginHint) => void;
  onOpenAyahWorkbench: (ref: string, origin?: NavOriginHint) => void;
  onOpenTefsir?: (surah: number, ayah: number, origin?: NavOriginHint) => void;
  onJumpToAyah?: (surah: number, ayah: number, origin?: NavOriginHint) => void;
}

const AYAHS_PER_PAGE = 25;

export const MealView: React.FC<MealViewProps> = ({
  simpleMode = false,
  notesPanel,
  selectedSurah: controlledSurah,
  onSelectedSurahChange,
  subTab: controlledSubTab,
  onSubTabChange,
  ayahPage: controlledAyahPage,
  onAyahPageChange,
  inSurahQuery: controlledInSurahQuery,
  onInSurahQueryChange,
  showAllAyahs: controlledShowAllAyahs,
  onShowAllAyahsChange,
  readFilter: controlledReadFilter,
  onReadFilterChange,
  globalQuery: controlledGlobalQuery,
  onGlobalQueryChange,
  selectedWord: controlledSelectedWord,
  onSelectedWordChange,
  restoredAnchorTestId,
  jumpTargetRef,
  onClearJumpTarget,
  notes,
  readingProgress,
  onToggleReadAyah,
  onSetSurahReadStatus,
  onBookmarkAyah,
  onQuickCreateNote,
  onDeleteNote,
  onOpenNotes,
  onSelectRoot,
  onOpenAyahWorkbench,
  onOpenTefsir,
  onJumpToAyah,
}) => {
  const initialSurahNum = controlledSurah ?? 1;
  const [localSubTab, setLocalSubTab] = useState<MealSubTab>('reader');
  const [overview, setOverview] = useState<MealOverviewResponse | null>(() => cachedMealOverview);
  const [localSurah, setLocalSurah] = useState<number>(initialSurahNum);
  const [surahDetail, setSurahDetail] = useState<MealSurahDetail | null>(
    () => cachedMealSurahMap.get(initialSurahNum) ?? null
  );
  const [loading, setLoading] = useState<boolean>(() => !cachedMealOverview);
  const [detailLoading, setDetailLoading] = useState<boolean>(
    () => !cachedMealSurahMap.has(initialSurahNum)
  );
  const [error, setError] = useState<string | null>(null);

  const [scriptMode, setScriptMode] = useState<'uthmani' | 'rasm'>('uthmani');
  const [showAllAudits, setShowAllAudits] = useState(false);
  const [expandedRefs, setExpandedRefs] = useState<Record<string, boolean>>({});
  const [showSurahIndex, setShowSurahIndex] = useState(false);
  const [showExportDrawer, setShowExportDrawer] = useState(false);
  const [showResearchTools, setShowResearchTools] = useState(false);
  const [showSurahNotes, setShowSurahNotes] = useState(false);
  const [surahOrder, setSurahOrder] = useState<MealSurahOrder>(() => {
    if (typeof window === 'undefined') return 'mushaf';
    try {
      return parseStoredSurahOrder(window.localStorage.getItem(MEAL_SURAH_ORDER_STORAGE_KEY));
    } catch {
      return 'mushaf';
    }
  });
  const [surahIndexQuery, setSurahIndexQuery] = useState('');
  const [showAllBlocks, setShowAllBlocks] = useState(false);

  // In-surah ayah filtering & pagination
  const [localInSurahQuery, setLocalInSurahQuery] = useState('');
  const [localAyahPage, setLocalAyahPage] = useState(1);
  const [localShowAllAyahs, setLocalShowAllAyahs] = useState(false);
  const [localReadFilter, setLocalReadFilter] = useState<MealReadFilterMode>('all');

  // Inline quick-note drawer per ayah + jump highlight
  const [openNoteRef, setOpenNoteRef] = useState<string | null>(null);
  const [quickNoteTitle, setQuickNoteTitle] = useState('');
  const [quickNoteContent, setQuickNoteContent] = useState('');
  const [quickNoteTags, setQuickNoteTags] = useState('');
  const [highlightedJumpRef, setHighlightedJumpRef] = useState<string | null>(null);
  const [pendingScrollRef, setPendingScrollRef] = useState<string | null>(null);

  // Interactive Arabic word lookup cache & selection
  const [wordCache, setWordCache] = useState<Record<string, MealWordInfo[]>>({});
  const [wordLoadingRef, setWordLoadingRef] = useState<string | null>(null);
  const [wordError, setWordError] = useState<string | null>(null);
  const [localSelectedWord, setLocalSelectedWord] = useState<MealSelectedWordSnapshot | null>(null);

  const selectedWord =
    controlledSelectedWord !== undefined ? controlledSelectedWord : localSelectedWord;
  const setSelectedWord = (next: MealSelectedWordSnapshot | null) => {
    setLocalSelectedWord(next);
    onSelectedWordChange?.(next);
  };

  const subTab = controlledSubTab ?? localSubTab;
  const setSubTab = (next: MealSubTab) => {
    setLocalSubTab(next);
    onSubTabChange?.(next);
  };

  const selectedSurah = controlledSurah ?? localSurah;
  const setSelectedSurah = (next: number) => {
    setLocalSurah(next);
    onSelectedSurahChange?.(next);
  };

  const inSurahQuery = controlledInSurahQuery ?? localInSurahQuery;
  const setInSurahQuery = (next: string) => {
    setLocalInSurahQuery(next);
    onInSurahQueryChange?.(next);
  };

  const ayahPage = controlledAyahPage ?? localAyahPage;
  const setAyahPage = (next: number | ((prev: number) => number)) => {
    const resolved = typeof next === 'function' ? next(ayahPage) : next;
    setLocalAyahPage(resolved);
    onAyahPageChange?.(resolved);
  };

  const showAllAyahs = controlledShowAllAyahs ?? localShowAllAyahs;
  const setShowAllAyahs = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === 'function' ? next(showAllAyahs) : next;
    setLocalShowAllAyahs(resolved);
    onShowAllAyahsChange?.(resolved);
  };

  const readFilter = controlledReadFilter ?? localReadFilter;
  const setReadFilter = (next: MealReadFilterMode) => {
    setLocalReadFilter(next);
    onReadFilterChange?.(next);
  };

  // Global Phase 2 Meal search state
  const [localGlobalQuery, setLocalGlobalQuery] = useState('');
  const globalQuery = controlledGlobalQuery ?? localGlobalQuery;
  const setGlobalQuery = (next: string) => {
    setLocalGlobalQuery(next);
    onGlobalQueryChange?.(next);
  };
  const [debouncedGlobalQuery, setDebouncedGlobalQuery] = useState(globalQuery);
  const [globalResults, setGlobalResults] = useState<{ items: MealSearchHit[]; total: number } | null>(
    () => cachedMealSearchMap.get(globalQuery) ?? null
  );
  const [globalLoading, setGlobalLoading] = useState(false);

  useEffect(() => {
    if (simpleMode) {
      setScriptMode('uthmani');
      setShowAllAudits(false);
    }
  }, [simpleMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(MEAL_SURAH_ORDER_STORAGE_KEY, surahOrder);
    } catch {
      // ignore storage errors
    }
  }, [surahOrder]);

  useEffect(() => {
    if (cachedMealOverview) {
      setOverview(cachedMealOverview);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch('/api/meal')
      .then(async (res) => {
        if (!res.ok) throw new Error('Türkçe çeviri dizini yüklenemedi.');
        return res.json() as Promise<MealOverviewResponse>;
      })
      .then((json) => {
        if (cancelled) return;
        cachedMealOverview = json;
        setOverview(json);
        if (json.surahs.length > 0 && !json.surahs.some((s) => s.surah === selectedSurah)) {
          setSelectedSurah(json.surahs[0].surah);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Bağlantı hatası.');
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!overview || overview.surahs.length === 0) return;
    const cached = cachedMealSurahMap.get(selectedSurah);
    if (cached) {
      setSurahDetail(cached);
      setDetailLoading(false);
      return;
    }
    let cancelled = false;
    setDetailLoading(true);
    setError(null);

    fetch(`/api/meal/${selectedSurah}`)
      .then(async (res) => {
        if (!res.ok) throw new Error('Sure meali yüklenemedi.');
        return res.json() as Promise<MealSurahDetail>;
      })
      .then((json) => {
        if (cancelled) return;
        cachedMealSurahMap.set(selectedSurah, json);
        setSurahDetail(json);
        setShowAllBlocks(false);
        setDetailLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Sure meali alınamadı.');
        setDetailLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [overview, selectedSurah]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedGlobalQuery(globalQuery);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [globalQuery]);

  useEffect(() => {
    if (subTab !== 'search') return;
    const cached = cachedMealSearchMap.get(debouncedGlobalQuery);
    if (cached) {
      setGlobalResults(cached);
      setGlobalLoading(false);
      return;
    }
    let cancelled = false;
    setGlobalLoading(true);

    fetch(`/api/meal/search?q=${encodeURIComponent(debouncedGlobalQuery)}&limit=50`)
      .then(async (res) => {
        if (!res.ok) throw new Error('Meal araması başarısız oldu.');
        return res.json() as Promise<{ items: MealSearchHit[]; total: number }>;
      })
      .then((json) => {
        if (!cancelled) {
          if (cachedMealSearchMap.size >= 25) {
            const oldestKey = cachedMealSearchMap.keys().next().value;
            if (oldestKey !== undefined) cachedMealSearchMap.delete(oldestKey);
          }
          cachedMealSearchMap.set(debouncedGlobalQuery, json);
          setGlobalResults(json);
          setGlobalLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setGlobalLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [subTab, debouncedGlobalQuery]);

  const completedMap = useMemo(() => {
    const map = new Map<number, MealSurahSummary>();
    for (const s of overview?.surahs ?? []) {
      map.set(s.surah, s);
    }
    return map;
  }, [overview]);

  const orderedSurahs = useMemo(
    () => sortMealSurahs(overview?.surahs ?? [], surahOrder),
    [overview, surahOrder]
  );

  const orderedSurahNumbers = useMemo(
    () => orderedSurahs.map((s) => s.surah),
    [orderedSurahs]
  );

  const filteredIndexSurahs = useMemo(
    () => filterMealSurahs(orderedSurahs, surahIndexQuery, surahOrder),
    [orderedSurahs, surahIndexQuery, surahOrder]
  );

  const prevSurah = useMemo(
    () => getAdjacentSurah(orderedSurahs, selectedSurah, 'prev'),
    [orderedSurahs, selectedSurah]
  );
  const nextSurah = useMemo(
    () => getAdjacentSurah(orderedSurahs, selectedSurah, 'next'),
    [orderedSurahs, selectedSurah]
  );

  const filteredAyahs = useMemo(() => {
    const base = filterSurahAyahs(surahDetail?.ayahs ?? [], inSurahQuery);
    if (readFilter === 'all') return base;
    return base.filter((a) => {
      const isRead = Boolean(readingProgress.readAyahs[a.ref]);
      return readFilter === 'read' ? isRead : !isRead;
    });
  }, [surahDetail, inSurahQuery, readFilter, readingProgress.readAyahs]);

  const notesByAyahRef = useMemo(() => {
    const map = new Map<string, StudyNote[]>();
    for (const n of notes) {
      if (!n.ayahRef) continue;
      const list = map.get(n.ayahRef) ?? [];
      list.push(n);
      map.set(n.ayahRef, list);
    }
    return map;
  }, [notes]);

  const overallReadingStats = useMemo(
    () => computeOverallReadingStats(readingProgress.readAyahs, overview?.surahs ?? []),
    [readingProgress.readAyahs, overview]
  );

  const activeSurahReadingStats = useMemo(
    () =>
      computeSurahReadingStats(
        readingProgress.readAyahs,
        surahDetail?.surah ?? selectedSurah,
        surahDetail?.ayah_count ?? completedMap.get(selectedSurah)?.ayah_count ?? 0
      ),
    [readingProgress.readAyahs, surahDetail, selectedSurah, completedMap]
  );

  const nextUnreadPosition = useMemo(
    () =>
      findNextUnreadPosition(
        readingProgress.readAyahs,
        orderedSurahs,
        readingProgress.lastRead
          ? { surah: readingProgress.lastRead.surah, ayah: readingProgress.lastRead.ayah }
          : null,
        true
      ),
    [readingProgress.readAyahs, readingProgress.lastRead, orderedSurahs]
  );

  const totalAyahPages = Math.max(1, Math.ceil(filteredAyahs.length / AYAHS_PER_PAGE));
  const safeAyahPage = Math.min(ayahPage, totalAyahPages);
  const visibleAyahs = useMemo(() => {
    if (showAllAyahs || filteredAyahs.length <= AYAHS_PER_PAGE) return filteredAyahs;
    const start = (safeAyahPage - 1) * AYAHS_PER_PAGE;
    return filteredAyahs.slice(start, start + AYAHS_PER_PAGE);
  }, [filteredAyahs, showAllAyahs, safeAyahPage]);

  const handleChangeSurahOrder = (nextOrder: MealSurahOrder) => {
    if (nextOrder === surahOrder) return;
    setSurahOrder(nextOrder);
    // If sitting at the default opening surah of the previous order, move smoothly to the opening surah of the new order
    if (!inSurahQuery && ayahPage === 1) {
      if (nextOrder === 'revelation' && selectedSurah === 1) {
        setSelectedSurah(96);
      } else if (nextOrder === 'mushaf' && selectedSurah === 96) {
        setSelectedSurah(1);
      }
    }
  };

  const selectSurahClean = (surahNum: number, jumpAyahFilter = '') => {
    setSelectedSurah(surahNum);
    setInSurahQuery(jumpAyahFilter);
    setReadFilter('all');
    setAyahPage(1);
    setShowAllAyahs(false);
    setShowSurahIndex(false);
    setSelectedWord(null);
    setSubTab('reader');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const jumpToExactAyah = (targetSurah: number, targetAyah: number) => {
    const ref = `${targetSurah}:${targetAyah}`;
    setSubTab('reader');
    setInSurahQuery('');
    setReadFilter('all');
    setShowSurahIndex(false);
    setShowExportDrawer(false);
    setSelectedWord(null);
    if (targetSurah !== selectedSurah) {
      setSelectedSurah(targetSurah);
    }
    const targetPage = Math.max(1, Math.ceil(targetAyah / AYAHS_PER_PAGE));
    setShowAllAyahs(false);
    setAyahPage(targetPage);
    setHighlightedJumpRef(ref);
    setPendingScrollRef(ref);
  };

  // Handle external jump requests (e.g. clicking an ayah ref from Notlar or Resume button)
  useEffect(() => {
    if (!jumpTargetRef) return;
    const parts = jumpTargetRef.split(':');
    const s = Number.parseInt(parts[0] ?? '', 10);
    const a = Number.parseInt(parts[1] ?? '1', 10) || 1;
    if (Number.isInteger(s) && s >= 1 && s <= 114) {
      jumpToExactAyah(s, a);
    }
    onClearJumpTarget?.();
  }, [jumpTargetRef]);

  // Clear any pending forward-jump scroll when Back restores an anchor
  useEffect(() => {
    if (restoredAnchorTestId) {
      setPendingScrollRef(null);
      setHighlightedJumpRef(null);
    }
  }, [restoredAnchorTestId]);

  // Immediately scroll to jumped ayah once its surah & page are mounted
  useEffect(() => {
    if (!pendingScrollRef || detailLoading || !surahDetail) return;
    const [targetSurahStr] = pendingScrollRef.split(':');
    if (Number.parseInt(targetSurahStr, 10) !== surahDetail.surah) return;

    const timer = window.setTimeout(() => {
      const el = document.querySelector(`[data-testid="meal-ayah-${pendingScrollRef}"]`);
      if (el instanceof HTMLElement) {
        el.scrollIntoView({ behavior: 'instant', block: 'center' });
        setPendingScrollRef(null);
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [pendingScrollRef, detailLoading, surahDetail, safeAyahPage]);

  const handleDownloadSingleAyahJson = (ayah: MealSurahDetail['ayahs'][number]) => {
    const payload = {
      format: 'tabula-rasa-single-ayah-meal',
      version: surahDetail?.version ?? '3.0',
      exportedAt: new Date().toISOString(),
      surah: ayah.surah,
      surah_name: surahDetail?.name ?? SURAH_NAMES[ayah.surah] ?? `Sure ${ayah.surah}`,
      arabic_name: surahDetail?.arabic_name ?? '',
      ayah,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tabula-rasa-ayet-${ayah.surah}-${ayah.ayah}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const audioPlayer = useMealAudioPlayer({
    currentSurahDetail: surahDetail,
    orderedSurahNumbers,
    onSyncSurahAndAyah: (targetSurah, targetAyah) => {
      if (targetSurah !== selectedSurah) {
        setSelectedSurah(targetSurah);
        setInSurahQuery('');
        setShowAllAyahs(false);
        setSelectedWord(null);
      }
      if (inSurahQuery) {
        setInSurahQuery('');
      }
      const targetPage = Math.max(1, Math.ceil(targetAyah / AYAHS_PER_PAGE));
      if (!showAllAyahs && targetPage !== ayahPage) {
        setAyahPage(targetPage);
      }
      if (subTab !== 'reader') {
        setSubTab('reader');
      }
    },
  });

  // Smoothly scroll the currently narrated ayah card into view
  useEffect(() => {
    const activeRef = audioPlayer.track?.ref;
    if (!activeRef || audioPlayer.status === 'idle' || audioPlayer.status === 'error') return;
    const timer = window.setTimeout(() => {
      const el = document.querySelector(`[data-testid="meal-ayah-${activeRef}"]`);
      if (el instanceof HTMLElement) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [audioPlayer.track?.ref, audioPlayer.status, surahDetail?.surah, safeAyahPage]);

  const toggleAuditRef = (ref: string) => {
    setExpandedRefs((prev) => ({ ...prev, [ref]: !prev[ref] }));
  };

  const isAuditOpen = (ref: string) => showAllAudits || Boolean(expandedRefs[ref]);

  // Ensure restored selectedWord (e.g. after Back navigation) hydrates word info immediately
  useEffect(() => {
    const ref = selectedWord?.ref;
    if (!ref) return;
    const cached = cachedMealWordsMap.get(ref);
    if (cached) {
      if (!wordCache[ref]) {
        setWordCache((prev) => ({ ...prev, [ref]: cached }));
      }
      return;
    }
    if (wordCache[ref]) return;

    let cancelled = false;
    setWordLoadingRef(ref);
    setWordError(null);
    fetch(`/api/ayahs/words?ref=${encodeURIComponent(ref)}`)
      .then(async (res) => {
        const json = (await res.json()) as { ref?: string; words?: MealWordInfo[]; error?: string };
        if (!res.ok || !Array.isArray(json.words)) {
          throw new Error(json.error || 'Kelime anlamı yüklenemedi.');
        }
        return json.words;
      })
      .then((words) => {
        if (cancelled) return;
        cachedMealWordsMap.set(ref, words);
        setWordCache((prev) => ({ ...prev, [ref]: words }));
      })
      .catch((err) => {
        if (!cancelled) {
          setWordError(err instanceof Error ? err.message : 'Kelime bilgisi alınamadı.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setWordLoadingRef((curr) => (curr === ref ? null : curr));
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedWord?.ref]);

  const handleInspectArabicWord = async (ref: string, index: number, rawText: string) => {
    if (selectedWord && selectedWord.ref === ref && selectedWord.index === index) {
      setSelectedWord(null);
      return;
    }
    setSelectedWord({ ref, index, rawText });
    setWordError(null);

    const cached = wordCache[ref] ?? cachedMealWordsMap.get(ref);
    if (cached) {
      if (!wordCache[ref]) {
        setWordCache((prev) => ({ ...prev, [ref]: cached }));
      }
      return;
    }

    setWordLoadingRef(ref);
    try {
      const res = await fetch(`/api/ayahs/words?ref=${encodeURIComponent(ref)}`);
      const json = (await res.json()) as { ref?: string; words?: MealWordInfo[]; error?: string };
      if (!res.ok || !Array.isArray(json.words)) {
        throw new Error(json.error || 'Kelime anlamı yüklenemedi.');
      }
      cachedMealWordsMap.set(ref, json.words);
      setWordCache((prev) => ({ ...prev, [ref]: json.words! }));
    } catch (err) {
      setWordError(err instanceof Error ? err.message : 'Kelime bilgisi alınamadı.');
    } finally {
      setWordLoadingRef((curr) => (curr === ref ? null : curr));
    }
  };

  const renderInteractiveArabicAyah = (
    ref: string,
    arabicUthmani: string,
    arabicRasm: string,
    textSizeClass: string
  ) => {
    const uthmaniParts = arabicUthmani.trim().split(/\s+/).filter(Boolean);
    const rasmParts = arabicRasm.trim().split(/\s+/).filter(Boolean);
    let nonPauseIdx = 0;

    const isSelectedAyah = selectedWord?.ref === ref;
    const cachedWords = wordCache[ref] ?? cachedMealWordsMap.get(ref);
    const activeWordInfo =
      isSelectedAyah && cachedWords
        ? cachedWords.find((w) => w.index === selectedWord.index) ?? null
        : null;
    const isWordLoading = isSelectedAyah && wordLoadingRef === ref && !activeWordInfo;
    const wordCardOrigin: NavOriginHint = {
      anchorTestId: subTab === 'search' ? `meal-search-hit-${ref}` : `meal-ayah-${ref}`,
      ayahRef: ref,
      mealSelectedWord: selectedWord,
    };
    const handleWordCardJumpToAyah = (targetSurah: number, targetAyah: number) => {
      if (onJumpToAyah) {
        onJumpToAyah(targetSurah, targetAyah, wordCardOrigin);
      } else {
        jumpToExactAyah(targetSurah, targetAyah);
      }
    };

    return (
      <div className="mt-4">
        <div
          dir="rtl"
          lang="ar"
          aria-label={`${ref} ayetinin tıklanabilir Arapça metni`}
          className={`flex flex-wrap items-baseline justify-start gap-x-1.5 gap-y-2 font-arabic ${textSizeClass} leading-[1.9] text-right text-stone-950 dark:text-stone-50`}
        >
          {uthmaniParts.map((tok, idx) => {
            if (isQuranicPauseMark(tok)) {
              return (
                <span
                  key={`${ref}-p-${idx}`}
                  className="text-stone-400 dark:text-stone-500 select-none px-0.5 text-[0.75em]"
                >
                  {tok}
                </span>
              );
            }
            const displayWord =
              scriptMode === 'rasm' ? rasmParts[nonPauseIdx] ?? tok : tok;
            nonPauseIdx += 1;
            const isSelected = isSelectedAyah && selectedWord.index === idx;

            return (
              <button
                key={`${ref}-w-${idx}`}
                type="button"
                onClick={() => void handleInspectArabicWord(ref, idx, displayWord)}
                aria-pressed={isSelected}
                data-testid={`meal-word-${ref}-${idx}`}
                title="Kelime anlamını görmek için tıklayın"
                className={`rounded-md px-1.5 py-0.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7] ${
                  isSelected
                    ? 'bg-[#1E3A8A] dark:bg-[#2A4B8D] text-white dark:text-[#F4F1EA] dark:ring-1 dark:ring-[#7AA2F7]/60 shadow-xs'
                    : 'hover:bg-[#1E3A8A]/10 dark:hover:bg-[#7AA2F7]/15 hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7]'
                }`}
              >
                {displayWord}
              </button>
            );
          })}
        </div>

        {/* Inline Word Meaning Info Card */}
        {isSelectedAyah && (
          <div
            data-testid="meal-word-info-card"
            role="region"
            aria-label="Seçilen Arapça kelimenin anlam bilgisi"
            className="mt-3 rounded-lg border border-[#1E3A8A]/25 dark:border-[#7AA2F7]/35 bg-[#F9F7F2] dark:bg-[#181613] p-4 shadow-xs"
          >
            {isWordLoading ? (
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Kelime anlamı ve kök bilgisi yükleniyor...
              </p>
            ) : wordError ? (
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-red-700 dark:text-red-400">{wordError}</p>
                <button
                  type="button"
                  onClick={() => setSelectedWord(null)}
                  aria-label="Kelime bilgisini kapat"
                  className="rounded p-1 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : activeWordInfo ? (
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3 border-b border-stone-200/80 dark:border-stone-800 pb-2.5">
                  <div className="min-w-0">
                    <p
                      className={`text-[11px] font-semibold uppercase tracking-wider ${
                        activeWordInfo.kind === 'root'
                          ? 'text-[#1E3A8A] dark:text-[#7AA2F7]'
                          : 'text-[#854D0E] dark:text-[#F59E0B]'
                      }`}
                    >
                      {activeWordInfo.category_label}
                    </p>
                    <h4 className="mt-0.5 font-serif text-base font-semibold text-stone-950 dark:text-stone-50">
                      {activeWordInfo.title}
                    </h4>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right py-1">
                      <span
                        dir="rtl"
                        lang="ar"
                        className="font-arabic text-2xl font-bold leading-relaxed text-stone-950 dark:text-stone-50"
                      >
                        {activeWordInfo.word_uthmani}
                      </span>
                      {activeWordInfo.word_rasm &&
                        activeWordInfo.word_rasm !== activeWordInfo.word_uthmani && (
                          <span
                            dir="rtl"
                            lang="ar"
                            className="ml-2 font-arabic text-lg leading-relaxed text-[#854D0E] dark:text-[#F59E0B]"
                            title="Rasm-ı Osmânî iskeleti"
                          >
                            {activeWordInfo.word_rasm}
                          </span>
                        )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedWord(null)}
                      aria-label="Kelime bilgisini kapat"
                      data-testid="word-card-close-btn"
                      className="rounded p-1 text-stone-400 dark:text-stone-500 hover:bg-stone-200/60 dark:hover:bg-stone-800 hover:text-stone-800 dark:hover:text-stone-100 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                  <FormattedText
                    text={activeWordInfo.short_meaning}
                    onJumpToAyah={handleWordCardJumpToAyah}
                  />
                </p>

                {activeWordInfo.segments && activeWordInfo.segments.length > 1 && (
                  <div
                    data-testid="meal-word-morph-segments"
                    className="flex flex-wrap items-stretch gap-2 pt-0.5"
                  >
                    {activeWordInfo.segments.map((seg, segIdx) => (
                      <div
                        key={`${seg.role}-${segIdx}-${seg.pos}`}
                        className="flex items-center gap-2 rounded-md border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-[#1C1A17] px-2.5 py-1.5 text-xs"
                      >
                        <span
                          dir="rtl"
                          lang="ar"
                          className="font-arabic text-base font-bold text-[#854D0E] dark:text-[#F59E0B]"
                        >
                          {seg.arabic}
                        </span>
                        <div className="leading-tight">
                          <span className="block text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                            {seg.role === 'prefix'
                              ? 'Ön Ek'
                              : seg.role === 'suffix'
                                ? 'Son Ek'
                                : 'Gövde'}{' '}
                            · {seg.label}
                          </span>
                          <span className="text-[11px] text-stone-700 dark:text-stone-300">
                            {seg.meaning}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeWordInfo.detail_note && (
                  <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                    <FormattedText
                      text={activeWordInfo.detail_note}
                      onJumpToAyah={handleWordCardJumpToAyah}
                    />
                  </p>
                )}

                {activeWordInfo.literal_irab &&
                  activeWordInfo.literal_irab !== activeWordInfo.short_meaning && (
                    <p className="text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                      <span className="font-semibold text-stone-700 dark:text-stone-300">
                        İ&apos;rab:{' '}
                      </span>
                      <FormattedText
                        text={activeWordInfo.literal_irab}
                        onJumpToAyah={handleWordCardJumpToAyah}
                      />
                    </p>
                  )}

                {(!simpleMode || activeWordInfo.lemma || activeWordInfo.pos) && (
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    {!simpleMode && (
                      <div className="flex flex-wrap items-center gap-2">
                        {activeWordInfo.slug && (
                          <button
                            type="button"
                            data-testid="word-card-open-root"
                            onClick={() => onSelectRoot(activeWordInfo.slug!, wordCardOrigin)}
                            className="inline-flex items-center gap-1 rounded-md bg-stone-900 dark:bg-stone-100 px-3 py-1.5 text-xs font-semibold text-[#F9F7F2] dark:text-stone-950 hover:bg-[#1E3A8A] dark:hover:bg-[#3B68D4] dark:hover:text-white transition-colors"
                          >
                            Kök Dosyasına Git
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onOpenAyahWorkbench(ref, wordCardOrigin)}
                          className="inline-flex items-center gap-1 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-2.5 py-1.5 text-xs font-medium text-stone-700 dark:text-stone-300 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          Ayet Masasında İncele
                        </button>
                      </div>
                    )}
                    {(activeWordInfo.lemma || activeWordInfo.pos) && (
                      <span className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                        {[activeWordInfo.lemma, activeWordInfo.pos].filter(Boolean).join(' · ')}
                      </span>
                    )}
                  </div>
                )}
              </div>
            ) : null}
          </div>
        )}
      </div>
    );
  };

  // Upcoming surahs
  const pendingSurahNumbers = useMemo(() => {
    const arr: number[] = [];
    for (let i = 1; i <= 114; i += 1) {
      if (!completedMap.has(i)) arr.push(i);
    }
    return arr;
  }, [completedMap]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
      {/* Editorial Header */}
      <header className="pb-5 border-b border-stone-200 dark:border-stone-800">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-stone-950 dark:text-stone-50 sm:text-4xl">
              Türkçe Kur’an Çevirisi
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              {simpleMode
                ? '114 sure ve 6.236 ayeti sade bir ekranda okuyun, kaldığınız yerden devam edin, not alın ve sesli dinleyin.'
                : 'Kelime köklerine bağlı duru Türkçe Kur’an çevirisi. Her Arapça kelimeye tıklayıp köküne gidebilirsiniz.'}
            </p>
          </div>
        </div>

        {/* Sub-mode switcher + Surah Order Switch */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Türkçe Çeviri görünümleri"
            className="inline-flex items-center rounded-md border border-stone-200 dark:border-stone-800 bg-[#F2EFE8] dark:bg-[#24211D] p-1 max-w-full overflow-x-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'reader'}
              data-testid="meal-subtab-reader"
              onClick={() => setSubTab('reader')}
              className={`rounded px-2.5 sm:px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                subTab === 'reader'
                  ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50'
              }`}
            >
              Sureler
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'search'}
              data-testid="meal-subtab-search"
              onClick={() => setSubTab('search')}
              className={`rounded px-2.5 sm:px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                subTab === 'search'
                  ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50'
              }`}
            >
              Çeviride Ara
            </button>
            {simpleMode ? (
              <button
                type="button"
                role="tab"
                aria-selected={subTab === 'notes'}
                data-testid="meal-subtab-notes"
                onClick={() => setSubTab('notes')}
                className={`rounded px-2.5 sm:px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  subTab === 'notes'
                    ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50'
                }`}
              >
                Notlarım ({notes.length})
              </button>
            ) : (
              <button
                type="button"
                role="tab"
                aria-selected={subTab === 'glossary'}
                data-testid="meal-subtab-glossary"
                onClick={() => setSubTab('glossary')}
                className={`rounded px-2.5 sm:px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  subTab === 'glossary'
                    ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50'
                }`}
              >
                Kavram Karşılıkları
              </button>
            )}
          </div>

          {subTab === 'reader' && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                Sıralama:
              </span>
              <div
                role="group"
                aria-label="Sure sıralama düzeni"
                data-testid="meal-surah-order-switch"
                className="inline-flex items-center rounded-md border border-stone-200 dark:border-stone-800 bg-[#F2EFE8] dark:bg-[#24211D] p-1"
              >
                <button
                  type="button"
                  data-testid="meal-order-mushaf"
                  aria-pressed={surahOrder === 'mushaf'}
                  onClick={() => handleChangeSurahOrder('mushaf')}
                  title="Kitap sırası (1. Fâtiha → 114. Nâs)"
                  className={`rounded px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    surahOrder === 'mushaf'
                      ? 'bg-white dark:bg-[#1C1A17] text-[#1E3A8A] dark:text-[#7AA2F7] font-semibold shadow-xs'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50'
                  }`}
                >
                  Kitap Sırası
                </button>
                <button
                  type="button"
                  data-testid="meal-order-revelation"
                  aria-pressed={surahOrder === 'revelation'}
                  onClick={() => handleChangeSurahOrder('revelation')}
                  title="Klasik iniş (nüzûl) sıralaması (1. Alak → 114. Nasr)"
                  className={`rounded px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    surahOrder === 'revelation'
                      ? 'bg-white dark:bg-[#1C1A17] text-[#1E3A8A] dark:text-[#7AA2F7] font-semibold shadow-xs'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50'
                  }`}
                >
                  İniş Sırası
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {error && (
        <div
          role="alert"
          className="mt-6 rounded-md border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/50 p-4 text-sm text-red-800 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {loading ? (
        <div className="mt-8 space-y-4">
          <div className="h-24 rounded-lg bg-stone-200/50 dark:bg-stone-800/60" />
          <div className="h-64 rounded-lg bg-stone-200/40 dark:bg-stone-800/50" />
        </div>
      ) : subTab === 'notes' && simpleMode && notesPanel ? (
        <div className="mt-6">{notesPanel}</div>
      ) : subTab === 'glossary' && !simpleMode ? (
        <div className="mt-8">
          <MealGlossaryPanel
            onSelectRoot={onSelectRoot}
            onOpenAyahWorkbench={onOpenAyahWorkbench}
          />
        </div>
      ) : subTab === 'search' ? (
        /* Global Turkish Meal Search across all 6,236 sealed ayahs */
        <section aria-label="Türkçe Çeviride Arama" className="mt-8 space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-2xl">
              <label htmlFor="meal-global-search-input" className="sr-only">
                Türkçe çeviride ayet, kelime veya kök ara
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-stone-500"
              />
              <input
                id="meal-global-search-input"
                data-testid="meal-global-search-input"
                type="search"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Sure:Ayet (örn. 14:7), Türkçe kelime (örn. aydınlık, şükür) veya Arapça ara..."
                className="w-full rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] py-2.5 pl-10 pr-10 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
              {globalQuery && (
                <button
                  type="button"
                  aria-label="Aramayı temizle"
                  onClick={() => setGlobalQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-stone-400 dark:text-stone-500 hover:text-stone-700 dark:hover:text-stone-200"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <span className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
              {globalLoading
                ? 'Aranıyor...'
                : globalResults
                  ? debouncedGlobalQuery.trim()
                    ? `${globalResults.total.toLocaleString('tr-TR')} eşleşen ayet`
                    : 'Örnek ayetler'
                  : ''}
            </span>
          </div>

          {globalResults && globalResults.items.length === 0 ? (
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-10 text-center text-sm text-stone-600 dark:text-stone-400">
              &ldquo;{debouncedGlobalQuery}&rdquo; için tamamlanan{' '}
              {overview?.meta.completed_surahs_count ?? 0} surede eşleşen ayet
              bulunamadı.
            </div>
          ) : (
            <div className="space-y-4">
              {(globalResults?.items ?? []).map((hit) => (
                <article
                  key={hit.ref}
                  data-testid={`meal-search-hit-${hit.ref}`}
                  className={`rounded-lg border bg-white dark:bg-[#1C1A17] p-5 space-y-3 transition-colors ${
                    restoredAnchorTestId === `meal-search-hit-${hit.ref}`
                      ? 'border-[#1E3A8A] dark:border-[#7AA2F7] ring-1 ring-[#1E3A8A]/25 dark:ring-[#7AA2F7]/30'
                      : 'border-stone-200 dark:border-stone-800'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 dark:border-stone-800/70 pb-2.5">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-sm font-semibold text-[#1E3A8A] dark:text-[#7AA2F7] tabular-nums">
                        {hit.ref}
                      </span>
                      <span className="font-serif text-sm font-semibold text-stone-900 dark:text-stone-100">
                        {hit.surah_name} Suresi
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => selectSurahClean(hit.surah, String(hit.ayah))}
                        className="inline-flex items-center gap-1 rounded border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] px-2.5 py-1 text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7]"
                      >
                        Surede Aç
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                      {!simpleMode && (
                        <button
                          type="button"
                          onClick={() =>
                            onOpenAyahWorkbench(hit.ref, {
                              anchorTestId: `meal-search-hit-${hit.ref}`,
                              ayahRef: hit.ref,
                            })
                          }
                          className="inline-flex items-center gap-1 rounded border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] px-2.5 py-1 text-xs font-medium text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500"
                        >
                          <BookOpen className="h-3 w-3" />
                          Ayet Masası
                        </button>
                      )}
                    </div>
                  </div>
                  {renderInteractiveArabicAyah(
                    hit.ref,
                    hit.arabic_uthmani,
                    hit.rasm,
                    'text-2xl sm:text-3xl'
                  )}
                  <p className="font-serif text-base leading-relaxed text-stone-900 dark:text-stone-100">
                    <ProperNameText text={hit.meal_turkish} />
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      ) : overview && overview.surahs.length > 0 ? (
        <div className="mt-5 space-y-5">
          {/* Compact Scalable 114-Surah Navigation Bar */}
          <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-4 space-y-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              {/* Left: Prev / Select Dropdown / Next / Index Grid Toggle */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={!prevSurah}
                  onClick={() => prevSurah && selectSurahClean(prevSurah.surah)}
                  aria-label={prevSurah ? `Önceki sure: ${prevSurah.name}` : 'Önceki sure yok'}
                  className="inline-flex items-center gap-1 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-2.5 py-2 text-xs font-medium text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Önceki</span>
                </button>

                <label htmlFor="meal-surah-select" className="sr-only">
                  Sure seçin
                </label>
                <select
                  id="meal-surah-select"
                  data-testid="meal-surah-select"
                  value={selectedSurah}
                  onChange={(e) => selectSurahClean(Number(e.target.value))}
                  className="min-w-[210px] sm:min-w-[260px] rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] px-3 py-2 text-xs font-semibold text-stone-950 dark:text-stone-50 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
                >
                  {orderedSurahs.map((s) => (
                    <option key={s.surah} value={s.surah}>
                      {formatSurahOptionLabel(s, surahOrder)}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  disabled={!nextSurah}
                  onClick={() => nextSurah && selectSurahClean(nextSurah.surah)}
                  aria-label={nextSurah ? `Sonraki sure: ${nextSurah.name}` : 'Sonraki sure yok'}
                  className="inline-flex items-center gap-1 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-2.5 py-2 text-xs font-medium text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span className="hidden sm:inline">Sonraki</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => setShowSurahIndex((v) => !v)}
                  aria-expanded={showSurahIndex}
                  data-testid="meal-surah-index-btn"
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                    showSurahIndex
                      ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A] dark:bg-[#3B68D4] text-white'
                      : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] text-stone-800 dark:text-stone-200 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7]'
                  }`}
                >
                  <Grid className="h-3.5 w-3.5" />
                  Sure Dizini
                </button>
              </div>

              {/* Right: Clean collapsible Research Tools (Detailed) & JSON Export */}
              <div className="flex flex-wrap items-center gap-2">
                {!simpleMode && (
                  <button
                    type="button"
                    data-testid="meal-research-tools-btn"
                    aria-expanded={showResearchTools}
                    onClick={() => setShowResearchTools((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                      showResearchTools || scriptMode === 'rasm' || showAllAudits
                        ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A]/10 dark:bg-[#7AA2F7]/15 text-[#1E3A8A] dark:text-[#7AA2F7]'
                        : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] text-stone-700 dark:text-stone-300 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7]'
                    }`}
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    <span>İnceleme Araçları</span>
                    {(scriptMode === 'rasm' || showAllAudits) && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#1E3A8A] dark:bg-[#7AA2F7]"
                        aria-hidden="true"
                      />
                    )}
                    {showResearchTools ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>
                )}

                <MealExportToggleButton
                  open={showExportDrawer}
                  onToggle={() => {
                    setShowExportDrawer((v) => !v);
                    setShowSurahIndex(false);
                  }}
                />
              </div>
            </div>

            {/* Expandable Research Tools Bar (Detailed mode) */}
            {!simpleMode && showResearchTools && (
              <div
                data-testid="meal-research-tools-panel"
                className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200/80 dark:border-stone-800/80 pt-3"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <div
                    role="group"
                    aria-label="Arapça metin biçimi"
                    className="inline-flex items-center rounded-md border border-stone-200 dark:border-stone-800 bg-[#F2EFE8] dark:bg-[#24211D] p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setScriptMode('uthmani')}
                      className={`rounded px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                        scriptMode === 'uthmani'
                          ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                          : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50'
                      }`}
                    >
                      Harekeli Mushaf
                    </button>
                    <button
                      type="button"
                      onClick={() => setScriptMode('rasm')}
                      className={`rounded px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                        scriptMode === 'rasm'
                          ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                          : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50'
                      }`}
                    >
                      Rasm-ı Osmânî
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAllAudits((v) => !v)}
                    aria-pressed={showAllAudits}
                    data-testid="meal-toggle-all-audits"
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                      showAllAudits
                        ? 'border-[#854D0E] dark:border-[#F59E0B] bg-[#854D0E] dark:bg-[#B45309] text-white'
                        : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] text-stone-800 dark:text-stone-200 hover:border-stone-400 dark:hover:border-stone-500'
                    }`}
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {showAllAudits ? 'Çeviri Notlarını Gizle' : 'Çeviri Notlarını Aç'}
                  </button>
                </div>
                <p className="text-[11px] text-stone-500 dark:text-stone-400">
                  İpucu: Herhangi bir Arapça kelimeye tıklayarak kökünü anında görebilirsiniz.
                </p>
              </div>
            )}

            {/* Bulk / Selective / Individual Meal JSON Export Drawer */}
            <MealJsonExportDrawer
              open={showExportDrawer}
              onClose={() => setShowExportDrawer(false)}
              surahs={overview.surahs}
              activeSurahNumber={selectedSurah}
              activeSurahName={
                surahDetail?.name ?? completedMap.get(selectedSurah)?.name ?? `Sure ${selectedSurah}`
              }
            />

            {/* Expandable Searchable 102/114 Surah Index Grid */}
            {showSurahIndex && (
              <div
                data-testid="meal-surah-index-drawer"
                className="border-t border-stone-200 dark:border-stone-800 pt-4 space-y-4"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative flex-1 max-w-sm">
                    <label htmlFor="surah-index-search" className="sr-only">
                      Sure adı veya numarası ara
                    </label>
                    <Search
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-stone-500"
                    />
                    <input
                      id="surah-index-search"
                      data-testid="surah-index-search"
                      type="search"
                      value={surahIndexQuery}
                      onChange={(e) => setSurahIndexQuery(e.target.value)}
                      placeholder="Sure no veya ad ara (örn. 14, Yasin, İhlâs)..."
                      className="w-full rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] py-1.5 pl-9 pr-8 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
                    />
                    {surahIndexQuery && (
                      <button
                        type="button"
                        aria-label="Aramayı temizle"
                        onClick={() => setSurahIndexQuery('')}
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-stone-400 dark:text-stone-500 hover:text-stone-700 dark:hover:text-stone-200"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <span className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                    {filteredIndexSurahs.length} sure ·{' '}
                    {surahOrder === 'revelation'
                      ? 'İniş sırası (Mekkî 1–86 → Medenî 87–114)'
                      : 'Kitap sırası'}
                  </span>
                </div>

                <div className="max-h-72 overflow-y-auto grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 pr-1">
                  {filteredIndexSurahs.map((s) => {
                    const active = s.surah === selectedSurah;
                    const displayIndex =
                      surahOrder === 'revelation' ? getRevelationRank(s.surah) : s.surah;
                    return (
                      <button
                        key={s.surah}
                        type="button"
                        data-testid={`surah-grid-item-${s.surah}`}
                        onClick={() => selectSurahClean(s.surah)}
                        className={`flex items-center justify-between gap-2 rounded-md border px-2.5 py-2 text-left text-xs transition-colors ${
                          active
                            ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A] dark:bg-[#3B68D4] text-white'
                            : 'border-stone-200 dark:border-stone-800 bg-[#F9F7F2]/60 dark:bg-[#181613]/70 text-stone-800 dark:text-stone-200 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:bg-white dark:hover:bg-[#24211D]'
                        }`}
                      >
                        <span className="truncate font-medium">
                          <span className="font-mono tabular-nums mr-1">{displayIndex}.</span>
                          {s.name}
                        </span>
                        <span
                          className={`font-mono text-[10px] tabular-nums shrink-0 ${
                            active ? 'text-blue-100' : 'text-stone-500 dark:text-stone-400'
                          }`}
                          title={
                            surahOrder === 'revelation'
                              ? `Kitap sırası: ${s.surah}. sure · ${s.ayah_count} ayet`
                              : `${s.ayah_count} ayet`
                          }
                        >
                          {surahOrder === 'revelation' ? `[${s.surah}]` : s.ayah_count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {!surahIndexQuery && pendingSurahNumbers.length > 0 && (
                  <p className="text-xs text-stone-500 dark:text-stone-400 border-t border-stone-100 dark:border-stone-800/70 pt-3">
                    Sıradaki {pendingSurahNumbers.length} sure ({pendingSurahNumbers
                      .map((n) => `${n}. ${SURAH_NAMES[n] ?? n}`)
                      .join(', ')}) hazırlandıkça eklenecektir.
                  </p>
                )}
              </div>
            )}
          </div>

          {detailLoading || !surahDetail ? (
            <div className="h-64 rounded-lg bg-stone-200/50 dark:bg-stone-800/60" />
          ) : (
            <div className="space-y-5">
              {/* Reading Progress Pie Charts + Resume Where You Left Off */}
              <ReadingProgressStrip
                overallStats={overallReadingStats}
                activeSurahName={surahDetail.name}
                activeSurahNumber={surahDetail.surah}
                activeSurahStats={activeSurahReadingStats}
                lastRead={readingProgress.lastRead}
                nextUnread={nextUnreadPosition}
                notesCount={notes.length}
                onResumeLastRead={() => {
                  if (readingProgress.lastRead) {
                    jumpToExactAyah(readingProgress.lastRead.surah, readingProgress.lastRead.ayah);
                  } else if (nextUnreadPosition) {
                    jumpToExactAyah(nextUnreadPosition.surah, nextUnreadPosition.ayah);
                  }
                }}
                onJumpNextUnread={() => {
                  if (nextUnreadPosition) {
                    jumpToExactAyah(nextUnreadPosition.surah, nextUnreadPosition.ayah);
                  }
                }}
                onToggleSurahAllRead={(markAsRead) =>
                  onSetSurahReadStatus(
                    surahDetail.surah,
                    surahDetail.ayah_count,
                    markAsRead,
                    surahDetail.name
                  )
                }
                onOpenNotes={simpleMode ? () => setSubTab('notes') : onOpenNotes}
              />

              {/* Continuous Turkish Audio Narration Player */}
              <MealAudioBar
                surahNumber={surahDetail.surah}
                surahName={surahDetail.name}
                ayahCount={surahDetail.ayah_count}
                status={audioPlayer.status}
                engine={audioPlayer.engine}
                onChangeEngine={audioPlayer.setEngine}
                geminiAvailable={audioPlayer.geminiAvailable}
                voice={audioPlayer.voice}
                onChangeVoice={audioPlayer.setVoice}
                speed={audioPlayer.speed}
                onChangeSpeed={audioPlayer.setSpeed}
                autoAdvanceSurah={audioPlayer.autoAdvanceSurah}
                onToggleAutoAdvance={audioPlayer.setAutoAdvanceSurah}
                includeAyahNumber={audioPlayer.includeAyahNumber}
                onToggleIncludeAyahNumber={audioPlayer.setIncludeAyahNumber}
                track={audioPlayer.track}
                errorMessage={audioPlayer.errorMessage}
                onStartSurah={() => audioPlayer.startFromAyah(surahDetail.surah, 1, true)}
                onTogglePauseResume={audioPlayer.togglePauseResume}
                onStop={audioPlayer.stop}
                onSkipPrev={() => void audioPlayer.skipPrev()}
                onSkipNext={audioPlayer.skipNext}
                onSwitchToBrowserAndRetry={audioPlayer.switchToBrowserAndRetry}
              />

              {/* Surah Banner & (Detailed Mode) Mesânî Blocks */}
              <section className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-6">
                <div
                  className={`flex flex-wrap items-baseline justify-between gap-4 ${
                    !simpleMode && (surahDetail.audit_summary || surahDetail.mesani_blocks.length > 0)
                      ? 'border-b border-stone-200/80 dark:border-stone-800/80 pb-5'
                      : ''
                  }`}
                >
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
                      {surahOrder === 'revelation' && (
                        <>
                          <span className="text-[#1E3A8A] dark:text-[#7AA2F7] font-semibold">
                            {getRevelationRank(surahDetail.surah)}. İniş
                          </span>{' '}
                          ·{' '}
                        </>
                      )}
                      Sure {surahDetail.surah}
                      {surahDetail.revelation ? ` · ${surahDetail.revelation}` : ''} ·{' '}
                      {surahDetail.ayah_count} Ayet
                      {!simpleMode && (
                        <> · {surahDetail.unique_roots_count} Kök Kelime</>
                      )}
                    </p>
                    <h2
                      data-testid="meal-active-surah-heading"
                      className="mt-1 font-serif text-2xl font-semibold text-stone-950 dark:text-stone-50 sm:text-3xl"
                    >
                      {surahDetail.name} Suresi
                    </h2>
                  </div>
                  <div
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-4xl font-bold text-[#1E3A8A] dark:text-[#7AA2F7]"
                  >
                    {surahDetail.arabic_name}
                  </div>
                </div>

                {!simpleMode && (surahDetail.audit_summary || surahDetail.mesani_blocks.length > 0) && (
                  <div className="mt-4">
                    <button
                      type="button"
                      data-testid="meal-surah-notes-toggle"
                      aria-expanded={showSurahNotes}
                      onClick={() => setShowSurahNotes((v) => !v)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>
                        Sure Özeti ve Ana Bölümler
                        {surahDetail.mesani_blocks.length > 0
                          ? ` (${surahDetail.mesani_blocks.length} bölüm)`
                          : ''}
                      </span>
                      {showSurahNotes ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>

                    {showSurahNotes && (
                      <div className="mt-4 space-y-4">
                        {surahDetail.audit_summary && (
                          <p className="rounded-md border border-stone-200/80 dark:border-stone-800/80 bg-[#F9F7F2]/80 dark:bg-[#181613]/85 px-4 py-3 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                            <strong className="font-semibold text-[#854D0E] dark:text-[#F59E0B]">
                              Sure Özeti:
                            </strong>{' '}
                            {surahDetail.audit_summary}
                          </p>
                        )}

                        {surahDetail.mesani_blocks.length > 0 && (
                          <div>
                            <div className="flex items-center justify-between gap-4">
                              <h3 className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                                <TermHint termKey="mesani" label="Surenin Mesânî Blok Mimarisi" />
                              </h3>
                              {surahDetail.mesani_blocks.length > 3 && (
                                <button
                                  type="button"
                                  onClick={() => setShowAllBlocks((v) => !v)}
                                  className="text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline"
                                >
                                  {showAllBlocks
                                    ? 'Daha az göster'
                                    : `Tümünü göster (${surahDetail.mesani_blocks.length})`}
                                </button>
                              )}
                            </div>
                            <div
                              className={`mt-3 grid grid-cols-1 gap-3 ${
                                surahDetail.mesani_blocks.length === 2
                                  ? 'md:grid-cols-2'
                                  : 'md:grid-cols-3'
                              }`}
                            >
                              {(showAllBlocks
                                ? surahDetail.mesani_blocks
                                : surahDetail.mesani_blocks.slice(0, 3)
                              ).map((blk, blkIdx) => {
                                const rawBlk = blk as {
                                  block?: string;
                                  block_id?: string;
                                  ayah_range?: string;
                                  range?: string;
                                  title?: string;
                                  theme?: string;
                                  summary?: string;
                                };
                                const blockRange =
                                  rawBlk.block || rawBlk.ayah_range || rawBlk.range || `#${blkIdx + 1}`;
                                const blockTheme = rawBlk.theme || rawBlk.summary || '';
                                const blockKey =
                                  rawBlk.block_id || rawBlk.block || `${surahDetail.surah}-blk-${blkIdx}`;
                                return (
                                  <div
                                    key={blockKey}
                                    className="rounded-md border border-stone-200/90 dark:border-stone-800/90 bg-[#F9F7F2]/80 dark:bg-[#181613]/85 p-3.5"
                                  >
                                    <p className="font-mono text-xs font-semibold text-[#1E3A8A] dark:text-[#7AA2F7]">
                                      Ayet {blockRange}
                                    </p>
                                    {rawBlk.title && (
                                      <p className="mt-0.5 text-xs font-semibold text-stone-900 dark:text-stone-100">
                                        {rawBlk.title}
                                      </p>
                                    )}
                                    {blockTheme && (
                                      <p className="mt-1 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                                        <FormattedText text={blockTheme} />
                                      </p>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </section>

              {/* In-surah Ayah Search & Pagination Strip */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1 max-w-md">
                  <label htmlFor="in-surah-ayah-filter" className="sr-only">
                    Bu sure içinde ayet numarası veya kelime ara
                  </label>
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-stone-500"
                  />
                  <input
                    id="in-surah-ayah-filter"
                    data-testid="in-surah-ayah-filter"
                    type="search"
                    value={inSurahQuery}
                    onChange={(e) => {
                      setInSurahQuery(e.target.value);
                      setAyahPage(1);
                    }}
                    placeholder={`Sure içinde ara: ayet no (1-${surahDetail.ayah_count}), Türkçe veya kök...`}
                    className="w-full rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] py-2 pl-9 pr-8 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
                  />
                  {inSurahQuery && (
                    <button
                      type="button"
                      aria-label="Sure içi aramayı temizle"
                      onClick={() => {
                        setInSurahQuery('');
                        setAyahPage(1);
                      }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-stone-400 dark:text-stone-500 hover:text-stone-700 dark:hover:text-stone-200"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 dark:text-stone-400">
                  <div
                    role="group"
                    aria-label="Okunma durumu filtresi"
                    className="inline-flex items-center rounded-md border border-stone-200 dark:border-stone-800 bg-[#F2EFE8] dark:bg-[#24211D] p-0.5"
                  >
                    {(
                      [
                        { id: 'all', label: 'Tümü' },
                        { id: 'unread', label: 'Okunmayan' },
                        { id: 'read', label: 'Okunan' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setReadFilter(opt.id);
                          setAyahPage(1);
                        }}
                        className={`rounded px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors ${
                          readFilter === opt.id
                            ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                            : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <span className="tabular-nums">
                    {filteredAyahs.length} / {surahDetail.ayah_count} ayet
                  </span>
                  {filteredAyahs.length > AYAHS_PER_PAGE && (
                    <button
                      type="button"
                      onClick={() => setShowAllAyahs((v) => !v)}
                      className="font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline"
                    >
                      {showAllAyahs
                        ? `Sayfalı görünüm (${AYAHS_PER_PAGE})`
                        : `Tümünü tek sayfada göster (${filteredAyahs.length})`}
                    </button>
                  )}
                </div>
              </div>

              {/* Ayah-by-Ayah Meal Cards */}
              {visibleAyahs.length === 0 ? (
                <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-8 text-center text-sm text-stone-600 dark:text-stone-400">
                  {readFilter !== 'all'
                    ? 'Bu surede seçilen okunma filtresine uyan ayet bulunamadı.'
                    : `Bu surede "${inSurahQuery}" ile eşleşen ayet bulunamadı.`}
                </div>
              ) : (
                <section aria-label="Ayet çevirileri" className="space-y-5">
                  {visibleAyahs.map((ayah) => {
                    const auditVisible = isAuditOpen(ayah.ref);
                    const isRead = Boolean(readingProgress.readAyahs[ayah.ref]);
                    const isLastReadHere = readingProgress.lastRead?.ref === ayah.ref;
                    const ayahNotes = notesByAyahRef.get(ayah.ref) ?? [];
                    const isNoteDrawerOpen = openNoteRef === ayah.ref;
                    const isJumpHighlighted =
                      highlightedJumpRef === ayah.ref ||
                      restoredAnchorTestId === `meal-ayah-${ayah.ref}`;
                    const isNarratingThisAyah =
                      audioPlayer.track?.ref === ayah.ref &&
                      audioPlayer.status !== 'idle' &&
                      audioPlayer.status !== 'error';
                    const isPausedHere = isNarratingThisAyah && audioPlayer.status === 'paused';
                    return (
                      <article
                        key={ayah.ref}
                        data-testid={`meal-ayah-${ayah.ref}`}
                        className={`rounded-lg border bg-white dark:bg-[#1C1A17] p-6 transition-colors ${
                          isNarratingThisAyah || isJumpHighlighted
                            ? 'border-[#1E3A8A] dark:border-[#7AA2F7] ring-1 ring-[#1E3A8A]/25 dark:ring-[#7AA2F7]/30'
                            : isRead
                              ? 'border-stone-300/90 dark:border-stone-700/90 bg-[#FCFBF8] dark:bg-[#1A1815]'
                              : 'border-stone-200 dark:border-stone-800'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 dark:border-stone-800/70 pb-3.5">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <button
                              type="button"
                              role="checkbox"
                              aria-checked={isRead}
                              data-testid={`meal-read-toggle-${ayah.ref}`}
                              onClick={() =>
                                onToggleReadAyah(ayah.surah, ayah.ayah, surahDetail.name)
                              }
                              aria-label={
                                isRead
                                  ? `${ayah.ref} ayetinin okundu işaretini kaldır`
                                  : `${ayah.ref} ayetini okundu işaretle`
                              }
                              className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                                isRead
                                  ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A] dark:bg-[#2A4B8D] text-white'
                                  : 'border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] text-stone-700 dark:text-stone-300 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7]'
                              }`}
                            >
                              <span
                                className={`flex h-3.5 w-3.5 items-center justify-center rounded-xs border ${
                                  isRead
                                    ? 'border-white/70 bg-white/15'
                                    : 'border-stone-400 dark:border-stone-500'
                                }`}
                              >
                                {isRead && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                              </span>
                              <span>{isRead ? 'Okundu' : 'Okundu İşaretle'}</span>
                            </button>

                            <span className="font-mono text-sm font-semibold text-[#1E3A8A] dark:text-[#7AA2F7] tabular-nums">
                              {ayah.ref}
                            </span>
                            {!simpleMode && (
                              <>
                                <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">
                                  ·
                                </span>
                                <span className="text-xs text-stone-500 dark:text-stone-400">
                                  {ayah.resolved_roots.length} kök
                                </span>
                              </>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              data-testid={`meal-bookmark-${ayah.ref}`}
                              onClick={() =>
                                onBookmarkAyah(ayah.surah, ayah.ayah, surahDetail.name)
                              }
                              aria-pressed={isLastReadHere}
                              title="Kaldığım yer olarak işaretle"
                              aria-label={`${ayah.ref} ayetini kaldığım yer olarak kaydet`}
                              className={`inline-flex items-center gap-1 rounded border px-2 py-1 text-xs font-medium transition-colors ${
                                isLastReadHere
                                  ? 'border-[#854D0E] dark:border-[#F59E0B] bg-[#854D0E]/10 dark:bg-[#F59E0B]/15 text-[#854D0E] dark:text-[#F59E0B]'
                                  : 'border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] text-stone-600 dark:text-stone-400 hover:border-[#854D0E] dark:hover:border-[#F59E0B] hover:text-[#854D0E] dark:hover:text-[#F59E0B]'
                              }`}
                            >
                              <Bookmark className="h-3.5 w-3.5" />
                              <span className="hidden xl:inline">
                                {isLastReadHere ? 'Kaldığım Yer' : 'Ayraç'}
                              </span>
                            </button>

                            <button
                              type="button"
                              data-testid={`meal-note-btn-${ayah.ref}`}
                              onClick={() => {
                                if (isNoteDrawerOpen) {
                                  setOpenNoteRef(null);
                                } else {
                                  setOpenNoteRef(ayah.ref);
                                  setQuickNoteTitle(`${surahDetail.name} ${ayah.ref}`);
                                  setQuickNoteContent('');
                                  setQuickNoteTags('');
                                }
                              }}
                              aria-expanded={isNoteDrawerOpen}
                              className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-medium transition-colors ${
                                ayahNotes.length > 0 || isNoteDrawerOpen
                                  ? 'border-[#854D0E] dark:border-[#F59E0B] bg-[#854D0E]/10 dark:bg-[#F59E0B]/15 text-[#854D0E] dark:text-[#F59E0B]'
                                  : 'border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] text-stone-700 dark:text-stone-300 hover:border-[#854D0E] dark:hover:border-[#F59E0B] hover:text-[#854D0E] dark:hover:text-[#F59E0B]'
                              }`}
                            >
                              <NotebookPen className="h-3.5 w-3.5" />
                              <span>
                                {ayahNotes.length > 0 ? `Not (${ayahNotes.length})` : 'Not Ekle'}
                              </span>
                            </button>

                            <button
                              type="button"
                              data-testid={`meal-play-ayah-${ayah.ref}`}
                              onClick={() => {
                                if (isNarratingThisAyah) {
                                  audioPlayer.togglePauseResume();
                                } else {
                                  audioPlayer.startFromAyah(ayah.surah, ayah.ayah, ayah.ayah === 1);
                                }
                              }}
                              aria-label={`${ayah.ref} ayetinden itibaren Türkçe sesli dinle`}
                              className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-medium transition-colors ${
                                isNarratingThisAyah
                                  ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A] dark:bg-[#2A4B8D] text-white'
                                  : 'border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] text-stone-700 dark:text-stone-300 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7]'
                              }`}
                            >
                              {isNarratingThisAyah && !isPausedHere ? (
                                <Pause className="h-3.5 w-3.5" />
                              ) : (
                                <Volume2 className="h-3.5 w-3.5" />
                              )}
                              <span>
                                {isNarratingThisAyah
                                  ? isPausedHere
                                    ? 'Devam Et'
                                    : 'Okunuyor'
                                  : 'Dinle'}
                              </span>
                            </button>

                            {!simpleMode && (
                              <>
                                <button
                                  type="button"
                                  data-testid={`meal-export-ayah-${ayah.ref}`}
                                  onClick={() => handleDownloadSingleAyahJson(ayah)}
                                  title={`${ayah.ref} ayetini tek başına JSON indir`}
                                  aria-label={`${ayah.ref} ayetini JSON olarak indir`}
                                  className="inline-flex items-center gap-1 rounded border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] px-2 py-1 text-xs font-medium text-stone-600 dark:text-stone-400 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
                                >
                                  <Download className="h-3.5 w-3.5" />
                                  <span className="hidden lg:inline">JSON</span>
                                </button>

                                {onOpenTefsir && (
                                  <button
                                    type="button"
                                    data-testid={`meal-open-tefsir-${ayah.ref}`}
                                    onClick={() =>
                                      onOpenTefsir(ayah.surah, ayah.ayah, {
                                        anchorTestId: `meal-ayah-${ayah.ref}`,
                                        ayahRef: ayah.ref,
                                      })
                                    }
                                    className="inline-flex items-center gap-1 rounded border border-[#78350F]/30 dark:border-[#E5A95C]/40 bg-[#78350F]/[0.04] dark:bg-[#E5A95C]/10 px-2.5 py-1 text-xs font-medium text-[#78350F] dark:text-[#E5A95C] hover:border-[#78350F] dark:hover:border-[#E5A95C] transition-colors"
                                  >
                                    <span>Açıklama</span>
                                  </button>
                                )}

                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenAyahWorkbench(ayah.ref, {
                                      anchorTestId: `meal-ayah-${ayah.ref}`,
                                      ayahRef: ayah.ref,
                                    })
                                  }
                                  className="inline-flex items-center gap-1 rounded border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] px-2.5 py-1 text-xs font-medium text-stone-700 dark:text-stone-300 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
                                >
                                  <BookOpen className="h-3.5 w-3.5" />
                                  Ayet Masası
                                </button>
                                <button
                                  type="button"
                                  onClick={() => toggleAuditRef(ayah.ref)}
                                  aria-expanded={auditVisible}
                                  data-testid={`meal-audit-btn-${ayah.ref}`}
                                  className="inline-flex items-center gap-1 rounded border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] px-2.5 py-1 text-xs font-medium text-[#854D0E] dark:text-[#F59E0B] hover:border-[#854D0E] dark:hover:border-[#F59E0B] transition-colors"
                                >
                                  <span>Çeviri Notları</span>
                                  {auditVisible ? (
                                    <ChevronUp className="h-3.5 w-3.5" />
                                  ) : (
                                    <ChevronDown className="h-3.5 w-3.5" />
                                  )}
                                </button>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Interactive Arabic Text (click any word for meaning) */}
                        {renderInteractiveArabicAyah(
                          ayah.ref,
                          ayah.arabic_uthmani,
                          ayah.rasm,
                          'text-3xl sm:text-4xl'
                        )}

                        {/* Pure Turkish Tabula Rasa Meal */}
                        <p className="mt-4 font-serif text-lg sm:text-xl leading-relaxed text-stone-900 dark:text-stone-100">
                          <ProperNameText text={ayah.meal_turkish} />
                        </p>

                        {/* Hurûf-u Mukattaa: Surah-wide Letter Frequency Info Box */}
                        {(() => {
                          const hmStats = surahDetail.huruf_muqattaat;
                          const hmEntry = hmStats?.entries.find((e) => e.ref === ayah.ref);
                          if (!hmStats || !hmEntry) return null;
                          const isLastEntryInMulti =
                            hmStats.entries.length > 1 &&
                            hmStats.entries[hmStats.entries.length - 1].ref === ayah.ref;
                          return (
                            <aside
                              aria-label={`${surahDetail.name} Suresi Hurûf-u Mukattaa harf sayımı`}
                              data-testid={`meal-huruf-stats-${ayah.ref}`}
                              className="mt-4 rounded-lg border border-[#854D0E]/25 dark:border-[#F59E0B]/30 bg-[#F9F7F2] dark:bg-[#181613] p-4 space-y-3"
                            >
                              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200/80 dark:border-stone-800 pb-2.5">
                                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#854D0E] dark:text-[#F59E0B]">
                                    Hurûf-u Mukattaa · Sure İçi Harf Sayımı
                                  </span>
                                  <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
                                    {hmEntry.turkish_reading}
                                  </span>
                                </div>
                                <span className="font-mono text-xs font-medium text-stone-700 dark:text-stone-300 tabular-nums">
                                  {hmEntry.letters.length > 1 ? 'Toplam ' : ''}
                                  {hmEntry.opening_letters_total.toLocaleString('tr-TR')} geçiş · %
                                  {hmEntry.opening_letters_share_pct.toFixed(1).replace('.', ',')}
                                </span>
                              </div>

                              <div
                                className={`grid gap-2.5 ${
                                  hmEntry.letters.length === 1
                                    ? 'grid-cols-1 sm:max-w-xs'
                                    : hmEntry.letters.length === 2
                                      ? 'grid-cols-2'
                                      : hmEntry.letters.length === 3
                                        ? 'grid-cols-3'
                                        : 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-5'
                                }`}
                              >
                                {hmEntry.letters.map((item) => (
                                  <div
                                    key={`${ayah.ref}-${item.letter}`}
                                    data-testid={`meal-huruf-letter-${ayah.ref}-${item.letter}`}
                                    className="flex items-center justify-between gap-2 rounded-md border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-[#1C1A17] px-3 py-2"
                                  >
                                    <div className="flex items-baseline gap-2 min-w-0">
                                      <span
                                        dir="rtl"
                                        lang="ar"
                                        className="font-arabic text-2xl font-bold leading-none text-[#1E3A8A] dark:text-[#7AA2F7]"
                                      >
                                        {item.letter}
                                      </span>
                                      <span className="text-xs font-medium text-stone-700 dark:text-stone-300 truncate">
                                        {item.turkish_name}
                                      </span>
                                    </div>
                                    <div className="text-right shrink-0">
                                      <p className="font-mono text-sm font-semibold text-stone-950 dark:text-stone-50 tabular-nums">
                                        {item.count.toLocaleString('tr-TR')}
                                      </p>
                                      <p className="font-mono text-[10px] text-stone-500 dark:text-stone-400 tabular-nums">
                                        %{item.share_pct.toFixed(1).replace('.', ',')}
                                      </p>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {isLastEntryInMulti && (
                                <p className="text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7]">
                                  {surahDetail.name} Suresi birleşik Hurûf-u Mukattaa (
                                  {hmStats.entries.map((e) => e.arabic).join(' + ')}):{' '}
                                  {hmStats.combined_letters.length} harf toplam{' '}
                                  <span className="font-mono font-semibold tabular-nums">
                                    {hmStats.combined_total.toLocaleString('tr-TR')}
                                  </span>{' '}
                                  kez geçer (%
                                  {hmStats.combined_share_pct.toFixed(1).replace('.', ',')}).
                                </p>
                              )}

                              <p className="text-[11px] leading-relaxed text-stone-500 dark:text-stone-400">
                                {surahDetail.name} Suresi toplam{' '}
                                <span className="font-mono font-medium text-stone-700 dark:text-stone-300 tabular-nums">
                                  {hmStats.total_surah_letters.toLocaleString('tr-TR')}
                                </span>{' '}
                                harf içerir. {hmStats.methodology_note}
                              </p>
                            </aside>
                          );
                        })()}

                        {/* Editorial Ayah Study Note (visible in both Basit and Detaylı modes) */}
                        {(() => {
                          const studyNote = getAyahStudyNote(ayah.ref);
                          if (!studyNote) return null;
                          return <AyahStudyNoteCard note={studyNote} />;
                        })()}

                        {/* Inline Ayah Personal Notes Drawer */}
                        {isNoteDrawerOpen && (
                          <div
                            data-testid={`meal-note-panel-${ayah.ref}`}
                            className="mt-4 rounded-md border border-[#854D0E]/30 dark:border-[#F59E0B]/30 bg-[#F9F7F2] dark:bg-[#181613] p-4 space-y-3"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                                {ayah.ref} Ayeti İçin Kişisel Notlar
                              </h4>
                              <button
                                type="button"
                                onClick={() => setOpenNoteRef(null)}
                                aria-label="Not panelini kapat"
                                className="rounded p-1 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            {ayahNotes.length > 0 && (
                              <div className="space-y-2">
                                {ayahNotes.map((n) => (
                                  <div
                                    key={n.id}
                                    className="rounded border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-3 text-xs"
                                  >
                                    <div className="flex items-start justify-between gap-2">
                                      <div>
                                        <p className="font-semibold text-stone-900 dark:text-stone-100">
                                          {n.title}
                                        </p>
                                        <p className="text-[11px] text-stone-500 dark:text-stone-400">
                                          {formatShortTurkishDate(n.updatedAt)}
                                        </p>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => onDeleteNote(n.id)}
                                        aria-label={`"${n.title}" notunu sil`}
                                        className="rounded p-1 text-stone-400 hover:text-red-700 dark:hover:text-red-400"
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                      </button>
                                    </div>
                                    {n.content && (
                                      <p className="mt-1.5 whitespace-pre-wrap text-stone-700 dark:text-stone-300 leading-relaxed">
                                        {n.content}
                                      </p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}

                            <form
                              onSubmit={(e) => {
                                e.preventDefault();
                                if (!quickNoteContent.trim() && !quickNoteTitle.trim()) return;
                                onQuickCreateNote({
                                  title: quickNoteTitle,
                                  content: quickNoteContent,
                                  ayahRef: ayah.ref,
                                  tags: quickNoteTags,
                                });
                                setQuickNoteContent('');
                                setQuickNoteTags('');
                              }}
                              className="space-y-2.5 pt-1"
                            >
                              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                <input
                                  type="text"
                                  data-testid={`meal-quick-note-title-${ayah.ref}`}
                                  value={quickNoteTitle}
                                  onChange={(e) => setQuickNoteTitle(e.target.value)}
                                  placeholder="Not başlığı"
                                  className="rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-2.5 py-1.5 text-xs text-stone-900 dark:text-stone-100 focus:border-[#1E3A8A] focus:outline-none"
                                />
                                <input
                                  type="text"
                                  value={quickNoteTags}
                                  onChange={(e) => setQuickNoteTags(e.target.value)}
                                  placeholder="Etiketler (virgülle, opsiyonel)"
                                  className="rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-2.5 py-1.5 text-xs text-stone-900 dark:text-stone-100 focus:border-[#1E3A8A] focus:outline-none"
                                />
                              </div>
                              <textarea
                                rows={3}
                                data-testid={`meal-quick-note-content-${ayah.ref}`}
                                value={quickNoteContent}
                                onChange={(e) => setQuickNoteContent(e.target.value)}
                                placeholder={`${ayah.ref} ayeti için notunuzu yazın...`}
                                className="w-full rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-2.5 py-1.5 text-xs text-stone-900 dark:text-stone-100 focus:border-[#1E3A8A] focus:outline-none"
                              />
                              <div className="flex items-center justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={simpleMode ? () => setSubTab('notes') : onOpenNotes}
                                  className="text-[11px] font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline"
                                >
                                  Tüm Notlar Bölümüne Git →
                                </button>
                                <button
                                  type="submit"
                                  data-testid={`meal-quick-note-save-${ayah.ref}`}
                                  className="rounded bg-[#1E3A8A] dark:bg-[#3B68D4] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#172D6B] transition-colors"
                                >
                                  Notu Kaydet
                                </button>
                              </div>
                            </form>
                          </div>
                        )}

                        {/* Clickable Locked Roots Strip (Detailed mode only) */}
                        {!simpleMode && ayah.resolved_roots.length > 0 && (
                          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-stone-100 dark:border-stone-800/70 pt-3.5 text-xs">
                            <span className="font-medium text-stone-500 dark:text-stone-400">Kökler:</span>
                            {ayah.resolved_roots.map((r, rIdx) =>
                              r.slug ? (
                                <button
                                  key={`${ayah.ref}-${r.root}-${rIdx}`}
                                  type="button"
                                  onClick={() =>
                                    onSelectRoot(r.slug!, {
                                      anchorTestId: `meal-ayah-${ayah.ref}`,
                                      ayahRef: ayah.ref,
                                    })
                                  }
                                  className="inline-flex items-baseline gap-1 text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                                >
                                  <span dir="rtl" lang="ar" className="font-arabic text-base font-bold">
                                    {r.root}
                                  </span>
                                  <span className="font-medium">
                                    {r.concept_name.split('(')[0].trim()}
                                  </span>
                                  <ArrowUpRight className="h-3 w-3 self-center" />
                                </button>
                              ) : (
                                <span
                                  key={`${ayah.ref}-${r.root}-${rIdx}`}
                                  dir="rtl"
                                  lang="ar"
                                  className="font-arabic text-base text-stone-600 dark:text-stone-400"
                                >
                                  {r.root}
                                </span>
                              )
                            )}
                          </div>
                        )}

                        {/* Expandable Two-Stage Audit Notes & 6-Agent Council Notes (Detailed mode only) */}
                        {!simpleMode && auditVisible && (
                          <div
                            data-testid={`meal-audit-panel-${ayah.ref}`}
                            className="mt-5 grid grid-cols-1 gap-4 rounded-md border border-stone-200 dark:border-stone-800 bg-[#F9F7F2]/90 dark:bg-[#181613]/90 p-4 md:grid-cols-3"
                          >
                            {ayah.audit_stage_1 && (
                              <div>
                                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A] dark:text-[#7AA2F7]">
                                  1. Kademe · Kök &amp; Furûk
                                </h4>
                                <p className="mt-1.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                                  <FormattedText
                                    text={ayah.audit_stage_1}
                                    onJumpToAyah={(s, a) =>
                                      onJumpToAyah
                                        ? onJumpToAyah(s, a, {
                                            anchorTestId: `meal-ayah-${ayah.ref}`,
                                            ayahRef: ayah.ref,
                                          })
                                        : jumpToExactAyah(s, a)
                                    }
                                  />
                                </p>
                              </div>
                            )}
                            {ayah.audit_stage_2 && (
                              <div>
                                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#854D0E] dark:text-[#F59E0B]">
                                  2. Kademe · Arı Türkçe &amp; Tamlama
                                </h4>
                                <p className="mt-1.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                                  <FormattedText
                                    text={ayah.audit_stage_2}
                                    onJumpToAyah={(s, a) =>
                                      onJumpToAyah
                                        ? onJumpToAyah(s, a, {
                                            anchorTestId: `meal-ayah-${ayah.ref}`,
                                            ayahRef: ayah.ref,
                                          })
                                        : jumpToExactAyah(s, a)
                                    }
                                  />
                                </p>
                              </div>
                            )}
                            {ayah.council_notes && (
                              <div>
                                <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                                  6 Ajanlı Konsey Kararı
                                </h4>
                                <p className="mt-1.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                                  <FormattedText
                                    text={ayah.council_notes}
                                    onJumpToAyah={(s, a) =>
                                      onJumpToAyah
                                        ? onJumpToAyah(s, a, {
                                            anchorTestId: `meal-ayah-${ayah.ref}`,
                                            ayahRef: ayah.ref,
                                          })
                                        : jumpToExactAyah(s, a)
                                    }
                                  />
                                </p>
                              </div>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </section>
              )}

              {/* Bottom Pagination & Next/Prev Surah Footer */}
              {!showAllAyahs && totalAyahPages > 1 && (
                <div className="flex items-center justify-between rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] px-5 py-3">
                  <button
                    type="button"
                    disabled={safeAyahPage <= 1}
                    onClick={() => {
                      setAyahPage((p) => Math.max(1, p - 1));
                      window.scrollTo({ top: 0, behavior: 'auto' });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3.5 py-2 text-xs font-medium text-stone-800 dark:text-stone-200 hover:border-stone-400 dark:hover:border-stone-500 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Önceki Ayetler
                  </button>
                  <span className="font-mono text-xs text-stone-600 dark:text-stone-400 tabular-nums">
                    Sayfa {safeAyahPage} / {totalAyahPages}
                  </span>
                  <button
                    type="button"
                    disabled={safeAyahPage >= totalAyahPages}
                    onClick={() => {
                      setAyahPage((p) => Math.min(totalAyahPages, p + 1));
                      window.scrollTo({ top: 0, behavior: 'auto' });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3.5 py-2 text-xs font-medium text-stone-800 dark:text-stone-200 hover:border-stone-400 dark:hover:border-stone-500 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Sonraki Ayetler
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {/* End-of-surah Previous / Next Surah Navigation (Both Detailed & Simple modes) */}
              {(prevSurah || nextSurah) && (
                <nav
                  aria-label="Sureler arası geçiş"
                  data-testid="simple-surah-bottom-nav"
                  className="space-y-3 pt-2"
                >
                  {surahDetail &&
                    (showAllAyahs || safeAyahPage >= totalAyahPages) &&
                    !inSurahQuery.trim() &&
                    readFilter === 'all' && (
                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-200/80 dark:border-stone-800/80 pt-4 text-xs text-stone-500 dark:text-stone-400">
                        <span>
                          <strong className="font-semibold text-stone-800 dark:text-stone-200">
                            {surahDetail.surah}. {surahDetail.name} Suresi
                          </strong>{' '}
                          son ayetine ulaştınız
                          {surahOrder === 'revelation'
                            ? ` · İniş sırası #${getRevelationRank(surahDetail.surah)}`
                            : ''}
                        </span>
                        <span className="font-mono text-[11px] tabular-nums">
                          {surahDetail.ayah_count} / {surahDetail.ayah_count} ayet
                        </span>
                      </div>
                    )}

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {prevSurah ? (
                      <button
                        type="button"
                        data-testid="simple-prev-surah-btn"
                        onClick={() => selectSurahClean(prevSurah.surah)}
                        className="group flex items-center gap-3.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] px-5 py-4 text-left transition-colors hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7]"
                      >
                        <span
                          aria-hidden="true"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-stone-200 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] text-stone-700 dark:text-stone-300 transition-colors group-hover:border-[#1E3A8A] dark:group-hover:border-[#7AA2F7] group-hover:text-[#1E3A8A] dark:group-hover:text-[#7AA2F7]"
                        >
                          <ArrowLeft className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                            Önceki Sure
                          </p>
                          <p className="mt-0.5 truncate font-serif text-base font-semibold text-stone-950 dark:text-stone-50 group-hover:text-[#1E3A8A] dark:group-hover:text-[#7AA2F7]">
                            {prevSurah.surah}. {prevSurah.name} Suresi
                          </p>
                          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 font-mono text-[11px] text-stone-500 dark:text-stone-400 tabular-nums">
                            <span>{prevSurah.ayah_count} ayet</span>
                            {surahOrder === 'revelation' && (
                              <span>· İniş #{getRevelationRank(prevSurah.surah)}</span>
                            )}
                            {prevSurah.arabic_name && (
                              <span dir="rtl" lang="ar" className="font-arabic text-sm text-stone-600 dark:text-stone-400">
                                {prevSurah.arabic_name}
                              </span>
                            )}
                          </p>
                        </div>
                      </button>
                    ) : (
                      <div className="hidden sm:block" aria-hidden="true" />
                    )}

                    {nextSurah ? (
                      <button
                        type="button"
                        data-testid="simple-next-surah-btn"
                        onClick={() => selectSurahClean(nextSurah.surah)}
                        className="group flex items-center justify-end gap-3.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] px-5 py-4 text-right transition-colors hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7]"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                            Sonraki Sure
                          </p>
                          <p className="mt-0.5 truncate font-serif text-base font-semibold text-stone-950 dark:text-stone-50 group-hover:text-[#1E3A8A] dark:group-hover:text-[#7AA2F7]">
                            {nextSurah.surah}. {nextSurah.name} Suresi
                          </p>
                          <p className="mt-0.5 flex flex-wrap items-center justify-end gap-x-2 font-mono text-[11px] text-stone-500 dark:text-stone-400 tabular-nums">
                            {nextSurah.arabic_name && (
                              <span dir="rtl" lang="ar" className="font-arabic text-sm text-stone-600 dark:text-stone-400">
                                {nextSurah.arabic_name}
                              </span>
                            )}
                            {surahOrder === 'revelation' && (
                              <span>İniş #{getRevelationRank(nextSurah.surah)} ·</span>
                            )}
                            <span>{nextSurah.ayah_count} ayet</span>
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-stone-200 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] text-stone-700 dark:text-stone-300 transition-colors group-hover:border-[#1E3A8A] dark:group-hover:border-[#7AA2F7] group-hover:text-[#1E3A8A] dark:group-hover:text-[#7AA2F7]"
                        >
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </button>
                    ) : null}
                  </div>
                </nav>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-8 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-8 text-center text-sm text-stone-600 dark:text-stone-400">
          Henüz yayınlanmış sure meali bulunamadı.
        </div>
      )}

      <MealAudioFloatingDock
        status={audioPlayer.status}
        track={audioPlayer.track}
        onTogglePauseResume={audioPlayer.togglePauseResume}
        onSkipNext={audioPlayer.skipNext}
        onStop={audioPlayer.stop}
      />
    </div>
  );
};
