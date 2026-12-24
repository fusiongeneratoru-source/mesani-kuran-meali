import React, { useEffect, useState } from 'react';
import { ArrowLeftRight, BookOpen, ChevronLeft, ChevronRight, GitBranch, Search } from 'lucide-react';
import { FormattedText } from './FormattedText';
import { ProperNameText } from './ProperNameText';
import { ConceptMapPanel } from './ConceptMapPanel';
import { RootComparePanel } from './RootComparePanel';
import { TermHint } from './TermHint';
import type { MesaniPair } from '../types/corpus';

export type MesaniSubMode = 'pairs' | 'map' | 'compare';

interface MesaniExplorerViewProps {
  initialMode?: MesaniSubMode;
  initialMapSlug?: string;
  initialCompareLeft?: string;
  initialCompareRight?: string;
  onSelectRoot: (slug: string) => void;
  onOpenAyahWorkbench: (ref: string) => void;
}

interface MesaniResponse {
  items: MesaniPair[];
  total: number;
  page: number;
  total_pages: number;
}

export const MesaniExplorerView: React.FC<MesaniExplorerViewProps> = ({
  initialMode = 'pairs',
  initialMapSlug = 'kufr_kfr',
  initialCompareLeft = 'kufr_kfr',
  initialCompareRight = 'sukr_skr',
  onSelectRoot,
  onOpenAyahWorkbench,
}) => {
  const [mode, setMode] = useState<MesaniSubMode>(initialMode);
  const [mapSlug, setMapSlug] = useState(initialMapSlug);
  const [compareLeft, setCompareLeft] = useState(initialCompareLeft);
  const [compareRight, setCompareRight] = useState(initialCompareRight);

  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState<MesaniResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (initialMapSlug) setMapSlug(initialMapSlug);
  }, [initialMapSlug]);

  useEffect(() => {
    if (initialCompareLeft) setCompareLeft(initialCompareLeft);
    if (initialCompareRight) setCompareRight(initialCompareRight);
  }, [initialCompareLeft, initialCompareRight]);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 180);
    return () => window.clearTimeout(t);
  }, [query]);

  useEffect(() => {
    if (mode !== 'pairs') return;
    let cancelled = false;
    setLoading(true);
    setError(null);

    const params = new URLSearchParams({
      q: debouncedQuery,
      page: String(page),
      limit: '16',
    });

    fetch(`/api/mesani?${params.toString()}`)
      .then(async (res) => {
        if (!res.ok) throw new Error('Mesânî zıtlık ağı yüklenemedi.');
        return res.json() as Promise<MesaniResponse>;
      })
      .then((json) => {
        if (!cancelled) {
          setData(json);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Bağlantı hatası.');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery, page, mode]);

  const openCompareFor = (left: string, right: string) => {
    setCompareLeft(left);
    setCompareRight(right);
    setMode('compare');
  };

  const openMapFor = (slug: string) => {
    setMapSlug(slug);
    setMode('map');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="pb-8 border-b border-stone-200 dark:border-stone-800">
        <p className="text-xs font-medium tracking-widest uppercase text-stone-500 dark:text-stone-400">
          Çift Yönlü Zıtlık Dengesi ve Kavram İlişkileri
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-stone-950 dark:text-stone-50 sm:text-4xl">
          <TermHint termKey="mesani" label="Mesânî" />, Harita ve Kök Karşılaştırma
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          Kavramları gerçek zıt kutuplarıyla inceleyin, görsel şemada{' '}
          <TermHint termKey="furuk" label="Furûk" /> komşularını görün veya seçtiğiniz herhangi iki
          kökü ortak ayetleriyle yan yana kıyaslayın.
        </p>

        {/* 3-Mode Segmented Switcher */}
        <div
          role="tablist"
          aria-label="Mesânî ve karşılaştırma görünümleri"
          className="mt-6 inline-flex flex-wrap items-center rounded-md border border-stone-200 dark:border-stone-800 bg-[#F2EFE8] dark:bg-[#24211D] p-1"
        >
          {[
            { id: 'pairs' as const, label: 'Zıtlık Çiftleri' },
            { id: 'map' as const, label: 'Kavram Haritası' },
            { id: 'compare' as const, label: 'Kök Karşılaştır' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={mode === tab.id}
              onClick={() => setMode(tab.id)}
              className={`rounded px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                mode === tab.id
                  ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {mode === 'pairs' && (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative max-w-md flex-1">
              <label htmlFor="mesani-search" className="sr-only">
                Mesânî zıtlık çifti ara
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-stone-500"
              />
              <input
                id="mesani-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Zıtlık ara: küfür, şükür, secde, kibir, 76:3..."
                className="w-full rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] py-2.5 pl-10 pr-4 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
              />
            </div>
            {data && (
              <span className="font-mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                {data.total.toLocaleString('tr-TR')} doğrulanmış Mesânî çifti
              </span>
            )}
          </div>
        )}
      </header>

      {mode === 'map' ? (
        <div className="mt-8">
          <ConceptMapPanel
            initialSlug={mapSlug}
            onSelectRoot={onSelectRoot}
            onComparePair={openCompareFor}
          />
        </div>
      ) : mode === 'compare' ? (
        <div className="mt-8">
          <RootComparePanel
            initialLeftSlug={compareLeft}
            initialRightSlug={compareRight}
            onSelectRoot={onSelectRoot}
            onOpenAyahWorkbench={onOpenAyahWorkbench}
          />
        </div>
      ) : (
        <>
          {error && (
            <div role="alert" className="mt-6 rounded-md border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/50 p-4 text-sm text-red-800 dark:text-red-300">
              {error}
            </div>
          )}

          {loading && !data ? (
            <div className="mt-8 space-y-4">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-36 rounded-lg bg-stone-200/50 dark:bg-stone-800/60" />
              ))}
            </div>
          ) : data && data.items.length === 0 ? (
            <div className="mt-8 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-10 text-center text-sm text-stone-600 dark:text-stone-400">
              Aramanızla eşleşen Mesânî çifti bulunamadı.
            </div>
          ) : (
            <div className="mt-8 space-y-5">
              {data?.items.map((pair) => (
                <section
                  key={pair.id}
                  className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-6"
                >
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-11 md:items-start">
                    {/* Left Pole */}
                    <div className="md:col-span-5">
                      <button
                        type="button"
                        onClick={() => onSelectRoot(pair.left.slug)}
                        className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span
                            dir="rtl"
                            lang="ar"
                            className="font-arabic text-3xl font-bold text-stone-950 dark:text-stone-50 group-hover:text-[#1E3A8A] dark:group-hover:text-[#7AA2F7]"
                          >
                            {pair.left.root}
                          </span>
                          <span className="font-mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                            {pair.left.root_latin} · {pair.left.total_occurrences} geçiş
                          </span>
                        </div>
                        <h2 className="mt-1.5 font-serif text-base font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#1E3A8A] dark:group-hover:text-[#7AA2F7]">
                          {pair.left.concept_name}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400 line-clamp-3">
                          <FormattedText text={pair.left.unified_core_mechanism} disableAyahLinks />
                        </p>
                      </button>
                    </div>

                    {/* Center Axis */}
                    <div className="flex items-center justify-center md:col-span-1 md:pt-4">
                      <ArrowLeftRight aria-hidden="true" className="h-5 w-5 text-[#854D0E] dark:text-[#F59E0B]" />
                    </div>

                    {/* Right Pole */}
                    <div className="md:col-span-5">
                      <button
                        type="button"
                        onClick={() => onSelectRoot(pair.right.slug)}
                        className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span
                            dir="rtl"
                            lang="ar"
                            className="font-arabic text-3xl font-bold text-stone-950 dark:text-stone-50 group-hover:text-[#1E3A8A] dark:group-hover:text-[#7AA2F7]"
                          >
                            {pair.right.root}
                          </span>
                          <span className="font-mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                            {pair.right.root_latin} · {pair.right.total_occurrences} geçiş
                          </span>
                        </div>
                        <h2 className="mt-1.5 font-serif text-base font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#1E3A8A] dark:group-hover:text-[#7AA2F7]">
                          {pair.right.concept_name}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400 line-clamp-3">
                          <FormattedText text={pair.right.unified_core_mechanism} disableAyahLinks />
                        </p>
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200/80 dark:border-stone-800/80 pt-4 text-xs">
                    <div className="min-w-0 flex-1 space-y-1 text-stone-600 dark:text-stone-400">
                      {pair.key_ayah_example ? (
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-medium text-stone-500 dark:text-stone-400">
                              Anahtar Ayet:
                            </span>
                            <button
                              type="button"
                              onClick={() => onOpenAyahWorkbench(pair.key_ayah_example!.ref)}
                              className="inline-flex items-center gap-1 font-mono font-semibold text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline tabular-nums"
                              title="Bu ayeti Kelime-Kelime Ayet Masasında aç"
                            >
                              <BookOpen className="h-3 w-3" />
                              {pair.key_ayah_example.ref} · {pair.key_ayah_example.surah_name}
                            </button>
                          </div>
                          <p className="text-stone-700 dark:text-stone-300 leading-relaxed line-clamp-2">
                            <ProperNameText text={pair.key_ayah_example.meal_turkish} />
                          </p>
                        </div>
                      ) : pair.key_ayahs.length > 0 ? (
                        <p className="line-clamp-2">
                          <span className="font-medium text-stone-500 dark:text-stone-400">Anahtar Ayet: </span>
                          <FormattedText text={pair.key_ayahs[0]} />
                        </p>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => openCompareFor(pair.left.slug, pair.right.slug)}
                        className="inline-flex items-center gap-1.5 rounded border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] px-3 py-1.5 font-medium text-stone-800 dark:text-stone-200 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
                      >
                        <ArrowLeftRight className="h-3.5 w-3.5" />
                        Yan Yana Kıyasla
                      </button>
                      <button
                        type="button"
                        onClick={() => openMapFor(pair.left.slug)}
                        className="inline-flex items-center gap-1.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3 py-1.5 font-medium text-stone-700 dark:text-stone-300 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
                      >
                        <GitBranch className="h-3.5 w-3.5" />
                        Haritada Gör
                      </button>
                    </div>
                  </div>
                </section>
              ))}

              {data && data.total_pages > 1 && (
                <div className="flex items-center justify-between pt-4 text-xs text-stone-600 dark:text-stone-400">
                  <button
                    type="button"
                    disabled={data.page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3.5 py-2 font-medium text-stone-800 dark:text-stone-200 hover:border-stone-400 dark:hover:border-stone-500 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Önceki
                  </button>
                  <span className="font-mono tabular-nums">
                    Sayfa {data.page} / {data.total_pages}
                  </span>
                  <button
                    type="button"
                    disabled={data.page >= data.total_pages}
                    onClick={() => setPage((p) => Math.min(data.total_pages, p + 1))}
                    className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3.5 py-2 font-medium text-stone-800 dark:text-stone-200 hover:border-stone-400 dark:hover:border-stone-500 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Sonraki
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

