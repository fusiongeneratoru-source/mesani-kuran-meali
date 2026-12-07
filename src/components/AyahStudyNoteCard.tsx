import React, { useState } from 'react';
import { BookOpenText, ChevronDown, ChevronUp } from 'lucide-react';
import type { AyahStudyNote } from '../lib/ayahStudyNotes';

interface AyahStudyNoteCardProps {
  note: AyahStudyNote;
}

export const AyahStudyNoteCard: React.FC<AyahStudyNoteCardProps> = ({ note }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside
      aria-label={note.title}
      data-testid={`meal-study-note-${note.ref}`}
      className="mt-4 rounded-lg border border-[#854D0E]/25 dark:border-[#F59E0B]/30 bg-[#F9F7F2] dark:bg-[#181613] overflow-hidden"
    >
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        data-testid={`meal-study-note-toggle-${note.ref}`}
        className="w-full flex items-start justify-between gap-3 px-4 py-3 text-left hover:bg-[#F2EFE8]/70 dark:hover:bg-[#24211D]/70 transition-colors"
      >
        <div className="flex items-start gap-2.5 min-w-0">
          <BookOpenText
            aria-hidden="true"
            className="h-4 w-4 mt-0.5 shrink-0 text-[#854D0E] dark:text-[#F59E0B]"
          />
          <div className="min-w-0 space-y-0.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#854D0E] dark:text-[#F59E0B]">
                {note.badge}
              </span>
              <span className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                {note.title}
              </span>
            </div>
            {!expanded && (
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                {note.teaser}
              </p>
            )}
          </div>
        </div>
        <span className="inline-flex items-center gap-1 shrink-0 pt-0.5 text-xs font-medium text-[#854D0E] dark:text-[#F59E0B]">
          <span>{expanded ? 'Gizle' : 'Notu Oku'}</span>
          {expanded ? (
            <ChevronUp aria-hidden="true" className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown aria-hidden="true" className="h-3.5 w-3.5" />
          )}
        </span>
      </button>

      {expanded && (
        <div
          data-testid={`meal-study-note-body-${note.ref}`}
          className="border-t border-stone-200/80 dark:border-stone-800 px-4 py-3.5 space-y-3.5"
        >
          {note.sections.map((section) => (
            <div key={section.id} className="space-y-1">
              <h4 className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                {section.heading}
              </h4>
              <p className="text-xs sm:text-[13px] leading-relaxed text-stone-700 dark:text-stone-300">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
};
