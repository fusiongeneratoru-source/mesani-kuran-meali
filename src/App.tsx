import React, { useEffect, useMemo, useRef, useState } from 'react';
import { TopBar, type ActiveTab } from './components/TopBar';
import { AyahJumpContext } from './components/FormattedText';
import { RootCatalogView } from './components/RootCatalogView';
import { RootDossierView } from './components/RootDossierView';
import { MesaniExplorerView, type MesaniSubMode } from './components/MesaniExplorerView';
import { ParticlesView } from './components/ParticlesView';
import { MealView, type MealSubTab } from './components/MealView';
import { TefsirView, TEFSIR_MODE_STORAGE_KEY } from './components/TefsirView';
import { NotesView } from './components/NotesView';
import { AyahSearchView } from './components/AyahSearchView';
import { StudyHubView } from './components/StudyHubView';
import { QaAssistantView } from './components/QaAssistantView';
import { QuranKnowledgeDeck } from './components/QuranKnowledgeDeck';
import { GlossaryModalButton } from './components/TermHint';
import { ViewportControls } from './components/ViewportControls';
import {
  getBackButtonLabel,
  popNavHistory,
  pushNavHistory,
  type MealReadFilterMode,
  type MealSelectedWordSnapshot,
  type NavOriginHint,
  type NavSnapshot,
} from './lib/navHistory';
import {
  computeOverallReadingStats,
  createStudyNote,
  deleteStudyNote,
  mergeReadingProgress,
  mergeStudyNotes,
  NOTES_STORAGE_KEY,
  parseNotesAndReadingImport,
  READING_STORAGE_KEY,
  sanitizeNote,
  sanitizeReadingProgress,
  serializeNotesAndReadingExport,
  setSurahReadStatus,
  toggleReadAyahState,
  updateLastReadBookmark,
  updateStudyNote,
  type ReadingProgressState,
  type StudyNote,
} from './lib/studyNotes';
import {
  areSettingsEqual,
  clampFontSize,
  DEFAULT_APP_SETTINGS,
  FONT_SIZE_DEFAULT,
  parseSettingsBackup,
  parseStoredSettings,
  serializeSettingsBackup,
  stepFontSize,
  stepZoom,
  toggleTheme,
  ZOOM_DEFAULT,
  type AppSettings,
  type AppViewMode,
  type StoredSettingsEnvelope,
  type ThemeMode,
} from './lib/viewPrefs';
import type {
  CorpusOverview,
  LearningPathItem,
  MealSurahSummary,
  QaMessage,
  StageInfo,
  TefsirMode,
} from './types/corpus';

const FAVORITES_STORAGE_KEY = 'tabula_rasa_favorites_v1';
const LEGACY_VIEW_PREFS_KEY = 'tabula_rasa_view_prefs_v1';
const SETTINGS_STORAGE_KEY = 'tabula_rasa_settings_v2';

function loadSavedFavorites(): LearningPathItem[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LearningPathItem[]) : [];
  } catch {
    return [];
  }
}

function loadSavedNotes(): StudyNote[] {
  try {
    const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => sanitizeNote(item)).filter((n): n is StudyNote => n !== null);
  } catch {
    return [];
  }
}

function loadSavedReadingProgress(): ReadingProgressState {
  try {
    const raw = window.localStorage.getItem(READING_STORAGE_KEY);
    if (!raw) return { readAyahs: {}, lastRead: null };
    return sanitizeReadingProgress(JSON.parse(raw));
  } catch {
    return { readAyahs: {}, lastRead: null };
  }
}

function loadInitialSettingsEnvelope(): StoredSettingsEnvelope {
  try {
    return parseStoredSettings(
      window.localStorage.getItem(SETTINGS_STORAGE_KEY),
      window.localStorage.getItem(LEGACY_VIEW_PREFS_KEY)
    );
  } catch {
    return parseStoredSettings(null);
  }
}

export default function App() {
  const [initialEnvelope] = useState<StoredSettingsEnvelope>(() => loadInitialSettingsEnvelope());
  const [settings, setSettingsState] = useState<AppSettings>(() => initialEnvelope.settings);
  const settingsRef = useRef<AppSettings>(initialEnvelope.settings);
  const [savedSettings, setSavedSettings] = useState<AppSettings>(() => initialEnvelope.settings);
  const [savedAt, setSavedAt] = useState<string | null>(() => initialEnvelope.savedAt);

  const setSettings = (updater: AppSettings | ((prev: AppSettings) => AppSettings)) => {
    const next = typeof updater === 'function' ? updater(settingsRef.current) : updater;
    settingsRef.current = next;
    setSettingsState(next);
  };

  const [activeTab, setActiveTab] = useState<ActiveTab>(() => initialEnvelope.settings.defaultTab);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [overview, setOverview] = useState<CorpusOverview | null>(null);
  const [stages, setStages] = useState<StageInfo[]>([]);
  const [stagesLoading, setStagesLoading] = useState(true);
  const [qaMessages, setQaMessages] = useState<QaMessage[]>([]);
  const [qaScopedRoot, setQaScopedRoot] = useState<{
    slug: string;
    root: string;
    concept_name: string;
  } | null>(null);

  // Lifted MealView state so Back navigation restores the exact Surah, page, filter, and selected word card
  const [mealSurah, setMealSurah] = useState<number>(1);
  const [mealSubTab, setMealSubTab] = useState<MealSubTab>('reader');
  const [mealAyahPage, setMealAyahPage] = useState<number>(1);
  const [mealInSurahQuery, setMealInSurahQuery] = useState<string>('');
  const [mealShowAllAyahs, setMealShowAllAyahs] = useState<boolean>(false);
  const [mealReadFilter, setMealReadFilter] = useState<MealReadFilterMode>('all');
  const [mealGlobalQuery, setMealGlobalQuery] = useState<string>('');
  const [mealSelectedWord, setMealSelectedWord] = useState<MealSelectedWordSnapshot | null>(null);

  // Lifted TefsirView state so Back navigation & Meal cross-links restore exact Surah & Standart/İniş mode
  const [tefsirSurah, setTefsirSurah] = useState<number>(1);
  const [tefsirMode, setTefsirMode] = useState<TefsirMode>(() => {
    try {
      return window.localStorage.getItem(TEFSIR_MODE_STORAGE_KEY) === 'revelation'
        ? 'revelation'
        : 'mushaf';
    } catch {
      return 'mushaf';
    }
  });
  const [tefsirJumpTargetRef, setTefsirJumpTargetRef] = useState<string | null>(null);

  const [workbenchRef, setWorkbenchRef] = useState<string>('76:3');
  const [workbenchTokenIndex, setWorkbenchTokenIndex] = useState<number | null>(null);
  const [mesaniMode, setMesaniMode] = useState<MesaniSubMode>('pairs');
  const [mapSlug, setMapSlug] = useState<string>('kufr_kfr');
  const [compareLeft, setCompareLeft] = useState<string>('kufr_kfr');
  const [compareRight, setCompareRight] = useState<string>('sukr_skr');
  const [favorites, setFavorites] = useState<LearningPathItem[]>(() => loadSavedFavorites());

  // Personal notes, read-ayah progress, and jump-to-ayah state
  const [notes, setNotes] = useState<StudyNote[]>(() => loadSavedNotes());
  const [readingProgress, setReadingProgress] = useState<ReadingProgressState>(() =>
    loadSavedReadingProgress()
  );
  const [notesLastSavedAt, setNotesLastSavedAt] = useState<string | null>(null);
  const [mealSurahsSummary, setMealSurahsSummary] = useState<MealSurahSummary[]>([]);
  const [mealJumpTargetRef, setMealJumpTargetRef] = useState<string | null>(null);

  // Origin-preserving navigation history stack (synced with browser history)
  const [navHistory, setNavHistory] = useState<NavSnapshot[]>([]);
  const navHistoryRef = useRef<NavSnapshot[]>([]);
  const [pendingScrollRestore, setPendingScrollRestore] = useState<{
    ticket: number;
    anchorTestId: string | null;
    expectWordCard?: boolean;
    scrollY: number;
  } | null>(null);
  const [restoredAnchorTestId, setRestoredAnchorTestId] = useState<string | null>(null);

  const currentStateRef = useRef<Omit<NavSnapshot, 'scrollY' | 'anchorTestId' | 'anchorAyahRef'>>({
    activeTab: initialEnvelope.settings.defaultTab,
    selectedSlug: null,
    mealSurah: 1,
    mealSubTab: 'reader',
    mealAyahPage: 1,
    mealInSurahQuery: '',
    mealShowAllAyahs: false,
    mealReadFilter: 'all',
    mealGlobalQuery: '',
    mealSelectedWord: null,
    tefsirSurah: 1,
    tefsirMode: 'mushaf',
    workbenchRef: '76:3',
    workbenchTokenIndex: null,
    mesaniMode: 'pairs',
    mapSlug: 'kufr_kfr',
    compareLeft: 'kufr_kfr',
    compareRight: 'sukr_skr',
  });

  currentStateRef.current = {
    activeTab,
    selectedSlug,
    mealSurah,
    mealSubTab,
    mealAyahPage,
    mealInSurahQuery,
    mealShowAllAyahs,
    mealReadFilter,
    mealGlobalQuery,
    mealSelectedWord,
    tefsirSurah,
    tefsirMode,
    workbenchRef,
    workbenchTokenIndex,
    mesaniMode,
    mapSlug,
    compareLeft,
    compareRight,
  };

  const hasUnsavedChanges = !areSettingsEqual(settings, savedSettings);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.theme === 'dark');
    document.documentElement.style.fontSize = `${(settings.zoom / 100) * 16}px`;
    document.documentElement.dataset.fontSize = String(settings.fontSize);
    document.documentElement.dataset.pageWidth = settings.widthMode;
  }, [settings.theme, settings.zoom, settings.fontSize, settings.widthMode]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!e.altKey || e.ctrlKey || e.metaKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }
      if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setSettings((p) => ({ ...p, zoom: stepZoom(p.zoom, 'in') }));
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        setSettings((p) => ({ ...p, zoom: stepZoom(p.zoom, 'out') }));
      } else if (e.key === '0') {
        e.preventDefault();
        setSettings((p) => ({ ...p, zoom: ZOOM_DEFAULT }));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
      setNotesLastSavedAt(new Date().toISOString());
    } catch {
      // Ignore storage quota errors
    }
  }, [notes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(READING_STORAGE_KEY, JSON.stringify(readingProgress));
      setNotesLastSavedAt(new Date().toISOString());
    } catch {
      // Ignore storage quota errors
    }
  }, [readingProgress]);

  useEffect(() => {
    let cancelled = false;

    Promise.all([
      fetch('/api/overview').then((r) => (r.ok ? r.json() : null)),
      fetch('/api/stages').then((r) => (r.ok ? r.json() : null)),
      fetch('/api/meal').then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([ov, st, mealOv]) => {
        if (cancelled) return;
        if (ov) setOverview(ov as CorpusOverview);
        if (st && Array.isArray(st.stages)) setStages(st.stages as StageInfo[]);
        if (mealOv && Array.isArray(mealOv.surahs)) {
          setMealSurahsSummary(mealOv.surahs as MealSurahSummary[]);
        }
        setStagesLoading(false);
      })
      .catch(() => {
        if (!cancelled) setStagesLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Clear visual highlight ring on the restored ayah/card shortly after scrolling back
  useEffect(() => {
    if (!restoredAnchorTestId) return;
    const timer = window.setTimeout(() => {
      setRestoredAnchorTestId(null);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [restoredAnchorTestId]);

  // Wait until async view content mounts before restoring exact anchor element or scrollY
  useEffect(() => {
    if (!pendingScrollRestore) return;

    const { anchorTestId, expectWordCard, scrollY } = pendingScrollRestore;
    let done = false;
    let rafId = 0;

    const finish = (matchedAnchor: string | null) => {
      if (done) return;
      done = true;
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fallbackTimer);
      window.removeEventListener('wheel', cancelOnUserScroll);
      window.removeEventListener('touchstart', cancelOnUserScroll);
      window.removeEventListener('keydown', cancelOnUserKey);
      setPendingScrollRestore(null);
      if (matchedAnchor) {
        setRestoredAnchorTestId(matchedAnchor);
      }
    };

    const cancelOnUserScroll = () => finish(null);
    const cancelOnUserKey = (e: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(e.key)) {
        finish(null);
      }
    };

    const tryRestore = () => {
      if (done) return;

      if (anchorTestId) {
        const selector = `[data-testid="${anchorTestId.replace(/"/g, '\\"')}"]`;
        const el = document.querySelector(selector);
        if (el instanceof HTMLElement && el.getBoundingClientRect().height > 0) {
          const wordCardEl = expectWordCard
            ? el.querySelector('[data-testid="meal-word-info-card"]')
            : null;
          if (expectWordCard && (!(wordCardEl instanceof HTMLElement) || wordCardEl.getBoundingClientRect().height === 0)) {
            return;
          }

          const maxScroll = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight
          );
          if (scrollY > 0 && maxScroll >= scrollY - 24) {
            window.scrollTo({ top: Math.min(scrollY, maxScroll), behavior: 'instant' });
            finish(anchorTestId);
            return;
          }
          const targetEl = wordCardEl instanceof HTMLElement ? wordCardEl : el;
          targetEl.scrollIntoView({ behavior: 'instant', block: 'center' });
          if (scrollY <= 0 || maxScroll >= scrollY - 240) {
            finish(anchorTestId);
          }
          return;
        }
        return;
      }

      if (scrollY <= 0) {
        window.scrollTo({ top: 0, behavior: 'instant' });
        finish(null);
        return;
      }

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      if (maxScroll >= scrollY - 8) {
        window.scrollTo({ top: scrollY, behavior: 'instant' });
        finish(null);
      }
    };

    const observer = new MutationObserver(() => {
      tryRestore();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('wheel', cancelOnUserScroll, { passive: true });
    window.addEventListener('touchstart', cancelOnUserScroll, { passive: true });
    window.addEventListener('keydown', cancelOnUserKey);

    rafId = window.requestAnimationFrame(() => {
      tryRestore();
      if (!done) {
        rafId = window.requestAnimationFrame(() => tryRestore());
      }
    });

    const fallbackTimer = window.setTimeout(() => {
      if (!done) {
        if (anchorTestId) {
          const selector = `[data-testid="${anchorTestId.replace(/"/g, '\\"')}"]`;
          const el = document.querySelector(selector);
          if (el instanceof HTMLElement && el.getBoundingClientRect().height > 0) {
            const wordCardEl = expectWordCard
              ? el.querySelector('[data-testid="meal-word-info-card"]')
              : null;
            const targetEl = wordCardEl instanceof HTMLElement ? wordCardEl : el;
            targetEl.scrollIntoView({ behavior: 'instant', block: 'center' });
            finish(anchorTestId);
            return;
          }
        }
        if (scrollY > 0) {
          window.scrollTo({ top: scrollY, behavior: 'instant' });
        }
        finish(null);
      }
    }, 3500);

    return () => {
      done = true;
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fallbackTimer);
      window.removeEventListener('wheel', cancelOnUserScroll);
      window.removeEventListener('touchstart', cancelOnUserScroll);
      window.removeEventListener('keydown', cancelOnUserKey);
    };
  }, [pendingScrollRestore]);

  const applySnapshot = (snap: NavSnapshot, restoreScroll = true) => {
    setActiveTab(snap.activeTab);
    setSelectedSlug(snap.selectedSlug);
    setMealSurah(snap.mealSurah);
    setMealSubTab(snap.mealSubTab);
    setMealAyahPage(snap.mealAyahPage);
    setMealInSurahQuery(snap.mealInSurahQuery);
    setMealShowAllAyahs(Boolean(snap.mealShowAllAyahs));
    setMealReadFilter(snap.mealReadFilter ?? 'all');
    setMealGlobalQuery(snap.mealGlobalQuery ?? '');
    setMealSelectedWord(snap.mealSelectedWord ?? null);
    if (snap.tefsirSurah) setTefsirSurah(snap.tefsirSurah);
    if (snap.tefsirMode) setTefsirMode(snap.tefsirMode);
    setWorkbenchRef(snap.workbenchRef);
    setWorkbenchTokenIndex(snap.workbenchTokenIndex ?? null);
    setMesaniMode(snap.mesaniMode);
    setMapSlug(snap.mapSlug);
    setCompareLeft(snap.compareLeft);
    setCompareRight(snap.compareRight);

    if (restoreScroll) {
      setMealJumpTargetRef(null);
      setPendingScrollRestore({
        ticket: Date.now() + Math.random(),
        anchorTestId: snap.anchorTestId ?? null,
        expectWordCard: Boolean(snap.mealSelectedWord),
        scrollY: Math.max(0, snap.scrollY),
      });
    } else {
      setPendingScrollRestore(null);
      setRestoredAnchorTestId(null);
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
    }
  };

  const transitionTo = (
    patch: Partial<Omit<NavSnapshot, 'scrollY' | 'anchorTestId' | 'anchorAyahRef'>>,
    origin?: NavOriginHint
  ) => {
    const current: NavSnapshot = {
      ...currentStateRef.current,
      mealSelectedWord:
        origin?.mealSelectedWord !== undefined
          ? origin.mealSelectedWord
          : currentStateRef.current.mealSelectedWord,
      workbenchTokenIndex:
        origin?.workbenchTokenIndex !== undefined
          ? origin.workbenchTokenIndex
          : currentStateRef.current.workbenchTokenIndex,
      scrollY: Math.round(window.scrollY || 0),
      anchorTestId: origin?.anchorTestId ?? null,
      anchorAyahRef: origin?.ayahRef ?? null,
    };
    const next: NavSnapshot = {
      ...currentStateRef.current,
      ...patch,
      scrollY: 0,
      anchorTestId: null,
      anchorAyahRef: null,
    };

    const updatedStack = pushNavHistory(navHistoryRef.current, current, next);
    if (updatedStack !== navHistoryRef.current) {
      navHistoryRef.current = updatedStack;
      setNavHistory(updatedStack);
      try {
        window.history.pushState({ tabulaRasaNav: true, depth: updatedStack.length }, '');
      } catch {
        // Ignore history API restrictions inside sandboxed iframes
      }
    }

    applySnapshot(next, false);
  };

  const handleGoBack = () => {
    const { previous, remaining } = popNavHistory(navHistoryRef.current);
    if (previous) {
      navHistoryRef.current = remaining;
      setNavHistory(remaining);
      applySnapshot(previous, true);
      return;
    }
    if (selectedSlug) {
      setSelectedSlug(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  useEffect(() => {
    const onPopState = () => {
      const { previous, remaining } = popNavHistory(navHistoryRef.current);
      if (previous) {
        navHistoryRef.current = remaining;
        setNavHistory(remaining);
        applySnapshot(previous, true);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const persistSettingsSnapshot = (nextSettings: AppSettings) => {
    const timestamp = new Date().toISOString();
    const envelope: StoredSettingsEnvelope = {
      version: 2,
      savedAt: timestamp,
      settings: nextSettings,
    };
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(envelope));
    } catch {
      // Ignore storage quota errors
    }
    setSavedSettings(nextSettings);
    setSavedAt(timestamp);
  };

  const handleSetTheme = (nextTheme: ThemeMode) => {
    const nextLive = { ...settingsRef.current, theme: nextTheme };
    setSettings(nextLive);
    // Persist theme immediately so reloading keeps Dark/Light choice while preserving other saved fields
    const nextSaved = { ...savedSettings, theme: nextTheme };
    const timestamp = new Date().toISOString();
    try {
      window.localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify({ version: 2, savedAt: timestamp, settings: nextSaved } satisfies StoredSettingsEnvelope)
      );
    } catch {
      // Ignore storage quota errors
    }
    setSavedSettings(nextSaved);
    setSavedAt(timestamp);
  };

  const handleToggleTheme = () => {
    handleSetTheme(toggleTheme(settingsRef.current.theme));
  };

  const handleSetViewMode = (nextMode: AppViewMode) => {
    const nextLive = { ...settingsRef.current, viewMode: nextMode };
    setSettings(nextLive);
    // Persist viewMode immediately so reloading keeps Basit/Detaylı choice
    const nextSaved = { ...savedSettings, viewMode: nextMode };
    const timestamp = new Date().toISOString();
    try {
      window.localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify({ version: 2, savedAt: timestamp, settings: nextSaved } satisfies StoredSettingsEnvelope)
      );
    } catch {
      // Ignore storage quota errors
    }
    setSavedSettings(nextSaved);
    setSavedAt(timestamp);

    if (nextMode === 'simple') {
      setSelectedSlug(null);
      if (mealSubTab === 'glossary') {
        setMealSubTab('reader');
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else if (mealSubTab === 'notes') {
      setMealSubTab('reader');
      setActiveTab('notes');
    }
  };

  const handleSaveAllSettings = () => {
    persistSettingsSnapshot(settingsRef.current);
  };

  const handleRevertUnsaved = () => {
    setSettings(savedSettings);
  };

  const handleResetDefaults = () => {
    setSettings({ ...DEFAULT_APP_SETTINGS });
  };

  const handleExportBackup = () => {
    const json = serializeSettingsBackup(settingsRef.current, favorites);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tabula-rasa-ayarlar-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (rawJson: string): { ok: boolean; message: string } => {
    const parsed = parseSettingsBackup(rawJson);
    if (!parsed.ok) {
      return { ok: false, message: parsed.error };
    }
    setSettings(parsed.settings);
    persistSettingsSnapshot(parsed.settings);
    if (parsed.favorites !== null) {
      setFavorites(parsed.favorites);
    }
    return {
      ok: true,
      message:
        parsed.favorites !== null
          ? `Ayarlar ve ${parsed.favorites.length} favori kök geri yüklendi ve kaydedildi.`
          : 'Ayarlar geri yüklendi ve kaydedildi.',
    };
  };

  const handleNavigate = (tab: ActiveTab) => {
    transitionTo({ activeTab: tab, selectedSlug: null });
  };

  const handleSelectRoot = (slug: string, origin?: NavOriginHint) => {
    transitionTo({ selectedSlug: slug }, origin);
  };

  const handleAskAboutRoot = (root: { slug: string; root: string; concept_name: string }) => {
    setQaScopedRoot(root);
    transitionTo({ activeTab: 'qa', selectedSlug: null });
  };

  const handleOpenInMap = (slug: string) => {
    transitionTo({
      activeTab: 'mesani',
      selectedSlug: null,
      mesaniMode: 'map',
      mapSlug: slug,
    });
  };

  const handleCompareRoot = (leftSlug: string, rightSlug?: string) => {
    const nextRight =
      rightSlug && rightSlug !== leftSlug
        ? rightSlug
        : compareRight === leftSlug
          ? leftSlug === 'kufr_kfr'
            ? 'sukr_skr'
            : 'kufr_kfr'
          : compareRight;
    transitionTo({
      activeTab: 'mesani',
      selectedSlug: null,
      mesaniMode: 'compare',
      compareLeft: leftSlug,
      compareRight: nextRight,
    });
  };

  const handleOpenAyahWorkbench = (ref: string, origin?: NavOriginHint) => {
    transitionTo(
      {
        activeTab: 'ayahs',
        selectedSlug: null,
        workbenchRef: ref,
        workbenchTokenIndex: null,
      },
      origin
    );
  };

  const handleToggleFavorite = (item: LearningPathItem) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.slug === item.slug);
      return exists ? prev.filter((f) => f.slug !== item.slug) : [item, ...prev];
    });
  };

  const handleCreateNote = (input: {
    title: string;
    content: string;
    ayahRef?: string | null;
    tags?: string;
  }) => {
    const created = createStudyNote(input);
    setNotes((prev) => [created, ...prev]);
  };

  const handleUpdateNote = (
    id: string,
    patch: {
      title: string;
      content: string;
      ayahRef?: string | null;
      tags?: string;
    }
  ) => {
    setNotes((prev) => updateStudyNote(prev, id, patch));
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => deleteStudyNote(prev, id));
  };

  const handleToggleReadAyah = (surah: number, ayah: number, surahName?: string) => {
    setReadingProgress((prev) => toggleReadAyahState(prev, surah, ayah, surahName));
  };

  const handleSetSurahReadStatus = (
    surah: number,
    ayahCount: number,
    markAsRead: boolean,
    surahName?: string
  ) => {
    setReadingProgress((prev) =>
      setSurahReadStatus(prev, surah, ayahCount, markAsRead, surahName)
    );
  };

  const handleBookmarkAyah = (surah: number, ayah: number, surahName?: string) => {
    setReadingProgress((prev) => updateLastReadBookmark(prev, surah, ayah, surahName));
  };

  const handleExportNotesJson = (includeReading: boolean) => {
    const json = serializeNotesAndReadingExport(
      notes,
      includeReading ? readingProgress : undefined
    );
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tabula-rasa-notlar-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleImportNotesJson = (
    rawJson: string,
    mode: 'merge' | 'replace'
  ): { ok: boolean; message: string } => {
    const parsed = parseNotesAndReadingImport(rawJson);
    if (!parsed.ok) {
      return { ok: false, message: parsed.error };
    }

    if (mode === 'replace') {
      setNotes(parsed.notes);
      if (parsed.readingProgress) {
        setReadingProgress(parsed.readingProgress);
      }
    } else {
      setNotes((prev) => mergeStudyNotes(prev, parsed.notes));
      if (parsed.readingProgress) {
        setReadingProgress((prev) => mergeReadingProgress(prev, parsed.readingProgress!));
      }
    }

    const readCount = parsed.readingProgress
      ? Object.keys(parsed.readingProgress.readAyahs).length
      : 0;
    const modeLabel = mode === 'replace' ? 'üzerine yazılarak' : 'birleştirilerek';
    return {
      ok: true,
      message:
        readCount > 0
          ? `${parsed.notes.length} not ve ${readCount} okundu işareti ${modeLabel} içe aktarıldı.`
          : `${parsed.notes.length} not ${modeLabel} içe aktarıldı.`,
    };
  };

  const handleJumpToMealAyah = (
    surah: number,
    ayah?: number | null,
    origin?: NavOriginHint
  ) => {
    const targetAyah = ayah && ayah >= 1 ? ayah : 1;
    transitionTo(
      {
        activeTab: 'meal',
        selectedSlug: null,
        mealSurah: surah,
        mealSubTab: 'reader',
        mealAyahPage: Math.max(1, Math.ceil(targetAyah / 25)),
        mealInSurahQuery: '',
        mealShowAllAyahs: false,
        mealReadFilter: 'all',
        mealSelectedWord: null,
      },
      origin
    );
    setMealJumpTargetRef(`${surah}:${targetAyah}`);
  };

  const handleOpenTefsirAyah = (
    surah: number,
    ayah?: number | null,
    origin?: NavOriginHint
  ) => {
    const targetAyah = ayah && ayah >= 1 ? ayah : 1;
    setTefsirJumpTargetRef(`${surah}:${targetAyah}`);
    transitionTo(
      {
        activeTab: 'tefsir',
        selectedSlug: null,
        tefsirSurah: surah,
        tefsirMode,
      },
      origin
    );
  };

  const handleResumeLastReadFromAnywhere = () => {
    if (readingProgress.lastRead) {
      handleJumpToMealAyah(readingProgress.lastRead.surah, readingProgress.lastRead.ayah);
    } else {
      handleJumpToMealAyah(1, 1);
    }
  };

  const overallReadingStats = useMemo(
    () => computeOverallReadingStats(readingProgress.readAyahs, mealSurahsSummary),
    [readingProgress.readAyahs, mealSurahsSummary]
  );

  const lastHistoryItem = navHistory.length > 0 ? navHistory[navHistory.length - 1] : null;
  const backLabel = getBackButtonLabel(lastHistoryItem);

  const isSimpleMode = settings.viewMode === 'simple';

  const simpleModeNotesPanel = isSimpleMode ? (
    <NotesView
      notes={notes}
      readingProgress={readingProgress}
      overallStats={overallReadingStats}
      lastSavedAt={notesLastSavedAt}
      onCreateNote={handleCreateNote}
      onUpdateNote={handleUpdateNote}
      onDeleteNote={handleDeleteNote}
      onExportJson={handleExportNotesJson}
      onImportJson={handleImportNotesJson}
      onJumpToAyah={(surah, ayah) => {
        const targetAyah = ayah && ayah >= 1 ? ayah : 1;
        setMealJumpTargetRef(`${surah}:${targetAyah}`);
        setMealSurah(surah);
        setMealSubTab('reader');
        setMealAyahPage(Math.max(1, Math.ceil(targetAyah / 25)));
        setMealInSurahQuery('');
      }}
      onResumeLastRead={() => {
        if (readingProgress.lastRead) {
          const { surah, ayah } = readingProgress.lastRead;
          setMealJumpTargetRef(`${surah}:${ayah}`);
          setMealSurah(surah);
          setMealSubTab('reader');
          setMealAyahPage(Math.max(1, Math.ceil(ayah / 25)));
          setMealInSurahQuery('');
        } else {
          setMealSurah(1);
          setMealSubTab('reader');
          setMealAyahPage(1);
        }
      }}
    />
  ) : null;

  const showTopBackBar =
    !selectedSlug &&
    Boolean(lastHistoryItem) &&
    (!isSimpleMode ||
      lastHistoryItem?.activeTab === 'meal' ||
      lastHistoryItem?.activeTab === 'tefsir');

  return (
    <AyahJumpContext.Provider value={handleJumpToMealAyah}>
      <div className="min-h-screen flex flex-col bg-[#F9F7F2] dark:bg-[#131210] text-[#1C1917] dark:text-[#F4F1EA] transition-colors duration-200">
        <TopBar
          activeTab={isSimpleMode ? (activeTab === 'tefsir' ? 'tefsir' : 'meal') : activeTab}
          onNavigate={(tab) => {
            if (isSimpleMode) {
              if (tab === 'tefsir') {
                setActiveTab('tefsir');
                window.scrollTo({ top: 0, behavior: 'auto' });
                return;
              }
              setActiveTab('meal');
              setMealSubTab('reader');
              window.scrollTo({ top: 0, behavior: 'auto' });
              return;
            }
            handleNavigate(tab);
          }}
          theme={settings.theme}
          onToggleTheme={handleToggleTheme}
          viewMode={settings.viewMode}
          onSetViewMode={handleSetViewMode}
          backBar={showTopBackBar ? { label: backLabel, onBack: handleGoBack } : null}
        />

        <main className="flex-1">
          {isSimpleMode && activeTab === 'tefsir' ? (
            <TefsirView
              selectedSurah={tefsirSurah}
              onSelectedSurahChange={setTefsirSurah}
              mode={tefsirMode}
              onModeChange={setTefsirMode}
              jumpTargetRef={tefsirJumpTargetRef}
              onClearJumpTarget={() => setTefsirJumpTargetRef(null)}
              restoredAnchorTestId={restoredAnchorTestId}
              onSelectRoot={(slug, origin) => {
                handleSetViewMode('detailed');
                handleSelectRoot(slug, origin);
              }}
              onOpenAyahWorkbench={(ref, origin) => {
                handleSetViewMode('detailed');
                handleOpenAyahWorkbench(ref, origin);
              }}
              onJumpToMealAyah={handleJumpToMealAyah}
            />
          ) : isSimpleMode ? (
            <MealView
              simpleMode
              notesPanel={simpleModeNotesPanel}
              selectedSurah={mealSurah}
              onSelectedSurahChange={setMealSurah}
              subTab={mealSubTab === 'glossary' ? 'reader' : mealSubTab}
              onSubTabChange={setMealSubTab}
              ayahPage={mealAyahPage}
              onAyahPageChange={setMealAyahPage}
              inSurahQuery={mealInSurahQuery}
              onInSurahQueryChange={setMealInSurahQuery}
              showAllAyahs={mealShowAllAyahs}
              onShowAllAyahsChange={setMealShowAllAyahs}
              readFilter={mealReadFilter}
              onReadFilterChange={setMealReadFilter}
              globalQuery={mealGlobalQuery}
              onGlobalQueryChange={setMealGlobalQuery}
              selectedWord={mealSelectedWord}
              onSelectedWordChange={setMealSelectedWord}
              restoredAnchorTestId={restoredAnchorTestId}
              jumpTargetRef={mealJumpTargetRef}
              onClearJumpTarget={() => setMealJumpTargetRef(null)}
              notes={notes}
              readingProgress={readingProgress}
              onToggleReadAyah={handleToggleReadAyah}
              onSetSurahReadStatus={handleSetSurahReadStatus}
              onBookmarkAyah={handleBookmarkAyah}
              onQuickCreateNote={handleCreateNote}
              onDeleteNote={handleDeleteNote}
              onOpenNotes={() => setMealSubTab('notes')}
              onSelectRoot={handleSelectRoot}
              onOpenAyahWorkbench={handleOpenAyahWorkbench}
              onOpenTefsir={handleOpenTefsirAyah}
              onJumpToAyah={handleJumpToMealAyah}
            />
        ) : selectedSlug ? (
          <RootDossierView
            slug={selectedSlug}
            backLabel={backLabel}
            onBack={handleGoBack}
            onSelectRoot={handleSelectRoot}
            onAskAboutRoot={handleAskAboutRoot}
            onOpenInMap={handleOpenInMap}
            onCompareRoot={handleCompareRoot}
            onOpenAyahWorkbench={handleOpenAyahWorkbench}
            isFavorite={favorites.some((f) => f.slug === selectedSlug)}
            onToggleFavorite={handleToggleFavorite}
          />
        ) : activeTab === 'catalog' ? (
          <RootCatalogView
            overview={overview}
            stages={stages}
            onSelectRoot={handleSelectRoot}
            onOpenMeal={() => handleNavigate('meal')}
            onOpenAyahWorkbench={() => handleNavigate('ayahs')}
            onOpenCards={() => handleNavigate('cards')}
          />
        ) : activeTab === 'meal' ? (
          <MealView
            selectedSurah={mealSurah}
            onSelectedSurahChange={setMealSurah}
            subTab={mealSubTab === 'notes' ? 'reader' : mealSubTab}
            onSubTabChange={setMealSubTab}
            ayahPage={mealAyahPage}
            onAyahPageChange={setMealAyahPage}
            inSurahQuery={mealInSurahQuery}
            onInSurahQueryChange={setMealInSurahQuery}
            showAllAyahs={mealShowAllAyahs}
            onShowAllAyahsChange={setMealShowAllAyahs}
            readFilter={mealReadFilter}
            onReadFilterChange={setMealReadFilter}
            globalQuery={mealGlobalQuery}
            onGlobalQueryChange={setMealGlobalQuery}
            selectedWord={mealSelectedWord}
            onSelectedWordChange={setMealSelectedWord}
            restoredAnchorTestId={restoredAnchorTestId}
            jumpTargetRef={mealJumpTargetRef}
            onClearJumpTarget={() => setMealJumpTargetRef(null)}
            notes={notes}
            readingProgress={readingProgress}
            onToggleReadAyah={handleToggleReadAyah}
            onSetSurahReadStatus={handleSetSurahReadStatus}
            onBookmarkAyah={handleBookmarkAyah}
            onQuickCreateNote={handleCreateNote}
            onDeleteNote={handleDeleteNote}
            onOpenNotes={() => handleNavigate('notes')}
            onSelectRoot={handleSelectRoot}
            onOpenAyahWorkbench={handleOpenAyahWorkbench}
            onOpenTefsir={handleOpenTefsirAyah}
            onJumpToAyah={handleJumpToMealAyah}
          />
        ) : activeTab === 'tefsir' ? (
          <TefsirView
            selectedSurah={tefsirSurah}
            onSelectedSurahChange={setTefsirSurah}
            mode={tefsirMode}
            onModeChange={setTefsirMode}
            jumpTargetRef={tefsirJumpTargetRef}
            onClearJumpTarget={() => setTefsirJumpTargetRef(null)}
            restoredAnchorTestId={restoredAnchorTestId}
            onSelectRoot={handleSelectRoot}
            onOpenAyahWorkbench={handleOpenAyahWorkbench}
            onJumpToMealAyah={handleJumpToMealAyah}
          />
        ) : activeTab === 'cards' ? (
          <QuranKnowledgeDeck
            standalone
            restoredAnchorTestId={pendingScrollRestore?.anchorTestId ?? restoredAnchorTestId}
            onSelectRoot={handleSelectRoot}
            onJumpToAyah={handleJumpToMealAyah}
          />
        ) : activeTab === 'notes' ? (
          <NotesView
            notes={notes}
            readingProgress={readingProgress}
            overallStats={overallReadingStats}
            lastSavedAt={notesLastSavedAt}
            onCreateNote={handleCreateNote}
            onUpdateNote={handleUpdateNote}
            onDeleteNote={handleDeleteNote}
            onExportJson={handleExportNotesJson}
            onImportJson={handleImportNotesJson}
            onJumpToAyah={handleJumpToMealAyah}
            onResumeLastRead={handleResumeLastReadFromAnywhere}
          />
        ) : activeTab === 'mesani' ? (
          <MesaniExplorerView
            initialMode={mesaniMode}
            initialMapSlug={mapSlug}
            initialCompareLeft={compareLeft}
            initialCompareRight={compareRight}
            onSelectRoot={handleSelectRoot}
            onOpenAyahWorkbench={handleOpenAyahWorkbench}
          />
        ) : activeTab === 'particles' ? (
          <ParticlesView onOpenAyahWorkbench={handleOpenAyahWorkbench} />
        ) : activeTab === 'ayahs' ? (
          <AyahSearchView
            initialWorkbenchRef={workbenchRef}
            initialTokenIndex={workbenchTokenIndex}
            onSelectedTokenIndexChange={setWorkbenchTokenIndex}
            onSelectRoot={handleSelectRoot}
            onAskAboutRoot={handleAskAboutRoot}
            onOpenInMap={handleOpenInMap}
            onJumpToAyah={handleJumpToMealAyah}
          />
        ) : activeTab === 'qa' ? (
          <QaAssistantView
            messages={qaMessages}
            onMessagesChange={setQaMessages}
            scopedRoot={qaScopedRoot}
            onClearScope={() => setQaScopedRoot(null)}
            onSelectRoot={handleSelectRoot}
            level={settings.qaLevel}
            onLevelChange={(lvl) => setSettings((p) => ({ ...p, qaLevel: lvl }))}
            provider={settings.qaProvider}
            model={settings.qaModel}
            onProviderChange={(nextProvider, defaultModel) =>
              setSettings((p) => ({ ...p, qaProvider: nextProvider, qaModel: defaultModel }))
            }
            onModelChange={(nextModel) => setSettings((p) => ({ ...p, qaModel: nextModel }))}
          />
        ) : (
          <StudyHubView
            stages={stages}
            stagesLoading={stagesLoading}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectRoot={handleSelectRoot}
          />
        )}
      </main>

      <footer className="pb-16 sm:pb-6 border-t border-stone-200 dark:border-stone-800 bg-[#F4F1EA]/60 dark:bg-[#181613]/90">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-stone-500 dark:text-stone-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>
            {isSimpleMode
              ? 'Tabula Rasa — Türkçe Kur’an Çevirisi ve Açıklaması'
              : 'Tabula Rasa — Türkçe Kur’an Çevirisi, Açıklaması ve Kök Sözlüğü'}
          </span>
          {!isSimpleMode && (
            <div className="flex flex-wrap items-center gap-4">
              <GlossaryModalButton />
            </div>
          )}
        </div>
      </footer>

      <ViewportControls
        settings={settings}
        hasUnsavedChanges={hasUnsavedChanges}
        savedAt={savedAt}
        favoritesCount={favorites.length}
        onSetTheme={handleSetTheme}
        onSetViewMode={handleSetViewMode}
        onZoomIn={() => setSettings((p) => ({ ...p, zoom: stepZoom(p.zoom, 'in') }))}
        onZoomOut={() => setSettings((p) => ({ ...p, zoom: stepZoom(p.zoom, 'out') }))}
        onZoomReset={() => setSettings((p) => ({ ...p, zoom: ZOOM_DEFAULT }))}
        onFontIncrease={() => setSettings((p) => ({ ...p, fontSize: stepFontSize(p.fontSize, 'up') }))}
        onFontDecrease={() => setSettings((p) => ({ ...p, fontSize: stepFontSize(p.fontSize, 'down') }))}
        onFontReset={() => setSettings((p) => ({ ...p, fontSize: FONT_SIZE_DEFAULT }))}
        onSetFontSize={(size) => setSettings((p) => ({ ...p, fontSize: clampFontSize(size) }))}
        onSetWidth={(mode) => setSettings((p) => ({ ...p, widthMode: mode }))}
        onSetQaLevel={(lvl) => setSettings((p) => ({ ...p, qaLevel: lvl }))}
        onSetDefaultTab={(tab) => setSettings((p) => ({ ...p, defaultTab: tab }))}
        onSaveAll={handleSaveAllSettings}
        onRevertUnsaved={handleRevertUnsaved}
        onResetDefaults={handleResetDefaults}
        onExportBackup={handleExportBackup}
        onImportBackup={handleImportBackup}
      />
      </div>
    </AyahJumpContext.Provider>
  );
}
