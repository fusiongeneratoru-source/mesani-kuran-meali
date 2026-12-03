import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeOverallReadingStats,
  computePieStats,
  computeSurahReadingStats,
  createStudyNote,
  deleteStudyNote,
  filterStudyNotes,
  findNextUnreadPosition,
  mergeReadingProgress,
  mergeStudyNotes,
  parseFlexibleAyahRef,
  parseNotesAndReadingImport,
  serializeNotesAndReadingExport,
  setSurahReadStatus,
  toggleReadAyahState,
  updateLastReadBookmark,
  updateStudyNote,
  type ReadingProgressState,
} from './studyNotes';

test('parseFlexibleAyahRef parses surah:ayah and standalone surah numbers safely', () => {
  assert.deepEqual(parseFlexibleAyahRef('2:255'), { surah: 2, ayah: 255, ref: '2:255' });
  assert.deepEqual(parseFlexibleAyahRef(' 114.6 '), { surah: 114, ayah: 6, ref: '114:6' });
  assert.deepEqual(parseFlexibleAyahRef('36'), { surah: 36, ayah: null, ref: '36' });
  assert.equal(parseFlexibleAyahRef('115:1'), null);
  assert.equal(parseFlexibleAyahRef('abc'), null);
  assert.equal(parseFlexibleAyahRef(''), null);
});

test('study note CRUD and filtering work cleanly', () => {
  const n1 = createStudyNote({
    title: 'Fâtiha Girişi',
    content: 'Hamd ve şükür arasındaki kök farkı üzerine not.',
    ayahRef: '1:2',
    tags: 'hamd, şükür, hamd',
    now: '2026-12-03T10:00:00.000Z',
  });
  const n2 = createStudyNote({
    title: 'Genel Metodoloji',
    content: 'Mesânî zıtlık çiftleri her zaman çift yönlü incelenmeli.',
    tags: ['mesani'],
    now: '2026-12-03T11:00:00.000Z',
  });

  assert.equal(n1.ayahRef, '1:2');
  assert.equal(n1.surah, 1);
  assert.equal(n1.ayah, 2);
  assert.deepEqual(n1.tags, ['hamd', 'şükür']);

  const updated = updateStudyNote([n1, n2], n1.id, {
    title: 'Fâtiha 1:2 Güncel',
    content: 'Güncellenmiş kök notu.',
    ayahRef: '1:2',
    tags: ['hamd', 'fatiha'],
    now: '2026-12-03T12:00:00.000Z',
  });

  assert.equal(updated[0].title, 'Fâtiha 1:2 Güncel');
  assert.equal(filterStudyNotes(updated, { scope: 'ayah' }).length, 1);
  assert.equal(filterStudyNotes(updated, { scope: 'general' }).length, 1);
  assert.equal(filterStudyNotes(updated, { query: 'mesânî' }).length, 1);
  assert.equal(filterStudyNotes(updated, { surahFilter: 1 }).length, 1);
  assert.equal(filterStudyNotes(updated, { tagFilter: 'fatiha' }).length, 1);

  const afterDelete = deleteStudyNote(updated, n2.id);
  assert.equal(afterDelete.length, 1);
  assert.equal(afterDelete[0].id, n1.id);
});

test('read ayah toggling, surah marking, and pie chart stats compute exact values', () => {
  let state: ReadingProgressState = { readAyahs: {}, lastRead: null };
  state = toggleReadAyahState(state, 1, 1, 'Fâtiha', '2026-12-03T10:00:00.000Z');
  state = toggleReadAyahState(state, 1, 2, 'Fâtiha', '2026-12-03T10:01:00.000Z');

  assert.equal(state.lastRead?.ref, '1:2');
  assert.equal(Object.keys(state.readAyahs).length, 2);

  const surahStats = computeSurahReadingStats(state.readAyahs, 1, 7);
  assert.equal(surahStats.readCount, 2);
  assert.equal(surahStats.remainingCount, 5);
  assert.equal(surahStats.readPct, 28.6);

  // Mark entire surah 1 read
  state = setSurahReadStatus(state, 1, 7, true, 'Fâtiha', '2026-12-03T10:05:00.000Z');
  const overall = computeOverallReadingStats(state.readAyahs, [
    { surah: 1, name: 'Fâtiha', ayah_count: 7 },
    { surah: 2, name: 'Bakara', ayah_count: 286 },
  ]);
  assert.equal(overall.readCount, 7);
  assert.equal(overall.remainingCount, 286);
  assert.equal(overall.completedSurahs, 1);
  assert.equal(overall.untouchedSurahs, 1);

  // Next unread position jumps smoothly from 1:7 to 2:1
  const nextUnread = findNextUnreadPosition(
    state.readAyahs,
    [
      { surah: 1, name: 'Fâtiha', ayah_count: 7 },
      { surah: 2, name: 'Bakara', ayah_count: 286 },
    ],
    { surah: 1, ayah: 7 }
  );
  assert.deepEqual(nextUnread, { surah: 2, ayah: 1, ref: '2:1', surahName: 'Bakara' });

  // Bookmark update preserves readAyahs
  state = updateLastReadBookmark(state, 2, 14, 'Bakara', '2026-12-03T10:10:00.000Z');
  assert.equal(state.lastRead?.ref, '2:14');
  assert.equal(Object.keys(state.readAyahs).length, 7);
});

test('computePieStats handles 0%, 100%, and out-of-bounds cleanly', () => {
  assert.deepEqual(computePieStats(0, 6236), {
    readCount: 0,
    remainingCount: 6236,
    totalCount: 6236,
    readPct: 0,
    remainingPct: 100,
  });
  assert.deepEqual(computePieStats(7000, 6236), {
    readCount: 6236,
    remainingCount: 0,
    totalCount: 6236,
    readPct: 100,
    remainingPct: 0,
  });
});

test('JSON export, import validation, and merge helpers round-trip cleanly', () => {
  const n1 = createStudyNote({
    title: 'Bakara 2:3',
    content: 'Gayb ve infak dengesi.',
    ayahRef: '2:3',
    tags: ['bakara', 'infak'],
    now: '2026-12-03T10:00:00.000Z',
  });
  const reading: ReadingProgressState = {
    readAyahs: { '1:1': '2026-12-03T09:00:00.000Z', '2:3': '2026-12-03T10:00:00.000Z' },
    lastRead: {
      surah: 2,
      ayah: 3,
      ref: '2:3',
      surahName: 'Bakara',
      updatedAt: '2026-12-03T10:00:00.000Z',
    },
  };

  const json = serializeNotesAndReadingExport([n1], reading);
  const parsed = parseNotesAndReadingImport(json);
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(parsed.notes.length, 1);
    assert.equal(parsed.notes[0].title, 'Bakara 2:3');
    assert.equal(parsed.readingProgress?.lastRead?.ref, '2:3');
    assert.equal(Object.keys(parsed.readingProgress?.readAyahs ?? {}).length, 2);
  }

  // Invalid JSON rejected
  const bad = parseNotesAndReadingImport('{not valid json');
  assert.equal(bad.ok, false);

  // Merge deduplicates by id keeping newer updatedAt
  const n1Newer = { ...n1, title: 'Bakara 2:3 Revize', updatedAt: '2026-12-03T15:00:00.000Z' };
  const n2 = createStudyNote({
    title: 'İhlâs',
    content: 'Tevhid vurgusu.',
    ayahRef: '112:1',
    now: '2026-12-03T14:00:00.000Z',
  });
  const mergedNotes = mergeStudyNotes([n1], [n1Newer, n2]);
  assert.equal(mergedNotes.length, 2);
  assert.equal(mergedNotes[0].title, 'Bakara 2:3 Revize');

  const mergedRead = mergeReadingProgress(reading, {
    readAyahs: { '112:1': '2026-12-03T14:00:00.000Z' },
    lastRead: {
      surah: 112,
      ayah: 1,
      ref: '112:1',
      surahName: 'İhlâs',
      updatedAt: '2026-12-03T14:00:00.000Z',
    },
  });
  assert.equal(Object.keys(mergedRead.readAyahs).length, 3);
  assert.equal(mergedRead.lastRead?.ref, '112:1');
});
