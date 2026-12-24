import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidAyahRef,
  splitTextWithAyahRefs,
  SURAH_AYAH_COUNTS,
} from './ayahRefParser';

test('SURAH_AYAH_COUNTS covers all 114 surahs summing to 6236 ayahs', () => {
  const keys = Object.keys(SURAH_AYAH_COUNTS);
  assert.equal(keys.length, 114);
  const sum = Object.values(SURAH_AYAH_COUNTS).reduce((acc, n) => acc + n, 0);
  assert.equal(sum, 6236);
});

test('isValidAyahRef validates exact surah and ayah boundaries', () => {
  assert.equal(isValidAyahRef(1, 7), true);
  assert.equal(isValidAyahRef(1, 8), false);
  assert.equal(isValidAyahRef(2, 286), true);
  assert.equal(isValidAyahRef(2, 287), false);
  assert.equal(isValidAyahRef(108, 3), true);
  assert.equal(isValidAyahRef(108, 4), false);
  assert.equal(isValidAyahRef(114, 6), true);
  assert.equal(isValidAyahRef(115, 1), false);
  assert.equal(isValidAyahRef(0, 1), false);
  assert.equal(isValidAyahRef(18, 0), false);
});

test('splitTextWithAyahRefs parses multiple refs inside q-l-b root core prose', () => {
  const text =
    'bedenlerin çevrilmesinden (18:18, 24:44) sınamadan yüz geri dönmeye (2:143, 22:11), tüm varlığın kaynağına dönüşünden (29:21) merkez karar organına (22:46, 24:37, 26:89) kadar.';
  const segments = splitTextWithAyahRefs(text);
  const refs = segments
    .filter((s) => s.type === 'ayah_ref')
    .map((s) => `${s.surah}:${s.ayah}`);

  assert.deepEqual(refs, [
    '18:18',
    '24:44',
    '2:143',
    '22:11',
    '29:21',
    '22:46',
    '24:37',
    '26:89',
  ]);
  // Reconstructing plain values reproduces the exact input string
  assert.equal(
    segments.map((s) => s.value).join(''),
    text
  );
});

test('splitTextWithAyahRefs supports ranges and Turkish suffixes', () => {
  const text = "Bkz. 2:1-5, 74:19–20 ve 18:18'de anlatılır.";
  const segments = splitTextWithAyahRefs(text);
  const refs = segments.filter((s) => s.type === 'ayah_ref');

  assert.deepEqual(refs, [
    { type: 'ayah_ref', value: '2:1-5', surah: 2, ayah: 1, endAyah: 5 },
    { type: 'ayah_ref', value: '74:19–20', surah: 74, ayah: 19, endAyah: 20 },
    { type: 'ayah_ref', value: '18:18', surah: 18, ayah: 18 },
  ]);
  assert.equal(segments.map((s) => s.value).join(''), text);
});

test('splitTextWithAyahRefs ignores timestamps, leading zeros, and out-of-range numbers', () => {
  const text = 'Saat 09:30 veya 12:34:56, geçersiz 1:99, 115:2, 2:287, 2:10-5, 2:1-999 veya id:18:18.';
  const segments = splitTextWithAyahRefs(text);
  const refs = segments.filter((s) => s.type === 'ayah_ref');
  assert.deepEqual(refs, []);
  assert.equal(segments.length, 1);
  assert.equal(segments[0].value, text);
});
