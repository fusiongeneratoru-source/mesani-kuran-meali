import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSurahTtsScript,
  classifyAyahEmotion,
  formatAyahForGemini38Tts,
  formatSurahScriptAsTxt,
  RECOMMENDED_QURAN_VOICES,
} from './ttsScriptBuilder';

test('classifyAyahEmotion accurately distinguishes Quranic tones across key ayah types', () => {
  assert.equal(
    classifyAyahEmotion({
      surah: 1,
      ayah: 1,
      ref: '1:1',
      meal_turkish: "Bütün varlığı koşulsuz sarıp yaşatan, sürekli koruyup esirgeyen Allah'ın adıyla.",
    }).emotion,
    'besmele_acilis'
  );

  assert.equal(
    classifyAyahEmotion({
      surah: 103,
      ayah: 1,
      ref: '103:1',
      meal_turkish: 'Andolsun akıp giden zamana!',
    }).emotion,
    'yemin_vurgulu'
  );

  assert.equal(
    classifyAyahEmotion({
      surah: 1,
      ayah: 5,
      ref: '1:5',
      meal_turkish: 'Yalnız Sana gönülden kulluk eder ve yalnız Senden yardım dileriz.',
    }).emotion,
    'dua_yakaris'
  );

  assert.equal(
    classifyAyahEmotion({
      surah: 81,
      ayah: 26,
      ref: '81:26',
      meal_turkish: 'Peki nereye gidiyorsunuz?',
    }).emotion,
    'soru_tefekkur'
  );

  assert.equal(
    classifyAyahEmotion({
      surah: 104,
      ayah: 1,
      ref: '104:1',
      meal_turkish: 'Ağır yıkım olsun arkadan çekiştirip yüzüne karşı kınayanların tümüne;',
    }).emotion,
    'uyari_celal'
  );

  assert.equal(
    classifyAyahEmotion({
      surah: 3,
      ayah: 8,
      ref: '3:8',
      meal_turkish:
        'Bizi besleyip olgunlaştıran, bizi doğru yola ilettikten sonra gönüllerimizi eğriltme ve bize katından kuşatıcı bir esirgeme örtüp koru;',
    }).emotion,
    'dua_yakaris'
  );

  assert.equal(
    classifyAyahEmotion({
      surah: 78,
      ayah: 31,
      ref: '78:31',
      meal_turkish: 'Kuşkusuz kendini koruyup sakınanlar için kesin bir kurtuluş erişi vardır:',
    }).emotion,
    'rahmet_mujde'
  );

  assert.equal(
    classifyAyahEmotion({
      surah: 103,
      ayah: 1,
      ref: '103:1',
      meal_turkish: 'Tanık olsun akıp giden çağ!',
    }).emotion,
    'yemin_vurgulu'
  );
});

test('formatAyahForGemini38Tts preserves verbatim Turkish meal words and inserts dignified angle-bracket tags', () => {
  const raw = 'Gerçeği örtenler için yakıcı bir ateş vardır; oysa dirençle dayananlara esenlik vardır.';
  const tagged = formatAyahForGemini38Tts(raw, 'uyari_celal', 'cok_vurucu');
  assert.ok(tagged.startsWith('<breath> '));
  assert.ok(tagged.includes('; <short pause> '));
  // Stripping tags must reconstruct the exact original Turkish words verbatim
  const stripped = tagged.replace(/<(short pause|long pause|breath)>/g, '').replace(/\s+/g, ' ').trim();
  assert.equal(stripped, raw);
});

test('buildSurahTtsScript chunks ayahs cleanly and formats copy-paste TXT with Charon and Sulafat', () => {
  const script = buildSurahTtsScript(
    {
      surah: 1,
      name: 'Fâtiha',
      arabic_name: 'الفاتحة',
      revelation: 'Mekkî',
      ayahs: [
        {
          surah: 1,
          ayah: 1,
          ref: '1:1',
          meal_turkish: "Bütün varlığı koşulsuz sarıp yaşatan, sürekli koruyup esirgeyen Allah'ın adıyla.",
        },
        {
          surah: 1,
          ayah: 5,
          ref: '1:5',
          meal_turkish: 'Yalnız Sana gönülden kulluk eder ve yalnız Senden yardım dileriz.',
        },
      ],
    },
    2400
  );

  assert.equal(RECOMMENDED_QURAN_VOICES.male.voice_name, 'Charon');
  assert.equal(RECOMMENDED_QURAN_VOICES.female.voice_name, 'Sulafat');
  assert.equal(script.ai_studio_chunks.length, 1);
  assert.ok(script.ai_studio_chunks[0].paste_text.includes('<long pause>'));

  const txt = formatSurahScriptAsTxt(script);
  assert.ok(txt.includes('Charon'));
  assert.ok(txt.includes('Sulafat'));
  assert.ok(txt.includes('[YAPIŞTIRILACAK METİN'));
});

test('buildSurahTtsScript enforces both character and duration safety caps for very long surahs', () => {
  const longAyahs = Array.from({ length: 40 }, (_, i) => ({
    surah: 2,
    ayah: i + 1,
    ref: `2:${i + 1}`,
    meal_turkish:
      'İşte bu kitap, kendisinde hiçbir kuşku bulunmayan, sorumluluk bilinciyle korunanlar için yol gösterici bir kılavuzdur.',
  }));

  const script = buildSurahTtsScript(
    {
      surah: 2,
      name: 'Bakara',
      arabic_name: 'البقرة',
      revelation: 'Medenî',
      ayahs: longAyahs,
    },
    1200,
    90
  );

  assert.ok(script.ai_studio_chunks.length >= 4);
  for (const chunk of script.ai_studio_chunks) {
    assert.ok(chunk.char_count <= 1200, `chunk char_count exceeded limit: ${chunk.char_count}`);
    assert.ok(chunk.estimated_seconds <= 90, `chunk estimated_seconds exceeded limit: ${chunk.estimated_seconds}`);
  }
  const totalRefs = script.ai_studio_chunks.reduce((sum, c) => sum + c.ayah_refs.length, 0);
  assert.equal(totalRefs, 40);
});
