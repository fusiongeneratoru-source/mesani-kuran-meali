import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMealProgressPct,
  extractAyahMealExamples,
  filterMealSurahs,
  filterSurahAyahs,
  getAdjacentSurah,
  parsePhraseGlossary,
  resolveCanonicalMealTurkish,
} from './mealHelpers';
import type { MealAyahEntry, MealSurahSummary } from '../types/corpus';

const SAMPLE_SURAHS: MealSurahSummary[] = [
  {
    surah: 1,
    name: 'Fâtiha',
    arabic_name: 'الفاتحة',
    revelation: 'Mekkî',
    ayah_count: 7,
    unique_roots_count: 18,
    mesani_blocks_count: 2,
    has_audit_notes: true,
    status: 'completed',
  },
  {
    surah: 14,
    name: 'İbrâhîm',
    arabic_name: 'إبراهيم',
    revelation: 'Mekkî',
    ayah_count: 52,
    unique_roots_count: 225,
    mesani_blocks_count: 6,
    has_audit_notes: true,
    status: 'completed',
  },
  {
    surah: 36,
    name: 'Yâsîn',
    arabic_name: 'يس',
    revelation: 'Mekkî',
    ayah_count: 83,
    unique_roots_count: 240,
    mesani_blocks_count: 4,
    has_audit_notes: true,
    status: 'completed',
  },
];

test('calculateMealProgressPct computes accurate 1-decimal percentage within bounds', () => {
  assert.equal(calculateMealProgressPct(4493, 6236), 72);
  assert.equal(calculateMealProgressPct(7, 6236), 0.1);
  assert.equal(calculateMealProgressPct(0, 6236), 0);
  assert.equal(calculateMealProgressPct(7000, 6236), 100);
});

test('filterMealSurahs matches surah number, folded Turkish name, and Arabic name', () => {
  assert.equal(filterMealSurahs(SAMPLE_SURAHS, '14').length, 1);
  assert.equal(filterMealSurahs(SAMPLE_SURAHS, '14')[0].name, 'İbrâhîm');
  assert.equal(filterMealSurahs(SAMPLE_SURAHS, 'yasin')[0].surah, 36);
  assert.equal(filterMealSurahs(SAMPLE_SURAHS, 'الفاتحة')[0].surah, 1);
});

test('getAdjacentSurah navigates smoothly across non-contiguous surah numbers (1 <-> 14)', () => {
  assert.equal(getAdjacentSurah(SAMPLE_SURAHS, 1, 'prev'), null);
  assert.equal(getAdjacentSurah(SAMPLE_SURAHS, 1, 'next')?.surah, 14);
  assert.equal(getAdjacentSurah(SAMPLE_SURAHS, 14, 'prev')?.surah, 1);
  assert.equal(getAdjacentSurah(SAMPLE_SURAHS, 14, 'next')?.surah, 36);
  assert.equal(getAdjacentSurah(SAMPLE_SURAHS, 36, 'next'), null);
});

test('filterSurahAyahs filters by exact ayah number, ref, Turkish meal, or root', () => {
  const ayahs: MealAyahEntry[] = [
    {
      surah: 14,
      ayah: 1,
      ref: '14:1',
      arabic_uthmani: 'الٓر كِتَٰبٌ أَنزَلْنَٰهُ إِلَيْكَ',
      rasm: 'الر كتب أنزلنه إليك',
      roots_arabic: ['ك-ت-ب', 'ن-ز-ل'],
      resolved_roots: [
        { root: 'ك-ت-ب', slug: 'kitab_ktb', root_latin: 'K-T-B', concept_name: 'Kitâb' },
      ],
      meal_turkish: 'Elif-Lâm-Râ! Bu, karanlıklardan aydınlığa çıkaran yazılı yasadır.',
      council_notes: '',
      audit_stage_1: '',
      audit_stage_2: '',
    },
    {
      surah: 14,
      ayah: 7,
      ref: '14:7',
      arabic_uthmani: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
      rasm: 'لئن شكرتم لأزيدنكم',
      roots_arabic: ['ش-ك-ر', 'ز-ي-د'],
      resolved_roots: [
        { root: 'ش-ك-ر', slug: 'sukr_skr', root_latin: 'Ş-K-R', concept_name: 'Şükür' },
      ],
      meal_turkish: 'Eğer iyilik bilip değerlendirirseniz elbette size artırırım.',
      council_notes: '',
      audit_stage_1: '',
      audit_stage_2: '',
    },
  ];

  assert.equal(filterSurahAyahs(ayahs, '7')[0].ref, '14:7');
  assert.equal(filterSurahAyahs(ayahs, '14:1')[0].ayah, 1);
  assert.equal(filterSurahAyahs(ayahs, 'aydinliga')[0].ref, '14:1');
  assert.equal(filterSurahAyahs(ayahs, 'شكر')[0].ref, '14:7');
});

test('parsePhraseGlossary extracts special terms, locked phrases, and root rules cleanly', () => {
  const parsed = parsePhraseGlossary(
    {
      meta: { title: 'Arı Türkçe Hafıza', version: '1.1', description: 'Kilitli sözlük' },
      special_terms: {
        Allah: {
          arabic: 'ٱللَّهُ',
          root: 'أ-ل-ه',
          policy: 'Özel ad olarak korunur.',
          web_card_turkish: 'Tek gerçek varlığın özel adı.',
          pharaoh_and_false_ilah_guard: { key_ayahs: ['26:29', '28:38'], rule: 'Firavun kuralı' },
        },
      },
      phrases: {
        'بِسْمِ ٱللَّهِ': {
          turkish: "Allah'ın adıyla.",
          anchor_ref: '1:1',
          notes: 'بِـ dayanak vektörü',
        },
      },
      roots: {
        'أ-ل-ه': {
          canonical_turkish: ['Allah (özel ad)'],
          avoid: ['Tanrı'],
          anchor_refs: ['1:1', '114:3'],
        },
      },
    },
    (root) => (root === 'أ-ل-ه' ? 'ilah_allah_alh' : null)
  );

  assert.ok(parsed);
  assert.equal(parsed.special_terms.length, 1);
  assert.deepEqual(parsed.special_terms[0].guard_ayahs, ['26:29', '28:38']);
  assert.equal(parsed.phrases.length, 1);
  assert.equal(parsed.roots[0].slug, 'ilah_allah_alh');
  assert.deepEqual(parsed.roots[0].avoid, ['Tanrı']);

  const fromPurpose = parsePhraseGlossary({
    meta: { title: 'Hafıza', purpose: 'Sureler arası Arı Türkçe kilit sözlüğü' },
  });
  assert.equal(fromPurpose?.description, 'Sureler arası Arı Türkçe kilit sözlüğü');
});

test('resolveCanonicalMealTurkish resolves strictly from sealed Phase 2 single-core meal with zero fallback', () => {
  const phase2 = new Map<string, string>([
    ['76:3', 'Kuşkusuz biz ona yolu kılavuzlayıp gösterdik; ister iyilik bilip karşılık veren olsun, ister gerçeğin üstünü katıca örten!'],
  ]);

  assert.equal(
    resolveCanonicalMealTurkish('76:3', phase2),
    'Kuşkusuz biz ona yolu kılavuzlayıp gösterdik; ister iyilik bilip karşılık veren olsun, ister gerçeğin üstünü katıca örten!'
  );
  assert.equal(resolveCanonicalMealTurkish('1:1', phase2), '');
  assert.equal(resolveCanonicalMealTurkish('99:99', phase2), '');
});

test('extractAyahMealExamples extracts deduplicated refs from both strings and structured anchor objects', () => {
  const meals = new Map([
    ['76:3', { ref: '76:3', surah_name: 'İnsân', meal_turkish: 'Tabula Rasa 76:3' }],
    ['2:152', { ref: '2:152', surah_name: 'Bakara', meal_turkish: 'Tabula Rasa 2:152' }],
    ['49:13', { ref: '49:13', surah_name: 'Hucurât', meal_turkish: 'Tabula Rasa 49:13' }],
  ]);

  const examples = extractAyahMealExamples(
    [
      { ref: '49:13', role: 'Fiziksel çıpa', literal_meaning: 'eski not' },
      '76:3 (açıklama)',
      { ref: '76:3', role: 'tekrar' },
      { ref: '2:152' },
      '999:1',
    ],
    (ref) => meals.get(ref) ?? null,
    3
  );

  assert.equal(examples.length, 3);
  assert.deepEqual(
    examples.map((e) => e.ref),
    ['49:13', '76:3', '2:152']
  );
  assert.equal(examples[1].meal_turkish, 'Tabula Rasa 76:3');
});
