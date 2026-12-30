import fs from 'node:fs';
import path from 'node:path';
import { getSpecialAyahCommentary } from '../src/lib/tefsirSpecialNotes';
import { loadSpecialNoteShards } from '../src/lib/loadSpecialNoteShards';
import {
  analyzeAyahPreflight,
  computeContextWindow,
  findMatchingMesaniBlocks,
  type RawMesaniBlock,
} from '../src/lib/deepReadScanner';
import {
  computeSurahNextPacket,
  formatSurahShardFilename,
  isRefInSealedProgress,
  type SurahProgressShard,
} from '../src/lib/surahProgressHelpers';

interface DeepReadState {
  default_packet_size?: number;
  sealed_through: { surah: number; ayah: number; ref: string; total_sealed_ayahs: number };
  next_packet: string;
  sealed_root_locks: Record<string, string>;
  advisory_watch_words: string[];
}

interface AyahRecord {
  surah: number;
  ayah: number;
  ref?: string;
  arabic_uthmani?: string;
  arabic?: string;
  meal_turkish: string;
}

interface SurahFile {
  meta?: { surah?: number; name?: string; name_turkish?: string; ayah_count?: number };
  mesani_blocks?: RawMesaniBlock[];
  ayahs: AyahRecord[];
}

interface QuranMealFile {
  surahs: Record<string, { meta?: { name?: string }; name?: string; name_turkish?: string; ayahs: AyahRecord[] }>;
  ayahs_flat: Record<string, string>;
}

interface LockedRootsCompact {
  locked_roots: Record<string, { latin?: string; core?: string; physical?: string }>;
}

// QAC Buckwalter root letters -> Arabic root (X-Y-Z)
const BW_TO_AR: Record<string, string> = {
  "'": 'ء',
  '>': 'أ',
  '<': 'إ',
  '&': 'ؤ',
  '}': 'ئ',
  A: 'أ',
  b: 'ب',
  t: 'ت',
  v: 'ث',
  j: 'ج',
  H: 'ح',
  x: 'خ',
  d: 'د',
  '*': 'ذ',
  r: 'ر',
  z: 'ز',
  s: 'س',
  $: 'ش',
  S: 'ص',
  D: 'ض',
  T: 'ط',
  Z: 'ظ',
  E: 'ع',
  g: 'غ',
  f: 'ف',
  q: 'ق',
  k: 'ك',
  l: 'ل',
  m: 'م',
  n: 'ن',
  h: 'ه',
  w: 'و',
  y: 'ي',
  Y: 'ي',
};

function bwRootToArabic(bwRoot: string): string {
  return [...bwRoot].map((ch) => BW_TO_AR[ch] ?? ch).join('-');
}

function parseRefsSpec(spec: string): Array<{ surah: number; ayah: number }> {
  const result: Array<{ surah: number; ayah: number }> = [];
  for (const part of spec.split(',').map((s) => s.trim()).filter(Boolean)) {
    const rangeMatch = part.match(/^(\d+):(\d+)-(\d+)$/);
    if (rangeMatch) {
      const surah = Number(rangeMatch[1]);
      const start = Number(rangeMatch[2]);
      const end = Number(rangeMatch[3]);
      for (let a = start; a <= end; a++) result.push({ surah, ayah: a });
      continue;
    }
    const singleMatch = part.match(/^(\d+):(\d+)$/);
    if (singleMatch) {
      result.push({ surah: Number(singleMatch[1]), ayah: Number(singleMatch[2]) });
      continue;
    }
    throw new Error(`Geçersiz ayet aralığı biçimi: "${part}". Örnek: 3:1-5 veya 3:1,3:4`);
  }
  return result;
}

function loadAllProgressShards(rootDir: string): Map<number, SurahProgressShard> {
  const map = new Map<number, SurahProgressShard>();
  const dir = path.join(rootDir, 'data', 'surah_progress');
  if (!fs.existsSync(dir)) return map;
  for (const f of fs.readdirSync(dir).filter((x) => /^\d{3}\.json$/.test(x))) {
    try {
      const parsed = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) as SurahProgressShard;
      if (typeof parsed.surah === 'number') {
        map.set(parsed.surah, parsed);
      }
    } catch {
      // Skip malformed shard
    }
  }
  return map;
}

function loadFreshSurahFile(rootDir: string, surahNum: number): SurahFile | null {
  const surahsDir = path.join(rootDir, 'data', 'meal', 'surahs');
  const padded = String(surahNum).padStart(3, '0') + '_';
  const fileName = fs.readdirSync(surahsDir).find((f) => f.startsWith(padded));
  if (!fileName) return null;
  return JSON.parse(fs.readFileSync(path.join(surahsDir, fileName), 'utf8')) as SurahFile;
}

function parseCliArgs(argv: string[]) {
  let surahFlag: number | null = null;
  let packetSizeFlag: number | null = null;
  let contextRadius = 2;
  let positionalSpec = '';

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--surah' && argv[i + 1]) {
      surahFlag = Number(argv[++i]);
    } else if (arg.startsWith('--surah=')) {
      surahFlag = Number(arg.split('=')[1]);
    } else if (arg === '--size' && argv[i + 1]) {
      packetSizeFlag = Number(argv[++i]);
    } else if (arg.startsWith('--size=')) {
      packetSizeFlag = Number(arg.split('=')[1]);
    } else if (arg === '--context' && argv[i + 1]) {
      contextRadius = Number(argv[++i]);
    } else if (arg.startsWith('--context=')) {
      contextRadius = Number(arg.split('=')[1]);
    } else if (!arg.startsWith('--') && !positionalSpec) {
      positionalSpec = arg;
    }
  }
  return { surahFlag, packetSizeFlag, contextRadius, positionalSpec };
}

function main() {
  const rootDir = process.cwd();
  loadSpecialNoteShards(rootDir);

  const state: DeepReadState = JSON.parse(
    fs.readFileSync(path.join(rootDir, 'data', 'deep_read_state.json'), 'utf8')
  );
  const progressShards = loadAllProgressShards(rootDir);
  const { surahFlag, packetSizeFlag, contextRadius, positionalSpec } = parseCliArgs(
    process.argv.slice(2)
  );
  const packetSize = packetSizeFlag || state.default_packet_size || 5;

  let spec = positionalSpec;
  if (!spec && surahFlag) {
    const shard = progressShards.get(surahFlag);
    const freshSurah = loadFreshSurahFile(rootDir, surahFlag);
    const totalAyahs = freshSurah?.ayahs.length ?? shard?.total_ayahs ?? 1;
    const sealedAyah = shard?.sealed_ayah ?? 0;
    const computed = computeSurahNextPacket(surahFlag, sealedAyah, totalAyahs, packetSize);
    if (computed === 'TAMAMLANDI') {
      console.log(`Sure ${surahFlag} zaten tamamen mühürlenmiş (${totalAyahs}/${totalAyahs}).`);
      return;
    }
    spec = computed;
  }
  if (!spec) {
    spec = state.next_packet;
  }

  const targets = parseRefsSpec(spec);
  const mealData: QuranMealFile = JSON.parse(
    fs.readFileSync(path.join(rootDir, 'data', 'meal', 'quran_meal.json'), 'utf8')
  );
  const lockedRoots: LockedRootsCompact = JSON.parse(
    fs.readFileSync(path.join(rootDir, 'data', 'locked_roots_compact.json'), 'utf8')
  );
  const morphLines = fs
    .readFileSync(path.join(rootDir, 'data', 'quranic-corpus-morphology-0.4.txt'), 'utf8')
    .split('\n');

  // Always read target surahs fresh from data/meal/surahs/<NNN>_*.json so parallel --surah-only edits show up immediately
  const freshSurahCache = new Map<number, SurahFile>();
  for (const t of targets) {
    if (!freshSurahCache.has(t.surah)) {
      const fresh = loadFreshSurahFile(rootDir, t.surah);
      if (fresh) freshSurahCache.set(t.surah, fresh);
    }
  }

  const targetRefSet = new Set(targets.map((t) => `${t.surah}:${t.ayah}`));
  const morphByRef = new Map<string, Map<number, string[]>>();
  const packetRootsBw = new Set<string>();
  const sealedRootRefs = new Map<string, string[]>();

  // First pass: collect target morphology and roots
  for (const line of morphLines) {
    if (!line.startsWith('(')) continue;
    const tabParts = line.split('\t');
    if (tabParts.length < 4) continue;
    const locParts = tabParts[0].slice(1, -1).split(':');
    const surah = Number(locParts[0]);
    const ayah = Number(locParts[1]);
    const wordIdx = Number(locParts[2]);
    const ref = `${surah}:${ayah}`;

    if (targetRefSet.has(ref)) {
      if (!morphByRef.has(ref)) morphByRef.set(ref, new Map());
      const wordMap = morphByRef.get(ref)!;
      if (!wordMap.has(wordIdx)) wordMap.set(wordIdx, []);
      const feat = tabParts[3];
      const rootMatch = feat.match(/ROOT:([^|]+)/);
      if (rootMatch) packetRootsBw.add(rootMatch[1]);
      const compactFeat = feat
        .replace(/STEM\|POS:/g, '')
        .replace(/PREFIX\|/g, 'PRE:')
        .replace(/SUFFIX\|/g, 'SUF:')
        .replace(/\|LEM:/g, '|L:')
        .replace(/\|ROOT:/g, '|R:');
      wordMap.get(wordIdx)!.push(`${tabParts[1]}[${tabParts[2]}:${compactFeat}]`);
    }
  }

  // Second pass: find occurrences of packet roots across ALL sealed ayahs (shards + baseline frontier)
  for (const line of morphLines) {
    if (!line.startsWith('(')) continue;
    const rootMatch = line.match(/ROOT:([^|\s]+)/);
    if (!rootMatch || !packetRootsBw.has(rootMatch[1])) continue;
    const locParts = line.slice(1, line.indexOf(')')).split(':');
    const s = Number(locParts[0]);
    const a = Number(locParts[1]);
    if (isRefInSealedProgress(s, a, progressShards, state.sealed_through)) {
      const ref = `${s}:${a}`;
      if (!sealedRootRefs.has(rootMatch[1])) sealedRootRefs.set(rootMatch[1], []);
      const list = sealedRootRefs.get(rootMatch[1])!;
      if (list[list.length - 1] !== ref) list.push(ref);
    }
  }

  const sealedSurahSummary = [...progressShards.values()]
    .filter((s) => s.sealed_ayah > 0)
    .sort((a, b) => a.surah - b.surah)
    .map((s) => (s.status === 'sealed' ? `Sure ${s.surah} (tam)` : `Sure ${s.surah} (1-${s.sealed_ayah})`))
    .join(', ');

  console.log('====================================================================');
  console.log(`DERİN OKUMA HAZIRLIK DOSYASI | Paket: ${spec}`);
  console.log(
    `Mühürlü Havuz: ${sealedSurahSummary || `1:1 → ${state.sealed_through.ref}`}`
  );
  if (surahFlag) {
    const shardPath = `data/surah_progress/${formatSurahShardFilename(surahFlag)}`;
    console.log(`Paralel Sure Modu: Sure ${surahFlag} (İzole ilerleme dosyası: ${shardPath})`);
  }
  console.log('====================================================================');

  // Sliding context window (Siyâk-Sibâk) & active Mesânî thematic block when targets belong to one surah
  const distinctSurahs = [...new Set(targets.map((t) => t.surah))];
  let afterContextSurah: SurahFile | null = null;
  let afterContextAyahs: number[] = [];

  if (distinctSurahs.length === 1 && targets.length > 0 && contextRadius > 0) {
    const sNum = distinctSurahs[0];
    const sFile = freshSurahCache.get(sNum) ?? null;
    if (sFile) {
      const ayahNums = targets.map((t) => t.ayah);
      const minAyah = Math.min(...ayahNums);
      const maxAyah = Math.max(...ayahNums);
      const blocks = findMatchingMesaniBlocks(sFile.mesani_blocks, minAyah, maxAyah);
      if (blocks.length > 0) {
        console.log('\n[AKTİF SURE BAĞLAMI · MESÂNÎ BLOĞU]');
        for (const b of blocks) {
          console.log(
            `  • ${b.range}${b.title ? ` — ${b.title}` : ''}${b.summary ? `: ${b.summary}` : ''}`
          );
        }
      }

      const ctxWin = computeContextWindow(minAyah, maxAyah, sFile.ayahs.length, contextRadius);
      if (ctxWin.before.length > 0) {
        console.log(`\n[ÖNCEKİ BAĞLAM · Siyâk (${sNum}:${ctxWin.before[0]}–${ctxWin.before[ctxWin.before.length - 1]})]`);
        for (const a of ctxWin.before) {
          const rec = sFile.ayahs.find((x) => x.ayah === a);
          if (!rec) continue;
          console.log(`  ${sNum}:${a} AR  : ${rec.arabic_uthmani || rec.arabic || ''}`);
          console.log(`  ${sNum}:${a} MEAL: ${rec.meal_turkish}`);
        }
      }

      afterContextSurah = sFile;
      afterContextAyahs = ctxWin.after;
    }
  }

  for (const { surah, ayah } of targets) {
    const ref = `${surah}:${ayah}`;
    const freshSurah = freshSurahCache.get(surah);
    const surahObj = mealData.surahs[String(surah)];
    const rec =
      freshSurah?.ayahs.find((x) => x.ayah === ayah) ??
      surahObj?.ayahs.find((x) => x.ayah === ayah);
    if (!rec) {
      console.log(`\n[HATA] ${ref} bulunamadı.`);
      continue;
    }

    const surahTitle =
      freshSurah?.meta?.name ||
      surahObj?.meta?.name ||
      surahObj?.name_turkish ||
      surahObj?.name ||
      `Sure ${surah}`;
    const ar = rec.arabic_uthmani || rec.arabic || '';
    const meal = rec.meal_turkish;
    const wordMap = morphByRef.get(ref) || new Map<number, string[]>();
    const allSegs = [...wordMap.values()].flat();
    const flags = analyzeAyahPreflight({
      ref,
      meal,
      morphSegments: allSegs,
      watchWords: state.advisory_watch_words,
    });
    const specialNote = getSpecialAyahCommentary(ref);

    console.log(`\n=== ${ref} (${surahTitle}) ===`);
    console.log(`AR  : ${ar}`);
    console.log(`MEAL: ${meal}`);
    console.log(
      `ÖZEL AÇIKLAMA: ${specialNote ? `VAR -> "${specialNote.title}"` : 'Yok'}`
    );
    if (flags.length > 0) {
      console.log(`ÖN DENETİM İŞARETLERİ:\n  - ${flags.join('\n  - ')}`);
    } else {
      console.log('ÖN DENETİM İŞARETLERİ: Temiz (mekanik uyarı yok)');
    }
    console.log('MORFOLOJİ:');
    for (const [idx, segs] of [...wordMap.entries()].sort((a, b) => a[0] - b[0])) {
      console.log(`  ${ref}:${idx}  ${segs.join(' + ')}`);
    }
  }

  if (afterContextSurah && afterContextAyahs.length > 0) {
    const sNum = distinctSurahs[0];
    console.log(
      `\n[SONRAKİ BAĞLAM · Sibâk (${sNum}:${afterContextAyahs[0]}–${afterContextAyahs[afterContextAyahs.length - 1]}) — Yalnızca Arapça cümle/zamir devam akışı içindir; okunmamış Türkçe taslak bağlayıcı değildir]`
    );
    for (const a of afterContextAyahs) {
      const rec = afterContextSurah.ayahs.find((x) => x.ayah === a);
      if (!rec) continue;
      console.log(`  ${sNum}:${a} AR    : ${rec.arabic_uthmani || rec.arabic || ''}`);
      console.log(`  ${sNum}:${a} TASLAK: ${rec.meal_turkish}`);
    }
  }

  console.log('\n====================================================================');
  console.log('PAKETTEKİ KÖKLER — KİLİTLİ SÖZLÜK & MÜHÜRLÜ HAVUZ');
  console.log('====================================================================');

  for (const bwRoot of [...packetRootsBw].sort()) {
    const arRoot = bwRootToArabic(bwRoot);
    const dictEntry = lockedRoots.locked_roots[arRoot];
    const sealedLock = state.sealed_root_locks[arRoot];
    const sealedRefs = sealedRootRefs.get(bwRoot) || [];
    const sampleRefs = sealedRefs.slice(-4).join(', ');
    console.log(`\n• ${arRoot} (BW:${bwRoot})`);
    if (sealedLock) console.log(`  [MÜHÜRLÜ KİLİT] : ${sealedLock}`);
    if (dictEntry?.core) {
      console.log(`  [KÖK ÇEKİRDEĞİ] : ${dictEntry.core}`);
    }
    console.log(
      `  [MÜHÜRLÜ HAVUZ] : ${sealedRefs.length} geçiş${sampleRefs ? ` (son örnekler: ${sampleRefs})` : ' (mühürlü havuzda ilk kez)'}`
    );
  }
}

main();
