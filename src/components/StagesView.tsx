import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import type { StageInfo } from '../types/corpus';

interface StagesViewProps {
  stages: StageInfo[];
  loading: boolean;
  onSelectRoot: (slug: string) => void;
}

export const StagesView: React.FC<StagesViewProps> = ({ stages, loading, onSelectRoot }) => {
  const [expandedId, setExpandedId] = useState<string | null>(
    stages.length > 0 ? stages[stages.length - 1].id : null
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="pb-8 border-b border-stone-200 dark:border-stone-800">
        <p className="text-xs font-medium tracking-widest uppercase text-stone-500 dark:text-stone-400">
          Faz 1 Mühürleme Kronolojisi
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-stone-950 dark:text-stone-50 sm:text-4xl">
          Etap İndeksleri ve Kapsam İlerlemesi
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          Etap 2.5&apos;ten Etap 3Q&apos;ya kadar her pakette mühürlenen köklerin frekans, sure kilidi
          ve kapsam dökümü. Herhangi bir etabı açarak içindeki köklere doğrudan ulaşabilirsiniz.
        </p>
      </header>

      {loading && stages.length === 0 ? (
        <div className="mt-8 space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-20 rounded-lg bg-stone-200/50 dark:bg-stone-800/60" />
          ))}
        </div>
      ) : (
        <div className="mt-8 divide-y divide-stone-200 dark:divide-stone-800 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17]">
          {[...stages].reverse().map((stage) => {
            const isOpen = expandedId === stage.id;
            return (
              <section key={stage.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedId(isOpen ? null : stage.id)}
                  className="flex w-full items-start justify-between gap-6 px-6 py-5 text-left transition-colors hover:bg-[#F9F7F2] dark:hover:bg-[#24211D] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1E3A8A]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h2 className="font-serif text-lg font-semibold text-stone-950 dark:text-stone-50">
                        {stage.label}
                      </h2>
                      <span className="font-mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                        {stage.locked_count}/{stage.target_count} kök mühürlü
                        {stage.coverage_pct !== null
                          ? ` · %${stage.coverage_pct.toFixed(2).replace('.', ',')} kapsam`
                          : ''}
                        {stage.total_tokens_in_package > 0
                          ? ` · ${stage.total_tokens_in_package.toLocaleString('tr-TR')} geçiş`
                          : ''}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400 line-clamp-2">
                      {stage.package_title}
                    </p>
                  </div>

                  <span className="mt-1 shrink-0 text-stone-400 dark:text-stone-500">
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5" />
                    ) : (
                      <ChevronDown className="h-5 w-5" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-stone-200/80 dark:border-stone-800/80 bg-[#F9F7F2]/50 dark:bg-[#181613]/65 px-6 py-5">
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-stone-200 dark:border-stone-800 text-xs font-medium text-stone-500 dark:text-stone-400">
                            <th className="py-2 pr-3 w-12">#</th>
                            <th className="py-2 px-3 w-28">Kök</th>
                            <th className="py-2 px-3">Kavram ve Gerekçe</th>
                            <th className="py-2 px-3 w-28 text-right">Geçiş / Ayet</th>
                            <th className="py-2 pl-3 w-24 text-right">Dosya</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-200/70 dark:divide-stone-800/75">
                          {stage.roots.map((r, idx) => (
                            <tr key={`${stage.id}-${r.root_arabic}-${idx}`}>
                              <td className="py-3 pr-3 align-top font-mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                                {r.stage_rank}
                              </td>
                              <td className="py-3 px-3 align-top">
                                <div dir="rtl" lang="ar" className="font-arabic text-xl font-bold text-stone-950 dark:text-stone-50">
                                  {r.root_arabic}
                                </div>
                                <div className="font-mono text-xs text-stone-500 dark:text-stone-400">{r.root_latin}</div>
                              </td>
                              <td className="py-3 px-3 align-top">
                                <div className="font-medium text-stone-900 dark:text-stone-100">{r.concept_label}</div>
                                {r.rationale && (
                                  <p className="mt-0.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                                    {r.rationale}
                                  </p>
                                )}
                              </td>
                              <td className="py-3 px-3 align-top text-right font-mono text-xs text-stone-600 dark:text-stone-400 tabular-nums whitespace-nowrap">
                                {r.frequency} / {r.unique_ayahs}
                              </td>
                              <td className="py-3 pl-3 align-top text-right">
                                {r.slug ? (
                                  <button
                                    type="button"
                                    onClick={() => onSelectRoot(r.slug!)}
                                    className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline whitespace-nowrap"
                                  >
                                    Aç
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                  </button>
                                ) : (
                                  <span className="text-xs text-stone-400 dark:text-stone-500">Özet</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
