import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { getAyahStudyNote, listAyahStudyNotesForSurah } from './ayahStudyNotes';

describe('ayahStudyNotes', () => {
  it('provides both textual-history and linguistic sections for Tevbe 9:128 and 9:129', () => {
    for (const ref of ['9:128', '9:129']) {
      const note = getAyahStudyNote(ref);
      assert.ok(note, `Expected study note for ${ref}`);
      assert.equal(note.surah, 9);
      assert.equal(note.sections.length, 2);
      assert.deepEqual(
        note.sections.map((s) => s.id),
        ['textual-history', 'linguistic']
      );
      for (const section of note.sections) {
        assert.ok(section.heading.trim().length > 0);
        assert.ok(section.body.trim().length > 40);
      }
    }
  });

  it('returns null for ayahs without editorial study notes', () => {
    assert.equal(getAyahStudyNote('9:127'), null);
    assert.equal(getAyahStudyNote('1:1'), null);
  });

  it('lists notes for Surah 9 in ascending ayah order', () => {
    const notes = listAyahStudyNotesForSurah(9);
    assert.deepEqual(
      notes.map((n) => n.ref),
      ['9:128', '9:129']
    );
    assert.deepEqual(listAyahStudyNotesForSurah(1), []);
  });
});
