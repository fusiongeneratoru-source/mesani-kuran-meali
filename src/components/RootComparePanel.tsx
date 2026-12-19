import React, { useEffect, useState } from 'react';
import { ArrowLeftRight, ArrowUpRight, BookOpen, Search } from 'lucide-react';
import { FormattedText } from './FormattedText';
import { ProperNameText } from './ProperNameText';
import { TermHint } from './TermHint';
import type { RootComparisonData, RootSummary } from '../types/corpus';

interface RootComparePanelProps {
  initialLeftSlug?: string;
  initialRightSlug?: string;
  onSelectRoot: (slug: string) => void;
  onOpenAyahWorkbench: (ref: string) => void;
}

const PRESET_COMPARISONS = [
  { label: 'Küfür ↔ Şükür', left: 'kufr_kfr', right: 'sukr_skr' },
  { label: 'Salât ↔ Tevellâ', left: 'salat_slw', right: 'veli_velayet_wly' },
  { label: 'Sücûd ↔ Kibir', left: 'sucud_sjd', right: 'kibir_kebir_kbr' },
  { label: 'Hak ↔ Bâtıl', left: 'hak_hakikat_hqq', right: 'batil_ve_ibtal_temelsiz_kopuk_gibi_gecersizlesmek_btl' },
  { label: 'Hidayet ↔ Dalâlet', left: 'hidayet_hdy', right: 'dalalet_tadlil_dll' },
  { label: 'İlim ↔ Cehl', left: 'ilim_elm', right: 'cehl_ve_cahiliye_bilgi_ve_ozdenetim_yitimi_fevri_taskinlik_ve_kabile_ofkesi_jhl' },
];

interface RootPickerProps {
  id: string;
  label: string;
  selected: RootSummary | null;
  onPick: (root: RootSummary) => void;
}

const RootSearchPicker: React.FC<RootPickerProps> = ({ id, label, selected, onPick }) => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<RootSummary[]>([]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    const t = window.setTimeout(() => {
      fetch(`/api/roots?q=${encodeURIComponent(query)}&limit=10&sort=rank`)
        .then((r) => (r.ok ? r.json() : null))
        .then((json) => {
          if (!cancelled && json && Array.isArray(json.items)) {
            setOptions(json.items as RootSummary[]);
          }
        })
        .catch(() => {});
    }, 150);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [query, open]);

  return (
    <div className="relative">
      <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
        {label}
      </label>
      <div className="relative mt-1.5">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400 dark:text-stone-500"
        />
        <input
          id={id}
          type="text"
          value={open ? query : selected ? `${selected.root} — ${selected.concept_name.split('(')[0].trim()}` : query}
          onFocus={() => {
            setOpen(true);
            setQuery('');
          }}
          onBlur={() => {
            window.setTimeout(() => setOpen(false), 180);
          }}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Kök veya kavram ara..."
          className="w-full rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] py-2.5 pl-9 pr-3 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
        />
      </div>

      {open && options.length > 0 && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 top-full z-30 mt-1 max-h-64 overflow-y-auto rounded-md border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] shadow-lg divide-y divide-stone-100 dark:divide-stone-800/70"
        >
          {options.map((item) => (
            <li key={item.slug}>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  onPick(item);
                  setOpen(false);
                  setQuery('');
                }}
                className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left hover:bg-[#F9F7F2] dark:hover:bg-[#24211D]"
              >
                <span className="truncate text-sm font-medium text-stone-900 dark:text-stone-100">
                  {item.concept_name.split('(')[0].trim()}{' '}
                  <span className="font-mono text-xs text-stone-400 dark:text-stone-500">({item.root_latin})</span>
                </span>
                <span dir="rtl" lang="ar" className="font-arabic text-lg font-bold text-stone-950 dark:text-stone-50 shrink-0">
                  {item.root}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export const RootComparePanel: React.FC<RootComparePanelProps> = ({
  initialLeftSlug = 'kufr_kfr',
  initialRightSlug = 'sukr_skr',
  onSelectRoot,
  onOpenAyahWorkbench,
}) => {
  const [leftSlug, setLeftSlug] = useState(initialLeftSlug);
  const [rightSlug, setRightSlug] = useState(initialRightSlug);
  const [data, setData] = useState<RootComparisonData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialLeftSlug) setLeftSlug(initialLeftSlug);
    if (initialRightSlug) setRightSlug(initialRightSlug);
  }, [initialLeftSlug, initialRightSlug]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch(
      `/api/roots/compare?left=${encodeURIComponent(leftSlug)}&right=${encodeURIComponent(rightSlug)}`
    )
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json?.error || 'Karşılaştırma yüklenemedi.');
        return json as RootComparisonData;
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
  }, [leftSlug, rightSlug]);

  const handleSwap = () => {
    setLeftSlug(rightSlug);
    setRightSlug(leftSlug);
  };

  return (
    <div className="space-y-8">
      {/* Selector Bar */}
      <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-11 md:items-end">
          <div className="md:col-span-5">
            <RootSearchPicker
              id="compare-left-root"
              label="1. Kök (Sol Sütun)"
              selected={data?.left ?? null}
              onPick={(r) => setLeftSlug(r.slug)}
            />
          </div>

          <div className="flex justify-center md:col-span-1">
            <button
              type="button"
              onClick={handleSwap}
              aria-label="İki kökü yer değiştir"
              className="rounded-md border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] p-2.5 text-stone-700 dark:text-stone-300 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </button>
          </div>

          <div className="md:col-span-5">
            <RootSearchPicker
              id="compare-right-root"
              label="2. Kök (Sağ Sütun)"
              selected={data?.right ?? null}
              onPick={(r) => setRightSlug(r.slug)}
            />
          </div>
        </div>

        {/* Preset comparisons */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-stone-100 dark:border-stone-800/70 pt-4 text-xs">
          <span className="text-stone-500 dark:text-stone-400">Hızlı kıyaslamalar:</span>
          {PRESET_COMPARISONS.map((preset) => {
            const active = leftSlug === preset.left && rightSlug === preset.right;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setLeftSlug(preset.left);
                  setRightSlug(preset.right);
                }}
                className={`rounded border px-2.5 py-1 transition-colors ${
                  active
                    ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A]/8 dark:bg-[#7AA2F7]/15 font-medium text-[#1E3A8A] dark:text-[#7AA2F7]'
                    : 'border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-md border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/50 p-4 text-sm text-red-800 dark:text-red-300">
          {error}
        </div>
      )}

      {loading && !data ? (
        <div className="h-72 rounded-lg bg-stone-200/50 dark:bg-stone-800/60" />
      ) : data ? (
        <>
          {/* Relationship Summary Line */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 dark:border-stone-800 pb-4 text-sm">
            <div className="flex flex-wrap items-center gap-2">
              {data.is_mesani_pair ? (
                <span className="font-medium text-[#854D0E] dark:text-[#F59E0B]">
                  Doğrulanmış <TermHint termKey="mesani" label="Çift Yönlü Mesânî" /> Zıt Çifti
                </span>
              ) : (
                <span className="font-medium text-stone-700 dark:text-stone-300">
                  <TermHint termKey="furuk" label="Furûk ve Kavramsal Kıyas" />
                </span>
              )}
              <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">
                ·
              </span>
              <span className="font-mono text-xs text-stone-600 dark:text-stone-400 tabular-nums">
                {data.shared_ayahs_total} ortak ayette birlikte geçiyor
              </span>
            </div>
          </div>

          {/* Side-by-Side Archival Ledger */}
          <div className="overflow-hidden rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] divide-y divide-stone-200 dark:divide-stone-800">
            {/* Row 1: Headers */}
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-stone-200 dark:divide-stone-800">
              {[
                { root: data.left, accent: 'text-[#1E3A8A] dark:text-[#7AA2F7]' },
                { root: data.right, accent: 'text-[#854D0E] dark:text-[#F59E0B]' },
              ].map(({ root, accent }) => (
                <div key={root.slug} className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                        {root.root_latin} · {root.total_occurrences} geçiş · {root.unique_ayahs_count} ayet
                      </p>
                      <h2 className="mt-1.5 font-serif text-xl font-semibold text-stone-950 dark:text-stone-50">
                        {root.concept_name}
                      </h2>
                    </div>
                    <span dir="rtl" lang="ar" className={`font-arabic text-4xl font-bold shrink-0 ${accent}`}>
                      {root.root}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectRoot(root.slug)}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline"
                  >
                    Tam Dosyayı Aç
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Row 2: Unified Core Mechanism */}
            <div className="p-6">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                <TermHint termKey="cekirdek" label="Tek Çekirdek Mekanizması" />
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
                <p className="text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                  <FormattedText text={data.left.unified_core_mechanism} />
                </p>
                <p className="text-sm leading-relaxed text-stone-800 dark:text-stone-200 md:border-l md:border-stone-200 dark:md:border-stone-800 md:pl-6">
                  <FormattedText text={data.right.unified_core_mechanism} />
                </p>
              </div>
            </div>

            {/* Row 3: Physical Core */}
            {(data.left.physical_core || data.right.physical_core) && (
              <div className="p-6 bg-[#F9F7F2]/40 dark:bg-[#181613]/60">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                  Temel Kök Anlamı
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    <FormattedText text={data.left.physical_core || '—'} />
                  </p>
                  <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300 md:border-l md:border-stone-200 dark:md:border-stone-800 md:pl-6">
                    <FormattedText text={data.right.physical_core || '—'} />
                  </p>
                </div>
              </div>
            )}

            {/* Row 4: Dictionary Arbitration Decision */}
            {(data.left.dictionary_arbitration.arbitration_decision ||
              data.right.dictionary_arbitration.arbitration_decision) && (
              <div className="p-6">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                  <TermHint termKey="hakem" label="Sözlükler Hakem Masası Kararı" />
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    <FormattedText text={data.left.dictionary_arbitration.arbitration_decision || '—'} />
                  </p>
                  <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300 md:border-l md:border-stone-200 dark:md:border-stone-800 md:pl-6">
                    <FormattedText text={data.right.dictionary_arbitration.arbitration_decision || '—'} />
                  </p>
                </div>
              </div>
            )}

            {/* Row 5: Same Ayah Furuk */}
            {(data.left.same_ayah_furuk.mechanical_difference ||
              data.right.same_ayah_furuk.mechanical_difference) && (
              <div className="p-6 bg-[#F9F7F2]/40 dark:bg-[#181613]/60">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                  <TermHint termKey="furuk" label="Aynı Ayet İçi Furûk Farkı" />
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    <FormattedText text={data.left.same_ayah_furuk.mechanical_difference || '—'} />
                  </p>
                  <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300 md:border-l md:border-stone-200 dark:md:border-stone-800 md:pl-6">
                    <FormattedText text={data.right.same_ayah_furuk.mechanical_difference || '—'} />
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Shared Ayahs Section */}
          <section aria-labelledby="shared-ayahs-heading">
            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="shared-ayahs-heading"
                className="font-serif text-2xl font-semibold text-stone-950 dark:text-stone-50"
              >
                İki Kökün Birlikte Geçtiği Ortak Ayetler ({data.shared_ayahs_total})
              </h2>
            </div>

            {data.shared_ayahs.length === 0 ? (
              <div className="mt-4 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-8 text-center text-sm text-stone-500 dark:text-stone-400">
                Bu iki kökün aynı ayet içinde birlikte geçtiği indekslenmiş bir kayıt bulunmuyor.
              </div>
            ) : (
              <div className="mt-4 divide-y divide-stone-200 dark:divide-stone-800 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17]">
                {data.shared_ayahs.map((sh) => (
                  <div key={sh.ayah_ref} className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-baseline gap-2 text-xs text-stone-500 dark:text-stone-400">
                        <span className="font-mono font-semibold text-stone-950 dark:text-stone-50 tabular-nums">
                          {sh.ayah_ref}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{sh.surah_name}</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-4">
                        <span className="inline-flex items-baseline gap-1.5 text-xs">
                          <span className="text-stone-500 dark:text-stone-400">{data.left.root_latin}:</span>
                          <span dir="rtl" lang="ar" className="font-arabic text-xl font-bold text-[#1E3A8A] dark:text-[#7AA2F7]">
                            {sh.left_word_uthmani}
                          </span>
                        </span>
                        <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">
                          ↔
                        </span>
                        <span className="inline-flex items-baseline gap-1.5 text-xs">
                          <span className="text-stone-500 dark:text-stone-400">{data.right.root_latin}:</span>
                          <span dir="rtl" lang="ar" className="font-arabic text-xl font-bold text-[#854D0E] dark:text-[#F59E0B]">
                            {sh.right_word_uthmani}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenAyahWorkbench(sh.ayah_ref)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          Ayet Masasında Aç
                        </button>
                      </div>
                    </div>

                    <p
                      dir="rtl"
                      lang="ar"
                      className="mt-4 font-arabic text-2xl leading-[2.05] text-stone-950 dark:text-stone-50 text-right"
                    >
                      {sh.ayah_text_arabic_full}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                      <ProperNameText text={sh.ayah_text_turkish_tabula_rasa_full} />
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      ) : null}
    </div>
  );
};
