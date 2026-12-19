import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Search,
  Shuffle,
  X,
} from 'lucide-react';
import {
  CATEGORY_LABELS,
  KNOWLEDGE_CATEGORIES,
  QURAN_KNOWLEDGE_CARDS,
  filterKnowledgeCards,
  getKnowledgeCategoryCounts,
  paginateKnowledgeCards,
  parseAyahRefParts,
  type KnowledgeCardCategory,
  type QuranKnowledgeCard,
} from '../lib/quranKnowledgeCards';
import { ProperNameText } from './ProperNameText';
import type { NavOriginHint } from '../lib/navHistory';
import type { KeyAyahMealExample } from '../types/corpus';

interface QuranKnowledgeDeckProps {
  standalone?: boolean;
  activeSurah?: number | null;
  activeSurahName?: string | null;
  restoredAnchorTestId?: string | null;
  onSelectRoot: (slug: string, origin?: NavOriginHint) => void;
  onJumpToAyah: (surah: number, ayah: number, origin?: NavOriginHint) => void;
}

const CARDS_PER_PAGE = 6;
const COLLAPSE_STORAGE_KEY = 'tabula_rasa_knowledge_deck_collapsed_v1';
const MEAL_REF_CACHE = new Map<string, KeyAyahMealExample>();

export const QuranKnowledgeDeck: React.FC<QuranKnowledgeDeckProps> = ({
  standalone = false,
  activeSurah = null,
  activeSurahName = null,
  restoredAnchorTestId = null,
  onSelectRoot,
  onJumpToAyah,
}) => {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    if (standalone) return false;
    try {
      return window.localStorage.getItem(COLLAPSE_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const effectivelyCollapsed = standalone ? false : isCollapsed;
  const initialRestoredCardId =
    restoredAnchorTestId && restoredAnchorTestId.startsWith('knowledge-card-')
      ? restoredAnchorTestId.replace('knowledge-card-', '')
      : null;
  const initialRestoredIndex = initialRestoredCardId
    ? QURAN_KNOWLEDGE_CARDS.findIndex((c) => c.id === initialRestoredCardId)
    : -1;

  const [category, setCategory] = useState<KnowledgeCardCategory>('all');
  const [query, setQuery] = useState('');
  const [onlyActiveSurah, setOnlyActiveSurah] = useState(false);
  const [page, setPage] = useState(() =>
    initialRestoredIndex >= 0 ? Math.floor(initialRestoredIndex / CARDS_PER_PAGE) + 1 : 1
  );
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() =>
    initialRestoredCardId ? { [initialRestoredCardId]: true } : {}
  );
  const [revealAll, setRevealAll] = useState(false);
  const [highlightedCardId, setHighlightedCardId] = useState<string | null>(null);
  const [mealCacheVersion, setMealCacheVersion] = useState(0);

  const categoryCounts = useMemo(() => getKnowledgeCategoryCounts(QURAN_KNOWLEDGE_CARDS), []);

  const activeSurahMatchCount = useMemo(() => {
    if (activeSurah === null) return 0;
    return QURAN_KNOWLEDGE_CARDS.filter((c) => c.surahNumbers.includes(activeSurah)).length;
  }, [activeSurah]);

  // Reset surah-only filter if user leaves Meal or switches to a surah without direct cards
  useEffect(() => {
    if (activeSurah === null || activeSurahMatchCount === 0) {
      setOnlyActiveSurah(false);
    }
  }, [activeSurah, activeSurahMatchCount]);

  // If Back navigation targets a knowledge card, ensure the deck is expanded, on its page, and open
  useEffect(() => {
    if (!restoredAnchorTestId || !restoredAnchorTestId.startsWith('knowledge-card-')) return;
    const targetId = restoredAnchorTestId.replace('knowledge-card-', '');
    const cardIdx = QURAN_KNOWLEDGE_CARDS.findIndex((c) => c.id === targetId);
    if (cardIdx >= 0) {
      setCategory('all');
      setQuery('');
      setOnlyActiveSurah(false);
      setPage(Math.floor(cardIdx / CARDS_PER_PAGE) + 1);
    }
    setIsCollapsed(false);
    setExpandedIds((prev) => ({ ...prev, [targetId]: true }));
  }, [restoredAnchorTestId]);

  useEffect(() => {
    if (!highlightedCardId) return;
    const timer = window.setTimeout(() => setHighlightedCardId(null), 2200);
    return () => window.clearTimeout(timer);
  }, [highlightedCardId]);

  const toggleCollapsed = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(COLLAPSE_STORAGE_KEY, next ? '1' : '0');
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const filteredCards = useMemo(
    () =>
      filterKnowledgeCards(QURAN_KNOWLEDGE_CARDS, {
        category,
        query,
        activeSurah,
        onlyActiveSurah,
      }),
    [category, query, activeSurah, onlyActiveSurah]
  );

  const paginated = useMemo(
    () => paginateKnowledgeCards(filteredCards, page, CARDS_PER_PAGE),
    [filteredCards, page]
  );

  const handleCategoryChange = (nextCategory: KnowledgeCardCategory) => {
    setCategory(nextCategory);
    setPage(1);
  };

  const handleQueryChange = (nextQuery: string) => {
    setQuery(nextQuery);
    setPage(1);
  };

  const toggleCard = (id: string) => {
    setExpandedIds((prev) => {
      const currentOpen = revealAll ? prev[id] !== false : Boolean(prev[id]);
      return { ...prev, [id]: !currentOpen };
    });
  };

  const isCardOpen = (id: string): boolean => {
    if (revealAll) {
      return expandedIds[id] !== false;
    }
    return Boolean(expandedIds[id]);
  };

  const openCardRefsKey = useMemo(() => {
    if (effectivelyCollapsed) return '';
    const refs = new Set<string>();
    for (const card of paginated.items) {
      const open = revealAll ? expandedIds[card.id] !== false : Boolean(expandedIds[card.id]);
      if (!open) continue;
      for (const ref of card.ayahRefs.slice(0, 3)) {
        if (!MEAL_REF_CACHE.has(ref)) {
          refs.add(ref);
        }
      }
    }
    return Array.from(refs).sort().join(',');
  }, [effectivelyCollapsed, paginated.items, expandedIds, revealAll, mealCacheVersion]);

  useEffect(() => {
    if (!openCardRefsKey) return;
    let cancelled = false;
    fetch(`/api/meal/refs?refs=${encodeURIComponent(openCardRefsKey)}`)
      .then((res) => (res.ok ? (res.json() as Promise<{ items?: KeyAyahMealExample[] }>) : null))
      .then((json) => {
        if (cancelled || !json?.items || json.items.length === 0) return;
        let added = 0;
        for (const item of json.items) {
          if (item.ref && item.meal_turkish) {
            MEAL_REF_CACHE.set(item.ref, item);
            added += 1;
          }
        }
        if (added > 0) {
          setMealCacheVersion((v) => v + 1);
        }
      })
      .catch(() => {
        // silent network failure; ayah jump links remain usable
      });
    return () => {
      cancelled = true;
    };
  }, [openCardRefsKey]);

  const handleToggleRevealAll = () => {
    setRevealAll((prev) => {
      const next = !prev;
      setExpandedIds({});
      return next;
    });
  };

  const handlePickRandomCard = () => {
    if (filteredCards.length === 0) return;
    const randomIndex = Math.floor(Math.random() * filteredCards.length);
    const chosen = filteredCards[randomIndex];
    const targetPage = Math.floor(randomIndex / CARDS_PER_PAGE) + 1;
    setPage(targetPage);
    setExpandedIds((prev) => ({ ...prev, [chosen.id]: true }));
    setHighlightedCardId(chosen.id);
  };

  const handleOpenAyahFromCard = (card: QuranKnowledgeCard, ref: string) => {
    const parsed = parseAyahRefParts(ref);
    if (!parsed) return;
    onJumpToAyah(parsed.surah, parsed.ayah, {
      anchorTestId: `knowledge-card-${card.id}`,
      ayahRef: ref,
    });
  };

  const handleOpenRootFromCard = (card: QuranKnowledgeCard, slug: string) => {
    onSelectRoot(slug, {
      anchorTestId: `knowledge-card-${card.id}`,
      ayahRef: card.ayahRefs[0] ?? null,
    });
  };

  return (
    <section
      aria-label="Kur'an Kök ve Bilgi Kartları"
      data-testid="quran-knowledge-deck"
      className={
        standalone
          ? ''
          : 'mt-14 border-t border-stone-200 dark:border-stone-800 bg-[#F4F1EA]/45 dark:bg-[#171512]/80'
      }
    >
      <div
        className={
          standalone
            ? 'mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8'
            : 'mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8'
        }
      >
        {/* Editorial Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
              <span>{standalone ? "Kur'an Kök ve Bilgi Kartları" : "Kur'an Bilgi Kartları"}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{QURAN_KNOWLEDGE_CARDS.length} Soru-Cevap</span>
              <span aria-hidden="true">·</span>
              <span>Muhkem Ayetler ve Kök Kavramlı</span>
              {activeSurah !== null && activeSurahMatchCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#1E3A8A] dark:text-[#7AA2F7] font-medium">
                    {activeSurah}. {activeSurahName ?? 'Sure'} öncelikli ({activeSurahMatchCount})
                  </span>
                </>
              )}
            </div>
            {standalone ? (
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 text-balance">
                Kısa Soru Başlıklarıyla Kur&apos;an Hafıza ve Kök Kartları
              </h1>
            ) : (
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 text-balance">
                Kısa Soru Başlıklarıyla Kur&apos;an Hafıza ve Kök Kartları
              </h2>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {!effectivelyCollapsed && (
              <>
                <button
                  type="button"
                  onClick={handlePickRandomCard}
                  disabled={filteredCards.length === 0}
                  data-testid="knowledge-random-btn"
                  className="inline-flex items-center gap-1.5 rounded-md border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-stone-200 hover:border-stone-400 dark:hover:border-stone-600 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  <span>Rastgele Kart</span>
                </button>
                <button
                  type="button"
                  onClick={handleToggleRevealAll}
                  data-testid="knowledge-reveal-all-btn"
                  className="inline-flex items-center gap-1.5 rounded-md border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-stone-200 hover:border-stone-400 dark:hover:border-stone-600 transition-colors whitespace-nowrap shrink-0"
                >
                  {revealAll ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  <span>{revealAll ? 'Cevapları Gizle' : 'Tüm Cevapları Aç'}</span>
                </button>
              </>
            )}
            {!standalone && (
              <button
                type="button"
                onClick={toggleCollapsed}
                aria-expanded={!isCollapsed}
                data-testid="knowledge-collapse-btn"
                className="inline-flex items-center gap-1 rounded-md border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] px-3 py-1.5 text-xs font-medium text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{isCollapsed ? 'Kartları Göster' : 'Gizle'}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    isCollapsed ? '' : 'rotate-180'
                  }`}
                />
              </button>
            )}
          </div>
        </div>

        {!effectivelyCollapsed && (
          <div className="mt-6 space-y-6">
            {/* Filter & Search Bar */}
            <div className="flex flex-col gap-3">
              <div
                role="tablist"
                aria-label="Bilgi kartı kategorileri"
                className="flex flex-wrap items-center gap-1 rounded-lg border border-stone-200/80 dark:border-stone-800 bg-[#EFECE4]/70 dark:bg-[#141310] p-1 w-full sm:w-fit max-w-full"
              >
                {KNOWLEDGE_CATEGORIES.map((cat) => {
                  const active = category === cat.id && !onlyActiveSurah;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      data-testid={`knowledge-cat-${cat.id}`}
                      onClick={() => {
                        setOnlyActiveSurah(false);
                        handleCategoryChange(cat.id);
                      }}
                      className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                        active
                          ? 'bg-white dark:bg-[#23201C] text-stone-900 dark:text-stone-100 shadow-xs'
                          : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                      }`}
                    >
                      {cat.shortLabel} ({categoryCounts[cat.id]})
                    </button>
                  );
                })}

                {activeSurah !== null && activeSurahMatchCount > 0 && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={onlyActiveSurah}
                    data-testid="knowledge-cat-active-surah"
                    onClick={() => {
                      setOnlyActiveSurah((prev) => !prev);
                      setCategory('all');
                      setPage(1);
                    }}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                      onlyActiveSurah
                        ? 'bg-[#1E3A8A] text-white dark:bg-[#7AA2F7] dark:text-[#131210]'
                        : 'text-[#1E3A8A] dark:text-[#7AA2F7] hover:bg-white/70 dark:hover:bg-[#23201C]'
                    }`}
                  >
                    {activeSurah}. Sure ({activeSurahMatchCount})
                  </button>
                )}
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:max-w-sm">
                  <label htmlFor="knowledge-deck-search" className="sr-only">
                    Bilgi kartlarında ara
                  </label>
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400"
                  />
                  <input
                    id="knowledge-deck-search"
                    type="search"
                    value={query}
                    onChange={(e) => handleQueryChange(e.target.value)}
                    placeholder="Muhkem, abdest, faiz, gıybet, Yûsuf, kök ara..."
                    data-testid="knowledge-search-input"
                    className="w-full rounded-md border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] py-1.5 pl-8 pr-8 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => handleQueryChange('')}
                      aria-label="Bilgi kartı aramasını temizle"
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <span className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                  {filteredCards.length} kart listeleniyor
                </span>
              </div>
            </div>

            {/* Cards Grid */}
            {paginated.items.length === 0 ? (
              <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] px-6 py-10 text-center text-sm text-stone-600 dark:text-stone-400">
                <p>
                  &ldquo;{query}&rdquo; araması için eşleşen bilgi kartı bulunamadı.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setCategory('all');
                    setOnlyActiveSurah(false);
                    setPage(1);
                  }}
                  className="mt-3 inline-flex items-center rounded-md border border-stone-200 dark:border-stone-700 px-3 py-1.5 text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7]"
                >
                  Tüm Kartları Göster
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
                {paginated.items.map((card) => {
                  const open = isCardOpen(card.id);
                  const isRestored =
                    restoredAnchorTestId === `knowledge-card-${card.id}` ||
                    highlightedCardId === card.id;
                  const isSurahMatch =
                    activeSurah !== null && card.surahNumbers.includes(activeSurah);

                  return (
                    <article
                      key={card.id}
                      data-testid={`knowledge-card-${card.id}`}
                      className={`flex flex-col rounded-lg border bg-white dark:bg-[#1C1A17] transition-colors duration-200 ${
                        isRestored
                          ? 'border-[#1E3A8A] dark:border-[#7AA2F7] ring-1 ring-[#1E3A8A]/25 dark:ring-[#7AA2F7]/30'
                          : 'border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleCard(card.id)}
                        aria-expanded={open}
                        data-testid={`knowledge-card-toggle-${card.id}`}
                        className="flex w-full flex-col gap-2.5 p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] dark:focus-visible:ring-[#7AA2F7] rounded-lg"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
                          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                            <span className="truncate">{CATEGORY_LABELS[card.category]}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums text-stone-600 dark:text-stone-300">
                              {card.ayahRefs[0]}
                            </span>
                            {isSurahMatch && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-medium text-[#1E3A8A] dark:text-[#7AA2F7]">
                                  Bu surede
                                </span>
                              </>
                            )}
                          </div>
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-4 w-4 shrink-0 text-stone-400 transition-transform duration-200 ${
                              open ? 'rotate-180 text-[#1E3A8A] dark:text-[#7AA2F7]' : ''
                            }`}
                          />
                        </div>

                        <h3 className="font-serif text-[1.02rem] font-semibold leading-snug text-stone-900 dark:text-stone-100">
                          {card.question}
                        </h3>

                        {!open && (
                          <span className="text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7]">
                            Cevabı ve kök notunu gör
                          </span>
                        )}
                      </button>

                      {open && (
                        <div
                          data-testid={`knowledge-card-body-${card.id}`}
                          className="flex flex-1 flex-col justify-between gap-4 border-t border-stone-100 dark:border-stone-800/80 px-5 pb-5 pt-4"
                        >
                          <div className="space-y-3">
                            <p className="text-sm font-semibold leading-snug text-stone-900 dark:text-stone-100">
                              {card.shortAnswer}
                            </p>
                            <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                              {card.answer}
                            </p>
                            <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                              <span className="font-semibold text-stone-800 dark:text-stone-200">
                                Kök Notu:{' '}
                              </span>
                              {card.rootNote}
                            </p>

                            {(() => {
                              const hydratedMeals = card.ayahRefs
                                .slice(0, 3)
                                .map((ref) => MEAL_REF_CACHE.get(ref))
                                .filter((m): m is KeyAyahMealExample => Boolean(m));
                              if (hydratedMeals.length === 0) return null;
                              return (
                                <div
                                  data-testid={`knowledge-card-meals-${card.id}`}
                                  className="space-y-2 border-t border-stone-100 dark:border-stone-800/70 pt-3"
                                >
                                  <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                                    Tek Çekirdek Mealden Örnek Ayetler
                                  </p>
                                  <ul className="space-y-2">
                                    {hydratedMeals.map((item) => (
                                      <li
                                        key={item.ref}
                                        className="border-l-2 border-[#1E3A8A]/35 dark:border-[#7AA2F7]/40 pl-3 text-xs leading-relaxed text-stone-700 dark:text-stone-300"
                                      >
                                        <button
                                          type="button"
                                          onClick={() => handleOpenAyahFromCard(card, item.ref)}
                                          className="font-mono font-semibold text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline tabular-nums"
                                        >
                                          {item.ref} · {item.surah_name}
                                        </button>
                                        <p className="mt-0.5 text-stone-800 dark:text-stone-200">
                                          <ProperNameText text={item.meal_turkish} />
                                        </p>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              );
                            })()}
                          </div>

                          <div className="space-y-2.5 border-t border-stone-100 dark:border-stone-800/70 pt-3">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                              <span className="font-medium text-stone-500 dark:text-stone-400">
                                Ayetler:
                              </span>
                              {card.ayahRefs.map((ref) => (
                                <button
                                  key={ref}
                                  type="button"
                                  onClick={() => handleOpenAyahFromCard(card, ref)}
                                  data-testid={`knowledge-ayah-${card.id}-${ref}`}
                                  className="inline-flex items-center gap-1 font-mono font-medium tabular-nums text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline whitespace-nowrap"
                                >
                                  <BookOpen className="h-3 w-3" />
                                  <span>{ref}</span>
                                </button>
                              ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                              <span className="font-medium text-stone-500 dark:text-stone-400">
                                Kökler:
                              </span>
                              {card.roots.map((root) => (
                                <button
                                  key={root.slug}
                                  type="button"
                                  onClick={() => handleOpenRootFromCard(card, root.slug)}
                                  data-testid={`knowledge-root-${card.id}-${root.slug}`}
                                  className="inline-flex items-center gap-1 text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline whitespace-nowrap"
                                >
                                  <span dir="rtl" className="font-arabic text-sm leading-none">
                                    {root.arabic}
                                  </span>
                                  <span>{root.label}</span>
                                  <ArrowUpRight className="h-3 w-3" />
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}

            {/* Pagination Footer */}
            {paginated.totalItems > CARDS_PER_PAGE && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200/70 dark:border-stone-800/70 pt-4 text-xs text-stone-600 dark:text-stone-400">
                <span className="tabular-nums">
                  Sayfa {paginated.page} / {paginated.totalPages} · Toplam {paginated.totalItems}{' '}
                  kart
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={paginated.page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    data-testid="knowledge-prev-page"
                    className="inline-flex items-center gap-1 rounded-md border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] px-3 py-1.5 font-medium text-stone-700 dark:text-stone-200 hover:border-stone-400 dark:hover:border-stone-600 disabled:opacity-40 transition-colors whitespace-nowrap"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Önceki</span>
                  </button>
                  <button
                    type="button"
                    disabled={paginated.page >= paginated.totalPages}
                    onClick={() => setPage((p) => Math.min(paginated.totalPages, p + 1))}
                    data-testid="knowledge-next-page"
                    className="inline-flex items-center gap-1 rounded-md border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] px-3 py-1.5 font-medium text-stone-700 dark:text-stone-200 hover:border-stone-400 dark:hover:border-stone-600 disabled:opacity-40 transition-colors whitespace-nowrap"
                  >
                    <span>Sonraki</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
