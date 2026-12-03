import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, HelpCircle, X } from 'lucide-react';
import { GLOSSARY_ENTRIES, getGlossaryEntry } from '../lib/studyHelpers';

interface TermHintProps {
  termKey: string;
  label?: string;
}

/**
 * Inline subtle editorial tooltip for technical Tabula Rasa methodology terms.
 * Click or hover to read a 1-2 sentence plain-Turkish explanation without leaving the text.
 */
export const TermHint: React.FC<TermHintProps> = ({ termKey, label }) => {
  const entry = getGlossaryEntry(termKey);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  if (!entry) {
    return <span>{label ?? termKey}</span>;
  }

  return (
    <span ref={wrapperRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`${entry.term} tanımını göster`}
        className="inline-flex items-center gap-1 border-b border-dotted border-stone-400 dark:border-stone-500 text-inherit hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7]"
      >
        <span>{label ?? entry.term}</span>
        <HelpCircle aria-hidden="true" className="h-3 w-3 shrink-0 opacity-60" />
      </button>

      {open && (
        <span
          role="dialog"
          aria-label={entry.term}
          className="absolute left-0 top-full z-40 mt-2 block w-72 sm:w-80 rounded-md border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C1A17] p-3.5 text-left font-sans shadow-lg"
        >
          <span className="flex items-center justify-between gap-2">
            <span className="font-serif text-sm font-semibold text-stone-950 dark:text-stone-50">
              {entry.term}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Açıklamayı kapat"
              className="text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </span>
          <span className="mt-1.5 block text-xs font-normal leading-relaxed text-stone-700 dark:text-stone-300">
            {entry.short}
          </span>
          {entry.example && (
            <span className="mt-2 block border-t border-stone-100 dark:border-stone-800 pt-2 text-[11px] font-normal leading-relaxed text-stone-500 dark:text-stone-400">
              {entry.example}
            </span>
          )}
        </span>
      )}
    </span>
  );
};

/**
 * Full compact glossary modal trigger so readers can browse all 9 methodology terms at once.
 */
export const GlossaryModalButton: React.FC = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-stone-400 hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7]"
      >
        <BookOpen className="h-3.5 w-3.5" />
        Metodoloji Terimleri Sözlüğü
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/55 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="glossary-modal-title"
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-stone-200 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#1C1A17] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-stone-500 dark:text-stone-400">
                  Hızlı Başvuru
                </p>
                <h2
                  id="glossary-modal-title"
                  className="mt-1 font-serif text-2xl font-semibold text-stone-950 dark:text-stone-50"
                >
                  Tabula Rasa Metodoloji Terimleri
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Sözlüğü kapat"
                className="rounded p-1.5 text-stone-500 dark:text-stone-400 hover:bg-stone-200/70 dark:hover:bg-stone-800 hover:text-stone-950 dark:hover:text-stone-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-4 divide-y divide-stone-200/80 dark:divide-stone-800">
              {GLOSSARY_ENTRIES.map((item) => (
                <div key={item.key} className="py-3.5">
                  <dt className="font-serif text-base font-semibold text-stone-950 dark:text-stone-50">
                    {item.term}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    {item.short}
                  </dd>
                  {item.example && (
                    <dd className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                      {item.example}
                    </dd>
                  )}
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </>
  );
};
