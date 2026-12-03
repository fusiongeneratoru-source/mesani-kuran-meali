import test from 'node:test';
import assert from 'node:assert/strict';
import { extractAyahRefs, extractQueryTerms, selectRelevantRoots } from './qaRetrieval';
import type { RootSummary } from '../types/corpus';

const SAMPLE_ROOTS: RootSummary[] = [
  {
    slug: 'kufr_kfr',
    root: 'ك-ف-ر',
    root_latin: 'K-F-R',
    concept_name: 'Küfür (Gerçeğin Üzerini Örtme ve Yok Sayma)',
    rank: 9,
    total_occurrences: 525,
    unique_ayahs_count: 465,
    unified_core_mechanism: 'Apaçık gerçeğin üzerini örtüp yok sayma.',
    physical_core: 'Bir şeyin üstünü toprakla örtmek.',
    opposite_roots: ['ش-ك-ر (Ş-K-R)'],
    stage_id: null,
    stage_label: null,
  },
  {
    slug: 'sukr_skr',
    root: 'ش-ك-ر',
    root_latin: 'Ş-K-R',
    concept_name: 'Şükür (Nimetin Değerini Bilip Açığa Vurma)',
    rank: 85,
    total_occurrences: 75,
    unique_ayahs_count: 69,
    unified_core_mechanism: 'Nimeti üretken berekete dönüştürme eylemi.',
    physical_core: 'Az beslenmeyle dolup taşmak.',
    opposite_roots: ['ك-ف-ر (K-F-R)'],
    stage_id: null,
    stage_label: null,
  },
  {
    slug: 'salat_slw',
    root: 'ص-ل-و',
    root_latin: 'S-L-V',
    concept_name: 'Salât (Yöneliş, İrtibat ve Sorumluluk Bağı)',
    rank: 65,
    total_occurrences: 99,
    unique_ayahs_count: 90,
    unified_core_mechanism: 'Sırt dönmeyip yönelme ve arkasında durma mekanizması.',
    physical_core: 'İki atın art arda kesintisiz takibi.',
    opposite_roots: ['و-ل-ي (Tevellâ)'],
    stage_id: null,
    stage_label: null,
  },
];

test('extractAyahRefs parses valid surah:ayah pairs and ignores out-of-range numbers', () => {
  assert.deepEqual(extractAyahRefs('76:3 ve 2:152 ayetleri ile 999:1 sayısını incele'), ['76:3', '2:152']);
  assert.deepEqual(extractAyahRefs('Ayet numarası yok'), []);
});

test('extractQueryTerms strips Turkish stopwords and captures Arabic roots and Latin codes', () => {
  const { terms, arabicRoots } = extractQueryTerms('Küfür (ك-ف-ر) ile şükür arasındaki fark nedir?');
  assert.equal(arabicRoots.includes('كفر'), true);
  assert.equal(terms.includes('kufur'), true);
  assert.equal(terms.includes('sukur'), true);
  assert.equal(terms.includes('nedir'), false);
  assert.equal(terms.includes('ile'), false);
});

test('selectRelevantRoots prioritizes activeRootSlug, Arabic matches, and Turkish concept matches', () => {
  const matched = selectRelevantRoots(
    SAMPLE_ROOTS,
    'Küfür ve şükür arasındaki Mesânî ilişkisi nedir?'
  );
  assert.equal(matched.length, 2);
  const slugs = matched.map((r) => r.slug);
  assert.equal(slugs.includes('kufr_kfr'), true);
  assert.equal(slugs.includes('sukr_skr'), true);

  const pinned = selectRelevantRoots(SAMPLE_ROOTS, 'Fiziksel çekirdeği nedir?', {
    activeRootSlug: 'salat_slw',
  });
  assert.equal(pinned[0].slug, 'salat_slw');
});
