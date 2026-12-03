import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GEMINI_TTS_VOICES,
  getGeminiVoiceOption,
  parseAyahRefForAudio,
  buildAyahAudioRelativePath,
  numberToTurkishWords,
  numberToTurkishOrdinal,
  buildSurahIntroAnnouncement,
  buildSurahTransitionAnnouncement,
  buildAyahSpokenText,
  buildQuranCompletedAnnouncement,
  getNextNarrationStep,
  getPrevNarrationStep,
  sanitizeMealForSpeech,
} from './audioNarration';

test('GEMINI_TTS_VOICES exposes exactly 4 curated Quranic voices (2 male, 2 female) with prosody prompts', () => {
  assert.equal(GEMINI_TTS_VOICES.length, 4);
  const males = GEMINI_TTS_VOICES.filter((v) => v.gender === 'male');
  const females = GEMINI_TTS_VOICES.filter((v) => v.gender === 'female');
  assert.equal(males.length, 2);
  assert.equal(females.length, 2);
  for (const v of GEMINI_TTS_VOICES) {
    assert.ok(v.ayahStyle.length > 20);
    assert.ok(v.announcementStyle.length > 10);
  }
  assert.equal(getGeminiVoiceOption('Charon').gender, 'male');
  assert.equal(getGeminiVoiceOption('Kore').gender, 'female');
});

test('parseAyahRefForAudio and buildAyahAudioRelativePath validate and format per-ayah archive paths', () => {
  assert.deepEqual(parseAyahRefForAudio('1:1'), { surah: 1, ayah: 1 });
  assert.deepEqual(parseAyahRefForAudio('114 : 6'), { surah: 114, ayah: 6 });
  assert.equal(parseAyahRefForAudio('115:1'), null);
  assert.equal(parseAyahRefForAudio('1:0'), null);
  assert.equal(parseAyahRefForAudio('invalid'), null);
  assert.equal(buildAyahAudioRelativePath('Charon', 1, 7), 'Charon/001/007.wav');
  assert.equal(buildAyahAudioRelativePath('Zephyr', 97, 1, 'mp3'), 'Zephyr/097/001.mp3');
});

test('numberToTurkishWords converts cardinal numbers 1..286 cleanly', () => {
  assert.equal(numberToTurkishWords(1), 'bir');
  assert.equal(numberToTurkishWords(7), 'yedi');
  assert.equal(numberToTurkishWords(10), 'on');
  assert.equal(numberToTurkishWords(114), 'yüz on dört');
  assert.equal(numberToTurkishWords(286), 'iki yüz seksen altı');
});

test('numberToTurkishOrdinal handles Turkish vowel harmony and consonant softening', () => {
  assert.equal(numberToTurkishOrdinal(1), 'birinci');
  assert.equal(numberToTurkishOrdinal(2), 'ikinci');
  assert.equal(numberToTurkishOrdinal(3), 'üçüncü');
  assert.equal(numberToTurkishOrdinal(4), 'dördüncü');
  assert.equal(numberToTurkishOrdinal(6), 'altıncı');
  assert.equal(numberToTurkishOrdinal(9), 'dokuzuncu');
  assert.equal(numberToTurkishOrdinal(10), 'onuncu');
  assert.equal(numberToTurkishOrdinal(20), 'yirminci');
  assert.equal(numberToTurkishOrdinal(100), 'yüzüncü');
  assert.equal(numberToTurkishOrdinal(114), 'yüz on dördüncü');
  assert.equal(numberToTurkishOrdinal(286), 'iki yüz seksen altıncı');
});

test('surah intro and transition announcements follow natural Turkish phrasing', () => {
  assert.equal(
    buildSurahIntroAnnouncement(2, 'Bakara', 286),
    'Bakara Suresi, ikinci sure. Toplam iki yüz seksen altı ayet.'
  );
  assert.equal(
    buildSurahTransitionAnnouncement('Fâtiha', 2, 'Bakara', 286),
    'Fâtiha Suresi tamamlandı. Şimdi Bakara Suresi, ikinci sure başlıyor. Toplam iki yüz seksen altı ayet.'
  );
  assert.match(buildQuranCompletedAnnouncement('Nâs'), /Nâs Suresi tamamlandı/);
});

test('buildAyahSpokenText formats with or without ayah number and strips quote/dash noise', () => {
  assert.equal(
    sanitizeMealForSpeech('  "İşte o yazı" — kuşkusuz!  '),
    'İşte o yazı, kuşkusuz!'
  );
  assert.equal(
    buildAyahSpokenText(4, 'Eksiksiz karşılık gününün yetkili yöneticisi.', true),
    'Dördüncü ayet. Eksiksiz karşılık gününün yetkili yöneticisi.'
  );
  assert.equal(
    buildAyahSpokenText(4, 'Eksiksiz karşılık gününün yetkili yöneticisi.', false),
    'Eksiksiz karşılık gününün yetkili yöneticisi.'
  );
});

test('getNextNarrationStep advances continuously through ayahs, across surahs, and ends at 114', () => {
  assert.deepEqual(getNextNarrationStep(1, 3, 7, true), {
    kind: 'ayah',
    surah: 1,
    ayah: 4,
  });
  assert.deepEqual(getNextNarrationStep(1, 7, 7, true), {
    kind: 'surah_transition',
    fromSurah: 1,
    toSurah: 2,
    ayah: 1,
  });
  assert.deepEqual(getNextNarrationStep(1, 7, 7, false), {
    kind: 'completed',
    reason: 'surah_end',
  });
  assert.deepEqual(getNextNarrationStep(114, 6, 6, true), {
    kind: 'completed',
    reason: 'quran_end',
  });
});

test('getPrevNarrationStep steps backward within and across surahs', () => {
  assert.deepEqual(getPrevNarrationStep(2, 5, 7), { kind: 'ayah', surah: 2, ayah: 4 });
  assert.deepEqual(getPrevNarrationStep(2, 1, 7), { kind: 'surah_prev', toSurah: 1, ayah: 7 });
  assert.deepEqual(getPrevNarrationStep(1, 1), { kind: 'none' });
});
