import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  MUSHAF_SURAH_ORDER,
  REVELATION_SURAH_ORDER,
  formatSurahOptionLabel,
  getOrderedSurahNumbers,
  getRevelationRank,
  parseStoredSurahOrder,
  sortMealSurahs,
} from './revelationOrder';
import { getNextNarrationStep, getPrevNarrationStep } from './audioNarration';
import { getAdjacentSurah } from './mealHelpers';

describe('revelationOrder', () => {
  it('contains an exact permutation of all 114 surahs with zero duplicates or gaps', () => {
    assert.equal(REVELATION_SURAH_ORDER.length, 114);
    assert.equal(MUSHAF_SURAH_ORDER.length, 114);

    const unique = new Set(REVELATION_SURAH_ORDER);
    assert.equal(unique.size, 114);
    for (let s = 1; s <= 114; s += 1) {
      assert.equal(unique.has(s), true, `Missing surah ${s} from REVELATION_SURAH_ORDER`);
    }
  });

  it('matches canonical Nüzûl landmarks (Alak #1, Kalem #2, Fâtiha #5, Bakara #87, Tevbe #113, Nasr #114)', () => {
    assert.equal(getRevelationRank(96), 1); // Alak
    assert.equal(getRevelationRank(68), 2); // Kalem
    assert.equal(getRevelationRank(73), 3); // Müzzemmil
    assert.equal(getRevelationRank(74), 4); // Müddessir
    assert.equal(getRevelationRank(1), 5);  // Fâtiha
    assert.equal(getRevelationRank(2), 87); // Bakara (first Medinan)
    assert.equal(getRevelationRank(9), 113); // Tevbe
    assert.equal(getRevelationRank(110), 114); // Nasr
  });

  it('sorts surahs cleanly in both mushaf (default) and revelation orders', () => {
    const sample = [
      { surah: 1, name: 'Fâtiha', ayah_count: 7, arabic_name: 'الفاتحة', completed: true, unique_roots_count: 18, version: '1', mesani_blocks_count: 2, has_audit_notes: true, status: 'sealed' },
      { surah: 96, name: 'Alak', ayah_count: 19, arabic_name: 'العلق', completed: true, unique_roots_count: 30, version: '1', mesani_blocks_count: 2, has_audit_notes: true, status: 'sealed' },
      { surah: 68, name: 'Kalem', ayah_count: 52, arabic_name: 'القلم', completed: true, unique_roots_count: 80, version: '1', mesani_blocks_count: 3, has_audit_notes: true, status: 'sealed' },
      { surah: 110, name: 'Nasr', ayah_count: 3, arabic_name: 'النصر', completed: true, unique_roots_count: 12, version: '1', mesani_blocks_count: 1, has_audit_notes: true, status: 'sealed' },
    ];

    const byMushaf = sortMealSurahs(sample, 'mushaf');
    assert.deepEqual(byMushaf.map((s) => s.surah), [1, 68, 96, 110]);

    const byRevelation = sortMealSurahs(sample, 'revelation');
    assert.deepEqual(byRevelation.map((s) => s.surah), [96, 68, 1, 110]);

    // Adjacent navigation follows the ordered array cleanly
    assert.equal(getAdjacentSurah(byRevelation, 96, 'prev'), null);
    assert.equal(getAdjacentSurah(byRevelation, 96, 'next')?.surah, 68);
    assert.equal(getAdjacentSurah(byRevelation, 68, 'prev')?.surah, 96);
    assert.equal(getAdjacentSurah(byRevelation, 110, 'next'), null);
  });

  it('defaults stored preference to mushaf and formats dropdown labels clearly', () => {
    assert.equal(parseStoredSurahOrder(null), 'mushaf');
    assert.equal(parseStoredSurahOrder(''), 'mushaf');
    assert.equal(parseStoredSurahOrder('invalid'), 'mushaf');
    assert.equal(parseStoredSurahOrder('revelation'), 'revelation');

    const alak = { surah: 96, name: 'Alak', ayah_count: 19 };
    assert.equal(formatSurahOptionLabel(alak, 'mushaf'), '96. Alak (19 ayet)');
    assert.equal(formatSurahOptionLabel(alak, 'revelation'), '1. İniş · Alak [96] (19 ayet)');
  });

  it('supports custom revelation order in continuous audio narration transitions', () => {
    const revOrder = getOrderedSurahNumbers('revelation');

    // End of Alak (96) -> advances to Kalem (68)
    const nextFromAlak = getNextNarrationStep(96, 19, 19, true, 114, revOrder);
    assert.deepEqual(nextFromAlak, {
      kind: 'surah_transition',
      fromSurah: 96,
      toSurah: 68,
      ayah: 1,
    });

    // End of Nasr (110) -> completes Quran in revelation order
    const endOfRev = getNextNarrationStep(110, 3, 3, true, 114, revOrder);
    assert.deepEqual(endOfRev, { kind: 'completed', reason: 'quran_end' });

    // Prev from Kalem (68:1) -> goes back to Alak (96:19)
    const prevFromKalem = getPrevNarrationStep(68, 1, 19, revOrder);
    assert.deepEqual(prevFromKalem, { kind: 'surah_prev', toSurah: 96, ayah: 19 });

    // Prev from Alak (96:1) -> none
    const prevFromAlak = getPrevNarrationStep(96, 1, 19, revOrder);
    assert.deepEqual(prevFromAlak, { kind: 'none' });
  });

  it('finds next unread ayah in revelation order when preserveOrder is enabled', async () => {
    const { findNextUnreadPosition } = await import('./studyNotes');
    const revSample = sortMealSurahs(
      [
        { surah: 1, name: 'Fâtiha', ayah_count: 7 },
        { surah: 96, name: 'Alak', ayah_count: 19 },
        { surah: 68, name: 'Kalem', ayah_count: 52 },
      ],
      'revelation'
    );

    const first = findNextUnreadPosition({}, revSample, null, true);
    assert.equal(first?.ref, '96:1');

    // After finishing Alak (96:19), next unread is Kalem (68:1)
    const afterAlak = findNextUnreadPosition({}, revSample, { surah: 96, ayah: 19 }, true);
    assert.equal(afterAlak?.ref, '68:1');
  });
});
