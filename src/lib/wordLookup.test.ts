import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMealWordInfos,
  normalizeArabicWordForLookup,
  resolveNonRootWord,
} from './wordLookup';
import type { AyahWordToken, ParticlesMapData } from '../types/corpus';

const SAMPLE_PARTICLES: ParticlesMapData = {
  prepositions: [
    {
      arabic: 'فِي',
      latin: 'fî',
      core_vector: 'İçinde bulunma ve zarfiyet vektörü.',
      mechanical_function: 'Bir alanın içini işaretler.',
      anchor_ayahs: ['2:2'],
    },
  ],
  furuk_rules: [],
  rootless_concepts: [],
  proper_names: [
    {
      arabic: 'مُوسَىٰ',
      corpus_lemmas: ['مُوسَى'],
      occurrences: 136,
      etymology: 'Eski Mısır / İbranice kökenli özel ad.',
      core_meaning: 'İsrailoğullarına gönderilen elçi Musa.',
    },
  ],
  huruf_muqattaat: {
    total_occurrences: 29,
    unique_combinations: 14,
    surah_count: 29,
    tabula_rasa_rule: 'Müteşâbih açılış harfleridir; spekülatif yorum yapılmadan korunur.',
    combinations: [
      { arabic: 'الٓمٓ', corpus_lemmas: ['الم'], occurrences: 6, refs: ['2:1', '3:1'] },
    ],
  },
};

test('normalizeArabicWordForLookup strips tashkeel and normalizes alef/ya/ta marbuta', () => {
  assert.equal(normalizeArabicWordForLookup('ٱلَّذِينَ'), 'الذين');
  assert.equal(normalizeArabicWordForLookup('مُوسَىٰ'), 'موسي');
  assert.equal(normalizeArabicWordForLookup('إِلَىٰ'), 'الي');
});

test('resolveNonRootWord resolves Huruf-u Muqattaat, proper names, prepositions, and functional words', () => {
  const alm = resolveNonRootWord('الٓمٓ', 'الم', 0, SAMPLE_PARTICLES);
  assert.equal(alm.kind, 'muqattaat');
  assert.ok(alm.short_meaning.includes('açılış harfleri'));

  const musa = resolveNonRootWord('مُوسَىٰ', 'موسي', 1, SAMPLE_PARTICLES);
  assert.equal(musa.kind, 'proper_name');
  assert.ok(musa.short_meaning.includes('Musa'));

  const fi = resolveNonRootWord('فِى', 'في', 2, SAMPLE_PARTICLES);
  assert.equal(fi.kind, 'particle');
  assert.ok(fi.short_meaning.includes('zarfiyet'));

  const ellezine = resolveNonRootWord('وَٱلَّذِينَ', 'وٱلذين', 3, SAMPLE_PARTICLES);
  assert.equal(ellezine.kind, 'functional');
  assert.ok(ellezine.short_meaning.includes('Çoğul ilgi zamiri'));

  const inna = resolveNonRootWord('إِنَّآ', 'إنا', 4, SAMPLE_PARTICLES);
  assert.equal(inna.kind, 'functional');
  assert.equal(inna.title, 'innâ (إنّا)');
  assert.ok(inna.short_meaning.includes('Kuşkusuz biz'));

  const ene = resolveNonRootWord('أَنَا۠', 'أنا', 5, SAMPLE_PARTICLES);
  assert.equal(ene.kind, 'functional');
  assert.equal(ene.title, 'ene (أنا)');
});

test('buildMealWordInfos combines locked root matches, particles, and pause marks cleanly', () => {
  const tokens: AyahWordToken[] = [
    {
      index: 0,
      text: 'ٱلْحَمْدُ',
      isPauseMark: false,
      match: {
        slug: 'hamd_hmd',
        root: 'ح-م-د',
        root_latin: 'H-M-D',
        concept_name: 'Hamd (Bilinçli Övgü)',
        physical_core: 'Değeri fark ederek övmek',
        unified_core_mechanism: 'Bilinçli takdir ve övgü yönelimi',
        opposite_roots: [],
        word_position: 1,
        target_word_uthmani: 'ٱلْحَمْدُ',
        target_word_rasm: 'ٱلحمد',
        target_word_literal_irab: 'Özne — tüm bilinçli övgü',
        contextual_meaning: 'Bütün bilinçli övgü',
        lemma: 'حَمْد',
        pos: 'N',
      },
    },
    { index: 1, text: 'لِلَّهِ', isPauseMark: false, match: null },
    { index: 2, text: 'ۖ', isPauseMark: true, match: null },
  ];

  const infos = buildMealWordInfos(tokens, ['ٱلحمد', 'لله'], SAMPLE_PARTICLES);
  assert.equal(infos.length, 3);
  assert.equal(infos[0].kind, 'root');
  assert.equal(infos[0].slug, 'hamd_hmd');
  assert.equal(infos[0].short_meaning, 'Bütün bilinçli övgü');
  assert.equal(infos[1].kind, 'functional');
  assert.ok(infos[1].short_meaning.includes("Allah'a"));
  assert.equal(infos[2].is_pause_mark, true);
});
