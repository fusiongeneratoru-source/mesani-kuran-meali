import type {
  HurufComboSurahBreakdown,
  SurahHurufMuqattaatStats,
} from '../lib/hurufMuqattaatStats';

export interface DictionaryArbitration {
  ibn_faris?: string;
  lisan_al_arab?: string;
  ragib_mufredat?: string;
  arbitration_decision?: string;
  [key: string]: string | undefined;
}

export interface KeyAyahMealExample {
  ref: string;
  surah_name: string;
  meal_turkish: string;
}

export interface MesaniOpposite {
  roots?: string[];
  key_ayahs?: string[];
  key_ayah_meals?: KeyAyahMealExample[];
  reverse_stress_test?: string;
}

export interface ResolvedOppositeLink {
  raw: string;
  rootArabic: string;
  slug: string | null;
  conceptName: string | null;
}

export interface SameAyahFuruk {
  paired_concepts?: string[];
  mechanical_difference?: string;
  term_comparisons?: Record<string, string>;
}

export interface AyahMorphology {
  lemma?: string;
  pos?: string;
  features?: string;
}

export interface AyahOccurrence {
  surah: number;
  ayah: number;
  surah_name: string;
  ayah_ref: string;
  word_position: number;
  target_word_uthmani: string;
  target_word_rasm: string;
  target_word_literal_irab: string;
  context_snippet_arabic: string;
  context_snippet_turkish_tabula_rasa: string;
  morphology?: AyahMorphology;
  ayah_text_arabic_full: string;
  ayah_text_turkish_tabula_rasa_full: string;
  contextual_meaning: string;
}

export interface DerivativeItem {
  form: string;
  meaning: string;
}

export interface GrammarRuleEntry {
  label: string;
  detail: string;
}

export interface RootSummary {
  slug: string;
  root: string;
  root_latin: string;
  concept_name: string;
  rank: number;
  total_occurrences: number;
  unique_ayahs_count: number;
  unified_core_mechanism: string;
  physical_core: string;
  opposite_roots: string[];
  stage_id: string | null;
  stage_label: string | null;
  match_hint?: string;
}

export interface RootDossier extends RootSummary {
  dictionary_arbitration: DictionaryArbitration;
  semitic_cognates: Record<string, string>;
  mesani_opposite: MesaniOpposite;
  resolved_opposites: ResolvedOppositeLink[];
  same_ayah_furuk: SameAyahFuruk;
  anchor_ayahs: string[];
  anchor_ayah_meals?: KeyAyahMealExample[];
  grammar_rules: GrammarRuleEntry[];
  derivatives_list: DerivativeItem[];
  ayah_occurrences_total: number;
  ayah_occurrences: AyahOccurrence[];
}

export interface MesaniPair {
  id: string;
  left: {
    slug: string;
    root: string;
    root_latin: string;
    concept_name: string;
    unified_core_mechanism: string;
    total_occurrences: number;
  };
  right: {
    slug: string;
    root: string;
    root_latin: string;
    concept_name: string;
    unified_core_mechanism: string;
    total_occurrences: number;
  };
  key_ayahs: string[];
  key_ayah_example?: KeyAyahMealExample | null;
  reverse_stress_test: string;
}

export interface PrepositionEntry {
  arabic: string;
  latin?: string;
  core_vector: string;
  mechanical_function: string;
  anchor_ayahs: string[];
  anchor_ayah_meals?: KeyAyahMealExample[];
}

export interface ParticleFurukEntry {
  title: string;
  category?: string;
  corpus_lemmas?: string[];
  explanation: string;
  anchor_ayahs?: string[];
  anchor_ayah_meals?: KeyAyahMealExample[];
}

export interface RootlessConceptEntry {
  arabic: string;
  corpus_lemmas?: string[];
  occurrences: number;
  etymology: string;
  core_meaning: string;
}

export interface ProperNameEntry {
  arabic: string;
  corpus_lemmas: string[];
  occurrences: number;
  etymology: string;
  core_meaning: string;
  anchor_ayah_meals?: KeyAyahMealExample[];
}

export interface HurufMuqattaatCombo {
  arabic: string;
  corpus_lemmas: string[];
  occurrences: number;
  refs: string[];
  surah_breakdowns?: HurufComboSurahBreakdown[];
}

export interface HurufMuqattaatSection {
  total_occurrences: number;
  unique_combinations: number;
  surah_count: number;
  tabula_rasa_rule: string;
  combinations: HurufMuqattaatCombo[];
}

export interface ParticlesMapData {
  version?: string;
  prepositions: PrepositionEntry[];
  furuk_rules: ParticleFurukEntry[];
  rootless_concepts: RootlessConceptEntry[];
  proper_names: ProperNameEntry[];
  huruf_muqattaat: HurufMuqattaatSection | null;
}

export interface StageRootItem {
  stage_rank: number;
  global_rank: number | null;
  category: string;
  root_arabic: string;
  root_latin: string;
  buckwalter: string;
  frequency: number;
  unique_ayahs: number;
  concept_label: string;
  rationale: string;
  is_locked: boolean;
  sample_ayah: string;
  slug: string | null;
}

export interface StageInfo {
  id: string;
  label: string;
  package_title: string;
  target_count: number;
  locked_count: number;
  total_tokens_in_package: number;
  coverage_pct: number | null;
  roots: StageRootItem[];
}

export interface CorpusOverview {
  total_locked_roots: number;
  indexed_concept_files: number;
  total_ayah_occurrences: number;
  total_stages: number;
  latest_coverage_pct: number;
  full_surahs_count: number;
  meal_completed_surahs: number;
  meal_completed_ayahs: number;
  total_quran_ayahs: number;
  rootless_layer_counts: {
    prepositions: number;
    logical_particles: number;
    rootless_concepts: number;
    proper_names: number;
    huruf_muqattaat: number;
  };
  featured_roots: RootSummary[];
}

export interface MealIndexMeta {
  title: string;
  version: string;
  completed_surahs_count: number;
  completed_ayahs_count: number;
  total_surahs: number;
  total_ayahs: number;
  updated_at?: string;
}

export interface MealSurahSummary {
  surah: number;
  name: string;
  arabic_name: string;
  revelation?: string;
  version?: string;
  ayah_count: number;
  unique_roots_count: number;
  mesani_blocks_count: number;
  has_audit_notes: boolean;
  status: string;
}

export interface MealMesaniBlock {
  block: string;
  theme: string;
  title?: string;
  block_id?: string;
  ayah_range?: string;
  range?: string;
  summary?: string;
}

export interface MealResolvedRoot {
  root: string;
  slug: string | null;
  root_latin: string;
  concept_name: string;
}

export interface MealAyahEntry {
  surah: number;
  ayah: number;
  ref: string;
  arabic_uthmani: string;
  rasm: string;
  roots_arabic: string[];
  resolved_roots: MealResolvedRoot[];
  meal_turkish: string;
  council_notes: string;
  audit_stage_1: string;
  audit_stage_2: string;
}

export interface MealSurahDetail {
  surah: number;
  name: string;
  arabic_name: string;
  revelation?: string;
  version: string;
  audit_summary?: string;
  ayah_count: number;
  unique_roots_count: number;
  mesani_blocks: MealMesaniBlock[];
  huruf_muqattaat?: SurahHurufMuqattaatStats | null;
  ayahs: MealAyahEntry[];
}

export interface MealSearchHit {
  surah: number;
  surah_name: string;
  ayah: number;
  ref: string;
  arabic_uthmani: string;
  rasm: string;
  meal_turkish: string;
  roots_arabic: string[];
}

export interface PhraseGlossarySpecialTerm {
  term: string;
  arabic: string;
  root: string;
  policy: string;
  web_card_turkish: string;
  guard_rule?: string;
  guard_ayahs?: string[];
}

export interface PhraseGlossaryPhrase {
  arabic: string;
  turkish: string;
  anchor_ref: string;
  notes: string;
}

export interface PhraseGlossaryRootRule {
  root: string;
  canonical_turkish: string[];
  avoid: string[];
  anchor_refs: string[];
  slug: string | null;
}

export interface PhraseGlossaryData {
  title: string;
  version: string;
  description: string;
  special_terms: PhraseGlossarySpecialTerm[];
  phrases: PhraseGlossaryPhrase[];
  roots: PhraseGlossaryRootRule[];
}

export interface MealOverviewResponse {
  meta: MealIndexMeta;
  surahs: MealSurahSummary[];
}

export interface AyahSearchHit {
  slug: string;
  root: string;
  root_latin: string;
  concept_name: string;
  surah: number;
  ayah: number;
  surah_name: string;
  ayah_ref: string;
  target_word_uthmani: string;
  target_word_rasm: string;
  target_word_literal_irab: string;
  ayah_text_arabic_full: string;
  ayah_text_turkish_tabula_rasa_full: string;
  contextual_meaning: string;
  lemma: string;
  pos: string;
}

export interface QaSourceRoot {
  slug: string;
  root: string;
  root_latin: string;
  concept_name: string;
  total_occurrences: number;
}

export type QaExplanationLevel = 'plain' | 'summary' | 'academic';

export interface QaMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: QaSourceRoot[];
  level?: QaExplanationLevel;
  error?: boolean;
}

export interface AyahWordMatch {
  slug: string;
  root: string;
  root_latin: string;
  concept_name: string;
  physical_core: string;
  unified_core_mechanism: string;
  opposite_roots: string[];
  word_position: number;
  target_word_uthmani: string;
  target_word_rasm: string;
  target_word_literal_irab: string;
  contextual_meaning: string;
  lemma: string;
  pos: string;
}

export interface AyahWordToken {
  index: number;
  text: string;
  isPauseMark: boolean;
  match: AyahWordMatch | null;
}

export interface AyahWorkbenchData {
  ayah_ref: string;
  surah: number;
  ayah: number;
  surah_name: string;
  ayah_text_arabic_full: string;
  ayah_text_turkish_tabula_rasa_full: string;
  meal_turkish?: string | null;
  meal_audit_stage_1?: string | null;
  meal_audit_stage_2?: string | null;
  meal_council_notes?: string | null;
  tokens: AyahWordToken[];
  matched_roots: AyahWordMatch[];
  suggested_refs: Array<{ ref: string; label: string }>;
}

export interface SharedAyahEntry {
  ayah_ref: string;
  surah: number;
  ayah: number;
  surah_name: string;
  ayah_text_arabic_full: string;
  ayah_text_turkish_tabula_rasa_full: string;
  left_word_uthmani: string;
  left_word_rasm: string;
  left_irab: string;
  right_word_uthmani: string;
  right_word_rasm: string;
  right_irab: string;
}

export interface RootComparisonData {
  left: RootDossier;
  right: RootDossier;
  is_mesani_pair: boolean;
  shared_ayahs: SharedAyahEntry[];
  shared_ayahs_total: number;
}

export interface ConceptGraphNode {
  slug: string;
  root: string;
  root_latin: string;
  concept_name: string;
  total_occurrences: number;
  unified_core_mechanism: string;
  relation: 'center' | 'mesani' | 'furuk' | 'cooccurrence';
  relation_note: string;
}

export interface ConceptGraphData {
  center: ConceptGraphNode;
  nodes: ConceptGraphNode[];
}

export interface LearningPathItem {
  slug: string;
  root: string;
  root_latin: string;
  concept_name: string;
  physical_core: string;
  unified_core_mechanism: string;
  opposite_roots: string[];
  total_occurrences: number;
  unique_ayahs_count: number;
}

export interface LearningPath {
  id: string;
  title: string;
  subtitle: string;
  level_label: string;
  estimated_minutes: number;
  roots: LearningPathItem[];
}

