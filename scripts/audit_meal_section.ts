import fs from 'node:fs';
import path from 'node:path';

interface AyahRecord {
  surah: number;
  ayah: number;
  ref?: string;
  arabic_uthmani: string;
  meal_turkish: string;
}

interface SurahFile {
  ayahs: AyahRecord[];
}

interface QuranMealFile {
  surahs: Record<string, { ayahs: AyahRecord[] }>;
  ayahs_flat: Record<string, string>;
}

const FORBIDDEN_WORD_PATTERNS: string[] = [
  'iye\\p{L}*',
  'iyelik\\p{L}*',
  'sanki',
  'hiç',
  'hiçbir\\p{L}*',
  'hayırlı\\p{L}*',
  'hayır',
  'affet\\p{L}*',
  'hoşgörü\\p{L}*',
  'hoşnut\\p{L}*',
  'arzu\\p{L}*',
  'hak\\p{L}*',
  'miras\\p{L}*',
  'akraba\\p{L}*',
  'vebal\\p{L}*',
  'mali',
  'maddi',
  'zihin\\p{L}*',
  'zihn\\p{L}*',
  'akıl\\p{L}*',
  'aklı\\p{L}*',
  'telaş\\p{L}*',
  'hazır\\p{L}*',
  'endişe\\p{L}*',
  'isabet\\p{L}*',
  'ziyan\\p{L}*',
  'ömür\\p{L}*',
  'ömr\\p{L}*',
  'mahremiyet\\p{L}*',
  'himaye\\p{L}*',
  'nikah\\p{L}*',
  'razı',
  'iffet\\p{L}*',
  'fark\\p{L}*',
  'aleyh\\p{L}*',
  'hâl',
  'hal\\p{L}*',
  'hurafe\\p{L}*',
  'nokta\\p{L}*',
  'layık\\p{L}*',
  'zengin\\p{L}*',
  'levha\\p{L}*',
  'faiz\\p{L}*',
  'bereket\\p{L}*',
  'zayıf\\p{L}*',
  'rüzgar\\p{L}*',
  'rüzgâr\\p{L}*',
  'kasırga\\p{L}*',
  'karar\\p{L}*',
  'vahiy\\p{L}*',
  'vahy\\p{L}*',
  'vakit\\p{L}*',
  'vakt\\p{L}*',
  'zaman\\p{L}*',
  'derece\\p{L}*',
  'sefer\\p{L}*',
  'şiddet\\p{L}*',
  'burç',
  'burc\\p{L}*',
  'kule\\p{L}*',
  'kale\\p{L}*',
  'musallat',
  'elbet\\p{L}*',
  'hain\\p{L}*',
  'silah\\p{L}*',
  'eşya\\p{L}*',
  'keşke',
  'düşman\\p{L}*',
  'muhtaç\\p{L}*',
  'dost\\p{L}*',
  'alay\\p{L}*',
  'aynı\\p{L}*',
  'vazgeç\\p{L}*',
  'fidye\\p{L}*',
  'rehin\\p{L}*',
  'hatır\\p{L}*',
  'huzur\\p{L}*',
  'takdir\\p{L}*',
  'nüfuz\\p{L}*',
  'reddet\\p{L}*',
  'ders\\p{L}*',
  'bazı\\p{L}*',
  'kadar',
  'felaket\\p{L}*',
  'siyasal\\p{L}*',
  'usul\\p{L}*',
  'fal',
  'leş\\p{L}*',
  'nişan\\p{L}*',
  'aciz\\p{L}*',
  'şart\\p{L}*',
  'kumar\\p{L}*',
  'kasıt\\p{L}*',
  'kast\\p{L}*',
  'mızrak\\p{L}*',
  'telkin\\p{L}*',
  'ibaret',
  'madem',
  'tehdit\\p{L}*',
  'henüz',
  'herkes\\p{L}*',
  'grup\\p{L}*',
  'asa',
  'asası\\p{L}*',
  'çarmıh\\p{L}*',
  'istisnasız',
  'haşere\\p{L}*',
  'hor',
  'kamp\\p{L}*',
  'çardak\\p{L}*',
  'iddia\\p{L}*',
  'rahim\\p{L}*',
  'acele\\p{L}*',
  'pişman\\p{L}*',
  'metin\\p{L}*',
  'dikkat\\p{L}*',
  'ton\\p{L}*',
  'sabah\\p{L}*',
  'zarar\\p{L}*',
  'peşin\\p{L}*',
  'masal\\p{L}*',
  'örtbas\\p{L}*',
  'ibret\\p{L}*',
  'temiz\\p{L}*',
  'manevi\\p{L}*',
  'sekte\\p{L}*',
  'manastır\\p{L}*',
  'keşiş\\p{L}*',
  'sırdaş\\p{L}*',
  'meşakkat\\p{L}*',
  'hareket\\p{L}*',
  'laf\\p{L}*',
  'özür\\p{L}*',
  'özr\\p{L}*',
  'vicdan\\p{L}*',
  'bahane\\p{L}*',
  'bedevi\\p{L}*',
  'mezar\\p{L}*',
  'vesile\\p{L}*',
  'topyekûn',
  'topyekün',
  'hayvan\\p{L}*',
  'destek\\p{L}*',
  'tastamam',
  'sapkın\\p{L}*',
  'peş\\p{L}*',
  'tahmin\\p{L}*',
  'dert\\p{L}*',
  'derd\\p{L}*',
  'ihtiyar\\p{L}*',
  'depo\\p{L}*',
  'köşe\\p{L}*',
  'ille',
  'tam',
  'ambar\\p{L}*',
  'aile\\p{L}*',
  'müjde\\p{L}*',
  'güzergah\\p{L}*',
  'güzergâh\\p{L}*',
  'haber\\p{L}*',
  'belki',
  'rab',
  'rabbi\\p{L}*',
  'rabler\\p{L}*',
  'taze\\p{L}*',
  'renk\\p{L}*',
  'reng\\p{L}*',
  'şefkat\\p{L}*',
  'teslim\\p{L}*',
  'durumdayken',
  'falanca',
  'bekar\\p{L}*',
  'emriniz',
  'hayıflan\\p{L}*',
  'meclis\\p{L}*',
  'terazi\\p{L}*',
  'vadi\\p{L}*',
  'sahne\\p{L}*',
  'merhamet\\p{L}*',
  'hoşlu\\p{L}*',
  'pak',
  'sahte',
  'fazla\\p{L}*',
  'serbest\\p{L}*',
  'çerçeve\\p{L}*',
  'hemen',
  'hem',
  'eyvah',
  'vah',
  'kağıt\\p{L}*',
  'akşamüstleri\\p{L}*',
  'alçakgönüllü\\p{L}*',
  'çerçöp',
  'tersyüz',
  'altsoy\\p{L}*',
  'üstsoy\\p{L}*',
  'dölyata\\p{L}*',
  'eşdeğer\\p{L}*',
  'özdenetim\\p{L}*',
  'cumartesi\\p{L}*',
  '(?:büyük|alçaltıcı|çetin|ağır) bir acı',
];

const FORBIDDEN_PHRASES: string[] = [
  'yetiştirip büyüten',
  'koruyup büyüten',
  'örtüp silen',
  'çokça örten',
  'bolca örten koruyucu',
  'koruyucu esirgeme',
  'gönülden sunu',
  'artıran bolluk',
  'beğeni',
  'beğenip onaylamak',
  'hızla ve gizlice',
  'gizli bildirim',
  'örtüp gizleyenler',
  'gerçeğin üstünü örten',
  'yüce bildiri taşıyıcı',
  'görevli güçler',
  'görevli elçi güçler',
  'tüm öz benlik',
  'bütün benlikler',
  'sarsılmaz güçlü',
  'sarsılmaz üstün',
  'vahiyle kurulan',
  'dayanışma bağı',
  'yön yitimi',
  'saptır',
  'odaktan uzak saptırıcı',
  'verimli yurt',
  'esenlikli yerleşim koruları',
  'o kavurucu çukur',
  'derin yıkım çukuru',
  'derin ateş çukur',
  'derin çukur ateş',
  'derin esirgeyici',
  'acı karşılık',
  'ağır sıkıntı',
  'acı verici sıkıntı',
  'sevinçli bildiri',
  'belirlenmiş son çağ',
  'otlak sürüleri',
  'bağ kurup kavra',
  'akıl yürüt',
  'cam fanus',
  'gizli sırrı',
  'bir kerede',
  'varlık alanları',
];

const HURUF_MUKATTAA_RE =
  /^(Elif|Lâm|Mîm|Sâd|Râ|Kâf|Hâ|Yâ|Ayn|Tâ|Sîn|Hâ|Nûn)(,\s*(Elif|Lâm|Mîm|Sâd|Râ|Kâf|Hâ|Yâ|Ayn|Tâ|Sîn|Hâ|Nûn))*\.$/;

function main() {
  const args = process.argv.slice(2);
  const positional = args.filter((a) => !a.startsWith('--'));
  const showWords = !args.includes('--no-words');
  const surahOnly = args.includes('--surah-only');
  const wordsPartArg = args.find((a) => a.startsWith('--words-part='));
  const wordsPart = wordsPartArg ? Number(wordsPartArg.split('=')[1]) : 0;

  if (positional.length < 1) {
    console.error(
      'Usage: npx --yes tsx scripts/audit_meal_section.ts <surahNum> [startAyah] [endAyah] [--no-words] [--surah-only] [--words-part=1|2]'
    );
    process.exit(1);
  }

  const surahNum = Number(positional[0]);
  const padded = String(surahNum).padStart(3, '0') + '_';
  const surahsDir = path.join(process.cwd(), 'data', 'meal', 'surahs');
  const surahFileName = fs.readdirSync(surahsDir).find((f) => f.startsWith(padded));
  if (!surahFileName) {
    console.error(`Surah file not found for surah ${surahNum}`);
    process.exit(1);
  }

  const surahData: SurahFile = JSON.parse(
    fs.readFileSync(path.join(surahsDir, surahFileName), 'utf8')
  );
  const quranData: QuranMealFile | null = surahOnly
    ? null
    : JSON.parse(
        fs.readFileSync(path.join(process.cwd(), 'data', 'meal', 'quran_meal.json'), 'utf8')
      );

  const startAyah = positional[1] ? Number(positional[1]) : 1;
  const endAyah = positional[2] ? Number(positional[2]) : surahData.ayahs.length;

  const forbiddenRegexes = FORBIDDEN_WORD_PATTERNS.map((pattern) => ({
    pattern,
    re: new RegExp(`(?<![\\p{L}])${pattern}(?![\\p{L}])`, 'iu'),
  }));

  let syncErrors = 0;
  const issues: string[] = [];
  const wordSet = new Set<string>();

  for (let ayah = startAyah; ayah <= endAyah; ayah++) {
    const sA = surahData.ayahs.find((a) => a.ayah === ayah);
    if (!sA) {
      syncErrors++;
      issues.push(`${surahNum}:${ayah} MISSING IN SURAH FILE`);
      continue;
    }

    const t = sA.meal_turkish;
    if (quranData) {
      const qA = quranData.surahs[String(surahNum)]?.ayahs.find((a) => a.ayah === ayah);
      const fA = quranData.ayahs_flat[`${surahNum}:${ayah}`];
      if (!qA || typeof fA !== 'string') {
        syncErrors++;
        issues.push(`${surahNum}:${ayah} MISSING IN ONE OR MORE SOURCES`);
        continue;
      }
      if (t !== qA.meal_turkish || t !== fA) {
        syncErrors++;
        issues.push(`${surahNum}:${ayah} 3-WAY SYNC MISMATCH`);
      }
    }

    const qCount = (t.match(/"/g) || []).length;
    if (qCount % 2 !== 0) {
      issues.push(`${surahNum}:${ayah} UNBALANCED DOUBLE QUOTES (${qCount})`);
    }

    if (/[()]/.test(t)) {
      issues.push(`${surahNum}:${ayah} PARENTHESES FOUND`);
    }

    if (/[—–]/.test(t)) {
      issues.push(`${surahNum}:${ayah} DASH FOUND`);
    }

    const textForCircumflexCheck =
      ayah === 1 || (surahNum === 42 && ayah === 2)
        ? t.trim().replace(
            /^(Elif|Lâm|Mîm|Sâd|Râ|Kâf|Hâ|Yâ|Ayn|Tâ|Sîn|Nûn)(,\s*(Elif|Lâm|Mîm|Sâd|Râ|Kâf|Hâ|Yâ|Ayn|Tâ|Sîn|Nûn))*\./,
            ''
          )
        : t;
    if (/[âîûÂÎÛ]/.test(textForCircumflexCheck)) {
      issues.push(`${surahNum}:${ayah} CIRCUMFLEX FOUND`);
    }

    if (/[!?]"[\p{L}]/u.test(t)) {
      issues.push(`${surahNum}:${ayah} SUFFIX AFTER !/? QUOTE`);
    }

    if (/Bütün Varlığı/.test(t) || /yaşatan'/.test(t)) {
      issues.push(`${surahNum}:${ayah} RAHMAN CAPITALIZATION/APOSTROPHE VIOLATION`);
    }

    // Single quotes / apostrophe check: allow only Turkish proper-noun apostrophes (CapitalizedWord'suffix)
    for (const m of t.matchAll(/[\p{L}']*['][\p{L}']*/gu)) {
      const token = m[0];
      if (!/^[\p{Lu}][\p{Ll}]+['][\p{Ll}]+$/u.test(token)) {
        issues.push(`${surahNum}:${ayah} SUSPECT APOSTROPHE/SINGLE QUOTE: ${token}`);
      }
    }

    // Pronoun O rules
    if (/(?<![\p{L}])O'[\p{L}]+/u.test(t)) {
      issues.push(`${surahNum}:${ayah} O WITH APOSTROPHE`);
    }
    for (const m of t.matchAll(/(?<![\p{L}])O(?![\p{L}])/gu)) {
      const idx = m.index ?? 0;
      const before = t.slice(0, idx).trimEnd();
      if (before.length > 0 && !/[.!?:"']$/.test(before)) {
        issues.push(`${surahNum}:${ayah} MID-SENTENCE CAPITAL O`);
      }
    }

    // Farsça ki check (excluding "De ki:" / "de ki:")
    const withoutDeKi = t.replace(/De ki:/gi, '');
    if (/(?<![\p{L}])ki(?![\p{L}])/iu.test(withoutDeKi)) {
      issues.push(`${surahNum}:${ayah} PERSIAN KI FOUND`);
    }

    // Forbidden words (Unicode letter boundaries)
    for (const { pattern, re } of forbiddenRegexes) {
      const m = t.match(re);
      if (m) {
        issues.push(`${surahNum}:${ayah} FORBIDDEN WORD (${pattern}): ${m[0]}`);
      }
    }

    // Forbidden phrases
    const lowerTr = t.toLocaleLowerCase('tr');
    for (const phrase of FORBIDDEN_PHRASES) {
      if (lowerTr.includes(phrase.toLocaleLowerCase('tr'))) {
        issues.push(`${surahNum}:${ayah} FORBIDDEN PHRASE: ${phrase}`);
      }
    }

    for (const m of t.matchAll(/[\p{L}']+/gu)) {
      wordSet.add(m[0].toLocaleLowerCase('tr'));
    }
  }

  const totalChecked = endAyah - startAyah + 1;
  console.log(`AUDIT ${surahNum}:${startAyah}-${endAyah} (${totalChecked} ayahs)`);
  console.log(`SYNC_ERRORS: ${syncErrors}`);
  console.log(`ISSUES_COUNT: ${issues.length}`);
  for (const iss of issues) {
    console.log(`ISSUE: ${iss}`);
  }

  const words = [...wordSet].sort((a, b) => a.localeCompare(b, 'tr'));
  const half = Math.ceil(words.length / 2);
  console.log(`UNIQUE_WORDS: ${words.length}`);
  if (showWords) {
    if (wordsPart === 0 || wordsPart === 1) {
      console.log(`WORDS_PART_1 (${half}): ${words.slice(0, half).join(', ')}`);
    }
    if (wordsPart === 0 || wordsPart === 2) {
      console.log(`WORDS_PART_2 (${words.length - half}): ${words.slice(half).join(', ')}`);
    }
  }

  if (syncErrors > 0 || issues.length > 0) {
    process.exit(1);
  }
}

main();
