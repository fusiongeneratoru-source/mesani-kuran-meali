import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import {
  ProperNameInfo,
  segmentTextWithProperNames,
} from '../lib/properNamesDictionary';

interface ProperNameTextProps {
  text: string;
  className?: string;
}

interface PopoverCoords {
  top: number;
  left: number;
  width: number;
  placement: 'bottom' | 'top';
}

const POPOVER_MAX_WIDTH = 368;
const VIEWPORT_MARGIN = 16;

interface ProperNameInlineButtonProps {
  surface: string;
  info: ProperNameInfo;
}

const ProperNameInlineButton: React.FC<ProperNameInlineButtonProps> = ({
  surface,
  info,
}) => {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<PopoverCoords | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);

  const computeCoords = () => {
    const btn = triggerRef.current;
    if (!btn || typeof window === 'undefined') return;
    const rect = btn.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = Math.min(POPOVER_MAX_WIDTH, vw - VIEWPORT_MARGIN * 2);

    // Center horizontally over the clicked word, clamped cleanly to viewport edges
    const idealLeft = rect.left + rect.width / 2 - width / 2;
    const left = Math.max(
      VIEWPORT_MARGIN,
      Math.min(idealLeft, vw - width - VIEWPORT_MARGIN)
    );

    const estimatedHeight = 290;
    const spaceBelow = vh - rect.bottom - VIEWPORT_MARGIN;
    const spaceAbove = rect.top - VIEWPORT_MARGIN;
    const placement: 'bottom' | 'top' =
      spaceBelow >= estimatedHeight || spaceBelow >= spaceAbove ? 'bottom' : 'top';

    const top =
      placement === 'bottom'
        ? Math.min(rect.bottom + 8, vh - VIEWPORT_MARGIN - 120)
        : Math.max(VIEWPORT_MARGIN, rect.top - 8);

    setCoords({ top, left, width, placement });
  };

  useLayoutEffect(() => {
    if (!open) return;
    computeCoords();
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        popoverRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const handleReposition = () => {
      computeCoords();
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);

    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-label={`${info.turkish} ${info.category === 'ifade' ? 'ifadesi' : 'özel adı'} hakkında bilgi göster`}
        title={`${info.turkish} — köken ve anlam bilgisi için tıklayın`}
        className="inline p-0 m-0 font-inherit text-inherit align-baseline border-b border-dotted border-[#854D0E]/55 dark:border-[#E5A95C]/55 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7]"
      >
        {surface}
      </button>

      {open &&
        coords &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={popoverRef}
            role="dialog"
            aria-label={`${info.turkish} ${info.category === 'ifade' ? 'ifadesi' : 'özel adı'} açıklaması`}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'fixed',
              left: `${coords.left}px`,
              width: `${coords.width}px`,
              ...(coords.placement === 'bottom'
                ? { top: `${coords.top}px` }
                : { top: `${coords.top}px`, transform: 'translateY(-100%)' }),
            }}
            className="z-[90] max-h-[75vh] overflow-y-auto rounded-lg border border-stone-200 dark:border-stone-700 bg-[#FFFDF9] dark:bg-[#1C1A17] p-4 text-left font-sans shadow-xl ring-1 ring-stone-900/5 dark:ring-white/10"
          >
            <div className="flex items-start justify-between gap-3 border-b border-stone-200/80 dark:border-stone-800 pb-2.5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-serif text-base font-semibold text-stone-950 dark:text-stone-50">
                    {info.turkish}
                  </span>
                  <span
                    dir="rtl"
                    className="font-arabic text-base text-[#854D0E] dark:text-[#E5A95C]"
                  >
                    {info.arabic}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] font-medium text-stone-500 dark:text-stone-400">
                  {info.category_label} · Kur’an’da {info.occurrences} kez geçer
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen(false);
                }}
                aria-label="Açıklamayı kapat"
                className="shrink-0 rounded p-1 text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-700 dark:hover:text-stone-200 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#854D0E] dark:text-[#E5A95C]">
                  Kökeni ve Anlamı
                </p>
                <p className="mt-0.5">{info.origin_meaning}</p>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                  Kur’an’daki Yeri
                </p>
                <p className="mt-0.5">{info.quran_role}</p>
              </div>

              <div className="border-t border-stone-100 dark:border-stone-800 pt-2">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                  Çeviri İlkesi
                </p>
                <p className="mt-0.5 text-[11.5px] text-stone-600 dark:text-stone-400">
                  {info.translation_principle}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

/**
 * Renders Turkish translation prose verbatim (zero parentheses injected),
 * turning every Qur'anic proper name into a subtle clickable button
 * that reveals its origin, meaning, Qur'anic context, and translation principle.
 */
export const ProperNameText: React.FC<ProperNameTextProps> = ({ text, className }) => {
  const segments = useMemo(() => segmentTextWithProperNames(text), [text]);

  if (!text) return null;

  return (
    <span className={className}>
      {segments.map((seg, idx) =>
        seg.info ? (
          <ProperNameInlineButton
            key={`${seg.info.id}-${idx}`}
            surface={seg.text}
            info={seg.info}
          />
        ) : (
          <React.Fragment key={idx}>{seg.text}</React.Fragment>
        )
      )}
    </span>
  );
};

interface ProperNameInfoPanelProps {
  names: ProperNameInfo[];
  heading?: string;
}

/**
 * Calm editorial card list displaying origin, meaning, Qur'anic role, and translation
 * principle for all proper names appearing in a given ayah (used in Kur'an Açıklaması).
 */
export const ProperNameInfoPanel: React.FC<ProperNameInfoPanelProps> = ({
  names,
  heading = 'Ayette Geçen Özel İsimler',
}) => {
  if (!names || names.length === 0) return null;

  return (
    <div className="mt-4 rounded-lg border border-stone-200/90 dark:border-stone-800 bg-[#FAF7F0] dark:bg-[#191714] p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200/80 dark:border-stone-800 pb-2.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#854D0E] dark:text-[#E5A95C]">
          {heading}
        </p>
        <span className="text-[11px] text-stone-500 dark:text-stone-400">
          Çeviride parantez açılmadan kendi adıyla korunur
        </span>
      </div>

      <div
        className={`mt-3 grid gap-3 ${
          names.length > 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {names.map((info) => (
          <div
            key={info.id}
            className="rounded-md border border-stone-200/75 dark:border-stone-800/90 bg-white/80 dark:bg-[#1C1A17] p-3.5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-base font-semibold text-stone-950 dark:text-stone-50">
                  {info.turkish}
                </span>
                <span
                  dir="rtl"
                  className="font-arabic text-base text-[#854D0E] dark:text-[#E5A95C]"
                >
                  {info.arabic}
                </span>
              </div>
              <span className="text-[11px] text-stone-500 dark:text-stone-400">
                {info.category_label} · {info.occurrences} kez
              </span>
            </div>

            <div className="mt-2 space-y-1.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
              <p>
                <span className="font-semibold text-stone-900 dark:text-stone-100">
                  Kökeni ve anlamı:{' '}
                </span>
                {info.origin_meaning}
              </p>
              <p>
                <span className="font-semibold text-stone-900 dark:text-stone-100">
                  Kur’an’daki yeri:{' '}
                </span>
                {info.quran_role}
              </p>
              <p className="text-[11.5px] text-stone-500 dark:text-stone-400">
                {info.translation_principle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
