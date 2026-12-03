import test from 'node:test';
import assert from 'node:assert/strict';
import {
  QURAN_KNOWLEDGE_CARDS,
  KNOWLEDGE_CATEGORIES,
  filterKnowledgeCards,
  paginateKnowledgeCards,
  getKnowledgeCategoryCounts,
  parseAyahRefParts,
  normalizeTurkishSearchText,
} from './quranKnowledgeCards';

test('QURAN_KNOWLEDGE_CARDS has 60 unique, well-formed full-Quran cards covering all 6 categories', () => {
  assert.equal(QURAN_KNOWLEDGE_CARDS.length, 60);

  const ids = new Set<string>();
  const surahsCovered = new Set<number>();
  for (const card of QURAN_KNOWLEDGE_CARDS) {
    assert.ok(card.id.length > 0);
    assert.equal(ids.has(card.id), false, `Duplicate card id: ${card.id}`);
    ids.add(card.id);

    assert.ok(card.question.endsWith('?'), `Question must end with ?: ${card.id}`);
    assert.ok(card.shortAnswer.length >= 15, `shortAnswer too short: ${card.id}`);
    assert.ok(card.answer.length >= 40, `answer too short: ${card.id}`);
    assert.ok(card.rootNote.length >= 20, `rootNote too short: ${card.id}`);
    assert.ok(card.ayahRefs.length >= 1, `Missing ayahRefs: ${card.id}`);
    assert.ok(card.roots.length >= 2, `Expected at least 2 linked roots: ${card.id}`);

    for (const ref of card.ayahRefs) {
      const parsed = parseAyahRefParts(ref);
      assert.ok(parsed !== null, `Invalid ayah ref ${ref} in ${card.id}`);
      surahsCovered.add(parsed.surah);
    }

    for (const root of card.roots) {
      assert.ok(root.arabic.length >= 3, `Invalid Arabic root in ${card.id}`);
      assert.ok(root.label.length >= 2, `Invalid root label in ${card.id}`);
      assert.ok(root.slug.length >= 3, `Invalid root slug in ${card.id}`);
    }
  }

  // Wide span from Fatiha (1) to Nas (114)
  assert.ok(surahsCovered.has(1), 'Should cover Surah 1 (Fatiha)');
  assert.ok(surahsCovered.has(12), 'Should cover Surah 12 (Yusuf)');
  assert.ok(surahsCovered.has(114), 'Should cover Surah 114 (Nas)');
  assert.ok(surahsCovered.size >= 35, `Expected broad Qur'an span, got ${surahsCovered.size} surahs`);

  const counts = getKnowledgeCategoryCounts(QURAN_KNOWLEDGE_CARDS);
  assert.equal(counts.all, 60);
  for (const meta of KNOWLEDGE_CATEGORIES) {
    if (meta.id !== 'all') {
      assert.equal(counts[meta.id], 10, `Expected 10 cards in category ${meta.id}`);
    }
  }
});

test('includes Yusuf brothers/stars and Ibrahim father Azer cards accurately', () => {
  const yusuf = QURAN_KNOWLEDGE_CARDS.find((c) => c.id === 'yusuf-kardes-yildiz');
  assert.ok(yusuf);
  assert.match(yusuf.shortAnswer, /11/);
  assert.match(yusuf.shortAnswer, /12/);
  assert.ok(yusuf.ayahRefs.includes('12:4'));

  const ibrahim = QURAN_KNOWLEDGE_CARDS.find((c) => c.id === 'ibrahim-babasi-azer');
  assert.ok(ibrahim);
  assert.match(ibrahim.shortAnswer, /Âzer/);
  assert.ok(ibrahim.ayahRefs.includes('6:74'));
});

test('filterKnowledgeCards handles Turkish diacritic-insensitive search and category filters', () => {
  const byAzer = filterKnowledgeCards(QURAN_KNOWLEDGE_CARDS, {
    category: 'all',
    query: 'azer',
  });
  assert.ok(byAzer.some((c) => c.id === 'ibrahim-babasi-azer'));

  const byYildiz = filterKnowledgeCards(QURAN_KNOWLEDGE_CARDS, {
    category: 'nebiler',
    query: 'YILDIZ',
  });
  assert.ok(byYildiz.some((c) => c.id === 'yusuf-kardes-yildiz'));
  assert.ok(byYildiz.every((c) => c.category === 'nebiler'));

  assert.equal(normalizeTurkishSearchText('İbrâhîm Âzer Yıldız'), 'ibrahim azer yildiz');
});

test('filterKnowledgeCards prioritizes activeSurah when browsing all cards and supports onlyActiveSurah', () => {
  const prioritized = filterKnowledgeCards(QURAN_KNOWLEDGE_CARDS, {
    category: 'all',
    query: '',
    activeSurah: 18,
  });
  assert.equal(prioritized.length, 60);
  assert.ok(prioritized[0].surahNumbers.includes(18));

  const onlySurah12 = filterKnowledgeCards(QURAN_KNOWLEDGE_CARDS, {
    category: 'all',
    query: '',
    activeSurah: 12,
    onlyActiveSurah: true,
  });
  assert.ok(onlySurah12.length >= 3);
  assert.ok(onlySurah12.every((c) => c.surahNumbers.includes(12)));
});

test('paginateKnowledgeCards slices pages cleanly and clamps out-of-range page numbers', () => {
  const page1 = paginateKnowledgeCards(QURAN_KNOWLEDGE_CARDS, 1, 6);
  assert.equal(page1.items.length, 6);
  assert.equal(page1.totalPages, 10);
  assert.equal(page1.page, 1);

  const clampedHigh = paginateKnowledgeCards(QURAN_KNOWLEDGE_CARDS, 99, 6);
  assert.equal(clampedHigh.page, 10);
  assert.equal(clampedHigh.items.length, 6);

  const clampedLow = paginateKnowledgeCards(QURAN_KNOWLEDGE_CARDS, -3, 6);
  assert.equal(clampedLow.page, 1);
});
