import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buckwalterSegmentToArabic,
  buildMealWordInfos,
  normalizeArabicWordForLookup,
  resolveNonRootWord,
} from './wordLookup';
import type { AyahWordToken, ParticlesMapData, RawMorphSegment } from '../types/corpus';

const SAMPLE_PARTICLES: ParticlesMapData = {
  prepositions: [
    {
      arabic: 'فِي',
      latin: 'fî',
      corpus_lemmas: ['fiY'],
      core_vector: 'İçinde bulunma ve zarfiyet vektörü.',
      mechanical_function: 'Bir alanın içini işaretler.',
      anchor_ayahs: ['2:2'],
    },
    {
      arabic: 'بِـ',
      latin: 'bi-',
      core_vector: 'Bitişme, yapışma ve vasıta.',
      mechanical_function: 'Bir eylemin hangi araçla yapıldığını gösterir.',
      anchor_ayahs: ['1:1'],
    },
    {
      arabic: 'لِـ',
      latin: 'li-',
      core_vector: 'Aidiyet, tahsis ve yönelim.',
      mechanical_function: 'Özgülenme ve amaç bildirir.',
      anchor_ayahs: ['1:2'],
    },
  ],
  furuk_rules: [
    {
      title: 'إِنَّمَا / مَا ... إِلَّا',
      corpus_lemmas: ['<in~', '<il~aA'],
      explanation: 'Hükmü tek noktaya odaklayan sınırlama (hasr) kuralı.',
    },
  ],
  rootless_concepts: [
    {
      arabic: 'ذُو / ذَات / ذَوِي',
      corpus_lemmas: ['*uw', '*aA'],
      occurrences: 110,
      etymology: 'Köksüz sahiplik ve nitelik taşıma kalıbı.',
      core_meaning: 'Bir niteliğe veya konuma sahip olmayı belirtir.',
    },
  ],
  proper_names: [
    {
      arabic: 'مُوسَىٰ / هَارُون',
      corpus_lemmas: ['muwsaY`', 'ha`ruwn'],
      occurrences: 156,
      etymology: 'Eski Mısır / İbranice kökenli özel ad.',
      core_meaning: 'İsrailoğullarına gönderilen elçi Musa ve kardeşi Harun.',
    },
  ],
  huruf_muqattaat: {
    total_occurrences: 29,
    unique_combinations: 14,
    surah_count: 29,
    tabula_rasa_rule: 'Müteşâbih açılış harfleridir; spekülatif yorum yapılmadan korunur.',
    combinations: [
      { arabic: 'الٓمٓ', corpus_lemmas: ['الم'], occurrences: 6, refs: ['2:1', '3:1'] },
    ],
  },
};

test('normalizeArabicWordForLookup strips tashkeel and normalizes alef/ya/ta marbuta', () => {
  assert.equal(normalizeArabicWordForLookup('ٱلَّذِينَ'), 'الذين');
  assert.equal(normalizeArabicWordForLookup('مُوسَىٰ'), 'موسي');
  assert.equal(normalizeArabicWordForLookup('إِلَىٰ'), 'الي');
  assert.equal(normalizeArabicWordForLookup('أُو۟لَٰٓئِكَ'), 'اولءك');
});

test('buckwalterSegmentToArabic converts QAC Buckwalter pieces cleanly', () => {
  assert.equal(buckwalterSegmentToArabic('wa'), 'وَ');
  assert.equal(buckwalterSegmentToArabic('bi'), 'بِ');
  assert.equal(buckwalterSegmentToArabic('humo'), 'هُمْ');
  assert.equal(buckwalterSegmentToArabic('Ealayo'), 'عَلَيْ');
});

test('resolveNonRootWord resolves Huruf-u Muqattaat, proper names, prepositions, and functional words without morphSegments', () => {
  const alm = resolveNonRootWord('الٓمٓ', 'الم', 0, SAMPLE_PARTICLES);
  assert.equal(alm.kind, 'muqattaat');
  assert.ok(alm.short_meaning.includes('açılış harfleri'));

  const musa = resolveNonRootWord('مُوسَىٰ', 'موسي', 1, SAMPLE_PARTICLES);
  assert.equal(musa.kind, 'proper_name');
  assert.ok(musa.title.includes('Mûsâ'));
  assert.ok(musa.short_meaning.includes('Eski Mısır'));

  const fi = resolveNonRootWord('فِى', 'في', 2, SAMPLE_PARTICLES);
  assert.equal(fi.kind, 'particle');
  assert.ok(fi.short_meaning.includes('zarfiyet'));

  const ellezine = resolveNonRootWord('وَٱلَّذِينَ', 'وٱلذين', 3, SAMPLE_PARTICLES);
  assert.equal(ellezine.kind, 'functional');
  assert.ok(ellezine.short_meaning.includes('Çoğul ilgi zamiri'));

  const inna = resolveNonRootWord('إِنَّآ', 'إنا', 4, SAMPLE_PARTICLES);
  assert.equal(inna.kind, 'functional');
  assert.equal(inna.title, 'innâ (إنّا)');
  assert.ok(inna.short_meaning.includes('Kuşkusuz biz'));

  const ene = resolveNonRootWord('أَنَا۠', 'أنا', 5, SAMPLE_PARTICLES);
  assert.equal(ene.kind, 'functional');
  assert.equal(ene.title, 'ene (أنا)');
});

test('resolveNonRootWord performs full morphological decomposition for compound clitics and suffixes', () => {
  // أَوَلَمْ = أَ (INTG) + وَ (CONJ) + لَمْ (NEG)
  const awalamSegs: RawMorphSegment[] = [
    { form: '>a', pos: 'INTG', features: 'PREFIX|A:INTG+' },
    { form: 'wa', pos: 'CONJ', features: 'PREFIX|w:CONJ+' },
    { form: 'lamo', pos: 'NEG', features: 'STEM|POS:NEG|LEM:lam' },
  ];
  const awalam = resolveNonRootWord('أَوَلَمْ', 'اولم', 0, SAMPLE_PARTICLES, awalamSegs);
  assert.equal(awalam.kind, 'particle');
  assert.equal(awalam.segments?.length, 3);
  assert.equal(awalam.segments?.[0].role, 'prefix');
  assert.equal(awalam.segments?.[1].role, 'prefix');
  assert.equal(awalam.segments?.[2].role, 'stem');

  // مِنْهَا = مِنْ (P) + هَا (PRON:3FS)
  const minhaSegs: RawMorphSegment[] = [
    { form: 'mino', pos: 'P', features: 'STEM|POS:P|LEM:min' },
    { form: 'haA', pos: 'PRON', features: 'SUFFIX|PRON:3FS' },
  ];
  const minha = resolveNonRootWord('مِنْهَا', 'منها', 1, SAMPLE_PARTICLES, minhaSegs);
  assert.equal(minha.kind, 'particle');
  assert.equal(minha.short_badge, 'edat+zamir');
  assert.ok(minha.short_meaning.toLowerCase().includes('ondan'));
  assert.equal(minha.segments?.length, 2);

  // لَكُمْ = لِ (P prefix) + كُمْ (PRON:2MP suffix) — pure affix word with no stem
  const lakumSegs: RawMorphSegment[] = [
    { form: 'la', pos: 'P', features: 'PREFIX|l:P+' },
    { form: 'kumo', pos: 'PRON', features: 'SUFFIX|PRON:2MP' },
  ];
  const lakum = resolveNonRootWord('لَكُمْ', 'لكم', 2, SAMPLE_PARTICLES, lakumSegs);
  assert.equal(lakum.kind, 'functional');
  assert.equal(lakum.short_badge, 'edat+zamir');
  assert.ok(lakum.short_meaning.toLowerCase().includes('size'));
  assert.equal(lakum.segments?.length, 2);

  // إِنَّمَا = إِنَّ (ACC) + مَا (PREV)
  const innamaSegs: RawMorphSegment[] = [
    { form: '<in~a', pos: 'ACC', features: 'STEM|POS:ACC|LEM:<in~' },
    { form: 'maA', pos: 'PREV', features: 'STEM|POS:PREV|LEM:maA' },
  ];
  const innama = resolveNonRootWord('إِنَّمَا', 'انما', 3, SAMPLE_PARTICLES, innamaSegs);
  assert.equal(innama.kind, 'particle');
  assert.equal(innama.title, 'innemâ (إِنَّمَا)');
  assert.ok(innama.short_meaning.includes('yalnızca'));
  assert.equal(innama.segments?.length, 2);

  // مُوسَىٰ matched via Buckwalter LEM directly to individual proper name entry
  const musaSegs: RawMorphSegment[] = [
    { form: 'muwsaY`', pos: 'PN', features: 'STEM|POS:PN|LEM:muwsaY`' },
  ];
  const musa = resolveNonRootWord('مُوسَىٰ', 'موسى', 4, SAMPLE_PARTICLES, musaSegs);
  assert.equal(musa.kind, 'proper_name');
  assert.equal(musa.short_badge, 'özel ad');
  assert.ok(musa.title.includes('Mûsâ'));
  assert.ok(musa.detail_note?.includes('parantez'));

  // ءَادَمَ matched via Buckwalter LEM to individual Âdem entry
  const ademSegs: RawMorphSegment[] = [
    { form: 'A^dama', pos: 'PN', features: 'STEM|POS:PN|LEM:A^dam' },
  ];
  const adem = resolveNonRootWord('ءَادَمَ', 'ادم', 5, SAMPLE_PARTICLES, ademSegs);
  assert.equal(adem.kind, 'proper_name');
  assert.ok(adem.title.includes('Âdem'));
  assert.ok(adem.short_meaning.includes('toprak'));
});

test('buildMealWordInfos combines locked root matches with affixed segments, non-root words, and pause marks cleanly', () => {
  const tokens: AyahWordToken[] = [
    {
      index: 0,
      text: 'وَٱلْحَمْدُ',
      isPauseMark: false,
      match: {
        slug: 'hamd_hmd',
        root: 'ح-م-د',
        root_latin: 'H-M-D',
        concept_name: 'Hamd (Bilinçli Övgü)',
        physical_core: 'Değeri fark ederek övmek',
        unified_core_mechanism: 'Bilinçli takdir ve övgü yönelimi',
        opposite_roots: [],
        word_position: 1,
        target_word_uthmani: 'وَٱلْحَمْدُ',
        target_word_rasm: 'وٱلحمد',
        target_word_literal_irab: 'Özne — tüm bilinçli övgü',
        contextual_meaning: 'Bütün bilinçli övgü',
        lemma: 'حَمْد',
        pos: 'N',
      },
    },
    { index: 1, text: 'لِلَّهِ', isPauseMark: false, match: null },
    { index: 2, text: 'ۖ', isPauseMark: true, match: null },
  ];

  const morphByPos = new Map<number, RawMorphSegment[]>([
    [
      1,
      [
        { form: 'wa', pos: 'CONJ', features: 'PREFIX|w:CONJ+' },
        { form: '{l', pos: 'DET', features: 'PREFIX|Al+' },
        { form: 'Hamodu', pos: 'N', features: 'STEM|POS:N|LEM:Hamod|ROOT:Hmd|M|NOM' },
      ],
    ],
  ]);

  const infos = buildMealWordInfos(tokens, ['وٱلحمد', 'لله'], SAMPLE_PARTICLES, morphByPos);
  assert.equal(infos.length, 3);
  assert.equal(infos[0].kind, 'root');
  assert.equal(infos[0].slug, 'hamd_hmd');
  assert.equal(infos[0].short_meaning, 'Bütün bilinçli övgü');
  assert.equal(infos[0].segments?.length, 3);
  assert.equal(infos[0].segments?.[0].role, 'prefix');
  assert.equal(infos[0].segments?.[2].role, 'stem');
  assert.equal(infos[1].kind, 'functional');
  assert.ok(infos[1].short_meaning.includes("Allah'a"));
  assert.equal(infos[2].is_pause_mark, true);
});
