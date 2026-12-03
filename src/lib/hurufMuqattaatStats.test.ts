import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HURUF_MUQATTAAT_OPENINGS,
  canonicalizeRasmLetter,
  computeSurahHurufMuqattaatStats,
  countRasmLettersInAyahs,
  formatHurufEntrySummary,
  getHurufOpeningsForSurah,
} from './hurufMuqattaatStats';

test('HURUF_MUQATTAAT_OPENINGS covers exactly 30 openings across 29 unique surahs', () => {
  assert.equal(HURUF_MUQATTAAT_OPENINGS.length, 30);
  const uniqueSurahs = new Set(HURUF_MUQATTAAT_OPENINGS.map((o) => o.surah));
  assert.equal(uniqueSurahs.size, 29);

  // Surah 42 Şûrâ uniquely has 2 opening ayahs (42:1 حمٓ and 42:2 عٓسٓقٓ)
  const s42 = getHurufOpeningsForSurah(42);
  assert.equal(s42.length, 2);
  assert.deepEqual(
    s42.map((o) => o.ref),
    ['42:1', '42:2']
  );

  // Non-muqattaat surahs return empty array
  assert.equal(getHurufOpeningsForSurah(1).length, 0);
  assert.equal(getHurufOpeningsForSurah(114).length, 0);
});

test('canonicalizeRasmLetter normalizes Alef and Ya variants and ignores diacritics/tatweel', () => {
  assert.equal(canonicalizeRasmLetter('ا'), 'ا');
  assert.equal(canonicalizeRasmLetter('أ'), 'ا');
  assert.equal(canonicalizeRasmLetter('إ'), 'ا');
  assert.equal(canonicalizeRasmLetter('آ'), 'ا');
  assert.equal(canonicalizeRasmLetter('ٱ'), 'ا');

  assert.equal(canonicalizeRasmLetter('ي'), 'ي');
  assert.equal(canonicalizeRasmLetter('ى'), 'ي');
  assert.equal(canonicalizeRasmLetter('ئ'), 'ي');

  assert.equal(canonicalizeRasmLetter('ق'), 'ق');
  assert.equal(canonicalizeRasmLetter('ه'), 'ه');
  assert.equal(canonicalizeRasmLetter('ة'), 'ة');

  // Tatweel, dagger alef, fatha, madda, pause mark, whitespace -> null
  assert.equal(canonicalizeRasmLetter('ـ'), null);
  assert.equal(canonicalizeRasmLetter('\u0670'), null);
  assert.equal(canonicalizeRasmLetter('\u064E'), null);
  assert.equal(canonicalizeRasmLetter('\u0653'), null);
  assert.equal(canonicalizeRasmLetter(' '), null);
});

test('countRasmLettersInAyahs accurately counts base letters from rasm or arabic_uthmani', () => {
  const { counts, totalLetters } = countRasmLettersInAyahs([
    { rasm: 'الم', arabic_uthmani: 'الٓمٓ' },
    { rasm: 'ذلك ٱلكتب لا ريب فيه هدى للمتقين' },
  ]);
  assert.equal(counts.get('ا'), 3); // ا in الم, ٱ in ٱلكتب, ا in لا
  assert.equal(counts.get('ل'), 6); // ل in الم(1), ذلك(1), ٱلكتب(1), لا(1), للمتقين(2)
  assert.equal(counts.get('م'), 2); // م in الم(1), للمتقين(1)
  assert.equal(counts.get('ي'), 4); // ي in ريب(1), فيه(1), ى in هدى(1), ي in للمتقين(1)
  assert.equal(totalLetters, 29);
});

test('computeSurahHurufMuqattaatStats handles single-opening, multi-opening (Surah 42), and non-opening surahs', () => {
  assert.equal(computeSurahHurufMuqattaatStats(1, [{ rasm: 'بسم ٱلله' }]), null);

  const kafStats = computeSurahHurufMuqattaatStats(50, [
    { rasm: 'ق وٱلقرءان ٱلمجيد' },
    { rasm: 'قال قرينه' },
  ]);
  assert.ok(kafStats);
  assert.equal(kafStats.entries.length, 1);
  assert.equal(kafStats.entries[0].letters[0].letter, 'ق');
  assert.equal(kafStats.entries[0].letters[0].turkish_name, 'Kâf');
  assert.equal(kafStats.entries[0].letters[0].count, 4);
  assert.equal(kafStats.combined_total, 4);
  assert.match(formatHurufEntrySummary(kafStats.entries[0], 'Kâf'), /Kâf \(ق\) harfi toplam 4 kez geçer/);

  const shuraStats = computeSurahHurufMuqattaatStats(42, [
    { rasm: 'حم' },
    { rasm: 'عسق' },
    { rasm: 'كذلك يوحى إليك حقا عسيرا' },
  ]);
  assert.ok(shuraStats);
  assert.equal(shuraStats.entries.length, 2);
  assert.equal(shuraStats.entries[0].ref, '42:1');
  assert.equal(shuraStats.entries[1].ref, '42:2');
  assert.equal(shuraStats.combined_letters.length, 5);
  assert.equal(shuraStats.entries[0].opening_letters_total, 4); // ح(3) + م(1)
  assert.equal(shuraStats.entries[1].opening_letters_total, 6); // ع(2) + س(2) + ق(2)
  assert.equal(shuraStats.combined_total, 10);
});
