import fs from 'node:fs';
import path from 'node:path';
import { getSpecialAyahCommentary } from '../src/lib/tefsirSpecialNotes';

interface DeepReadState {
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

interface QuranMealFile {
  surahs: Record<string, { name?: string; name_turkish?: string; ayahs: AyahRecord[] }>;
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

function compareRef(a: { surah: number; ayah: number }, b: { surah: number; ayah: number }): number {
  return a.surah !== b.surah ? a.surah - b.surah : a.ayah - b.ayah;
}

function main() {
  const rootDir = process.cwd();
  const state: DeepReadState = JSON.parse(
    fs.readFileSync(path.join(rootDir, 'data', 'deep_read_state.json'), 'utf8')
  );
  const spec = process.argv[2] || state.next_packet;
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

  // Second pass: find occurrences of packet roots in the SEALED pool (1:1 -> sealed_through)
  for (const line of morphLines) {
    if (!line.startsWith('(')) continue;
    const rootMatch = line.match(/ROOT:([^|\s]+)/);
    if (!rootMatch || !packetRootsBw.has(rootMatch[1])) continue;
    const locParts = line.slice(1, line.indexOf(')')).split(':');
    const s = Number(locParts[0]);
    const a = Number(locParts[1]);
    if (compareRef({ surah: s, ayah: a }, state.sealed_through) <= 0) {
      const ref = `${s}:${a}`;
      if (!sealedRootRefs.has(rootMatch[1])) sealedRootRefs.set(rootMatch[1], []);
      const list = sealedRootRefs.get(rootMatch[1])!;
      if (list[list.length - 1] !== ref) list.push(ref);
    }
  }

  console.log('====================================================================');
  console.log(`DERİN OKUMA HAZIRLIK DOSYASI | Paket: ${spec}`);
  console.log(
    `Mühürlü Havuz: 1:1 → ${state.sealed_through.ref} (${state.sealed_through.total_sealed_ayahs} ayet) | Sıradaki: ${state.next_packet}`
  );
  console.log('====================================================================');

  for (const { surah, ayah } of targets) {
    const ref = `${surah}:${ayah}`;
    const surahObj = mealData.surahs[String(surah)];
    const rec = surahObj?.ayahs.find((x) => x.ayah === ayah);
    if (!rec) {
      console.log(`\n[HATA] ${ref} bulunamadı.`);
      continue;
    }

    const ar = rec.arabic_uthmani || rec.arabic || '';
    const meal = rec.meal_turkish;
    const wordMap = morphByRef.get(ref) || new Map<number, string[]>();
    const flags: string[] = [];

    // Automatic pre-flight checks
    const hasQwl = [...wordMap.values()].some((segs) =>
      segs.some((s) => s.includes('|R:qwl') && (s.includes('[V:') || s.includes('IMPV')))
    );
    if (hasQwl && !meal.includes('"')) {
      flags.push('KONUŞMA TIRNAĞI KONTROLÜ: ق-و-ل fiili var ama çift tırnak (") yok');
    }
    const hasKull = [...wordMap.values()].some((segs) =>
      segs.some((s) => s.includes('|R:kll') || s.includes('|R:jmE') || s.includes('|R:kff'))
    );
    if (!hasKull && /(?<![\p{L}])(bütün|tüm)(?![\p{L}])/iu.test(meal)) {
      flags.push('EK SÖZCÜK KONTROLÜ: Arapçada كُلّ/جَمِيع/كَافَّة yokken "bütün/tüm" geçiyor');
    }
    for (const w of state.advisory_watch_words) {
      const re = new RegExp(`(?<![\\p{L}])${w}(?![\\p{L}])`, 'iu');
      if (re.test(meal)) {
        flags.push(`UYARI SÖZCÜĞÜ (Arı Türkçe / Dolgu): "${w}"`);
      }
    }
    if (/[()]/.test(meal)) flags.push('YASAK: Parantez bulundu!');
    if (/[—–]/.test(meal)) flags.push('YASAK: Uzun çizgi (—/–) bulundu!');
    const specialNote = getSpecialAyahCommentary(ref);

    console.log(`\n=== ${ref} (${surahObj?.name_turkish || surahObj?.name || `Sure ${surah}`}) ===`);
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

  console.log('\n====================================================================');
  console.log('PAKETTEKİ KÖKLER — KİLİTLİ SÖZLÜK & MÜHÜRLÜ HAVUZ (1:1 → ' + state.sealed_through.ref + ')');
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
      `  [MÜHÜRLÜ HAVUZ] : ${sealedRefs.length} geçiş${sampleRefs ? ` (son örnekler: ${sampleRefs})` : ' (1:1-' + state.sealed_through.ref + ' içinde ilk kez)'}`
    );
  }
}

main();
