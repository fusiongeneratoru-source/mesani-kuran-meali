import { SURAH_NAMES } from './corpusParser';

export const TOTAL_QURAN_AYAHS = 6236;
export const TOTAL_QURAN_SURAHS = 114;

export const NOTES_STORAGE_KEY = 'tabula_rasa_notes_v1';
export const READING_STORAGE_KEY = 'tabula_rasa_reading_v1';

export interface StudyNote {
  id: string;
  title: string;
  content: string;
  /** Optional ayah ref like "2:255" or surah number string like "2" */
  ayahRef: string | null;
  surah: number | null;
  ayah: number | null;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface LastReadPosition {
  surah: number;
  ayah: number;
  ref: string;
  surahName: string;
  updatedAt: string;
}

export interface ReadingProgressState {
  /** Map of "surah:ayah" -> ISO timestamp when marked read */
  readAyahs: Record<string, string>;
  lastRead: LastReadPosition | null;
}

export interface NotesAndReadingExportPayload {
  format: 'tabula-rasa-study-backup';
  version: 1;
  exportedAt: string;
  notes: StudyNote[];
  readingProgress?: ReadingProgressState;
}

export interface ReadingPieStats {
  readCount: number;
  remainingCount: number;
  totalCount: number;
  readPct: number;
  remainingPct: number;
}

export interface SurahSummaryLike {
  surah: number;
  name: string;
  ayah_count: number;
}

export interface OverallReadingStats extends ReadingPieStats {
  completedSurahs: number;
  inProgressSurahs: number;
  untouchedSurahs: number;
  totalSurahs: number;
}

export interface ParsedAyahRef {
  surah: number;
  ayah: number | null;
  ref: string;
}

export function parseFlexibleAyahRef(input: string | null | undefined): ParsedAyahRef | null {
  if (!input || typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  const ayahMatch = /^(\d{1,3})\s*[:./-]\s*(\d{1,3})$/.exec(trimmed);
  if (ayahMatch) {
    const surah = Number.parseInt(ayahMatch[1], 10);
    const ayah = Number.parseInt(ayahMatch[2], 10);
    if (surah >= 1 && surah <= 114 && ayah >= 1 && ayah <= 286) {
      return { surah, ayah, ref: `${surah}:${ayah}` };
    }
    return null;
  }

  const surahMatch = /^(\d{1,3})$/.exec(trimmed);
  if (surahMatch) {
    const surah = Number.parseInt(surahMatch[1], 10);
    if (surah >= 1 && surah <= 114) {
      return { surah, ayah: null, ref: String(surah) };
    }
  }
  return null;
}

export function normalizeTags(raw: string | string[]): string[] {
  const parts = Array.isArray(raw) ? raw : raw.split(/[,;]+/);
  const seen = new Set<string>();
  const result: string[] = [];
  for (const part of parts) {
    const clean = part.trim().replace(/^#+/, '').slice(0, 32);
    if (!clean) continue;
    const key = clean.toLocaleLowerCase('tr-TR');
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(clean);
    if (result.length >= 8) break;
  }
  return result;
}

export function generateNoteId(): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `note_${Date.now().toString(36)}_${rand}`;
}

export function createStudyNote(input: {
  title: string;
  content: string;
  ayahRef?: string | null;
  tags?: string | string[];
  now?: string;
}): StudyNote {
  const now = input.now ?? new Date().toISOString();
  const parsedRef = parseFlexibleAyahRef(input.ayahRef);
  const title = input.title.trim() || (parsedRef ? `${parsedRef.ref} Notu` : 'Başlıksız Not');
  return {
    id: generateNoteId(),
    title,
    content: input.content.trim(),
    ayahRef: parsedRef ? parsedRef.ref : null,
    surah: parsedRef ? parsedRef.surah : null,
    ayah: parsedRef ? parsedRef.ayah : null,
    tags: normalizeTags(input.tags ?? []),
    createdAt: now,
    updatedAt: now,
  };
}

export function updateStudyNote(
  notes: StudyNote[],
  id: string,
  patch: {
    title: string;
    content: string;
    ayahRef?: string | null;
    tags?: string | string[];
    now?: string;
  }
): StudyNote[] {
  const now = patch.now ?? new Date().toISOString();
  const parsedRef = parseFlexibleAyahRef(patch.ayahRef);
  return notes.map((note) => {
    if (note.id !== id) return note;
    const title = patch.title.trim() || (parsedRef ? `${parsedRef.ref} Notu` : 'Başlıksız Not');
    return {
      ...note,
      title,
      content: patch.content.trim(),
      ayahRef: parsedRef ? parsedRef.ref : null,
      surah: parsedRef ? parsedRef.surah : null,
      ayah: parsedRef ? parsedRef.ayah : null,
      tags: normalizeTags(patch.tags ?? []),
      updatedAt: now,
    };
  });
}

export function deleteStudyNote(notes: StudyNote[], id: string): StudyNote[] {
  return notes.filter((n) => n.id !== id);
}

export function filterStudyNotes(
  notes: StudyNote[],
  options: {
    query?: string;
    scope?: 'all' | 'ayah' | 'general';
    surahFilter?: number | null;
    tagFilter?: string | null;
  }
): StudyNote[] {
  const q = (options.query ?? '').trim().toLocaleLowerCase('tr-TR');
  const scope = options.scope ?? 'all';
  const surahFilter = options.surahFilter ?? null;
  const tagFilter = options.tagFilter ? options.tagFilter.toLocaleLowerCase('tr-TR') : null;

  return notes
    .filter((note) => {
      if (scope === 'ayah' && !note.ayahRef) return false;
      if (scope === 'general' && note.ayahRef) return false;
      if (surahFilter !== null && note.surah !== surahFilter) return false;
      if (
        tagFilter &&
        !note.tags.some((t) => t.toLocaleLowerCase('tr-TR') === tagFilter)
      ) {
        return false;
      }
      if (!q) return true;
      const surahName = note.surah ? (SURAH_NAMES[note.surah] ?? '') : '';
      const haystack = [
        note.title,
        note.content,
        note.ayahRef ?? '',
        surahName,
        ...note.tags,
      ]
        .join(' ')
        .toLocaleLowerCase('tr-TR');
      return haystack.includes(q);
    })
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function sanitizeNote(raw: unknown): StudyNote | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const content = typeof obj.content === 'string' ? obj.content.trim() : '';
  const titleRaw = typeof obj.title === 'string' ? obj.title.trim() : '';
  if (!content && !titleRaw) return null;

  const parsedRef = parseFlexibleAyahRef(
    typeof obj.ayahRef === 'string'
      ? obj.ayahRef
      : typeof obj.ref === 'string'
        ? obj.ref
        : null
  );
  const createdAt =
    typeof obj.createdAt === 'string' && !Number.isNaN(Date.parse(obj.createdAt))
      ? obj.createdAt
      : new Date().toISOString();
  const updatedAt =
    typeof obj.updatedAt === 'string' && !Number.isNaN(Date.parse(obj.updatedAt))
      ? obj.updatedAt
      : createdAt;

  return {
    id:
      typeof obj.id === 'string' && obj.id.trim()
        ? obj.id.trim().slice(0, 80)
        : generateNoteId(),
    title: titleRaw || (parsedRef ? `${parsedRef.ref} Notu` : 'Başlıksız Not'),
    content,
    ayahRef: parsedRef ? parsedRef.ref : null,
    surah: parsedRef ? parsedRef.surah : null,
    ayah: parsedRef ? parsedRef.ayah : null,
    tags: Array.isArray(obj.tags)
      ? normalizeTags(obj.tags.filter((t): t is string => typeof t === 'string'))
      : typeof obj.tags === 'string'
        ? normalizeTags(obj.tags)
        : [],
    createdAt,
    updatedAt,
  };
}

export function sanitizeReadingProgress(raw: unknown): ReadingProgressState {
  if (!raw || typeof raw !== 'object') {
    return { readAyahs: {}, lastRead: null };
  }
  const obj = raw as Record<string, unknown>;
  const readAyahs: Record<string, string> = {};

  if (obj.readAyahs && typeof obj.readAyahs === 'object' && !Array.isArray(obj.readAyahs)) {
    for (const [k, v] of Object.entries(obj.readAyahs as Record<string, unknown>)) {
      const parsed = parseFlexibleAyahRef(k);
      if (parsed && parsed.ayah !== null) {
        readAyahs[parsed.ref] = typeof v === 'string' && v ? v : new Date().toISOString();
      }
    }
  } else if (Array.isArray(obj.readAyahs)) {
    for (const entry of obj.readAyahs) {
      if (typeof entry !== 'string') continue;
      const parsed = parseFlexibleAyahRef(entry);
      if (parsed && parsed.ayah !== null) {
        readAyahs[parsed.ref] = new Date().toISOString();
      }
    }
  }

  let lastRead: LastReadPosition | null = null;
  if (obj.lastRead && typeof obj.lastRead === 'object') {
    const lr = obj.lastRead as Record<string, unknown>;
    const surah = typeof lr.surah === 'number' ? Math.trunc(lr.surah) : NaN;
    const ayah = typeof lr.ayah === 'number' ? Math.trunc(lr.ayah) : NaN;
    if (surah >= 1 && surah <= 114 && ayah >= 1 && ayah <= 286) {
      lastRead = {
        surah,
        ayah,
        ref: `${surah}:${ayah}`,
        surahName:
          typeof lr.surahName === 'string' && lr.surahName.trim()
            ? lr.surahName.trim()
            : SURAH_NAMES[surah] ?? `Sure ${surah}`,
        updatedAt:
          typeof lr.updatedAt === 'string' && lr.updatedAt
            ? lr.updatedAt
            : new Date().toISOString(),
      };
    }
  }

  return { readAyahs, lastRead };
}

export function toggleReadAyahState(
  state: ReadingProgressState,
  surah: number,
  ayah: number,
  surahName?: string,
  now?: string
): ReadingProgressState {
  const ref = `${surah}:${ayah}`;
  const timestamp = now ?? new Date().toISOString();
  const nextRead = { ...state.readAyahs };
  const wasRead = Boolean(nextRead[ref]);

  if (wasRead) {
    delete nextRead[ref];
    return {
      readAyahs: nextRead,
      lastRead: state.lastRead,
    };
  }

  nextRead[ref] = timestamp;
  return {
    readAyahs: nextRead,
    lastRead: {
      surah,
      ayah,
      ref,
      surahName: surahName || SURAH_NAMES[surah] || `Sure ${surah}`,
      updatedAt: timestamp,
    },
  };
}

export function setSurahReadStatus(
  state: ReadingProgressState,
  surah: number,
  ayahCount: number,
  markAsRead: boolean,
  surahName?: string,
  now?: string
): ReadingProgressState {
  const timestamp = now ?? new Date().toISOString();
  const nextRead = { ...state.readAyahs };

  for (let a = 1; a <= ayahCount; a += 1) {
    const ref = `${surah}:${a}`;
    if (markAsRead) {
      nextRead[ref] = nextRead[ref] ?? timestamp;
    } else {
      delete nextRead[ref];
    }
  }

  const nextLastRead = markAsRead
    ? {
        surah,
        ayah: ayahCount,
        ref: `${surah}:${ayahCount}`,
        surahName: surahName || SURAH_NAMES[surah] || `Sure ${surah}`,
        updatedAt: timestamp,
      }
    : state.lastRead;

  return {
    readAyahs: nextRead,
    lastRead: nextLastRead,
  };
}

export function updateLastReadBookmark(
  state: ReadingProgressState,
  surah: number,
  ayah: number,
  surahName?: string,
  now?: string
): ReadingProgressState {
  const timestamp = now ?? new Date().toISOString();
  return {
    ...state,
    lastRead: {
      surah,
      ayah,
      ref: `${surah}:${ayah}`,
      surahName: surahName || SURAH_NAMES[surah] || `Sure ${surah}`,
      updatedAt: timestamp,
    },
  };
}

export function computePieStats(readCount: number, totalCount: number): ReadingPieStats {
  const safeTotal = Math.max(0, Math.trunc(totalCount));
  const safeRead = Math.min(safeTotal, Math.max(0, Math.trunc(readCount)));
  const remainingCount = Math.max(0, safeTotal - safeRead);
  const readPct = safeTotal > 0 ? Math.round((safeRead / safeTotal) * 1000) / 10 : 0;
  const remainingPct = safeTotal > 0 ? Math.round((100 - readPct) * 10) / 10 : 0;
  return {
    readCount: safeRead,
    remainingCount,
    totalCount: safeTotal,
    readPct,
    remainingPct,
  };
}

export function computeSurahReadingStats(
  readAyahs: Record<string, string>,
  surah: number,
  ayahCount: number
): ReadingPieStats {
  let count = 0;
  for (let a = 1; a <= ayahCount; a += 1) {
    if (readAyahs[`${surah}:${a}`]) count += 1;
  }
  return computePieStats(count, ayahCount);
}

export function computeOverallReadingStats(
  readAyahs: Record<string, string>,
  surahs: SurahSummaryLike[]
): OverallReadingStats {
  const totalAyahs =
    surahs.length > 0
      ? surahs.reduce((sum, s) => sum + s.ayah_count, 0)
      : TOTAL_QURAN_AYAHS;
  const totalSurahs = surahs.length > 0 ? surahs.length : TOTAL_QURAN_SURAHS;

  const countsBySurah = new Map<number, number>();
  let totalRead = 0;
  for (const key of Object.keys(readAyahs)) {
    const parsed = parseFlexibleAyahRef(key);
    if (!parsed || parsed.ayah === null) continue;
    totalRead += 1;
    countsBySurah.set(parsed.surah, (countsBySurah.get(parsed.surah) ?? 0) + 1);
  }

  let completedSurahs = 0;
  let inProgressSurahs = 0;
  let untouchedSurahs = 0;

  for (const s of surahs) {
    const readInSurah = Math.min(s.ayah_count, countsBySurah.get(s.surah) ?? 0);
    if (readInSurah >= s.ayah_count && s.ayah_count > 0) {
      completedSurahs += 1;
    } else if (readInSurah > 0) {
      inProgressSurahs += 1;
    } else {
      untouchedSurahs += 1;
    }
  }

  const base = computePieStats(totalRead, totalAyahs);
  return {
    ...base,
    completedSurahs,
    inProgressSurahs,
    untouchedSurahs,
    totalSurahs,
  };
}

export function findNextUnreadPosition(
  readAyahs: Record<string, string>,
  surahs: SurahSummaryLike[],
  fromPosition: { surah: number; ayah: number } | null,
  preserveOrder = false
): { surah: number; ayah: number; ref: string; surahName: string } | null {
  if (surahs.length === 0) return null;
  const ordered = preserveOrder ? [...surahs] : [...surahs].sort((a, b) => a.surah - b.surah);

  const startIndex = fromPosition
    ? Math.max(
        0,
        ordered.findIndex((s) => s.surah === fromPosition.surah)
      )
    : 0;
  const startSurah = fromPosition?.surah ?? ordered[0].surah;
  const startAyah = fromPosition ? fromPosition.ayah + 1 : 1;

  // 1. Search forward from current position to the end of the active order
  for (let i = startIndex; i < ordered.length; i += 1) {
    const s = ordered[i];
    const firstAyah = s.surah === startSurah ? Math.max(1, startAyah) : 1;
    for (let a = firstAyah; a <= s.ayah_count; a += 1) {
      const ref = `${s.surah}:${a}`;
      if (!readAyahs[ref]) {
        return { surah: s.surah, ayah: a, ref, surahName: s.name };
      }
    }
  }

  // 2. Wrap around from the beginning of the active order to find any remaining unread ayah
  for (const s of ordered) {
    for (let a = 1; a <= s.ayah_count; a += 1) {
      const ref = `${s.surah}:${a}`;
      if (!readAyahs[ref]) {
        return { surah: s.surah, ayah: a, ref, surahName: s.name };
      }
    }
  }

  return null;
}

export function serializeNotesAndReadingExport(
  notes: StudyNote[],
  readingProgress?: ReadingProgressState
): string {
  const payload: NotesAndReadingExportPayload = {
    format: 'tabula-rasa-study-backup',
    version: 1,
    exportedAt: new Date().toISOString(),
    notes,
    ...(readingProgress ? { readingProgress } : {}),
  };
  return JSON.stringify(payload, null, 2);
}

export function parseNotesAndReadingImport(raw: string):
  | {
      ok: true;
      notes: StudyNote[];
      readingProgress: ReadingProgressState | null;
    }
  | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(raw) as unknown;

    // Support raw array of notes
    if (Array.isArray(parsed)) {
      const notes = parsed
        .map((item) => sanitizeNote(item))
        .filter((n): n is StudyNote => n !== null);
      if (notes.length === 0 && parsed.length > 0) {
        return { ok: false, error: 'Dosyada geçerli bir not kaydı bulunamadı.' };
      }
      return { ok: true, notes, readingProgress: null };
    }

    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'Geçersiz JSON biçimi.' };
    }

    const obj = parsed as Record<string, unknown>;
    const hasNotes = Array.isArray(obj.notes);
    const hasReading = Boolean(obj.readingProgress && typeof obj.readingProgress === 'object');

    if (!hasNotes && !hasReading) {
      return {
        ok: false,
        error: 'Dosyada tanınan notlar veya okuma takibi verisi bulunamadı.',
      };
    }

    const notes = hasNotes
      ? (obj.notes as unknown[])
          .map((item) => sanitizeNote(item))
          .filter((n): n is StudyNote => n !== null)
      : [];

    const readingProgress = hasReading ? sanitizeReadingProgress(obj.readingProgress) : null;

    return { ok: true, notes, readingProgress };
  } catch {
    return {
      ok: false,
      error: 'JSON dosyası ayrıştırılamadı. Lütfen geçerli bir Tabula Rasa not dosyası seçin.',
    };
  }
}

export function mergeStudyNotes(existing: StudyNote[], incoming: StudyNote[]): StudyNote[] {
  const map = new Map<string, StudyNote>();
  for (const n of existing) {
    map.set(n.id, n);
  }
  for (const inc of incoming) {
    const prev = map.get(inc.id);
    if (!prev || inc.updatedAt >= prev.updatedAt) {
      map.set(inc.id, inc);
    }
  }
  return Array.from(map.values()).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function mergeReadingProgress(
  existing: ReadingProgressState,
  incoming: ReadingProgressState
): ReadingProgressState {
  const mergedRead = { ...existing.readAyahs, ...incoming.readAyahs };
  let lastRead = existing.lastRead;
  if (incoming.lastRead) {
    if (!lastRead || incoming.lastRead.updatedAt >= lastRead.updatedAt) {
      lastRead = incoming.lastRead;
    }
  }
  return {
    readAyahs: mergedRead,
    lastRead,
  };
}

export function formatShortTurkishDate(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
