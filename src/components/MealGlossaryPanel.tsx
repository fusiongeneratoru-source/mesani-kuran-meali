import React, { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen, Search, ShieldAlert, X } from 'lucide-react';
import { FormattedText } from './FormattedText';
import { normalizeSearchText } from '../lib/corpusParser';
import type { PhraseGlossaryData } from '../types/corpus';

interface MealGlossaryPanelProps {
  onSelectRoot: (slug: string) => void;
  onOpenAyahWorkbench: (ref: string) => void;
}

export const MealGlossaryPanel: React.FC<MealGlossaryPanelProps> = ({
  onSelectRoot,
  onOpenAyahWorkbench,
}) => {
  const [glossary, setGlossary] = useState<PhraseGlossaryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/meal/glossary')
      .then(async (res) => {
        if (!res.ok) throw new Error('Arı Türkçe sözlükçe yüklenemedi.');
        return res.json() as Promise<PhraseGlossaryData | null>;
      })
      .then((json) => {
        if (!cancelled) {
          setGlossary(json);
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
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-32 rounded-lg bg-stone-200/50 dark:bg-stone-800/60" />
        <div className="h-56 rounded-lg bg-stone-200/40 dark:bg-stone-800/50" />
      </div>
    );
  }

  if (error || !glossary) {
    return (
      <div
        role="alert"
        className="rounded-md border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/50 p-4 text-sm text-red-800 dark:text-red-300"
      >
        {error || 'Arı Türkçe kök ve kalıp hafızası bulunamadı.'}
      </div>
    );
  }

  const qNorm = normalizeSearchText(query);

  const filteredPhrases = glossary.phrases.filter(
    (p) =>
      !qNorm ||
      normalizeSearchText(`${p.arabic} ${p.turkish} ${p.anchor_ref} ${p.notes}`).includes(qNorm)
  );

  const filteredRoots = glossary.roots.filter(
    (r) =>
      !qNorm ||
      normalizeSearchText(
        `${r.root} ${r.canonical_turkish.join(' ')} ${r.avoid.join(' ')} ${r.anchor_refs.join(' ')}`
      ).includes(qNorm)
  );

  return (
    <div className="space-y-8">
      {/* Intro & Search */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-serif text-xl font-semibold text-stone-950 dark:text-stone-50">{glossary.title}</h2>
          {glossary.description && (
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-stone-600 dark:text-stone-400">
              {glossary.description}
            </p>
          )}
        </div>
        <div className="relative w-full sm:w-72">
          <label htmlFor="glossary-search-input" className="sr-only">
            Kalıp veya kök kuralı ara
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-stone-500"
          />
          <input
            id="glossary-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Kök, kalıp veya kaçınılan sözcük ara..."
            className="w-full rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] py-2 pl-9 pr-8 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              aria-label="Aramayı temizle"
              onClick={() => setQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-stone-400 dark:text-stone-500 hover:text-stone-700 dark:hover:text-stone-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Special Terms (e.g. Allah vs Ilah Guard) */}
      {!qNorm && glossary.special_terms.length > 0 && (
        <section aria-label="Özel Terim ve Kırmızı Çizgi Korumaları" className="space-y-4">
          {glossary.special_terms.map((st) => (
            <article
              key={st.term}
              className="rounded-lg border border-[#1E3A8A]/25 dark:border-[#7AA2F7]/35 bg-white dark:bg-[#1C1A17] p-6 space-y-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-stone-200/80 dark:border-stone-800/80 pb-3.5">
                <div className="flex items-baseline gap-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#1E3A8A] dark:text-[#7AA2F7]">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    Özel Ad Koruması
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-stone-950 dark:text-stone-50">{st.term}</h3>
                </div>
                <span dir="rtl" lang="ar" className="font-arabic text-3xl font-bold text-[#1E3A8A] dark:text-[#7AA2F7]">
                  {st.arabic}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                <FormattedText text={st.web_card_turkish} />
              </p>
              <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                <strong className="font-semibold text-stone-900 dark:text-stone-100">İlke:</strong> {st.policy}
              </p>
              {st.guard_rule && (
                <div className="rounded-md border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] p-4 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#854D0E] dark:text-[#F59E0B]">
                    Firavun &amp; Cins İsim (إِلَٰه) Kilit Kuralı
                  </p>
                  <p className="text-xs leading-relaxed text-stone-700 dark:text-stone-300">{st.guard_rule}</p>
                  {st.guard_ayahs && st.guard_ayahs.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {st.guard_ayahs.map((ref) => (
                        <button
                          key={ref}
                          type="button"
                          onClick={() => onOpenAyahWorkbench(ref)}
                          className="inline-flex items-center gap-1 rounded border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] px-2 py-0.5 font-mono text-[11px] text-[#1E3A8A] dark:text-[#7AA2F7] hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7]"
                        >
                          <BookOpen className="h-3 w-3" />
                          {ref}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </article>
          ))}
        </section>
      )}

      {/* Locked Canonical Phrases */}
      {filteredPhrases.length > 0 && (
        <section aria-labelledby="locked-phrases-heading">
          <div className="flex items-baseline justify-between gap-4">
            <h3 id="locked-phrases-heading" className="font-serif text-lg font-semibold text-stone-950 dark:text-stone-50">
              Kilitli Kalıp Çevirileri
            </h3>
            <span className="font-mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">
              {filteredPhrases.length} kalıp
            </span>
          </div>
          <div className="mt-3 divide-y divide-stone-200/80 dark:divide-stone-800/80 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17]">
            {filteredPhrases.map((p) => (
              <div key={p.arabic} className="p-4 sm:p-5 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <span
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-2xl font-bold text-stone-950 dark:text-stone-50"
                  >
                    {p.arabic}
                  </span>
                  {p.anchor_ref && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {p.anchor_ref
                        .split(/[,،]+/)
                        .map((r) => r.trim())
                        .filter(Boolean)
                        .map((refToken) => (
                          <button
                            key={`${p.arabic}-${refToken}`}
                            type="button"
                            onClick={() => onOpenAyahWorkbench(refToken)}
                            className="inline-flex items-center gap-1 rounded border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] px-2 py-0.5 font-mono text-[11px] text-[#1E3A8A] dark:text-[#7AA2F7] hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7]"
                          >
                            <BookOpen className="h-3 w-3" />
                            {refToken}
                          </button>
                        ))}
                    </div>
                  )}
                </div>
                <p className="font-serif text-base font-medium text-stone-900 dark:text-stone-100">{p.turkish}</p>
                {p.notes && (
                  <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                    <FormattedText text={p.notes} />
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Locked Pure-Turkish Root Renderings */}
      {filteredRoots.length > 0 && (
        <section aria-labelledby="locked-roots-glossary-heading">
          <div className="flex items-baseline justify-between gap-4">
            <h3
              id="locked-roots-glossary-heading"
              className="font-serif text-lg font-semibold text-stone-950 dark:text-stone-50"
            >
              Arı Türkçe Çapraz Kök Kilidi (Kural 14)
            </h3>
            <span className="font-mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">
              {filteredRoots.length} kilitli kök
            </span>
          </div>

          <div className="mt-3 overflow-hidden rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-800 bg-[#F4F1EA] dark:bg-[#221F1B] text-xs font-medium text-stone-600 dark:text-stone-400">
                    <th className="py-3 pl-5 pr-3 w-28">Kök</th>
                    <th className="py-3 px-3">Kilitli Arı Türkçe Karşılıklar</th>
                    <th className="py-3 px-3 w-52">Kaçınılan Kalıplar</th>
                    <th className="py-3 pl-3 pr-5 w-40">Çıpa Ayetler</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200/80 dark:divide-stone-800/80 text-sm">
                  {filteredRoots.map((r) => (
                    <tr key={r.root} className="hover:bg-[#F9F7F2]/70 dark:hover:bg-[#24211D]/80">
                      <td className="py-3.5 pl-5 pr-3 align-top">
                        {r.slug ? (
                          <button
                            type="button"
                            onClick={() => onSelectRoot(r.slug!)}
                            className="inline-flex items-center gap-1 text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline"
                          >
                            <span dir="rtl" lang="ar" className="font-arabic text-2xl font-bold">
                              {r.root}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        ) : (
                          <span
                            dir="rtl"
                            lang="ar"
                            className="font-arabic text-2xl font-bold text-stone-950 dark:text-stone-50"
                          >
                            {r.root}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-3 align-top text-stone-800 dark:text-stone-200 leading-relaxed">
                        {r.canonical_turkish.join(' · ')}
                      </td>
                      <td className="py-3.5 px-3 align-top text-xs text-[#854D0E] dark:text-[#F59E0B]">
                        {r.avoid.length > 0 ? r.avoid.join(', ') : '—'}
                      </td>
                      <td className="py-3.5 pl-3 pr-5 align-top">
                        <div className="flex flex-wrap gap-1">
                          {r.anchor_refs.slice(0, 4).map((ref) => (
                            <button
                              key={`${r.root}-${ref}`}
                              type="button"
                              onClick={() => onOpenAyahWorkbench(ref)}
                              className="rounded border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] px-1.5 py-0.5 font-mono text-[11px] text-[#1E3A8A] dark:text-[#7AA2F7] hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7]"
                            >
                              {ref}
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
