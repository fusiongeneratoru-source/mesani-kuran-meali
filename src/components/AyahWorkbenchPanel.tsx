import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  GitBranch,
  MessageSquare,
  Search,
} from 'lucide-react';
import { FormattedText } from './FormattedText';
import { TermHint } from './TermHint';
import type { AyahWordMatch, AyahWorkbenchData } from '../types/corpus';

interface AyahWorkbenchPanelProps {
  initialRef?: string;
  onSelectRoot: (slug: string) => void;
  onAskAboutRoot: (root: { slug: string; root: string; concept_name: string }) => void;
  onOpenInMap: (slug: string) => void;
}

export const AyahWorkbenchPanel: React.FC<AyahWorkbenchPanelProps> = ({
  initialRef = '76:3',
  onSelectRoot,
  onAskAboutRoot,
  onOpenInMap,
}) => {
  const [refInput, setRefInput] = useState(initialRef);
  const [activeRef, setActiveRef] = useState(initialRef);
  const [rasmMode, setRasmMode] = useState<'uthmani' | 'rasm'>('uthmani');
  const [data, setData] = useState<AyahWorkbenchData | null>(null);
  const [selectedMatch, setSelectedMatch] = useState<AyahWordMatch | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialRef && initialRef !== activeRef) {
      setRefInput(initialRef);
      setActiveRef(initialRef);
    }
  }, [initialRef]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch(`/api/ayahs/workbench?ref=${encodeURIComponent(activeRef)}`)
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json?.error || 'Ayet çözümleme masası yüklenemedi.');
        return json as AyahWorkbenchData;
      })
      .then((json) => {
        if (cancelled) return;
        setData(json);
        setSelectedMatch(json.matched_roots[0] ?? null);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Ayet yüklenemedi.');
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeRef]);

  const handleLoadRef = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = refInput.trim();
    if (!/^\d{1,3}\s*:\s*\d{1,3}$/.test(cleaned)) {
      setError('Lütfen "Sure:Ayet" biçiminde bir referans girin (örn. 76:3 veya 2:152).');
      return;
    }
    setActiveRef(cleaned.replace(/\s+/g, ''));
  };

  const matchedList = data?.matched_roots ?? [];
  const selectedIndex = selectedMatch
    ? matchedList.findIndex(
        (m) => m.word_position === selectedMatch.word_position && m.slug === selectedMatch.slug
      )
    : -1;

  const stepSelected = (delta: number) => {
    if (matchedList.length === 0) return;
    const nextIdx =
      selectedIndex < 0
        ? 0
        : (selectedIndex + delta + matchedList.length) % matchedList.length;
    setSelectedMatch(matchedList[nextIdx]);
  };

  return (
    <div className="space-y-8">
      {/* Control bar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <form onSubmit={handleLoadRef} className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <label htmlFor="workbench-ref-input" className="sr-only">
              Sure ve ayet numarası
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-stone-500"
            />
            <input
              id="workbench-ref-input"
              type="text"
              value={refInput}
              onChange={(e) => setRefInput(e.target.value)}
              placeholder="Sure:Ayet (örn. 76:3)"
              className="w-48 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] py-2 pl-9 pr-3 font-mono text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-md bg-stone-900 dark:bg-stone-100 px-4 py-2 text-xs font-semibold text-[#F9F7F2] dark:text-stone-950 hover:bg-[#1E3A8A] dark:hover:bg-[#3B68D4] dark:hover:text-white transition-colors"
          >
            Ayeti Çözümle
          </button>
        </form>

        <div
          role="group"
          aria-label="Kelime yazım biçimi"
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

      {/* Suggested anchor ayahs */}
      {data && data.suggested_refs.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-stone-500 dark:text-stone-400">Örnek ayetler:</span>
          {data.suggested_refs.map((item) => {
            const isCurrent = data.ayah_ref === item.ref;
            return (
              <button
                key={item.ref}
                type="button"
                onClick={() => {
                  setRefInput(item.ref);
                  setActiveRef(item.ref);
                }}
                className={`rounded border px-2.5 py-1 transition-colors ${
                  isCurrent
                    ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A]/8 dark:bg-[#7AA2F7]/15 font-medium text-[#1E3A8A] dark:text-[#7AA2F7]'
                    : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      {error && (
        <div role="alert" className="rounded-md border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/50 p-4 text-sm text-red-800 dark:text-red-300">
          {error}
        </div>
      )}

      {loading && !data ? (
        <div className="h-64 rounded-lg bg-stone-200/50 dark:bg-stone-800/60" />
      ) : data ? (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Ayah Sheet (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <section className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-stone-200/80 dark:border-stone-800/80 pb-4">
                <div>
                  <span className="font-mono text-sm font-semibold text-stone-950 dark:text-stone-50 tabular-nums">
                    {data.ayah_ref}
                  </span>
                  <span aria-hidden="true" className="mx-2 text-stone-300 dark:text-stone-700">
                    ·
                  </span>
                  <span className="font-serif text-base font-semibold text-stone-900 dark:text-stone-100">
                    {data.surah_name} Suresi
                  </span>
                </div>
                <span className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                  {matchedList.length} mühürlü kök kelimesi tıklanabilir
                </span>
              </div>

              {/* Interactive RTL Word-by-Word Ayah */}
              <div
                dir="rtl"
                lang="ar"
                aria-label="Kelime kelime tıklanabilir ayet metni"
                className="mt-6 flex flex-wrap gap-x-2.5 gap-y-4 leading-loose text-right"
              >
                {data.tokens.map((tok) => {
                  if (tok.isPauseMark) {
                    return (
                      <span
                        key={tok.index}
                        className="font-arabic text-2xl text-stone-400 dark:text-stone-500 select-none self-center"
                      >
                        {tok.text}
                      </span>
                    );
                  }

                  if (!tok.match) {
                    return (
                      <span
                        key={tok.index}
                        className="font-arabic text-3xl sm:text-4xl text-stone-700 dark:text-stone-300 px-1 py-0.5"
                      >
                        {tok.text}
                      </span>
                    );
                  }

                  const isSelected =
                    selectedMatch?.word_position === tok.match.word_position &&
                    selectedMatch?.slug === tok.match.slug;

                  const displayWord =
                    rasmMode === 'rasm' && tok.match.target_word_rasm
                      ? tok.match.target_word_rasm
                      : tok.text;

                  return (
                    <button
                      key={tok.index}
                      type="button"
                      onClick={() => setSelectedMatch(tok.match)}
                      aria-pressed={isSelected}
                      data-testid={`ayah-word-${tok.match.slug}`}
                      className={`group flex flex-col items-center rounded-md px-2.5 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                        isSelected
                          ? 'bg-[#1E3A8A] dark:bg-[#3B68D4] text-white'
                          : 'border-b-2 border-[#1E3A8A]/35 dark:border-[#7AA2F7]/45 text-stone-950 dark:text-stone-50 hover:bg-[#1E3A8A]/10 dark:hover:bg-[#7AA2F7]/15'
                      }`}
                    >
                      <span className="font-arabic text-3xl sm:text-4xl leading-[1.6]">
                        {displayWord}
                      </span>
                      <span
                        dir="ltr"
                        className={`font-sans text-[10px] tracking-wide ${
                          isSelected ? 'text-blue-100' : 'text-[#1E3A8A]/80 dark:text-[#93B4FA]'
                        }`}
                      >
                        {tok.match.root_latin}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Verified Phase 2 Tabula Rasa Meal (when sealed for this ayah) */}
              {data.meal_turkish && (
                <div className="mt-8 rounded-md border border-[#1E3A8A]/25 dark:border-[#7AA2F7]/35 bg-[#F9F7F2] dark:bg-[#181613] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A] dark:text-[#7AA2F7]">
                    Tabula Rasa Faz 2 Meali (Mühürlü)
                  </p>
                  <p className="mt-1.5 font-serif text-lg leading-relaxed text-stone-950 dark:text-stone-50">
                    {data.meal_turkish}
                  </p>
                  {(data.meal_audit_stage_1 || data.meal_audit_stage_2) && (
                    <div className="mt-3 space-y-1.5 border-t border-stone-200/80 dark:border-stone-800/80 pt-3 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                      {data.meal_audit_stage_1 && (
                        <p>
                          <strong className="font-semibold text-[#1E3A8A] dark:text-[#7AA2F7]">1. Kademe:</strong>{' '}
                          <FormattedText text={data.meal_audit_stage_1} />
                        </p>
                      )}
                      {data.meal_audit_stage_2 && (
                        <p>
                          <strong className="font-semibold text-[#854D0E] dark:text-[#F59E0B]">2. Kademe:</strong>{' '}
                          <FormattedText text={data.meal_audit_stage_2} />
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Fallback Tabula Rasa Meal (only if meal_turkish is absent) */}
              {!data.meal_turkish && data.ayah_text_turkish_tabula_rasa_full && (
                <div className="mt-6 border-t border-stone-200/80 dark:border-stone-800/80 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    Tabula Rasa Meali
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-stone-800 dark:text-stone-200">
                    {data.ayah_text_turkish_tabula_rasa_full}
                  </p>
                </div>
              )}

              {/* Stepper across matched words */}
              {matchedList.length > 0 && (
                <div className="mt-6 flex items-center justify-between border-t border-stone-100 dark:border-stone-800/70 pt-4 text-xs text-stone-600 dark:text-stone-400">
                  <button
                    type="button"
                    onClick={() => stepSelected(-1)}
                    className="inline-flex items-center gap-1.5 rounded border border-stone-200 dark:border-stone-800 px-3 py-1.5 font-medium text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Önceki Kelime
                  </button>
                  <span className="font-mono tabular-nums">
                    {selectedIndex >= 0 ? `${selectedIndex + 1} / ${matchedList.length}` : `0 / ${matchedList.length}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepSelected(1)}
                    className="inline-flex items-center gap-1.5 rounded border border-stone-200 dark:border-stone-800 px-3 py-1.5 font-medium text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500"
                  >
                    Sonraki Kelime
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </section>

            {/* All indexed words table in this ayah for fast scanning */}
            {matchedList.length > 0 && (
              <section className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-5">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                  Ayetteki Mühürlü Kök Dökümü ({matchedList.length})
                </h2>
                <div className="mt-3 divide-y divide-stone-200/80 dark:divide-stone-800/80">
                  {matchedList.map((m) => {
                    const active =
                      selectedMatch?.word_position === m.word_position &&
                      selectedMatch?.slug === m.slug;
                    return (
                      <button
                        key={`${m.word_position}-${m.slug}`}
                        type="button"
                        onClick={() => setSelectedMatch(m)}
                        className={`flex w-full items-center justify-between gap-4 py-3 px-2 text-left transition-colors ${
                          active ? 'bg-[#1E3A8A]/6 dark:bg-[#7AA2F7]/15' : 'hover:bg-[#F9F7F2] dark:hover:bg-[#24211D]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="font-serif text-sm font-semibold text-stone-950 dark:text-stone-50">
                              {m.concept_name.split('(')[0].trim()}
                            </span>
                            <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
                              {m.root_latin}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400 line-clamp-1">
                            <FormattedText text={m.contextual_meaning || m.target_word_literal_irab} />
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <div dir="rtl" lang="ar" className="font-arabic text-xl font-bold text-[#1E3A8A] dark:text-[#7AA2F7]">
                            {rasmMode === 'rasm' ? m.target_word_rasm : m.target_word_uthmani}
                          </div>
                          <div dir="rtl" lang="ar" className="font-arabic text-xs text-stone-500 dark:text-stone-400">
                            {m.root}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
          </div>

          {/* Right: Sticky Word Inspector Sheet (5 cols) */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-6">
            {!selectedMatch ? (
              <p className="text-sm text-stone-500 dark:text-stone-400">
                İncelemek için ayetteki altı çizili Arapça kelimelerden birine tıklayın.
              </p>
            ) : (
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
                      Kelime #{selectedMatch.word_position} · {selectedMatch.root_latin}
                    </p>
                    <h2 className="mt-1 font-serif text-xl font-semibold text-stone-950 dark:text-stone-50">
                      {selectedMatch.concept_name}
                    </h2>
                  </div>
                  <div
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-4xl font-bold text-[#1E3A8A] dark:text-[#7AA2F7] shrink-0"
                  >
                    {selectedMatch.root}
                  </div>
                </div>

                {/* Harekeli vs Rasm comparison row */}
                <dl className="grid grid-cols-2 gap-4 border-b border-stone-200/80 dark:border-stone-800/80 pb-4 text-xs">
                  <div>
                    <dt className="text-stone-500 dark:text-stone-400">Harekeli Mushaf</dt>
                    <dd dir="rtl" lang="ar" className="mt-1 font-arabic text-2xl font-bold text-stone-950 dark:text-stone-50 text-right">
                      {selectedMatch.target_word_uthmani}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-stone-500 dark:text-stone-400">
                      <TermHint termKey="rasm" label="Rasm-ı Osmânî" />
                    </dt>
                    <dd dir="rtl" lang="ar" className="mt-1 font-arabic text-2xl font-bold text-[#854D0E] dark:text-[#F59E0B] text-right">
                      {selectedMatch.target_word_rasm || '—'}
                    </dd>
                  </div>
                </dl>

                {/* Physical core & Unified mechanism */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    <TermHint termKey="cekirdek" label="Tek Çekirdek Mekanizması" />
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                    <FormattedText text={selectedMatch.unified_core_mechanism} />
                  </p>
                </div>

                {selectedMatch.physical_core && (
                  <div className="border-t border-stone-100 dark:border-stone-800/70 pt-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Fiziksel Kök Arkeolojisi
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                      <FormattedText text={selectedMatch.physical_core} />
                    </p>
                  </div>
                )}

                {/* Literal grammatical note */}
                <div className="border-t border-stone-100 dark:border-stone-800/70 pt-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    <TermHint termKey="irab" label="İ'rab ve Bağlam Notu" />
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                    <FormattedText text={selectedMatch.target_word_literal_irab} />
                  </p>
                  {(selectedMatch.lemma || selectedMatch.pos) && (
                    <p className="mt-2 font-mono text-[11px] text-stone-500 dark:text-stone-400">
                      {selectedMatch.lemma ? `Lemma: ${selectedMatch.lemma}` : ''}
                      {selectedMatch.lemma && selectedMatch.pos ? ' · ' : ''}
                      {selectedMatch.pos ? `Tür: ${selectedMatch.pos}` : ''}
                    </p>
                  )}
                </div>

                {/* Mesânî Opposites preview */}
                {selectedMatch.opposite_roots.length > 0 && (
                  <div className="border-t border-stone-100 dark:border-stone-800/70 pt-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      <TermHint termKey="mesani" label="Mesânî Zıt Kutbu" />
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#854D0E] dark:text-[#F59E0B]">
                      <FormattedText text={selectedMatch.opposite_roots[0]} />
                    </p>
                  </div>
                )}

                {/* Action links */}
                <div className="flex flex-wrap items-center gap-2.5 border-t border-stone-200 dark:border-stone-800 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectRoot(selectedMatch.slug)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-stone-900 dark:bg-stone-100 px-3.5 py-2 text-xs font-semibold text-[#F9F7F2] dark:text-stone-950 hover:bg-[#1E3A8A] dark:hover:bg-[#3B68D4] dark:hover:text-white transition-colors"
                  >
                    Kök Dosyasını Aç
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenInMap(selectedMatch.slug)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3 py-2 text-xs font-medium text-stone-800 dark:text-stone-200 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    Haritada Gör
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onAskAboutRoot({
                        slug: selectedMatch.slug,
                        root: selectedMatch.root,
                        concept_name: selectedMatch.concept_name,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3 py-2 text-xs font-medium text-stone-800 dark:text-stone-200 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    Soru Sor
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      ) : null}
    </div>
  );
};
