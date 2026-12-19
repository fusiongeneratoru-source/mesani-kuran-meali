import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  PRIMARY_NAV_ITEMS,
  TOOLS_NAV_ITEMS,
  QUICK_ROOT_SEARCHES,
  isToolNavTab,
  getActiveToolItem,
  countPhilologySections,
} from './navStructure';
import type { NavTab } from './navHistory';

describe('navStructure', () => {
  it('keeps top-level primary navigation to 5 calm destinations', () => {
    assert.equal(PRIMARY_NAV_ITEMS.length, 5);
    assert.deepEqual(
      PRIMARY_NAV_ITEMS.map((item) => item.id),
      ['catalog', 'meal', 'tefsir', 'cards', 'notes']
    );
  });

  it('covers every non-CTA NavTab cleanly without overlap or omission', () => {
    const expectedTabs: NavTab[] = [
      'catalog',
      'meal',
      'tefsir',
      'cards',
      'notes',
      'ayahs',
      'mesani',
      'particles',
      'stages',
    ];
    const primaryIds = PRIMARY_NAV_ITEMS.map((i) => i.id);
    const toolIds = TOOLS_NAV_ITEMS.map((i) => i.id);

    // No overlap between primary and tools
    for (const id of primaryIds) {
      assert.equal(toolIds.includes(id), false, `Duplicate nav id: ${id}`);
    }

    const combined = [...primaryIds, ...toolIds].sort();
    assert.deepEqual(combined, [...expectedTabs].sort());
  });

  it('provides plain-Turkish descriptions for every tool item', () => {
    for (const tool of TOOLS_NAV_ITEMS) {
      assert.ok(tool.label.trim().length > 0);
      assert.ok(
        tool.description.trim().length >= 20,
        `Description too short for ${tool.id}`
      );
    }
  });

  it('identifies active tool tabs accurately', () => {
    assert.equal(isToolNavTab('ayahs'), true);
    assert.equal(isToolNavTab('mesani'), true);
    assert.equal(isToolNavTab('particles'), true);
    assert.equal(isToolNavTab('stages'), true);
    assert.equal(isToolNavTab('catalog'), false);
    assert.equal(isToolNavTab('meal'), false);
    assert.equal(isToolNavTab('qa'), false);

    assert.equal(getActiveToolItem('ayahs')?.label, 'Ayet Masası');
    assert.equal(getActiveToolItem('catalog'), null);
  });

  it('counts available philology sections accurately for RootDossierView tabs', () => {
    assert.equal(
      countPhilologySections({
        dictCount: 0,
        semiticCount: 0,
        hasMesaniDetails: false,
        hasFurukDetails: false,
        grammarCount: 0,
        derivativesCount: 0,
      }),
      0
    );

    assert.equal(
      countPhilologySections({
        dictCount: 3,
        semiticCount: 2,
        hasMesaniDetails: true,
        hasFurukDetails: true,
        grammarCount: 1,
        derivativesCount: 5,
      }),
      6
    );
  });

  it('provides curated Turkish quick root searches', () => {
    assert.ok(QUICK_ROOT_SEARCHES.length >= 4);
    assert.ok(QUICK_ROOT_SEARCHES.includes('secde'));
    assert.ok(QUICK_ROOT_SEARCHES.includes('şükür'));
  });
});
