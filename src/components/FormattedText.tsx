import React from 'react';
import { parseInlineTokens } from '../lib/corpusParser';

interface FormattedTextProps {
  text: string;
  className?: string;
}

/**
 * Renders philological corpus prose cleanly: converts embedded markdown emphasis
 * and backticks into semantic typography, and sets Arabic script runs in Amiri
 * so no raw `**` / `` ` `` or missing monospace Arabic glyphs appear.
 */
export const FormattedText: React.FC<FormattedTextProps> = ({ text, className }) => {
  const tokens = parseInlineTokens(text);

  return (
    <span className={className}>
      {tokens.map((tok, i) => {
        if (tok.type === 'bold') {
          return (
            <strong key={i} className="font-semibold text-stone-950 dark:text-stone-50">
              {tok.value}
            </strong>
          );
        }
        if (tok.type === 'arabic') {
          return (
            <span
              key={i}
              dir="rtl"
              lang="ar"
              className="font-arabic text-[1.16em] leading-none text-stone-950 dark:text-stone-50"
            >
              {tok.value}
            </span>
          );
        }
        if (tok.type === 'code') {
          return (
            <span key={i} className="font-mono text-[0.9em] text-stone-700 dark:text-stone-300 tabular-nums">
              {tok.value}
            </span>
          );
        }
        return <React.Fragment key={i}>{tok.value}</React.Fragment>;
      })}
    </span>
  );
};
