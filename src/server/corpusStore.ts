import fs from 'node:fs/promises';
import path from 'node:path';
import {
  buckwalterRootToArabic,
  canonicalArabicRoot,
  extractArabicRootFromOpposite,
  formatStageLabel,
  normalizeDerivatives,
  normalizeGrammarRules,
  normalizeSearchText,
  orderStageId,
  parseMorphologyFeatures,
  parseParticlesJson,
  parseParticlesMarkdown,
  stripSurahBasmala,
  stripTashkeel,
  SURAH_NAMES,
  type RootSortKey,
} from '../lib/corpusParser';
import { alignAyahWords, findSharedAyahEntries } from '../lib/studyHelpers';
import {
  extractAyahMealExamples,
  normalizeRawAnchorRefText,
  parsePhraseGlossary,
  resolveCanonicalMealTurkish,
} from '../lib/mealHelpers';
import {
  buildMealWordInfos,
  type MealWordInfo,
  type RawMorphSegment,
} from '../lib/wordLookup';
import {
  computeSurahHurufMuqattaatStats,
  formatHurufEntrySummary,
  getHurufOpeningForRef,
  HURUF_LETTER_NAMES_TR,
  type HurufComboSurahBreakdown,
} from '../lib/hurufMuqattaatStats';
import {
  buildRootSearchDocument,
  searchAndSortRootDocs,
  type RootSearchDocument,
} from '../lib/rootSearch';
import { getRevelationRank, REVELATION_SURAH_ORDER } from '../lib/revelationOrder';
import {
  normalizeMesaniBlocks,
  parseTefsirRulesMarkdown,
  synthesizeAyahTefsir,
  type FirstRevelationRootInfo,
  type TefsirOccurrenceInput,
  type TefsirRootRecordInput,
} from '../lib/tefsirEngine';
import {
  flattenSpecialCommentaryText,
  getSpecialAyahCommentary,
} from '../lib/tefsirSpecialNotes';
import { loadSpecialNoteShards } from '../lib/loadSpecialNoteShards';
import type {
  AyahOccurrence,
  AyahSearchHit,
  AyahWordMatch,
  AyahWorkbenchData,
  ConceptGraphData,
  ConceptGraphNode,
  CorpusOverview,
  KeyAyahMealExample,
  LearningPath,
  LearningPathItem,
  MealAyahEntry,
  MealIndexMeta,
  MealOverviewResponse,
  MealResolvedRoot,
  MealSearchHit,
  MealSurahDetail,
  MealSurahSummary,
  MesaniPair,
  ParticlesMapData,
  PhraseGlossaryData,
  ResolvedOppositeLink,
  RootComparisonData,
  RootDossier,
  RootSummary,
  StageInfo,
  StageRootItem,
  TefsirMode,
  TefsirNeighborSurah,
  TefsirOverviewResponse,
  TefsirRulesDocument,
  TefsirSearchHit,
  TefsirSurahDetail,
  TefsirSurahProfileData,
  TefsirSurahSummary,
} from '../types/corpus';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const MEAL_DIR = path.join(DATA_DIR, 'meal');
const MEAL_SURAHS_DIR = path.join(MEAL_DIR, 'surahs');
const SPECIAL_NOTES_DIR = path.join(DATA_DIR, 'special_notes');
const TEFSIR_DIR = path.join(DATA_DIR, 'tefsir');
const TEFSIR_PROMPT_PATH = path.resolve(process.cwd(), 'TEFSIR_PROMPT.md');
const EARLY_SPECS_PATH = path.resolve(process.cwd(), 'src/server/earlyRootSpecs.json');

const PAUSE_MARK_ONLY_RE = /^[\u06D6-\u06ED\u06DE]+$/;

interface IrabRuleSpec {
  lemma?: string;
  features_contains?: string[];
  label: string;
}

interface ContextClusterSpec {
  ayahs?: string[];
  text?: string;
}

interface RootBuildSpec {
  buckwalter?: string;
  slug?: string;
  concept_name?: string;
  keywords?: string[];
  irab_rules?: IrabRuleSpec[];
  irab_default?: string;
  context_clusters?: ContextClusterSpec[];
  context_default?: string;
}

interface CompactAyahRecord {
  slug: string;
  root: string;
  root_latin: string;
  concept_name: string;
  surah: number;
  ayah: number;
  surah_name: string;
  ayah_ref: string;
  word_position: number;
  target_word_uthmani: string;
  target_word_rasm: string;
  target_word_literal_irab: string;
  ayah_text_arabic_full: string;
  ayah_text_turkish_tabula_rasa_full: string;
  contextual_meaning: string;
  lemma: string;
  pos: string;
  features: string;
  search_blob: string;
}

interface IndexedMealAyah {
  surah: number;
  surah_name: string;
  ayah: number;
  ref: string;
  arabic_uthmani: string;
  rasm: string;
  meal_turkish: string;
  roots_arabic: string[];
  search_blob: string;
}

interface CorpusIndex {
  totalLockedRoots: number;
  roots: RootSummary[];
  rootSearchDocs: RootSearchDocument[];
  rootBySlug: Map<string, RootSummary>;
  rawLockedBySlug: Map<string, Record<string, unknown>>;
  slugByCanonicalArabic: Map<string, string>;
  stages: StageInfo[];
  particles: ParticlesMapData;
  mesaniPairs: MesaniPair[];
  ayahRecords: CompactAyahRecord[];
  ayahByRef: Map<string, CompactAyahRecord[]>;
  ayahsBySlug: Map<string, CompactAyahRecord[]>;
  morphSegmentsByRef: Map<string, Map<number, RawMorphSegment[]>>;
  uthmaniByRef: Map<string, { surah: number; ayah: number; text: string }>;
  turkishByRef: Map<string, string>;
  mealMeta: MealIndexMeta;
  mealSurahSummaries: MealSurahSummary[];
  mealSurahDetails: Map<number, MealSurahDetail>;
  mealAyahByRef: Map<string, MealAyahEntry>;
  mealSearchIndex: IndexedMealAyah[];
  mealGlossary: PhraseGlossaryData | null;
  tefsirProfiles: Map<number, TefsirSurahProfileData>;
  firstRevelationByRoot: Map<string, FirstRevelationRootInfo>;
  tefsirCache: Map<string, TefsirSurahDetail>;
  tefsirRules: TefsirRulesDocument;
  latestCoveragePct: number;
}

let cachedIndexPromise: Promise<CorpusIndex> | null = null;

function buildFallbackSlug(rootLatin: string, buckwalter: string, index: number): string {
  const base = (buckwalter || rootLatin || `root_${index}`)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return base || `root_${index}`;
}

function resolveIrabLabel(
  spec: RootBuildSpec | undefined,
  lemma: string,
  pos: string,
  features: string,
  rootArabic: string
): string {
  if (spec?.irab_rules && Array.isArray(spec.irab_rules)) {
    for (const rule of spec.irab_rules) {
      if (rule.lemma && rule.lemma !== lemma) continue;
      if (
        rule.features_contains &&
        rule.features_contains.length > 0 &&
        !rule.features_contains.every((tag) => features.includes(tag))
      ) {
        continue;
      }
      if (rule.label) return rule.label;
    }
  }
  if (spec?.irab_default) return spec.irab_default;
  const posLabel =
    pos === 'V'
      ? 'Fiil'
      : pos === 'N'
        ? 'İsim'
        : pos === 'ADJ'
          ? 'Sıfat'
          : pos === 'PN'
            ? 'Özel İsim'
            : pos || 'Kök türevi';
  return `${posLabel} (${rootArabic}${lemma ? ` · Lemma: ${lemma}` : ''})`;
}

function extractContextSnippet(fullText: string, wordIndexZeroBased: number, radius = 3): string {
  const words = fullText.split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  const start = Math.max(0, wordIndexZeroBased - radius);
  const end = Math.min(words.length, wordIndexZeroBased + radius + 1);
  return words.slice(start, end).join(' ');
}

function parsePipeDelimitedQuran(raw: string): Map<string, { surah: number; ayah: number; text: string }> {
  const map = new Map<string, { surah: number; ayah: number; text: string }>();
  if (!raw) return map;
  const lines = raw.split(/\r?\n/);
  for (const line of lines) {
    if (!line || line.startsWith('#')) continue;
    const firstSep = line.indexOf('|');
    if (firstSep < 0) continue;
    const secondSep = line.indexOf('|', firstSep + 1);
    if (secondSep < 0) continue;
    const surah = Number.parseInt(line.slice(0, firstSep), 10);
    const ayah = Number.parseInt(line.slice(firstSep + 1, secondSep), 10);
    if (!Number.isFinite(surah) || !Number.isFinite(ayah)) continue;
    const text = line.slice(secondSep + 1).trim();
    map.set(`${surah}:${ayah}`, { surah, ayah, text });
  }
  return map;
}

async function buildCorpusIndex(): Promise<CorpusIndex> {
  // 1. Read all core unified source files in parallel (exclusively sealed Phase 2 single-core meal; never traditional fallback)
  const [
    lockedRootsRaw,
    buildSpecsRaw,
    earlySpecsRaw,
    uthmaniRaw,
    morphRaw,
    particlesJsonRaw,
    particlesMdRaw,
    mealIndexRaw,
    quranMealRaw,
    phraseGlossaryRaw,
    tefsirProfilesRaw,
    tefsirPromptRaw,
    dataEntries,
  ] = await Promise.all([
    fs.readFile(path.join(DATA_DIR, 'locked_roots.json'), 'utf-8'),
    fs.readFile(path.join(DATA_DIR, 'root_build_specs.json'), 'utf-8').catch(() => '{}'),
    fs.readFile(EARLY_SPECS_PATH, 'utf-8').catch(() => '{}'),
    fs.readFile(path.join(DATA_DIR, 'quran-uthmani.txt'), 'utf-8').catch(() => ''),
    fs.readFile(path.join(DATA_DIR, 'quranic-corpus-morphology-0.4.txt'), 'utf-8').catch(() => ''),
    fs.readFile(path.join(DATA_DIR, 'particles_and_prepositions.json'), 'utf-8').catch(() => ''),
    fs.readFile(path.join(DATA_DIR, 'EDAT_VE_HARFICER_HARITASI.md'), 'utf-8').catch(() => ''),
    fs.readFile(path.join(MEAL_DIR, 'meal_index.json'), 'utf-8').catch(() => ''),
    fs.readFile(path.join(MEAL_DIR, 'quran_meal.json'), 'utf-8').catch(() => ''),
    fs.readFile(path.join(MEAL_DIR, 'phrase_glossary.json'), 'utf-8').catch(() => ''),
    fs.readFile(path.join(TEFSIR_DIR, 'surah_tefsir_profiles.json'), 'utf-8').catch(() => ''),
    fs.readFile(TEFSIR_PROMPT_PATH, 'utf-8').catch(() => ''),
    fs.readdir(DATA_DIR).catch(() => [] as string[]),
  ]);

  // 2. Parse v3.1 particles & rootless layer (JSON primary, Markdown fallback)
  let particles: ParticlesMapData;
  if (particlesJsonRaw.trim()) {
    try {
      particles = parseParticlesJson(JSON.parse(particlesJsonRaw));
    } catch {
      particles = parseParticlesMarkdown(particlesMdRaw);
    }
  } else {
    particles = parseParticlesMarkdown(particlesMdRaw);
  }

  // 3. Parse Quran texts (all 6,236 ayahs) — strictly sealed Phase 2 single-core meal everywhere
  const uthmaniByRef = parsePipeDelimitedQuran(uthmaniRaw);

  interface RawQuranMealJson {
    surahs?: Record<
      string,
      {
        meta?: {
          surah?: number;
          name?: string;
          arabic_name?: string;
          revelation?: string;
          version?: string;
          audit_summary?: string;
          ayah_count?: number;
          unique_roots_count?: number;
        };
        mesani_blocks?: Array<{ block: string; theme: string }>;
        ayahs?: Array<{
          surah: number;
          ayah: number;
          ref: string;
          arabic_uthmani: string;
          rasm: string;
          roots_arabic?: string[];
          meal_turkish: string;
          council_notes?: string;
          audit_stage_1?: string;
          audit_stage_2?: string;
        }>;
      }
    >;
  }

  // Load any per-surah special commentary shards (data/special_notes/*.json)
  loadSpecialNoteShards(process.cwd());

  let parsedQuranMeal: RawQuranMealJson | null = null;
  const phase2MealTextByRef = new Map<string, string>();
  if (quranMealRaw.trim()) {
    try {
      parsedQuranMeal = JSON.parse(quranMealRaw) as RawQuranMealJson;
    } catch {
      parsedQuranMeal = null;
    }
  }

  // Overlay any newer per-surah files (enables live preview during conflict-free --surah-only parallel edits)
  if (parsedQuranMeal?.surahs && typeof parsedQuranMeal.surahs === 'object') {
    try {
      const mealStat = await fs.stat(path.join(MEAL_DIR, 'quran_meal.json'));
      const surahFiles = await fs.readdir(MEAL_SURAHS_DIR).catch(() => [] as string[]);
      await Promise.all(
        surahFiles
          .filter((f) => /^\d{3}_.+\.json$/.test(f))
          .map(async (f) => {
            const fp = path.join(MEAL_SURAHS_DIR, f);
            const st = await fs.stat(fp).catch(() => null);
            if (st && st.mtimeMs > mealStat.mtimeMs) {
              const raw = await fs.readFile(fp, 'utf-8').catch(() => '');
              if (!raw) return;
              const parsed = JSON.parse(raw) as NonNullable<RawQuranMealJson['surahs']>[string];
              const sNum = parsed?.meta?.surah ?? Number.parseInt(f.slice(0, 3), 10);
              if (Number.isInteger(sNum) && parsed?.ayahs?.length) {
                parsedQuranMeal!.surahs![String(sNum)] = parsed;
              }
            }
          })
      );
    } catch {
      // Ignore overlay errors and fall back to quran_meal.json
    }

    for (const sObj of Object.values(parsedQuranMeal.surahs)) {
      for (const a of sObj?.ayahs ?? []) {
        const ref = a.ref || `${a.surah}:${a.ayah}`;
        const mealTr = String(a.meal_turkish ?? '').trim();
        if (mealTr) {
          phase2MealTextByRef.set(ref, mealTr);
        }
      }
    }
  }

  const turkishByRef = new Map<string, string>();
  for (const ref of phase2MealTextByRef.keys()) {
    const resolved = resolveCanonicalMealTurkish(ref, phase2MealTextByRef);
    if (resolved) {
      turkishByRef.set(ref, resolved);
    }
  }

  // Pre-compute clean Uthmani word arrays (with Basmala stripped on ayah 1 of surah != 1,9 and pause marks skipped)
  const uthmaniWordsByRef = new Map<string, string[]>();
  const uthmaniDisplayByRef = new Map<string, string>();
  for (const [ref, entry] of uthmaniByRef.entries()) {
    const cleanText = stripSurahBasmala(entry.surah, entry.ayah, entry.text);
    uthmaniDisplayByRef.set(ref, cleanText);
    const words = cleanText
      .split(/\s+/)
      .filter((tok) => tok.length > 0 && !PAUSE_MARK_ONLY_RE.test(tok));
    uthmaniWordsByRef.set(ref, words);
  }

  // 4. Load all 30 stage JSON files (top_100, second_100, etap_2_5, etap_3, etap_3c..3z, etap_3aa..3ab)
  const stageFiles = dataEntries
    .filter(
      (f) =>
        f === 'top_100_roots.json' ||
        f === 'second_100_roots.json' ||
        (f.startsWith('etap_') && f.endsWith('_key_roots.json'))
    )
    .sort((a, b) => {
      const idA = a.replace(/_key_roots\.json$/, '').replace(/_roots\.json$/, '');
      const idB = b.replace(/_key_roots\.json$/, '').replace(/_roots\.json$/, '');
      return orderStageId(idA) - orderStageId(idB);
    });

  const stageByCanonicalArabic = new Map<string, { id: string; label: string }>();
  const rawStages: Array<{
    id: string;
    label: string;
    package_title: string;
    target_count: number;
    locked_count: number;
    total_tokens_in_package: number;
    coverage_pct: number | null;
    rawRoots: Record<string, unknown>[];
  }> = [];

  let latestCoveragePct = 100;

  for (const filename of stageFiles) {
    try {
      const raw = await fs.readFile(path.join(DATA_DIR, filename), 'utf-8');
      const json = JSON.parse(raw) as Record<string, unknown>;
      const id = filename.replace(/_key_roots\.json$/, '').replace(/_roots\.json$/, '');
      const label = formatStageLabel(id);

      const preferredListKey = `${id}_roots`;
      const arr = Array.isArray(json[preferredListKey])
        ? (json[preferredListKey] as Record<string, unknown>[])
        : (Object.entries(json).find(([k, v]) => k.endsWith('_roots') && Array.isArray(v))?.[1] as
            | Record<string, unknown>[]
            | undefined) ?? [];

      const coverage =
        typeof json.current_coverage_pct === 'number'
          ? json.current_coverage_pct
          : typeof json.target_coverage_pct === 'number'
            ? json.target_coverage_pct
            : typeof json.projected_cumulative_percentage === 'number'
              ? json.projected_cumulative_percentage
              : typeof json.top_100_coverage_percentage === 'number'
                ? json.top_100_coverage_percentage
                : null;

      for (const item of arr) {
        const arabic = String(item.root_arabic ?? item.root ?? '');
        const key = canonicalArabicRoot(arabic);
        if (key && !stageByCanonicalArabic.has(key)) {
          stageByCanonicalArabic.set(key, { id, label });
        }
      }

      const targetCount = Number(
        json.target_count ?? json.second_100_target_count ?? arr.length
      );
      const lockedCount = Number(
        json.locked_count ??
          json.locked_in_top_100 ??
          json.locked_in_second_100 ??
          arr.length
      );
      const totalTokens = Number(
        json.total_tokens_in_package ??
          json.top_100_token_count ??
          json.second_100_token_count ??
          0
      );

      rawStages.push({
        id,
        label,
        package_title: String(json.package ?? label),
        target_count: targetCount,
        locked_count: lockedCount,
        total_tokens_in_package: totalTokens,
        coverage_pct: coverage,
        rawRoots: arr,
      });
    } catch {
      // Skip malformed stage file
    }
  }

  // 5. Parse locked_roots.json (all 1,642 roots) + merge specs (root_build_specs + earlyRootSpecs)
  const lockedParsed = JSON.parse(lockedRootsRaw) as {
    locked_roots?: Record<string, Record<string, unknown>>;
  };
  const lockedMap: Record<string, Record<string, unknown>> =
    lockedParsed.locked_roots ?? (lockedParsed as unknown as Record<string, Record<string, unknown>>);

  const buildSpecs = JSON.parse(buildSpecsRaw) as Record<string, RootBuildSpec>;
  const earlySpecs = JSON.parse(earlySpecsRaw) as Record<string, RootBuildSpec>;
  const mergedSpecs = new Map<string, RootBuildSpec>();
  for (const [k, v] of Object.entries(earlySpecs)) {
    mergedSpecs.set(k, v);
  }
  for (const [k, v] of Object.entries(buildSpecs)) {
    mergedSpecs.set(k, v);
  }

  // Build root metadata maps & Buckwalter -> canonical Arabic lookup
  const roots: RootSummary[] = [];
  const rootBySlug = new Map<string, RootSummary>();
  const rawLockedBySlug = new Map<string, Record<string, unknown>>();
  const slugByCanonicalArabic = new Map<string, string>();
  const slugByBuckwalter = new Map<string, string>();
  const specBySlug = new Map<string, RootBuildSpec>();
  const contextClusterMapBySlug = new Map<string, Map<string, string>>();
  const rawOppositeMeta = new Map<
    string,
    { roots: string[]; key_ayahs: string[]; reverse_stress_test: string }
  >();

  const usedSlugs = new Set<string>();
  let idxCounter = 0;

  for (const [rootArabic, rawData] of Object.entries(lockedMap)) {
    idxCounter += 1;
    const spec = mergedSpecs.get(rootArabic);
    const canonical = canonicalArabicRoot(rootArabic);
    const rootLatin = String(rawData.root_latin ?? '').trim();
    const buckwalter = spec?.buckwalter?.trim() ?? '';

    let slug = spec?.slug?.trim() || buildFallbackSlug(rootLatin, buckwalter, idxCounter);
    if (usedSlugs.has(slug)) {
      slug = `${slug}_${idxCounter}`;
    }
    usedSlugs.add(slug);

    const stageMatch = canonical ? stageByCanonicalArabic.get(canonical) : undefined;
    const mesani = (rawData.mesani_opposite ?? {}) as {
      roots?: unknown;
      key_ayahs?: unknown;
      reverse_stress_test?: unknown;
    };
    const oppRoots = Array.isArray(mesani.roots) ? mesani.roots.map((r) => String(r)) : [];
    const keyAyahs = Array.isArray(mesani.key_ayahs) ? mesani.key_ayahs.map((a) => String(a)) : [];

    const conceptName =
      spec?.concept_name?.trim() ||
      String(rawData.concept_name ?? '').trim() ||
      `${rootArabic} (${rootLatin})`;

    const summary: RootSummary = {
      slug,
      root: rootArabic,
      root_latin: rootLatin,
      concept_name: conceptName,
      rank: typeof rawData.rank === 'number' ? rawData.rank : 9999,
      total_occurrences: 0,
      unique_ayahs_count: 0,
      unified_core_mechanism: String(rawData.unified_core_mechanism ?? '').trim(),
      physical_core: String(rawData.physical_core ?? '').trim(),
      opposite_roots: oppRoots.slice(0, 6),
      stage_id: stageMatch?.id ?? null,
      stage_label: stageMatch?.label ?? null,
    };

    roots.push(summary);
    rootBySlug.set(slug, summary);
    rawLockedBySlug.set(slug, rawData);
    if (spec) {
      specBySlug.set(slug, spec);
      if (Array.isArray(spec.context_clusters) && spec.context_clusters.length > 0) {
        const cMap = new Map<string, string>();
        for (const cl of spec.context_clusters) {
          if (cl?.text && Array.isArray(cl.ayahs)) {
            for (const r of cl.ayahs) {
              cMap.set(String(r).trim(), cl.text);
            }
          }
        }
        contextClusterMapBySlug.set(slug, cMap);
      }
    }
    if (canonical && !slugByCanonicalArabic.has(canonical)) {
      slugByCanonicalArabic.set(canonical, slug);
    }
    if (buckwalter && !slugByBuckwalter.has(buckwalter)) {
      slugByBuckwalter.set(buckwalter, slug);
    }

    rawOppositeMeta.set(slug, {
      roots: oppRoots,
      key_ayahs: keyAyahs,
      reverse_stress_test: String(mesani.reverse_stress_test ?? '').trim(),
    });
  }

  // 6. Parse quranic-corpus-morphology-0.4.txt once to build exact word occurrences across all 6,236 ayahs
  const ayahRecords: CompactAyahRecord[] = [];
  const ayahByRef = new Map<string, CompactAyahRecord[]>();
  const ayahsBySlug = new Map<string, CompactAyahRecord[]>();
  const morphSegmentsByRef = new Map<string, Map<number, RawMorphSegment[]>>();
  const uniqueAyahSetsBySlug = new Map<string, Set<string>>();
  const lemmasBySlug = new Map<string, Set<string>>();
  const seenWordRootKeys = new Set<string>();

  if (morphRaw) {
    const lines = morphRaw.split(/\r?\n/);
    for (const line of lines) {
      if (!line || line[0] !== '(') continue;
      const tab1 = line.indexOf('\t');
      if (tab1 < 0) continue;
      const locRaw = line.slice(1, tab1 - 1); // surah:ayah:word:seg
      const tab2 = line.indexOf('\t', tab1 + 1);
      if (tab2 < 0) continue;
      const tab3 = line.indexOf('\t', tab2 + 1);
      if (tab3 < 0) continue;
      const formBw = line.slice(tab1 + 1, tab2);
      const segPos = line.slice(tab2 + 1, tab3);
      const features = line.slice(tab3 + 1);

      const locParts = locRaw.split(':');
      if (locParts.length < 3) continue;
      const surah = Number.parseInt(locParts[0], 10);
      const ayah = Number.parseInt(locParts[1], 10);
      const wordPos = Number.parseInt(locParts[2], 10);
      if (!Number.isFinite(surah) || !Number.isFinite(ayah) || !Number.isFinite(wordPos)) continue;

      const refKey = `${surah}:${ayah}`;
      let ayahMorphMap = morphSegmentsByRef.get(refKey);
      if (!ayahMorphMap) {
        ayahMorphMap = new Map<number, RawMorphSegment[]>();
        morphSegmentsByRef.set(refKey, ayahMorphMap);
      }
      let wordSegs = ayahMorphMap.get(wordPos);
      if (!wordSegs) {
        wordSegs = [];
        ayahMorphMap.set(wordPos, wordSegs);
      }
      wordSegs.push({ form: formBw, pos: segPos, features });

      if (!features.includes('ROOT:')) continue;

      const parsedFeat = parseMorphologyFeatures(features);
      if (!parsedFeat.rootBw) continue;

      // Resolve slug via Buckwalter first, then fallback to Arabic conversion
      let slug = slugByBuckwalter.get(parsedFeat.rootBw);
      if (!slug) {
        const convertedAr = buckwalterRootToArabic(parsedFeat.rootBw);
        slug = slugByCanonicalArabic.get(canonicalArabicRoot(convertedAr));
      }
      if (!slug) continue;

      const dedupKey = `${surah}:${ayah}:${wordPos}:${slug}`;
      if (seenWordRootKeys.has(dedupKey)) continue;
      seenWordRootKeys.add(dedupKey);

      const summary = rootBySlug.get(slug);
      if (!summary) continue;

      const ref = `${surah}:${ayah}`;
      const surahName = SURAH_NAMES[surah] ?? `Sure ${surah}`;
      const uthmaniFull = uthmaniDisplayByRef.get(ref) ?? '';
      const turkishFull = turkishByRef.get(ref) ?? '';
      const words = uthmaniWordsByRef.get(ref) ?? [];
      const targetWordUthmani = words[wordPos - 1] ?? '';
      const targetWordRasm = stripTashkeel(targetWordUthmani);

      const spec = specBySlug.get(slug);
      const irabLabel = resolveIrabLabel(
        spec,
        parsedFeat.lemma,
        parsedFeat.pos,
        features,
        summary.root
      );
      const clusterText = contextClusterMapBySlug.get(slug)?.get(ref);
      const contextualMeaning =
        clusterText || spec?.context_default || summary.unified_core_mechanism;

      const record: CompactAyahRecord = {
        slug,
        root: summary.root,
        root_latin: summary.root_latin,
        concept_name: summary.concept_name,
        surah,
        ayah,
        surah_name: surahName,
        ayah_ref: ref,
        word_position: wordPos,
        target_word_uthmani: targetWordUthmani,
        target_word_rasm: targetWordRasm,
        target_word_literal_irab: irabLabel,
        ayah_text_arabic_full: uthmaniFull,
        ayah_text_turkish_tabula_rasa_full: turkishFull,
        contextual_meaning: contextualMeaning,
        lemma: parsedFeat.lemma,
        pos: parsedFeat.pos,
        features,
        search_blob: normalizeSearchText(
          `${ref} ${surahName} ${targetWordRasm} ${targetWordUthmani} ${turkishFull} ${summary.root} ${summary.root_latin}`
        ),
      };

      ayahRecords.push(record);

      const byRefList = ayahByRef.get(ref);
      if (byRefList) byRefList.push(record);
      else ayahByRef.set(ref, [record]);

      const bySlugList = ayahsBySlug.get(slug);
      if (bySlugList) bySlugList.push(record);
      else ayahsBySlug.set(slug, [record]);

      let uniqueSet = uniqueAyahSetsBySlug.get(slug);
      if (!uniqueSet) {
        uniqueSet = new Set<string>();
        uniqueAyahSetsBySlug.set(slug, uniqueSet);
      }
      uniqueSet.add(ref);

      if (parsedFeat.lemma) {
        let lemmaSet = lemmasBySlug.get(slug);
        if (!lemmaSet) {
          lemmaSet = new Set<string>();
          lemmasBySlug.set(slug, lemmaSet);
        }
        lemmaSet.add(parsedFeat.lemma);
      }
    }
  }

  // Finalize occurrence counts & ranks
  for (const summary of roots) {
    const occList = ayahsBySlug.get(summary.slug);
    summary.total_occurrences = occList ? occList.length : 0;
    summary.unique_ayahs_count = uniqueAyahSetsBySlug.get(summary.slug)?.size ?? 0;
  }

  roots.sort((a, b) => a.rank - b.rank || b.total_occurrences - a.total_occurrences);
  // Assign clean sequential rank for any roots missing an explicit numeric rank
  roots.forEach((r, i) => {
    if (r.rank >= 9999) {
      r.rank = i + 1;
    }
  });

  // 7. Hydrate stage root slugs across all 30 stages
  const stages: StageInfo[] = rawStages.map((st) => {
    const items: StageRootItem[] = st.rawRoots.map((item, idx) => {
      const rootArabic = String(item.root_arabic ?? item.root ?? '');
      const canonical = canonicalArabicRoot(rootArabic);
      const rankKey = Object.keys(item).find((k) => k.endsWith('_rank') && k !== 'global_rank');
      const matchedSlug = canonical ? (slugByCanonicalArabic.get(canonical) ?? null) : null;
      const summary = matchedSlug ? rootBySlug.get(matchedSlug) : null;
      return {
        stage_rank: rankKey
          ? Number(item[rankKey] ?? idx + 1)
          : typeof item.rank === 'number'
            ? item.rank
            : idx + 1,
        global_rank:
          typeof item.global_rank === 'number'
            ? item.global_rank
            : typeof item.rank === 'number'
              ? item.rank
              : summary?.rank ?? null,
        category: String(item.category ?? 'Çekirdek Kök'),
        root_arabic: rootArabic,
        root_latin: String(item.root_latin ?? summary?.root_latin ?? ''),
        buckwalter: String(item.buckwalter ?? ''),
        frequency: Number(item.frequency ?? summary?.total_occurrences ?? 0),
        unique_ayahs: Number(item.unique_ayahs ?? summary?.unique_ayahs_count ?? 0),
        concept_label: String(item.concept_label ?? summary?.concept_name ?? rootArabic),
        rationale: String(item.rationale ?? ''),
        is_locked: Boolean(item.is_locked ?? true),
        sample_ayah: String(item.sample_ayah ?? ''),
        slug: matchedSlug,
      };
    });

    return {
      id: st.id,
      label: st.label,
      package_title: st.package_title,
      target_count: st.target_count,
      locked_count: st.locked_count,
      total_tokens_in_package: st.total_tokens_in_package,
      coverage_pct: st.coverage_pct,
      roots: items,
    };
  });

  // 8. Build deduplicated Mesânî opposition pairs across all 1,642 locked roots
  const seenPairs = new Set<string>();
  const mesaniPairs: MesaniPair[] = [];

  for (const left of roots) {
    const meta = rawOppositeMeta.get(left.slug);
    if (!meta || meta.roots.length === 0) continue;

    for (const rawOpp of meta.roots.slice(0, 3)) {
      const oppArabic = extractArabicRootFromOpposite(rawOpp);
      const oppCanon = canonicalArabicRoot(oppArabic);
      if (!oppCanon) continue;
      const rightSlug = slugByCanonicalArabic.get(oppCanon);
      if (!rightSlug || rightSlug === left.slug) continue;
      const right = rootBySlug.get(rightSlug);
      if (!right) continue;

      const pairKey = [left.slug, right.slug].sort().join('::');
      if (seenPairs.has(pairKey)) continue;
      seenPairs.add(pairKey);

      mesaniPairs.push({
        id: pairKey,
        left: {
          slug: left.slug,
          root: left.root,
          root_latin: left.root_latin,
          concept_name: left.concept_name,
          unified_core_mechanism: left.unified_core_mechanism,
          total_occurrences: left.total_occurrences,
        },
        right: {
          slug: right.slug,
          root: right.root,
          root_latin: right.root_latin,
          concept_name: right.concept_name,
          unified_core_mechanism: right.unified_core_mechanism,
          total_occurrences: right.total_occurrences,
        },
        key_ayahs: meta.key_ayahs.slice(0, 4),
        reverse_stress_test: meta.reverse_stress_test,
      });
    }
  }

  mesaniPairs.sort(
    (a, b) =>
      b.left.total_occurrences +
      b.right.total_occurrences -
      (a.left.total_occurrences + a.right.total_occurrences)
  );

  // 9. Parse Phase 2 Meal index & full surah details (auto-scales for all future surahs!)
  let mealMeta: MealIndexMeta = {
    title: "Tabula Rasa v3.0 — Kur'an Meali",
    version: 'v1.1',
    completed_surahs_count: 0,
    completed_ayahs_count: 0,
    total_surahs: 114,
    total_ayahs: 6236,
  };
  const mealSurahSummaries: MealSurahSummary[] = [];
  const mealSurahDetails = new Map<number, MealSurahDetail>();
  const mealAyahByRef = new Map<string, MealAyahEntry>();
  const mealSearchIndex: IndexedMealAyah[] = [];
  let mealGlossary: PhraseGlossaryData | null = null;

  if (phraseGlossaryRaw.trim()) {
    try {
      mealGlossary = parsePhraseGlossary(JSON.parse(phraseGlossaryRaw), (arabicRoot) => {
        const canon = canonicalArabicRoot(arabicRoot);
        return canon ? (slugByCanonicalArabic.get(canon) ?? null) : null;
      });
    } catch {
      mealGlossary = null;
    }
  }

  if (mealIndexRaw.trim()) {
    try {
      const idxJson = JSON.parse(mealIndexRaw) as {
        meta?: Partial<MealIndexMeta>;
        surahs?: Record<string, Partial<MealSurahSummary>>;
      };
      if (idxJson.meta) {
        mealMeta = {
          title: idxJson.meta.title ?? mealMeta.title,
          version: idxJson.meta.version ?? mealMeta.version,
          completed_surahs_count: Number(idxJson.meta.completed_surahs_count ?? 0),
          completed_ayahs_count: Number(idxJson.meta.completed_ayahs_count ?? 0),
          total_surahs: Number(idxJson.meta.total_surahs ?? 114),
          total_ayahs: Number(idxJson.meta.total_ayahs ?? 6236),
          updated_at: idxJson.meta.updated_at,
        };
      }
      if (idxJson.surahs && typeof idxJson.surahs === 'object') {
        for (const s of Object.values(idxJson.surahs)) {
          if (!s || typeof s.surah !== 'number') continue;
          mealSurahSummaries.push({
            surah: s.surah,
            name: String(s.name ?? SURAH_NAMES[s.surah] ?? `Sure ${s.surah}`),
            arabic_name: String(s.arabic_name ?? ''),
            ayah_count: Number(s.ayah_count ?? 0),
            unique_roots_count: Number(s.unique_roots_count ?? 0),
            mesani_blocks_count: Number(s.mesani_blocks_count ?? 0),
            has_audit_notes: Boolean(s.has_audit_notes ?? true),
            status: String(s.status ?? 'locked'),
          });
        }
        mealSurahSummaries.sort((a, b) => a.surah - b.surah);
      }
    } catch {
      // Ignore malformed meal index
    }
  }

  if (parsedQuranMeal?.surahs && typeof parsedQuranMeal.surahs === 'object') {
    const summaryBySurah = new Map<number, MealSurahSummary>();
    for (const s of mealSurahSummaries) {
      summaryBySurah.set(s.surah, s);
    }

    const sortedEntries = Object.entries(parsedQuranMeal.surahs).sort(
      (a, b) => Number(a[1]?.meta?.surah ?? a[0]) - Number(b[1]?.meta?.surah ?? b[0])
    );

    for (const [surahKey, sObj] of sortedEntries) {
      const surahNum = Number(sObj?.meta?.surah ?? surahKey);
      if (!Number.isFinite(surahNum)) continue;

      const surahName = String(sObj.meta?.name ?? SURAH_NAMES[surahNum] ?? `Sure ${surahNum}`);
      const rawRev = typeof sObj.meta?.revelation === 'string' ? sObj.meta.revelation.trim() : '';
      const revelation = rawRev === 'Mekke' ? 'Mekkî' : rawRev || undefined;
      const version = String(sObj.meta?.version ?? mealMeta.version);
      const auditSummary =
        typeof sObj.meta?.audit_summary === 'string' && sObj.meta.audit_summary.trim()
          ? sObj.meta.audit_summary.trim()
          : undefined;

      const summaryEntry = summaryBySurah.get(surahNum);
      if (summaryEntry) {
        summaryEntry.revelation = revelation;
        summaryEntry.version = version;
      }

      const resolvedAyahs: MealAyahEntry[] = (sObj.ayahs ?? []).map((a) => {
        const rootsAr = Array.isArray(a.roots_arabic) ? a.roots_arabic : [];
        const resolvedRoots: MealResolvedRoot[] = rootsAr.map((r) => {
          const canon = canonicalArabicRoot(r);
          const matchedSlug = canon ? (slugByCanonicalArabic.get(canon) ?? null) : null;
          const summary = matchedSlug ? rootBySlug.get(matchedSlug) : null;
          return {
            root: r,
            slug: matchedSlug,
            root_latin: summary?.root_latin ?? '',
            concept_name: summary?.concept_name ?? r,
          };
        });

        const ref = a.ref || `${a.surah}:${a.ayah}`;
        const arabicUthmani = String(a.arabic_uthmani ?? '');
        const rasm = String(a.rasm ?? stripTashkeel(arabicUthmani));
        const mealTr = String(a.meal_turkish ?? '');

        const entry: MealAyahEntry = {
          surah: a.surah,
          ayah: a.ayah,
          ref,
          arabic_uthmani: arabicUthmani,
          rasm,
          roots_arabic: rootsAr,
          resolved_roots: resolvedRoots,
          meal_turkish: mealTr,
          council_notes: String(a.council_notes ?? ''),
          audit_stage_1: String(a.audit_stage_1 ?? ''),
          audit_stage_2: String(a.audit_stage_2 ?? ''),
        };
        mealAyahByRef.set(entry.ref, entry);
        mealSearchIndex.push({
          surah: a.surah,
          surah_name: surahName,
          ayah: a.ayah,
          ref,
          arabic_uthmani: arabicUthmani,
          rasm,
          meal_turkish: mealTr,
          roots_arabic: rootsAr,
          search_blob: normalizeSearchText(
            `${ref} ${surahName} ${mealTr} ${arabicUthmani} ${rasm} ${rootsAr.join(' ')}`
          ),
        });
        return entry;
      });

      const hurufStats = computeSurahHurufMuqattaatStats(surahNum, resolvedAyahs);

      const normalizedBlocks = Array.isArray(sObj.mesani_blocks)
        ? sObj.mesani_blocks.map((raw, idx) => {
            const b = raw as Record<string, unknown>;
            const blockRange = String(b.block ?? b.ayah_range ?? b.range ?? `#${idx + 1}`).trim();
            const themeText = String(b.theme ?? b.summary ?? '').trim();
            const titleText = typeof b.title === 'string' && b.title.trim() ? b.title.trim() : undefined;
            const blockId = typeof b.block_id === 'string' && b.block_id.trim() ? b.block_id.trim() : undefined;
            return {
              block: blockRange,
              theme: themeText,
              ...(titleText ? { title: titleText } : {}),
              ...(blockId ? { block_id: blockId } : {}),
            };
          })
        : [];

      mealSurahDetails.set(surahNum, {
        surah: surahNum,
        name: surahName,
        arabic_name: String(sObj.meta?.arabic_name ?? ''),
        revelation,
        version,
        audit_summary: auditSummary,
        ayah_count: Number(sObj.meta?.ayah_count ?? resolvedAyahs.length),
        unique_roots_count: Number(sObj.meta?.unique_roots_count ?? 0),
        mesani_blocks: normalizedBlocks,
        huruf_muqattaat: hurufStats,
        ayahs: resolvedAyahs,
      });
    }
  }

  // Enrich each Hurûf-u Mukattaa combination with exact per-surah letter counts
  if (particles.huruf_muqattaat) {
    for (const combo of particles.huruf_muqattaat.combinations) {
      const breakdowns: HurufComboSurahBreakdown[] = [];
      for (const ref of combo.refs) {
        const sNum = Number.parseInt(ref.split(':')[0] ?? '0', 10);
        const detail = mealSurahDetails.get(sNum);
        const entry = detail?.huruf_muqattaat?.entries.find((e) => e.ref === ref);
        if (detail && detail.huruf_muqattaat && entry) {
          breakdowns.push({
            surah: sNum,
            surah_name: detail.name,
            ref,
            letters: entry.letters,
            letters_total: entry.opening_letters_total,
            total_surah_letters: detail.huruf_muqattaat.total_surah_letters,
            share_pct: entry.opening_letters_share_pct,
          });
        }
      }
      combo.surah_breakdowns = breakdowns;
    }
  }

  // Hydrate every Mesânî pair and rootless/particles layer entry with canonical Phase 2 Meal examples
  const lookupMealExample = (ref: string): KeyAyahMealExample | null => {
    const mealText = mealAyahByRef.get(ref)?.meal_turkish || turkishByRef.get(ref);
    if (!mealText) return null;
    const surahNum = Number.parseInt(ref.split(':')[0] ?? '0', 10);
    return {
      ref,
      surah_name: SURAH_NAMES[surahNum] ?? `Sure ${surahNum}`,
      meal_turkish: mealText,
    };
  };

  for (const prep of particles.prepositions) {
    prep.anchor_ayah_meals = extractAyahMealExamples(prep.anchor_ayahs, lookupMealExample, 4);
  }
  for (const rule of particles.furuk_rules) {
    rule.anchor_ayah_meals = extractAyahMealExamples(rule.anchor_ayahs ?? [], lookupMealExample, 4);
  }
  for (const pn of particles.proper_names) {
    pn.anchor_ayah_meals = extractAyahMealExamples([pn.core_meaning], lookupMealExample, 2);
  }

  for (const pair of mesaniPairs) {
    const fromKeyAyahs = extractAyahMealExamples(pair.key_ayahs, lookupMealExample, 1)[0] ?? null;
    if (fromKeyAyahs) {
      pair.key_ayah_example = fromKeyAyahs;
    } else {
      const leftRecs = ayahsBySlug.get(pair.left.slug) ?? [];
      const rightRecs = ayahsBySlug.get(pair.right.slug) ?? [];
      const firstShared = findSharedAyahEntries(leftRecs, rightRecs, 1).items[0];
      pair.key_ayah_example = firstShared ? lookupMealExample(firstShared.ayah_ref) : null;
    }
  }

  // Build universal multi-tier search documents for all 1,642 roots
  const stageMetaBySlug = new Map<string, { concept_label: string; rationale: string }>();
  for (const st of stages) {
    for (const item of st.roots) {
      if (item.slug && !stageMetaBySlug.has(item.slug)) {
        stageMetaBySlug.set(item.slug, {
          concept_label: item.concept_label,
          rationale: item.rationale,
        });
      }
    }
  }

  const rootSearchDocs: RootSearchDocument[] = roots.map((summary) => {
    const spec = specBySlug.get(summary.slug);
    const stageMeta = stageMetaBySlug.get(summary.slug);
    return buildRootSearchDocument({
      summary,
      rawLocked: rawLockedBySlug.get(summary.slug),
      buckwalter: spec?.buckwalter,
      specKeywords: spec?.keywords,
      stageConceptLabel: stageMeta?.concept_label,
      stageRationale: stageMeta?.rationale,
      morphologyLemmas: lemmasBySlug.get(summary.slug),
      glossary: mealGlossary,
    });
  });

  // Load Tafsir surah profiles and build exact chronological first-revelation root index
  const tefsirProfiles = new Map<number, TefsirSurahProfileData>();
  if (tefsirProfilesRaw.trim()) {
    try {
      const parsed = JSON.parse(tefsirProfilesRaw) as {
        profiles?: Record<string, TefsirSurahProfileData>;
      };
      for (const [k, prof] of Object.entries(parsed.profiles ?? {})) {
        const sNum = Number.parseInt(k, 10);
        if (Number.isInteger(sNum) && prof) {
          tefsirProfiles.set(sNum, prof);
        }
      }
    } catch {
      // Ignore malformed profile file
    }
  }

  const firstRevelationByRoot = new Map<string, FirstRevelationRootInfo>();
  for (let idxRev = 0; idxRev < REVELATION_SURAH_ORDER.length; idxRev++) {
    const sNum = REVELATION_SURAH_ORDER[idxRev];
    const revRank = idxRev + 1;
    const detail = mealSurahDetails.get(sNum);
    if (!detail) continue;
    for (const ayah of detail.ayahs) {
      for (const rawRoot of ayah.roots_arabic || []) {
        const canon = canonicalArabicRoot(rawRoot);
        if (!canon || firstRevelationByRoot.has(canon)) continue;
        firstRevelationByRoot.set(canon, {
          rootCanon: canon,
          rootArabic: rawRoot,
          surah: sNum,
          ayah: ayah.ayah,
          ref: ayah.ref,
          surahName: detail.name || SURAH_NAMES[sNum] || `Sure ${sNum}`,
          revelationRank: revRank,
        });
      }
    }
  }

  const tefsirRules = parseTefsirRulesMarkdown(tefsirPromptRaw);
  const tefsirCache = new Map<string, TefsirSurahDetail>();

  return {
    totalLockedRoots: roots.length,
    roots,
    rootSearchDocs,
    rootBySlug,
    rawLockedBySlug,
    slugByCanonicalArabic,
    stages,
    particles,
    mesaniPairs,
    ayahRecords,
    ayahByRef,
    ayahsBySlug,
    morphSegmentsByRef,
    uthmaniByRef,
    turkishByRef,
    mealMeta,
    mealSurahSummaries,
    mealSurahDetails,
    mealAyahByRef,
    mealSearchIndex,
    mealGlossary,
    tefsirProfiles,
    firstRevelationByRoot,
    tefsirCache,
    tefsirRules,
    latestCoveragePct,
  };
}

let cachedCorpusStamp = '';
let lastMtimeCheckAt = 0;

async function computeCorpusWatchStamp(): Promise<string> {
  const parts: string[] = [];
  const mealStat = await fs.stat(path.join(MEAL_DIR, 'quran_meal.json')).catch(() => null);
  parts.push(`meal:${mealStat?.mtimeMs ?? 0}`);

  const surahFiles = await fs.readdir(MEAL_SURAHS_DIR).catch(() => [] as string[]);
  let maxSurahMtime = 0;
  for (const f of surahFiles) {
    if (!f.endsWith('.json')) continue;
    const st = await fs.stat(path.join(MEAL_SURAHS_DIR, f)).catch(() => null);
    if (st && st.mtimeMs > maxSurahMtime) maxSurahMtime = st.mtimeMs;
  }
  parts.push(`surahs:${maxSurahMtime}`);

  const noteFiles = await fs.readdir(SPECIAL_NOTES_DIR).catch(() => [] as string[]);
  let maxNoteMtime = 0;
  let noteCount = 0;
  for (const f of noteFiles) {
    if (!/^\d{3}\.json$/.test(f)) continue;
    noteCount += 1;
    const st = await fs.stat(path.join(SPECIAL_NOTES_DIR, f)).catch(() => null);
    if (st && st.mtimeMs > maxNoteMtime) maxNoteMtime = st.mtimeMs;
  }
  parts.push(`notes:${noteCount}:${maxNoteMtime}`);
  return parts.join('|');
}

export async function getCorpusIndex(): Promise<CorpusIndex> {
  const now = Date.now();
  if (cachedIndexPromise && now - lastMtimeCheckAt > 2000) {
    lastMtimeCheckAt = now;
    try {
      const stamp = await computeCorpusWatchStamp();
      if (cachedCorpusStamp && stamp !== cachedCorpusStamp) {
        cachedIndexPromise = null;
      }
      cachedCorpusStamp = stamp;
    } catch {
      // Ignore stat errors and keep existing cache
    }
  }

  if (!cachedIndexPromise) {
    try {
      cachedCorpusStamp = await computeCorpusWatchStamp();
      lastMtimeCheckAt = Date.now();
    } catch {
      // Ignore stat errors
    }
    cachedIndexPromise = buildCorpusIndex();
  }
  return cachedIndexPromise;
}

export async function getOverview(): Promise<CorpusOverview> {
  const idx = await getCorpusIndex();
  const featuredSlugs = [
    'kufr_kfr',
    'sukr_skr',
    'iman_amn',
    'salat_slw',
    'sucud_sjd',
    'hak_hakikat_hqq',
  ];
  const featured = featuredSlugs
    .map((s) => idx.rootBySlug.get(s))
    .filter((r): r is RootSummary => Boolean(r));

  return {
    total_locked_roots: idx.totalLockedRoots,
    indexed_concept_files: idx.roots.length,
    total_ayah_occurrences: idx.ayahRecords.length,
    total_stages: idx.stages.length,
    latest_coverage_pct: idx.latestCoveragePct,
    full_surahs_count: 114,
    meal_completed_surahs: idx.mealMeta.completed_surahs_count,
    meal_completed_ayahs: idx.mealMeta.completed_ayahs_count,
    total_quran_ayahs: idx.mealMeta.total_ayahs || 6236,
    rootless_layer_counts: {
      prepositions: idx.particles.prepositions.length,
      logical_particles: idx.particles.furuk_rules.length,
      rootless_concepts: idx.particles.rootless_concepts.length,
      proper_names: idx.particles.proper_names.length,
      huruf_muqattaat: idx.particles.huruf_muqattaat?.unique_combinations ?? 0,
    },
    featured_roots: featured.length > 0 ? featured : idx.roots.slice(0, 6),
  };
}

export async function getMealOverview(): Promise<MealOverviewResponse> {
  const idx = await getCorpusIndex();
  return {
    meta: idx.mealMeta,
    surahs: idx.mealSurahSummaries,
  };
}

export async function getMealSurah(surahNumber: number): Promise<MealSurahDetail | null> {
  const idx = await getCorpusIndex();
  return idx.mealSurahDetails.get(surahNumber) ?? null;
}

export async function getMealGlossary(): Promise<PhraseGlossaryData | null> {
  const idx = await getCorpusIndex();
  return idx.mealGlossary;
}

export async function getMealAyahsByRefs(refs: string[]): Promise<KeyAyahMealExample[]> {
  const idx = await getCorpusIndex();
  const lookupMealExample = (ref: string): KeyAyahMealExample | null => {
    const mealText = idx.mealAyahByRef.get(ref)?.meal_turkish || idx.turkishByRef.get(ref);
    if (!mealText) return null;
    const surahNum = Number.parseInt(ref.split(':')[0] ?? '0', 10);
    return {
      ref,
      surah_name: SURAH_NAMES[surahNum] ?? `Sure ${surahNum}`,
      meal_turkish: mealText,
    };
  };
  return extractAyahMealExamples(refs, lookupMealExample, 30);
}

export async function searchMealAyahs(
  q: string,
  limit = 40
): Promise<{ items: MealSearchHit[]; total: number }> {
  const idx = await getCorpusIndex();
  const trimmed = q.trim();
  const safeLimit = Math.min(Math.max(limit, 1), 100);

  if (!trimmed) {
    const sampleRefs = ['1:1', '14:1', '14:7', '18:29', '36:1', '55:1', '76:3', '112:1'];
    const hits: MealSearchHit[] = [];
    for (const ref of sampleRefs) {
      const m = idx.mealSearchIndex.find((item) => item.ref === ref);
      if (m) {
        const { search_blob: _ignored, ...rest } = m;
        hits.push(rest);
      }
    }
    return { items: hits, total: hits.length };
  }

  const refMatch = trimmed.match(/^(\d{1,3})\s*:\s*(\d{1,3})$/);
  if (refMatch) {
    const ref = `${Number(refMatch[1])}:${Number(refMatch[2])}`;
    const exact = idx.mealSearchIndex.filter((item) => item.ref === ref);
    return {
      items: exact.slice(0, safeLimit).map(({ search_blob: _ignored, ...rest }) => rest),
      total: exact.length,
    };
  }

  const qNorm = normalizeSearchText(trimmed);
  const matched = idx.mealSearchIndex.filter((item) => item.search_blob.includes(qNorm));
  return {
    items: matched.slice(0, safeLimit).map(({ search_blob: _ignored, ...rest }) => rest),
    total: matched.length,
  };
}

export async function queryRoots(params: {
  q?: string;
  stage?: string;
  sort?: RootSortKey;
  page?: number;
  limit?: number;
}) {
  const idx = await getCorpusIndex();
  const filtered = searchAndSortRootDocs(
    idx.rootSearchDocs,
    params.q ?? '',
    params.stage ?? 'all',
    params.sort ?? 'rank'
  );
  const limit = Math.min(Math.max(params.limit ?? 30, 1), 100);
  const page = Math.max(params.page ?? 1, 1);
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * limit;

  return {
    items: filtered.slice(start, start + limit),
    total,
    page: safePage,
    limit,
    total_pages: totalPages,
  };
}

export async function getRootDossier(
  slug: string,
  options?: { ayahQuery?: string; surah?: number | null; page?: number; limit?: number }
): Promise<RootDossier | null> {
  const idx = await getCorpusIndex();
  const summary = idx.rootBySlug.get(slug);
  const data = idx.rawLockedBySlug.get(slug);
  if (!summary || !data) return null;

  const mesaniRaw = (data.mesani_opposite ?? {}) as {
    roots?: unknown;
    key_ayahs?: unknown;
    reverse_stress_test?: unknown;
  };
  const oppStrings = Array.isArray(mesaniRaw.roots)
    ? mesaniRaw.roots.map((r) => String(r))
    : [];

  const resolvedOpposites: ResolvedOppositeLink[] = oppStrings.map((raw) => {
    const extracted = extractArabicRootFromOpposite(raw);
    const canon = canonicalArabicRoot(extracted);
    const matchedSlug = canon ? (idx.slugByCanonicalArabic.get(canon) ?? null) : null;
    const matchedSummary = matchedSlug ? idx.rootBySlug.get(matchedSlug) : null;
    return {
      raw,
      rootArabic: extracted || raw.split(' ')[0],
      slug: matchedSlug !== slug ? matchedSlug : null,
      conceptName: matchedSummary?.concept_name ?? null,
    };
  });

  const semiticRaw = (data.semitic_cognates ?? {}) as Record<string, unknown>;
  const semiticCognates: Record<string, string> = {};
  for (const [k, v] of Object.entries(semiticRaw)) {
    if (v !== null && v !== undefined && String(v).trim().length > 0) {
      semiticCognates[k] = typeof v === 'string' ? v.trim() : JSON.stringify(v);
    }
  }

  const allCompact = idx.ayahsBySlug.get(slug) ?? [];
  const qNorm = normalizeSearchText(options?.ayahQuery ?? '');
  const surahFilter = options?.surah ?? null;

  const filteredCompact = allCompact.filter((occ) => {
    if (surahFilter && occ.surah !== surahFilter) return false;
    if (!qNorm) return true;
    const blob = normalizeSearchText(
      `${occ.ayah_ref} ${occ.surah_name} ${occ.target_word_rasm} ${occ.target_word_uthmani} ${occ.ayah_text_turkish_tabula_rasa_full} ${occ.contextual_meaning} ${occ.target_word_literal_irab}`
    );
    return blob.includes(qNorm);
  });

  const limit = Math.min(Math.max(options?.limit ?? 20, 1), 100);
  const page = Math.max(options?.page ?? 1, 1);
  const start = (page - 1) * limit;
  const pageSlice: AyahOccurrence[] = filteredCompact.slice(start, start + limit).map((rec) => {
    const mealEntry = idx.mealAyahByRef.get(rec.ayah_ref);
    const trFull = mealEntry?.meal_turkish || rec.ayah_text_turkish_tabula_rasa_full;
    return {
      surah: rec.surah,
      ayah: rec.ayah,
      surah_name: rec.surah_name,
      ayah_ref: rec.ayah_ref,
      word_position: rec.word_position,
      target_word_uthmani: rec.target_word_uthmani,
      target_word_rasm: rec.target_word_rasm,
      target_word_literal_irab: rec.target_word_literal_irab,
      context_snippet_arabic: extractContextSnippet(rec.ayah_text_arabic_full, rec.word_position - 1),
      context_snippet_turkish_tabula_rasa: trFull,
      morphology: {
        lemma: rec.lemma,
        pos: rec.pos,
        features: rec.features,
      },
      ayah_text_arabic_full: rec.ayah_text_arabic_full,
      ayah_text_turkish_tabula_rasa_full: trFull,
      contextual_meaning: rec.contextual_meaning,
    };
  });

  const rawKeyAyahs = Array.isArray(mesaniRaw.key_ayahs) ? mesaniRaw.key_ayahs : [];
  const keyAyahsList = rawKeyAyahs.map((a) => normalizeRawAnchorRefText(a)).filter(Boolean);
  const rawAnchorAyahs = Array.isArray(data.anchor_ayahs) ? data.anchor_ayahs : [];
  const anchorAyahsList = rawAnchorAyahs.map((a) => normalizeRawAnchorRefText(a)).filter(Boolean);
  const lookupMealExample = (ref: string): KeyAyahMealExample | null => {
    const mealText = idx.mealAyahByRef.get(ref)?.meal_turkish || idx.turkishByRef.get(ref);
    if (!mealText) return null;
    const surahNum = Number.parseInt(ref.split(':')[0] ?? '0', 10);
    return {
      ref,
      surah_name: SURAH_NAMES[surahNum] ?? `Sure ${surahNum}`,
      meal_turkish: mealText,
    };
  };

  return {
    ...summary,
    dictionary_arbitration: (data.dictionary_arbitration ?? {}) as RootDossier['dictionary_arbitration'],
    semitic_cognates: semiticCognates,
    mesani_opposite: {
      roots: oppStrings,
      key_ayahs: keyAyahsList,
      key_ayah_meals: extractAyahMealExamples(rawKeyAyahs, lookupMealExample, 10),
      reverse_stress_test: String(mesaniRaw.reverse_stress_test ?? '').trim(),
    },
    resolved_opposites: resolvedOpposites,
    same_ayah_furuk: (data.same_ayah_furuk ?? {}) as RootDossier['same_ayah_furuk'],
    anchor_ayahs: anchorAyahsList,
    anchor_ayah_meals: extractAyahMealExamples(rawAnchorAyahs, lookupMealExample, 10),
    grammar_rules: normalizeGrammarRules(data.grammar_and_branch_rules),
    derivatives_list: normalizeDerivatives(data.derivatives),
    ayah_occurrences_total: filteredCompact.length,
    ayah_occurrences: pageSlice,
  };
}

export async function queryMesaniPairs(q = '', page = 1, limit = 24) {
  const idx = await getCorpusIndex();
  const qNorm = normalizeSearchText(q);
  const qCompact = qNorm.replace(/\s+/g, '');

  const filtered = qNorm
    ? idx.mesaniPairs.filter((pair) => {
        const blob = normalizeSearchText(
          `${pair.left.root} ${pair.left.root_latin} ${pair.left.concept_name} ${pair.right.root} ${pair.right.root_latin} ${pair.right.concept_name} ${pair.key_ayahs.join(' ')} ${pair.key_ayah_example?.ref ?? ''} ${pair.key_ayah_example?.meal_turkish ?? ''}`
        );
        return (
          blob.includes(qNorm) ||
          canonicalArabicRoot(pair.left.root).includes(qCompact) ||
          canonicalArabicRoot(pair.right.root).includes(qCompact)
        );
      })
    : idx.mesaniPairs;

  const safeLimit = Math.min(Math.max(limit, 1), 60);
  const totalPages = Math.max(1, Math.ceil(filtered.length / safeLimit));
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const start = (safePage - 1) * safeLimit;

  return {
    items: filtered.slice(start, start + safeLimit),
    total: filtered.length,
    page: safePage,
    total_pages: totalPages,
  };
}

export async function searchAyahs(
  q: string,
  limit = 40
): Promise<{ items: AyahSearchHit[]; total: number }> {
  const idx = await getCorpusIndex();
  const trimmed = q.trim();
  if (!trimmed) {
    const defaults = ['1:1', '76:3', '2:152', '57:20', '2:255'];
    const hits: AyahSearchHit[] = [];
    for (const ref of defaults) {
      const list = idx.ayahByRef.get(ref);
      if (list) hits.push(...list.slice(0, 4).map(stripSearchBlob));
    }
    return { items: hits.slice(0, limit), total: hits.length };
  }

  const refMatch = trimmed.match(/^(\d{1,3})\s*:\s*(\d{1,3})$/);
  if (refMatch) {
    const ref = `${Number(refMatch[1])}:${Number(refMatch[2])}`;
    const exact = idx.ayahByRef.get(ref) ?? [];
    return {
      items: exact.slice(0, limit).map(stripSearchBlob),
      total: exact.length,
    };
  }

  const qNorm = normalizeSearchText(trimmed);
  const matches: CompactAyahRecord[] = [];
  for (const rec of idx.ayahRecords) {
    if (rec.search_blob.includes(qNorm)) {
      matches.push(rec);
    }
  }

  return {
    items: matches.slice(0, limit).map(stripSearchBlob),
    total: matches.length,
  };
}

function stripSearchBlob(rec: CompactAyahRecord): AyahSearchHit {
  const { search_blob: _ignored, word_position: _pos, features: _feat, ...rest } = rec;
  return rest;
}

const SUGGESTED_WORKBENCH_REFS: Array<{ ref: string; label: string }> = [
  { ref: '1:1', label: 'Fâtiha 1:1 · Türkçe Meal' },
  { ref: '14:1', label: 'İbrâhîm 14:1 · Karanlıklardan Aydınlığa' },
  { ref: '76:3', label: 'İnsân 76:3 · Şâkir ↔ Kefûr' },
  { ref: '112:1', label: 'İhlâs 112:1 · Biricik Olan Allah' },
  { ref: '18:29', label: 'Kehf 18:29 · Hak & Özgür İrade' },
  { ref: '2:152', label: 'Bakara 2:152 · Zikir & Şükür' },
  { ref: '91:7', label: 'Şems 91:7 · Nefs & Tesviye' },
];

export async function getAyahWorkbench(rawRef: string): Promise<AyahWorkbenchData | null> {
  const idx = await getCorpusIndex();
  const cleaned = rawRef.trim();
  const match = cleaned.match(/(\d{1,3})\s*:\s*(\d{1,3})/);
  const ref = match ? `${Number(match[1])}:${Number(match[2])}` : '76:3';

  const uthmaniEntry = idx.uthmaniByRef.get(ref);
  const records = idx.ayahByRef.get(ref) ?? [];
  if (!uthmaniEntry && records.length === 0) return null;

  const surah = uthmaniEntry?.surah ?? records[0].surah;
  const ayah = uthmaniEntry?.ayah ?? records[0].ayah;
  const surahName = SURAH_NAMES[surah] ?? `Sure ${surah}`;
  const arabicFull = uthmaniEntry
    ? stripSurahBasmala(surah, ayah, uthmaniEntry.text)
    : records[0].ayah_text_arabic_full;
  const mealEntry = idx.mealAyahByRef.get(ref);
  const turkishFull =
    mealEntry?.meal_turkish ||
    idx.turkishByRef.get(ref) ||
    records[0]?.ayah_text_turkish_tabula_rasa_full ||
    '';

  const wordMatches: AyahWordMatch[] = records.map((rec) => {
    const summary = idx.rootBySlug.get(rec.slug);
    return {
      slug: rec.slug,
      root: rec.root,
      root_latin: rec.root_latin,
      concept_name: rec.concept_name,
      physical_core: summary?.physical_core ?? '',
      unified_core_mechanism: summary?.unified_core_mechanism ?? '',
      opposite_roots: summary?.opposite_roots ?? [],
      word_position: rec.word_position,
      target_word_uthmani: rec.target_word_uthmani,
      target_word_rasm: rec.target_word_rasm,
      target_word_literal_irab: rec.target_word_literal_irab,
      contextual_meaning: rec.contextual_meaning,
      lemma: rec.lemma,
      pos: rec.pos,
    };
  });

  const rawTokens = alignAyahWords(arabicFull, wordMatches);
  const rasmWords = (mealEntry?.rasm || '')
    .split(/\s+/)
    .map((w: string) => w.trim())
    .filter(Boolean);
  const ayahMorphMap = idx.morphSegmentsByRef.get(ref);
  const wordInfos = buildMealWordInfos(rawTokens, rasmWords, idx.particles, ayahMorphMap);

  // Enrich Hurûf-u Mukattaa word info cards with exact surah letter counts
  const surahDetail = idx.mealSurahDetails.get(surah);
  const hurufEntry = surahDetail?.huruf_muqattaat?.entries.find((e) => e.ref === ref);
  if (surahDetail && hurufEntry) {
    const summaryLine = formatHurufEntrySummary(hurufEntry, surahDetail.name);
    for (const w of wordInfos) {
      if (w.kind === 'muqattaat') {
        w.detail_note = w.detail_note ? `${summaryLine} ${w.detail_note}` : summaryLine;
      }
    }
  }

  const tokens = rawTokens.map((tok, i) => ({
    ...tok,
    word_info: tok.isPauseMark ? null : (wordInfos[i] ?? null),
  }));

  const seen = new Set<string>();
  const matchedRoots: AyahWordMatch[] = [];
  for (const wm of [...wordMatches].sort((a, b) => a.word_position - b.word_position)) {
    const key = `${wm.word_position}:${wm.slug}`;
    if (!seen.has(key)) {
      seen.add(key);
      matchedRoots.push(wm);
    }
  }

  return {
    ayah_ref: ref,
    surah,
    ayah,
    surah_name: surahName,
    ayah_text_arabic_full: arabicFull,
    ayah_text_turkish_tabula_rasa_full: turkishFull,
    meal_turkish: mealEntry?.meal_turkish ?? null,
    meal_audit_stage_1: mealEntry?.audit_stage_1 ?? null,
    meal_audit_stage_2: mealEntry?.audit_stage_2 ?? null,
    meal_council_notes: mealEntry?.council_notes ?? null,
    tokens,
    matched_roots: matchedRoots,
    suggested_refs: SUGGESTED_WORKBENCH_REFS,
  };
}

export async function getMealAyahWords(
  rawRef: string
): Promise<{ ref: string; words: MealWordInfo[] } | null> {
  const idx = await getCorpusIndex();
  const cleaned = rawRef.trim();
  const match = cleaned.match(/^(\d{1,3})\s*:\s*(\d{1,3})$/);
  if (!match) return null;
  const ref = `${Number(match[1])}:${Number(match[2])}`;

  const mealEntry = idx.mealAyahByRef.get(ref);
  const uthmaniEntry = idx.uthmaniByRef.get(ref);
  const records = idx.ayahByRef.get(ref) ?? [];
  if (!mealEntry && !uthmaniEntry && records.length === 0) return null;

  const surah = mealEntry?.surah ?? uthmaniEntry?.surah ?? records[0].surah;
  const ayah = mealEntry?.ayah ?? uthmaniEntry?.ayah ?? records[0].ayah;
  const arabicFull =
    mealEntry?.arabic_uthmani ||
    (uthmaniEntry ? stripSurahBasmala(surah, ayah, uthmaniEntry.text) : '') ||
    records[0]?.ayah_text_arabic_full ||
    '';

  const rasmWords = (mealEntry?.rasm || '')
    .split(/\s+/)
    .map((w: string) => w.trim())
    .filter(Boolean);

  const wordMatches: AyahWordMatch[] = records.map((rec) => {
    const summary = idx.rootBySlug.get(rec.slug);
    return {
      slug: rec.slug,
      root: rec.root,
      root_latin: rec.root_latin,
      concept_name: rec.concept_name,
      physical_core: summary?.physical_core ?? '',
      unified_core_mechanism: summary?.unified_core_mechanism ?? '',
      opposite_roots: summary?.opposite_roots ?? [],
      word_position: rec.word_position,
      target_word_uthmani: rec.target_word_uthmani,
      target_word_rasm: rec.target_word_rasm,
      target_word_literal_irab: rec.target_word_literal_irab,
      contextual_meaning: rec.contextual_meaning,
      lemma: rec.lemma,
      pos: rec.pos,
    };
  });

  const tokens = alignAyahWords(arabicFull, wordMatches);
  const ayahMorphMap = idx.morphSegmentsByRef.get(ref);
  const words = buildMealWordInfos(tokens, rasmWords, idx.particles, ayahMorphMap);

  // Enrich Hurûf-u Mukattaa word info cards with exact surah letter counts
  const surahDetail = idx.mealSurahDetails.get(surah);
  const hurufEntry = surahDetail?.huruf_muqattaat?.entries.find((e) => e.ref === ref);
  if (surahDetail && hurufEntry) {
    const summaryLine = formatHurufEntrySummary(hurufEntry, surahDetail.name);
    for (const w of words) {
      if (w.kind === 'muqattaat') {
        w.detail_note = w.detail_note ? `${summaryLine} ${w.detail_note}` : summaryLine;
      }
    }
  }

  return { ref, words };
}

export async function compareRoots(
  leftSlug: string,
  rightSlug: string
): Promise<RootComparisonData | null> {
  const idx = await getCorpusIndex();
  const [left, right] = await Promise.all([
    getRootDossier(leftSlug, { page: 1, limit: 8 }),
    getRootDossier(rightSlug, { page: 1, limit: 8 }),
  ]);
  if (!left || !right) return null;

  const leftRecords = idx.ayahsBySlug.get(leftSlug) ?? [];
  const rightRecords = idx.ayahsBySlug.get(rightSlug) ?? [];
  const shared = findSharedAyahEntries(leftRecords, rightRecords, 25);

  const isMesaniPair =
    left.resolved_opposites.some((o) => o.slug === right.slug) ||
    right.resolved_opposites.some((o) => o.slug === left.slug);

  return {
    left,
    right,
    is_mesani_pair: isMesaniPair,
    shared_ayahs: shared.items,
    shared_ayahs_total: shared.total,
  };
}

export async function getRootConceptGraph(slug: string): Promise<ConceptGraphData | null> {
  const idx = await getCorpusIndex();
  const dossier = await getRootDossier(slug, { page: 1, limit: 5 });
  if (!dossier) return null;

  const center: ConceptGraphNode = {
    slug: dossier.slug,
    root: dossier.root,
    root_latin: dossier.root_latin,
    concept_name: dossier.concept_name,
    total_occurrences: dossier.total_occurrences,
    unified_core_mechanism: dossier.unified_core_mechanism,
    relation: 'center',
    relation_note: 'Odak kavram',
  };

  const addedSlugs = new Set<string>([dossier.slug]);
  const nodes: ConceptGraphNode[] = [];

  for (const opp of dossier.resolved_opposites) {
    if (!opp.slug || addedSlugs.has(opp.slug)) continue;
    const summary = idx.rootBySlug.get(opp.slug);
    if (!summary) continue;
    addedSlugs.add(summary.slug);
    nodes.push({
      slug: summary.slug,
      root: summary.root,
      root_latin: summary.root_latin,
      concept_name: summary.concept_name,
      total_occurrences: summary.total_occurrences,
      unified_core_mechanism: summary.unified_core_mechanism,
      relation: 'mesani',
      relation_note: opp.raw.slice(0, 120),
    });
    if (nodes.filter((n) => n.relation === 'mesani').length >= 4) break;
  }

  if (nodes.filter((n) => n.relation === 'mesani').length < 3) {
    for (const pair of idx.mesaniPairs) {
      const other =
        pair.left.slug === dossier.slug
          ? pair.right
          : pair.right.slug === dossier.slug
            ? pair.left
            : null;
      if (!other || addedSlugs.has(other.slug)) continue;
      const summary = idx.rootBySlug.get(other.slug);
      if (!summary) continue;
      addedSlugs.add(summary.slug);
      nodes.push({
        slug: summary.slug,
        root: summary.root,
        root_latin: summary.root_latin,
        concept_name: summary.concept_name,
        total_occurrences: summary.total_occurrences,
        unified_core_mechanism: summary.unified_core_mechanism,
        relation: 'mesani',
        relation_note: 'Çift Yönlü Mesânî zıttı',
      });
      if (nodes.filter((n) => n.relation === 'mesani').length >= 4) break;
    }
  }

  const furukCandidates: Array<{ raw: string; note: string }> = [];
  if (Array.isArray(dossier.same_ayah_furuk.paired_concepts)) {
    for (const item of dossier.same_ayah_furuk.paired_concepts) {
      furukCandidates.push({ raw: String(item), note: String(item) });
    }
  }
  if (dossier.same_ayah_furuk.term_comparisons) {
    for (const [term, desc] of Object.entries(dossier.same_ayah_furuk.term_comparisons)) {
      furukCandidates.push({ raw: `${term} ${desc}`, note: `${term}: ${desc}` });
    }
  }

  let furukAdded = 0;
  for (const cand of furukCandidates) {
    if (furukAdded >= 4) break;
    const arabicExtracted = extractArabicRootFromOpposite(cand.raw);
    const canon = canonicalArabicRoot(arabicExtracted);
    let matchedSlug = canon ? (idx.slugByCanonicalArabic.get(canon) ?? null) : null;

    if (!matchedSlug) {
      const firstWord = normalizeSearchText(cand.raw.split(/[:(/,\s]+/)[0] ?? '');
      if (firstWord.length >= 3) {
        const hit = idx.roots.find(
          (r) =>
            !addedSlugs.has(r.slug) &&
            normalizeSearchText(r.concept_name.split('(')[0]).includes(firstWord)
        );
        matchedSlug = hit?.slug ?? null;
      }
    }

    if (!matchedSlug || addedSlugs.has(matchedSlug)) continue;
    const summary = idx.rootBySlug.get(matchedSlug);
    if (!summary) continue;
    addedSlugs.add(summary.slug);
    furukAdded += 1;
    nodes.push({
      slug: summary.slug,
      root: summary.root,
      root_latin: summary.root_latin,
      concept_name: summary.concept_name,
      total_occurrences: summary.total_occurrences,
      unified_core_mechanism: summary.unified_core_mechanism,
      relation: 'furuk',
      relation_note: cand.note.slice(0, 140),
    });
  }

  const targetRightNodes = 5;
  const currentRight = nodes.filter((n) => n.relation !== 'mesani').length;
  if (currentRight < targetRightNodes) {
    const centerAyahs = idx.ayahsBySlug.get(dossier.slug) ?? [];
    const coCounts = new Map<string, number>();
    const seenRefs = new Set<string>();

    for (const rec of centerAyahs) {
      if (seenRefs.has(rec.ayah_ref)) continue;
      seenRefs.add(rec.ayah_ref);
      const peers = idx.ayahByRef.get(rec.ayah_ref) ?? [];
      const countedInAyah = new Set<string>();
      for (const peer of peers) {
        if (addedSlugs.has(peer.slug) || countedInAyah.has(peer.slug)) continue;
        if (
          peer.slug === 'ilah_allah_alh' ||
          peer.slug === 'ilah_allah_elh' ||
          peer.slug === 'kavl_qwl' ||
          peer.slug === 'kevn_kwn'
        ) {
          continue;
        }
        countedInAyah.add(peer.slug);
        coCounts.set(peer.slug, (coCounts.get(peer.slug) ?? 0) + 1);
      }
    }

    const sortedPeers = [...coCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, targetRightNodes - currentRight);

    for (const [peerSlug, sharedCount] of sortedPeers) {
      const summary = idx.rootBySlug.get(peerSlug);
      if (!summary) continue;
      addedSlugs.add(summary.slug);
      nodes.push({
        slug: summary.slug,
        root: summary.root,
        root_latin: summary.root_latin,
        concept_name: summary.concept_name,
        total_occurrences: summary.total_occurrences,
        unified_core_mechanism: summary.unified_core_mechanism,
        relation: 'cooccurrence',
        relation_note: `${sharedCount} ortak ayette birlikte geçer`,
      });
    }
  }

  return { center, nodes };
}

interface RawPathDefinition {
  id: string;
  title: string;
  subtitle: string;
  level_label: string;
  estimated_minutes: number;
  arabicRoots: string[];
}

const LEARNING_PATH_DEFINITIONS: RawPathDefinition[] = [
  {
    id: 'core-pillars',
    title: 'Temel Çekirdek Kökler',
    subtitle:
      'Kur’an kavram haritasının omurgasını kuran ve Mesânî dengesini en berrak gösteren 6 temel direk.',
    level_label: 'Başlangıç Rotası',
    estimated_minutes: 12,
    arabicRoots: ['ك-ف-ر', 'ش-ك-ر', 'أ-م-ن', 'ح-ق-ق', 'ه-د-ي', 'ض-ل-ل'],
  },
  {
    id: 'consciousness-intellect',
    title: 'Bilinç, Akıl ve İrade',
    subtitle:
      'Düşünme, ayırt etme, bilgi edinme ve insanın içsel sorumluluk mekanizmasını açıklayan kökler.',
    level_label: 'Orta Düzey',
    estimated_minutes: 15,
    arabicRoots: ['ع-ق-ل', 'ع-ل-م', 'ج-ه-ل', 'ن-ف-س', 'ق-ل-ب', 'ف-ك-ر'],
  },
  {
    id: 'orientation-worship',
    title: 'Yöneliş, Teslimiyet ve İrtibat',
    subtitle:
      'Ritüel kalıpların ötesinde fiziksel kökleriyle yönelme, ayakta tutma, teslimiyet ve bağ kurma.',
    level_label: 'Başlangıç Rotası',
    estimated_minutes: 14,
    arabicRoots: ['ص-ل-و', 'س-ج-د', 'ق-و-م', 'ع-ب-د', 'ذ-ك-ر', 'و-ق-ي'],
  },
  {
    id: 'justice-ethics',
    title: 'Adalet, Emek ve Toplumsal Denge',
    subtitle:
      'Ölçü, paylaşım, bilinçli eylem, zulüm ve toplumsal sözleşme ekseninde çalışan ahlak kökleri.',
    level_label: 'Orta Düzey',
    estimated_minutes: 16,
    arabicRoots: ['ع-د-ل', 'ظ-ل-م', 'ع-م-ل', 'ص-ل-ح', 'ف-س-د', 'ز-ك-و'],
  },
  {
    id: 'creation-nature',
    title: 'Yaratılış, Ölçü ve Evren Yasaları',
    subtitle:
      'Varoluşun ham maddesinden düzenine, ölçülü indirmeden doğadaki fiziksel çıpalara uzanan kökler.',
    level_label: 'Keşif Rotası',
    estimated_minutes: 15,
    arabicRoots: ['خ-ل-ق', 'ج-ع-ل', 'ن-ز-ل', 'ر-ح-م', 'ك-ت-ب', 'ق-د-ر'],
  },
];

export async function getLearningPaths(): Promise<LearningPath[]> {
  const idx = await getCorpusIndex();

  return LEARNING_PATH_DEFINITIONS.map((def) => {
    const items: LearningPathItem[] = [];
    for (const ar of def.arabicRoots) {
      const slug = idx.slugByCanonicalArabic.get(canonicalArabicRoot(ar));
      if (!slug) continue;
      const summary = idx.rootBySlug.get(slug);
      if (!summary) continue;
      items.push({
        slug: summary.slug,
        root: summary.root,
        root_latin: summary.root_latin,
        concept_name: summary.concept_name,
        physical_core: summary.physical_core,
        unified_core_mechanism: summary.unified_core_mechanism,
        opposite_roots: summary.opposite_roots,
        total_occurrences: summary.total_occurrences,
        unique_ayahs_count: summary.unique_ayahs_count,
      });
    }

    return {
      id: def.id,
      title: def.title,
      subtitle: def.subtitle,
      level_label: def.level_label,
      estimated_minutes: def.estimated_minutes,
      roots: items,
    };
  });
}

function buildTefsirRootRecord(
  idx: CorpusIndex,
  slug: string
): TefsirRootRecordInput | null {
  const summary = idx.rootBySlug.get(slug);
  if (!summary) return null;
  const raw = idx.rawLockedBySlug.get(slug) ?? {};
  const mesaniRaw =
    raw.mesani_opposite && typeof raw.mesani_opposite === 'object'
      ? (raw.mesani_opposite as { roots?: string[] })
      : {};
  const furukRaw =
    raw.same_ayah_furuk && typeof raw.same_ayah_furuk === 'object'
      ? (raw.same_ayah_furuk as {
          paired_concepts?: string[];
          mechanical_difference?: string;
        })
      : {};
  const anchorAyahs = Array.isArray(raw.anchor_ayahs)
    ? raw.anchor_ayahs.filter((x): x is string => typeof x === 'string')
    : [];

  return {
    summary,
    physicalCore: summary.physical_core || String(raw.physical_core ?? ''),
    unifiedCore: summary.unified_core_mechanism || String(raw.unified_core_mechanism ?? ''),
    anchorAyahs,
    oppositeRootsRaw: Array.isArray(mesaniRaw.roots)
      ? mesaniRaw.roots
      : summary.opposite_roots,
    furukPairedConcepts: Array.isArray(furukRaw.paired_concepts)
      ? furukRaw.paired_concepts
      : [],
    furukDifference:
      typeof furukRaw.mechanical_difference === 'string'
        ? furukRaw.mechanical_difference
        : '',
  };
}

function buildNeighborSurah(
  idx: CorpusIndex,
  surahNum: number | null
): TefsirNeighborSurah | null {
  if (!surahNum) return null;
  const prof = idx.tefsirProfiles.get(surahNum);
  const meal = idx.mealSurahDetails.get(surahNum);
  if (!prof && !meal) return null;
  const revRank = prof?.revelation_rank ?? getRevelationRank(surahNum);
  return {
    surah: surahNum,
    name: prof?.name ?? meal?.name ?? SURAH_NAMES[surahNum] ?? `Sure ${surahNum}`,
    arabic_name: prof?.arabic_name ?? meal?.arabic_name ?? '',
    mushaf_rank: surahNum,
    revelation_rank: revRank,
    ayah_count: prof?.ayah_count ?? meal?.ayah_count ?? 0,
    period: prof?.period ?? (revRank <= 86 ? 'Mekkî' : 'Medenî'),
  };
}

export async function getTefsirOverview(): Promise<TefsirOverviewResponse> {
  const idx = await getCorpusIndex();
  const surahs: TefsirSurahSummary[] = [];

  for (let sNum = 1; sNum <= 114; sNum++) {
    const prof = idx.tefsirProfiles.get(sNum);
    const meal = idx.mealSurahDetails.get(sNum);
    if (!prof || !meal) continue;
    surahs.push({
      surah: prof.surah,
      name: prof.name,
      arabic_name: prof.arabic_name,
      ayah_count: prof.ayah_count,
      unique_roots_count: prof.unique_roots_count,
      mushaf_rank: prof.mushaf_rank,
      revelation_rank: prof.revelation_rank,
      period: prof.period,
      nuzul_phase_id: prof.nuzul_phase_id,
      nuzul_phase_label: prof.nuzul_phase_label,
      mushaf_section_label: prof.mushaf_section_label,
      first_revelation_roots_count: prof.first_revelation_roots_count,
      ozet_sade: prof.ozet_sade,
    });
  }

  return {
    version: '1.0',
    constitution_file: 'TEFSIR_PROMPT.md',
    total_surahs: surahs.length,
    total_ayahs: idx.mealMeta.completed_ayahs_count || 6236,
    total_locked_roots: idx.totalLockedRoots,
    surahs,
  };
}

export async function getTefsirRules(): Promise<TefsirRulesDocument> {
  const idx = await getCorpusIndex();
  return idx.tefsirRules;
}

export async function getTefsirSurah(
  surahNum: number,
  mode: TefsirMode = 'mushaf'
): Promise<TefsirSurahDetail | null> {
  const idx = await getCorpusIndex();
  const cacheKey = `${surahNum}:${mode}`;
  const cached = idx.tefsirCache.get(cacheKey);
  if (cached) return cached;

  const profile = idx.tefsirProfiles.get(surahNum);
  const mealDetail = idx.mealSurahDetails.get(surahNum);
  if (!profile || !mealDetail) return null;

  const normalizedBlocks = normalizeMesaniBlocks(
    mealDetail.mesani_blocks,
    surahNum,
    mealDetail.ayahs.length,
    profile.ozet_sade
  );

  // Per-call lightweight caches for speed
  const rootRecordCache = new Map<string, TefsirRootRecordInput | null>();
  const occListCache = new Map<string, TefsirOccurrenceInput[]>();

  const getRootBySlug = (slug: string): TefsirRootRecordInput | null => {
    if (!rootRecordCache.has(slug)) {
      rootRecordCache.set(slug, buildTefsirRootRecord(idx, slug));
    }
    return rootRecordCache.get(slug) ?? null;
  };

  const getSlugByArabic = (rootArabic: string): string | null => {
    return idx.slugByCanonicalArabic.get(canonicalArabicRoot(rootArabic)) ?? null;
  };

  const getRootByArabic = (rootArabic: string): TefsirRootRecordInput | null => {
    const slug = getSlugByArabic(rootArabic);
    return slug ? getRootBySlug(slug) : null;
  };

  const getOccurrencesBySlug = (slug: string): TefsirOccurrenceInput[] => {
    let list = occListCache.get(slug);
    if (!list) {
      const rawList = idx.ayahsBySlug.get(slug) ?? [];
      list = rawList.map((o) => ({
        surah: o.surah,
        ayah: o.ayah,
        ref: o.ayah_ref,
        surahName: o.surah_name,
        wordPosition: o.word_position,
        targetWordUthmani: o.target_word_uthmani,
        literalIrab: o.target_word_literal_irab,
        contextualMeaning: o.contextual_meaning,
      }));
      occListCache.set(slug, list);
    }
    return list;
  };

  const getAyahOccurrencesForRef = (ref: string): Map<string, TefsirOccurrenceInput> => {
    const map = new Map<string, TefsirOccurrenceInput>();
    const list = idx.ayahByRef.get(ref) ?? [];
    for (const o of list) {
      const canon = canonicalArabicRoot(o.root);
      if (!canon || map.has(canon)) continue;
      map.set(canon, {
        surah: o.surah,
        ayah: o.ayah,
        ref: o.ayah_ref,
        surahName: o.surah_name,
        wordPosition: o.word_position,
        targetWordUthmani: o.target_word_uthmani,
        literalIrab: o.target_word_literal_irab,
        contextualMeaning: o.contextual_meaning,
      });
    }
    return map;
  };

  const getWordInfosForRef = (ref: string): MealWordInfo[] => {
    const mealAyah = idx.mealAyahByRef.get(ref);
    if (!mealAyah) return [];
    const recs = idx.ayahByRef.get(ref) ?? [];
    const wordMatches: AyahWordMatch[] = recs.map((r) => {
      const summary = idx.rootBySlug.get(r.slug);
      return {
        slug: r.slug,
        root: r.root,
        root_latin: r.root_latin,
        concept_name: r.concept_name,
        physical_core: summary?.physical_core ?? '',
        unified_core_mechanism: summary?.unified_core_mechanism ?? '',
        opposite_roots: summary?.opposite_roots ?? [],
        word_position: r.word_position,
        target_word_uthmani: r.target_word_uthmani,
        target_word_rasm: r.target_word_rasm,
        target_word_literal_irab: r.target_word_literal_irab,
        contextual_meaning: r.contextual_meaning,
        lemma: r.lemma,
        pos: r.pos,
      };
    });
    const tokens = alignAyahWords(mealAyah.arabic_uthmani, wordMatches);
    const rasmWords = (mealAyah.rasm || '')
      .split(/\s+/)
      .map((w: string) => w.trim())
      .filter(Boolean);
    return buildMealWordInfos(
      tokens,
      rasmWords,
      idx.particles,
      idx.morphSegmentsByRef.get(ref)
    );
  };

  const engineCtx = {
    profile,
    surahAyahs: mealDetail.ayahs,
    mesaniBlocks: normalizedBlocks,
    mode,
    surahHurufStats: mealDetail.huruf_muqattaat ?? null,
    getRootByArabic,
    getRootBySlug,
    getSlugByArabic,
    getFirstRevelation: (rootArabic: string) =>
      idx.firstRevelationByRoot.get(canonicalArabicRoot(rootArabic)) ?? null,
    getOccurrencesBySlug,
    getAyahOccurrencesForRef,
    getMealTurkishByRef: (ref: string) =>
      idx.mealAyahByRef.get(ref)?.meal_turkish ?? idx.turkishByRef.get(ref) ?? null,
    getWordInfosForRef,
  };

  const ayahs = mealDetail.ayahs.map((_a, i) => synthesizeAyahTefsir(i, engineCtx));

  const prevSurahNum =
    mode === 'revelation' ? profile.revelation_prev_surah : profile.mushaf_prev_surah;
  const nextSurahNum =
    mode === 'revelation' ? profile.revelation_next_surah : profile.mushaf_next_surah;

  const detail: TefsirSurahDetail = {
    mode,
    surah: profile.surah,
    name: profile.name,
    arabic_name: profile.arabic_name,
    ayah_count: profile.ayah_count,
    unique_roots_count: profile.unique_roots_count,
    mushaf_rank: profile.mushaf_rank,
    revelation_rank: profile.revelation_rank,
    period: profile.period,
    nuzul_phase_id: profile.nuzul_phase_id,
    nuzul_phase_label: profile.nuzul_phase_label,
    nuzul_phase_description: profile.nuzul_phase_description,
    mushaf_section_label: profile.mushaf_section_label,
    ozet_sade: profile.ozet_sade,
    active_intro_title:
      mode === 'revelation'
        ? 'İniş Sırasına Göre Sure Bağlamı'
        : 'Kitap Sırasına Göre Sure Bağlamı',
    active_intro: mode === 'revelation' ? profile.inis_giris : profile.standart_giris,
    alternate_intro_title:
      mode === 'revelation'
        ? 'Kitap Sırasına Göre Sure Bağlamı'
        : 'İniş Sırasına Göre Sure Bağlamı',
    alternate_intro: mode === 'revelation' ? profile.standart_giris : profile.inis_giris,
    temel_ilkeler: profile.temel_ilkeler,
    first_revelation_roots_count: profile.first_revelation_roots_count,
    first_revelation_root_samples: profile.first_revelation_root_samples.map((s) => ({
      ...s,
      slug: getSlugByArabic(s.root),
    })),
    signature_roots: profile.signature_roots.map((s) => ({
      ...s,
      slug: getSlugByArabic(s.root),
    })),
    mesani_blocks: normalizedBlocks,
    huruf_muqattaat: mealDetail.huruf_muqattaat ?? null,
    prev_surah: buildNeighborSurah(idx, prevSurahNum),
    next_surah: buildNeighborSurah(idx, nextSurahNum),
    ayahs,
  };

  idx.tefsirCache.set(cacheKey, detail);
  return detail;
}

export async function searchTefsir(
  query: string,
  mode: TefsirMode = 'mushaf',
  limit = 30
): Promise<{ total: number; items: TefsirSearchHit[] }> {
  const idx = await getCorpusIndex();
  const qNorm = normalizeSearchText(query);
  if (!qNorm) return { total: 0, items: [] };

  // Also match root concept names / mechanisms to surface relevant ayahs!
  const matchedRootCanons = new Set<string>();
  for (const r of idx.roots) {
    const hay = normalizeSearchText(
      `${r.concept_name} ${r.root} ${r.root_latin} ${r.physical_core} ${r.unified_core_mechanism}`
    );
    if (hay.includes(qNorm)) {
      matchedRootCanons.add(canonicalArabicRoot(r.root));
      if (matchedRootCanons.size >= 12) break;
    }
  }

  const isHurufQuery =
    qNorm.includes('huruf') ||
    qNorm.includes('mukatta') ||
    qNorm.includes('kesik harf') ||
    qNorm.includes('acilis harf');

  const matches: Array<{ score: number; hit: TefsirSearchHit }> = [];

  for (const entry of idx.mealSearchIndex) {
    const prof = idx.tefsirProfiles.get(entry.surah);
    const revRank = prof?.revelation_rank ?? getRevelationRank(entry.surah);
    const period: 'Mekkî' | 'Medenî' = prof?.period ?? (revRank <= 86 ? 'Mekkî' : 'Medenî');

    let score = 0;
    if (entry.ref === query.trim()) score += 120;
    if (entry.search_blob.includes(qNorm)) score += 60;
    const hitRoots = entry.roots_arabic.filter((r) =>
      matchedRootCanons.has(canonicalArabicRoot(r))
    );
    if (hitRoots.length > 0) score += 35 + hitRoots.length * 8;
    if (prof && normalizeSearchText(prof.ozet_sade).includes(qNorm) && entry.ayah === 1) {
      score += 25;
    }

    const hurufSpec = getHurufOpeningForRef(entry.ref);
    let hurufMatchLabel: string | null = null;
    if (hurufSpec) {
      const reading = hurufSpec.letters.map((l) => HURUF_LETTER_NAMES_TR[l] ?? l).join('-');
      const readingNorm = normalizeSearchText(reading);
      const readingSpaced = readingNorm.replace(/-/g, ' ');
      const readingJoined = readingNorm.replace(/[\s-]+/g, '');
      const qCompact = qNorm.replace(/[\s-]+/g, '');
      const matchesHurufReading =
        readingNorm.includes(qNorm) ||
        readingSpaced.includes(qNorm) ||
        (qCompact.length >= 3 && readingJoined.includes(qCompact));
      if (isHurufQuery || matchesHurufReading) {
        score += isHurufQuery ? 95 : 85;
        hurufMatchLabel = `Hurûf-u Mukattaa (${hurufSpec.arabic} · ${reading})`;
      }
    }

    const specialNote = getSpecialAyahCommentary(entry.ref);
    let specialMatchLabel: string | null = null;
    if (specialNote && normalizeSearchText(flattenSpecialCommentaryText(specialNote)).includes(qNorm)) {
      score += 80;
      specialMatchLabel = `Özel Açıklama: ${specialNote.title}`;
    }

    if (score === 0) continue;

    matches.push({
      score,
      hit: {
        surah: entry.surah,
        surah_name: entry.surah_name,
        ayah: entry.ayah,
        ref: entry.ref,
        revelation_rank: revRank,
        period,
        arabic_uthmani: entry.arabic_uthmani,
        meal_turkish: entry.meal_turkish,
        snippet: hurufMatchLabel
          ? `${hurufMatchLabel} — ${entry.meal_turkish}`
          : specialMatchLabel
            ? `${specialMatchLabel} — ${entry.meal_turkish}`
            : hitRoots.length > 0
              ? `Eşleşen çekirdek kökler: ${hitRoots.join(' · ')} — ${entry.meal_turkish}`
              : entry.meal_turkish,
        matched_roots: hitRoots,
      },
    });
  }

  matches.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (mode === 'revelation') {
      return a.hit.revelation_rank - b.hit.revelation_rank || a.hit.ayah - b.hit.ayah;
    }
    return a.hit.surah - b.hit.surah || a.hit.ayah - b.hit.ayah;
  });

  const safeLimit = Math.min(Math.max(limit, 1), 60);
  return {
    total: matches.length,
    items: matches.slice(0, safeLimit).map((m) => m.hit),
  };
}

