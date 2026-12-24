import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  PROPER_NAMES_DICTIONARY,
  segmentTextWithProperNames,
  extractProperNamesFromText,
  getProperNameByLemma,
  getProperNameById,
  getProperNameByArabicSurface,
} from './properNamesDictionary';

test('PROPER_NAMES_DICTIONARY has unique IDs, complete Turkish copy, and zero internal jargon or markdown', () => {
  const ids = new Set<string>();
  assert.ok(PROPER_NAMES_DICTIONARY.length >= 80, 'Expected at least 80 Qur’anic proper names');

  for (const entry of PROPER_NAMES_DICTIONARY) {
    assert.ok(!ids.has(entry.id), `Duplicate id: ${entry.id}`);
    ids.add(entry.id);
    assert.ok(entry.turkish.trim().length > 0, `Empty turkish name for ${entry.id}`);
    assert.ok(entry.arabic.trim().length > 0, `Empty arabic name for ${entry.id}`);
    assert.ok(entry.occurrences >= 1, `Invalid occurrence count for ${entry.id}`);
    assert.ok(entry.origin_meaning.trim().length >= 20, `Short origin_meaning for ${entry.id}`);
    assert.ok(entry.quran_role.trim().length >= 20, `Short quran_role for ${entry.id}`);
    assert.ok(
      entry.translation_principle.trim().length >= 20,
      `Short translation_principle for ${entry.id}`
    );
    assert.ok(entry.match_patterns.length >= 1, `No match_patterns for ${entry.id}`);

    const combined = `${entry.origin_meaning} ${entry.quran_role} ${entry.translation_principle}`;
    assert.ok(!/\*\*|__|`/.test(combined), `Markdown leak in ${entry.id}`);
    assert.ok(!/Tabula Rasa|POS:PN|\bQAC\b/i.test(combined), `Internal jargon leak in ${entry.id}`);
  }
});

test('segmentTextWithProperNames preserves exact text verbatim without injecting parentheses', () => {
  const sample =
    "Kuşkusuz Allah, Âdem'i, Nuh'u, İbrahim soyunu ve İmran soyunu topluluklar arasından seçip öne çıkarmıştır.";
  const segments = segmentTextWithProperNames(sample);
  assert.equal(segments.map((s) => s.text).join(''), sample);

  const matched = segments.filter((s) => s.info !== null);
  assert.deepEqual(
    matched.map((s) => [s.text, s.info?.id]),
    [
      ["Âdem'i", 'adem'],
      ["Nuh'u", 'nuh'],
      ['İbrahim', 'ibrahim'],
      ['İmran', 'imran'],
    ]
  );
});

test('segmentTextWithProperNames matches inflected compound forms and avoids false positives', () => {
  const compound =
    "Ey Âdemoğulları ve İsrailoğullarına gönderilen Musa'nın yolunu izleyen Yahudilerden kimileri!";
  const found = extractProperNamesFromText(compound);
  assert.deepEqual(
    found.map((f) => f.id),
    ['adem', 'israil', 'musa', 'yahudiler']
  );

  // Circumflex-free Adem / Ademoğulları forms (used in refined Bakara ayahs)
  assert.deepEqual(
    segmentTextWithProperNames("Ve Adem'e ve Ademoğullarına bildirdi.")
      .filter((s) => s.info !== null)
      .map((s) => [s.text, s.info?.id]),
    [
      ["Adem'e", 'adem'],
      ['Ademoğullarına', 'adem'],
    ]
  );

  // Common Turkish words that must NEVER trigger proper name matches
  const nonProper =
    'Adı konmuş bir süreye dek, salih amel işleyen, saf ve temiz bir kalple adaletle hükmeden insanlar.';
  assert.equal(extractProperNamesFromText(nonProper).length, 0);

  // All Âd tribe patterns (apostrophe, "topluluğu", standalone in lists)
  assert.deepEqual(
    extractProperNamesFromText("Ad, Firavun ve Lut'un kardeşleri de,").map((f) => f.id),
    ['ad', 'firavun', 'lut']
  );
  assert.deepEqual(
    extractProperNamesFromText('Semud ile Ad o gümleterek çarpan sarsıntıyı yalanladılar.').map(
      (f) => f.id
    ),
    ['semud', 'ad']
  );

  // Nasraniler / Nasrani inflected forms resolve to the modal entry explaining Hristiyanlar
  const nasraniSamples = [
    'Nasraniler',
    'Nasrani',
    'Nasranilerin',
    'Nasranileri',
    'Nasranilerden',
    'Nasranileriz',
  ];
  for (const form of nasraniSamples) {
    const matched = extractProperNamesFromText(`Kuşkusuz ${form} içinden`);
    assert.equal(matched.length, 1, `Expected proper name match for ${form}`);
    assert.equal(matched[0].id, 'nasraniler');
  }
  const nasraniInfo = getProperNameById('nasraniler');
  assert.ok(nasraniInfo?.turkish.includes('Hristiyanlar'));
  assert.ok(nasraniInfo?.origin_meaning.includes('Hristiyan'));

  // Tur / Tur'u / Tur'un resolve to the clickable Tur (Sina Dağı) entry without false-matching lowercase words
  for (const sample of ["ve Tur'u üzerinize kaldırmıştık", "Ona Tur'un sağ yakasından", 'Tur yanından']) {
    const matched = extractProperNamesFromText(sample);
    assert.equal(matched.length, 1, `Expected Tur match in: ${sample}`);
    assert.equal(matched[0].id, 'tur');
  }
  assert.equal(extractProperNamesFromText('Bu turuncu bir meyvedir ve bir tur attı.').length, 0);
  const turInfo = getProperNameById('tur');
  assert.ok(turInfo?.turkish.includes('Sina Dağı'));

  // Raina (2:104) resolves to the clickable inline info card explaining رَٰعِنَا vs ٱنظُرْنَا
  const rainaMatched = extractProperNamesFromText(
    'Ey güvenle bağlananlar, "Raina!" demeyin; "Bizi gözet!" deyin ve dinleyin.'
  );
  assert.equal(rainaMatched.length, 1);
  assert.equal(rainaMatched[0].id, 'raina');
  assert.equal(rainaMatched[0].category, 'ifade');
});

test('lemma and Arabic surface lookups resolve Qur’anic rasm and standard vocalized forms', () => {
  assert.equal(getProperNameByLemma('A^dam')?.id, 'adem');
  assert.equal(getProperNameByLemma('muwsaY`')?.id, 'musa');
  assert.equal(getProperNameByLemma('<iboraAhiym')?.id, 'ibrahim');
  assert.equal(getProperNameByLemma('huwd2')?.id, 'yahudiler');
  assert.equal(getProperNameByLemma("sayonaA^'")?.id, 'sina');
  assert.equal(getProperNameByLemma('firoEawon')?.id, 'firavun');
  assert.equal(getProperNameById('zulkifl')?.turkish, 'Zülkifl');

  // Arabic surface lookups including Uthmani / Rasm spellings without medial alef
  assert.equal(getProperNameByArabicSurface('ءَادَمَ')?.id, 'adem');
  assert.equal(getProperNameByArabicSurface('مُوسَىٰ')?.id, 'musa');
  assert.equal(getProperNameByArabicSurface('إِبْرَٰهِيمَ')?.id, 'ibrahim');
  assert.equal(getProperNameByArabicSurface('هَٰرُونَ')?.id, 'harun');
  assert.equal(getProperNameByArabicSurface('فِرْعَوْنَ')?.id, 'firavun');
  assert.equal(getProperNameByArabicSurface('ٱلْكَعْبَةَ')?.id, 'kabe');
});

test('every dictionary entry matches at least once in data/meal/quran_meal.json with exact reconstruction', () => {
  const mealPath = path.resolve(process.cwd(), 'data/meal/quran_meal.json');
  const meal = JSON.parse(fs.readFileSync(mealPath, 'utf8'));
  const ayahsFlat = meal.ayahs_flat as Record<string, string>;

  const seenIds = new Set<string>();
  for (const [key, text] of Object.entries(ayahsFlat)) {
    const segs = segmentTextWithProperNames(text);
    assert.equal(
      segs.map((s) => s.text).join(''),
      text,
      `Text reconstruction mismatch at ${key}`
    );
    for (const seg of segs) {
      if (seg.info) seenIds.add(seg.info.id);
    }
  }

  const missing = PROPER_NAMES_DICTIONARY.filter((e) => !seenIds.has(e.id)).map((e) => e.id);
  assert.deepEqual(missing, [], `Proper names not matched in quran_meal.json: ${missing.join(', ')}`);
});
