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

test('QURAN_KNOWLEDGE_CARDS has 109 unique, well-formed full-Quran cards covering all 8 categories', () => {
  assert.equal(QURAN_KNOWLEDGE_CARDS.length, 109);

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

    const refSurahs = new Set<number>();
    for (const ref of card.ayahRefs) {
      const parsed = parseAyahRefParts(ref);
      assert.ok(parsed !== null, `Invalid ayah ref ${ref} in ${card.id}`);
      surahsCovered.add(parsed.surah);
      refSurahs.add(parsed.surah);
    }

    // Bidirectional consistency between surahNumbers and ayahRefs
    const uniqueSurahNumbers = new Set(card.surahNumbers);
    assert.equal(
      uniqueSurahNumbers.size,
      card.surahNumbers.length,
      `Duplicate surahNumbers in ${card.id}`
    );
    for (const s of refSurahs) {
      assert.ok(
        uniqueSurahNumbers.has(s),
        `Surah ${s} referenced in ayahRefs but missing from surahNumbers in ${card.id}`
      );
    }
    for (const s of uniqueSurahNumbers) {
      assert.ok(
        refSurahs.has(s),
        `Surah ${s} listed in surahNumbers without a matching ayahRef in ${card.id}`
      );
    }

    for (const root of card.roots) {
      assert.ok(root.arabic.length >= 3, `Invalid Arabic root in ${card.id}`);
      assert.ok(root.label.length >= 2, `Invalid root label in ${card.id}`);
      assert.ok(root.slug.length >= 3, `Invalid root slug in ${card.id}`);
    }
  }

  // Broad coverage across the full Qur'an including major muhkam surahs
  for (const requiredSurah of [1, 2, 3, 4, 5, 6, 9, 12, 17, 23, 24, 42, 49, 60, 62, 65, 83, 107, 112, 114]) {
    assert.ok(surahsCovered.has(requiredSurah), `Should cover Surah ${requiredSurah}`);
  }
  assert.ok(surahsCovered.size >= 70, `Expected broad Qur'an span, got ${surahsCovered.size} surahs`);

  const counts = getKnowledgeCategoryCounts(QURAN_KNOWLEDGE_CARDS);
  assert.equal(counts.all, 109);
  assert.equal(counts.muhkem, 18);
  assert.equal(counts.ahlak, 18);
  assert.equal(counts.kavramlar, 13);
  for (const meta of KNOWLEDGE_CATEGORIES) {
    if (meta.id !== 'all' && meta.id !== 'muhkem' && meta.id !== 'ahlak' && meta.id !== 'kavramlar') {
      assert.equal(counts[meta.id], 12, `Expected 12 cards in category ${meta.id}`);
    }
  }
});

test('includes core muhkam rulings and foundational cards accurately', () => {
  const muhkem = QURAN_KNOWLEDGE_CARDS.find((c) => c.id === 'muhkem-mutesabih-ayrimi');
  assert.ok(muhkem);
  assert.equal(muhkem.category, 'muhkem');
  assert.ok(muhkem.ayahRefs.includes('3:7'));

  const ikrah = QURAN_KNOWLEDGE_CARDS.find((c) => c.id === 'dinde-zorlama-yoktur');
  assert.ok(ikrah);
  assert.ok(ikrah.ayahRefs.includes('2:256'));

  const abdest = QURAN_KNOWLEDGE_CARDS.find((c) => c.id === 'abdest-ve-teyemmum-farzlari');
  assert.ok(abdest);
  assert.ok(abdest.ayahRefs.includes('5:6'));

  const giybet = QURAN_KNOWLEDGE_CARDS.find((c) => c.id === 'zan-tecessus-giybet-yasagi');
  assert.ok(giybet);
  assert.equal(giybet.category, 'ahlak');
  assert.ok(giybet.ayahRefs.includes('49:12'));

  const yusuf = QURAN_KNOWLEDGE_CARDS.find((c) => c.id === 'yusuf-kardes-yildiz');
  assert.ok(yusuf);
  assert.match(yusuf.shortAnswer, /11/);
  assert.match(yusuf.shortAnswer, /12/);
  assert.ok(yusuf.ayahRefs.includes('12:4'));

  const ibrahim = QURAN_KNOWLEDGE_CARDS.find((c) => c.id === 'ibrahim-babasi-azer');
  assert.ok(ibrahim);
  assert.match(ibrahim.shortAnswer, /Âzer/);
  assert.ok(ibrahim.ayahRefs.includes('6:74'));

  const raina = QURAN_KNOWLEDGE_CARDS.find((c) => c.id === 'bakara-2-104-raina-unzurna');
  assert.ok(raina);
  assert.equal(raina.category, 'kavramlar');
  assert.deepEqual(raina.ayahRefs, ['2:104', '4:46']);
  assert.ok(raina.roots.some((r) => r.slug === 'rey'));
  assert.ok(raina.roots.some((r) => r.slug === 'nazar_intizar_nzr'));
});

test('filterKnowledgeCards handles Turkish diacritic-insensitive search and category filters', () => {
  const byAzer = filterKnowledgeCards(QURAN_KNOWLEDGE_CARDS, {
    category: 'all',
    query: 'azer',
  });
  assert.ok(byAzer.some((c) => c.id === 'ibrahim-babasi-azer'));

  const byAbdest = filterKnowledgeCards(QURAN_KNOWLEDGE_CARDS, {
    category: 'muhkem',
    query: 'teyemmüm',
  });
  assert.ok(byAbdest.some((c) => c.id === 'abdest-ve-teyemmum-farzlari'));
  assert.ok(byAbdest.every((c) => c.category === 'muhkem'));

  const byGiybet = filterKnowledgeCards(QURAN_KNOWLEDGE_CARDS, {
    category: 'ahlak',
    query: 'GIYBET',
  });
  assert.ok(byGiybet.some((c) => c.id === 'zan-tecessus-giybet-yasagi'));
  assert.ok(byGiybet.every((c) => c.category === 'ahlak'));

  const byYildiz = filterKnowledgeCards(QURAN_KNOWLEDGE_CARDS, {
    category: 'nebiler',
    query: 'YILDIZ',
  });
  assert.ok(byYildiz.some((c) => c.id === 'yusuf-kardes-yildiz'));
  assert.ok(byYildiz.every((c) => c.category === 'nebiler'));

  const byRaina = filterKnowledgeCards(QURAN_KNOWLEDGE_CARDS, {
    category: 'kavramlar',
    query: 'raina',
  });
  assert.ok(byRaina.some((c) => c.id === 'bakara-2-104-raina-unzurna'));

  assert.equal(normalizeTurkishSearchText('İbrâhîm Âzer Yıldız'), 'ibrahim azer yildiz');
});

test('filterKnowledgeCards prioritizes activeSurah when browsing all cards and supports onlyActiveSurah', () => {
  const prioritized = filterKnowledgeCards(QURAN_KNOWLEDGE_CARDS, {
    category: 'all',
    query: '',
    activeSurah: 5,
  });
  assert.equal(prioritized.length, 109);
  assert.ok(prioritized[0].surahNumbers.includes(5));

  const onlySurah4 = filterKnowledgeCards(QURAN_KNOWLEDGE_CARDS, {
    category: 'all',
    query: '',
    activeSurah: 4,
    onlyActiveSurah: true,
  });
  assert.ok(onlySurah4.length >= 5);
  assert.ok(onlySurah4.every((c) => c.surahNumbers.includes(4)));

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
  assert.equal(page1.totalPages, 19);
  assert.equal(page1.page, 1);

  const clampedHigh = paginateKnowledgeCards(QURAN_KNOWLEDGE_CARDS, 99, 6);
  assert.equal(clampedHigh.page, 19);
  assert.equal(clampedHigh.items.length, 1);

  const clampedLow = paginateKnowledgeCards(QURAN_KNOWLEDGE_CARDS, -3, 6);
  assert.equal(clampedLow.page, 1);
});

test('QURAN_KNOWLEDGE_CARDS uses sealed single-core meal quotes with zero traditional meal clichés', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const rawMeal = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), 'data', 'meal', 'quran_meal.json'), 'utf8')
  ) as { surahs: Record<string, { ayahs: Array<{ ayah: number; meal_turkish: string }> }> };
  const mealByRef = new Map<string, string>();
  for (const [surahNum, surahObj] of Object.entries(rawMeal.surahs)) {
    for (const a of surahObj.ayahs) {
      mealByRef.set(`${surahNum}:${a.ayah}`, a.meal_turkish);
    }
  }

  const forbiddenTraditionalQuotes = [
    'Namazın mı',
    'Yalnız sana kulluk eder',
    'Sizin dininiz size',
    'Dinde zorlama yoktur',
    'Yaratan Rabbinin adıyla oku',
    'Allah size kolaylık diler',
    'Kötülüğü en güzel olanla sav',
    'Ey iman edenler, sözleşmeleri',
    'Ey sağduyu sahipleri, kısasta',
    'Bana gerçekten zarar dokundu',
    'O hâlde Rabbinizin hangi nimetlerini',
    'Keşke Rabbime kimseyi ortak koşmasaydım',
  ];

  for (const card of QURAN_KNOWLEDGE_CARDS) {
    const combined = `${card.question} ${card.shortAnswer} ${card.answer}`;
    for (const forbidden of forbiddenTraditionalQuotes) {
      assert.equal(
        combined.includes(forbidden),
        false,
        `Traditional translation cliché "${forbidden}" found in card ${card.id}`
      );
    }
  }

  const expectedCoreQuotes: Array<{ cardId: string; ref: string; snippet: string }> = [
    {
      cardId: 'dinde-zorlama-yoktur',
      ref: '2:256',
      snippet: 'Yaşam düzeninde baskı yoktur; doğru olgunluk, azgın savrulmadan apaçık ayrılmıştır',
    },
    {
      cardId: 'medyen-suayb-ve-ticaret-ahlaki',
      ref: '11:87',
      snippet: 'Senin yöneliş ve sorumluluk bağın mı sana',
    },
    {
      cardId: 'fatiha-seb-ul-mesani',
      ref: '1:5',
      snippet: 'Yalnız sana gönülden boyun eğip emek sunarız; yalnız senden güç ile yardım dileriz.',
    },
    {
      cardId: 'asr-ve-kafirun-muhkem-ozet',
      ref: '109:6',
      snippet: 'Size kendi bağlılık yasanız, bana da kendi bağlılık yasam.',
    },
    {
      cardId: 'ilk-inen-bes-ayet-alak',
      ref: '96:1',
      snippet: 'Seni besleyip olgunlaştıran, ölçüyle var edenin adıyla oku!',
    },
    {
      cardId: 'bakara-2-104-raina-unzurna',
      ref: '2:104',
      snippet: 'Ey güvenle bağlananlar, "Raina!" demeyin; "Bizi gözet!" deyin ve dinleyin.',
    },
  ];

  for (const check of expectedCoreQuotes) {
    const card = QURAN_KNOWLEDGE_CARDS.find((c) => c.id === check.cardId);
    assert.ok(card, `Card ${check.cardId} must exist`);
    const canonicalMeal = mealByRef.get(check.ref) ?? '';
    assert.ok(
      canonicalMeal.includes(check.snippet),
      `Expected snippet must exist in sealed Phase 2 meal ${check.ref}`
    );
    const combined = `${card.shortAnswer} ${card.answer}`;
    assert.ok(
      combined.includes(check.snippet),
      `Card ${check.cardId} must quote sealed Phase 2 meal verbatim for ${check.ref}`
    );
  }
});
