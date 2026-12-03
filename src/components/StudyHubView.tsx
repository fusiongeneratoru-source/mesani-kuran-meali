import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  Layers,
  RotateCcw,
} from 'lucide-react';
import { buildFlashcards } from '../lib/studyHelpers';
import { FormattedText } from './FormattedText';
import { GlossaryModalButton, TermHint } from './TermHint';
import { StagesView } from './StagesView';
import type { LearningPath, LearningPathItem, StageInfo } from '../types/corpus';

interface StudyHubViewProps {
  stages: StageInfo[];
  stagesLoading: boolean;
  favorites: LearningPathItem[];
  onToggleFavorite: (item: LearningPathItem) => void;
  onSelectRoot: (slug: string) => void;
}

type StudySubTab = 'paths' | 'flashcards' | 'stages';

export const StudyHubView: React.FC<StudyHubViewProps> = ({
  stages,
  stagesLoading,
  favorites,
  onToggleFavorite,
  onSelectRoot,
}) => {
  const [subTab, setSubTab] = useState<StudySubTab>('paths');
  const [paths, setPaths] = useState<LearningPath[]>([]);
  const [pathsLoading, setPathsLoading] = useState(true);
  const [activeDeckId, setActiveDeckId] = useState<string>('core-pillars');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [masteredSlugs, setMasteredSlugs] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/learning-paths')
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (!cancelled && json && Array.isArray(json.paths)) {
          setPaths(json.paths as LearningPath[]);
          setPathsLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setPathsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const favoriteSlugSet = useMemo(() => new Set(favorites.map((f) => f.slug)), [favorites]);

  const deckItems: LearningPathItem[] = useMemo(() => {
    if (activeDeckId === 'favorites') return favorites;
    const found = paths.find((p) => p.id === activeDeckId);
    return found?.roots ?? paths[0]?.roots ?? [];
  }, [activeDeckId, favorites, paths]);

  const flashcards = useMemo(() => buildFlashcards(deckItems), [deckItems]);
  const safeCardIndex = flashcards.length > 0 ? Math.min(cardIndex, flashcards.length - 1) : 0;
  const currentCard = flashcards[safeCardIndex] ?? null;

  const startDeck = (deckId: string) => {
    setActiveDeckId(deckId);
    setCardIndex(0);
    setFlipped(false);
    setSubTab('flashcards');
  };

  const handleMarkMastered = (slug: string) => {
    setMasteredSlugs((prev) => (prev.includes(slug) ? prev : [...prev, slug]));
    if (flashcards.length > 1) {
      setFlipped(false);
      setCardIndex((prev) => (prev + 1) % flashcards.length);
    }
  };

  const masteredInCurrentDeck = flashcards.filter((c) => masteredSlugs.includes(c.slug)).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="pb-8 border-b border-stone-200 dark:border-stone-800">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-stone-500 dark:text-stone-400">
              Rehberli Çalışma ve Arşiv Kronolojisi
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-stone-950 dark:text-stone-50 sm:text-4xl">
              Öğrenme Rotaları, Kartlar ve Etaplar
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              1.642 mühürlü kök arasında kaybolmadan tematik okuma dizileriyle ilerleyin, favori köklerinizle
              tekrar kartları çalışın veya <TermHint termKey="cekirdek" label="mühürleme etaplarını" />{' '}
              inceleyin.
            </p>
          </div>
          <GlossaryModalButton />
        </div>

        {/* 3-mode segmented switcher */}
        <div
          role="tablist"
          aria-label="Çalışma bölümleri"
          className="mt-6 inline-flex flex-wrap items-center rounded-md border border-stone-200 dark:border-stone-800 bg-[#F2EFE8] dark:bg-[#24211D] p-1"
        >
          {[
            { id: 'paths' as const, label: 'Öğrenme Rotaları' },
            {
              id: 'flashcards' as const,
              label: `Tekrar Kartları${favorites.length > 0 ? ` (${favorites.length} favori)` : ''}`,
            },
            { id: 'stages' as const, label: 'Etap İndeksleri' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={subTab === tab.id}
              onClick={() => setSubTab(tab.id)}
              className={`rounded px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                subTab === tab.id
                  ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* TAB 1: Thematic Learning Paths */}
      {subTab === 'paths' && (
        <div className="mt-8 space-y-6">
          {pathsLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-44 rounded-lg bg-stone-200/50 dark:bg-stone-800/60" />
              ))}
            </div>
          ) : (
            paths.map((path) => (
              <section
                key={path.id}
                className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-6"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-stone-200/80 dark:border-stone-800/80 pb-4">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-2 text-xs text-stone-500 dark:text-stone-400">
                      <span className="font-semibold uppercase tracking-wider text-[#1E3A8A] dark:text-[#7AA2F7]">
                        {path.level_label}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{path.roots.length} kök</span>
                      <span aria-hidden="true">·</span>
                      <span>~{path.estimated_minutes} dk</span>
                    </div>
                    <h2 className="mt-1 font-serif text-2xl font-semibold text-stone-950 dark:text-stone-50">
                      {path.title}
                    </h2>
                    <p className="mt-1.5 max-w-2xl text-sm text-stone-600 dark:text-stone-400">{path.subtitle}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => startDeck(path.id)}
                    className="inline-flex items-center gap-1.5 self-start rounded-md bg-stone-900 dark:bg-stone-100 px-3.5 py-2 text-xs font-semibold text-[#F9F7F2] dark:text-stone-950 hover:bg-[#1E3A8A] dark:hover:bg-[#3B68D4] dark:hover:text-white whitespace-nowrap shrink-0 transition-colors"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    Kartlarla Çalış
                  </button>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {path.roots.map((root, idx) => {
                    const isFav = favoriteSlugSet.has(root.slug);
                    return (
                      <div
                        key={root.slug}
                        className="flex flex-col justify-between rounded-md border border-stone-200/90 dark:border-stone-800/90 bg-[#F9F7F2]/45 dark:bg-[#181613]/60 p-4"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-mono text-xs text-stone-400 dark:text-stone-500">
                              0{idx + 1} · {root.root_latin}
                            </span>
                            <button
                              type="button"
                              onClick={() => onToggleFavorite(root)}
                              aria-label={
                                isFav ? 'Favorilerden çıkar' : 'Çalışma kartlarına ekle'
                              }
                              aria-pressed={isFav}
                              className={`p-1 rounded transition-colors ${
                                isFav
                                  ? 'text-[#854D0E] dark:text-[#F59E0B]'
                                  : 'text-stone-400 dark:text-stone-500 hover:text-stone-700 dark:hover:text-stone-200'
                              }`}
                            >
                              <Bookmark className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                            </button>
                          </div>

                          <div className="mt-1 flex items-baseline justify-between gap-2">
                            <h3 className="font-serif text-base font-semibold text-stone-950 dark:text-stone-50">
                              {root.concept_name.split('(')[0].trim()}
                            </h3>
                            <span dir="rtl" lang="ar" className="font-arabic text-2xl font-bold text-stone-950 dark:text-stone-50">
                              {root.root}
                            </span>
                          </div>

                          <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400 line-clamp-3">
                            <FormattedText text={root.physical_core || root.unified_core_mechanism} />
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-stone-200/70 dark:border-stone-800/75 pt-3 text-xs">
                          <span className="font-mono text-stone-500 dark:text-stone-400 tabular-nums">
                            {root.total_occurrences} geçiş
                          </span>
                          <button
                            type="button"
                            onClick={() => onSelectRoot(root.slug)}
                            className="inline-flex items-center gap-1 font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline"
                          >
                            Dosyayı Aç
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </div>
      )}

      {/* TAB 2: Interactive Flashcards */}
      {subTab === 'flashcards' && (
        <div className="mt-8 space-y-6">
          {/* Deck Selector */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-stone-500 dark:text-stone-400">Deste seçin:</span>
              <button
                type="button"
                onClick={() => {
                  setActiveDeckId('favorites');
                  setCardIndex(0);
                  setFlipped(false);
                }}
                className={`rounded border px-3 py-1.5 transition-colors ${
                  activeDeckId === 'favorites'
                    ? 'border-[#854D0E] dark:border-[#F59E0B] bg-[#854D0E]/10 dark:bg-[#F59E0B]/15 font-semibold text-[#854D0E] dark:text-[#F59E0B]'
                    : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500'
                }`}
              >
                Favori Köklerim ({favorites.length})
              </button>
              {paths.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setActiveDeckId(p.id);
                    setCardIndex(0);
                    setFlipped(false);
                  }}
                  className={`rounded border px-3 py-1.5 transition-colors ${
                    activeDeckId === p.id
                      ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A]/8 dark:bg-[#7AA2F7]/15 font-semibold text-[#1E3A8A] dark:text-[#7AA2F7]'
                      : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500'
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>

            {flashcards.length > 0 && (
              <div className="flex items-center gap-3 font-mono text-xs text-stone-600 dark:text-stone-400 tabular-nums">
                <span>
                  Pekiştirilen: {masteredInCurrentDeck} / {flashcards.length}
                </span>
                {masteredInCurrentDeck > 0 && (
                  <button
                    type="button"
                    onClick={() => setMasteredSlugs([])}
                    className="inline-flex items-center gap-1 text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Sıfırla
                  </button>
                )}
              </div>
            )}
          </div>

          {!currentCard ? (
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-12 text-center">
              <p className="font-serif text-lg font-semibold text-stone-900 dark:text-stone-100">
                Favori çalışma listeniz henüz boş
              </p>
              <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
                Herhangi bir kök dosyasında veya öğrenme rotasında yer imi simgesine tıklayarak
                kendi tekrar destenizi oluşturabilir, ya da yukarıdan hazır rotalardan birini
                seçebilirsiniz.
              </p>
            </div>
          ) : (
            <div className="mx-auto max-w-2xl">
              <div
                className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-8 sm:p-10 shadow-xs min-h-[340px] flex flex-col justify-between"
                data-testid="flashcard-stage"
              >
                <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                  <span className="font-mono tabular-nums">
                    Kart {safeCardIndex + 1} / {flashcards.length}
                  </span>
                  <span>{flipped ? 'Arka Yüz · Fiziksel Çekirdek' : 'Ön Yüz · Arapça Kök'}</span>
                </div>

                {!flipped ? (
                  <div className="py-10 text-center">
                    <div
                      dir="rtl"
                      lang="ar"
                      className="font-arabic text-6xl font-bold text-stone-950 dark:text-stone-50"
                    >
                      {currentCard.root}
                    </div>
                    <p className="mt-4 font-mono text-sm tracking-widest uppercase text-stone-500 dark:text-stone-400">
                      {currentCard.root_latin} · {currentCard.occurrences} geçiş
                    </p>
                    <p className="mt-6 text-xs text-stone-500 dark:text-stone-400">
                      Bu kökün fiziksel çekirdeğini ve Mesânî zıttını zihninizden hatırlayın.
                    </p>
                  </div>
                ) : (
                  <div className="py-6 space-y-4">
                    <div className="flex items-baseline justify-between gap-3 border-b border-stone-200/80 dark:border-stone-800/80 pb-3">
                      <h2 className="font-serif text-2xl font-semibold text-stone-950 dark:text-stone-50">
                        {currentCard.concept_full}
                      </h2>
                      <span dir="rtl" lang="ar" className="font-arabic text-2xl font-bold text-[#1E3A8A] dark:text-[#7AA2F7] shrink-0">
                        {currentCard.root}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        Fiziksel Çekirdek ve Mekanizma
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                        <FormattedText text={currentCard.unified_core_mechanism} />
                      </p>
                    </div>
                    {currentCard.opposite_preview && (
                      <div className="border-t border-stone-100 dark:border-stone-800/70 pt-3">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                          Mesânî Zıt Kutbu
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#854D0E] dark:text-[#F59E0B]">
                          <FormattedText text={currentCard.opposite_preview} />
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200/80 dark:border-stone-800/80 pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      setFlipped(false);
                      setCardIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3.5 py-2 text-xs font-medium text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Önceki
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setFlipped((f) => !f)}
                      className="rounded-md bg-stone-900 dark:bg-stone-100 px-4 py-2 text-xs font-semibold text-[#F9F7F2] dark:text-stone-950 hover:bg-[#1E3A8A] dark:hover:bg-[#3B68D4] dark:hover:text-white transition-colors"
                    >
                      {flipped ? 'Ön Yüzü Göster' : 'Anlamı Göster'}
                    </button>
                    {flipped && (
                      <button
                        type="button"
                        onClick={() => handleMarkMastered(currentCard.slug)}
                        className="inline-flex items-center gap-1 rounded-md border border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A]/8 dark:bg-[#7AA2F7]/15 px-3.5 py-2 text-xs font-semibold text-[#1E3A8A] dark:text-[#7AA2F7] hover:bg-[#1E3A8A] dark:hover:bg-[#3B68D4] dark:hover:text-white hover:text-white transition-colors"
                      >
                        <Check className="h-3.5 w-3.5" />
                        Pekiştirdim
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setFlipped(false);
                      setCardIndex((prev) => (prev + 1) % flashcards.length);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3.5 py-2 text-xs font-medium text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500"
                  >
                    Sonraki
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-3 text-center">
                <button
                  type="button"
                  onClick={() => onSelectRoot(currentCard.slug)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline"
                >
                  Bu kökün tam dosyasına git
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Existing Stages Index */}
      {subTab === 'stages' && (
        <div className="mt-4 -mx-4 sm:-mx-6 lg:-mx-8">
          <StagesView stages={stages} loading={stagesLoading} onSelectRoot={onSelectRoot} />
        </div>
      )}
    </div>
  );
};
