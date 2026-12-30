import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import {
  computeSurahNextPacket,
  formatSurahShardFilename,
  type SurahProgressShard,
} from '../src/lib/surahProgressHelpers';

interface AyahRecord {
  surah: number;
  ayah: number;
  meal_turkish: string;
}

interface SurahFile {
  meta?: { surah?: number; name?: string; ayah_count?: number };
  ayahs: AyahRecord[];
}

interface QuranMealFile {
  surahs: Record<string, { meta?: { name?: string }; ayahs: AyahRecord[] }>;
  ayahs_flat: Record<string, string>;
}

interface DeepReadState {
  updated_at: string;
  default_packet_size: number;
  sealed_through: {
    surah: number;
    ayah: number;
    ref: string;
    total_sealed_ayahs: number;
    completed_surahs: number[];
  };
  next_packet: string;
  [key: string]: unknown;
}

function parseArgs(argv: string[]) {
  let jsonStr = '';
  let filePath = '';
  let dryRun = false;
  let skipTts = false;
  let surahOnly = false;
  let advanceCursor = '';
  let advanceSurah = '';
  const proposedRoots: Array<{ root: string; decision: string }> = [];
  const notes: string[] = [];

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--json' && argv[i + 1]) {
      jsonStr = argv[++i];
    } else if (arg === '--file' && argv[i + 1]) {
      filePath = argv[++i];
    } else if (arg === '--dry-run') {
      dryRun = true;
    } else if (arg === '--skip-tts') {
      skipTts = true;
    } else if (arg === '--surah-only') {
      surahOnly = true;
    } else if (arg === '--advance-cursor' && argv[i + 1]) {
      advanceCursor = argv[++i];
    } else if (arg === '--advance-surah' && argv[i + 1]) {
      advanceSurah = argv[++i];
    } else if (arg === '--propose-root' && argv[i + 1]) {
      const pair = argv[++i];
      const eq = pair.indexOf('=');
      if (eq > 0) {
        proposedRoots.push({
          root: pair.slice(0, eq).trim(),
          decision: pair.slice(eq + 1).trim(),
        });
      }
    } else if (arg === '--note' && argv[i + 1]) {
      notes.push(argv[++i].trim());
    }
  }

  if (!jsonStr && !filePath && !advanceCursor && !advanceSurah) {
    console.error(
      'Kullanım: npx --yes tsx scripts/apply_meal_updates.ts --json \'{"3:1":"..."}\' | --file patch.json [--dry-run] [--skip-tts] [--surah-only] [--advance-surah 3:5] [--advance-cursor 3:5] [--propose-root "ك-ت-ب=yazılı yasa"]'
    );
    process.exit(1);
  }

  const raw = filePath ? fs.readFileSync(filePath, 'utf8') : jsonStr || '{}';
  const updates: Record<string, string> = JSON.parse(raw);
  return {
    updates,
    dryRun,
    skipTts,
    surahOnly,
    advanceCursor,
    advanceSurah,
    proposedRoots,
    notes,
  };
}

function quickValidateText(ref: string, text: string): string[] {
  const errs: string[] = [];
  if (!text || !text.trim()) errs.push(`${ref}: Boş meal metni`);
  if (/[()]/.test(text)) errs.push(`${ref}: Parantez yasaktır`);
  if (/[—–]/.test(text)) errs.push(`${ref}: Uzun çizgi (—/–) yasaktır`);
  const qCount = (text.match(/"/g) || []).length;
  if (qCount % 2 !== 0) errs.push(`${ref}: Dengesiz çift tırnak (${qCount})`);
  const withoutDeKi = text.replace(/De ki:/gi, '');
  if (/(?<![\p{L}])ki(?![\p{L}])/iu.test(withoutDeKi)) {
    errs.push(`${ref}: Farsça "ki" bulundu`);
  }
  const [surahStr, ayahStr] = ref.split(':');
  const surahNum = Number(surahStr);
  const ayahNum = Number(ayahStr);
  const stripped =
    ayahNum === 1 || (surahNum === 42 && ayahNum === 2)
      ? text
          .trim()
          .replace(
            /^(Elif|Lâm|Mîm|Sâd|Râ|Kâf|Hâ|Yâ|Ayn|Tâ|Sîn|Nûn)(,\s*(Elif|Lâm|Mîm|Sâd|Râ|Kâf|Hâ|Yâ|Ayn|Tâ|Sîn|Nûn))*\./,
            ''
          )
      : text;
  if (/[âîûÂÎÛ]/.test(stripped)) errs.push(`${ref}: Hurûf-ı Mukattaa dışında şapkalı harf (^) bulundu`);
  return errs;
}

function computeNextPacket(mealData: QuranMealFile, curSurah: number, curAyah: number, size: number): string {
  const surahAyahs = mealData.surahs[String(curSurah)]?.ayahs.length ?? 0;
  if (curAyah < surahAyahs) {
    const start = curAyah + 1;
    const end = Math.min(surahAyahs, start + size - 1);
    return start === end ? `${curSurah}:${start}` : `${curSurah}:${start}-${end}`;
  }
  const nextSurah = curSurah + 1;
  if (nextSurah > 114) return 'TAMAMLANDI';
  const nextLen = mealData.surahs[String(nextSurah)]?.ayahs.length ?? 1;
  const end = Math.min(nextLen, size);
  return end === 1 ? `${nextSurah}:1` : `${nextSurah}:1-${end}`;
}

function updateSurahProgressShard(
  rootDir: string,
  surahNum: number,
  sealedAyah: number,
  surahData: SurahFile,
  packetSize: number,
  proposedRoots: Array<{ root: string; decision: string }>,
  notes: string[]
): SurahProgressShard {
  const progressDir = path.join(rootDir, 'data', 'surah_progress');
  fs.mkdirSync(progressDir, { recursive: true });
  const shardPath = path.join(progressDir, formatSurahShardFilename(surahNum));

  let existing: Partial<SurahProgressShard> = {};
  if (fs.existsSync(shardPath)) {
    existing = JSON.parse(fs.readFileSync(shardPath, 'utf8')) as Partial<SurahProgressShard>;
  }

  const totalAyahs = surahData.ayahs.length;
  const mergedSealed = Math.max(existing.sealed_ayah ?? 0, Math.min(totalAyahs, sealedAyah));
  const mergedProposed: Record<string, string> = { ...(existing.proposed_root_locks ?? {}) };
  for (const item of proposedRoots) {
    mergedProposed[item.root] = item.decision;
  }
  const mergedNotes = [...(existing.notes ?? [])];
  for (const n of notes) {
    if (n && !mergedNotes.includes(n)) mergedNotes.push(n);
  }

  const nextShard: SurahProgressShard = {
    surah: surahNum,
    name: surahData.meta?.name || existing.name || `Sure ${surahNum}`,
    status: mergedSealed >= totalAyahs ? 'sealed' : mergedSealed > 0 ? 'in_progress' : 'pending',
    sealed_ayah: mergedSealed,
    total_ayahs: totalAyahs,
    next_packet: computeSurahNextPacket(surahNum, mergedSealed, totalAyahs, packetSize),
    updated_at: new Date().toISOString().slice(0, 10),
    proposed_root_locks: mergedProposed,
    notes: mergedNotes,
  };

  fs.writeFileSync(shardPath, JSON.stringify(nextShard, null, 2) + '\n', 'utf8');
  return nextShard;
}

function main() {
  const rootDir = process.cwd();
  const {
    updates,
    dryRun,
    skipTts,
    surahOnly,
    advanceCursor,
    advanceSurah,
    proposedRoots,
    notes,
  } = parseArgs(process.argv.slice(2));
  const refs = Object.keys(updates);

  if (surahOnly && advanceCursor) {
    console.error(
      'HATA: --surah-only paralel modunda ortak deep_read_state.json dosyasına yazan --advance-cursor kullanılamaz; bunun yerine --advance-surah <S>:<A> kullanın.'
    );
    process.exit(1);
  }

  // 1. Pre-validate all proposed texts before writing anything
  const preErrors: string[] = [];
  for (const [ref, newText] of Object.entries(updates)) {
    if (!/^\d+:\d+$/.test(ref)) {
      preErrors.push(`Geçersiz referans: ${ref}`);
      continue;
    }
    preErrors.push(...quickValidateText(ref, newText));
  }
  if (preErrors.length > 0) {
    console.error('ÖN DOĞRULAMA HATALARI — hiçbir dosya değiştirilmedi:');
    for (const e of preErrors) console.error('  -', e);
    process.exit(1);
  }

  const mealPath = path.join(rootDir, 'data', 'meal', 'quran_meal.json');
  const surahsDir = path.join(rootDir, 'data', 'meal', 'surahs');
  const mealData: QuranMealFile | null = surahOnly
    ? null
    : JSON.parse(fs.readFileSync(mealPath, 'utf8'));

  const touchedSurahs = new Set<number>();
  const surahCache = new Map<number, { filePath: string; data: SurahFile }>();
  const oldTexts: Array<{ ref: string; oldText: string; newText: string }> = [];

  function loadSurah(surahNum: number) {
    if (!surahCache.has(surahNum)) {
      const padded = String(surahNum).padStart(3, '0') + '_';
      const fileName = fs.readdirSync(surahsDir).find((f) => f.startsWith(padded));
      if (!fileName) throw new Error(`Sure dosyası bulunamadı: ${surahNum}`);
      const fp = path.join(surahsDir, fileName);
      surahCache.set(surahNum, { filePath: fp, data: JSON.parse(fs.readFileSync(fp, 'utf8')) });
    }
    return surahCache.get(surahNum)!;
  }

  for (const [ref, newText] of Object.entries(updates)) {
    const [sStr, aStr] = ref.split(':');
    const surahNum = Number(sStr);
    const ayahNum = Number(aStr);
    touchedSurahs.add(surahNum);

    const sEntry = loadSurah(surahNum);
    const sAyah = sEntry.data.ayahs.find((x) => x.ayah === ayahNum);
    if (!sAyah) throw new Error(`Ayet sure dosyasında bulunamadı: ${ref}`);

    oldTexts.push({ ref, oldText: sAyah.meal_turkish, newText });
    sAyah.meal_turkish = newText;

    if (mealData) {
      const qAyah = mealData.surahs[String(surahNum)]?.ayahs.find((x) => x.ayah === ayahNum);
      if (!qAyah) throw new Error(`Ayet quran_meal.json içinde bulunamadı: ${ref}`);
      qAyah.meal_turkish = newText;
      mealData.ayahs_flat[ref] = newText;
    }
  }

  if (dryRun) {
    console.log(
      `[DRY-RUN${surahOnly ? ' · PARALEL SURE MODU' : ''}] ${refs.length} ayet ön doğrulamadan geçti (hiçbir dosya yazılmadı):`
    );
    for (const item of oldTexts) {
      console.log(`  ${item.ref}:\n    ESKİ: ${item.oldText}\n    YENİ: ${item.newText}`);
    }
    if (advanceSurah) {
      console.log(`  [DRY-RUN] Yalnızca data/surah_progress/ güncellenecekti: ${advanceSurah}`);
    }
    return;
  }

  // 2. Atomic writes
  for (const [, { filePath: fp, data }] of surahCache) {
    fs.writeFileSync(fp, JSON.stringify(data, null, 2) + '\n', 'utf8');
  }

  if (surahOnly) {
    console.log(
      `[PARALEL SURE MODU] Yalnızca izole sure dosyası güncellendi (ortak dosyalara dokunulmadı): ${refs.join(', ') || '(yalnızca ilerleme)'}`
    );
  } else if (mealData && refs.length > 0) {
    fs.writeFileSync(mealPath, JSON.stringify(mealData, null, 2) + '\n', 'utf8');
    console.log(`3 yönlü kayıt tamamlandı: ${refs.join(', ')}`);
  }

  // 3. Re-export TTS scripts unless --surah-only or --skip-tts
  if (!surahOnly && !skipTts && refs.length > 0) {
    console.log('TTS çıktıları yeniden eşitleniyor...');
    execFileSync('npx', ['--yes', 'tsx', 'scripts/export_tts_scripts.ts'], { stdio: 'inherit' });
  }

  // 4. Audit every touched surah
  for (const surahNum of [...touchedSurahs].sort((a, b) => a - b)) {
    console.log(`Sure ${surahNum} mekanik denetimi çalışıyor${surahOnly ? ' (--surah-only)' : ''}...`);
    const auditArgs = ['--yes', 'tsx', 'scripts/audit_meal_section.ts', String(surahNum), '--no-words'];
    if (surahOnly) auditArgs.push('--surah-only');
    execFileSync('npx', auditArgs, { stdio: 'inherit' });
  }

  // 5A. Per-surah isolated progress shard update (--advance-surah <S>:<A>)
  const targetShardRef = advanceSurah || advanceCursor;
  if (targetShardRef) {
    const m = targetShardRef.match(/^(\d+):(\d+)$/);
    if (!m) throw new Error(`Geçersiz sure durağı biçimi: ${targetShardRef}`);
    const curSurah = Number(m[1]);
    const curAyah = Number(m[2]);
    const sEntry = loadSurah(curSurah);
    const shard = updateSurahProgressShard(
      rootDir,
      curSurah,
      curAyah,
      sEntry.data,
      5,
      proposedRoots,
      notes
    );
    console.log(
      `Sure ilerleme kaydı güncellendi (data/surah_progress/${formatSurahShardFilename(curSurah)}): ${shard.surah}:${shard.sealed_ayah}/${shard.total_ayahs} [${shard.status}] → Sıradaki: ${shard.next_packet}`
    );
  }

  // 5B. Optional global cursor advancement (sequential mode only)
  if (advanceCursor && mealData) {
    const m = advanceCursor.match(/^(\d+):(\d+)$/);
    if (!m) throw new Error(`Geçersiz --advance-cursor biçimi: ${advanceCursor}`);
    const curSurah = Number(m[1]);
    const curAyah = Number(m[2]);
    const statePath = path.join(rootDir, 'data', 'deep_read_state.json');
    const state: DeepReadState = JSON.parse(fs.readFileSync(statePath, 'utf8'));

    let totalSealed = 0;
    const completedSurahs: number[] = [];
    for (let s = 1; s < curSurah; s++) {
      totalSealed += mealData.surahs[String(s)]?.ayahs.length ?? 0;
      completedSurahs.push(s);
    }
    totalSealed += curAyah;
    if (curAyah === (mealData.surahs[String(curSurah)]?.ayahs.length ?? 0)) {
      completedSurahs.push(curSurah);
    }

    state.updated_at = new Date().toISOString().slice(0, 10);
    state.sealed_through = {
      surah: curSurah,
      ayah: curAyah,
      ref: `${curSurah}:${curAyah}`,
      total_sealed_ayahs: totalSealed,
      completed_surahs: completedSurahs,
    };
    state.next_packet = computeNextPacket(mealData, curSurah, curAyah, state.default_packet_size || 5);
    fs.writeFileSync(statePath, JSON.stringify(state, null, 2) + '\n', 'utf8');
    console.log(
      `Derin okuma genel durağı güncellendi: ${state.sealed_through.ref} (${totalSealed} ayet) → Sıradaki: ${state.next_packet}`
    );
  }
}

main();
