import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { loadSpecialNoteShards } from '../src/lib/loadSpecialNoteShards';
import {
  aggregateSurahProgress,
  type SurahProgressShard,
} from '../src/lib/surahProgressHelpers';

interface SurahJson {
  meta: {
    surah: number;
    name?: string;
    ayah_count?: number;
    [key: string]: unknown;
  };
  mesani_blocks?: unknown[];
  ayahs: Array<{
    surah: number;
    ayah: number;
    ref?: string;
    meal_turkish: string;
    [key: string]: unknown;
  }>;
  [key: string]: unknown;
}

interface QuranMealJson {
  meta: Record<string, unknown>;
  surahs: Record<string, SurahJson>;
  ayahs_flat: Record<string, string>;
}

function main() {
  const args = process.argv.slice(2);
  const skipTts = args.includes('--skip-tts');
  const checkOnly = args.includes('--check-only');
  const rootDir = process.cwd();

  const surahsDir = path.join(rootDir, 'data', 'meal', 'surahs');
  const mealPath = path.join(rootDir, 'data', 'meal', 'quran_meal.json');
  const progressDir = path.join(rootDir, 'data', 'surah_progress');
  const statePath = path.join(rootDir, 'data', 'deep_read_state.json');

  // 1. Validate all per-surah special commentary shards (data/special_notes/*.json)
  const notesResult = loadSpecialNoteShards(rootDir);
  console.log(
    `[1/4] Özel açıklama parçaları kontrol edildi: ${notesResult.filesLoaded} dosya, ${notesResult.entriesLoaded} ek açıklama.`
  );
  if (notesResult.errors.length > 0) {
    console.error('ÖZEL AÇIKLAMA PARÇA HATALARI:');
    for (const e of notesResult.errors) console.error('  -', e);
    process.exit(1);
  }

  // 2. Read all 114 per-surah meal files and rebuild quran_meal.json deterministically
  const surahFiles = fs
    .readdirSync(surahsDir)
    .filter((f) => /^\d{3}_.+\.json$/.test(f))
    .sort();

  if (surahFiles.length !== 114) {
    throw new Error(`Beklenen 114 sure dosyası yerine ${surahFiles.length} dosya bulundu.`);
  }

  const existingMeal: QuranMealJson = JSON.parse(fs.readFileSync(mealPath, 'utf8'));
  const rebuiltSurahs: Record<string, SurahJson> = {};
  const rebuiltFlat: Record<string, string> = {};
  const surahAyahCounts: Record<number, number> = {};
  const changedSurahs: number[] = [];
  let totalAyahs = 0;

  for (const f of surahFiles) {
    const surahObj: SurahJson = JSON.parse(fs.readFileSync(path.join(surahsDir, f), 'utf8'));
    const sNum = surahObj.meta?.surah ?? Number.parseInt(f.slice(0, 3), 10);
    rebuiltSurahs[String(sNum)] = surahObj;
    surahAyahCounts[sNum] = surahObj.ayahs.length;

    const prevSurah = existingMeal.surahs[String(sNum)];
    let surahDiff = !prevSurah || prevSurah.ayahs.length !== surahObj.ayahs.length;

    for (const a of surahObj.ayahs) {
      const ref = `${sNum}:${a.ayah}`;
      rebuiltFlat[ref] = a.meal_turkish;
      totalAyahs += 1;
      if (!surahDiff && existingMeal.ayahs_flat[ref] !== a.meal_turkish) {
        surahDiff = true;
      }
    }
    if (surahDiff) changedSurahs.push(sNum);
  }

  if (totalAyahs !== 6236) {
    throw new Error(`Beklenen 6236 ayet yerine ${totalAyahs} ayet bulundu.`);
  }

  console.log(
    `[2/4] 114 sure dosyası (6.236 ayet) okundu. Değişen sureler: ${changedSurahs.length > 0 ? changedSurahs.join(', ') : 'yok (zaten eşit)'}.`
  );

  if (!checkOnly && changedSurahs.length > 0) {
    const rebuiltMeal: QuranMealJson = {
      meta: {
        ...existingMeal.meta,
        completed_surahs_count: 114,
        completed_ayahs_count: totalAyahs,
        total_surahs: 114,
        total_ayahs: totalAyahs,
      },
      surahs: rebuiltSurahs,
      ayahs_flat: rebuiltFlat,
    };
    fs.writeFileSync(mealPath, JSON.stringify(rebuiltMeal, null, 2) + '\n', 'utf8');
    console.log('      data/meal/quran_meal.json (surahs + ayahs_flat) güncellendi.');
  }

  // 3. Aggregate all data/surah_progress/*.json shards into data/deep_read_state.json
  const shards: SurahProgressShard[] = [];
  if (fs.existsSync(progressDir)) {
    for (const f of fs.readdirSync(progressDir).filter((x) => /^\d{3}\.json$/.test(x)).sort()) {
      shards.push(JSON.parse(fs.readFileSync(path.join(progressDir, f), 'utf8')) as SurahProgressShard);
    }
  }

  const state = JSON.parse(fs.readFileSync(statePath, 'utf8')) as Record<string, unknown>;
  const packetSize = Number(state.default_packet_size ?? 5);
  const agg = aggregateSurahProgress(shards, surahAyahCounts, packetSize);

  console.log(
    `[3/4] Sure ilerleme birleştirme: ${agg.completed_surahs.length} tamamlanan sure [${agg.completed_surahs.join(', ')}], ${agg.in_progress_surahs.length} devam eden sure, toplam ${agg.total_sealed_ayahs} mühürlü ayet.`
  );
  console.log(
    `      Kesintisiz sınır: ${agg.contiguous_sealed_through.ref} | Sıradaki genel paket: ${agg.next_global_packet}`
  );

  const proposedRoots = Object.entries(agg.proposed_root_locks_by_root);
  if (proposedRoots.length > 0) {
    console.log('      Paralel surelerden gelen yeni kök kilidi önerileri:');
    for (const [root, list] of proposedRoots) {
      const formatted = list.map((x) => `Sure ${x.surah}: "${x.decision}"`).join(' | ');
      console.log(`        • ${root} → ${formatted}`);
    }
  }
  if (agg.root_lock_conflicts.length > 0) {
    console.warn('      UYARI — Paralel sureler arasında farklı öneri alan kökler var:');
    for (const c of agg.root_lock_conflicts) {
      const formatted = c.proposals.map((x) => `Sure ${x.surah}: "${x.decision}"`).join(' vs ');
      console.warn(`        ! ${c.root}: ${formatted}`);
    }
  }

  if (!checkOnly) {
    state.updated_at = new Date().toISOString().slice(0, 10);
    state.sealed_through = {
      surah: agg.contiguous_sealed_through.surah,
      ayah: agg.contiguous_sealed_through.ayah,
      ref: agg.contiguous_sealed_through.ref,
      total_sealed_ayahs: agg.total_sealed_ayahs,
      completed_surahs: agg.completed_surahs,
    };
    state.in_progress_surahs = agg.in_progress_surahs;
    state.next_packet = agg.next_global_packet;
    fs.writeFileSync(statePath, JSON.stringify(state, null, 2) + '\n', 'utf8');
  }

  // 4. Rebuild TTS scripts & audit changed surahs (or sample check)
  if (!checkOnly && !skipTts && changedSurahs.length > 0) {
    console.log('[4/4] TTS sesli okuma çıktıları yeniden eşitleniyor...');
    execFileSync('npx', ['--yes', 'tsx', 'scripts/export_tts_scripts.ts'], { stdio: 'inherit' });
  } else {
    console.log(
      `[4/4] TTS yenilemesi ${checkOnly ? '(--check-only)' : skipTts ? '(--skip-tts)' : '(değişiklik yok)'} nedeniyle atlandı.`
    );
  }

  for (const sNum of changedSurahs) {
    execFileSync(
      'npx',
      ['--yes', 'tsx', 'scripts/audit_meal_section.ts', String(sNum), '--no-words'],
      { stdio: 'inherit' }
    );
  }

  console.log('=== CORPUS REBUILD TAMAMLANDI (0 HATA) ===');
}

main();
