/**
 * Exact Mushaf ayah counts for all 114 surahs (total: 6,236 ayahs).
 * Used to validate inline `surah:ayah` references so non-Quranic ratios or
 * out-of-range numbers are never falsely turned into clickable links.
 */
export const SURAH_AYAH_COUNTS: Readonly<Record<number, number>> = {
  1: 7, 2: 286, 3: 200, 4: 176, 5: 120, 6: 165, 7: 206, 8: 75, 9: 129, 10: 109,
  11: 123, 12: 111, 13: 43, 14: 52, 15: 99, 16: 128, 17: 111, 18: 110, 19: 98, 20: 135,
  21: 112, 22: 78, 23: 118, 24: 64, 25: 77, 26: 227, 27: 93, 28: 88, 29: 69, 30: 60,
  31: 34, 32: 30, 33: 73, 34: 54, 35: 45, 36: 83, 37: 182, 38: 88, 39: 75, 40: 85,
  41: 54, 42: 53, 43: 89, 44: 59, 45: 37, 46: 35, 47: 38, 48: 29, 49: 18, 50: 45,
  51: 60, 52: 49, 53: 62, 54: 55, 55: 78, 56: 96, 57: 29, 58: 22, 59: 24, 60: 13,
  61: 14, 62: 11, 63: 11, 64: 18, 65: 12, 66: 12, 67: 30, 68: 52, 69: 52, 70: 44,
  71: 28, 72: 28, 73: 20, 74: 56, 75: 40, 76: 31, 77: 50, 78: 40, 79: 46, 80: 42,
  81: 29, 82: 19, 83: 36, 84: 25, 85: 22, 86: 17, 87: 19, 88: 26, 89: 30, 90: 20,
  91: 15, 92: 21, 93: 11, 94: 8, 95: 8, 96: 19, 97: 5, 98: 8, 99: 8, 100: 11,
  101: 11, 102: 8, 103: 3, 104: 9, 105: 5, 106: 4, 107: 7, 108: 3, 109: 6, 110: 3,
  111: 5, 112: 4, 113: 5, 114: 6,
};

export type AyahRefSegment =
  | { type: 'text'; value: string }
  | {
      type: 'ayah_ref';
      value: string;
      surah: number;
      ayah: number;
      endAyah?: number;
    };

export function isValidAyahRef(surah: number, ayah: number): boolean {
  if (!Number.isInteger(surah) || !Number.isInteger(ayah)) return false;
  if (surah < 1 || surah > 114) return false;
  const maxAyah = SURAH_AYAH_COUNTS[surah];
  return typeof maxAyah === 'number' && ayah >= 1 && ayah <= maxAyah;
}

const AYAH_REF_REGEX =
  /(?<![A-Za-z0-9_:])([1-9]\d{0,2}):([1-9]\d{0,2})(?:([-–])([1-9]\d{0,2}))?(?![\d:])/g;

/**
 * Splits a plain text run into alternating text segments and validated Quranic
 * `surah:ayah` (or `surah:start-end`) reference tokens.
 */
export function splitTextWithAyahRefs(input: string): AyahRefSegment[] {
  if (!input) return [];

  const segments: AyahRefSegment[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;

  AYAH_REF_REGEX.lastIndex = 0;
  while ((match = AYAH_REF_REGEX.exec(input)) !== null) {
    const raw = match[0];
    const surah = Number.parseInt(match[1], 10);
    const ayah = Number.parseInt(match[2], 10);
    const endRaw = match[4];
    const endAyah = endRaw ? Number.parseInt(endRaw, 10) : undefined;

    const validStart = isValidAyahRef(surah, ayah);
    const validRange =
      endAyah === undefined || (endAyah >= ayah && isValidAyahRef(surah, endAyah));

    if (!validStart || !validRange) {
      continue;
    }

    if (match.index > cursor) {
      appendTextSegment(segments, input.slice(cursor, match.index));
    }

    segments.push({
      type: 'ayah_ref',
      value: raw,
      surah,
      ayah,
      ...(endAyah !== undefined ? { endAyah } : {}),
    });

    cursor = match.index + raw.length;
  }

  if (cursor < input.length) {
    appendTextSegment(segments, input.slice(cursor));
  }

  return segments;
}

function appendTextSegment(segments: AyahRefSegment[], text: string) {
  if (!text) return;
  const prev = segments[segments.length - 1];
  if (prev && prev.type === 'text') {
    prev.value += text;
  } else {
    segments.push({ type: 'text', value: text });
  }
}
