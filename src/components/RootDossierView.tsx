import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  MessageSquare,
  Search,
} from 'lucide-react';
import { FormattedText } from './FormattedText';
import { TermHint } from './TermHint';
import type { LearningPathItem, RootDossier } from '../types/corpus';

interface RootDossierViewProps {
  slug: string;
  backLabel?: string;
  onBack: () => void;
  onSelectRoot: (slug: string) => void;
  onAskAboutRoot?: (root: { slug: string; root: string; concept_name: string }) => void;
  onOpenInMap?: (slug: string) => void;
  onCompareRoot?: (leftSlug: string, rightSlug?: string) => void;
  onOpenAyahWorkbench?: (ref: string) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (item: LearningPathItem) => void;
}

const SEMITIC_LABELS: Record<string, string> = {
  akkadian: 'Akadca (CAD)',
  hebrew: 'İbranice (BDB / Strong)',
  aramaic: 'Aramice (CAL)',
  aramaic_syriac: 'Aramice / Süryanice',
  syriac: 'Süryanice',
  sabaean: 'Sebece / Eski Güney Arapça',
  geez: 'Habeşçe (Geʽez)',
  ugaritic: 'Ugaritçe',
  note: 'Karşılaştırmalı Sami Dilleri Notu',
};

const DICTIONARY_LABELS: Record<string, string> = {
  ibn_faris: "İbn Fâris — Mu'cemü Mekâyîsi'l-Luğa",
  lisan_al_arab: "İbn Manzûr — Lisânü'l-Arab",
  ragib_mufredat: 'Râgıb el-İsfahânî — el-Müfredât',
  arbitration_decision: 'Sözlükler Hakem Masası Kararı',
};

export const RootDossierView: React.FC<RootDossierViewProps> = ({
  slug,
  backLabel = 'Kök Sözlüğüne Dön',
  onBack,
  onSelectRoot,
  onAskAboutRoot,
  onOpenInMap,
  onCompareRoot,
  onOpenAyahWorkbench,
  isFavorite = false,
  onToggleFavorite,
}) => {
  const [dossier, setDossier] = useState<RootDossier | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [rasmMode, setRasmMode] = useState<'uthmani' | 'rasm'>('uthmani');
  const [ayahQuery, setAyahQuery] = useState('');
  const [debouncedAyahQuery, setDebouncedAyahQuery] = useState('');
  const [ayahPage, setAyahPage] = useState(1);

  useEffect(() => {
    setAyahQuery('');
    setDebouncedAyahQuery('');
    setAyahPage(1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setDebouncedAyahQuery(ayahQuery);
      setAyahPage(1);
    }, 180);
    return () => window.clearTimeout(t);
  }, [ayahQuery]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const params = new URLSearchParams({
      ayahQ: debouncedAyahQuery,
      page: String(ayahPage),
      limit: '15',
    });

    fetch(`/api/roots/${encodeURIComponent(slug)}?${params.toString()}`)
      .then(async (res) => {
        if (!res.ok) throw new Error('Kök dosyası bulunamadı.');
        return res.json() as Promise<RootDossier>;
      })
      .then((json) => {
        if (!cancelled) {
          setDossier(json);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Kök dosyası yüklenemedi.');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [slug, debouncedAyahQuery, ayahPage]);

  if (loading && !dossier) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBack}
          data-testid="dossier-back-btn"
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50"
        >
          <ArrowLeft className="h-4 w-4" />
          {backLabel}
        </button>
        <div className="mt-10 space-y-4">
          <div className="h-10 w-64 rounded bg-stone-200/70 dark:bg-stone-800/70" />
          <div className="h-6 w-96 rounded bg-stone-200/50 dark:bg-stone-800/60" />
          <div className="h-32 w-full rounded bg-stone-200/40 dark:bg-stone-800/50" />
        </div>
      </div>
    );
  }

  if (error || !dossier) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBack}
          data-testid="dossier-back-btn"
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50"
        >
          <ArrowLeft className="h-4 w-4" />
          {backLabel}
        </button>
        <div role="alert" className="mt-8 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/50 p-6 text-sm text-red-900 dark:text-red-300">
          {error ?? 'Kök dosyası bulunamadı.'}
        </div>
      </div>
    );
  }

  const totalAyahPages = Math.max(1, Math.ceil(dossier.ayah_occurrences_total / 15));
  const semiticEntries = Object.entries(dossier.semitic_cognates);
  const dictEntries = Object.entries(dossier.dictionary_arbitration).filter(
    ([, v]) => typeof v === 'string' && v.trim().length > 0
  );

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back navigation */}
      <div className="flex items-center justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
        <button
          type="button"
          onClick={onBack}
          data-testid="dossier-back-btn"
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 dark:text-stone-400 hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
        >
          <ArrowLeft className="h-4 w-4" />
          {backLabel}
        </button>
        <div className="text-xs text-stone-500 dark:text-stone-400 font-mono tabular-nums">
          <span>Sıra {dossier.rank < 9999 ? `#${dossier.rank}` : '—'}</span>
          <span aria-hidden="true" className="mx-2">·</span>
          <span>{dossier.total_occurrences.toLocaleString('tr-TR')} geçiş</span>
          <span aria-hidden="true" className="mx-2">·</span>
          <span>{dossier.unique_ayahs_count.toLocaleString('tr-TR')} ayet</span>
          {dossier.stage_label && (
            <>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{dossier.stage_label}</span>
            </>
          )}
        </div>
      </div>

      {/* Monograph Title Block */}
      <header className="py-10 border-b border-stone-200 dark:border-stone-800">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
              {dossier.root_latin} · Mühürlü Kök Dosyası
            </p>
            <h1 className="mt-2 max-w-3xl font-serif text-3xl font-semibold tracking-tight text-stone-950 dark:text-stone-50 sm:text-4xl">
              {dossier.concept_name}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {onAskAboutRoot && (
                <button
                  type="button"
                  onClick={() =>
                    onAskAboutRoot({
                      slug: dossier.slug,
                      root: dossier.root,
                      concept_name: dossier.concept_name,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3.5 py-2 text-xs font-semibold text-stone-800 dark:text-stone-200 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Bu Kök Hakkında Soru Sor
                </button>
              )}
              {onOpenInMap && (
                <button
                  type="button"
                  onClick={() => onOpenInMap(dossier.slug)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3 py-2 text-xs font-medium text-stone-700 dark:text-stone-300 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  Kavram Haritası
                </button>
              )}
              {onCompareRoot && (
                <button
                  type="button"
                  onClick={() => {
                    const primaryOpp = dossier.resolved_opposites.find((o) => o.slug)?.slug ?? undefined;
                    onCompareRoot(dossier.slug, primaryOpp);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3 py-2 text-xs font-medium text-stone-700 dark:text-stone-300 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
                >
                  <ArrowLeftRight className="h-3.5 w-3.5" />
                  Karşılaştır
                </button>
              )}
              {onToggleFavorite && (
                <button
                  type="button"
                  aria-pressed={isFavorite}
                  onClick={() =>
                    onToggleFavorite({
                      slug: dossier.slug,
                      root: dossier.root,
                      root_latin: dossier.root_latin,
                      concept_name: dossier.concept_name,
                      physical_core: dossier.physical_core,
                      unified_core_mechanism: dossier.unified_core_mechanism,
                      opposite_roots: dossier.opposite_roots,
                      total_occurrences: dossier.total_occurrences,
                      unique_ayahs_count: dossier.unique_ayahs_count,
                    })
                  }
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                    isFavorite
                      ? 'border-[#854D0E] dark:border-[#F59E0B] bg-[#854D0E]/10 dark:bg-[#F59E0B]/15 text-[#854D0E] dark:text-[#F59E0B]'
                      : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] text-stone-700 dark:text-stone-300 hover:border-stone-500 dark:hover:border-stone-400'
                  }`}
                >
                  <Bookmark className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
                  {isFavorite ? 'Kart Destemde' : 'Kartlara Ekle'}
                </button>
              )}
            </div>
          </div>
          <div
            dir="rtl"
            lang="ar"
            className="font-arabic text-5xl font-bold leading-none text-stone-950 dark:text-stone-50 sm:text-6xl shrink-0"
          >
            {dossier.root}
          </div>
        </div>
      </header>

      {/* Two-Column Asymmetric Archival Canvas (70% Main / 30% Margin Rail) */}
      <div className="grid grid-cols-1 gap-12 py-10 lg:grid-cols-12">
        {/* Main Editorial Column */}
        <div className="lg:col-span-8 space-y-12">
          {/* 01. Tek Çekirdek & Fiziksel Kök */}
          <section aria-labelledby="core-mechanism-heading">
            <h2
              id="core-mechanism-heading"
              className="font-serif text-2xl font-semibold text-stone-950 dark:text-stone-50"
            >
              01. <TermHint termKey="cekirdek" label="Tek Çekirdek Mekanizması" /> ve Fiziksel Kök
            </h2>
            <p className="mt-4 max-w-prose text-base leading-[1.78] text-stone-800 dark:text-stone-200">
              <FormattedText text={dossier.unified_core_mechanism} />
            </p>

            {dossier.physical_core && (
              <div className="mt-6 border-t border-stone-200 dark:border-stone-800 pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Fiziksel Kök Arkeolojisi
                </h3>
                <p className="mt-2 max-w-prose text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  <FormattedText text={dossier.physical_core} />
                </p>
              </div>
            )}
          </section>

          {/* 02. Sözlükler Hakem Masası */}
          {dictEntries.length > 0 && (
            <section
              aria-labelledby="dictionary-heading"
              className="border-t border-stone-200 dark:border-stone-800 pt-10"
            >
              <h2 id="dictionary-heading" className="font-serif text-2xl font-semibold text-stone-950 dark:text-stone-50">
                02. <TermHint termKey="hakem" label="Sözlükler Hakem Masası" />
              </h2>
              <dl className="mt-6 divide-y divide-stone-200/80 dark:divide-stone-800/80 border-t border-b border-stone-200/80 dark:border-stone-800/80">
                {dictEntries.map(([key, value]) => (
                  <div key={key} className="py-4">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      {DICTIONARY_LABELS[key] ?? key.replace(/_/g, ' ')}
                    </dt>
                    <dd
                      className={`mt-1.5 max-w-prose text-sm leading-relaxed ${
                        key === 'arbitration_decision'
                          ? 'font-medium text-stone-950 dark:text-stone-50'
                          : 'text-stone-700 dark:text-stone-300'
                      }`}
                    >
                      <FormattedText text={value ?? ''} />
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* 03. Karşılaştırmalı Sami Dilleri */}
          {semiticEntries.length > 0 && (
            <section
              aria-labelledby="semitic-heading"
              className="border-t border-stone-200 dark:border-stone-800 pt-10"
            >
              <h2 id="semitic-heading" className="font-serif text-2xl font-semibold text-stone-950 dark:text-stone-50">
                03. Karşılaştırmalı Sami Dilleri (Eşkökenliler)
              </h2>
              <dl className="mt-5 space-y-4">
                {semiticEntries.map(([langKey, detail]) => (
                  <div key={langKey} className="border-b border-stone-200/70 dark:border-stone-800/75 pb-4 last:border-b-0">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      {SEMITIC_LABELS[langKey] ?? langKey.replace(/_/g, ' ')}
                    </dt>
                    <dd className="mt-1.5 max-w-prose text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                      <FormattedText text={detail} />
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* 04. Çift Yönlü Mesânî Zıttı & Ters-Anlam Testi */}
          {(dossier.mesani_opposite.reverse_stress_test ||
            (dossier.mesani_opposite.key_ayahs && dossier.mesani_opposite.key_ayahs.length > 0)) && (
            <section
              aria-labelledby="mesani-heading"
              className="border-t border-stone-200 dark:border-stone-800 pt-10"
            >
              <h2 id="mesani-heading" className="font-serif text-2xl font-semibold text-stone-950 dark:text-stone-50">
                04. <TermHint termKey="mesani" label="Çift Yönlü Mesânî" /> Kilidi ve Ters-Anlam Sınaması
              </h2>
              {dossier.mesani_opposite.reverse_stress_test && (
                <p className="mt-4 max-w-prose text-sm leading-[1.75] text-stone-700 dark:text-stone-300">
                  <FormattedText text={dossier.mesani_opposite.reverse_stress_test} />
                </p>
              )}
              {((dossier.mesani_opposite.key_ayah_meals && dossier.mesani_opposite.key_ayah_meals.length > 0) ||
                (dossier.mesani_opposite.key_ayahs && dossier.mesani_opposite.key_ayahs.length > 0)) && (
                <div className="mt-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    Mesânî Anahtar Ayetleri (Türkçe Meal)
                  </h3>
                  {dossier.mesani_opposite.key_ayah_meals && dossier.mesani_opposite.key_ayah_meals.length > 0 ? (
                    <ul className="mt-2.5 space-y-3 text-sm text-stone-700 dark:text-stone-300">
                      {dossier.mesani_opposite.key_ayah_meals.map((item) => (
                        <li
                          key={item.ref}
                          className="rounded-md border border-stone-200/80 dark:border-stone-800/80 bg-[#F9F7F2]/70 dark:bg-[#181613]/70 p-3 leading-relaxed"
                        >
                          <div className="flex items-center gap-2 text-xs">
                            {onOpenAyahWorkbench ? (
                              <button
                                type="button"
                                onClick={() => onOpenAyahWorkbench(item.ref)}
                                className="inline-flex items-center gap-1 font-mono font-semibold text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline tabular-nums"
                                title="Bu ayeti Kelime-Kelime Ayet Masasında aç"
                              >
                                <BookOpen className="h-3 w-3" />
                                {item.ref} · {item.surah_name}
                              </button>
                            ) : (
                              <span className="font-mono font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                                {item.ref} · {item.surah_name}
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                            {item.meal_turkish}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="mt-2.5 space-y-2 text-sm text-stone-700 dark:text-stone-300">
                      {dossier.mesani_opposite.key_ayahs?.map((ayah, idx) => (
                        <li key={idx} className="leading-relaxed">
                          <FormattedText text={ayah} />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </section>
          )}

          {/* 05. Aynı Ayet İçi Furûk */}
          {(dossier.same_ayah_furuk.mechanical_difference ||
            (dossier.same_ayah_furuk.term_comparisons &&
              Object.keys(dossier.same_ayah_furuk.term_comparisons).length > 0)) && (
            <section
              aria-labelledby="furuk-heading"
              className="border-t border-stone-200 dark:border-stone-800 pt-10"
            >
              <h2 id="furuk-heading" className="font-serif text-2xl font-semibold text-stone-950 dark:text-stone-50">
                05. <TermHint termKey="furuk" label="Aynı Ayet İçi Furûk" /> (Eşanlamlılık Yasağı)
              </h2>
              {dossier.same_ayah_furuk.mechanical_difference && (
                <p className="mt-4 max-w-prose text-sm leading-[1.75] text-stone-700 dark:text-stone-300">
                  <FormattedText text={dossier.same_ayah_furuk.mechanical_difference} />
                </p>
              )}
              {dossier.same_ayah_furuk.term_comparisons &&
                Object.keys(dossier.same_ayah_furuk.term_comparisons).length > 0 && (
                  <dl className="mt-5 divide-y divide-stone-200/80 dark:divide-stone-800/80 border-t border-stone-200/80 dark:border-stone-800/80">
                    {Object.entries(dossier.same_ayah_furuk.term_comparisons).map(([term, diff]) => (
                      <div key={term} className="py-3 sm:grid sm:grid-cols-12 sm:gap-4">
                        <dt className="font-serif text-sm font-semibold text-stone-900 dark:text-stone-100 sm:col-span-3">
                          {term}
                        </dt>
                        <dd className="mt-1 text-sm text-stone-700 dark:text-stone-300 sm:col-span-9 sm:mt-0">
                          {diff}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
            </section>
          )}

          {/* 06. Bab ve Harf-i Cer Kuralları */}
          {dossier.grammar_rules.length > 0 && (
            <section
              aria-labelledby="grammar-heading"
              className="border-t border-stone-200 dark:border-stone-800 pt-10"
            >
              <h2 id="grammar-heading" className="font-serif text-2xl font-semibold text-stone-950 dark:text-stone-50">
                06. <TermHint termKey="bab" label="Bab" />, <TermHint termKey="harficer" label="Harf-i Cer" /> ve Dal Kuralları
              </h2>
              <div className="mt-4 space-y-4">
                {dossier.grammar_rules.map((rule, idx) => (
                  <div key={idx}>
                    {dossier.grammar_rules.length > 1 && (
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        {rule.label}
                      </h3>
                    )}
                    <p className="mt-1 max-w-prose text-sm leading-[1.75] text-stone-700 dark:text-stone-300">
                      <FormattedText text={rule.detail} />
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Margin Accession Rail (30%) */}
        <aside className="lg:col-span-4 space-y-10 lg:border-l lg:border-stone-200 dark:lg:border-stone-800 lg:pl-8">
          {/* Mesânî Opposites Navigation */}
          <section aria-labelledby="rail-opposites">
            <h2
              id="rail-opposites"
              className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400"
            >
              Bağlı Mesânî Zıtları
            </h2>
            {dossier.resolved_opposites.length === 0 ? (
              <p className="mt-3 text-sm text-stone-500 dark:text-stone-400">Doğrudan zıt kök kaydı bulunmuyor.</p>
            ) : (
              <ul className="mt-3 divide-y divide-stone-200/80 dark:divide-stone-800/80 border-t border-b border-stone-200/80 dark:border-stone-800/80">
                {dossier.resolved_opposites.slice(0, 10).map((opp, idx) => (
                  <li key={`${opp.rootArabic}-${idx}`} className="py-3">
                    {opp.slug ? (
                      <button
                        type="button"
                        onClick={() => onSelectRoot(opp.slug!)}
                        className="group flex w-full items-start justify-between gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                      >
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2">
                            <span
                              dir="rtl"
                              lang="ar"
                              className="font-arabic text-xl font-bold text-stone-950 dark:text-stone-50 group-hover:text-[#1E3A8A] dark:group-hover:text-[#7AA2F7]"
                            >
                              {opp.rootArabic}
                            </span>
                            <span className="text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7] truncate">
                              {opp.conceptName?.split('(')[0].trim()}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-stone-500 dark:text-stone-400 line-clamp-2">
                            <FormattedText text={opp.raw} />
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-stone-400 dark:text-stone-500 group-hover:text-[#1E3A8A] dark:group-hover:text-[#7AA2F7]" />
                      </button>
                    ) : (
                      <div>
                        <span dir="rtl" lang="ar" className="font-arabic text-lg font-bold text-stone-800 dark:text-stone-200">
                          {opp.rootArabic}
                        </span>
                        <p className="mt-1 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                          <FormattedText text={opp.raw} />
                        </p>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Anchor Ayahs */}
          {dossier.anchor_ayahs.length > 0 && (
            <section aria-labelledby="rail-anchors">
              <h2
                id="rail-anchors"
                className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400"
              >
                <TermHint termKey="cipa" label="Fiziksel Çıpa Ayetler" />
              </h2>
              {dossier.anchor_ayah_meals && dossier.anchor_ayah_meals.length > 0 ? (
                <ul className="mt-3 space-y-3">
                  {dossier.anchor_ayah_meals.map((item) => (
                    <li
                      key={item.ref}
                      className="border-b border-stone-200/70 dark:border-stone-800/75 pb-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300 last:border-b-0"
                    >
                      {onOpenAyahWorkbench ? (
                        <button
                          type="button"
                          onClick={() => onOpenAyahWorkbench(item.ref)}
                          className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline tabular-nums"
                          title="Bu ayeti Kelime-Kelime Ayet Masasında aç"
                        >
                          <BookOpen className="h-3 w-3" />
                          {item.ref} · {item.surah_name}
                        </button>
                      ) : (
                        <span className="font-mono text-xs font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                          {item.ref} · {item.surah_name}
                        </span>
                      )}
                      <p className="mt-1 text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                        {item.meal_turkish}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="mt-3 space-y-3">
                  {dossier.anchor_ayahs.map((anchor, idx) => (
                    <li
                      key={idx}
                      className="border-b border-stone-200/70 dark:border-stone-800/75 pb-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300 last:border-b-0"
                    >
                      <FormattedText text={anchor} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {/* Derivatives */}
          {dossier.derivatives_list.length > 0 && (
            <section aria-labelledby="rail-derivatives">
              <h2
                id="rail-derivatives"
                className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400"
              >
                Türevler ve Kalıplar ({dossier.derivatives_list.length})
              </h2>
              <dl className="mt-3 divide-y divide-stone-200/80 dark:divide-stone-800/80 border-t border-stone-200/80 dark:border-stone-800/80">
                {dossier.derivatives_list.map((d, idx) => (
                  <div key={idx} className="py-3">
                    <dt className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                      <FormattedText text={d.form} />
                    </dt>
                    {d.meaning && (
                      <dd className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                        <FormattedText text={d.meaning} />
                      </dd>
                    )}
                  </div>
                ))}
              </dl>
            </section>
          )}
        </aside>
      </div>

      {/* 07. Full Ayah Occurrences Corpus Table */}
      <section
        aria-labelledby="occurrences-heading"
        className="border-t border-stone-300 dark:border-stone-700 pt-10"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="occurrences-heading" className="font-serif text-2xl font-semibold text-stone-950 dark:text-stone-50">
              07. Kur&apos;an Ayet Dökümü ve <TermHint termKey="rasm" label="Rasm-ı Osmânî" />
            </h2>
            <p className="mt-1 text-sm text-stone-600 dark:text-stone-400 tabular-nums">
              {dossier.ayah_occurrences_total.toLocaleString('tr-TR')} eşleşen ayet geçişi
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search within root ayahs */}
            <div className="relative">
              <label htmlFor="dossier-ayah-search" className="sr-only">
                Bu kökün ayetleri içinde ara
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400 dark:text-stone-500"
              />
              <input
                id="dossier-ayah-search"
                type="search"
                value={ayahQuery}
                onChange={(e) => setAyahQuery(e.target.value)}
                placeholder="Sure veya ayet ara (örn. 76:3, Bakara)..."
                className="w-64 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] py-2 pl-9 pr-3 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
              />
            </div>

            {/* Working Rasm-ı Osmânî / Harekeli Mushaf Toggle */}
            <div
              role="group"
              aria-label="Arapça yazım biçimi"
              className="inline-flex items-center rounded-md border border-stone-200 dark:border-stone-800 bg-[#F2EFE8] dark:bg-[#24211D] p-1"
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
                Rasm-ı Osmânî İskelet
              </button>
            </div>
          </div>
        </div>

        {/* Occurrences list */}
        <div className="mt-6 divide-y divide-stone-200 dark:divide-stone-800 border-t border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] rounded-lg border">
          {dossier.ayah_occurrences.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-stone-500 dark:text-stone-400">
              Bu süzgece uyan ayet geçişi bulunamadı.
            </div>
          ) : (
            dossier.ayah_occurrences.map((occ, idx) => (
              <div
                key={`${occ.ayah_ref}-${occ.word_position}-${idx}`}
                className="p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div className="flex flex-wrap items-baseline gap-2 text-xs text-stone-500 dark:text-stone-400">
                    {onOpenAyahWorkbench ? (
                      <button
                        type="button"
                        onClick={() => onOpenAyahWorkbench(occ.ayah_ref)}
                        className="inline-flex items-center gap-1 font-mono font-semibold text-stone-900 dark:text-stone-100 hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] tabular-nums"
                        title="Bu ayeti Kelime-Kelime Ayet Masasında aç"
                      >
                        <BookOpen className="h-3 w-3" />
                        {occ.ayah_ref}
                      </button>
                    ) : (
                      <span className="font-mono font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                        {occ.ayah_ref}
                      </span>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-stone-700 dark:text-stone-300">{occ.surah_name}</span>
                    {occ.morphology?.lemma && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{occ.morphology.lemma}</span>
                      </>
                    )}
                    {occ.morphology?.pos && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{occ.morphology.pos}</span>
                      </>
                    )}
                  </div>

                  <div className="flex items-baseline gap-3">
                    <span className="text-xs text-stone-500 dark:text-stone-400">
                      {rasmMode === 'rasm' ? 'Rasm İskeleti:' : 'Hedef Kelime:'}
                    </span>
                    <span
                      dir="rtl"
                      lang="ar"
                      data-testid="target-word-display"
                      className="font-arabic text-2xl font-bold text-[#1E3A8A] dark:text-[#7AA2F7]"
                    >
                      {rasmMode === 'rasm' ? occ.target_word_rasm : occ.target_word_uthmani}
                    </span>
                  </div>
                </div>

                {/* Full Arabic Ayah */}
                <p
                  dir="rtl"
                  lang="ar"
                  className="mt-4 font-arabic text-2xl leading-[2.1] text-stone-950 dark:text-stone-50 text-right"
                >
                  {occ.ayah_text_arabic_full}
                </p>

                {/* Literal grammatical note + Tabula Rasa context */}
                <div className="mt-4 space-y-2 border-t border-stone-100 dark:border-stone-800/70 pt-3.5">
                  <p className="text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                    {occ.ayah_text_turkish_tabula_rasa_full}
                  </p>
                  <p className="text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                    <span className="font-semibold text-stone-700 dark:text-stone-300">İ&apos;rab / Bağlam:</span>{' '}
                    <FormattedText text={occ.target_word_literal_irab} />
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Ayah pagination */}
        {totalAyahPages > 1 && (
          <div className="mt-4 flex items-center justify-between text-xs text-stone-600 dark:text-stone-400">
            <button
              type="button"
              disabled={ayahPage <= 1}
              onClick={() => setAyahPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3.5 py-2 font-medium text-stone-800 dark:text-stone-200 hover:border-stone-400 dark:hover:border-stone-500 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Önceki Ayetler
            </button>
            <span className="font-mono tabular-nums">
              Sayfa {ayahPage} / {totalAyahPages}
            </span>
            <button
              type="button"
              disabled={ayahPage >= totalAyahPages}
              onClick={() => setAyahPage((p) => Math.min(totalAyahPages, p + 1))}
              className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3.5 py-2 font-medium text-stone-800 dark:text-stone-200 hover:border-stone-400 dark:hover:border-stone-500 disabled:cursor-not-allowed disabled:opacity-45"
            >
              Sonraki Ayetler
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </section>
    </article>
  );
};
