import { canonicalArabicRoot } from './corpusParser';
import type {
  AyahWordMatch,
  AyahWordToken,
  LearningPathItem,
  SharedAyahEntry,
} from '../types/corpus';

export interface GlossaryEntry {
  key: string;
  term: string;
  short: string;
  example?: string;
}

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    key: 'rasm',
    term: 'Rasm-ı Osmânî',
    short:
      'Kur’an’ın ilk yazıldığı harekesiz ve noktasız harf iskeletidir. Sonradan eklenen yorum katmanlarını ayıklayıp kelimenin saf kök yapısına inmeyi sağlar.',
    example: 'Örn. كفروا (harekeli) → كفروا / ك-ف-ر (iskelet)',
  },
  {
    key: 'mesani',
    term: 'Çift Yönlü Mesânî',
    short:
      'Kur’an’da kavramların gerçek zıt kutuplarıyla (ör. küfür ↔ şükür, secde ↔ kibir) birbirini kilitlediği denge sistemidir. Bir kökün tanımının tersi zıt kökü çelişkisiz doğrulamalıdır.',
    example: 'Örn. 76:3 ayetinde Şâkir (ش-ك-ر) ↔ Kefûr (ك-ف-ر)',
  },
  {
    key: 'furuk',
    term: 'Aynı Ayet İçi Furûk',
    short:
      'Kur’an’da tam eşanlamlılık yoktur ilkesidir. Aynı ayette veya bağlamda yan yana gelen yakın kökler (ör. isrâf ve tebzîr, hamd ve şükür) farklı mekanikler taşır.',
    example: 'Örn. İsrâf (ölçüyü aşmak) ≠ Tebzîr (tohumu saçıp ziyan etmek)',
  },
  {
    key: 'harficer',
    term: 'Harf-i Cer / Edat',
    short:
      'Fiilin yönünü, kapsamını veya nesnesiyle kurduğu ilişkiyi değiştiren Arapça yön edatlarıdır (بِ، فِي، عَلَى، إِلَى، عَنْ vb.). Tek bir edat fiilin tüm yönünü çevirebilir.',
    example: 'Örn. رَغِبَ فِي (yönelip istemek) ↔ رَغِبَ عَنْ (yüz çevirmek)',
  },
  {
    key: 'cipa',
    term: 'Fiziksel Çıpa Ayet',
    short:
      'Bir kökün soyut/teolojik değil, doğrudan doğadaki somut ve fiziksel anlamıyla (toprak, su, tohum, bağ, ışık vb.) kullanıldığı referans ayettir.',
    example: 'Örn. 57:20 ayetinde küffâr kelimesinin "tohumu toprakla örten çiftçiler" anlamında geçmesi',
  },
  {
    key: 'irab',
    term: "İ'rab / Bağlam",
    short:
      'Kelimenin cümle içindeki dilbilgisi görevini (özne, nesne, durum, etken/edilgen çatı) ve ayetin akışındaki birebir yapısal karşılığını gösterir.',
  },
  {
    key: 'cekirdek',
    term: 'Tek Çekirdek Mekanizması',
    short:
      'Bir kökün Kur’an’daki tüm farklı türev ve ayetlerde ortak olarak çalışan, bölünmemiş temel hareket ilkesidir.',
  },
  {
    key: 'hakem',
    term: 'Sözlükler Hakem Masası',
    short:
      'İbn Fâris, Lisânü’l-Arab ve Râgıb el-İsfahânî gibi klasik kök sözlüklerinin karşılaştırılıp fiziksel çekirdeğe göre süzülmesi yöntemidir.',
  },
  {
    key: 'bab',
    term: 'Bab (Fiil Kalıbı)',
    short:
      'Aynı üç harfli kökün aldığı kalıba göre anlam yönünün değişmesidir (ör. dönüşlü, ettirgen, karşılıklı veya yoğunluk kalıpları).',
  },
];

const GLOSSARY_MAP = new Map<string, GlossaryEntry>(
  GLOSSARY_ENTRIES.map((entry) => [entry.key, entry])
);

export function getGlossaryEntry(key: string): GlossaryEntry | undefined {
  return GLOSSARY_MAP.get(key);
}

/**
 * Quranic waqf/pause marks (ۖ ۗ ۚ ۛ ۜ ۙ ۘ ۩ ۞) often appear as standalone whitespace-delimited tokens
 * in Uthmani text and should not shift word_position indexing or be treated as root words.
 */
const PAUSE_MARK_REGEX = /^[\u06D6-\u06ED\u06DE\u06E9\u06DD\uFD3E\uFD3F\s]+$/;

export function isQuranicPauseMark(token: string): boolean {
  return PAUSE_MARK_REGEX.test(token.trim());
}

/**
 * Aligns whitespace tokens of a full Arabic ayah with indexed root occurrence records.
 * First attempts exact 1-based word_position (counting non-pause Arabic words),
 * then falls back to canonical Arabic skeleton comparison for unmatched records.
 */
export function alignAyahWords(
  arabicFull: string,
  records: AyahWordMatch[]
): AyahWordToken[] {
  const rawTokens = arabicFull
    .trim()
    .split(/\s+/)
    .filter((t) => t.length > 0);

  if (rawTokens.length === 0) return [];

  const sortedRecords = [...records].sort((a, b) => a.word_position - b.word_position);
  const usedRecordIndexes = new Set<number>();

  // Build mapping from 1-based real Arabic word index (skipping standalone pause marks) to raw token index
  const realWordIndexByTokenIdx = new Map<number, number>();
  let realWordCounter = 0;
  rawTokens.forEach((tok, idx) => {
    if (!isQuranicPauseMark(tok)) {
      realWordCounter += 1;
      realWordIndexByTokenIdx.set(idx, realWordCounter);
    }
  });

  // Pass 1: Match by exact 1-based real word position if skeleton similarity also agrees or token is unoccupied
  const matchedByTokenIdx = new Map<number, AyahWordMatch>();

  rawTokens.forEach((tok, tokenIdx) => {
    const pos = realWordIndexByTokenIdx.get(tokenIdx);
    if (!pos) return;
    const tokCanon = canonicalArabicRoot(tok);

    const recIdx = sortedRecords.findIndex((r, ri) => {
      if (usedRecordIndexes.has(ri)) return false;
      if (r.word_position !== pos) return false;
      const targetCanon = canonicalArabicRoot(r.target_word_uthmani || r.target_word_rasm);
      if (!targetCanon || !tokCanon) return true;
      return tokCanon.includes(targetCanon) || targetCanon.includes(tokCanon);
    });

    if (recIdx >= 0) {
      usedRecordIndexes.add(recIdx);
      matchedByTokenIdx.set(tokenIdx, sortedRecords[recIdx]);
    }
  });

  // Pass 2: Match remaining records by canonical Arabic skeleton proximity to word_position
  sortedRecords.forEach((rec, ri) => {
    if (usedRecordIndexes.has(ri)) return;
    const targetCanon = canonicalArabicRoot(rec.target_word_uthmani || rec.target_word_rasm);
    if (!targetCanon) return;

    let bestTokenIdx = -1;
    let bestDistance = Number.POSITIVE_INFINITY;

    rawTokens.forEach((tok, tokenIdx) => {
      if (matchedByTokenIdx.has(tokenIdx) || isQuranicPauseMark(tok)) return;
      const tokCanon = canonicalArabicRoot(tok);
      if (!tokCanon) return;
      if (tokCanon === targetCanon || tokCanon.includes(targetCanon) || targetCanon.includes(tokCanon)) {
        const realPos = realWordIndexByTokenIdx.get(tokenIdx) ?? tokenIdx + 1;
        const dist = Math.abs(realPos - rec.word_position);
        if (dist < bestDistance) {
          bestDistance = dist;
          bestTokenIdx = tokenIdx;
        }
      }
    });

    if (bestTokenIdx >= 0) {
      usedRecordIndexes.add(ri);
      matchedByTokenIdx.set(bestTokenIdx, rec);
    }
  });

  // Pass 3: Fallback strictly by word_position if still unmatched
  sortedRecords.forEach((rec, ri) => {
    if (usedRecordIndexes.has(ri)) return;
    for (const [tokenIdx, realPos] of realWordIndexByTokenIdx.entries()) {
      if (realPos === rec.word_position && !matchedByTokenIdx.has(tokenIdx)) {
        usedRecordIndexes.add(ri);
        matchedByTokenIdx.set(tokenIdx, rec);
        break;
      }
    }
  });

  return rawTokens.map((text, idx) => ({
    index: idx,
    text,
    isPauseMark: isQuranicPauseMark(text),
    match: matchedByTokenIdx.get(idx) ?? null,
  }));
}

export interface MinimalAyahOccurrence {
  ayah_ref: string;
  surah: number;
  ayah: number;
  surah_name: string;
  ayah_text_arabic_full: string;
  ayah_text_turkish_tabula_rasa_full: string;
  target_word_uthmani: string;
  target_word_rasm: string;
  target_word_literal_irab: string;
}

/**
 * Finds deduplicated ayahs where two roots co-occur, ordered by surah & ayah.
 */
export function findSharedAyahEntries(
  leftRecords: MinimalAyahOccurrence[],
  rightRecords: MinimalAyahOccurrence[],
  limit = 20
): { items: SharedAyahEntry[]; total: number } {
  const rightByRef = new Map<string, MinimalAyahOccurrence>();
  for (const r of rightRecords) {
    if (!rightByRef.has(r.ayah_ref)) {
      rightByRef.set(r.ayah_ref, r);
    }
  }

  const seen = new Set<string>();
  const shared: SharedAyahEntry[] = [];

  for (const l of leftRecords) {
    if (seen.has(l.ayah_ref)) continue;
    const r = rightByRef.get(l.ayah_ref);
    if (!r) continue;
    seen.add(l.ayah_ref);
    shared.push({
      ayah_ref: l.ayah_ref,
      surah: l.surah,
      ayah: l.ayah,
      surah_name: l.surah_name || r.surah_name,
      ayah_text_arabic_full: l.ayah_text_arabic_full || r.ayah_text_arabic_full,
      ayah_text_turkish_tabula_rasa_full:
        l.ayah_text_turkish_tabula_rasa_full || r.ayah_text_turkish_tabula_rasa_full,
      left_word_uthmani: l.target_word_uthmani,
      left_word_rasm: l.target_word_rasm,
      left_irab: l.target_word_literal_irab,
      right_word_uthmani: r.target_word_uthmani,
      right_word_rasm: r.target_word_rasm,
      right_irab: r.target_word_literal_irab,
    });
  }

  shared.sort((a, b) => a.surah - b.surah || a.ayah - b.ayah);
  return {
    items: shared.slice(0, limit),
    total: shared.length,
  };
}

export interface RadialPoint {
  x: number;
  y: number;
  angle: number;
}

/**
 * Deterministic radial node layout for the Mesânî & Furûk SVG concept map.
 * Places Mesânî opposites on the left/top-left arc and Furûk/co-occurring concepts on the right arc
 * inside a 760x440 canvas so labels stay cleanly separated and legible.
 */
export function computeConceptMapLayout(
  mesaniCount: number,
  otherCount: number,
  width = 760,
  height = 440
): { center: { x: number; y: number }; mesaniPoints: RadialPoint[]; otherPoints: RadialPoint[] } {
  const cx = width / 2;
  const cy = height / 2;
  const rx = Math.min(255, width * 0.34);
  const ry = Math.min(165, height * 0.37);

  const distributeArc = (count: number, startDeg: number, endDeg: number): RadialPoint[] => {
    if (count <= 0) return [];
    if (count === 1) {
      const midRad = (((startDeg + endDeg) / 2) * Math.PI) / 180;
      return [{ x: Math.round(cx + rx * Math.cos(midRad)), y: Math.round(cy + ry * Math.sin(midRad)), angle: midRad }];
    }
    const pts: RadialPoint[] = [];
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const deg = startDeg + t * (endDeg - startDeg);
      const rad = (deg * Math.PI) / 180;
      pts.push({
        x: Math.round(cx + rx * Math.cos(rad)),
        y: Math.round(cy + ry * Math.sin(rad)),
        angle: rad,
      });
    }
    return pts;
  };

  // Left hemisphere for Mesânî opposites (135° to 225°), Right hemisphere for Furûk & Co-occurrences (-55° to 55°)
  const mesaniPoints = distributeArc(mesaniCount, 130, 230);
  const otherPoints = distributeArc(otherCount, -58, 58);

  return {
    center: { x: cx, y: cy },
    mesaniPoints,
    otherPoints,
  };
}

export interface StudyFlashcard {
  slug: string;
  root: string;
  root_latin: string;
  concept_short: string;
  concept_full: string;
  physical_core: string;
  unified_core_mechanism: string;
  opposite_preview: string;
  occurrences: number;
}

export function buildFlashcards(items: LearningPathItem[]): StudyFlashcard[] {
  return items.map((item) => ({
    slug: item.slug,
    root: item.root,
    root_latin: item.root_latin,
    concept_short: item.concept_name.split('(')[0].trim(),
    concept_full: item.concept_name,
    physical_core: item.physical_core || item.unified_core_mechanism,
    unified_core_mechanism: item.unified_core_mechanism,
    opposite_preview: item.opposite_roots[0] ?? '',
    occurrences: item.total_occurrences,
  }));
}
