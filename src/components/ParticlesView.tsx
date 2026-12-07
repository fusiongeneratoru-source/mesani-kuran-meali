import React, { useEffect, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { FormattedText } from './FormattedText';
import { extractAyahRefFromText, normalizeSearchText } from '../lib/corpusParser';
import type { KeyAyahMealExample, ParticlesMapData } from '../types/corpus';

type LayerTab = 'prepositions' | 'logical' | 'rootless' | 'proper_names' | 'huruf';

interface ParticlesViewProps {
  onOpenAyahWorkbench?: (ref: string) => void;
}

export const ParticlesView: React.FC<ParticlesViewProps> = ({ onOpenAyahWorkbench }) => {
  const [data, setData] = useState<ParticlesMapData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeLayer, setActiveLayer] = useState<LayerTab>('prepositions');
  const [query, setQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/particles')
      .then(async (res) => {
        if (!res.ok) throw new Error('Köksüz katman haritası yüklenemedi.');
        return res.json() as Promise<ParticlesMapData>;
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
  }, []);

  const qNorm = normalizeSearchText(query);

  const tabs: Array<{ id: LayerTab; label: string; count: number }> = data
    ? [
        { id: 'prepositions', label: 'Harf-i Cerler', count: data.prepositions.length },
        { id: 'logical', label: 'Yapısal Edatlar', count: data.furuk_rules.length },
        { id: 'rootless', label: 'Köksüz Kavramlar', count: data.rootless_concepts.length },
        { id: 'proper_names', label: 'Özel İsimler (PN)', count: data.proper_names.length },
        {
          id: 'huruf',
          label: 'Hurûf-u Mukattaa',
          count: data.huruf_muqattaat?.combinations.length ?? 0,
        },
      ]
    : [];

  const renderAnchorButton = (rawAnchor: string, key: string) => {
    const ref = extractAyahRefFromText(rawAnchor);
    if (ref && onOpenAyahWorkbench) {
      return (
        <button
          key={key}
          type="button"
          onClick={() => onOpenAyahWorkbench(ref)}
          className="inline-flex items-center gap-1 rounded border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] px-2 py-0.5 font-mono text-[11px] text-[#1E3A8A] dark:text-[#7AA2F7] hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] transition-colors"
        >
          <span>{rawAnchor}</span>
        </button>
      );
    }
    return (
      <span
        key={key}
        className="inline-block rounded border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] px-2 py-0.5 font-mono text-[11px] text-stone-600 dark:text-stone-400"
      >
        {rawAnchor}
      </span>
    );
  };

  const renderAnchorMeals = (meals?: KeyAyahMealExample[], maxCount = 2) => {
    if (!meals || meals.length === 0) return null;
    return (
      <ul className="mt-2.5 space-y-2 border-t border-stone-100 dark:border-stone-800/70 pt-2.5">
        {meals.slice(0, maxCount).map((m) => (
          <li
            key={m.ref}
            data-testid={`particles-meal-${m.ref}`}
            className="border-l-2 border-[#1E3A8A]/35 dark:border-[#7AA2F7]/40 pl-2.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300"
          >
            {onOpenAyahWorkbench ? (
              <button
                type="button"
                onClick={() => onOpenAyahWorkbench(m.ref)}
                className="inline-flex items-center gap-1 font-mono font-semibold text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline tabular-nums"
              >
                <BookOpen className="h-3 w-3" />
                <span>
                  {m.ref} · {m.surah_name}
                </span>
              </button>
            ) : (
              <span className="font-mono font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                {m.ref} · {m.surah_name}
              </span>
            )}
            <p className="mt-0.5 text-stone-800 dark:text-stone-200">{m.meal_turkish}</p>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="pb-8 border-b border-stone-200 dark:border-stone-800">
        <p className="text-xs font-medium tracking-widest uppercase text-stone-500 dark:text-stone-400">
          Köksüz Katman {data?.version ? `v${data.version}` : 'v3.1'} · %100 Mühürlü Sentaks Omurgası
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-stone-950 dark:text-stone-50 sm:text-4xl">
          Edat, Harf-i Cer, Özel İsimler ve Hurûf-u Mukattaa
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          Kur&apos;an morfoloji korpusundaki 77.429 kelimenin köksüz %35,5&apos;lik katmanı artık
          beş bölüm hâlinde %100 mühürlenmiştir: yön vektörleri (harf-i cer), yapısal edatlar,
          ödünç/köksüz kavramlar, 77 özel isim (PN) ve 29 suredeki 14 Hurûf-u Mukattaa açılışı.
        </p>
      </header>

      {error && (
        <div
          role="alert"
          className="mt-6 rounded-md border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/50 p-4 text-sm text-red-800 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {loading && !data ? (
        <div className="mt-8 space-y-6">
          <div className="h-14 rounded-lg bg-stone-200/50 dark:bg-stone-800/60" />
          <div className="h-64 rounded-lg bg-stone-200/40 dark:bg-stone-800/50" />
        </div>
      ) : (
        data && (
          <div className="mt-8 space-y-8">
            {/* Layer selector + filter bar */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="tablist"
                aria-label="Köksüz katman bölümleri"
                className="flex flex-wrap items-center gap-1.5 rounded-md border border-stone-200 dark:border-stone-800 bg-[#F2EFE8] dark:bg-[#24211D] p-1"
              >
                {tabs.map((tab) => {
                  const active = activeLayer === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      data-testid={`particles-tab-${tab.id}`}
                      onClick={() => {
                        setActiveLayer(tab.id);
                        setQuery('');
                      }}
                      className={`inline-flex items-baseline gap-1.5 rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                          : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span className="font-mono text-[11px] text-stone-400 dark:text-stone-500 tabular-nums">
                        ({tab.count})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <label htmlFor="particles-search-input" className="sr-only">
                  Bu katmanda ara
                </label>
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-stone-500"
                />
                <input
                  id="particles-search-input"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Kavram, Arapça veya açıklama ara..."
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

            {/* Tab 1: Harf-i Cer */}
            {activeLayer === 'prepositions' && (
              <section aria-label="Temel Harf-i Cerlerin Yön Vektörleri">
                <div className="overflow-hidden rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17]">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-stone-200 dark:border-stone-800 bg-[#F4F1EA] dark:bg-[#221F1B] text-xs font-medium text-stone-600 dark:text-stone-400">
                          <th className="py-3 pl-5 pr-3 w-28">Harf-i Cer</th>
                          <th className="py-3 px-3 w-56">Çekirdek Vektör</th>
                          <th className="py-3 px-3">Mekanik İşlev</th>
                          <th className="py-3 pl-3 pr-5 w-52">Çıpa Ayetler</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200/80 dark:divide-stone-800/80 text-sm">
                        {data.prepositions
                          .filter(
                            (p) =>
                              !qNorm ||
                              normalizeSearchText(
                                `${p.arabic} ${p.latin ?? ''} ${p.core_vector} ${p.mechanical_function}`
                              ).includes(qNorm)
                          )
                          .map((prep) => (
                            <tr key={prep.arabic} className="hover:bg-[#F9F7F2]/70 dark:hover:bg-[#24211D]/80">
                              <td className="py-4 pl-5 pr-3 align-top">
                                <div
                                  dir="rtl"
                                  lang="ar"
                                  className="font-arabic text-2xl font-bold text-stone-950 dark:text-stone-50"
                                >
                                  {prep.arabic}
                                </div>
                                {prep.latin && (
                                  <div className="mt-1 font-mono text-xs text-stone-500 dark:text-stone-400">
                                    {prep.latin}
                                  </div>
                                )}
                              </td>
                              <td className="py-4 px-3 align-top font-medium text-stone-900 dark:text-stone-100">
                                <FormattedText text={prep.core_vector} />
                              </td>
                              <td className="py-4 px-3 align-top leading-relaxed text-stone-700 dark:text-stone-300">
                                <FormattedText text={prep.mechanical_function} />
                                {renderAnchorMeals(prep.anchor_ayah_meals, 2)}
                              </td>
                              <td className="py-4 pl-3 pr-5 align-top">
                                <div className="flex flex-wrap gap-1.5">
                                  {prep.anchor_ayahs.map((a, idx) =>
                                    renderAnchorButton(a, `${prep.arabic}-${idx}`)
                                  )}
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

            {/* Tab 2: Logical & Structural Particles */}
            {activeLayer === 'logical' && (
              <section aria-label="Yapısal ve Mantıksal Edat Furûku">
                <div className="divide-y divide-stone-200/80 dark:divide-stone-800/80 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17]">
                  {data.furuk_rules
                    .filter(
                      (rule) =>
                        !qNorm ||
                        normalizeSearchText(
                          `${rule.title} ${rule.category ?? ''} ${rule.explanation}`
                        ).includes(qNorm)
                    )
                    .map((rule, idx) => (
                      <div key={idx} className="p-5 sm:grid sm:grid-cols-12 sm:gap-6">
                        <div className="sm:col-span-3">
                          <div
                            dir="rtl"
                            lang="ar"
                            className="font-arabic text-2xl font-bold text-stone-950 dark:text-stone-50 text-right sm:text-left"
                          >
                            {rule.title}
                          </div>
                          {rule.category && (
                            <p className="mt-1 text-xs font-medium text-[#854D0E] dark:text-[#F59E0B]">
                              {rule.category}
                            </p>
                          )}
                        </div>
                        <div className="mt-2 sm:col-span-9 sm:mt-0 space-y-2.5">
                          <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                            <FormattedText text={rule.explanation} />
                          </p>
                          {rule.anchor_ayahs && rule.anchor_ayahs.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {rule.anchor_ayahs.map((a, ai) =>
                                renderAnchorButton(a, `log-${idx}-${ai}`)
                              )}
                            </div>
                          )}
                          {renderAnchorMeals(rule.anchor_ayah_meals, 2)}
                        </div>
                      </div>
                    ))}
                </div>
              </section>
            )}

            {/* Tab 3: Rootless Concepts */}
            {activeLayer === 'rootless' && (
              <section aria-label="Korpusta Köksüz veya Ödünç Anahtar Kavramlar">
                <div className="overflow-hidden rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17]">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-stone-200 dark:border-stone-800 bg-[#F4F1EA] dark:bg-[#221F1B] text-xs font-medium text-stone-600 dark:text-stone-400">
                          <th className="py-3 pl-5 pr-3 w-40">Kavram</th>
                          <th className="py-3 px-3 w-20 text-right">Geçiş</th>
                          <th className="py-3 px-3 w-72">Etimoloji ve Dilsel Köken</th>
                          <th className="py-3 pl-3 pr-5">Tabula Rasa Çekirdek Anlamı</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200/80 dark:divide-stone-800/80 text-sm">
                        {data.rootless_concepts
                          .filter(
                            (item) =>
                              !qNorm ||
                              normalizeSearchText(
                                `${item.arabic} ${item.etymology} ${item.core_meaning}`
                              ).includes(qNorm)
                          )
                          .map((item) => (
                            <tr key={item.arabic} className="hover:bg-[#F9F7F2]/70 dark:hover:bg-[#24211D]/80">
                              <td
                                dir="rtl"
                                lang="ar"
                                className="py-4 pl-5 pr-3 align-top font-arabic text-2xl font-bold text-stone-950 dark:text-stone-50"
                              >
                                {item.arabic}
                              </td>
                              <td className="py-4 px-3 align-top text-right font-mono text-xs font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                                {item.occurrences}
                              </td>
                              <td className="py-4 px-3 align-top text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                                <FormattedText text={item.etymology} />
                              </td>
                              <td className="py-4 pl-3 pr-5 align-top leading-relaxed text-stone-800 dark:text-stone-200">
                                <FormattedText text={item.core_meaning} />
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            )}

            {/* Tab 4: 77 Proper Names & Figures (PN) */}
            {activeLayer === 'proper_names' && (
              <section aria-label="Köksüz Özel İsimler ve Şahsiyetler">
                <div className="mb-4 rounded-md border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] px-4 py-3 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                  Kur&apos;an morfoloji korpusunda üçlü Arapça kök etiketi taşımayan 77 özel isim,
                  peygamber, topluluk ve yer adı (PN) aşağıda etimolojik kökenleriyle birlikte
                  gruplanmıştır.
                </div>
                <div className="overflow-hidden rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17]">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-stone-200 dark:border-stone-800 bg-[#F4F1EA] dark:bg-[#221F1B] text-xs font-medium text-stone-600 dark:text-stone-400">
                          <th className="py-3 pl-5 pr-3 w-44">Özel İsim / Grup</th>
                          <th className="py-3 px-3 w-20 text-right">Geçiş</th>
                          <th className="py-3 px-3 w-72">Sami / Tarihsel Köken</th>
                          <th className="py-3 pl-3 pr-5">Tabula Rasa Metin İçi İşlevi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200/80 dark:divide-stone-800/80 text-sm">
                        {data.proper_names
                          .filter(
                            (pn) =>
                              !qNorm ||
                              normalizeSearchText(
                                `${pn.arabic} ${pn.etymology} ${pn.core_meaning}`
                              ).includes(qNorm)
                          )
                          .map((pn) => {
                            const ref = extractAyahRefFromText(pn.core_meaning);
                            return (
                              <tr key={pn.arabic} className="hover:bg-[#F9F7F2]/70 dark:hover:bg-[#24211D]/80">
                                <td className="py-4 pl-5 pr-3 align-top">
                                  <div
                                    dir="rtl"
                                    lang="ar"
                                    className="font-arabic text-2xl font-bold text-stone-950 dark:text-stone-50"
                                  >
                                    {pn.arabic}
                                  </div>
                                  {pn.corpus_lemmas.length > 0 && (
                                    <div className="mt-1 font-mono text-[11px] text-stone-500 dark:text-stone-400">
                                      {pn.corpus_lemmas.slice(0, 3).join(', ')}
                                    </div>
                                  )}
                                </td>
                                <td className="py-4 px-3 align-top text-right font-mono text-xs font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                                  {pn.occurrences}
                                </td>
                                <td className="py-4 px-3 align-top text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                                  <FormattedText text={pn.etymology} />
                                </td>
                                <td className="py-4 pl-3 pr-5 align-top leading-relaxed text-stone-800 dark:text-stone-200 space-y-2">
                                  <p>
                                    <FormattedText text={pn.core_meaning} />
                                  </p>
                                  {pn.anchor_ayah_meals && pn.anchor_ayah_meals.length > 0 ? (
                                    renderAnchorMeals(pn.anchor_ayah_meals, 2)
                                  ) : (
                                    ref &&
                                    onOpenAyahWorkbench && (
                                      <button
                                        type="button"
                                        onClick={() => onOpenAyahWorkbench(ref)}
                                        className="inline-flex items-center gap-1 rounded border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] px-2.5 py-1 text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7]"
                                      >
                                        <BookOpen className="h-3 w-3" />
                                        Örnek ayeti aç ({ref})
                                      </button>
                                    )
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            )}

            {/* Tab 5: Hurûf-u Mukattaa (14 INL) */}
            {activeLayer === 'huruf' && data.huruf_muqattaat && (
              <section aria-label="Hurûf-u Mukattaa Açılışları" className="space-y-6">
                <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-stone-200/80 dark:border-stone-800/80 pb-4">
                    <h2 className="font-serif text-xl font-semibold text-stone-950 dark:text-stone-50">
                      Tabula Rasa Hurûf-u Mukattaa (INL) İlkesi
                    </h2>
                    <span className="font-mono text-xs text-[#1E3A8A] dark:text-[#7AA2F7] tabular-nums">
                      {data.huruf_muqattaat.unique_combinations} benzersiz açılış ·{' '}
                      {data.huruf_muqattaat.surah_count} sure ·{' '}
                      {data.huruf_muqattaat.total_occurrences} ayet
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    <FormattedText text={data.huruf_muqattaat.tabula_rasa_rule} />
                  </p>
                  <p className="mt-2.5 text-xs text-stone-500 dark:text-stone-400">
                    Aşağıdaki her sure satırındaki harf sayıları, ilgili surenin tüm ayetlerindeki Rasm-ı Osmânî yazımı üzerinden hesaplanır (besmele hariç; elif «ا، أ، إ، آ، ٱ» ve yâ «ي، ى، ئ» varyantları dahildir).
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {data.huruf_muqattaat.combinations
                    .filter(
                      (c) =>
                        !qNorm ||
                        normalizeSearchText(
                          `${c.arabic} ${c.refs.join(' ')} ${(c.surah_breakdowns ?? [])
                            .map((b) => b.surah_name)
                            .join(' ')}`
                        ).includes(qNorm)
                    )
                    .map((combo) => (
                      <article
                        key={combo.arabic}
                        data-testid={`particles-huruf-card-${combo.refs[0] ?? combo.arabic}`}
                        className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-5 flex flex-col justify-start gap-4"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span
                            dir="rtl"
                            lang="ar"
                            className="font-arabic text-3xl font-bold text-[#1E3A8A] dark:text-[#7AA2F7]"
                          >
                            {combo.arabic}
                          </span>
                          <span className="font-mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                            {combo.occurrences} surede açılış
                          </span>
                        </div>

                        {combo.surah_breakdowns && combo.surah_breakdowns.length > 0 ? (
                          <div className="divide-y divide-stone-100 dark:divide-stone-800/70 border-t border-stone-100 dark:border-stone-800/70 pt-2">
                            {combo.surah_breakdowns.map((b) => (
                              <div
                                key={`${combo.arabic}-${b.ref}`}
                                className="flex flex-col gap-1.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  {renderAnchorButton(b.ref, `${combo.arabic}-${b.ref}`)}
                                  <span className="text-xs font-medium text-stone-800 dark:text-stone-200 truncate">
                                    {b.surah_name}
                                  </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                                  {b.letters.map((l) => (
                                    <span
                                      key={`${b.ref}-${l.letter}`}
                                      className="inline-flex items-baseline gap-1 font-mono text-stone-700 dark:text-stone-300 tabular-nums"
                                    >
                                      <span
                                        dir="rtl"
                                        lang="ar"
                                        className="font-arabic text-sm font-bold text-[#1E3A8A] dark:text-[#7AA2F7]"
                                      >
                                        {l.letter}
                                      </span>
                                      <span>{l.count.toLocaleString('tr-TR')}</span>
                                    </span>
                                  ))}
                                  {b.letters.length > 1 && (
                                    <span className="font-mono text-[11px] font-semibold text-[#854D0E] dark:text-[#F59E0B] tabular-nums">
                                      = {b.letters_total.toLocaleString('tr-TR')}
                                    </span>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="mt-2 flex flex-wrap gap-1.5 border-t border-stone-100 dark:border-stone-800/70 pt-3">
                            {combo.refs.map((r) => renderAnchorButton(r, `${combo.arabic}-${r}`))}
                          </div>
                        )}
                      </article>
                    ))}
                </div>
              </section>
            )}
          </div>
        )
      )}
    </div>
  );
};
