export type NarrationEngine = 'gemini' | 'browser';

export type GeminiVoiceName = 'Charon' | 'Fenrir' | 'Kore' | 'Zephyr';

export type VoiceGender = 'male' | 'female';

export interface GeminiVoiceOption {
  id: GeminiVoiceName;
  gender: VoiceGender;
  label: string;
  shortLabel: string;
  description: string;
  ayahStyle: string;
  announcementStyle: string;
}

export const GEMINI_TTS_VOICES: GeminiVoiceOption[] = [
  {
    id: 'Charon',
    gender: 'male',
    label: 'Erkek · Charon (Derin ve Ağırbaşlı)',
    shortLabel: 'Charon · Derin Erkek',
    description: 'Tok bariton, dingin ve tefekkür odaklı Kur’an meali tonlaması',
    ayahStyle:
      'Derin, tok ve ağırbaşlı erkek sesi; acele etmeyen, duraklara ve noktalama nefeslerine riayet eden, tefekkür uyandıran saygılı Türkçe Kur’an meali seslendirmesi',
    announcementStyle: 'Derin, sakin ve vakur erkek sesiyle tane tane Türkçe sure duyurusu',
  },
  {
    id: 'Fenrir',
    gender: 'male',
    label: 'Erkek · Fenrir (Vakur ve Güçlü)',
    shortLabel: 'Fenrir · Vakur Erkek',
    description: 'Net, kararlı ve anlam vurgulu Kur’an meali tonlaması',
    ayahStyle:
      'Vakur, net ve güçlü vurgulu erkek sesi; anlam duraklarını belirginleştiren, tane tane, tok ve saygılı Türkçe Kur’an meali seslendirmesi',
    announcementStyle: 'Net, vakur ve saygılı erkek sesiyle açık Türkçe sure duyurusu',
  },
  {
    id: 'Kore',
    gender: 'female',
    label: 'Kadın · Kore (Duru ve Dengeli)',
    shortLabel: 'Kore · Duru Kadın',
    description: 'Sakin, berrak diksiyonlu ve dengeli Kur’an meali tonlaması',
    ayahStyle:
      'Duru, sakin ve dengeli kadın sesi; acele etmeyen, berrak diksiyonlu, anlam vurgularını özenle işleyen saygılı Türkçe Kur’an meali seslendirmesi',
    announcementStyle: 'Duru, dingin ve saygılı kadın sesiyle tane tane Türkçe sure duyurusu',
  },
  {
    id: 'Zephyr',
    gender: 'female',
    label: 'Kadın · Zephyr (Yumuşak ve Dingin)',
    shortLabel: 'Zephyr · Dingin Kadın',
    description: 'Sıcak, huzurlu ve içten Kur’an meali tonlaması',
    ayahStyle:
      'Yumuşak, sıcak ve huzurlu kadın sesi; içten, dingin, akıcı ve saygılı bir tonda Türkçe Kur’an meali seslendirmesi',
    announcementStyle: 'Yumuşak, sıcak ve dingin kadın sesiyle saygılı Türkçe sure duyurusu',
  },
];

export function getGeminiVoiceOption(voice: GeminiVoiceName): GeminiVoiceOption {
  return GEMINI_TTS_VOICES.find((v) => v.id === voice) ?? GEMINI_TTS_VOICES[0];
}

export function parseAyahRefForAudio(rawRef: unknown): { surah: number; ayah: number } | null {
  if (typeof rawRef !== 'string') return null;
  const m = rawRef.trim().match(/^(\d{1,3})\s*:\s*(\d{1,3})$/);
  if (!m) return null;
  const surah = Number(m[1]);
  const ayah = Number(m[2]);
  if (!Number.isInteger(surah) || surah < 1 || surah > 114) return null;
  if (!Number.isInteger(ayah) || ayah < 1 || ayah > 286) return null;
  return { surah, ayah };
}

export function buildAyahAudioRelativePath(
  voice: GeminiVoiceName,
  surah: number,
  ayah: number,
  ext: 'wav' | 'mp3' | 'ogg' = 'wav'
): string {
  const s = String(surah).padStart(3, '0');
  const a = String(ayah).padStart(3, '0');
  return `${voice}/${s}/${a}.${ext}`;
}

export const NARRATION_SPEEDS = [0.85, 1, 1.15, 1.3] as const;

const ONES = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
const TENS = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];

const ONES_ORDINAL: Record<number, string> = {
  1: 'birinci',
  2: 'ikinci',
  3: 'üçüncü',
  4: 'dördüncü',
  5: 'beşinci',
  6: 'altıncı',
  7: 'yedinci',
  8: 'sekizinci',
  9: 'dokuzuncu',
};

const TENS_ORDINAL: Record<number, string> = {
  10: 'onuncu',
  20: 'yirminci',
  30: 'otuzuncu',
  40: 'kırkıncı',
  50: 'ellinci',
  60: 'altmışıncı',
  70: 'yetmişinci',
  80: 'sekseninci',
  90: 'doksanıncı',
};

/**
 * Converts a positive integer (1..999) into natural Turkish words.
 */
export function numberToTurkishWords(n: number): string {
  const num = Math.floor(Math.abs(n));
  if (num === 0) return 'sıfır';
  if (num >= 1000) return String(num);

  const hundreds = Math.floor(num / 100);
  const rem = num % 100;
  const tens = Math.floor(rem / 10);
  const ones = rem % 10;

  const parts: string[] = [];
  if (hundreds === 1) parts.push('yüz');
  else if (hundreds > 1) parts.push(`${ONES[hundreds]} yüz`);

  if (tens > 0) parts.push(TENS[tens]);
  if (ones > 0) parts.push(ONES[ones]);
  return parts.join(' ');
}

/**
 * Converts a positive integer (1..999) into vowel-harmonized Turkish ordinal words.
 * Examples: 1 -> "birinci", 2 -> "ikinci", 4 -> "dördüncü", 114 -> "yüz on dördüncü".
 */
export function numberToTurkishOrdinal(n: number): string {
  const num = Math.floor(Math.abs(n));
  if (num <= 0 || num >= 1000) return `${num}.`;

  const hundreds = Math.floor(num / 100);
  const rem = num % 100;
  const tens = Math.floor(rem / 10);
  const ones = rem % 10;

  const parts: string[] = [];
  if (hundreds > 0) {
    if (rem === 0) {
      parts.push(hundreds === 1 ? 'yüzüncü' : `${ONES[hundreds]} yüzüncü`);
      return parts.join(' ');
    }
    parts.push(hundreds === 1 ? 'yüz' : `${ONES[hundreds]} yüz`);
  }

  if (tens > 0) {
    if (ones === 0) {
      parts.push(TENS_ORDINAL[tens * 10]);
      return parts.join(' ');
    }
    parts.push(TENS[tens]);
  }

  if (ones > 0) {
    parts.push(ONES_ORDINAL[ones]);
  }

  return parts.join(' ');
}

function capitalizeTurkishFirst(str: string): string {
  if (!str) return '';
  const map: Record<string, string> = {
    i: 'İ',
    ı: 'I',
    ş: 'Ş',
    ğ: 'Ğ',
    ü: 'Ü',
    ö: 'Ö',
    ç: 'Ç',
  };
  const first = map[str[0]] ?? str[0].toUpperCase();
  return first + str.slice(1);
}

/**
 * Cleans meal text for smooth, natural Turkish speech synthesis.
 */
export function sanitizeMealForSpeech(mealTurkish: string): string {
  return mealTurkish
    .replace(/\s*—\s*/g, ', ')
    .replace(/\s*–\s*/g, ', ')
    .replace(/[«»"“”]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Spoken intro when starting playback at a surah (especially ayah 1 or when switching surahs).
 * Example: "Bakara Suresi, ikinci sure. Toplam iki yüz seksen altı ayet."
 */
export function buildSurahIntroAnnouncement(
  surahNumber: number,
  surahName: string,
  ayahCount: number
): string {
  const ordinal = numberToTurkishOrdinal(surahNumber);
  const countWords = numberToTurkishWords(ayahCount);
  return `${surahName} Suresi, ${ordinal} sure. Toplam ${countWords} ayet.`;
}

/**
 * Spoken transition announcement when one surah completes and playback automatically advances to the next.
 * Example: "Fâtiha Suresi tamamlandı. Şimdi Bakara Suresi, ikinci sure başlıyor. Toplam iki yüz seksen altı ayet."
 */
export function buildSurahTransitionAnnouncement(
  completedSurahName: string,
  nextSurahNumber: number,
  nextSurahName: string,
  nextAyahCount: number
): string {
  const ordinal = numberToTurkishOrdinal(nextSurahNumber);
  const countWords = numberToTurkishWords(nextAyahCount);
  return `${completedSurahName} Suresi tamamlandı. Şimdi ${nextSurahName} Suresi, ${ordinal} sure başlıyor. Toplam ${countWords} ayet.`;
}

/**
 * Spoken text for an individual ayah.
 */
export function buildAyahSpokenText(
  ayahNumber: number,
  mealTurkish: string,
  includeAyahNumber: boolean
): string {
  const cleaned = sanitizeMealForSpeech(mealTurkish);
  if (!cleaned) return '';
  if (!includeAyahNumber) return cleaned;
  const ord = capitalizeTurkishFirst(numberToTurkishOrdinal(ayahNumber));
  return `${ord} ayet. ${cleaned}`;
}

/**
 * Spoken closing announcement when the very last ayah of the Qur'an (114:6) finishes.
 */
export function buildQuranCompletedAnnouncement(lastSurahName = 'Nâs'): string {
  return `${lastSurahName} Suresi tamamlandı. Kur'an-ı Kerim Türkçe meali sonuna kadar okundu.`;
}

export type NextNarrationStep =
  | { kind: 'ayah'; surah: number; ayah: number }
  | { kind: 'surah_transition'; fromSurah: number; toSurah: number; ayah: 1 }
  | { kind: 'completed'; reason: 'quran_end' | 'surah_end' };

/**
 * Computes the next playback target from the current (surah, ayah).
 * Supports continuous cross-surah progression all the way to Surah 114.
 */
export function getNextNarrationStep(
  currentSurah: number,
  currentAyah: number,
  currentSurahAyahCount: number,
  autoAdvanceSurah: boolean,
  totalSurahs = 114,
  orderedSurahNumbers?: readonly number[]
): NextNarrationStep {
  if (currentAyah < currentSurahAyahCount) {
    return { kind: 'ayah', surah: currentSurah, ayah: currentAyah + 1 };
  }
  if (!autoAdvanceSurah) {
    return { kind: 'completed', reason: 'surah_end' };
  }
  if (orderedSurahNumbers && orderedSurahNumbers.length > 0) {
    const idx = orderedSurahNumbers.indexOf(currentSurah);
    if (idx >= 0 && idx + 1 < orderedSurahNumbers.length) {
      return {
        kind: 'surah_transition',
        fromSurah: currentSurah,
        toSurah: orderedSurahNumbers[idx + 1],
        ayah: 1,
      };
    }
    return { kind: 'completed', reason: 'quran_end' };
  }
  if (currentSurah < totalSurahs) {
    return {
      kind: 'surah_transition',
      fromSurah: currentSurah,
      toSurah: currentSurah + 1,
      ayah: 1,
    };
  }
  return { kind: 'completed', reason: 'quran_end' };
}

export type PrevNarrationStep =
  | { kind: 'ayah'; surah: number; ayah: number }
  | { kind: 'surah_prev'; toSurah: number; ayah: number }
  | { kind: 'none' };

/**
 * Computes the previous playback target from the current (surah, ayah).
 */
export function getPrevNarrationStep(
  currentSurah: number,
  currentAyah: number,
  prevSurahAyahCount?: number,
  orderedSurahNumbers?: readonly number[]
): PrevNarrationStep {
  if (currentAyah > 1) {
    return { kind: 'ayah', surah: currentSurah, ayah: currentAyah - 1 };
  }
  if (orderedSurahNumbers && orderedSurahNumbers.length > 0) {
    const idx = orderedSurahNumbers.indexOf(currentSurah);
    if (idx > 0 && prevSurahAyahCount && prevSurahAyahCount > 0) {
      return { kind: 'surah_prev', toSurah: orderedSurahNumbers[idx - 1], ayah: prevSurahAyahCount };
    }
    return { kind: 'none' };
  }
  if (currentSurah > 1 && prevSurahAyahCount && prevSurahAyahCount > 0) {
    return { kind: 'surah_prev', toSurah: currentSurah - 1, ayah: prevSurahAyahCount };
  }
  return { kind: 'none' };
}
