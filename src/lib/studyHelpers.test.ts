import test from 'node:test';
import assert from 'node:assert/strict';
import {
  alignAyahWords,
  buildFlashcards,
  computeConceptMapLayout,
  findSharedAyahEntries,
  getGlossaryEntry,
  isQuranicPauseMark,
} from './studyHelpers';
import type { AyahWordMatch } from '../types/corpus';

test('isQuranicPauseMark identifies Uthmani waqf marks without flagging Arabic words', () => {
  assert.equal(isQuranicPauseMark('ۖ'), true);
  assert.equal(isQuranicPauseMark('ۗ'), true);
  assert.equal(isQuranicPauseMark('شَاكِرًا'), false);
  assert.equal(isQuranicPauseMark('كَفُورًا'), false);
});

test('alignAyahWords maps root occurrences accurately even when pause marks exist', () => {
  const arabic = 'إِنَّا هَدَيْنَاهُ ۖ السَّبِيلَ إِمَّا شَاكِرًا وَإِمَّا كَفُورًا';
  const matches: AyahWordMatch[] = [
    {
      slug: 'hidayet_hdy',
      root: 'ه-د-ي',
      root_latin: 'H-D-Y',
      concept_name: 'Hidayet',
      physical_core: 'Öne geçip yol göstermek',
      unified_core_mechanism: 'Yol göstermek',
      opposite_roots: ['ض-ل-ل'],
      word_position: 2,
      target_word_uthmani: 'هَدَيْنَاهُ',
      target_word_rasm: 'هدينه',
      target_word_literal_irab: 'Fiil',
      contextual_meaning: 'Yolu gösterdik',
      lemma: 'هَدَى',
      pos: 'V',
    },
    {
      slug: 'sukr_skr',
      root: 'ش-ك-ر',
      root_latin: 'Ş-K-R',
      concept_name: 'Şükür',
      physical_core: 'Nimeti açığa vurmak',
      unified_core_mechanism: 'Açığa vurmak',
      opposite_roots: ['ك-ف-ر'],
      word_position: 5,
      target_word_uthmani: 'شَاكِرًا',
      target_word_rasm: 'شاكرا',
      target_word_literal_irab: 'İsm-i fail',
      contextual_meaning: 'Şükreden',
      lemma: 'شَاكِر',
      pos: 'N',
    },
    {
      slug: 'kufr_kfr',
      root: 'ك-ف-ر',
      root_latin: 'K-F-R',
      concept_name: 'Küfür',
      physical_core: 'Üzerini örtmek',
      unified_core_mechanism: 'Örtmek',
      opposite_roots: ['ش-ك-ر'],
      word_position: 7,
      target_word_uthmani: 'كَفُورًا',
      target_word_rasm: 'كفورا',
      target_word_literal_irab: 'Mübalaga',
      contextual_meaning: 'Örten',
      lemma: 'كَفُور',
      pos: 'N',
    },
  ];

  const aligned = alignAyahWords(arabic, matches);
  assert.equal(aligned.length, 8);
  assert.equal(aligned[1].match?.slug, 'hidayet_hdy');
  assert.equal(aligned[2].isPauseMark, true);
  assert.equal(aligned[2].match, null);
  assert.equal(aligned[5].match?.slug, 'sukr_skr');
  assert.equal(aligned[7].match?.slug, 'kufr_kfr');
});

test('findSharedAyahEntries intersects two root occurrence lists and sorts by surah/ayah', () => {
  const left = [
    {
      ayah_ref: '76:3',
      surah: 76,
      ayah: 3,
      surah_name: 'İnsân',
      ayah_text_arabic_full: '...',
      ayah_text_turkish_tabula_rasa_full: '...',
      target_word_uthmani: 'كَفُورًا',
      target_word_rasm: 'كفورا',
      target_word_literal_irab: 'Left irab',
    },
    {
      ayah_ref: '2:152',
      surah: 2,
      ayah: 152,
      surah_name: 'Bakara',
      ayah_text_arabic_full: '...',
      ayah_text_turkish_tabula_rasa_full: '...',
      target_word_uthmani: 'تَكْفُرُونِ',
      target_word_rasm: 'تكفرون',
      target_word_literal_irab: 'Left 2:152',
    },
  ];
  const right = [
    {
      ayah_ref: '2:152',
      surah: 2,
      ayah: 152,
      surah_name: 'Bakara',
      ayah_text_arabic_full: '...',
      ayah_text_turkish_tabula_rasa_full: '...',
      target_word_uthmani: 'اشْكُرُوا',
      target_word_rasm: 'اشكروا',
      target_word_literal_irab: 'Right 2:152',
    },
    {
      ayah_ref: '76:3',
      surah: 76,
      ayah: 3,
      surah_name: 'İnsân',
      ayah_text_arabic_full: '...',
      ayah_text_turkish_tabula_rasa_full: '...',
      target_word_uthmani: 'شَاكِرًا',
      target_word_rasm: 'شاكرا',
      target_word_literal_irab: 'Right 76:3',
    },
  ];

  const result = findSharedAyahEntries(left, right);
  assert.equal(result.total, 2);
  assert.equal(result.items[0].ayah_ref, '2:152');
  assert.equal(result.items[1].ayah_ref, '76:3');
  assert.equal(result.items[0].right_word_uthmani, 'اشْكُرُوا');
});

test('computeConceptMapLayout places Mesânî on left hemisphere and others on right hemisphere', () => {
  const layout = computeConceptMapLayout(3, 4, 760, 440);
  assert.equal(layout.center.x, 380);
  assert.equal(layout.center.y, 220);
  assert.equal(layout.mesaniPoints.length, 3);
  assert.equal(layout.otherPoints.length, 4);
  for (const pt of layout.mesaniPoints) {
    assert.ok(pt.x < layout.center.x, 'Mesânî nodes should lie left of center');
  }
  for (const pt of layout.otherPoints) {
    assert.ok(pt.x > layout.center.x, 'Furûk/co-occurring nodes should lie right of center');
  }
});

test('getGlossaryEntry and buildFlashcards return structured Turkish learning content', () => {
  const mesani = getGlossaryEntry('mesani');
  assert.ok(mesani?.term.includes('Mesânî'));
  const cards = buildFlashcards([
    {
      slug: 'kufr_kfr',
      root: 'ك-ف-ر',
      root_latin: 'K-F-R',
      concept_name: 'Küfür (Gerçeğin Üzerini Örtme)',
      physical_core: 'Tohumu toprakla örtmek',
      unified_core_mechanism: 'Gerçeğin üzerini bilinçli örtmek',
      opposite_roots: ['ش-ك-ر'],
      total_occurrences: 525,
      unique_ayahs_count: 465,
    },
  ]);
  assert.equal(cards.length, 1);
  assert.equal(cards[0].concept_short, 'Küfür');
  assert.equal(cards[0].opposite_preview, 'ش-ك-ر');
});
