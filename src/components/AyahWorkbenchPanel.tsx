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
import { ProperNameText } from './ProperNameText';
import { TermHint } from './TermHint';
import type { NavOriginHint } from '../lib/navHistory';
import type {
  AyahWordToken,
  AyahWorkbenchData,
  WordMorphSegment,
} from '../types/corpus';

interface AyahWorkbenchPanelProps {
  initialRef?: string;
  initialTokenIndex?: number | null;
  onSelectedTokenIndexChange?: (idx: number | null) => void;
  onSelectRoot: (slug: string) => void;
  onAskAboutRoot: (root: { slug: string; root: string; concept_name: string }) => void;
  onOpenInMap: (slug: string) => void;
  onJumpToAyah?: (surah: number, ayah: number, origin?: NavOriginHint) => void;
}

const SEGMENT_ROLE_LABELS: Record<WordMorphSegment['role'], string> = {
  prefix: 'Ön Ek',
  stem: 'Gövde',
  suffix: 'Son Ek',
};

const SEGMENT_ROLE_STYLES: Record<WordMorphSegment['role'], string> = {
  prefix:
    'border-amber-300/70 dark:border-amber-700/60 bg-amber-50/70 dark:bg-amber-950/30 text-[#854D0E] dark:text-[#F59E0B]',
  stem: 'border-stone-300/80 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] text-stone-800 dark:text-stone-200',
  suffix:
    'border-sky-300/70 dark:border-sky-700/60 bg-sky-50/70 dark:bg-sky-950/30 text-sky-900 dark:text-sky-300',
};

const MorphSegmentsList: React.FC<{ segments: WordMorphSegment[] }> = ({ segments }) => (
  <div className="space-y-2" data-testid="workbench-morph-segments">
    {segments.map((seg, idx) => (
      <div
        key={`${seg.role}-${idx}-${seg.pos}`}
        className="flex items-center justify-between gap-3 rounded-md border border-stone-200/80 dark:border-stone-800 bg-[#F9F7F2]/80 dark:bg-[#181613]/80 px-3 py-2"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${SEGMENT_ROLE_STYLES[seg.role]}`}
            >
              {SEGMENT_ROLE_LABELS[seg.role]}
            </span>
            <span className="text-xs font-semibold text-stone-900 dark:text-stone-100">
              {seg.label}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">{seg.meaning}</p>
        </div>
        <span
          dir="rtl"
          lang="ar"
          className="font-arabic text-xl font-bold text-stone-900 dark:text-stone-100 shrink-0"
        >
          {seg.arabic}
        </span>
      </div>
    ))}
  </div>
);

export const AyahWorkbenchPanel: React.FC<AyahWorkbenchPanelProps> = ({
  initialRef = '76:3',
  initialTokenIndex = null,
  onSelectedTokenIndexChange,
  onSelectRoot,
  onAskAboutRoot,
  onOpenInMap,
  onJumpToAyah,
}) => {
  const [refInput, setRefInput] = useState(initialRef);
  const [activeRef, setActiveRef] = useState(initialRef);
  const [rasmMode, setRasmMode] = useState<'uthmani' | 'rasm'>('uthmani');
  const [data, setData] = useState<AyahWorkbenchData | null>(null);
  const [selectedTokenIndex, setSelectedTokenIndexState] = useState<number | null>(
    initialTokenIndex
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const setSelectedTokenIndex = (idx: number | null) => {
    setSelectedTokenIndexState(idx);
    onSelectedTokenIndexChange?.(idx);
  };

  useEffect(() => {
    if (initialRef && initialRef !== activeRef) {
      setRefInput(initialRef);
      setActiveRef(initialRef);
    }
  }, [initialRef]);

  useEffect(() => {
    if (initialTokenIndex !== null && initialTokenIndex !== undefined) {
      setSelectedTokenIndexState(initialTokenIndex);
    }
  }, [initialTokenIndex]);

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
        const restoredToken =
          initialTokenIndex !== null &&
          initialTokenIndex !== undefined &&
          json.tokens.some((t) => !t.isPauseMark && t.index === initialTokenIndex)
            ? initialTokenIndex
            : null;
        if (restoredToken !== null) {
          setSelectedTokenIndex(restoredToken);
        } else {
          const firstRootToken = json.tokens.find((t) => !t.isPauseMark && Boolean(t.match));
          const firstAnyToken = json.tokens.find((t) => !t.isPauseMark);
          setSelectedTokenIndex((firstRootToken ?? firstAnyToken)?.index ?? null);
        }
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

  const clickableTokens: AyahWordToken[] = (data?.tokens ?? []).filter((t) => !t.isPauseMark);
  const rootTokens = clickableTokens.filter((t) => Boolean(t.match));
  const nonRootTokens = clickableTokens.filter((t) => !t.match && Boolean(t.word_info));

  const selectedToken =
    clickableTokens.find((t) => t.index === selectedTokenIndex) ?? clickableTokens[0] ?? null;
  const selectedClickablePos = selectedToken
    ? clickableTokens.findIndex((t) => t.index === selectedToken.index)
    : -1;
  const selectedMatch = selectedToken?.match ?? null;
  const selectedWordInfo = selectedToken?.word_info ?? null;

  const stepSelected = (delta: number) => {
    if (clickableTokens.length === 0) return;
    const nextIdx =
      selectedClickablePos < 0
        ? 0
        : (selectedClickablePos + delta + clickableTokens.length) % clickableTokens.length;
    setSelectedTokenIndex(clickableTokens[nextIdx].index);
  };

  // Helper to get 1-based non-pause word position for a token
  const wordPosByTokenIndex = new Map<number, number>();
  clickableTokens.forEach((t, idx) => {
    wordPosByTokenIndex.set(t.index, idx + 1);
  });

  const selectedWordNumber = selectedToken
    ? (selectedMatch?.word_position ?? wordPosByTokenIndex.get(selectedToken.index) ?? 1)
    : 1;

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
        <div
          role="alert"
          className="rounded-md border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/50 p-4 text-sm text-red-800 dark:text-red-300"
        >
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
                  {rootTokens.length} kök
                  {nonRootTokens.length > 0 ? ` · ${nonRootTokens.length} edat/ek` : ''} · tümü
                  tıklanabilir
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

                  const isSelected = selectedToken?.index === tok.index;

                  if (!tok.match) {
                    const info = tok.word_info;
                    const displayWord =
                      rasmMode === 'rasm' && info?.word_rasm ? info.word_rasm : tok.text;
                    const badgeLabel = info?.short_badge || 'yapısal';

                    return (
                      <button
                        key={tok.index}
                        type="button"
                        onClick={() => setSelectedTokenIndex(tok.index)}
                        aria-pressed={isSelected}
                        data-testid={`ayah-word-nonroot-${tok.index}`}
                        className={`group flex flex-col items-center rounded-md px-2.5 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#854D0E] ${
                          isSelected
                            ? 'bg-[#854D0E] dark:bg-[#B45309] text-white'
                            : 'border-b-2 border-dotted border-[#854D0E]/45 dark:border-[#F59E0B]/45 text-stone-800 dark:text-stone-200 hover:bg-[#854D0E]/10 dark:hover:bg-[#F59E0B]/15'
                        }`}
                      >
                        <span className="font-arabic text-3xl sm:text-4xl leading-[1.6]">
                          {displayWord}
                        </span>
                        <span
                          dir="ltr"
                          className={`font-sans text-[10px] tracking-wide ${
                            isSelected
                              ? 'text-amber-100'
                              : 'text-[#854D0E]/85 dark:text-[#F59E0B]/85'
                          }`}
                        >
                          {badgeLabel}
                        </span>
                      </button>
                    );
                  }

                  const displayWord =
                    rasmMode === 'rasm' && tok.match.target_word_rasm
                      ? tok.match.target_word_rasm
                      : tok.text;

                  return (
                    <button
                      key={tok.index}
                      type="button"
                      onClick={() => setSelectedTokenIndex(tok.index)}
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

              {/* Turkish Translation */}
              {data.meal_turkish && (
                <div className="mt-8 rounded-md border border-[#1E3A8A]/25 dark:border-[#7AA2F7]/35 bg-[#F9F7F2] dark:bg-[#181613] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A] dark:text-[#7AA2F7]">
                    Türkçe Çeviri
                  </p>
                  <p className="mt-1.5 font-serif text-lg leading-relaxed text-stone-950 dark:text-stone-50">
                    <ProperNameText text={data.meal_turkish} />
                  </p>
                </div>
              )}

              {/* Fallback Translation */}
              {!data.meal_turkish && data.ayah_text_turkish_tabula_rasa_full && (
                <div className="mt-6 border-t border-stone-200/80 dark:border-stone-800/80 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    Türkçe Çeviri
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-stone-800 dark:text-stone-200">
                    <ProperNameText text={data.ayah_text_turkish_tabula_rasa_full} />
                  </p>
                </div>
              )}

              {/* Unified Stepper across ALL clickable words */}
              {clickableTokens.length > 0 && (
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
                    {selectedClickablePos >= 0
                      ? `${selectedClickablePos + 1} / ${clickableTokens.length}`
                      : `0 / ${clickableTokens.length}`}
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

            {/* All indexed root words table in this ayah */}
            {rootTokens.length > 0 && (
              <section className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-5">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                  Ayetteki Kök Kelimeler ({rootTokens.length})
                </h2>
                <div className="mt-3 divide-y divide-stone-200/80 dark:divide-stone-800/80">
                  {rootTokens.map((tok) => {
                    const m = tok.match!;
                    const active = selectedToken?.index === tok.index;
                    return (
                      <button
                        key={`root-${tok.index}-${m.slug}`}
                        type="button"
                        onClick={() => setSelectedTokenIndex(tok.index)}
                        className={`flex w-full items-center justify-between gap-4 py-3 px-2 text-left transition-colors ${
                          active
                            ? 'bg-[#1E3A8A]/6 dark:bg-[#7AA2F7]/15'
                            : 'hover:bg-[#F9F7F2] dark:hover:bg-[#24211D]'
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
                            <FormattedText
                              text={m.contextual_meaning || m.target_word_literal_irab}
                              disableAyahLinks
                            />
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <div
                            dir="rtl"
                            lang="ar"
                            className="font-arabic text-xl font-bold text-[#1E3A8A] dark:text-[#7AA2F7]"
                          >
                            {rasmMode === 'rasm' ? m.target_word_rasm : m.target_word_uthmani}
                          </div>
                          <div
                            dir="rtl"
                            lang="ar"
                            className="font-arabic text-xs text-stone-500 dark:text-stone-400"
                          >
                            {m.root}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Non-root / structural words table in this ayah */}
            {nonRootTokens.length > 0 && (
              <section
                data-testid="workbench-nonroot-list"
                className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-5"
              >
                <h2 className="text-xs font-semibold uppercase tracking-widest text-[#854D0E] dark:text-[#F59E0B]">
                  Ayetteki Edat, Zamir ve Köksüz Yapılar ({nonRootTokens.length})
                </h2>
                <div className="mt-3 divide-y divide-stone-200/80 dark:divide-stone-800/80">
                  {nonRootTokens.map((tok) => {
                    const info = tok.word_info!;
                    const active = selectedToken?.index === tok.index;
                    return (
                      <button
                        key={`nonroot-${tok.index}`}
                        type="button"
                        onClick={() => setSelectedTokenIndex(tok.index)}
                        className={`flex w-full items-center justify-between gap-4 py-3 px-2 text-left transition-colors ${
                          active
                            ? 'bg-[#854D0E]/8 dark:bg-[#F59E0B]/15'
                            : 'hover:bg-[#F9F7F2] dark:hover:bg-[#24211D]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="font-serif text-sm font-semibold text-stone-950 dark:text-stone-50">
                              {info.title}
                            </span>
                            <span className="font-mono text-[11px] text-[#854D0E] dark:text-[#F59E0B]">
                              {info.short_badge || 'yapısal'}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400 line-clamp-1">
                            <FormattedText text={info.short_meaning} disableAyahLinks />
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <div
                            dir="rtl"
                            lang="ar"
                            className="font-arabic text-xl font-bold text-[#854D0E] dark:text-[#F59E0B]"
                          >
                            {rasmMode === 'rasm' && info.word_rasm ? info.word_rasm : tok.text}
                          </div>
                          <div className="text-[11px] text-stone-500 dark:text-stone-400">
                            {info.category_label.replace(/^Köksüz Katman · /, '')}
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
          <aside
            data-testid="workbench-inspector"
            className="lg:col-span-5 lg:sticky lg:top-24 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-6"
          >
            {!selectedToken ? (
              <p className="text-sm text-stone-500 dark:text-stone-400">
                İncelemek için ayetteki Arapça kelimelerden birine tıklayın.
              </p>
            ) : selectedMatch ? (
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
                      Kelime #{selectedWordNumber} · {selectedMatch.root_latin}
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
                    <dd
                      dir="rtl"
                      lang="ar"
                      className="mt-1 font-arabic text-2xl font-bold text-stone-950 dark:text-stone-50 text-right"
                    >
                      {selectedMatch.target_word_uthmani}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-stone-500 dark:text-stone-400">
                      <TermHint termKey="rasm" label="Rasm-ı Osmânî" />
                    </dt>
                    <dd
                      dir="rtl"
                      lang="ar"
                      className="mt-1 font-arabic text-2xl font-bold text-[#854D0E] dark:text-[#F59E0B] text-right"
                    >
                      {selectedMatch.target_word_rasm || '—'}
                    </dd>
                  </div>
                </dl>

                {/* Attached prefix/suffix morphological segments when present */}
                {selectedWordInfo?.segments && selectedWordInfo.segments.length > 1 && (
                  <div className="border-b border-stone-100 dark:border-stone-800/70 pb-4">
                    <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Ek ve Morfolojik Ayrıştırma
                    </h3>
                    <MorphSegmentsList segments={selectedWordInfo.segments} />
                  </div>
                )}

                {/* Physical core & Unified mechanism */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    <TermHint termKey="cekirdek" label="Tek Çekirdek Mekanizması" />
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                    <FormattedText
                      text={selectedMatch.unified_core_mechanism}
                      onJumpToAyah={
                        onJumpToAyah
                          ? (s, a) =>
                              onJumpToAyah(s, a, {
                                ayahRef: activeRef,
                                workbenchTokenIndex: selectedTokenIndex,
                              })
                          : undefined
                      }
                    />
                  </p>
                </div>

                {selectedMatch.physical_core && (
                  <div className="border-t border-stone-100 dark:border-stone-800/70 pt-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Temel Kök Anlamı
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                      <FormattedText
                        text={selectedMatch.physical_core}
                        onJumpToAyah={
                          onJumpToAyah
                            ? (s, a) =>
                                onJumpToAyah(s, a, {
                                  ayahRef: activeRef,
                                  workbenchTokenIndex: selectedTokenIndex,
                                })
                            : undefined
                        }
                      />
                    </p>
                  </div>
                )}

                {/* Literal grammatical note */}
                <div className="border-t border-stone-100 dark:border-stone-800/70 pt-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    <TermHint termKey="irab" label="İ'rab ve Bağlam Notu" />
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                    <FormattedText
                      text={selectedMatch.target_word_literal_irab}
                      onJumpToAyah={
                        onJumpToAyah
                          ? (s, a) =>
                              onJumpToAyah(s, a, {
                                ayahRef: activeRef,
                                workbenchTokenIndex: selectedTokenIndex,
                              })
                          : undefined
                      }
                    />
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
                      <FormattedText
                        text={selectedMatch.opposite_roots[0]}
                        onJumpToAyah={
                          onJumpToAyah
                            ? (s, a) =>
                                onJumpToAyah(s, a, {
                                  ayahRef: activeRef,
                                  workbenchTokenIndex: selectedTokenIndex,
                                })
                            : undefined
                        }
                      />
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
            ) : selectedWordInfo ? (
              <div className="space-y-5" data-testid="workbench-nonroot-inspector">
                <div className="flex items-start justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-widest text-[#854D0E] dark:text-[#F59E0B]">
                      Kelime #{selectedWordNumber} · {selectedWordInfo.category_label}
                    </p>
                    <h2 className="mt-1 font-serif text-xl font-semibold text-stone-950 dark:text-stone-50">
                      {selectedWordInfo.title}
                    </h2>
                  </div>
                  <div
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-3xl font-bold text-[#854D0E] dark:text-[#F59E0B] shrink-0"
                  >
                    {selectedWordInfo.word_uthmani}
                  </div>
                </div>

                {/* Harekeli vs Rasm comparison row */}
                <dl className="grid grid-cols-2 gap-4 border-b border-stone-200/80 dark:border-stone-800/80 pb-4 text-xs">
                  <div>
                    <dt className="text-stone-500 dark:text-stone-400">Harekeli Mushaf</dt>
                    <dd
                      dir="rtl"
                      lang="ar"
                      className="mt-1 font-arabic text-2xl font-bold text-stone-950 dark:text-stone-50 text-right"
                    >
                      {selectedWordInfo.word_uthmani}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-stone-500 dark:text-stone-400">
                      <TermHint termKey="rasm" label="Rasm-ı Osmânî" />
                    </dt>
                    <dd
                      dir="rtl"
                      lang="ar"
                      className="mt-1 font-arabic text-2xl font-bold text-[#854D0E] dark:text-[#F59E0B] text-right"
                    >
                      {selectedWordInfo.word_rasm || '—'}
                    </dd>
                  </div>
                </dl>

                {/* Core functional meaning */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    İşlev ve Bağlamsal Anlam
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                    <FormattedText
                      text={selectedWordInfo.short_meaning}
                      onJumpToAyah={
                        onJumpToAyah
                          ? (s, a) =>
                              onJumpToAyah(s, a, {
                                ayahRef: activeRef,
                                workbenchTokenIndex: selectedTokenIndex,
                              })
                          : undefined
                      }
                    />
                  </p>
                </div>

                {/* Piece-by-piece morphological breakdown */}
                {selectedWordInfo.segments && selectedWordInfo.segments.length > 0 && (
                  <div className="border-t border-stone-100 dark:border-stone-800/70 pt-4">
                    <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Ek ve Morfolojik Ayrıştırma
                    </h3>
                    <MorphSegmentsList segments={selectedWordInfo.segments} />
                  </div>
                )}

                {/* Scholarly detail / etymology / mechanical rule */}
                {selectedWordInfo.detail_note && (
                  <div className="border-t border-stone-100 dark:border-stone-800/70 pt-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Köken ve Yapısal Not
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                      <FormattedText
                        text={selectedWordInfo.detail_note}
                        onJumpToAyah={
                          onJumpToAyah
                            ? (s, a) =>
                                onJumpToAyah(s, a, {
                                  ayahRef: activeRef,
                                  workbenchTokenIndex: selectedTokenIndex,
                                })
                            : undefined
                        }
                      />
                    </p>
                  </div>
                )}

                {(selectedWordInfo.lemma || selectedWordInfo.pos) && (
                  <p className="border-t border-stone-100 dark:border-stone-800/70 pt-3 font-mono text-[11px] text-stone-500 dark:text-stone-400">
                    {selectedWordInfo.lemma ? `Lemma: ${selectedWordInfo.lemma}` : ''}
                    {selectedWordInfo.lemma && selectedWordInfo.pos ? ' · ' : ''}
                    {selectedWordInfo.pos ? `Tür: ${selectedWordInfo.pos}` : ''}
                  </p>
                )}
              </div>
            ) : null}
          </aside>
        </div>
      ) : null}
    </div>
  );
};
