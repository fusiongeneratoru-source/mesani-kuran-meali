import fs from 'node:fs';
import path from 'node:path';
import { analyzeAyahPreflight, buildSurahPacketPlan } from '../src/lib/deepReadScanner';
import {
  formatSurahShardFilename,
  type SurahProgressShard,
} from '../src/lib/surahProgressHelpers';
import { loadSpecialNoteShards } from '../src/lib/loadSpecialNoteShards';
import { getSpecialAyahCommentary } from '../src/lib/tefsirSpecialNotes';

interface DeepReadState {
  default_packet_size?: number;
  next_packet: string;
  advisory_watch_words: string[];
}

interface SurahFile {
  meta?: { surah?: number; name?: string; ayah_count?: number };
  ayahs: Array<{ surah: number; ayah: number; meal_turkish: string }>;
}

function parseCliArgs(argv: string[]) {
  let surahNum = 0;
  let packetSize = 5;
  let onlyFlagged = false;

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--size' && argv[i + 1]) {
      packetSize = Number(argv[++i]);
    } else if (a.startsWith('--size=')) {
      packetSize = Number(a.split('=')[1]);
    } else if (a === '--only-flagged') {
      onlyFlagged = true;
    } else if (!a.startsWith('--') && !surahNum) {
      surahNum = Number(a);
    }
  }
  return { surahNum, packetSize, onlyFlagged };
}

function main() {
  const rootDir = process.cwd();
  loadSpecialNoteShards(rootDir);

  const state: DeepReadState = JSON.parse(
    fs.readFileSync(path.join(rootDir, 'data', 'deep_read_state.json'), 'utf8')
  );
  const parsed = parseCliArgs(process.argv.slice(2));
  const defaultSurah = Number((state.next_packet || '3:1').split(':')[0]) || 3;
  const surahNum = parsed.surahNum || defaultSurah;
  const packetSize = parsed.packetSize || state.default_packet_size || 5;

  const surahsDir = path.join(rootDir, 'data', 'meal', 'surahs');
  const padded = String(surahNum).padStart(3, '0') + '_';
  const fileName = fs.readdirSync(surahsDir).find((f) => f.startsWith(padded));
  if (!fileName) {
    console.error(`Sure dosyası bulunamadı: ${surahNum}`);
    process.exit(1);
  }

  const surahData: SurahFile = JSON.parse(
    fs.readFileSync(path.join(surahsDir, fileName), 'utf8')
  );
  const totalAyahs = surahData.ayahs.length;
  const surahName = surahData.meta?.name || `Sure ${surahNum}`;

  const shardPath = path.join(
    rootDir,
    'data',
    'surah_progress',
    formatSurahShardFilename(surahNum)
  );
  let sealedAyah = 0;
  if (fs.existsSync(shardPath)) {
    const shard = JSON.parse(fs.readFileSync(shardPath, 'utf8')) as SurahProgressShard;
    sealedAyah = shard.sealed_ayah ?? 0;
  }

  const packets = buildSurahPacketPlan(surahNum, sealedAyah, totalAyahs, packetSize);

  // Collect morphology segments for this surah in a single pass
  const morphLines = fs
    .readFileSync(path.join(rootDir, 'data', 'quranic-corpus-morphology-0.4.txt'), 'utf8')
    .split('\n');
  const segsByAyah = new Map<number, string[]>();
  const prefix = `(${surahNum}:`;
  for (const line of morphLines) {
    if (!line.startsWith(prefix)) continue;
    const tabParts = line.split('\t');
    if (tabParts.length < 4) continue;
    const locParts = tabParts[0].slice(1, -1).split(':');
    const ayah = Number(locParts[1]);
    const feat = tabParts[3]
      .replace(/STEM\|POS:/g, '')
      .replace(/\|ROOT:/g, '|R:');
    if (!segsByAyah.has(ayah)) segsByAyah.set(ayah, []);
    segsByAyah.get(ayah)!.push(`${tabParts[1]}[${tabParts[2]}:${feat}]`);
  }

  let flaggedAyahCount = 0;
  let existingNotesCount = 0;
  const flaggedLines: string[] = [];

  for (const rec of surahData.ayahs) {
    if (rec.ayah <= sealedAyah) continue;
    const ref = `${surahNum}:${rec.ayah}`;
    const flags = analyzeAyahPreflight({
      ref,
      meal: rec.meal_turkish,
      morphSegments: segsByAyah.get(rec.ayah) ?? [],
      watchWords: state.advisory_watch_words,
    });
    const hasNote = Boolean(getSpecialAyahCommentary(ref));
    if (hasNote) existingNotesCount += 1;
    if (flags.length > 0) {
      flaggedAyahCount += 1;
      flaggedLines.push(`  • ${ref}: ${flags.join(' | ')}`);
    }
  }

  const remaining = Math.max(0, totalAyahs - sealedAyah);
  console.log('====================================================================');
  console.log(`KESİNTİSİZ SURE HARİTASI | Sure ${surahNum} (${surahName})`);
  console.log(
    `Durum: ${sealedAyah}/${totalAyahs} mühürlü · Kalan: ${remaining} ayet · ${packets.length} adet ${packetSize}'li paket`
  );
  console.log(
    `Ön Tarama Özeti: ${flaggedAyahCount} ayette otomatik kontrol işareti · ${existingNotesCount} ayette mevcut Kur'an Açıklaması`
  );
  console.log('====================================================================');

  if (packets.length === 0) {
    console.log(`Sure ${surahNum} zaten %100 mühürlenmiş durumda.`);
    return;
  }

  console.log(`İlk Paket: ${packets[0]}  |  Son Paket: ${packets[packets.length - 1]}`);
  if (!parsed.onlyFlagged) {
    console.log(`Paket Sırası (${packets.length}): ${packets.join(', ')}`);
  }
  if (flaggedLines.length > 0) {
    console.log('\nOTOMATİK ÖN TARAMA İŞARETLERİ:');
    for (const line of flaggedLines) console.log(line);
  } else {
    console.log('\nOTOMATİK ÖN TARAMA İŞARETLERİ: Temiz (ek kök/bağlam okuması paket paket yapılacak).');
  }
}

main();
