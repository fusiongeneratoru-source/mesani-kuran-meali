import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { FormattedText } from './FormattedText';
import type { CorpusOverview, RootSummary, StageInfo } from '../types/corpus';
import type { RootSortKey } from '../lib/corpusParser';

interface RootCatalogViewProps {
  overview: CorpusOverview | null;
  stages: StageInfo[];
  onSelectRoot: (slug: string) => void;
  onOpenMeal?: () => void;
}

interface RootsPageResponse {
  items: RootSummary[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

export const RootCatalogView: React.FC<RootCatalogViewProps> = ({
  overview,
  stages,
  onSelectRoot,
  onOpenMeal,
}) => {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [stage, setStage] = useState('all');
  const [sort, setSort] = useState<RootSortKey>('rank');
  const [page, setPage] = useState(1);
  const [data, setData] = useState<RootsPageResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const params = new URLSearchParams({
      q: debouncedQuery,
      stage,
      sort,
      page: String(page),
      limit: '25',
    });

    fetch(`/api/roots?${params.toString()}`)
      .then(async (res) => {
        if (!res.ok) throw new Error('Kök arşivi yüklenemedi.');
        return res.json() as Promise<RootsPageResponse>;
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
  }, [debouncedQuery, stage, sort, page]);

  const hasActiveQuery = debouncedQuery.trim().length > 0;
  const sortOptions: Array<{ key: RootSortKey; label: string }> = [
    { key: 'rank', label: hasActiveQuery ? 'En Alakalı' : 'Sıra' },
    { key: 'frequency', label: 'Geçiş Sayısı' },
    { key: 'ayahs', label: 'Ayet Sayısı' },
    { key: 'alpha', label: 'Alfabetik' },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Editorial Header */}
      <section className="pb-10 border-b border-stone-200 dark:border-stone-800">
        <p className="text-xs font-medium tracking-widest uppercase text-stone-500 dark:text-stone-400">
          114 / 114 Tam Sure · 1.642 Mühürlü Kök ve Türkçe Meal Tamamlandı
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-stone-950 dark:text-stone-50 sm:text-5xl leading-[1.12]">
          Sıfır Önyargılı Kur&apos;an Kök ve Kavram Arşivi
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-600 dark:text-stone-400">
          Kur&apos;an&apos;daki tüm 1.642 köklü kavram, 114 tam sure ve v3.1 köksüz sentaks katmanı
          fiziksel kök arkeolojisi, Sözlükler Hakem Masası, Sami dilleri eşkökenlileri ve Çift
          Yönlü Mesânî dengesiyle mühürlenmiştir.
        </p>

        {/* Unboxed archival metrics strip */}
        {overview && (
          <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-stone-200/80 dark:border-stone-800/80 pt-6 sm:grid-cols-4">
            <div>
              <dt className="text-xs text-stone-500 dark:text-stone-400">Mühürlü Kök Toplamı</dt>
              <dd className="mt-1 font-mono text-2xl font-medium text-stone-950 dark:text-stone-50 tabular-nums">
                {overview.total_locked_roots.toLocaleString('tr-TR')}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 dark:text-stone-400">Kökleri Tamamlanan Sure</dt>
              <dd className="mt-1 font-mono text-2xl font-medium text-stone-950 dark:text-stone-50 tabular-nums">
                {overview.full_surahs_count} / 114
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 dark:text-stone-400">İndeksli Ayet Geçişi</dt>
              <dd className="mt-1 font-mono text-2xl font-medium text-stone-950 dark:text-stone-50 tabular-nums">
                {overview.total_ayah_occurrences.toLocaleString('tr-TR')}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 dark:text-stone-400">Köklü Kelime Kapsamı</dt>
              <dd className="mt-1 font-mono text-2xl font-medium text-[#1E3A8A] dark:text-[#7AA2F7] tabular-nums">
                %{overview.latest_coverage_pct.toFixed(2).replace('.', ',')}
              </dd>
            </div>
          </dl>
        )}

        {/* Phase 2 Meal editorial banner */}
        {overview && overview.meal_completed_surahs > 0 && onOpenMeal && (
          <div className="mt-7 flex flex-col gap-3 rounded-lg border border-stone-200/90 dark:border-stone-800/90 bg-white dark:bg-[#1C1A17] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#854D0E] dark:text-[#F59E0B]">
                Türkçe Meal Yayında · {overview.meal_completed_surahs} / 114 Sure (
                {overview.meal_completed_ayahs.toLocaleString('tr-TR')} /{' '}
                {overview.total_quran_ayahs.toLocaleString('tr-TR')} Ayet · %
                {((overview.meal_completed_ayahs / Math.max(1, overview.total_quran_ayahs)) * 100)
                  .toFixed(1)
                  .replace('.', ',')}
                )
              </p>
              <p className="mt-1 text-sm text-stone-700 dark:text-stone-300">
                1. Fâtiha – 114. Nâs arası {overview.meal_completed_surahs} / 114 tam sure (
                {overview.meal_completed_ayahs.toLocaleString('tr-TR')} ayet), 6 Ajanlı Konsey ve
                İki Kademeli Bağımsız Denetim Notlarıyla mühürlendi.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenMeal}
              className="inline-flex items-center gap-1.5 self-start sm:self-center rounded-md bg-stone-900 dark:bg-stone-100 px-4 py-2 text-xs font-semibold text-[#F9F7F2] dark:text-stone-950 hover:bg-[#1E3A8A] dark:hover:bg-[#3B68D4] dark:hover:text-white whitespace-nowrap shrink-0 transition-colors"
            >
              Türkçe Meali Oku
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </section>

      {/* Featured Core Pillars (when no active search filter) */}
      {!debouncedQuery && stage === 'all' && overview && overview.featured_roots.length > 0 && (
        <section aria-labelledby="featured-heading" className="py-10 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="featured-heading" className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
              Öne Çıkan Çekirdek Kökler
            </h2>
            <span className="text-xs text-stone-500 dark:text-stone-400">Mesânî referans direkleri</span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {overview.featured_roots.map((root) => (
              <button
                key={root.slug}
                type="button"
                onClick={() => onSelectRoot(root.slug)}
                className="group flex flex-col justify-between rounded-lg border border-stone-200/90 dark:border-stone-800/90 bg-white dark:bg-[#1C1A17] p-5 text-left transition-colors hover:border-[#1E3A8A]/50 dark:hover:border-[#7AA2F7]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span
                      dir="rtl"
                      lang="ar"
                      className="font-arabic text-2xl font-bold text-stone-950 dark:text-stone-50 group-hover:text-[#1E3A8A] dark:group-hover:text-[#7AA2F7] transition-colors"
                    >
                      {root.root}
                    </span>
                    <span className="font-mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                      {root.root_latin} · {root.total_occurrences} geçiş
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-base font-semibold leading-snug text-stone-900 dark:text-stone-100 line-clamp-2">
                    {root.concept_name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400 line-clamp-2">
                    <FormattedText text={root.unified_core_mechanism} />
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between pt-3 border-t border-stone-100 dark:border-stone-800/70 text-xs text-stone-500 dark:text-stone-400">
                  <span className="tabular-nums">{root.unique_ayahs_count} farklı ayet</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#1E3A8A] dark:text-[#7AA2F7]">
                    Dosyayı aç
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Search & Filter Controls */}
      <section aria-label="Kök arama ve süzme" className="pt-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-xl">
            <label htmlFor="root-search-input" className="sr-only">
              Kök, Arapça harf, Latin kod veya anlam ara
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-stone-500"
            />
            <input
              id="root-search-input"
              type="text"
              role="searchbox"
              inputMode="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Kelime, kavram veya kök ara: secde, namaz, sabır, şükür, كفر, scd..."
              className="w-full rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] py-2.5 pl-10 pr-10 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
            {query && (
              <button
                type="button"
                aria-label="Aramayı temizle"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-stone-400 dark:text-stone-500 hover:text-stone-700 dark:hover:text-stone-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label htmlFor="stage-filter" className="text-xs font-medium text-stone-600 dark:text-stone-400 whitespace-nowrap">
                Etap:
              </label>
              <select
                id="stage-filter"
                value={stage}
                onChange={(e) => {
                  setStage(e.target.value);
                  setPage(1);
                }}
                className="rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3 py-2 text-xs font-medium text-stone-800 dark:text-stone-200 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
              >
                <option value="all">Tüm Etaplar</option>
                {stages.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.label} ({st.locked_count})
                  </option>
                ))}
              </select>
            </div>

            <div
              role="group"
              aria-label="Sıralama düzeni"
              className="inline-flex items-center rounded-md border border-stone-200 dark:border-stone-800 bg-[#F2EFE8] dark:bg-[#24211D] p-1"
            >
              {sortOptions.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => {
                    setSort(opt.key);
                    setPage(1);
                  }}
                  className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    sort === opt.key
                      ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result count bar */}
        <div className="mt-5 flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
          <span className="tabular-nums">
            {loading
              ? 'Arşiv taranıyor...'
              : `${(data?.total ?? 0).toLocaleString('tr-TR')} kök dosyası listeleniyor`}
          </span>
          {data && data.total_pages > 1 && (
            <span className="tabular-nums">
              Sayfa {data.page} / {data.total_pages}
            </span>
          )}
        </div>

        {/* Error state */}
        {error && (
          <div role="alert" className="mt-6 rounded-md border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/50 p-4 text-sm text-red-800 dark:text-red-300">
            {error}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && data && data.items.length === 0 && (
          <div className="mt-8 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] px-6 py-12 text-center">
            <p className="font-serif text-lg text-stone-900 dark:text-stone-100">Eşleşen kök dosyası bulunamadı.</p>
            <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
              Günlük Türkçe kelime (örn. <span className="font-medium">secde</span>,{' '}
              <span className="font-medium">namaz</span>, <span className="font-medium">sabır</span>), Arapça
              harf (örn. <span className="font-arabic text-base">شكر</span>) veya Latin kök kodunu (örn.{' '}
              <span className="font-mono">S-C-D</span>) deneyin.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setStage('all');
              }}
              className="mt-4 rounded-md bg-stone-900 dark:bg-stone-100 px-4 py-2 text-xs font-medium text-white hover:bg-[#1E3A8A] dark:hover:bg-[#3B68D4] dark:hover:text-white"
            >
              Süzgeci Sıfırla
            </button>
          </div>
        )}

        {/* Archival Catalog Table */}
        {!error && data && data.items.length > 0 && (
          <div className="mt-4 overflow-hidden rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-800 bg-[#F4F1EA] dark:bg-[#221F1B] text-xs font-medium text-stone-600 dark:text-stone-400">
                    <th className="py-3 pl-5 pr-3 w-16">Sıra</th>
                    <th className="py-3 px-3 w-36">Arapça Kök</th>
                    <th className="py-3 px-3">Kavram ve Tek Çekirdek Mekanizması</th>
                    <th className="py-3 px-3 w-28 text-right">Geçiş</th>
                    <th className="py-3 pl-3 pr-5 w-24 text-right">Ayet</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200/80 dark:divide-stone-800/80">
                  {data.items.map((item) => (
                    <tr
                      key={item.slug}
                      className="group transition-colors hover:bg-[#F9F7F2] dark:hover:bg-[#24211D]"
                    >
                      <td className="py-4 pl-5 pr-3 align-top font-mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                        {item.rank < 9999 ? `#${item.rank}` : '—'}
                      </td>
                      <td className="py-4 px-3 align-top">
                        <button
                          type="button"
                          onClick={() => onSelectRoot(item.slug)}
                          className="text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                        >
                          <div
                            dir="rtl"
                            lang="ar"
                            className="font-arabic text-2xl font-bold leading-none text-stone-950 dark:text-stone-50 group-hover:text-[#1E3A8A] dark:group-hover:text-[#7AA2F7] transition-colors"
                          >
                            {item.root}
                          </div>
                          <div className="mt-1.5 font-mono text-xs text-stone-500 dark:text-stone-400">
                            {item.root_latin}
                          </div>
                        </button>
                      </td>
                      <td className="py-4 px-3 align-top">
                        <button
                          type="button"
                          onClick={() => onSelectRoot(item.slug)}
                          className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                        >
                          <div className="font-serif text-base font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#1E3A8A] dark:group-hover:text-[#7AA2F7] transition-colors">
                            {item.concept_name}
                          </div>
                          <p className="mt-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400 line-clamp-2">
                            <FormattedText text={item.unified_core_mechanism} />
                          </p>
                          {(item.match_hint || item.stage_label || item.opposite_roots.length > 0) && (
                            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500 dark:text-stone-400">
                              {item.match_hint && (
                                <span className="font-medium text-[#1E3A8A] dark:text-[#7AA2F7]">
                                  İlgili terim: {item.match_hint}
                                </span>
                              )}
                              {item.match_hint && (item.stage_label || item.opposite_roots.length > 0) && (
                                <span aria-hidden="true">·</span>
                              )}
                              {item.stage_label && <span>{item.stage_label}</span>}
                              {item.stage_label && item.opposite_roots.length > 0 && (
                                <span aria-hidden="true">·</span>
                              )}
                              {item.opposite_roots.length > 0 && (
                                <span className="truncate max-w-md">
                                  Mesânî zıttı: {item.opposite_roots[0].split('(')[0].trim()}
                                </span>
                              )}
                            </div>
                          )}
                        </button>
                      </td>
                      <td className="py-4 px-3 align-top text-right font-mono text-sm font-medium text-stone-900 dark:text-stone-100 tabular-nums">
                        {item.total_occurrences.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-4 pl-3 pr-5 align-top text-right font-mono text-sm text-stone-600 dark:text-stone-400 tabular-nums">
                        {item.unique_ayahs_count.toLocaleString('tr-TR')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination footer */}
            {data.total_pages > 1 && (
              <div className="flex items-center justify-between border-t border-stone-200 dark:border-stone-800 bg-[#F9F7F2]/60 dark:bg-[#181613]/70 px-5 py-3">
                <button
                  type="button"
                  disabled={data.page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3.5 py-2 text-xs font-medium text-stone-800 dark:text-stone-200 hover:border-stone-400 dark:hover:border-stone-500 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Önceki
                </button>
                <span className="font-mono text-xs text-stone-600 dark:text-stone-400 tabular-nums">
                  {data.page} / {data.total_pages}
                </span>
                <button
                  type="button"
                  disabled={data.page >= data.total_pages}
                  onClick={() => setPage((p) => Math.min(data.total_pages, p + 1))}
                  className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3.5 py-2 text-xs font-medium text-stone-800 dark:text-stone-200 hover:border-stone-400 dark:hover:border-stone-500 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Sonraki
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
