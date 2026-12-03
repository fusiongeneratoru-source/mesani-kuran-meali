import { canonicalArabicRoot, normalizeSearchText } from './corpusParser';
import type { RootSummary } from '../types/corpus';

const TURKISH_STOPWORDS = new Set([
  've',
  'veya',
  'ile',
  'bir',
  'bu',
  'su',
  'o',
  'ne',
  'nedir',
  'nasil',
  'neden',
  'nicin',
  'hangi',
  'kim',
  'kime',
  'kimi',
  'icin',
  'gibi',
  'kadar',
  'daha',
  'cok',
  'az',
  'en',
  'mi',
  'mu',
  'mı',
  'mü',
  'da',
  'de',
  'ki',
  'ya',
  'hem',
  'ama',
  'fakat',
  'ancak',
  'lakin',
  'olan',
  'olarak',
  'uzere',
  'gore',
  'arasinda',
  'arasindaki',
  'hakkinda',
  'ilgili',
  'anlami',
  'anlam',
  'anlatir',
  'acikla',
  'aciklar',
  'misin',
  'musun',
  'nedir',
  'kok',
  'koku',
  'kokunun',
  'kokler',
  'kokleri',
  'kavram',
  'kavrami',
  'kavraminin',
  'ayet',
  'ayette',
  'ayetteki',
  'ayetler',
  'ayetlerde',
  'kuran',
  'kuranda',
  'kurandaki',
  'mesani',
  'furuk',
  'fark',
  'farki',
  'iliski',
  'iliskisi',
  'zit',
  'zitti',
  'zittigi',
  'karsit',
  'karsitligi',
  'calisir',
  'gecer',
  'gecen',
  'analiz',
  'et',
  'yap',
  'ver',
  'soyle',
  'bana',
  'bize',
]);

/**
 * Extracts explicit `surah:ayah` citations (e.g., `76:3`, `2:255`) from a question.
 */
export function extractAyahRefs(question: string): string[] {
  if (!question) return [];
  const matches = question.match(/\b(\d{1,3})\s*:\s*(\d{1,3})\b/g) ?? [];
  const seen = new Set<string>();
  const refs: string[] = [];
  for (const m of matches) {
    const [s, a] = m.split(':').map((part) => Number.parseInt(part.trim(), 10));
    if (s >= 1 && s <= 114 && a >= 1 && a <= 286) {
      const normalized = `${s}:${a}`;
      if (!seen.has(normalized)) {
        seen.add(normalized);
        refs.push(normalized);
      }
    }
  }
  return refs;
}

/**
 * Extracts meaningful search terms (Arabic, Latin root codes, and Turkish content words)
 * from a user question while discarding common Turkish stopwords.
 */
export function extractQueryTerms(question: string): {
  terms: string[];
  arabicRoots: string[];
} {
  if (!question) return { terms: [], arabicRoots: [] };

  const arabicMatches = question.match(/[\u0621-\u064A](?:[-\u064B-\u065F\u0670]*[\u0621-\u064A]){1,5}/g) ?? [];
  const arabicRoots = Array.from(
    new Set(arabicMatches.map((m) => canonicalArabicRoot(m)).filter((s) => s.length >= 2))
  );

  // Detect hyphenated Latin root codes like K-F-R, S-L-V before punctuation folding
  const latinCodeMatches = question.match(/\b[A-Za-zÇĞİÖŞÜçğıöşü](?:-[A-Za-zÇĞİÖŞÜçğıöşü]){2,4}\b/g) ?? [];
  const latinCodes = latinCodeMatches.map((c) => normalizeSearchText(c).replace(/\s+/g, ''));

  const normalized = normalizeSearchText(question);
  const rawTokens = normalized.split(' ').filter((tok) => tok.length >= 2);
  const termsSet = new Set<string>();

  for (const code of latinCodes) {
    if (code.length >= 3) termsSet.add(code);
  }

  for (const tok of rawTokens) {
    if (/^\d+$/.test(tok)) continue;
    if (TURKISH_STOPWORDS.has(tok)) continue;
    if (/[\u0600-\u06FF]/.test(tok)) continue; // handled in arabicRoots
    termsSet.add(tok);
    // Light Turkish suffix stem fallback for common possessive/case endings on longer words
    if (tok.length >= 6) {
      const stem = tok.replace(/(inin|unun|unin|nin|nun|ler|lar|leri|lari|den|dan|ten|tan|yle|yla|lik|luk|ligi|lugu|si|su|yi|yu|in|un|de|da|te|ta|i|u|e|a)$/, '');
      if (stem.length >= 4 && !TURKISH_STOPWORDS.has(stem)) {
        termsSet.add(stem);
      }
    }
  }

  return {
    terms: Array.from(termsSet),
    arabicRoots,
  };
}

/**
 * Ranks all indexed roots by relevance to the user's question, optionally pinning
 * an active root dossier and boosting roots that appear in cited ayahs.
 */
export function selectRelevantRoots(
  allRoots: RootSummary[],
  question: string,
  options?: {
    activeRootSlug?: string | null;
    citedAyahRootSlugs?: string[];
    maxRoots?: number;
  }
): RootSummary[] {
  const maxRoots = options?.maxRoots ?? 6;
  const activeSlug = options?.activeRootSlug ?? null;
  const citedSet = new Set(options?.citedAyahRootSlugs ?? []);
  const { terms, arabicRoots } = extractQueryTerms(question);

  const scored: Array<{ root: RootSummary; score: number }> = [];

  for (const r of allRoots) {
    let score = 0;

    if (activeSlug && r.slug === activeSlug) {
      score += 1000;
    }
    if (citedSet.has(r.slug)) {
      score += 180;
    }

    const rCanon = canonicalArabicRoot(r.root);
    const latinCompact = normalizeSearchText(r.root_latin).replace(/\s+/g, '');
    const conceptNorm = normalizeSearchText(r.concept_name);
    const conceptWords = new Set(conceptNorm.split(' '));
    const coreNorm = normalizeSearchText(`${r.unified_core_mechanism} ${r.physical_core}`);

    for (const ar of arabicRoots) {
      if (rCanon === ar) score += 260;
      else if (ar.length >= 3 && (rCanon.includes(ar) || ar.includes(rCanon))) score += 120;
    }

    for (const term of terms) {
      if (term === latinCompact && latinCompact.length >= 3) {
        score += 220;
      } else if (conceptWords.has(term)) {
        score += 110;
      } else if (term.length >= 4 && conceptNorm.includes(term)) {
        score += 75;
      } else if (term.length >= 4 && coreNorm.includes(term)) {
        score += 25;
      }
    }

    if (score > 0) {
      // Tiny frequency tie-breaker so primary pillars win ties
      score += Math.min(r.total_occurrences / 1000, 3);
      scored.push({ root: r, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, maxRoots).map((s) => s.root);
}
