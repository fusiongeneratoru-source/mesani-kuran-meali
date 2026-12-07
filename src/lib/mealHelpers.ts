import { canonicalArabicRoot, normalizeSearchText } from './corpusParser';
import { getRevelationRank, type MealSurahOrder } from './revelationOrder';
import type {
  KeyAyahMealExample,
  MealAyahEntry,
  MealSurahSummary,
  PhraseGlossaryData,
  PhraseGlossaryPhrase,
  PhraseGlossaryRootRule,
  PhraseGlossarySpecialTerm,
} from '../types/corpus';

/**
 * Computes Phase 2 meal completion percentage bounded between 0 and 100.
 */
export function calculateMealProgressPct(completedAyahs: number, totalAyahs: number): number {
  if (!Number.isFinite(completedAyahs) || !Number.isFinite(totalAyahs) || totalAyahs <= 0) {
    return 0;
  }
  const pct = (completedAyahs / totalAyahs) * 100;
  return Math.min(100, Math.max(0, Math.round(pct * 10) / 10));
}

/**
 * Filters surah summaries by surah number (e.g. "14" or "36"), revelation rank (when in revelation mode),
 * Turkish/Latin folded name ("yasin"), or Arabic name ("يس").
 */
export function filterMealSurahs(
  surahs: MealSurahSummary[],
  query: string,
  order: MealSurahOrder = 'mushaf'
): MealSurahSummary[] {
  const trimmed = query.trim();
  if (!trimmed) return surahs;

  const num = Number.parseInt(trimmed, 10);
  const isPureNumber = /^\d{1,3}$/.test(trimmed);
  const qNorm = normalizeSearchText(trimmed);

  return surahs.filter((s) => {
    const revRank = getRevelationRank(s.surah);
    if (isPureNumber && (s.surah === num || (order === 'revelation' && revRank === num))) {
      return true;
    }
    if (String(s.surah).startsWith(trimmed)) return true;
    if (order === 'revelation' && String(revRank).startsWith(trimmed)) return true;
    const hay = normalizeSearchText(
      `${s.surah} ${order === 'revelation' ? revRank : ''} ${s.name} ${s.arabic_name} ${s.revelation ?? ''}`
    );
    return hay.includes(qNorm);
  });
}

/**
 * Returns the previous or next completed surah number cleanly across gaps (e.g. 1 <-> 14).
 */
export function getAdjacentSurah(
  surahs: MealSurahSummary[],
  currentSurah: number,
  direction: 'prev' | 'next'
): MealSurahSummary | null {
  if (surahs.length === 0) return null;
  const idx = surahs.findIndex((s) => s.surah === currentSurah);
  if (idx < 0) return surahs[0];
  const nextIdx = direction === 'next' ? idx + 1 : idx - 1;
  if (nextIdx < 0 || nextIdx >= surahs.length) return null;
  return surahs[nextIdx];
}

/**
 * Filters ayahs inside a single surah by ayah number ("12" or "14:12"), Turkish meal text,
 * Arabic/Rasm text, or Arabic/Latin root.
 */
export function filterSurahAyahs(ayahs: MealAyahEntry[], query: string): MealAyahEntry[] {
  const trimmed = query.trim();
  if (!trimmed) return ayahs;

  if (/^\d{1,3}$/.test(trimmed)) {
    const ayahNum = Number.parseInt(trimmed, 10);
    return ayahs.filter((a) => a.ayah === ayahNum);
  }

  const refMatch = trimmed.match(/^(\d{1,3})\s*:\s*(\d{1,3})$/);
  if (refMatch) {
    const targetRef = `${Number(refMatch[1])}:${Number(refMatch[2])}`;
    return ayahs.filter((a) => a.ref === targetRef);
  }

  const qNorm = normalizeSearchText(trimmed);
  const qCompact = qNorm.replace(/\s+/g, '');

  return ayahs.filter((a) => {
    const hay = normalizeSearchText(
      `${a.ref} ${a.meal_turkish} ${a.arabic_uthmani} ${a.rasm} ${a.roots_arabic.join(' ')} ${a.resolved_roots.map((r) => `${r.root_latin} ${r.concept_name}`).join(' ')}`
    );
    if (hay.includes(qNorm)) return true;
    return a.roots_arabic.some((r) => canonicalArabicRoot(r).includes(qCompact));
  });
}

/**
 * Parses `data/meal/phrase_glossary.json` into a clean typed structure with optional slug hydration.
 */
export function parsePhraseGlossary(
  raw: unknown,
  resolveRootSlug?: (arabicRoot: string) => string | null
): PhraseGlossaryData | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const meta = (obj.meta ?? {}) as Record<string, unknown>;

  const special_terms: PhraseGlossarySpecialTerm[] = [];
  const rawSpecial = (obj.special_terms ?? {}) as Record<string, Record<string, unknown>>;
  for (const [term, info] of Object.entries(rawSpecial)) {
    if (!info || typeof info !== 'object') continue;
    const guard = (info.pharaoh_and_false_ilah_guard ?? {}) as Record<string, unknown>;
    special_terms.push({
      term: term.trim(),
      arabic: String(info.arabic ?? '').trim(),
      root: String(info.root ?? '').trim(),
      policy: String(info.policy ?? '').trim(),
      web_card_turkish: String(info.web_card_turkish ?? '').trim(),
      guard_rule: typeof guard.rule === 'string' ? guard.rule.trim() : undefined,
      guard_ayahs: Array.isArray(guard.key_ayahs)
        ? guard.key_ayahs.map((x) => String(x).trim()).filter(Boolean)
        : undefined,
    });
  }

  const phrases: PhraseGlossaryPhrase[] = [];
  const rawPhrases = (obj.phrases ?? {}) as Record<string, Record<string, unknown>>;
  for (const [arabic, info] of Object.entries(rawPhrases)) {
    if (!info || typeof info !== 'object') continue;
    phrases.push({
      arabic: arabic.trim(),
      turkish: String(info.turkish ?? '').trim(),
      anchor_ref: String(info.anchor_ref ?? '').trim(),
      notes: String(info.notes ?? '').trim(),
    });
  }

  const roots: PhraseGlossaryRootRule[] = [];
  const rawRoots = (obj.roots ?? {}) as Record<string, Record<string, unknown>>;
  for (const [root, info] of Object.entries(rawRoots)) {
    if (!info || typeof info !== 'object') continue;
    roots.push({
      root: root.trim(),
      canonical_turkish: Array.isArray(info.canonical_turkish)
        ? info.canonical_turkish.map((t) => String(t).trim()).filter(Boolean)
        : [],
      avoid: Array.isArray(info.avoid)
        ? info.avoid.map((t) => String(t).trim()).filter(Boolean)
        : [],
      anchor_refs: Array.isArray(info.anchor_refs)
        ? info.anchor_refs.map((t) => String(t).trim()).filter(Boolean)
        : [],
      slug: resolveRootSlug ? resolveRootSlug(root.trim()) : null,
    });
  }

  return {
    title: String(meta.title ?? 'Faz 2 Arı Türkçe Kök ve Kalıp Hafızası').trim(),
    version: String(meta.version ?? '1.0').trim(),
    description: String(meta.description ?? meta.purpose ?? '').trim(),
    special_terms,
    phrases,
    roots,
  };
}

/**
 * Resolves the authoritative Turkish translation for an ayah reference strictly from
 * our sealed Phase 2 Tabula Rasa single-core meal (`data/meal/quran_meal.json`),
 * never falling back to traditional external translations.
 */
export function resolveCanonicalMealTurkish(
  ref: string,
  phase2MealByRef: ReadonlyMap<string, string>
): string {
  return phase2MealByRef.get(ref)?.trim() ?? '';
}

/**
 * Extracts searchable text containing `surah:ayah` references from either a plain string
 * or a structured anchor object (e.g. `{ ref: "2:177", role: "..." }`).
 */
export function normalizeRawAnchorRefText(raw: unknown): string {
  if (typeof raw === 'string') return raw.trim();
  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    const refPart = typeof obj.ref === 'string' ? obj.ref.trim() : '';
    const rolePart = typeof obj.role === 'string' ? obj.role.trim() : '';
    return [refPart, rolePart].filter(Boolean).join(' ').trim();
  }
  return '';
}

/**
 * Extracts unique valid `surah:ayah` references from raw anchor/key-ayah items
 * (strings like "49:13 & 4:1 (...)" or objects like `{ ref: "2:177" }`)
 * and hydrates each exclusively with our sealed Phase 2 single-core meal.
 */
export function extractAyahMealExamples(
  rawItems: readonly unknown[],
  lookupMeal: (ref: string) => KeyAyahMealExample | null,
  maxCount = 6
): KeyAyahMealExample[] {
  const results: KeyAyahMealExample[] = [];
  const seen = new Set<string>();

  for (const raw of rawItems) {
    if (results.length >= maxCount) break;
    const text = normalizeRawAnchorRefText(raw);
    if (!text) continue;
    const matches = text.matchAll(/\b(\d{1,3})\s*:\s*(\d{1,3})\b/g);
    for (const m of matches) {
      if (results.length >= maxCount) break;
      const surah = Number(m[1]);
      const ayah = Number(m[2]);
      if (surah < 1 || surah > 114 || ayah < 1) continue;
      const ref = `${surah}:${ayah}`;
      if (seen.has(ref)) continue;
      seen.add(ref);
      const hydrated = lookupMeal(ref);
      if (hydrated && hydrated.meal_turkish.trim()) {
        results.push(hydrated);
      }
    }
  }

  return results;
}
