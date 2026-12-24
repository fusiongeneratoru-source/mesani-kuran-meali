import React, { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen, Search } from 'lucide-react';
import { AyahWorkbenchPanel } from './AyahWorkbenchPanel';
import { ProperNameText } from './ProperNameText';
import type { NavOriginHint } from '../lib/navHistory';
import type { AyahSearchHit } from '../types/corpus';

interface AyahSearchViewProps {
  initialWorkbenchRef?: string;
  initialTokenIndex?: number | null;
  onSelectedTokenIndexChange?: (idx: number | null) => void;
  onSelectRoot: (slug: string) => void;
  onAskAboutRoot: (root: { slug: string; root: string; concept_name: string }) => void;
  onOpenInMap: (slug: string) => void;
  onJumpToAyah?: (surah: number, ayah: number, origin?: NavOriginHint) => void;
}

interface AyahSearchResponse {
  items: AyahSearchHit[];
  total: number;
}

const EXAMPLE_QUERIES = ['76:3', '2:255', '57:20', '2:152', '107:6'];

export const AyahSearchView: React.FC<AyahSearchViewProps> = ({
  initialWorkbenchRef = '76:3',
  initialTokenIndex = null,
  onSelectedTokenIndexChange,
  onSelectRoot,
  onAskAboutRoot,
  onOpenInMap,
  onJumpToAyah,
}) => {
  const [mode, setMode] = useState<'workbench' | 'search'>('workbench');
  const [workbenchRef, setWorkbenchRef] = useState(initialWorkbenchRef);
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [rasmMode, setRasmMode] = useState<'uthmani' | 'rasm'>('uthmani');
  const [data, setData] = useState<AyahSearchResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialWorkbenchRef) {
      setWorkbenchRef(initialWorkbenchRef);
      setMode('workbench');
    }
  }, [initialWorkbenchRef]);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setDebouncedQuery(query);
    }, 200);
    return () => window.clearTimeout(t);
  }, [query]);

  useEffect(() => {
    if (mode !== 'search') return;
    let cancelled = false;
    setLoading(true);
    setError(null);

    const params = new URLSearchParams({
      q: debouncedQuery,
      limit: '40',
    });

    fetch(`/api/ayahs/search?${params.toString()}`)
      .then(async (res) => {
        if (!res.ok) throw new Error('Ayet taraması başarısız oldu.');
        return res.json() as Promise<AyahSearchResponse>;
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
  }, [debouncedQuery, mode]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="pb-8 border-b border-stone-200 dark:border-stone-800">
        <h1 className="font-serif text-3xl font-semibold text-stone-950 dark:text-stone-50 sm:text-4xl">
          Ayet Masası
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          Bir ayeti kelime kelime açarak her kelimenin temel kökünü, dil bilgisini ve karşıt
          kavramını inceleyin; ya da tüm ayetlerde arama yapın.
        </p>

        {/* Mode Switcher */}
        <div
          role="tablist"
          aria-label="Ayet çalışma modları"
          className="mt-6 inline-flex items-center rounded-md border border-stone-200 dark:border-stone-800 bg-[#F2EFE8] dark:bg-[#24211D] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'workbench'}
            onClick={() => setMode('workbench')}
            className={`rounded px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              mode === 'workbench'
                ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50'
            }`}
          >
            Kelime-Kelime Çözümleme
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'search'}
            onClick={() => setMode('search')}
            className={`rounded px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              mode === 'search'
                ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50'
            }`}
          >
            Tüm Arşivde Ara
          </button>
        </div>

        {mode === 'search' && (
          <>
            <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1 max-w-xl">
                <label htmlFor="ayah-global-search" className="sr-only">
                  Ayet numarası, sure adı veya kelime ara
                </label>
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-stone-500"
                />
                <input
                  id="ayah-global-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ayet ara: 76:3, Bakara, كفروا, şükür..."
                  className="w-full rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] py-2.5 pl-10 pr-4 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
                />
              </div>

              <div
                role="group"
                aria-label="Hedef kelime yazım biçimi"
                className="inline-flex items-center rounded-md border border-stone-200 dark:border-stone-800 bg-[#F2EFE8] dark:bg-[#24211D] p-1 self-start"
              >
                <button
                  type="button"
                  onClick={() => setRasmMode('uthmani')}
                  className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    rasmMode === 'uthmani'
                      ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50'
                  }`}
                >
                  Harekeli Mushaf
                </button>
                <button
                  type="button"
                  onClick={() => setRasmMode('rasm')}
                  className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    rasmMode === 'rasm'
                      ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50'
                  }`}
                >
                  Rasm-ı Osmânî
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
              <span>Örnek ayetler:</span>
              {EXAMPLE_QUERIES.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => setQuery(ex)}
                  className={`font-mono px-2.5 py-1 rounded border transition-colors ${
                    query === ex
                      ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A]/5 dark:bg-[#7AA2F7]/15 text-[#1E3A8A] dark:text-[#7AA2F7]'
                      : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500'
                  }`}
                >
                  {ex}
                </button>
              ))}
            </div>
          </>
        )}
      </header>

      {mode === 'workbench' ? (
        <div className="mt-8">
          <AyahWorkbenchPanel
            initialRef={workbenchRef}
            initialTokenIndex={initialTokenIndex}
            onSelectedTokenIndexChange={onSelectedTokenIndexChange}
            onSelectRoot={onSelectRoot}
            onAskAboutRoot={onAskAboutRoot}
            onOpenInMap={onOpenInMap}
            onJumpToAyah={onJumpToAyah}
          />
        </div>
      ) : (
        <>
          <div className="mt-5 text-xs text-stone-500 dark:text-stone-400 tabular-nums">
            {loading
              ? 'Ayetler taranıyor...'
              : `${(data?.total ?? 0).toLocaleString('tr-TR')} eşleşen kök kaydı${
                  (data?.total ?? 0) > 40 ? ' (ilk 40 gösteriliyor)' : ''
                }`}
          </div>

          {error && (
            <div role="alert" className="mt-6 rounded-md border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/50 p-4 text-sm text-red-800 dark:text-red-300">
              {error}
            </div>
          )}

          {!loading && !error && data && data.items.length === 0 && (
            <div className="mt-6 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-10 text-center text-sm text-stone-600 dark:text-stone-400">
              Eşleşen ayet kaydı bulunamadı. Örnek olarak <span className="font-mono">76:3</span> veya{' '}
              <span className="font-mono">57:20</span> aramayı deneyin.
            </div>
          )}

          {!error && data && data.items.length > 0 && (
            <div className="mt-4 divide-y divide-stone-200 dark:divide-stone-800 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17]">
              {data.items.map((hit, idx) => (
                <div key={`${hit.slug}-${hit.ayah_ref}-${idx}`} className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-baseline gap-2 text-xs text-stone-500 dark:text-stone-400">
                      <button
                        type="button"
                        onClick={() => {
                          setWorkbenchRef(hit.ayah_ref);
                          setMode('workbench');
                        }}
                        className="inline-flex items-center gap-1 font-mono font-semibold text-stone-950 dark:text-stone-50 hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] tabular-nums"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        {hit.ayah_ref}
                      </button>
                      <span aria-hidden="true">·</span>
                      <span>{hit.surah_name}</span>
                      <span aria-hidden="true">·</span>
                      <button
                        type="button"
                        onClick={() => onSelectRoot(hit.slug)}
                        className="inline-flex items-center gap-1 font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline"
                      >
                        <span dir="rtl" lang="ar" className="font-arabic text-base font-bold">
                          {hit.root}
                        </span>
                        <span>({hit.root_latin})</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span
                      dir="rtl"
                      lang="ar"
                      className="font-arabic text-2xl font-bold text-[#1E3A8A] dark:text-[#7AA2F7]"
                    >
                      {rasmMode === 'rasm' ? hit.target_word_rasm : hit.target_word_uthmani}
                    </span>
                  </div>

                  <p
                    dir="rtl"
                    lang="ar"
                    className="mt-3 font-arabic text-2xl leading-[2.05] text-stone-950 dark:text-stone-50 text-right"
                  >
                    {hit.ayah_text_arabic_full}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    <ProperNameText text={hit.ayah_text_turkish_tabula_rasa_full} />
                  </p>
                  <p className="mt-2 text-xs text-stone-500 dark:text-stone-400">
                    <span className="font-semibold text-stone-700 dark:text-stone-300">{hit.concept_name}:</span>{' '}
                    {hit.target_word_literal_irab}
                  </p>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

