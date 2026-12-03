import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeSearchText,
  canonicalArabicRoot,
  extractArabicRootFromOpposite,
  normalizeDerivatives,
  normalizeGrammarRules,
  parseParticlesMarkdown,
  parseLockedSummaryCount,
  filterAndSortRoots,
  formatStageLabel,
  parseInlineTokens,
  parseParticlesJson,
  extractAyahRefFromText,
  stripTashkeel,
  stripSurahBasmala,
  buckwalterRootToArabic,
  parseMorphologyFeatures,
  orderStageId,
} from './corpusParser';
import type { RootSummary } from '../types/corpus';

test('normalizeSearchText folds Turkish, Latin, and Arabic diacritics cleanly', () => {
  assert.equal(normalizeSearchText('Şükür / ك-ف-ر'), 'sukur ك ف ر');
  assert.equal(normalizeSearchText('كَفَرُوا۟'), 'كفروا');
  assert.equal(normalizeSearchText('İmân & Emân'), 'iman & eman');
});

test('canonicalArabicRoot strips hyphens, tashkeel, and normalizes alef', () => {
  assert.equal(canonicalArabicRoot('أ-م-ن'), 'امن');
  assert.equal(canonicalArabicRoot('ك-ف-ر'), 'كفر');
  assert.equal(canonicalArabicRoot('شَ-كَ-رَ'), 'شكر');
});

test('extractArabicRootFromOpposite parses hyphenated root from rich Mesânî string', () => {
  assert.equal(
    extractArabicRootFromOpposite('ش-ك-ر (Ş-K-R — Çift Yönlü Mesânî Karşılığı: 76:3)'),
    'ش-ك-ر'
  );
  assert.equal(extractArabicRootFromOpposite('و-ل-ي (Tevellâ)'), 'و-ل-ي');
});

test('normalizeDerivatives supports both object maps and arrays', () => {
  const fromObj = normalizeDerivatives({
    'كافر (Kâfir)': 'Gerçeği örten',
    'كفارة': 'Telafi bedeli',
  });
  assert.equal(fromObj.length, 2);
  assert.equal(fromObj[0].form, 'كافر (Kâfir)');

  const fromArr = normalizeDerivatives(['صَفًّا: Sıra bağlama', { form: 'صَافَّات', meaning: 'Kanat açanlar' }]);
  assert.equal(fromArr.length, 2);
  assert.equal(fromArr[1].meaning, 'Kanat açanlar');
});

test('normalizeGrammarRules handles both plain string and structured object', () => {
  const strRules = normalizeGrammarRules('Form I temel eylem üretir.');
  assert.equal(strRules.length, 1);
  assert.equal(strRules[0].detail, 'Form I temel eylem üretir.');

  const objRules = normalizeGrammarRules({ form_I: 'Etken fiil', form_IV: 'Ettirgen fiil' });
  assert.equal(objRules.length, 2);
  assert.equal(objRules[1].label, 'form IV');
});

test('parseParticlesMarkdown extracts prepositions, furuk rules, and rootless concepts', () => {
  const sampleMd = `
### 1. Temel Harf-i Cerlerin Mekaniği
| Harf-i Cer | Çekirdek Vektör | Mekanik İşlevi | Çıpa Ayetler |
| :---: | :--- | :--- | :--- |
| **\`بِـ\`** | Bitişme, araç | Eylemin aracı | \`1:1\`, \`2:3\` |

### 2. Bağlaç Furûku
* **\`وَ\` / \`فَـ\`:** \`وَ\` sırasız birliktelik, \`فَـ\` anlık ardışıklık kurar.

### 3. Köksüz Kavramlar
| Kavram | Geçiş | Etimoloji | Anlamı |
| :---: | :---: | :--- | :--- |
| **\`جَهَنَّم\`** | **77** | İbranice Gê-Hinnôm | Derin karşılık çukuru |
`;
  const parsed = parseParticlesMarkdown(sampleMd);
  assert.equal(parsed.prepositions.length, 1);
  assert.equal(parsed.prepositions[0].arabic, 'بِـ');
  assert.deepEqual(parsed.prepositions[0].anchor_ayahs, ['1:1', '2:3']);
  assert.equal(parsed.furuk_rules.length, 1);
  assert.equal(parsed.rootless_concepts.length, 1);
  assert.equal(parsed.rootless_concepts[0].occurrences, 77);
});

test('parseLockedSummaryCount reads header total accurately', () => {
  assert.equal(parseLockedSummaryCount('> **Toplam Mühürlü Kök:** 1100 Kök'), 1100);
});

test('filterAndSortRoots filters by compact Arabic, Turkish, or stage and sorts properly', () => {
  const items: RootSummary[] = [
    {
      slug: 'kufr_kfr',
      root: 'ك-ف-ر',
      root_latin: 'K-F-R',
      concept_name: 'Küfür (Gerçeğin Üzerini Örtme)',
      rank: 9,
      total_occurrences: 525,
      unique_ayahs_count: 465,
      unified_core_mechanism: 'Apaçık gerçeği örtmek.',
      physical_core: 'Toprakla örtmek.',
      opposite_roots: ['ش-ك-ر'],
      stage_id: 'etap_1',
      stage_label: 'Etap 1',
    },
    {
      slug: 'sukr_skr',
      root: 'ش-ك-ر',
      root_latin: 'Ş-K-R',
      concept_name: 'Şükür (Nimeti Görünür Kılma)',
      rank: 85,
      total_occurrences: 75,
      unique_ayahs_count: 70,
      unified_core_mechanism: 'Nimeti üretken berekete dönüştürmek.',
      physical_core: 'Dolup taşmak.',
      opposite_roots: ['ك-ف-ر'],
      stage_id: 'etap_2',
      stage_label: 'Etap 2',
    },
  ];

  assert.equal(filterAndSortRoots(items, 'كفر', 'all', 'rank').length, 1);
  assert.equal(filterAndSortRoots(items, 'sukur', 'all', 'rank')[0].slug, 'sukr_skr');
  assert.equal(filterAndSortRoots(items, '', 'etap_2', 'rank').length, 1);
  assert.equal(filterAndSortRoots(items, '', 'all', 'frequency')[0].slug, 'kufr_kfr');
  assert.equal(formatStageLabel('etap_3q'), 'Etap 3Q');
  assert.equal(formatStageLabel('etap_3ab'), 'Etap 3AB');
  assert.equal(formatStageLabel('top_100'), 'Etap 1 (İlk 100)');
});

test('parseInlineTokens renders bold, Arabic spans, and ayah codes without raw markdown', () => {
  const tokens = parseInlineTokens('**Tek çekirdek** (`ش-ك-ر` ve `76:3`) ayetinde geçer.');
  assert.equal(tokens.some((t) => t.type === 'bold' && t.value === 'Tek çekirdek'), true);
  assert.equal(tokens.some((t) => t.type === 'arabic' && t.value === 'ش-ك-ر'), true);
  assert.equal(tokens.some((t) => t.type === 'code' && t.value === '76:3'), true);
  assert.equal(tokens.some((t) => t.value.includes('**') || t.value.includes('`')), false);
});

test('orderStageId sorts all 30 Faz 1 stages chronologically including top_100 and etap_3ab', () => {
  const ids = ['etap_3ab', 'etap_3z', 'top_100', 'etap_3aa', 'second_100', 'etap_2_5', 'etap_3', 'etap_3c'];
  const sorted = [...ids].sort((a, b) => orderStageId(a) - orderStageId(b));
  assert.deepEqual(sorted, [
    'top_100',
    'second_100',
    'etap_2_5',
    'etap_3',
    'etap_3c',
    'etap_3z',
    'etap_3aa',
    'etap_3ab',
  ]);
});

test('parseParticlesJson parses all 5 v3.1 rootless layers cleanly', () => {
  const parsed = parseParticlesJson({
    meta: { version: '3.1' },
    prepositions_harf_i_cer: {
      'بِـ': {
        latin: 'bi-',
        core_vector: 'Bitişme',
        mechanical_rule: 'Araç vektörü',
        quranic_anchors: ['1:1 (بِسْمِ)'],
      },
    },
    logical_and_structural_particles: {
      'وَ / فَـ': {
        category: 'Bağlaç',
        corpus_lemmas: ['wa'],
        mechanical_difference: 'Ardışıklık farkı',
        quranic_anchors: ['23:14'],
      },
    },
    rootless_core_concepts_in_corpus: {
      'جَهَنَّم': {
        corpus_lemmas: ['jahan~am'],
        occurrences: 77,
        etymology_and_cognates: 'Gê-Hinnôm',
        tabula_rasa_core: 'Derin çukur',
      },
    },
    rootless_proper_names_and_figures: {
      'آدَم': {
        corpus_lemmas: ['A^dam'],
        occurrences: 25,
        etymology_and_cognates: 'İbranice Adam',
        tabula_rasa_core: 'İlk insan figürü (2:31-37)',
      },
    },
    huruf_muqattaat_inl: {
      meta: { total_occurrences: 30, unique_combinations: 14, surah_count: 29, tabula_rasa_rule: 'Özgün okunuş korunur.' },
      combinations: {
        'حمٓ': { corpus_lemmas: ['Hm^'], occurrences: 7, refs: ['40:1', '41:1'] },
      },
    },
  });
  assert.equal(parsed.version, '3.1');
  assert.equal(parsed.prepositions.length, 1);
  assert.equal(parsed.proper_names.length, 1);
  assert.equal(parsed.proper_names[0].occurrences, 25);
  assert.equal(parsed.huruf_muqattaat?.unique_combinations, 14);
  assert.equal(parsed.huruf_muqattaat?.combinations[0].arabic, 'حمٓ');
});

test('morphology, Rasm, Basmala stripping, and ayah ref extraction work accurately', () => {
  assert.equal(buckwalterRootToArabic('kfr'), 'ك-ف-ر');
  assert.equal(buckwalterRootToArabic('Alh'), 'أ-ل-ه');
  assert.deepEqual(parseMorphologyFeatures('STEM|POS:V|PERF|ROOT:kfr|LEM:kafara|3MS'), {
    rootBw: 'kfr',
    lemma: 'kafara',
    pos: 'V',
  });
  assert.equal(stripTashkeel('بِسْمِ ٱللَّهِ'), 'بسم ٱلله');
  assert.equal(
    stripSurahBasmala(2, 1, 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ الٓمٓ'),
    'الٓمٓ'
  );
  assert.equal(
    stripSurahBasmala(95, 1, 'بِّسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ وَٱلتِّينِ وَٱلزَّيْتُونِ'),
    'وَٱلتِّينِ وَٱلزَّيْتُونِ'
  );
  assert.equal(
    stripSurahBasmala(97, 1, 'بِّسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ إِنَّآ أَنزَلْنَٰهُ فِى لَيْلَةِ ٱلْقَدْرِ'),
    'إِنَّآ أَنزَلْنَٰهُ فِى لَيْلَةِ ٱلْقَدْرِ'
  );
  assert.equal(
    stripSurahBasmala(1, 1, 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'),
    'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'
  );
  assert.equal(extractAyahRefFromText('1:1 (بِسْمِ)'), '1:1');
  assert.equal(extractAyahRefFromText('İlk insan (2:31-37)'), '2:31');
});
