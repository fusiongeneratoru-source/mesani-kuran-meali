import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  aggregateSurahProgress,
  computeSurahNextPacket,
  formatSurahShardFilename,
  isRefInSealedProgress,
  type SurahProgressShard,
} from './surahProgressHelpers';
import {
  clearDynamicSpecialCommentaries,
  getAllSpecialAyahCommentaryRefs,
  getSpecialAyahCommentary,
} from './tefsirSpecialNotes';
import {
  loadSpecialNoteShards,
  validateSpecialCommentaryEntry,
} from './loadSpecialNoteShards';
import type { TefsirSpecialCommentary } from '../types/corpus';

const SAMPLE_VALID_NOTE: TefsirSpecialCommentary = {
  title: 'Örnek Dengeli Özel Açıklama',
  intro: 'Bu açıklama yalnızca birim testi için hazırlanmış sade ve tarafsız bir örnek metindir.',
  key_points: [
    { arabic: 'كِتَٰب', label: 'Yazılı yasa (ك-ت-ب)', explanation: 'Bir araya getirip yazıya geçirme çekirdeği.' },
    { arabic: 'حِكْمَة', label: 'Bilgelik (ح-ك-م)', explanation: 'Yerli yerince sağlam düzen kurma ölçüsü.' },
    { arabic: 'قَوْم', label: 'Topluluk (ق-و-م)', explanation: 'Bir arada ayağa kalkıp duran topluluk.' },
  ],
  perspectives: [
    { heading: 'Birinci okuma', tone: 'primary', body: 'Ayetin yakın bağlamı üzerinden yalın değerlendirme.' },
    { heading: 'İkinci okuma', tone: 'secondary', body: 'Benzer ayetlerle birlikte geniş perspektif.' },
  ],
  summary_note: 'Çeviri metni yalın bırakılmış, iki okuma burada dengeli biçimde sunulmuştur.',
};

test('formatSurahShardFilename ve computeSurahNextPacket doğru sınırları hesaplar', () => {
  assert.equal(formatSurahShardFilename(3), '003.json');
  assert.equal(formatSurahShardFilename(114), '114.json');
  assert.equal(computeSurahNextPacket(3, 0, 200, 5), '3:1-5');
  assert.equal(computeSurahNextPacket(3, 198, 200, 5), '3:199-200');
  assert.equal(computeSurahNextPacket(3, 199, 200, 5), '3:200');
  assert.equal(computeSurahNextPacket(3, 200, 200, 5), 'TAMAMLANDI');
});

test('aggregateSurahProgress paralel işlenen sureleri, kesintisiz sınırı ve kök çakışmalarını doğru hesaplar', () => {
  const counts: Record<number, number> = { 1: 7, 2: 286, 3: 200, 4: 176, 5: 120 };
  const shards: SurahProgressShard[] = [
    {
      surah: 1,
      status: 'sealed',
      sealed_ayah: 7,
      total_ayahs: 7,
      next_packet: 'TAMAMLANDI',
      updated_at: '2026-12-30',
    },
    {
      surah: 2,
      status: 'sealed',
      sealed_ayah: 286,
      total_ayahs: 286,
      next_packet: 'TAMAMLANDI',
      updated_at: '2026-12-30',
    },
    {
      surah: 3,
      status: 'in_progress',
      sealed_ayah: 25,
      total_ayahs: 200,
      next_packet: '3:26-30',
      updated_at: '2026-12-30',
      proposed_root_locks: {
        'ر-س-خ': 'kökleşip sağlamlaşmak',
        'ح-ك-م': 'yerli yerince düzen kuran',
      },
    },
    {
      surah: 5,
      status: 'sealed',
      sealed_ayah: 120,
      total_ayahs: 120,
      next_packet: 'TAMAMLANDI',
      updated_at: '2026-12-30',
      proposed_root_locks: {
        'ر-س-خ': 'derinleşmek',
        'ح-ك-م': 'yerli yerince düzen kuran',
      },
    },
  ];

  const agg = aggregateSurahProgress(shards, counts, 5);
  assert.deepEqual(agg.completed_surahs, [1, 2, 5]);
  assert.equal(agg.in_progress_surahs.length, 1);
  assert.equal(agg.in_progress_surahs[0].surah, 3);
  assert.equal(agg.in_progress_surahs[0].next_packet, '3:26-30');
  assert.equal(agg.total_sealed_ayahs, 7 + 286 + 25 + 120);
  assert.equal(agg.contiguous_sealed_through.ref, '3:25');
  assert.equal(agg.next_global_packet, '3:26-30');
  assert.equal(agg.root_lock_conflicts.length, 1);
  assert.equal(agg.root_lock_conflicts[0].root, 'ر-س-خ');
});

test('isRefInSealedProgress paralel tamamlanan ilerideki sureleri de mühürlü havuzda tanır', () => {
  const map = new Map<number, SurahProgressShard>([
    [
      5,
      {
        surah: 5,
        status: 'sealed',
        sealed_ayah: 120,
        total_ayahs: 120,
        next_packet: 'TAMAMLANDI',
        updated_at: '2026-12-30',
      },
    ],
  ]);
  assert.equal(isRefInSealedProgress(5, 48, map, { surah: 2, ayah: 286 }), true);
  assert.equal(isRefInSealedProgress(4, 1, map, { surah: 2, ayah: 286 }), false);
  assert.equal(isRefInSealedProgress(2, 255, map, { surah: 2, ayah: 286 }), true);
});

test('validateSpecialCommentaryEntry biçim ve dil yasaklarını yakalar', () => {
  assert.deepEqual(validateSpecialCommentaryEntry('3:7', SAMPLE_VALID_NOTE), []);

  const badNote: TefsirSpecialCommentary = {
    ...SAMPLE_VALID_NOTE,
    intro: 'Burada `ters tırnak` ve İbn Fâris adı geçiyor.',
  };
  const errs = validateSpecialCommentaryEntry('3:7', badNote);
  assert.ok(errs.some((e) => e.includes('ters tırnak')));
  assert.ok(errs.some((e) => e.includes('Âlim/sözlük')));
});

test('loadSpecialNoteShards geçici sure parçasını yükler ve sure uyuşmazlığını reddeder', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'special-notes-test-'));
  try {
    const notesDir = path.join(tmpDir, 'data', 'special_notes');
    fs.mkdirSync(notesDir, { recursive: true });
    fs.writeFileSync(
      path.join(notesDir, '003.json'),
      JSON.stringify({
        '3:7': SAMPLE_VALID_NOTE,
        '4:1': SAMPLE_VALID_NOTE, // wrong surah inside 003.json
      }),
      'utf8'
    );

    const res = loadSpecialNoteShards(tmpDir);
    assert.equal(res.filesLoaded, 1);
    assert.equal(res.entriesLoaded, 1);
    assert.equal(res.errors.length, 1);
    assert.ok(res.errors[0].includes('4:1'));
    assert.equal(getSpecialAyahCommentary('3:7')?.title, SAMPLE_VALID_NOTE.title);
    assert.ok(getAllSpecialAyahCommentaryRefs().includes('3:7'));
  } finally {
    clearDynamicSpecialCommentaries();
    loadSpecialNoteShards(process.cwd());
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('analyzeAyahPreflight kilitli kök uyumsuzluklarını, tırnak eksikliğini ve uyarı sözcüklerini yakalar', async () => {
  const { analyzeAyahPreflight, buildSurahPacketPlan } = await import('./deepReadScanner');

  const flags = analyzeAyahPreflight({
    ref: '3:18',
    meal: 'Bütün insanlar kesinkes inanır, çabuk yerli yerince sağlam kuran der.',
    morphSegments: [
      'qaAla[V:V|PERF|R:qwl|3MS]',
      'yuwqinuwna[V:V|IMPF|R:yqn|3MP]',
      'HakiymN[ADJ:ADJ|R:Hkm|NOM]',
    ],
    watchWords: ['çabuk'],
  });

  assert.ok(flags.some((f) => f.includes('KONUŞMA TIRNAĞI')));
  assert.ok(flags.some((f) => f.includes('bütün/tüm')));
  assert.ok(flags.some((f) => f.includes('çabuk')));
  assert.ok(flags.some((f) => f.includes('ي-ق-ن')));
  assert.ok(flags.some((f) => f.includes('ح-ك-م')));

  assert.deepEqual(buildSurahPacketPlan(3, 0, 11, 5), ['3:1-5', '3:6-10', '3:11']);
  assert.deepEqual(buildSurahPacketPlan(3, 5, 11, 3), ['3:6-8', '3:9-11']);
  assert.deepEqual(buildSurahPacketPlan(3, 11, 11, 5), []);
});

test('computeContextWindow ve findMatchingMesaniBlocks önceki/sonraki ayet penceresi ile sure bloğunu doğru eşleştirir', async () => {
  const { computeContextWindow, findMatchingMesaniBlocks } = await import('./deepReadScanner');

  assert.deepEqual(computeContextWindow(1, 5, 200, 2), { before: [], after: [6, 7] });
  assert.deepEqual(computeContextWindow(6, 10, 200, 2), { before: [4, 5], after: [11, 12] });
  assert.deepEqual(computeContextWindow(196, 200, 200, 2), { before: [194, 195], after: [] });

  const matched = findMatchingMesaniBlocks(
    [
      { range: '3:1-32', title: 'Giriş Bloğu', summary: 'Muhkem-müteşabih akışı' },
      { block: '3:33-64', theme: 'İmran soyu anlatısı' },
    ],
    31,
    35
  );
  assert.equal(matched.length, 2);
  assert.equal(matched[0].title, 'Giriş Bloğu');
  assert.equal(matched[1].summary, 'İmran soyu anlatısı');
});
