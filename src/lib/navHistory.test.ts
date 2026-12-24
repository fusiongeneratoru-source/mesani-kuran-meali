import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getBackButtonLabel,
  MAX_NAV_HISTORY,
  popNavHistory,
  pushNavHistory,
  type NavSnapshot,
} from './navHistory';

function makeSnap(overrides: Partial<NavSnapshot> = {}): NavSnapshot {
  return {
    activeTab: 'catalog',
    selectedSlug: null,
    mealSurah: 1,
    mealSubTab: 'reader',
    mealAyahPage: 1,
    mealInSurahQuery: '',
    workbenchRef: '76:3',
    mesaniMode: 'pairs',
    mapSlug: 'kufr_kfr',
    compareLeft: 'kufr_kfr',
    compareRight: 'sukr_skr',
    scrollY: 0,
    ...overrides,
  };
}

test('pushNavHistory and popNavHistory restore exact Meal -> Root -> Opposite Root chain', () => {
  const mealBakara = makeSnap({ activeTab: 'meal', mealSurah: 2, mealAyahPage: 3, scrollY: 640 });
  const rootRahm = makeSnap({ ...mealBakara, selectedSlug: 'rahmet_rhm', scrollY: 120 });
  const rootGdb = makeSnap({ ...mealBakara, selectedSlug: 'gadab_gdb', scrollY: 0 });

  let stack: NavSnapshot[] = [];
  stack = pushNavHistory(stack, mealBakara, rootRahm);
  assert.equal(stack.length, 1);
  assert.equal(getBackButtonLabel(stack[stack.length - 1]), '2. Bakara Çevirisine Dön');

  stack = pushNavHistory(stack, rootRahm, rootGdb);
  assert.equal(stack.length, 2);
  assert.equal(getBackButtonLabel(stack[stack.length - 1]), 'Önceki Köke Dön');

  const firstPop = popNavHistory(stack);
  assert.equal(firstPop.previous?.selectedSlug, 'rahmet_rhm');
  assert.equal(firstPop.previous?.scrollY, 120);

  const secondPop = popNavHistory(firstPop.remaining);
  assert.equal(secondPop.previous?.selectedSlug, null);
  assert.equal(secondPop.previous?.activeTab, 'meal');
  assert.equal(secondPop.previous?.mealSurah, 2);
  assert.equal(secondPop.previous?.mealAyahPage, 3);
  assert.equal(secondPop.previous?.scrollY, 640);
  assert.equal(secondPop.remaining.length, 0);
});

test('pushNavHistory ignores identical views and enforces max stack length', () => {
  const snap = makeSnap({ activeTab: 'meal', mealSurah: 5 });
  assert.equal(pushNavHistory([], snap, { ...snap, scrollY: 200 }).length, 0);

  let stack: NavSnapshot[] = [];
  for (let i = 1; i <= MAX_NAV_HISTORY + 10; i += 1) {
    stack = pushNavHistory(
      stack,
      makeSnap({ mealSurah: i }),
      makeSnap({ mealSurah: i + 1 })
    );
  }
  assert.equal(stack.length, MAX_NAV_HISTORY);
  assert.equal(stack[0].mealSurah, 11);
});

test('getBackButtonLabel returns accurate Turkish labels for every origin', () => {
  assert.equal(getBackButtonLabel(null), 'Kök Sözlüğüne Dön');
  assert.equal(getBackButtonLabel(makeSnap({ activeTab: 'ayahs', workbenchRef: '2:255' })), 'Ayet Masasına Dön (2:255)');
  assert.equal(getBackButtonLabel(makeSnap({ activeTab: 'mesani', mesaniMode: 'map' })), 'Kavram Haritasına Dön');
  assert.equal(getBackButtonLabel(makeSnap({ activeTab: 'meal', mealSubTab: 'search' })), 'Çeviri Aramasına Dön');
  assert.equal(
    getBackButtonLabel(
      makeSnap({
        activeTab: 'meal',
        mealSurah: 2,
        mealAyahPage: 2,
        anchorTestId: 'meal-ayah-2:45',
        anchorAyahRef: '2:45',
      })
    ),
    '2. Bakara (2:45) Ayetine Dön'
  );
  assert.equal(
    getBackButtonLabel(
      makeSnap({
        activeTab: 'meal',
        mealSubTab: 'search',
        anchorTestId: 'meal-search-hit-2:255',
        anchorAyahRef: '2:255',
      })
    ),
    'Çeviri Aramasına Dön (2:255)'
  );
  assert.equal(getBackButtonLabel(makeSnap({ activeTab: 'tefsir', tefsirSurah: 2 })), '2. Bakara Açıklamasına Dön');
  assert.equal(getBackButtonLabel(makeSnap({ activeTab: 'cards' })), 'Kök Kartlarına Dön');
  assert.equal(getBackButtonLabel(makeSnap({ activeTab: 'notes' })), 'Notlar Bölümüne Dön');
  assert.equal(getBackButtonLabel(makeSnap({ activeTab: 'qa' })), 'Soru Sor Ekranına Dön');
  assert.equal(getBackButtonLabel(makeSnap({ activeTab: 'particles' })), 'Edatlar ve İsimlere Dön');
});

test('pushNavHistory preserves anchorTestId, mealShowAllAyahs, and mealReadFilter on return', () => {
  const origin = makeSnap({
    activeTab: 'meal',
    mealSurah: 2,
    mealAyahPage: 1,
    mealShowAllAyahs: true,
    mealReadFilter: 'unread',
    scrollY: 4820,
    anchorTestId: 'meal-ayah-2:180',
    anchorAyahRef: '2:180',
  });
  const rootDest = makeSnap({ ...origin, selectedSlug: 'ktb_kitab', scrollY: 0, anchorTestId: null, anchorAyahRef: null });

  const stack = pushNavHistory([], origin, rootDest);
  const { previous } = popNavHistory(stack);
  assert.equal(previous?.anchorTestId, 'meal-ayah-2:180');
  assert.equal(previous?.anchorAyahRef, '2:180');
  assert.equal(previous?.mealShowAllAyahs, true);
  assert.equal(previous?.mealReadFilter, 'unread');
  assert.equal(previous?.scrollY, 4820);
});

test('pushNavHistory restores exact mealSelectedWord and supports same-page ayah jumps', () => {
  const originWord = { ref: '2:7', index: 3, rawText: 'قُلُوبِهِمْ' };
  const origin = makeSnap({
    activeTab: 'meal',
    mealSurah: 2,
    mealAyahPage: 1,
    mealSelectedWord: originWord,
    scrollY: 910,
    anchorTestId: 'meal-ayah-2:7',
    anchorAyahRef: '2:7',
  });

  // Cross-surah jump (2:7 -> 18:18)
  const destKehf = makeSnap({
    activeTab: 'meal',
    mealSurah: 18,
    mealAyahPage: 1,
    mealSelectedWord: null,
    scrollY: 0,
    anchorTestId: null,
    anchorAyahRef: null,
  });

  const stackCross = pushNavHistory([], origin, destKehf);
  assert.equal(stackCross.length, 1);
  assert.equal(getBackButtonLabel(stackCross[0]), '2. Bakara (2:7) Ayetine Dön');
  const poppedCross = popNavHistory(stackCross);
  assert.deepEqual(poppedCross.previous?.mealSelectedWord, originWord);
  assert.equal(poppedCross.previous?.anchorTestId, 'meal-ayah-2:7');
  assert.equal(poppedCross.previous?.scrollY, 910);

  // Same-surah, same-page jump (2:7 -> 2:10) must still push history
  const destSamePage = makeSnap({
    activeTab: 'meal',
    mealSurah: 2,
    mealAyahPage: 1,
    mealSelectedWord: null,
    scrollY: 0,
    anchorTestId: null,
    anchorAyahRef: null,
  });
  const stackSamePage = pushNavHistory([], origin, destSamePage);
  assert.equal(stackSamePage.length, 1);
  const poppedSamePage = popNavHistory(stackSamePage);
  assert.deepEqual(poppedSamePage.previous?.mealSelectedWord, originWord);
});

test('pushNavHistory preserves workbenchTokenIndex when jumping from AyahWorkbenchPanel', () => {
  const origin = makeSnap({
    activeTab: 'ayahs',
    workbenchRef: '2:7',
    workbenchTokenIndex: 3,
    scrollY: 340,
  });
  const dest = makeSnap({
    activeTab: 'meal',
    mealSurah: 18,
    mealAyahPage: 1,
    scrollY: 0,
  });
  const stack = pushNavHistory([], origin, dest);
  assert.equal(stack.length, 1);
  assert.equal(getBackButtonLabel(stack[0]), 'Ayet Masasına Dön (2:7)');
  const { previous } = popNavHistory(stack);
  assert.equal(previous?.workbenchRef, '2:7');
  assert.equal(previous?.workbenchTokenIndex, 3);
});


test('pushNavHistory restores exact mealSelectedWord and supports same-page ayah jumps', () => {
  const originWord = { ref: '2:7', index: 3, rawText: 'قُلُوبِهِمْ' };
  const origin = makeSnap({
    activeTab: 'meal',
    mealSurah: 2,
    mealAyahPage: 1,
    mealSelectedWord: originWord,
    scrollY: 910,
    anchorTestId: 'meal-ayah-2:7',
    anchorAyahRef: '2:7',
  });

  // Cross-surah jump (2:7 -> 18:18)
  const destKehf = makeSnap({
    activeTab: 'meal',
    mealSurah: 18,
    mealAyahPage: 1,
    mealSelectedWord: null,
    scrollY: 0,
    anchorTestId: null,
    anchorAyahRef: null,
  });

  const stackCross = pushNavHistory([], origin, destKehf);
  assert.equal(stackCross.length, 1);
  assert.equal(getBackButtonLabel(stackCross[0]), '2. Bakara (2:7) Ayetine Dön');
  const poppedCross = popNavHistory(stackCross);
  assert.deepEqual(poppedCross.previous?.mealSelectedWord, originWord);
  assert.equal(poppedCross.previous?.anchorTestId, 'meal-ayah-2:7');
  assert.equal(poppedCross.previous?.scrollY, 910);

  // Same-surah, same-page jump (2:7 -> 2:10) must still push history
  const destSamePage = makeSnap({
    activeTab: 'meal',
    mealSurah: 2,
    mealAyahPage: 1,
    mealSelectedWord: null,
    scrollY: 0,
    anchorTestId: null,
    anchorAyahRef: null,
  });
  const stackSamePage = pushNavHistory([], origin, destSamePage);
  assert.equal(stackSamePage.length, 1);
  const poppedSamePage = popNavHistory(stackSamePage);
  assert.deepEqual(poppedSamePage.previous?.mealSelectedWord, originWord);
});

test('pushNavHistory preserves workbenchTokenIndex when jumping from AyahWorkbenchPanel', () => {
  const origin = makeSnap({
    activeTab: 'ayahs',
    workbenchRef: '2:7',
    workbenchTokenIndex: 3,
    scrollY: 340,
  });
  const dest = makeSnap({
    activeTab: 'meal',
    mealSurah: 18,
    mealAyahPage: 1,
    scrollY: 0,
  });
  const stack = pushNavHistory([], origin, dest);
  assert.equal(stack.length, 1);
  assert.equal(getBackButtonLabel(stack[0]), 'Ayet Masasına Dön (2:7)');
  const { previous } = popNavHistory(stack);
  assert.equal(previous?.workbenchRef, '2:7');
  assert.equal(previous?.workbenchTokenIndex, 3);
});

