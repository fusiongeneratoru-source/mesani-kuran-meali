import React, { createContext, useContext } from 'react';
import { parseInlineTokens, SURAH_NAMES } from '../lib/corpusParser';
import { splitTextWithAyahRefs } from '../lib/ayahRefParser';

export type JumpToAyahHandler = (surah: number, ayah: number) => void;

/**
 * Provides a default handler so any `surah:ayah` reference inside FormattedText
 * across the app is clickable even when a parent view doesn't pass a custom origin wrapper.
 */
export const AyahJumpContext = createContext<JumpToAyahHandler | null>(null);

interface FormattedTextProps {
  text: string;
  className?: string;
  onJumpToAyah?: JumpToAyahHandler;
  disableAyahLinks?: boolean;
}

/**
 * Renders philological corpus prose cleanly: converts embedded markdown emphasis
 * and backticks into semantic typography, isolates Arabic script runs in Amiri,
 * and turns validated Quranic `surah:ayah` references into clickable jump buttons.
 */
export const FormattedText: React.FC<FormattedTextProps> = ({
  text,
  className,
  onJumpToAyah,
  disableAyahLinks = false,
}) => {
  const contextJump = useContext(AyahJumpContext);
  const jumpHandler = disableAyahLinks ? null : (onJumpToAyah ?? contextJump);
  const tokens = parseInlineTokens(text);

  const renderLinkifiedText = (value: string, keyPrefix: string) => {
    if (!jumpHandler) return value;
    const segments = splitTextWithAyahRefs(value);
    if (segments.length === 1 && segments[0].type === 'text') {
      return value;
    }

    return segments.map((seg, idx) => {
      if (seg.type === 'text') {
        return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{seg.value}</React.Fragment>;
      }
      const surahName = SURAH_NAMES[seg.surah];
      const label = surahName
        ? `${seg.surah}. ${surahName} ${seg.value} ayetine git`
        : `${seg.value} ayetine git`;

      return (
        <button
          key={`${keyPrefix}-r-${idx}`}
          type="button"
          dir="ltr"
          data-ayah-ref={`${seg.surah}:${seg.ayah}`}
          aria-label={label}
          title={label}
          onClick={(e) => {
            e.stopPropagation();
            jumpHandler(seg.surah, seg.ayah);
          }}
          className="inline [unicode-bidi:isolate] rounded px-0.5 -mx-0.5 font-mono text-[0.92em] font-semibold tabular-nums text-[#1E3A8A] dark:text-[#7AA2F7] underline decoration-[#1E3A8A]/45 dark:decoration-[#7AA2F7]/45 underline-offset-2 hover:bg-[#1E3A8A]/10 dark:hover:bg-[#7AA2F7]/15 hover:text-[#172E6E] dark:hover:text-[#A5C0FF] hover:decoration-current transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#7AA2F7]"
        >
          {seg.value}
        </button>
      );
    });
  };

  return (
    <span className={className}>
      {tokens.map((tok, i) => {
        if (tok.type === 'bold') {
          return (
            <strong key={i} className="font-semibold text-stone-950 dark:text-stone-50">
              {renderLinkifiedText(tok.value, `b-${i}`)}
            </strong>
          );
        }
        if (tok.type === 'arabic') {
          const isHyphenatedRoot = tok.value.includes('-') && !tok.value.includes(' ');
          return (
            <span
              key={i}
              dir="rtl"
              lang="ar"
              className={`inline [unicode-bidi:isolate] font-arabic text-[1.16em] leading-none text-stone-950 dark:text-stone-50${
                isHyphenatedRoot ? ' whitespace-nowrap' : ''
              }`}
            >
              {tok.value}
            </span>
          );
        }
        if (tok.type === 'code') {
          return (
            <span key={i} className="font-mono text-[0.9em] text-stone-700 dark:text-stone-300 tabular-nums">
              {renderLinkifiedText(tok.value, `c-${i}`)}
            </span>
          );
        }
        return (
          <React.Fragment key={i}>
            {renderLinkifiedText(tok.value, `x-${i}`)}
          </React.Fragment>
        );
      })}
    </span>
  );
};
