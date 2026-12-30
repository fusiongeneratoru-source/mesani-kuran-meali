import assert from 'node:assert/strict';
import test from 'node:test';
import {
  cleanForBeginnerReader,
  findMesaniBlockForAyah,
  normalizeMesaniBlocks,
  parseMesaniBlockRange,
  parseTefsirRulesMarkdown,
  synthesizeAyahTefsir,
  type TefsirEngineContext,
  type TefsirRootRecordInput,
} from './tefsirEngine';
import type { MealAyahEntry, TefsirSurahProfileData } from '../types/corpus';
import {
  flattenSpecialCommentaryText,
  getAllSpecialAyahCommentaryRefs,
  getSpecialAyahCommentary,
} from './tefsirSpecialNotes';
import { loadSpecialNoteShards } from './loadSpecialNoteShards';

test('cleanForBeginnerReader strips internal meta-jargon, markdown, and banned tech terms', () => {
  const dirty =
    '**Kural 14 revizyonu (v1.1):** Faz 2 Konsey ve Tabula Rasa denetiminde fabrika ayarı ile yazılım dışlandı; ana rahminin savunmasız canlıyı sarıp yaşatması (BDB H7355) esas alındı.';
  const cleaned = cleanForBeginnerReader(dirty);

  assert.ok(!cleaned.includes('**'), 'should strip bold markdown');
  assert.ok(!/Kural\s+\d+/i.test(cleaned), 'should strip Kural references');
  assert.ok(!/Faz\s+2/i.test(cleaned), 'should strip Faz 2');
  assert.ok(!/Konsey/i.test(cleaned), 'should strip Konsey');
  assert.ok(!/Tabula Rasa/i.test(cleaned), 'should strip Tabula Rasa');
  assert.ok(!/v1\.1/i.test(cleaned), 'should strip version tag');
  assert.ok(!/BDB/i.test(cleaned), 'should strip dictionary citation');
  assert.ok(!/fabrika ayarı/i.test(cleaned), 'should replace banned tech jargon');
  assert.ok(!/yazılım/i.test(cleaned), 'should replace banned tech jargon');
  assert.ok(
    cleaned.toLocaleLowerCase('tr-TR').includes('ana rahminin savunmasız canlıyı sarıp yaşatması')
  );
});

test('parseMesaniBlockRange and normalizeMesaniBlocks handle all surah block formats', () => {
  assert.deepEqual(parseMesaniBlockRange('1:1-4', 7), { start: 1, end: 4 });
  assert.deepEqual(parseMesaniBlockRange('40-123', 286), { start: 40, end: 123 });
  assert.deepEqual(parseMesaniBlockRange('96:19', 19), { start: 19, end: 19 });

  const blocks = normalizeMesaniBlocks(
    [
      { block: '1:1-4', theme: 'Giriş ve övgünün tahsisi' },
      { block: '1:5-7', theme: 'Sözleşme ve üç rota' },
    ],
    1,
    7,
    'Fâtiha özeti'
  );
  assert.equal(blocks.length, 2);
  assert.equal(findMesaniBlockForAyah(blocks, 2).index, 1);
  assert.equal(findMesaniBlockForAyah(blocks, 6).index, 2);
});

function createMockContext(mode: 'mushaf' | 'revelation'): TefsirEngineContext {
  const profile: TefsirSurahProfileData = {
    surah: 1,
    name: 'Fâtiha',
    arabic_name: 'الفاتحة',
    ayah_count: 2,
    unique_roots_count: 4,
    mushaf_rank: 1,
    revelation_rank: 5,
    period: 'Mekkî',
    nuzul_phase_id: 'early_meccan',
    nuzul_phase_label: 'Evre I · Erken Mekkî Uyanış (İniş 1–35)',
    nuzul_phase_description: 'Kur’an’ın ilk hitap dönemidir.',
    mushaf_section_label: 'Kitabın Açılış Anahtarı (Fâtiha)',
    ozet_sade: 'Fâtiha sade özeti.',
    standart_giris: 'Mushaf girişi.',
    inis_giris: 'Nüzûl girişi.',
    mushaf_prev_surah: null,
    mushaf_next_surah: 2,
    revelation_prev_surah: 74,
    revelation_next_surah: 111,
    first_revelation_roots_count: 1,
    first_revelation_root_samples: [],
    signature_roots: [],
    temel_ilkeler: [],
  };

  const ayahs: MealAyahEntry[] = [
    {
      surah: 1,
      ayah: 1,
      ref: '1:1',
      arabic_uthmani: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
      rasm: 'بسم ٱلله ٱلرحمن ٱلرحيم',
      roots_arabic: ['ر-ح-م'],
      resolved_roots: [],
      meal_turkish: 'Bütün varlığı koşulsuz sarıp yaşatan, sürekli koruyup esirgeyen Allah’ın adıyla.',
      council_notes: '',
      audit_stage_1: '',
      audit_stage_2: '',
    },
    {
      surah: 1,
      ayah: 2,
      ref: '1:2',
      arabic_uthmani: 'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ',
      rasm: 'ٱلحمد لله رب ٱلعلمين',
      roots_arabic: ['ح-م-د', 'ر-ب-ب'],
      resolved_roots: [],
      meal_turkish: 'Bütün bilinçli övgü, tüm varlık katmanlarını besleyip olgunlaştıran Allah’a özgüdür.',
      council_notes: '',
      audit_stage_1: '',
      audit_stage_2: '',
    },
  ];

  const rootsMap = new Map<string, TefsirRootRecordInput>([
    [
      'rahmet_rhm',
      {
        summary: {
          slug: 'rahmet_rhm',
          root: 'ر-ح-م',
          root_latin: 'r-h-m',
          concept_name: 'Rahmet',
          rank: 10,
          total_occurrences: 339,
          unique_ayahs_count: 268,
          physical_core: 'Ana rahminin savunmasız canlıyı çepeçevre sarıp beslemesi.',
          unified_core_mechanism: 'Koşulsuz yaşatma, besleme ve koruma mekanizması.',
          opposite_roots: ['ق-س-و'],
          stage_id: 'etap_1',
          stage_label: 'Etap 1',
        },
        physicalCore: 'Ana rahminin savunmasız canlıyı çepeçevre sarıp beslemesi.',
        unifiedCore: 'Koşulsuz yaşatma, besleme ve koruma mekanizması.',
        anchorAyahs: ['6:54'],
        oppositeRootsRaw: ['ق-س-و'],
        furukPairedConcepts: [],
        furukDifference: '',
      },
    ],
    [
      'hamd_hmd',
      {
        summary: {
          slug: 'hamd_hmd',
          root: 'ح-م-د',
          root_latin: 'h-m-d',
          concept_name: 'Hamd',
          rank: 40,
          total_occurrences: 63,
          unique_ayahs_count: 61,
          physical_core: 'Bilinçli idrakle hak edilmiş övgü sunmak.',
          unified_core_mechanism: 'Yetkinlik ve iyiliği kavrayarak bilinçli övgüyle yüceltmek.',
          opposite_roots: [],
          stage_id: 'etap_1',
          stage_label: 'Etap 1',
        },
        physicalCore: 'Bilinçli idrakle hak edilmiş övgü sunmak.',
        unifiedCore: 'Yetkinlik ve iyiliği kavrayarak bilinçli övgüyle yüceltmek.',
        anchorAyahs: ['17:111'],
        oppositeRootsRaw: [],
        furukPairedConcepts: [],
        furukDifference: '',
      },
    ],
    [
      'rabb_rbb',
      {
        summary: {
          slug: 'rabb_rbb',
          root: 'ر-ب-ب',
          root_latin: 'r-b-b',
          concept_name: 'Rabb',
          rank: 3,
          total_occurrences: 975,
          unique_ayahs_count: 850,
          physical_core: 'Bir varlığı sıfırdan besleyip adım adım olgunluğa ulaştırmak.',
          unified_core_mechanism: 'Kesintisiz gözetip besleyerek olgunlaştıran yetiştirici güç.',
          opposite_roots: [],
          stage_id: 'etap_1',
          stage_label: 'Etap 1',
        },
        physicalCore: 'Bir varlığı sıfırdan besleyip adım adım olgunluğa ulaştırmak.',
        unifiedCore: 'Kesintisiz gözetip besleyerek olgunlaştıran yetiştirici güç.',
        anchorAyahs: ['96:1'],
        oppositeRootsRaw: [],
        furukPairedConcepts: [],
        furukDifference: '',
      },
    ],
    [
      'kasvet_qsw',
      {
        summary: {
          slug: 'kasvet_qsw',
          root: 'ق-س-و',
          root_latin: 'q-s-w',
          concept_name: 'Kasvet',
          rank: 500,
          total_occurrences: 7,
          unique_ayahs_count: 7,
          physical_core: 'Taş gibi katılaşıp duyarsızlaşmak.',
          unified_core_mechanism: 'Merhametten kopup katılaşma ve sertleşme hali.',
          opposite_roots: ['ر-ح-م'],
          stage_id: 'etap_3',
          stage_label: 'Etap 3',
        },
        physicalCore: 'Taş gibi katılaşıp duyarsızlaşmak.',
        unifiedCore: 'Merhametten kopup katılaşma ve sertleşme hali.',
        anchorAyahs: ['2:74'],
        oppositeRootsRaw: ['ر-ح-م'],
        furukPairedConcepts: [],
        furukDifference: '',
      },
    ],
  ]);

  const slugByAr: Record<string, string> = {
    'ر-ح-م': 'rahmet_rhm',
    'ح-م-د': 'hamd_hmd',
    'ر-ب-ب': 'rabb_rbb',
    'ق-س-و': 'kasvet_qsw',
  };

  return {
    profile,
    surahAyahs: ayahs,
    mesaniBlocks: normalizeMesaniBlocks(
      [{ block: '1:1-2', theme: 'Varlığın kaynağına yöneliş ve bilinçli övgü' }],
      1,
      2,
      profile.ozet_sade
    ),
    mode,
    getSlugByArabic: (ar) => slugByAr[ar] ?? null,
    getRootBySlug: (slug) => rootsMap.get(slug) ?? null,
    getRootByArabic: (ar) => {
      const slug = slugByAr[ar];
      return slug ? rootsMap.get(slug) ?? null : null;
    },
    getFirstRevelation: (ar) => {
      if (ar === 'ح-م-د') {
        return {
          rootCanon: 'حمد',
          rootArabic: 'ح-م-د',
          surah: 1,
          ayah: 2,
          ref: '1:2',
          surahName: 'Fâtiha',
          revelationRank: 5,
        };
      }
      if (ar === 'ر-ب-ب') {
        return {
          rootCanon: 'ربب',
          rootArabic: 'ر-ب-ب',
          surah: 96,
          ayah: 1,
          ref: '96:1',
          surahName: 'Alak',
          revelationRank: 1,
        };
      }
      return null;
    },
    getOccurrencesBySlug: (slug) => {
      if (slug === 'rahmet_rhm') {
        return [
          {
            surah: 6,
            ayah: 54,
            ref: '6:54',
            surahName: 'En’âm',
            wordPosition: 1,
            targetWordUthmani: 'ٱلرَّحْمَةَ',
            literalIrab: 'İsim',
            contextualMeaning: 'Koşulsuz yaşatma ve koruma ilkesi',
          },
        ];
      }
      if (slug === 'kasvet_qsw') {
        return [
          {
            surah: 2,
            ayah: 74,
            ref: '2:74',
            surahName: 'Bakara',
            wordPosition: 1,
            targetWordUthmani: 'قَسَتْ',
            literalIrab: 'Fiil',
            contextualMeaning: 'Kalplerin taş gibi katılaşması',
          },
        ];
      }
      if (slug === 'rabb_rbb') {
        return [
          {
            surah: 96,
            ayah: 1,
            ref: '96:1',
            surahName: 'Alak',
            wordPosition: 3,
            targetWordUthmani: 'رَبِّكَ',
            literalIrab: 'İsim',
            contextualMeaning: 'Seni besleyip olgunlaştıran',
          },
          {
            surah: 2,
            ayah: 21,
            ref: '2:21',
            surahName: 'Bakara',
            wordPosition: 3,
            targetWordUthmani: 'رَبَّكُمُ',
            literalIrab: 'İsim',
            contextualMeaning: 'Sizi besleyip olgunlaştıran',
          },
        ];
      }
      return [];
    },
    getAyahOccurrencesForRef: () => new Map(),
    getMealTurkishByRef: (ref) => {
      const meals: Record<string, string> = {
        '6:54': 'Sizi besleyip olgunlaştıran kendi üzerine sarıp yaşatmayı yazmıştır.',
        '2:74': 'Sonra kalpleriniz taş gibi katılaştı.',
        '96:1': 'Seni besleyip olgunlaştıran, ölçüyle var edenin adıyla oku!',
        '2:21': 'Sizi besleyip olgunlaştırana gönülden boyun eğip emek sunun.',
      };
      return meals[ref] ?? null;
    },
    getWordInfosForRef: () => [],
  };
}

test('synthesizeAyahTefsir differentiates Standart (Mushaf) and İniş (Nüzûl) perspectives cleanly', () => {
  const mushafEntry = synthesizeAyahTefsir(1, createMockContext('mushaf'));
  const revEntry = synthesizeAyahTefsir(1, createMockContext('revelation'));

  assert.equal(mushafEntry.active_lens.mode, 'mushaf');
  assert.equal(revEntry.active_lens.mode, 'revelation');
  assert.notEqual(mushafEntry.active_lens.commentary, revEntry.active_lens.commentary);

  // In revelation mode, ح-م-د is detected as first appearing in 1:2, and ر-ب-ب traces back to Alak 96:1 (#1)!
  assert.ok(revEntry.active_lens.commentary.includes('ilk kez bu ayette'));
  assert.ok(mushafEntry.active_lens.commentary.includes('Standart (Mushaf)'));

  // In revelation mode, earlier revelation proof (96:1) is prioritized and tagged as 'earlier'!
  const rabbProof = revEntry.dogrulama_ayetleri.find((p) => p.ref === '96:1');
  assert.ok(rabbProof, 'revelation mode should surface earlier 96:1 proof');
  assert.equal(rabbProof.chronology_tag, 'earlier');
});

test('synthesizeAyahTefsir detects Rahmân ↔ Rahîm intra-ayah Furûk and Mesânî opposite proofs', () => {
  const entry = synthesizeAyahTefsir(0, createMockContext('mushaf'));
  assert.ok(
    entry.ayni_ayet_furuk.some((f) => f.pair_label.includes('Rahmân')),
    'should detect Rahmân vs Rahîm Furûk'
  );
  assert.ok(
    entry.dogrulama_ayetleri.some((p) => p.kind === 'mesani_opposite' && p.ref === '2:74'),
    'should attach verified Mesânî opposite ayah proof'
  );
});

test('parseTefsirRulesMarkdown parses headings and body sections cleanly', () => {
  const doc = parseTefsirRulesMarkdown('# Ana Başlık\n\n## 1. Kural\nMetin satırı.\n\n## 2. Kural\nİkinci bölüm.');
  assert.equal(doc.title, 'Ana Başlık');
  assert.equal(doc.sections.length, 2);
  assert.equal(doc.sections[0].heading, '1. Kural');
});

test('cleanForBeginnerReader preserves ellipses, strips italic markdown & lexicon lead-ins, and keeps quotes/parens balanced', () => {
  const ellipsisInput = 'Ve onların ... olduğu (*Pr-ʿꜣ* kökenli ifade)';
  const ellipsisOut = cleanForBeginnerReader(ellipsisInput, 120);
  assert.ok(ellipsisOut.includes('…'), 'should preserve ellipsis cleanly');
  assert.ok(!ellipsisOut.includes('*'), 'should strip single-asterisk italic markdown');
  assert.ok(!ellipsisOut.includes('onların. olduğu'), 'must not corrupt ... into single period');

  const lexiconInput =
    "Lisânü'l-Arab'ın berrak fiziksel ayrımına göre: bir şeyi söndürmek ve üstünü örtmek farklıdır.";
  const lexiconOut = cleanForBeginnerReader(lexiconInput, 220);
  assert.ok(!/Lisân/i.test(lexiconOut), 'should strip non-parenthesized classical lexicon lead-in');
  assert.ok(lexiconOut.toLocaleLowerCase('tr-TR').includes('bir şeyi söndürmek'));

  const quoteSplitInput =
    'Kesin reddetme ve azar edatı — önceki iddiayı veya tutumu sertçe kesip reddeder ("asla! / hayır, hiç de öyle değil!"). Ardından gelen cümle bunu pekiştirir.';
  const quoteOut = cleanForBeginnerReader(quoteSplitInput, 120);
  const openParens = (quoteOut.match(/\(/g) || []).length;
  const closeParens = (quoteOut.match(/\)/g) || []).length;
  const doubleQuotes = (quoteOut.match(/"/g) || []).length;
  assert.equal(openParens, closeParens, `parentheses must stay balanced: ${quoteOut}`);
  assert.equal(doubleQuotes % 2, 0, `double quotes must stay balanced: ${quoteOut}`);
});

test('synthesizeAyahTefsir builds balanced two-sided Hurûf-u Mukattaa commentary for standalone (2:1) and composite (68:1) openings', () => {
  const makeHurufCtx = (
    surah: number,
    name: string,
    revRank: number,
    period: 'Mekkî' | 'Medenî',
    ayah: MealAyahEntry,
    nextAyah?: MealAyahEntry
  ): TefsirEngineContext => {
    const base = createMockContext('revelation');
    return {
      ...base,
      profile: {
        ...base.profile,
        surah,
        name,
        revelation_rank: revRank,
        mushaf_rank: surah,
        period,
      },
      surahAyahs: nextAyah ? [ayah, nextAyah] : [ayah],
      surahHurufStats: {
        surah,
        entries: [
          {
            ref: ayah.ref,
            ayah: ayah.ayah,
            arabic: surah === 2 ? 'الٓمٓ' : 'نٓ',
            turkish_reading: surah === 2 ? 'Elif-Lâm-Mîm' : 'Nûn',
            letters:
              surah === 2
                ? [
                    { letter: 'ا', turkish_name: 'Elif', count: 4502, share_pct: 17.6 },
                    { letter: 'ل', turkish_name: 'Lâm', count: 3202, share_pct: 12.5 },
                    { letter: 'م', turkish_name: 'Mîm', count: 2195, share_pct: 8.6 },
                  ]
                : [{ letter: 'ن', turkish_name: 'Nûn', count: 133, share_pct: 10.6 }],
            opening_letters_total: surah === 2 ? 9899 : 133,
            opening_letters_share_pct: surah === 2 ? 38.7 : 10.6,
          },
        ],
        combined_letters: [],
        combined_total: surah === 2 ? 9899 : 133,
        combined_share_pct: surah === 2 ? 38.7 : 10.6,
        total_surah_letters: surah === 2 ? 25580 : 1254,
        methodology_note: 'Rasm-ı Osmânî sayımı.',
      },
    };
  };

  // Standalone 2:1
  const bakaraEntry = synthesizeAyahTefsir(
    0,
    makeHurufCtx(
      2,
      'Bakara',
      87,
      'Medenî',
      {
        surah: 2,
        ayah: 1,
        ref: '2:1',
        arabic_uthmani: 'الٓمٓ',
        rasm: 'الم',
        roots_arabic: [],
        resolved_roots: [],
        meal_turkish: 'Elif, Lâm, Mîm.',
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
      {
        surah: 2,
        ayah: 2,
        ref: '2:2',
        arabic_uthmani: 'ذَٰلِكَ ٱلْكِتَٰبُ',
        rasm: 'ذلك ٱلكتب',
        roots_arabic: ['ك-ت-ب'],
        resolved_roots: [],
        meal_turkish: 'İşte bu Kitap...',
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      }
    )
  );

  assert.ok(bakaraEntry.huruf_muqattaat_tefsiri, '2:1 must include huruf_muqattaat_tefsiri');
  assert.equal(bakaraEntry.huruf_muqattaat_tefsiri!.is_standalone, true);
  assert.equal(bakaraEntry.huruf_muqattaat_tefsiri!.turkish_reading, 'Elif-Lâm-Mîm');
  assert.ok(!/uydurma|kehanet|şifre/i.test(bakaraEntry.sade_anlatim));
  assert.ok(bakaraEntry.huruf_muqattaat_tefsiri!.klasik_ve_ihtiyatli_yaklasim.includes('Allah’a bırakır'));
  assert.ok(bakaraEntry.huruf_muqattaat_tefsiri!.yapisal_ve_istatistiksel_yaklasim.includes('9.899'));
  assert.ok(bakaraEntry.active_lens.commentary.includes('Medenî dönemin ilk kesik harfli suresidir'));

  // Composite 68:1 (has roots + opening letter Nûn!)
  const kalemEntry = synthesizeAyahTefsir(
    0,
    makeHurufCtx(68, 'Kalem', 2, 'Mekkî', {
      surah: 68,
      ayah: 1,
      ref: '68:1',
      arabic_uthmani: 'نٓ ۚ وَٱلْقَلَمِ وَمَا يَسْطُرُونَ',
      rasm: 'ن وٱلقلم وما يسطرون',
      roots_arabic: ['ر-ب-ب'],
      resolved_roots: [],
      meal_turkish: 'Nûn. Kaleme ve satır satır yazdıklarına andolsun.',
      council_notes: '',
      audit_stage_1: '',
      audit_stage_2: '',
    })
  );

  assert.ok(kalemEntry.huruf_muqattaat_tefsiri, '68:1 composite ayah must include huruf_muqattaat_tefsiri');
  assert.equal(kalemEntry.huruf_muqattaat_tefsiri!.is_standalone, false);
  assert.equal(kalemEntry.huruf_muqattaat_tefsiri!.revelation_opening_rank, 1);
  assert.ok(kalemEntry.sade_anlatim.includes('Nûn'));
});

test('synthesizeAyahTefsir attaches dedicated special commentary for Bakara 2:31 without altering meal_turkish', () => {
  const base = createMockContext('mushaf');
  const meal231 =
    "Ve Âdem'e bütün adları öğretti; sonra onları görevli elçi varlıklara sunup: Doğru sözlüler iseniz şunların adlarını bana bildirin, dedi.";
  const ctx231: TefsirEngineContext = {
    ...base,
    profile: {
      ...base.profile,
      surah: 2,
      name: 'Bakara',
      mushaf_rank: 2,
      revelation_rank: 87,
      period: 'Medenî',
    },
    surahAyahs: [
      {
        surah: 2,
        ayah: 31,
        ref: '2:31',
        arabic_uthmani:
          'وَعَلَّمَ ءَادَمَ ٱلْأَسْمَآءَ كُلَّهَا ثُمَّ عَرَضَهُمْ عَلَى ٱلْمَلَٰٓئِكَةِ فَقَالَ أَنۢبِـُٔونِى بِأَسْمَآءِ هَٰٓؤُلَآءِ إِن كُنتُمْ صَٰدِقِينَ',
        rasm: 'وعلم ءادم ٱلأسماء كلها ثم عرضهم على ٱلملئكة فقال أنبـونى بأسماء هؤلاء إن كنتم صدقين',
        roots_arabic: ['ع-ل-م', 'س-م-و', 'ع-ر-ض', 'ن-ب-أ', 'ص-د-ق'],
        resolved_roots: [],
        meal_turkish: meal231,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
    ],
  };

  const entry231 = synthesizeAyahTefsir(0, ctx231);
  assert.equal(entry231.meal_turkish, meal231, 'translation must stay purely untouched');
  assert.ok(entry231.ozel_aciklama, '2:31 must include ozel_aciklama');
  assert.equal(entry231.ozel_aciklama!.key_points.length, 5);
  assert.equal(entry231.ozel_aciklama!.perspectives.length, 2);
  assert.ok(entry231.ozel_aciklama!.intro.includes('bütün adlar'));
  assert.ok(entry231.ozel_aciklama!.key_points.some((p) => p.arabic === 'عَرَضَهُمْ'));
  assert.ok(entry231.ozel_aciklama!.key_points.some((p) => p.arabic === 'هَٰٓؤُلَآءِ'));
  assert.ok(entry231.ozel_aciklama!.key_points.some((p) => p.arabic === 'ءَادَمَ'));
  assert.ok(entry231.ozel_aciklama!.perspectives.some((p) => p.heading.includes('Eşyanın isimleri')));
  assert.ok(entry231.ozel_aciklama!.perspectives.some((p) => p.heading.includes('Allah’ın isimleri')));

  // Non-special ayahs should have ozel_aciklama = null
  const regularEntry = synthesizeAyahTefsir(0, base);
  assert.equal(regularEntry.ozel_aciklama, null);
});

test('synthesizeAyahTefsir attaches dedicated special commentary for Bakara 2:54 explaining faqtulu anfusakum', () => {
  const base = createMockContext('mushaf');
  const meal254 =
    'Hani Musa topluluğuna şöyle demişti: Ey topluluğum, kuşkusuz siz buzağıyı odak edinmekle kendi benliklerinize eğrilik ve aşırılık ettiniz; öyleyse sizi varlığa çıkarana yönelip dönün ve benliklerinizin direncini kırıp etkisizleştirin. Bu, sizi varlığa çıkaran katında sizin için daha iyidir. Bunun üzerine o dönüşünüzü karşıladı; kuşkusuz dönüşleri bolca karşılayan ve kuşatıcı biçimde esirgeyen yalnızca odur.';
  const ctx254: TefsirEngineContext = {
    ...base,
    profile: {
      ...base.profile,
      surah: 2,
      name: 'Bakara',
      mushaf_rank: 2,
      revelation_rank: 87,
      period: 'Medenî',
    },
    surahAyahs: [
      {
        surah: 2,
        ayah: 54,
        ref: '2:54',
        arabic_uthmani:
          'وَإِذْ قَالَ مُوسَىٰ لِقَوْمِهِۦ يَٰقَوْمِ إِنَّكُمْ ظَلَمْتُمْ أَنفُسَكُم بِٱتِّخَاذِكُمُ ٱلْعِجْلَ فَتُوبُوٓا۟ إِلَىٰ بَارِئِكُمْ فَٱقْتُلُوٓا۟ أَنفُسَكُمْ ذَٰلِكُمْ خَيْرٌ لَّكُمْ عِندَ بَارِئِكُمْ فَتَابَ عَلَيْكُمْ إِنَّهُۥ هُوَ ٱلتَّوَّابُ ٱلرَّحِيمُ',
        rasm: 'وإذ قال موسى لقومه يقوم إنكم ظلمتم أنفسكم بٱتخاذكم ٱلعجل فتوبوا إلى بارئكم فٱقتلوا أنفسكم ذلكم خير لكم عند بارئكم فتاب عليكم إنه هو ٱلتواب ٱلرحيم',
        roots_arabic: ['ق-و-ل', 'ق-و-م', 'ظ-ل-م', 'ن-ف-س', 'أ-خ-ذ', 'ع-ج-ل', 'ت-و-ب', 'ب-ر-أ', 'ق-ت-ل', 'خ-ي-ر', 'ع-ن-د', 'ر-ح-م'],
        resolved_roots: [],
        meal_turkish: meal254,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
    ],
  };

  const entry254 = synthesizeAyahTefsir(0, ctx254);
  assert.equal(entry254.meal_turkish, meal254);
  assert.ok(!entry254.meal_turkish.includes('kendinizi öldürün'));
  assert.ok(entry254.ozel_aciklama, '2:54 must include ozel_aciklama');
  assert.equal(entry254.ozel_aciklama!.key_points.length, 4);
  assert.equal(entry254.ozel_aciklama!.perspectives.length, 2);
  assert.ok(entry254.ozel_aciklama!.key_points.some((p) => p.arabic === 'فَٱقْتُلُوٓا۟'));
  assert.ok(entry254.ozel_aciklama!.key_points.some((p) => p.arabic === 'أَنفُسَكُمْ'));
});

test('synthesizeAyahTefsir attaches dedicated special commentary for Nisâ 4:66', () => {
  const base = createMockContext('mushaf');
  const meal466 =
    'Onlara: Benliklerinizin direncini kırıp etkisizleştirin ya da yurtlarınızdan çıkın, diye yazmış olsaydık, içlerinden pek azı dışında bunu yapmazlardı. Oysa kendilerine verilen öğüdü yerine getirselerdi, onlar için daha iyi ve ayakta duruşlarını çok daha sağlamlaştırıcı olurdu.';
  const ctx466: TefsirEngineContext = {
    ...base,
    profile: {
      ...base.profile,
      surah: 4,
      name: 'Nisâ',
      mushaf_rank: 4,
      revelation_rank: 92,
      period: 'Medenî',
    },
    surahAyahs: [
      {
        surah: 4,
        ayah: 66,
        ref: '4:66',
        arabic_uthmani:
          'وَلَوْ أَنَّا كَتَبْنَا عَلَيْهِمْ أَنِ ٱقْتُلُوٓا۟ أَنفُسَكُمْ أَوِ ٱخْرُجُوا۟ مِن دِيَٰرِكُم مَّا فَعَلُوهُ إِلَّا قَلِيلٌ مِّنْهُمْ وَلَوْ أَنَّهُمْ فَعَلُوا۟ مَا يُوعَظُونَ بِهِۦ لَكَانَ خَيْرًا لَّهُمْ وَأَشَدَّ تَثْبِيتًا',
        rasm: 'ولو أنا كتبنا عليهم أن ٱقتلوا أنفسكم أو ٱخرجوا من ديركم ما فعلوه إلا قليل منهم ولو أنهم فعلوا ما يوعظون به لكان خيرا لهم وأشد تثبيتا',
        roots_arabic: ['ك-ت-ب', 'ق-ت-ل', 'ن-ف-س', 'خ-ر-ج', 'د-و-ر', 'ف-ع-ل', 'ق-ل-ل', 'و-ع-ظ', 'خ-ي-ر', 'ش-د-د', 'ث-ب-ت'],
        resolved_roots: [],
        meal_turkish: meal466,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
    ],
  };

  const entry466 = synthesizeAyahTefsir(0, ctx466);
  assert.equal(entry466.meal_turkish, meal466);
  assert.ok(!entry466.meal_turkish.includes('Kendi canlarınıza kıyın'));
  assert.ok(entry466.ozel_aciklama, '4:66 must include ozel_aciklama');
  assert.equal(entry466.ozel_aciklama!.key_points.length, 4);
  assert.equal(entry466.ozel_aciklama!.perspectives.length, 2);
});

test('synthesizeAyahTefsir attaches shared special commentary for Bakara 2:55 and 2:56', () => {
  const base = createMockContext('mushaf');
  const meal255 =
    "Hani siz: Ey Musa, Allah'ı açıkça görmedikçe sana kesinlikle güvenle bağlanmayacağız, demiştiniz de gözleriniz bakıp dururken sizi yıldırımlı sarsıntı yakalayıvermişti.";
  const meal256 =
    'Sonra değer bilip karşılık vermeniz umuduyla ölümünüzün ardından sizi ayağa kaldırdık.';

  const ctx25556: TefsirEngineContext = {
    ...base,
    profile: {
      ...base.profile,
      surah: 2,
      name: 'Bakara',
      mushaf_rank: 2,
      revelation_rank: 87,
      period: 'Medenî',
    },
    surahAyahs: [
      {
        surah: 2,
        ayah: 55,
        ref: '2:55',
        arabic_uthmani:
          'وَإِذْ قُلْتُمْ يَٰمُوسَىٰ لَن نُّؤْمِنَ لَكَ حَتَّىٰ نَرَى ٱللَّهَ جَهْرَةً فَأَخَذَتْكُمُ ٱلصَّٰعِقَةُ وَأَنتُمْ تَنظُرُونَ',
        rasm: 'وإذ قلتم يموسى لن نؤمن لك حتى نرى ٱلله جهرة فأخذتكم ٱلصعقة وأنتم تنظرون',
        roots_arabic: ['ق-و-ل', 'أ-م-ن', 'ر-أ-ي', 'أ-ل-ه', 'ج-ه-ر', 'أ-خ-ذ', 'ص-ع-ق', 'ن-ظ-ر'],
        resolved_roots: [],
        meal_turkish: meal255,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
      {
        surah: 2,
        ayah: 56,
        ref: '2:56',
        arabic_uthmani: 'ثُمَّ بَعَثْنَٰكُم مِّنۢ بَعْدِ مَوْتِكُمْ لَعَلَّكُمْ تَشْكُرُونَ',
        rasm: 'ثم بعثنكم من بعد موتكم لعلكم تشكرون',
        roots_arabic: ['ب-ع-ث', 'ب-ع-د', 'م-و-ت', 'ش-ك-ر'],
        resolved_roots: [],
        meal_turkish: meal256,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
    ],
  };

  const entry255 = synthesizeAyahTefsir(0, ctx25556);
  const entry256 = synthesizeAyahTefsir(1, ctx25556);

  assert.equal(entry255.meal_turkish, meal255);
  assert.equal(entry256.meal_turkish, meal256);
  assert.ok(!entry256.meal_turkish.includes('yeniden dirilttik'));
  assert.ok(entry255.ozel_aciklama, '2:55 must include ozel_aciklama');
  assert.ok(entry256.ozel_aciklama, '2:56 must include ozel_aciklama');
  assert.equal(entry255.ozel_aciklama!.title, entry256.ozel_aciklama!.title);
  assert.equal(entry256.ozel_aciklama!.key_points.length, 4);
  assert.equal(entry256.ozel_aciklama!.perspectives.length, 2);
});

test('synthesizeAyahTefsir attaches shared special commentary for Bakara 2:47 and 2:122', () => {
  const base = createMockContext('mushaf');
  const meal247 =
    'Ey İsrailoğulları, size sunduğum iyiliğimi ve sizi topluluklar üzerinde artı payla öne çıkardığımı anımsayın.';

  const ctx247: TefsirEngineContext = {
    ...base,
    profile: {
      ...base.profile,
      surah: 2,
      name: 'Bakara',
      mushaf_rank: 2,
      revelation_rank: 87,
      period: 'Medenî',
    },
    surahAyahs: [
      {
        surah: 2,
        ayah: 47,
        ref: '2:47',
        arabic_uthmani:
          'يَٰبَنِىٓ إِسْرَٰٓءِيلَ ٱذْكُرُوا۟ نِعْمَتِىَ ٱلَّتِىٓ أَنْعَمْتُ عَلَيْكُمْ وَأَنِّى فَضَّلْتُكُمْ عَلَى ٱلْعَٰلَمِينَ',
        rasm: 'يبني إسرءيل ٱذكروا نعمتي ٱلتي أنعمت عليكم وأني فضلتكم على ٱلعلمين',
        roots_arabic: ['ب-ن-ي', 'ذ-ك-ر', 'ن-ع-م', 'ف-ض-ل', 'ع-ل-م'],
        resolved_roots: [],
        meal_turkish: meal247,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
      {
        surah: 2,
        ayah: 122,
        ref: '2:122',
        arabic_uthmani:
          'يَٰبَنِىٓ إِسْرَٰٓءِيلَ ٱذْكُرُوا۟ نِعْمَتِىَ ٱلَّتِىٓ أَنْعَمْتُ عَلَيْكُمْ وَأَنِّى فَضَّلْتُكُمْ عَلَى ٱلْعَٰلَمِينَ',
        rasm: 'يبني إسرءيل ٱذكروا نعمتي ٱلتي أنعمت عليكم وأني فضلتكم على ٱلعلمين',
        roots_arabic: ['ب-ن-ي', 'ذ-ك-ر', 'ن-ع-م', 'ف-ض-ل', 'ع-ل-م'],
        resolved_roots: [],
        meal_turkish: meal247,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
    ],
  };

  const entry247 = synthesizeAyahTefsir(0, ctx247);
  const entry2122 = synthesizeAyahTefsir(1, ctx247);

  assert.equal(entry247.meal_turkish, meal247);
  assert.ok(!entry247.meal_turkish.includes('bütün topluluklara üstün'));
  assert.ok(entry247.ozel_aciklama, '2:47 must include ozel_aciklama');
  assert.ok(entry2122.ozel_aciklama, '2:122 must include ozel_aciklama');
  assert.equal(entry247.ozel_aciklama!.title, entry2122.ozel_aciklama!.title);
  assert.equal(entry247.ozel_aciklama!.key_points.length, 4);
  assert.equal(entry247.ozel_aciklama!.perspectives.length, 2);
});

test('synthesizeAyahTefsir attaches dedicated special commentary for Nisâ 4:34', () => {
  const base = createMockContext('mushaf');
  const meal434 =
    "Erkekler, Allah'ın kimine kiminden ayrı nitelik ve artı pay vermesi ve mallarından geçimlik sağlamaları dolayısıyla kadınları koruyup geçimlerini üstlenerek ayakta tutanlardır.";

  const ctx434: TefsirEngineContext = {
    ...base,
    profile: {
      ...base.profile,
      surah: 4,
      name: 'Nisâ',
      mushaf_rank: 4,
      revelation_rank: 92,
      period: 'Medenî',
    },
    surahAyahs: [
      {
        surah: 4,
        ayah: 34,
        ref: '4:34',
        arabic_uthmani:
          'ٱلرِّجَالُ قَوَّٰمُونَ عَلَى ٱلنِّسَآءِ بِمَا فَضَّلَ ٱللَّهُ بَعْضَهُمْ عَلَىٰ بَعْضٍ وَبِمَآ أَنفَقُوا۟ مِنْ أَمْوَٰلِهِمْ',
        rasm: 'ٱلرجال قومون على ٱلنساء بما فضل ٱلله بعضهم على بعض وبما أنفقوا من أمولهم',
        roots_arabic: ['ر-ج-ل', 'ق-و-م', 'ن-س-و', 'ف-ض-ل', 'ن-ف-ق', 'م-و-ل'],
        resolved_roots: [],
        meal_turkish: meal434,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
    ],
  };

  const entry434 = synthesizeAyahTefsir(0, ctx434);
  assert.equal(entry434.meal_turkish, meal434);
  assert.ok(!entry434.meal_turkish.includes('üstün kılması'));
  assert.ok(entry434.ozel_aciklama, '4:34 must include ozel_aciklama');
  assert.equal(entry434.ozel_aciklama!.key_points.length, 4);
  assert.equal(entry434.ozel_aciklama!.perspectives.length, 2);
});

test('synthesizeAyahTefsir attaches balanced special commentaries for Bakara 2:65, 2:73, and 2:106', () => {
  const base = createMockContext('mushaf');
  const ctxBakara: TefsirEngineContext = {
    ...base,
    profile: {
      ...base.profile,
      surah: 2,
      name: 'Bakara',
      mushaf_rank: 2,
      revelation_rank: 87,
      period: 'Medenî',
    },
    surahAyahs: [
      {
        surah: 2,
        ayah: 65,
        ref: '2:65',
        arabic_uthmani:
          'وَلَقَدْ عَلِمْتُمُ ٱلَّذِينَ ٱعْتَدَوْا۟ مِنكُمْ فِى ٱلسَّبْتِ فَقُلْنَا لَهُمْ كُونُوا۟ قِرَدَةً خَٰسِـِٔينَ',
        rasm: 'ولقد علمتم ٱلذين ٱعتدوا منكم في ٱلسبت فقلنا لهم كونوا قردة خسئين',
        roots_arabic: ['ع-ل-م', 'ع-د-و', 'س-ب-ت', 'ق-و-ل', 'ك-و-ن', 'ق-ر-د', 'خ-س-أ'],
        resolved_roots: [],
        meal_turkish:
          'Andolsun içinizden cumartesi yasağında ölçüyü aşanları kesinlikle biliyorsunuz; biz onlara: Aşağılanıp kovulmuş maymunlar olun, dedik.',
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
      {
        surah: 2,
        ayah: 73,
        ref: '2:73',
        arabic_uthmani:
          'فَقُلْنَا ٱضْرِبُوهُ بِبَعْضِهَا كَذَٰلِكَ يُحْىِ ٱللَّهُ ٱلْمَوْتَىٰ وَيُرِيكُمْ ءَايَٰتِهِۦ لَعَلَّكُمْ تَعْقِلُونَ',
        rasm: 'فقلنا ٱضربوه ببعضها كذلك يحي ٱلله ٱلموتى ويريكم ءايته لعلكم تعقلون',
        roots_arabic: ['ق-و-ل', 'ض-ر-ب', 'ب-ع-ض', 'ح-ي-ي', 'م-و-ت', 'ر-أ-ي', 'أ-ي-ي', 'ع-ق-ل'],
        resolved_roots: [],
        meal_turkish:
          'Bunun üzerine: Ona bir bölümüyle vurun, dedik. Allah ölüleri işte böyle diriltir ve usunuzu çalıştırıp kavrayasınız diye göstergelerini gözlerinizin önüne serer.',
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
      {
        surah: 2,
        ayah: 106,
        ref: '2:106',
        arabic_uthmani:
          'مَا نَنسَخْ مِنْ ءَايَةٍ أَوْ نُنسِهَا نَأْتِ بِخَيْرٍ مِّنْهَآ أَوْ مِثْلِهَآ أَلَمْ تَعْلَمْ أَنَّ ٱللَّهَ عَلَىٰ كُلِّ شَىْءٍ قَدِيرٌ',
        rasm: 'ما ننسخ من ءاية أو ننسها نأت بخير منها أو مثلها ألم تعلم أن ٱلله على كل شيء قدير',
        roots_arabic: ['ن-س-خ', 'أ-ي-ي', 'ن-س-ي', 'أ-ت-ي', 'خ-ي-ر', 'م-ث-ل', 'ع-ل-م', 'ق-د-ر'],
        resolved_roots: [],
        meal_turkish:
          "Hangi göstergenin yürürlüğünü kaldırır ya da onu unutturursak, ondan daha iyisini ya da onun bir benzerini getiririz. Allah'ın bütün varlıklara bütünüyle güç yetirdiğini bilmiyor musun?",
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
    ],
  };

  for (const idx of [0, 1, 2]) {
    const entry = synthesizeAyahTefsir(idx, ctxBakara);
    assert.ok(entry.ozel_aciklama, `${entry.ref} must include ozel_aciklama`);
    assert.equal(entry.ozel_aciklama!.key_points.length, 4);
    assert.equal(entry.ozel_aciklama!.perspectives.length, 2);
  }
});

test('synthesizeAyahTefsir attaches shared special commentary for Bakara 2:62 and Maide 5:69', () => {
  const base = createMockContext('mushaf');
  const meal262 =
    "Kuşkusuz güvenle bağlananlar, Yahudileşenler, Nasraniler ve Sabiiler içinden kim Allah'a ve son güne güvenle bağlanır ve onarıcı iş yaparsa, onların emek karşılıkları kendilerini besleyip olgunlaştıranın katındadır; onlara korku yoktur ve onlar üzülmeyeceklerdir.";
  const meal569 =
    "Kuşkusuz güvenle bağlananlar, Yahudileşmiş olanlar, Sabiiler ve Nasranilerden kim Allah'a ve son güne güvenle bağlanır ve onarıcı iş yaparsa, onlar için korku yoktur ve onlar üzülmeyeceklerdir.";

  const ctx262: TefsirEngineContext = {
    ...base,
    profile: {
      ...base.profile,
      surah: 2,
      name: 'Bakara',
      mushaf_rank: 2,
      revelation_rank: 87,
      period: 'Medenî',
    },
    surahAyahs: [
      {
        surah: 2,
        ayah: 62,
        ref: '2:62',
        arabic_uthmani:
          'إِنَّ ٱلَّذِينَ ءَامَنُوا۟ وَٱلَّذِينَ هَادُوا۟ وَٱلنَّصَٰرَىٰ وَٱلصَّٰبِـِٔينَ مَنْ ءَامَنَ بِٱللَّهِ وَٱلْيَوْمِ ٱلْءَاخِرِ وَعَمِلَ صَٰلِحًا فَلَهُمْ أَجْرُهُمْ عِندَ رَبِّهِمْ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ',
        rasm: 'إن ٱلذين ءامنوا وٱلذين هادوا وٱلنصرى وٱلصبـين من ءامن بٱلله وٱليوم ٱلءاخر وعمل صلحا فلهم أجرهم عند ربهم ولا خوف عليهم ولا هم يحزنون',
        roots_arabic: ['أ-م-ن', 'ه-و-د', 'ن-ص-ر', 'ص-ب-أ', 'أ-ل-ه', 'ي-و-م', 'أ-خ-ر', 'ع-م-ل', 'ص-ل-ح', 'أ-ج-ر', 'ع-ن-د', 'ر-ب-ب', 'خ-و-ف', 'ح-ز-ن'],
        resolved_roots: [],
        meal_turkish: meal262,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
      {
        surah: 5,
        ayah: 69,
        ref: '5:69',
        arabic_uthmani:
          'إِنَّ ٱلَّذِينَ ءَامَنُوا۟ وَٱلَّذِينَ هَادُوا۟ وَٱلصَّٰبِـُٔونَ وَٱلنَّصَٰرَىٰ مَنْ ءَامَنَ بِٱللَّهِ وَٱلْيَوْمِ ٱلْءَاخِرِ وَعَمِلَ صَٰلِحًا فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ',
        rasm: 'إن ٱلذين ءامنوا وٱلذين هادوا وٱلصبـون وٱلنصرى من ءامن بٱلله وٱليوم ٱلءاخر وعمل صلحا فلا خوف عليهم ولا هم يحزنون',
        roots_arabic: ['أ-م-ن', 'ه-و-د', 'ص-ب-أ', 'ن-ص-ر', 'أ-ل-ه', 'ي-و-م', 'أ-خ-ر', 'ع-م-ل', 'ص-ل-ح', 'خ-و-ف', 'ح-ز-ن'],
        resolved_roots: [],
        meal_turkish: meal569,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
    ],
  };

  const entry262 = synthesizeAyahTefsir(0, ctx262);
  const entry569 = synthesizeAyahTefsir(1, ctx262);

  assert.equal(entry262.meal_turkish, meal262);
  assert.ok(entry262.ozel_aciklama, '2:62 must include ozel_aciklama');
  assert.ok(entry569.ozel_aciklama, '5:69 must include ozel_aciklama');
  assert.equal(entry262.ozel_aciklama!.title, entry569.ozel_aciklama!.title);
  assert.equal(entry262.ozel_aciklama!.key_points.length, 4);
  assert.equal(entry262.ozel_aciklama!.perspectives.length, 2);
  assert.ok(entry262.ozel_aciklama!.key_points.some((p) => p.label.includes('Hristiyan')));
});

test('synthesizeAyahTefsir attaches dedicated special commentary for Bakara 2:61', () => {
  const base = createMockContext('mushaf');
  const meal261 =
    'Hani siz, "Ey Musa, tek tür yiyeceğe kesinlikle dayanamayacağız; bizim için seni besleyip olgunlaştırana yakar da bize yerin bitirdiği yeşilliklerinden, acurundan, sarımsağından, mercimeğinden ve soğanından çıkarsın!" demiştiniz. O da, "Daha iyi olanı daha düşük olanla mı değiştirmek istiyorsunuz? Bir kente inin; kuşkusuz istedikleriniz sizin için vardır!" dedi. Üzerlerine aşağılanmışlık ve düşkünlük damgası vuruldu; Allah katından bir öfke yüklenip döndüler. Bu, onların Allah\'ın göstergelerini örtüp geri çevirmeleri ve elçi bildiricileri gerçek bir gerekçe olmaksızın öldürmeleri yüzündendir; bu, başkaldırmaları ve ölçüyü aşıp durmaları yüzündendir.';

  const ctx261: TefsirEngineContext = {
    ...base,
    profile: {
      ...base.profile,
      surah: 2,
      name: 'Bakara',
      mushaf_rank: 2,
      revelation_rank: 87,
      period: 'Medenî',
    },
    surahAyahs: [
      {
        surah: 2,
        ayah: 61,
        ref: '2:61',
        arabic_uthmani:
          'وَإِذْ قُلْتُمْ يَٰمُوسَىٰ لَن نَّصْبِرَ عَلَىٰ طَعَامٍ وَٰحِدٍ فَٱدْعُ لَنَا رَبَّكَ يُخْرِجْ لَنَا مِمَّا تُنۢبِتُ ٱلْأَرْضُ مِنۢ بَقْلِهَا وَقِثَّآئِهَا وَفُومِهَا وَعَدَسِهَا وَبَصَلِهَا قَالَ أَتَسْتَبْدِلُونَ ٱلَّذِى هُوَ أَدْنَىٰ بِٱلَّذِى هُوَ خَيْرٌ ٱهْبِطُوا۟ مِصْرًا فَإِنَّ لَكُم مَّا سَأَلْتُمْ وَضُرِبَتْ عَلَيْهِمُ ٱلذِّلَّةُ وَٱلْمَسْكَنَةُ وَبَآءُو بِغَضَبٍ مِّنَ ٱللَّهِ ذَٰلِكَ بِأَنَّهُمْ كَانُوا۟ يَكْفُرُونَ بِـَٔايَٰتِ ٱللَّهِ وَيَقْتُلُونَ ٱلنَّبِيِّۦنَ بِغَيْرِ ٱلْحَقِّ ذَٰلِكَ بِمَا عَصَوا۟ وَّكَانُوا۟ يَعْتَدُونَ',
        rasm: 'وإذ قلتم يموسى لن نصبر على طعام وحد فٱدع لنا ربك يخرج لنا مما تنبت ٱلأرض من بقلها وقثائها وفومها وعدسها وبصلها قال أتستبدلون ٱلذى هو أدنى بٱلذى هو خير ٱهبطوا مصرا فإن لكم ما سألتم وضربت عليهم ٱلذلة وٱلمسكنة وباءو بغضب من ٱلله ذلك بأنهم كانوا يكفرون بـايت ٱلله ويقتلون ٱلنبين بغير ٱلحق ذلك بما عصوا وكانوا يعتدون',
        roots_arabic: ['ق-و-ل', 'ص-ب-ر', 'ط-ع-م', 'م-ص-ر', 'ف-و-م', 'ب-و-أ', 'غ-ض-ب', 'ك-ف-ر', 'ق-ت-ل', 'ن-ب-أ', 'ع-ص-ي', 'ع-د-و'],
        resolved_roots: [],
        meal_turkish: meal261,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
    ],
  };

  const entry261 = synthesizeAyahTefsir(0, ctx261);
  assert.equal(entry261.meal_turkish, meal261);
  assert.ok(!entry261.meal_turkish.includes('yüce bildiri taşıyıcı'));
  assert.ok(entry261.ozel_aciklama, '2:61 must include ozel_aciklama');
  assert.equal(entry261.ozel_aciklama!.key_points.length, 4);
  assert.equal(entry261.ozel_aciklama!.perspectives.length, 2);
  assert.ok(entry261.ozel_aciklama!.key_points.some((p) => p.arabic === 'مِصْرًا'));
});

test('synthesizeAyahTefsir attaches shared special commentary for Bakara 2:63', () => {
  const base = createMockContext('mushaf');
  const meal263 =
    'Hani sizden sağlam sözünüzü almış ve Tur\'u üzerinize kaldırmıştık: "Size verdiğimizi güçle sımsıkı tutun ve içindekini anımsayın; böylece sorumluluk bilinciyle sakınmanız umulur."';

  const ctx263: TefsirEngineContext = {
    ...base,
    profile: {
      ...base.profile,
      surah: 2,
      name: 'Bakara',
      mushaf_rank: 2,
      revelation_rank: 87,
      period: 'Medenî',
    },
    surahAyahs: [
      {
        surah: 2,
        ayah: 63,
        ref: '2:63',
        arabic_uthmani:
          'وَإِذْ أَخَذْنَا مِيثَٰقَكُمْ وَرَفَعْنَا فَوْقَكُمُ ٱلطُّورَ خُذُوا۟ مَآ ءَاتَيْنَٰكُم بِقُوَّةٍ وَٱذْكُرُوا۟ مَا فِيهِ لَعَلَّكُمْ تَتَّقُونَ',
        rasm: 'وإذ أخذنا ميثقكم ورفعنا فوقكم ٱلطور خذوا ما ءاتينكم بقوة وٱذكروا ما فيه لعلكم تتقون',
        roots_arabic: ['أ-خ-ذ', 'و-ث-ق', 'ر-ف-ع', 'ف-و-ق', 'ط-و-ر', 'أ-ت-ي', 'ق-و-ي', 'ذ-ك-ر', 'و-ق-ي'],
        resolved_roots: [],
        meal_turkish: meal263,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
    ],
  };

  const entry263 = synthesizeAyahTefsir(0, ctx263);
  assert.equal(entry263.meal_turkish, meal263);
  assert.ok(entry263.ozel_aciklama, '2:63 must include ozel_aciklama');
  assert.equal(entry263.ozel_aciklama!.key_points.length, 3);
  assert.equal(entry263.ozel_aciklama!.perspectives.length, 2);
  assert.ok(entry263.ozel_aciklama!.title.includes('Tur'));
});

test('synthesizeAyahTefsir attaches dedicated special commentary for Bakara 2:184 without injecting tafsir into meal_turkish', () => {
  const base = createMockContext('mushaf');
  const meal2184 =
    'Sayılı günler boyunca. Öyleyse içinizden kim sayrı olur ya da yolculukta bulunursa, başka günlerden o sayıca tamamlar. Ona gücü yetenlerin üzerine ise kurtuluş bedeli olarak bir yoksulu doyurmak vardır. Öyleyse kim gönülden isteyerek bir iyilik yaparsa, bu kendisi için daha iyidir. Kendinizi tutmanız ise, biliyorsanız, sizin için daha iyidir.';

  const ctx2184: TefsirEngineContext = {
    ...base,
    profile: {
      ...base.profile,
      surah: 2,
      name: 'Bakara',
      mushaf_rank: 2,
      revelation_rank: 87,
      period: 'Medenî',
    },
    surahAyahs: [
      {
        surah: 2,
        ayah: 184,
        ref: '2:184',
        arabic_uthmani:
          'أَيَّامًا مَّعْدُودَٰتٍ فَمَن كَانَ مِنكُم مَّرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِّنْ أَيَّامٍ أُخَرَ وَعَلَى ٱلَّذِينَ يُطِيقُونَهُۥ فِدْيَةٌ طَعَامُ مِسْكِينٍ فَمَن تَطَوَّعَ خَيْرًا فَهُوَ خَيْرٌ لَّهُۥ وَأَن تَصُومُوا۟ خَيْرٌ لَّكُمْ إِن كُنتُمْ تَعْلَمُونَ',
        rasm: 'أياما معدودت فمن كان منكم مريضا أو على سفر فعدة من أيام أخر وعلى ٱلذين يطيقونه فدية طعام مسكين فمن تطوع خيرا فهو خير له وأن تصوموا خير لكم إن كنتم تعلمون',
        roots_arabic: ['ي-و-م', 'ع-د-د', 'م-ر-ض', 'س-ف-ر', 'ط-و-ق', 'ف-د-ي', 'ط-ع-م', 'س-ك-ن', 'ط-و-ع', 'خ-ي-ر', 'ص-و-م', 'ع-ل-م'],
        resolved_roots: [],
        meal_turkish: meal2184,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
    ],
  };

  const entry2184 = synthesizeAyahTefsir(0, ctx2184);
  assert.equal(entry2184.meal_turkish, meal2184);
  assert.ok(!entry2184.meal_turkish.includes('güçlükle'));
  assert.ok(entry2184.ozel_aciklama, '2:184 must include ozel_aciklama');
  assert.equal(entry2184.ozel_aciklama!.key_points.length, 4);
  assert.equal(entry2184.ozel_aciklama!.perspectives.length, 2);
  assert.ok(entry2184.ozel_aciklama!.key_points.some((p) => p.arabic === 'يُطِيقُونَهُۥ'));
});

test('synthesizeAyahTefsir attaches shared special commentary for Bakara 2:190-2:193 preserving literal meal_turkish', () => {
  const base = createMockContext('mushaf');
  const meal2191 =
    'Onları yakaladığınız yerde öldürün ve sizi çıkardıkları yerden siz de onları çıkarın; baskı ve kargaşa öldürmekten daha çetindir. Dokunulmaz Baş Eğiş Yeri yanında, onlar sizinle orada savaşmadıkça siz de onlarla savaşmayın; sizinle savaşırlarsa onları öldürün. Gerçeği örtenlerin karşılığı işte böyledir.';

  const ctx2191: TefsirEngineContext = {
    ...base,
    profile: {
      ...base.profile,
      surah: 2,
      name: 'Bakara',
      mushaf_rank: 2,
      revelation_rank: 87,
      period: 'Medenî',
    },
    surahAyahs: [
      {
        surah: 2,
        ayah: 190,
        ref: '2:190',
        arabic_uthmani: 'وَقَٰتِلُوا۟ فِى سَبِيلِ ٱللَّهِ ٱلَّذِينَ يُقَٰتِلُونَكُمْ وَلَا تَعْتَدُوٓا۟ إِنَّ ٱللَّهَ لَا يُحِبُّ ٱلْمُعْتَدِينَ',
        rasm: 'وقتلوا في سبيل ٱلله ٱلذين يقتلونكم ولا تعتدوا إن ٱلله لا يحب ٱلمعتدين',
        roots_arabic: ['ق-ت-ل', 'س-ب-ل', 'أ-ل-ه', 'ع-د-و', 'ح-ب-ب'],
        resolved_roots: [],
        meal_turkish: 'Allah yolunda, sizinle savaşanlarla savaşın ve ölçüyü aşmayın. Kuşkusuz Allah ölçüyü aşanları sevmez.',
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
      {
        surah: 2,
        ayah: 191,
        ref: '2:191',
        arabic_uthmani:
          'وَٱقْتُلُوهُمْ حَيْثُ ثَقِفْتُمُوهُمْ وَأَخْرِجُوهُم مِّنْ حَيْثُ أَخْرَجُوكُمْ وَٱلْفِتْنَةُ أَشَدُّ مِنَ ٱلْقَتْلِ وَلَا تُقَٰتِلُوهُمْ عِندَ ٱلْمَسْجِدِ ٱلْحَرَامِ حَتَّىٰ يُقَٰتِلُوكُمْ فِيهِ فَإِن قَٰتَلُوكُمْ فَٱقْتُلُوهُمْ كَذَٰلِكَ جَزَآءُ ٱلْكَٰفِرِينَ',
        rasm: 'وٱقتلوهم حيث ثقفتموهم وأخرجوهم من حيث أخرجوكم وٱلفتنة أشد من ٱلقتل ولا تقتلوهم عند ٱلمسجد ٱلحرام حتى يقتلوكم فيه فإن قتلوكم فٱقتلوهم كذلك جزاء ٱلكفرين',
        roots_arabic: ['ق-ت-ل', 'ث-ق-ف', 'خ-ر-ج', 'ف-ت-ن', 'ش-د-د', 'س-ج-د', 'ح-ر-م', 'ج-ز-ي', 'ك-ف-ر'],
        resolved_roots: [],
        meal_turkish: meal2191,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
    ],
  };

  const entry2190 = synthesizeAyahTefsir(0, ctx2191);
  const entry2191 = synthesizeAyahTefsir(1, ctx2191);
  assert.equal(entry2191.meal_turkish, meal2191);
  assert.ok(entry2190.ozel_aciklama, '2:190 must include ozel_aciklama');
  assert.ok(entry2191.ozel_aciklama, '2:191 must include ozel_aciklama');
  assert.equal(entry2190.ozel_aciklama!.title, entry2191.ozel_aciklama!.title);
  assert.equal(entry2191.ozel_aciklama!.key_points.length, 4);
  assert.equal(entry2191.ozel_aciklama!.perspectives.length, 2);
});

test('synthesizeAyahTefsir attaches dedicated special commentary for Bakara 2:228 without adding interpretive glosses to meal_turkish', () => {
  const base = createMockContext('mushaf');
  const meal2228 =
    "Boşanan kadınlar kendi başlarına üç aybaşı süresi beklerler. Allah'a ve son güne güvenle bağlanıyorlarsa, Allah'ın döl yataklarında yarattığını gizlemeleri onlara yasaksız değildir. Kocaları iyileştirip onarmak istiyorlarsa, bu süre içinde onları geri almada daha önceliklidir. Kadınların üzerinde bulunanların benzeri bilinen güzel ölçüye göre onlar için de vardır; erkeklerin ise onlar üzerinde bir basamağı vardır. Allah üstün güçlüdür, yerli yerince düzen kurandır.";

  const ctx2228: TefsirEngineContext = {
    ...base,
    profile: {
      ...base.profile,
      surah: 2,
      name: 'Bakara',
      mushaf_rank: 2,
      revelation_rank: 87,
      period: 'Medenî',
    },
    surahAyahs: [
      {
        surah: 2,
        ayah: 228,
        ref: '2:228',
        arabic_uthmani:
          'وَٱلْمُطَلَّقَٰتُ يَتَرَبَّصْنَ بِأَنفُسِهِنَّ ثَلَٰثَةَ قُرُوٓءٍ وَلَا يَحِلُّ لَهُنَّ أَن يَكْتُمْنَ مَا خَلَقَ ٱللَّهُ فِىٓ أَرْحَامِهِنَّ إِن كُنَّ يُؤْمِنَّ بِٱللَّهِ وَٱلْيَوْمِ ٱلْءَاخِرِ وَبُعُولَتُهُنَّ أَحَقُّ بِرَدِّهِنَّ فِى ذَٰلِكَ إِنْ أَرَادُوٓا۟ إِصْلَٰحًا وَلَهُنَّ مِثْلُ ٱلَّذِى عَلَيْهِنَّ بِٱلْمَعْرُوفِ وَلِلرِّجَالِ عَلَيْهِنَّ دَرَجَةٌ وَٱللَّهُ عَزِيزٌ حَكِيمٌ',
        rasm: 'وٱلمطلقت يتربصن بأنفسهن ثلثة قروء ولا يحل لهن أن يكتمن ما خلق ٱلله في أرحامهن إن كن يؤمن بٱلله وٱليوم ٱلأخر وبعولتهن أحق بردهن في ذلك إن أرادوا إصلحا ولهن مثل ٱلذي عليهن بٱلمعروف وللرجال عليهن درجة وٱلله عزيز حكيم',
        roots_arabic: ['ط-ل-ق', 'ر-ب-ص', 'ن-ف-س', 'ث-ل-ث', 'ق-ر-أ', 'ح-ل-ل', 'ك-ت-م', 'خ-ل-ق', 'ر-ح-م', 'أ-م-ن', 'ب-ع-ل', 'ح-ق-ق', 'ر-د-د', 'ر-و-د', 'ص-ل-ح', 'م-ث-ل', 'ع-ر-ف', 'ر-ج-ل', 'د-ر-ج', 'ع-ز-ز', 'ح-ك-م'],
        resolved_roots: [],
        meal_turkish: meal2228,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
    ],
  };

  const entry2228 = synthesizeAyahTefsir(0, ctx2228);
  assert.equal(entry2228.meal_turkish, meal2228);
  assert.ok(!entry2228.meal_turkish.includes('sorumluluk basamağı'));
  assert.ok(entry2228.ozel_aciklama, '2:228 must include ozel_aciklama');
  assert.equal(entry2228.ozel_aciklama!.key_points.length, 4);
  assert.equal(entry2228.ozel_aciklama!.perspectives.length, 2);
  assert.ok(entry2228.ozel_aciklama!.key_points.some((p) => p.arabic === 'وَلِلرِّجَالِ عَلَيْهِنَّ دَرَجَةٌ'));
});

test('synthesizeAyahTefsir attaches dedicated special commentary for Bakara 2:260 with balanced linguistic perspectives', () => {
  const base = createMockContext('mushaf');
  const meal2260 =
    'Hani İbrahim, "Beni besleyip olgunlaştıran, ölüleri nasıl dirilttiğini bana göster." dedi. O, "Güvenle bağlanmadın mı?" deyince, "Evet, ancak gönlüm yatışıp dinginleşsin diye." dedi. O, "Öyleyse kuşlardan dördünü al, onları kendine alıştırıp yaklaştır; sonra her dağın üzerine onlardan bir bölüm koy, ardından onları çağır; hızla sana geleceklerdir. Bil, Allah üstün güçlüdür, yerli yerince düzen kurandır." dedi.';

  const ctx2260: TefsirEngineContext = {
    ...base,
    profile: {
      ...base.profile,
      surah: 2,
      name: 'Bakara',
      mushaf_rank: 2,
      revelation_rank: 87,
      period: 'Medenî',
    },
    surahAyahs: [
      {
        surah: 2,
        ayah: 260,
        ref: '2:260',
        arabic_uthmani:
          'وَإِذْ قَالَ إِبْرَٰهِۦمُ رَبِّ أَرِنِى كَيْفَ تُحْىِ ٱلْمَوْتَىٰ قَالَ أَوَلَمْ تُؤْمِن قَالَ بَلَىٰ وَلَٰكِن لِّيَطْمَئِنَّ قَلْبِى قَالَ فَخُذْ أَرْبَعَةً مِّنَ ٱلطَّيْرِ فَصُرْهُنَّ إِلَيْكَ ثُمَّ ٱجْعَلْ عَلَىٰ كُلِّ جَبَلٍ مِّنْهُنَّ جُزْءًا ثُمَّ ٱدْعُهُنَّ يَأْتِينَكَ سَعْيًا وَٱعْلَمْ أَنَّ ٱللَّهَ عَزِيزٌ حَكِيمٌ',
        rasm: 'وإذ قال إبرهم رب أرني كيف تحي ٱلموتى قال أولم تؤمن قال بلى ولكن ليطمئن قلبي قال فخذ أربعة من ٱلطير فصرهن إليك ثم ٱجعل على كل جبل منهن جزءا ثم ٱدعهن يأتينك سعيا وٱعلم أن ٱلله عزيز حكيم',
        roots_arabic: ['ق-و-ل', 'ر-ب-ب', 'ر-أ-ي', 'ح-ي-ي', 'م-و-ت', 'أ-م-ن', 'ط-م-ن', 'ق-ل-ب', 'أ-خ-ذ', 'ر-ب-ع', 'ط-ي-ر', 'ص-و-ر', 'ج-ع-ل', 'ج-ب-ل', 'ج-ز-أ', 'د-ع-و', 'أ-ت-ي', 'س-ع-ي', 'ع-ل-م', 'ع-ز-ز', 'ح-ك-م'],
        resolved_roots: [],
        meal_turkish: meal2260,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
    ],
  };

  const entry2260 = synthesizeAyahTefsir(0, ctx2260);
  assert.equal(entry2260.meal_turkish, meal2260);
  assert.ok(entry2260.ozel_aciklama, '2:260 must include ozel_aciklama');
  assert.equal(entry2260.ozel_aciklama!.key_points.length, 4);
  assert.equal(entry2260.ozel_aciklama!.perspectives.length, 2);
  assert.ok(entry2260.ozel_aciklama!.key_points.some((p) => p.arabic === 'فَصُرْهُنَّ إِلَيْكَ'));
  assert.ok(entry2260.ozel_aciklama!.key_points.some((p) => p.arabic === 'كَيْفَ تُحْىِ ٱلْمَوْتَىٰ'));
});

test('synthesizeAyahTefsir attaches dedicated special commentary for Bakara 2:282 with balanced perspectives', () => {
  const base = createMockContext('mushaf');
  const meal2282 =
    "Ey güvenle bağlananlar, belirlenmiş bir süreye değin birbirinize borçlandığınızda onu yazın. Aranızda bir yazıcı doğruluk ve dengeyle yazsın. Bir yazıcı, Allah'ın kendisine öğrettiği gibi yazmaktan kaçınmasın; yazsın, borç yükümlülüğü altında olan da yazdırsın, kendisini besleyip olgunlaştıran Allah'a karşı sorumluluk bilinciyle sakınsın ve ondan bir şey eksiltmesin. Öyleyse borç yükümlülüğü altında olan, kavrayışı yetmeyen ya da güçsüz ya da kendisi yazdırmaya güç yetiremeyen biriyse, onun yakın koruyucusu doğruluk ve dengeyle yazdırsın. Erkeklerinizden iki tanık tutun; iki erkek bulunmazsa, tanıklardan onayladıklarınızdan bir erkek ve iki kadın olsun; ikisinden biri yanılırsa öteki ona anımsatsın diye. Tanıklar çağrıldıklarında kaçınmasınlar. Küçük olsun büyük olsun, onu süresine değin yazmaktan usanmayın. Bu, Allah katında en ölçülü, tanıklık için en sağlam ve kuşkuya düşmemenize en yakın olandır. Ancak aranızda elden ele yürüttüğünüz eldeki bir alışveriş olması dışında; onu yazmamanızda size bir sakınca yoktur. Alışveriş yaptığınızda da tanık tutun. Ne bir yazıcı ne de bir tanık kötülüğe uğratılsın; bunu yaparsanız kuşkusuz bu sizin için yoldan çıkma olur. Allah'a karşı sorumluluk bilinciyle sakının; Allah size öğretiyor ve Allah her şeyi eksiksiz bilendir.";

  const ctx2282: TefsirEngineContext = {
    ...base,
    profile: {
      ...base.profile,
      surah: 2,
      name: 'Bakara',
      mushaf_rank: 2,
      revelation_rank: 87,
      period: 'Medenî',
    },
    surahAyahs: [
      {
        surah: 2,
        ayah: 282,
        ref: '2:282',
        arabic_uthmani:
          'يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِذَا تَدَايَنتُم بِدَيْنٍ إِلَىٰٓ أَجَلٍ مُّسَمًّى فَٱكْتُبُوهُ',
        rasm: 'يأيها ٱلذين ءامنوا إذا تداينتم بدين إلى أجل مسمى فٱكتبوه',
        roots_arabic: ['أ-م-ن', 'د-ي-ن', 'ك-ت-ب', 'ع-د-ل', 'ش-ه-د', 'ق-س-ط', 'ض-ر-ر', 'و-ق-ي'],
        resolved_roots: [],
        meal_turkish: meal2282,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
    ],
  };

  const entry2282 = synthesizeAyahTefsir(0, ctx2282);
  assert.equal(entry2282.meal_turkish, meal2282);
  assert.ok(entry2282.ozel_aciklama, '2:282 must include ozel_aciklama');
  assert.equal(entry2282.ozel_aciklama!.key_points.length, 3);
  assert.equal(entry2282.ozel_aciklama!.perspectives.length, 2);
  assert.ok(entry2282.ozel_aciklama!.key_points.some((p) => p.arabic === 'وَلَا يُضَآرَّ كَاتِبٌ وَلَا شَهِيدٌ'));
});

test('synthesizeAyahTefsir attaches dedicated special commentary for Bakara 2:104 (Raina vs Unzurna)', () => {
  const base = createMockContext('mushaf');
  const meal2104 =
    'Ey güvenle bağlananlar, "Raina!" demeyin; "Bizi gözet!" deyin ve dinleyin. Gerçeği örtenler için pek acı bir karşılık vardır.';

  const ctx2104: TefsirEngineContext = {
    ...base,
    profile: {
      ...base.profile,
      surah: 2,
      name: 'Bakara',
      mushaf_rank: 2,
      revelation_rank: 87,
      period: 'Medenî',
    },
    surahAyahs: [
      {
        surah: 2,
        ayah: 104,
        ref: '2:104',
        arabic_uthmani:
          'يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تَقُولُوا۟ رَٰعِنَا وَقُولُوا۟ ٱنظُرْنَا وَٱسْمَعُوا۟ وَلِلْكَٰفِرِينَ عَذَابٌ أَلِيمٌ',
        rasm: 'يأيها ٱلذين ءامنوا لا تقولوا رعنا وقولوا ٱنظرنا وٱسمعوا وللكفرين عذاب أليم',
        roots_arabic: ['أ-م-ن', 'ق-و-ل', 'ر-ع-ي', 'ن-ظ-ر', 'س-م-ع', 'ك-ف-ر', 'ع-ذ-ب', 'أ-ل-م'],
        resolved_roots: [],
        meal_turkish: meal2104,
        council_notes: '',
        audit_stage_1: '',
        audit_stage_2: '',
      },
    ],
  };

  const entry2104 = synthesizeAyahTefsir(0, ctx2104);
  assert.equal(entry2104.meal_turkish, meal2104);
  assert.ok(entry2104.ozel_aciklama, '2:104 must include ozel_aciklama');
  assert.equal(entry2104.ozel_aciklama!.key_points.length, 3);
  assert.equal(entry2104.ozel_aciklama!.perspectives.length, 2);
  assert.ok(entry2104.ozel_aciklama!.key_points.some((p) => p.arabic === 'رَٰعِنَا'));
});

test('synthesizeAyahTefsir attaches balanced neutral special commentary for all 14 ma malakat ayman ayahs', () => {
  const base = createMockContext('mushaf');
  const expectedRefs = [
    '4:3', '4:24', '4:25', '4:36', '16:71', '23:6',
    '24:31', '24:33', '24:58', '30:28', '33:50', '33:52', '33:55', '70:30',
  ];

  for (const ref of expectedRefs) {
    const [surahStr, ayahStr] = ref.split(':');
    const surah = Number(surahStr);
    const ayah = Number(ayahStr);
    const ctx: TefsirEngineContext = {
      ...base,
      profile: {
        ...base.profile,
        surah,
      },
      surahAyahs: [
        {
          surah,
          ayah,
          ref,
          arabic_uthmani: 'أَوْ مَا مَلَكَتْ أَيْمَٰنُكُمْ',
          rasm: 'أو ما ملكت أيمنكم',
          roots_arabic: ['م-ل-ك', 'ي-م-ن'],
          resolved_roots: [],
          meal_turkish: 'ya da sağ ellerinizin elinde tuttuğu kimseler',
          council_notes: '',
          audit_stage_1: '',
          audit_stage_2: '',
        },
      ],
    };

    const entry = synthesizeAyahTefsir(0, ctx);
    assert.ok(entry.ozel_aciklama, `${ref} must include ozel_aciklama`);
    assert.equal(entry.ozel_aciklama!.key_points.length, 4);
    assert.equal(entry.ozel_aciklama!.perspectives.length, 2);
    assert.ok(entry.ozel_aciklama!.title.includes('Sağ Ellerinizin Elinde Tuttuğu'));
  }
});

test('Bakara 2:78, 2:79, 2:85, 2:87, 2:97, 2:98, 2:102, 2:136, 2:142, 2:151, 2:158, 2:173, 2:185, 2:189, 2:194, 2:210, 2:219, 2:223, 2:226, 2:227, 2:230, 2:231, 2:232 ve 2:253 için dengeli özel açıklamalar sunulur', () => {
  const base = createMockContext('mushaf');
  const cases: Array<{ ayah: number; expectedTitlePart: string }> = [
    { ayah: 78, expectedTitlePart: 'Ümmîler' },
    { ayah: 79, expectedTitlePart: 'Yazılı Yasayı Elleriyle Yazıp' },
    { ayah: 85, expectedTitlePart: 'Kurtuluş Bedeli Ödeyip' },
    { ayah: 87, expectedTitlePart: 'Apaçık Belgeler' },
    { ayah: 97, expectedTitlePart: 'Cibrîl ve Mîkâîl' },
    { ayah: 98, expectedTitlePart: 'Cibrîl ve Mîkâîl' },
    { ayah: 102, expectedTitlePart: 'Hârût ile Mârût' },
    { ayah: 136, expectedTitlePart: 'Torun Boyları' },
    { ayah: 142, expectedTitlePart: 'Dilediğini' },
    { ayah: 151, expectedTitlePart: 'Ümmîlik' },
    { ayah: 158, expectedTitlePart: 'Safa ile Merve' },
    { ayah: 173, expectedTitlePart: 'Dörtlü Beslenme' },
    { ayah: 185, expectedTitlePart: 'Ramazan Ayı' },
    { ayah: 189, expectedTitlePart: 'Yeni Doğan Aylar' },
    { ayah: 194, expectedTitlePart: 'Dokunulmaz Ay' },
    { ayah: 210, expectedTitlePart: 'Buluttan Gölgelikler' },
    { ayah: 219, expectedTitlePart: 'Aşamalı Yöntemi' },
    { ayah: 223, expectedTitlePart: 'Ekinlik' },
    { ayah: 226, expectedTitlePart: 'Uzak Durmaya Ant İçme' },
    { ayah: 227, expectedTitlePart: 'Uzak Durmaya Ant İçme' },
    { ayah: 229, expectedTitlePart: 'Kadının Kendi Girişimiyle Ayrılma Hakkı' },
    { ayah: 230, expectedTitlePart: 'Üçüncü Boşama' },
    { ayah: 231, expectedTitlePart: 'Kadınları Boşadığınızda' },
    { ayah: 232, expectedTitlePart: 'Kadınları Boşadığınızda' },
    { ayah: 243, expectedTitlePart: 'Ölümden Sakınarak' },
    { ayah: 248, expectedTitlePart: 'Tâbût' },
    { ayah: 253, expectedTitlePart: 'Apaçık Belgeler' },
  ];

  for (const item of cases) {
    const ref = `2:${item.ayah}`;
    const ctx: TefsirEngineContext = {
      ...base,
      profile: {
        ...base.profile,
        surah: 2,
      },
      surahAyahs: [
        {
          surah: 2,
          ayah: item.ayah,
          ref,
          arabic_uthmani: 'وَمِنْهُمْ أُمِّيُّونَ',
          rasm: 'ومنهم أميون',
          roots_arabic: ['أ-م-م'],
          resolved_roots: [],
          meal_turkish: 'Test meali.',
          council_notes: '',
          audit_stage_1: '',
          audit_stage_2: '',
        },
      ],
    };
    const entry = synthesizeAyahTefsir(0, ctx);
    assert.ok(entry.ozel_aciklama, `${ref} must include ozel_aciklama`);
    assert.ok(
      entry.ozel_aciklama!.title.includes(item.expectedTitlePart),
      `${ref} title should include "${item.expectedTitlePart}"`
    );
    assert.equal(entry.ozel_aciklama!.perspectives.length, 2);
    assert.ok(entry.ozel_aciklama!.key_points.length >= 3);
  }
});

test('Tüm özel Kur\'an Açıklamaları ters tırnak, âlim/sözlük adı ve iç jargon içermez', () => {
  const shardResult = loadSpecialNoteShards(process.cwd());
  assert.deepEqual(
    shardResult.errors,
    [],
    `Per-surah special note shards must have 0 errors: ${shardResult.errors.join('; ')}`
  );
  const refs = getAllSpecialAyahCommentaryRefs();
  assert.ok(refs.length >= 50, `Expected at least 50 special commentary refs, got ${refs.length}`);

  const bannedPattern =
    /(?:İbn\s+Fâris|Râğıb|Taberî|Zemahşerî|İbn\s+Kesîr|Kurtubî|Fahreddîn\s+Râzî|Elmalılı|Mevdûdî|Faz\s+[123]|Konsey|audit_|SKILL\.md)/iu;

  for (const ref of refs) {
    const note = getSpecialAyahCommentary(ref);
    assert.ok(note, `${ref} must resolve to a commentary object`);
    assert.ok(note.title.trim().length > 5, `${ref} title must be non-empty`);
    assert.ok(note.intro.trim().length > 20, `${ref} intro must be non-empty`);
    assert.ok(note.summary_note.trim().length > 20, `${ref} summary_note must be non-empty`);
    assert.ok(note.key_points.length >= 3, `${ref} must have at least 3 key_points`);
    assert.ok(note.perspectives.length >= 2, `${ref} must have at least 2 perspectives`);

    const flat = flattenSpecialCommentaryText(note);
    assert.ok(!flat.includes('`'), `${ref} must not contain raw Markdown backticks`);
    assert.ok(!flat.includes('**'), `${ref} must not contain raw Markdown bold markers`);
    const bannedMatch = flat.match(bannedPattern);
    assert.equal(
      bannedMatch,
      null,
      `${ref} contains banned scholar/jargon term: ${bannedMatch?.[0] ?? ''}`
    );
  }
});





