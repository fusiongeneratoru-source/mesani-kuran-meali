import test from 'node:test';
import assert from 'node:assert/strict';
import {
  areSettingsEqual,
  clampFontSize,
  clampZoom,
  cycleWidthMode,
  DEFAULT_APP_SETTINGS,
  FONT_SIZE_MAX,
  FONT_SIZE_MIN,
  parseSettingsBackup,
  parseStoredSettings,
  serializeSettingsBackup,
  STARTUP_TAB_LABELS,
  stepFontSize,
  stepZoom,
  toggleTheme,
  toggleViewMode,
  ZOOM_MAX,
  ZOOM_MIN,
} from './viewPrefs';

test('clampZoom snaps to 10% increments and clamps within 80-140%', () => {
  assert.equal(clampZoom(100), 100);
  assert.equal(clampZoom(114), 110);
  assert.equal(clampZoom(116), 120);
  assert.equal(clampZoom(50), ZOOM_MIN);
  assert.equal(clampZoom(250), ZOOM_MAX);
  assert.equal(clampZoom(Number.NaN), 100);
});

test('stepZoom increments and decrements safely within bounds', () => {
  assert.equal(stepZoom(100, 'in'), 110);
  assert.equal(stepZoom(100, 'out'), 90);
  assert.equal(stepZoom(ZOOM_MAX, 'in'), ZOOM_MAX);
  assert.equal(stepZoom(ZOOM_MIN, 'out'), ZOOM_MIN);
});

test('clampFontSize and stepFontSize stay safely within 13px-22px bounds', () => {
  assert.equal(clampFontSize(16), 16);
  assert.equal(clampFontSize(17.6), 18);
  assert.equal(clampFontSize(5), FONT_SIZE_MIN);
  assert.equal(clampFontSize(40), FONT_SIZE_MAX);
  assert.equal(clampFontSize(Number.NaN), 16);
  assert.equal(stepFontSize(16, 'up'), 17);
  assert.equal(stepFontSize(16, 'down'), 15);
  assert.equal(stepFontSize(FONT_SIZE_MAX, 'up'), FONT_SIZE_MAX);
  assert.equal(stepFontSize(FONT_SIZE_MIN, 'down'), FONT_SIZE_MIN);
});

test('cycleWidthMode rotates standard -> wide -> full -> standard and toggles theme/viewMode', () => {
  assert.equal(cycleWidthMode('standard'), 'wide');
  assert.equal(cycleWidthMode('wide'), 'full');
  assert.equal(cycleWidthMode('full'), 'standard');
  assert.equal(toggleTheme('light'), 'dark');
  assert.equal(toggleTheme('dark'), 'light');
  assert.equal(toggleViewMode('detailed'), 'simple');
  assert.equal(toggleViewMode('simple'), 'detailed');
  assert.equal(STARTUP_TAB_LABELS.meal, 'Türkçe Çeviri');
  assert.equal(STARTUP_TAB_LABELS.tefsir, 'Kur’an Açıklaması');
  assert.equal(STARTUP_TAB_LABELS.cards, 'Kök Kartları');
});

test('parseStoredSettings handles v2 envelopes, legacy v1 migration, and malformed JSON', () => {
  const v2 = parseStoredSettings(
    JSON.stringify({
      version: 2,
      savedAt: '2026-11-30T10:00:00.000Z',
      settings: {
        theme: 'dark',
        viewMode: 'simple',
        zoom: 120,
        fontSize: 19,
        widthMode: 'wide',
        qaLevel: 'academic',
        qaProvider: 'openai',
        qaModel: 'gpt-4o',
        defaultTab: 'ayahs',
      },
    })
  );
  assert.equal(v2.savedAt, '2026-11-30T10:00:00.000Z');
  assert.deepEqual(v2.settings, {
    theme: 'dark',
    viewMode: 'simple',
    zoom: 120,
    fontSize: 19,
    widthMode: 'wide',
    qaLevel: 'academic',
    qaProvider: 'openai',
    qaModel: 'gpt-4o',
    defaultTab: 'ayahs',
  });

  const migrated = parseStoredSettings(null, JSON.stringify({ zoom: 110, widthMode: 'full' }));
  assert.equal(migrated.settings.theme, 'light');
  assert.equal(migrated.settings.viewMode, 'detailed');
  assert.equal(migrated.settings.zoom, 110);
  assert.equal(migrated.settings.widthMode, 'full');
  assert.equal(migrated.settings.fontSize, 16);
  assert.equal(migrated.settings.qaProvider, 'gemini');

  const clamped = parseStoredSettings(
    JSON.stringify({ theme: 'neon', viewMode: 'ultra', zoom: 999, fontSize: 5, widthMode: 'invalid', qaLevel: 'bad', qaProvider: 'nope' })
  );
  assert.deepEqual(clamped.settings, {
    theme: 'light',
    viewMode: 'detailed',
    zoom: ZOOM_MAX,
    fontSize: FONT_SIZE_MIN,
    widthMode: 'standard',
    qaLevel: 'plain',
    qaProvider: 'gemini',
    qaModel: 'gemini-4-hydrogen',
    defaultTab: 'catalog',
  });

  assert.deepEqual(parseStoredSettings('{bad json').settings, DEFAULT_APP_SETTINGS);
});

test('areSettingsEqual detects differences across any setting field', () => {
  assert.equal(areSettingsEqual(DEFAULT_APP_SETTINGS, { ...DEFAULT_APP_SETTINGS }), true);
  assert.equal(
    areSettingsEqual(DEFAULT_APP_SETTINGS, { ...DEFAULT_APP_SETTINGS, theme: 'dark' }),
    false
  );
  assert.equal(
    areSettingsEqual(DEFAULT_APP_SETTINGS, { ...DEFAULT_APP_SETTINGS, viewMode: 'simple' }),
    false
  );
  assert.equal(
    areSettingsEqual(DEFAULT_APP_SETTINGS, { ...DEFAULT_APP_SETTINGS, fontSize: 18 }),
    false
  );
  assert.equal(
    areSettingsEqual(DEFAULT_APP_SETTINGS, { ...DEFAULT_APP_SETTINGS, qaProvider: 'anthropic' }),
    false
  );
});

test('serializeSettingsBackup and parseSettingsBackup round-trip settings and favorites safely', () => {
  const json = serializeSettingsBackup(
    {
      theme: 'dark',
      viewMode: 'simple',
      zoom: 110,
      fontSize: 20,
      widthMode: 'full',
      qaLevel: 'summary',
      qaProvider: 'deepseek',
      qaModel: 'deepseek-chat',
      defaultTab: 'mesani',
    },
    [
      {
        slug: 'kufr_kfr',
        root: 'ك-ف-ر',
        root_latin: 'K-F-R',
        concept_name: 'Küfür',
        physical_core: 'Örtmek',
        unified_core_mechanism: 'Gerçeğin üzerini örtmek',
        opposite_roots: ['ش-ك-ر'],
        total_occurrences: 525,
        unique_ayahs_count: 461,
      },
    ]
  );

  const restored = parseSettingsBackup(json);
  assert.equal(restored.ok, true);
  if (restored.ok) {
    assert.equal(restored.settings.theme, 'dark');
    assert.equal(restored.settings.viewMode, 'simple');
    assert.equal(restored.settings.fontSize, 20);
    assert.equal(restored.settings.widthMode, 'full');
    assert.equal(restored.settings.qaLevel, 'summary');
    assert.equal(restored.settings.qaProvider, 'deepseek');
    assert.equal(restored.settings.qaModel, 'deepseek-chat');
    assert.equal(restored.favorites?.length, 1);
    assert.equal(restored.favorites?.[0].slug, 'kufr_kfr');
  }

  const invalid = parseSettingsBackup('{"hello":"world"}');
  assert.equal(invalid.ok, false);
});
