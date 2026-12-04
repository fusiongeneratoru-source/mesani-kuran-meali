import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buckwalterLemmaToTurkishVariants,
  buildRootSearchDocument,
  generateTurkishQueryStems,
  scoreRootDocument,
  searchAndSortRootDocs,
} from './rootSearch';
import type { RootSummary } from '../types/corpus';

function makeSummary(partial: Partial<RootSummary> & Pick<RootSummary, 'slug' | 'root' | 'root_latin' | 'concept_name' | 'rank'>): RootSummary {
  return {
    total_occurrences: 50,
    unique_ayahs_count: 45,
    unified_core_mechanism: '',
    physical_core: '',
    opposite_roots: [],
    stage_id: 'top_100',
    stage_label: 'Etap 1',
    ...partial,
  };
}

test('buckwalterLemmaToTurkishVariants produces natural Turkish forms across Quranic lemmas', () => {
  const secdeVars = buckwalterLemmaToTurkishVariants('sajada');
  assert.equal(secdeVars.includes('secde'), true);

  const mescitVars = buckwalterLemmaToTurkishVariants('masojid');
  assert.equal(mescitVars.includes('mescit'), true);
  assert.equal(mescitVars.includes('mescid'), true);

  const cennetVars = buckwalterLemmaToTurkishVariants('jan~ap');
  assert.equal(cennetVars.includes('cennet'), true);

  const zekatVars = buckwalterLemmaToTurkishVariants('zakaw`p');
  assert.equal(zekatVars.includes('zekat'), true);

  const sevapVars = buckwalterLemmaToTurkishVariants('vawaAb');
  assert.equal(sevapVars.includes('sevap'), true);

  const sehitVars = buckwalterLemmaToTurkishVariants('$ahiyd');
  assert.equal(sehitVars.includes('sehit'), true);

  const nefisVars = buckwalterLemmaToTurkishVariants('nafos');
  assert.equal(nefisVars.includes('nefis'), true);

  const istigfarVars = buckwalterLemmaToTurkishVariants('{sotigofaAr');
  assert.equal(istigfarVars.includes('istigfar'), true);

  const munafikVars = buckwalterLemmaToTurkishVariants('muna`fiquwn');
  assert.equal(munafikVars.includes('munafik'), true);
});

test('generateTurkishQueryStems resolves inflected and devoiced Turkish words cleanly', () => {
  assert.equal(generateTurkishQueryStems('secdede').includes('secde'), true);
  assert.equal(generateTurkishQueryStems('secdeye').includes('secde'), true);
  assert.equal(generateTurkishQueryStems('secde').includes('sec'), false);
  assert.equal(generateTurkishQueryStems('kafirler').includes('kafir'), true);
  assert.equal(generateTurkishQueryStems('mescidi').includes('mescit'), true);
});

test('searchAndSortRootDocs puts س-ج-د #1 for "Secde", "secdede", "mescit", "scd", and "سجد"', () => {
  const sjdDoc = buildRootSearchDocument({
    summary: makeSummary({
      slug: 'sucud_sjd',
      root: 'س-ج-د',
      root_latin: 'S-C-D',
      concept_name: 'Sücûd (Boyun Eğme ve Koşulsuz Teslimiyet)',
      rank: 123,
      total_occurrences: 92,
      unified_core_mechanism: 'Kibri terk ederek mutlak teslimiyetle baş eğmek.',
    }),
    buckwalter: 'sjd',
    morphologyLemmas: ['sajada', 'saAjid', 'masojid', 's~ujuwd'],
    rawLocked: {
      same_ayah_furuk: {
        paired_concepts: ['Rükû', 'Secde'],
        mechanical_difference: 'Secde: Kibrini tamamen sıfırlayarak yere kapanmak.',
      },
      grammar_and_branch_rules: 'Evrensel varlıkların secde etmesi itaati ifade eder.',
    },
  });

  // Higher-rank root that only mentions "secde" in its mesani_opposite and grammar note
  const highRankMentionDoc = buildRootSearchDocument({
    summary: makeSummary({
      slug: 'kibr_kbr',
      root: 'ك-ب-ر',
      root_latin: 'K-B-R',
      concept_name: 'Kibir / Ekber (Büyüklenme ve Büyüklük)',
      rank: 12,
      total_occurrences: 161,
      unified_core_mechanism: 'Boyun eğmeyi reddedip büyüklenmek.',
    }),
    buckwalter: 'kbr',
    rawLocked: {
      mesani_opposite: {
        roots: ['س-ج-د (Secde)'],
        reverse_stress_test: 'Secde etmeyi reddetmektir.',
      },
      grammar_and_branch_rules: 'İblis secde emrine karşı kibirlenmiştir.',
    },
  });

  const docs = [highRankMentionDoc, sjdDoc];

  for (const q of ['Secde', 'secde', 'secdede', 'secde etmek', 'mescit', 'scd', 'S-C-D', 'سجد']) {
    const results = searchAndSortRootDocs(docs, q, 'all', 'rank');
    assert.ok(results.length >= 1, `Expected results for query "${q}"`);
    assert.equal(results[0].slug, 'sucud_sjd', `Expected sucud_sjd #1 for query "${q}", got ${results[0].slug}`);
  }
});

test('scoreRootDocument excludes mesani_opposite noise and ranks direct aliases above passing mentions', () => {
  const slwDoc = buildRootSearchDocument({
    summary: makeSummary({
      slug: 'salat_slw',
      root: 'ص-ل-و',
      root_latin: 'S-L-V',
      concept_name: 'Salât (Kesintisiz Yöneliş ve Dayanışma)',
      rank: 68,
      unified_core_mechanism: 'Yöneliş bağı kurmak.',
    }),
    buckwalter: 'Slw',
    morphologyLemmas: ['Salaw`p', 'Sal~aY`'],
  });

  const otherDoc = buildRootSearchDocument({
    summary: makeSummary({
      slug: 'other_high',
      root: 'ق-و-م',
      root_latin: 'K-V-M',
      concept_name: 'Kıyam (Ayakta Durma)',
      rank: 5,
      unified_core_mechanism: 'Dimdik ayakta tutmak.',
    }),
    rawLocked: {
      dictionary_arbitration: {
        arbitration_decision: 'Gelenekte namaz kılmak diye çevrilen ikame kalıbında geçer.',
      },
    },
  });

  const ranked = searchAndSortRootDocs([otherDoc, slwDoc], 'namaz', 'all', 'rank');
  assert.equal(ranked[0].slug, 'salat_slw');
  assert.ok(scoreRootDocument(slwDoc, 'namaz').score > scoreRootDocument(otherDoc, 'namaz').score);
});
