import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { PROPER_NAMES_DICTIONARY } from '../src/lib/properNamesDictionary';

interface GtsEntry {
  madde?: string;
  lisan?: string;
  lisan_kodu?: string;
  ozel_mi?: string;
}

interface LexiconEntry {
  hasNative: boolean;
  foreignLangs: string[];
  foreignDetails: string[];
  ozel: boolean;
}

interface CompactIndex {
  generatedAt: string;
  headwordCount: number;
  lexicon: Record<string, LexiconEntry>;
}

interface QuranMealFile {
  ayahs_flat: Record<string, string>;
}

const CACHE_DIR = path.join(process.cwd(), '.cache', 'tdk');
const GTS_JSON_PATH = path.join(CACHE_DIR, 'gts.json');
const TR_INFLECT_PATH = path.join(CACHE_DIR, 'tr_TR.json');
const COMPACT_INDEX_PATH = path.join(CACHE_DIR, 'tdk_lexicon_index.json');
const REPORT_MD_PATH = path.join(CACHE_DIR, 'etymology_audit_report.md');

const GTS_URL =
  'https://raw.githubusercontent.com/anezih/guncel-turkce-sozluk-kindle-kobo-stardict/main/src/gts.json.tar.gz';
const TR_URL =
  'https://raw.githubusercontent.com/anezih/guncel-turkce-sozluk-kindle-kobo-stardict/main/src/tr_TR.json.gz';

// Yerleşik Kur'an terimleri ve özel adlar (raporda ayrı etiketlenir, yazım hatası sayılmaz)
const CORE_RELIGIOUS_ALLOWLIST = new Set<string>([
  'allah',
  'kuran',
  "kur'an",
  'tevrat',
  'incil',
  'zebur',
  'nasrani',
  'nasraniler',
  'yahudi',
  'yahudiler',
  'sabii',
  'sabiiler',
  'mecusi',
  'mecusiler',
  'israiloğulları',
  'kureyş',
  'kabe',
  'mekke',
  'medine',
  'mısır',
  'babil',
  'medyen',
  'sebe',
  'semud',
  'ad',
  'eyke',
  'ahzar',
  'rum',
  'tur',
  'sina',
  'arafat',
  'safa',
  'merve',
  'bedir',
  'huneyn',
  'yesrib',
  'hicr',
  'ahqaf',
  'ahkaf',
  'irem',
  'cudi',
  'tesnim',
  'selsebil',
  'kafur',
  'zencebil',
  'zakkum',
  'sidre',
  'firdevs',
  'adn',
  'meva',
  'naim',
  'cahim',
  'sair',
  'sakar',
  'hutame',
  'haviye',
  'leza',
  'siccin',
  'illiyyun',
  'illiyyin',
  'elif',
  'lâm',
  'mîm',
  'sâd',
  'râ',
  'kâf',
  'hâ',
  'yâ',
  'ayn',
  'tâ',
  'sîn',
  'nûn',
  'harut',
  'marut',
  'calut',
  'talut',
  'karun',
  'haman',
  'firavun',
  'azer',
  'samiri',
  'ebuleheb',
  'zeyd',
  'imran',
  'lokman',
  'zülkarneyn',
  'ye’cüc',
  'me’cüc',
  'yecüc',
  'mecüc',
  'iblis',
  'cibril',
  'mikael',
  'mikail',
  'baal',
  'lat',
  'uzza',
  'menat',
  'ved',
  'suva',
  'yegus',
  'yeuk',
  'nesr',
  'şira',
  'ramazan',
]);

function lowerTr(s: string): string {
  return s.toLocaleLowerCase('tr');
}

function stripCircumflex(s: string): string {
  return s
    .replace(/â/g, 'a')
    .replace(/î/g, 'i')
    .replace(/û/g, 'u')
    .replace(/Â/g, 'A')
    .replace(/Î/g, 'I')
    .replace(/Û/g, 'U');
}

function ensureRawDataDownloaded() {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  if (!fs.existsSync(GTS_JSON_PATH)) {
    console.log('TDK Güncel Türkçe Sözlük (gts.json.tar.gz) indiriliyor...');
    const tarGz = path.join(CACHE_DIR, 'gts.json.tar.gz');
    execSync(`curl -sL '${GTS_URL}' -o '${tarGz}' && tar -xzf '${tarGz}' -C '${CACHE_DIR}'`, {
      stdio: 'inherit',
    });
  }
  if (!fs.existsSync(TR_INFLECT_PATH)) {
    console.log('Türkçe çekim tablosu (tr_TR.json.gz) indiriliyor...');
    const gz = path.join(CACHE_DIR, 'tr_TR.json.gz');
    execSync(`curl -sL '${TR_URL}' -o '${gz}' && gunzip -kf '${gz}'`, {
      stdio: 'inherit',
    });
  }
}

function loadOrBuildLexiconIndex(forceRebuild: boolean): CompactIndex {
  if (!forceRebuild && fs.existsSync(COMPACT_INDEX_PATH)) {
    return JSON.parse(fs.readFileSync(COMPACT_INDEX_PATH, 'utf8'));
  }

  ensureRawDataDownloaded();
  console.log('TDK köken indeksi derleniyor (gts.json)...');
  const raw: GtsEntry[] = JSON.parse(fs.readFileSync(GTS_JSON_PATH, 'utf8'));
  const lexicon: Record<string, LexiconEntry> = {};

  for (const item of raw) {
    const rawMadde = (item.madde || '').trim();
    if (!rawMadde || rawMadde.includes(' ')) continue;

    // Clean parenthetical/numbered markers if any
    const clean = lowerTr(rawMadde.replace(/^\(|\)$/g, '').trim());
    const variants = new Set<string>([clean, stripCircumflex(clean)]);

    const lisan = (item.lisan || '').trim();
    const firstWord = lisan ? lisan.split(/[\s,+/(]/)[0] : '';
    const isNative = !lisan || firstWord === 'Türkçe' || firstWord === 'Eski';
    const isOzel = item.ozel_mi === '1';

    for (const key of variants) {
      if (!key) continue;
      if (!lexicon[key]) {
        lexicon[key] = {
          hasNative: false,
          foreignLangs: [],
          foreignDetails: [],
          ozel: isOzel,
        };
      }
      const entry = lexicon[key];
      if (isNative) {
        entry.hasNative = true;
      } else {
        if (firstWord && !entry.foreignLangs.includes(firstWord)) {
          entry.foreignLangs.push(firstWord);
        }
        if (lisan && !entry.foreignDetails.includes(lisan)) {
          entry.foreignDetails.push(lisan);
        }
      }
      if (isOzel) entry.ozel = true;
    }
  }

  const index: CompactIndex = {
    generatedAt: new Date().toISOString(),
    headwordCount: Object.keys(lexicon).length,
    lexicon,
  };
  fs.writeFileSync(COMPACT_INDEX_PATH, JSON.stringify(index), 'utf8');
  return index;
}

function buildProperNameAllowlist(): Set<string> {
  const allow = new Set<string>(CORE_RELIGIOUS_ALLOWLIST);
  for (const entry of PROPER_NAMES_DICTIONARY) {
    const names = [entry.turkish, ...(entry.match_patterns || [])];
    for (const alias of names) {
      for (const part of alias.split(/[\s\-()\/]+/)) {
        const clean = lowerTr(part.replace(/[^a-zA-ZçğıöşüÇĞİÖŞÜâîûÂÎÛ]/g, ''));
        if (clean.length >= 2) {
          allow.add(clean);
          allow.add(stripCircumflex(clean));
        }
      }
    }
  }
  return allow;
}

/**
 * Maps surface tokens present in the Quran meal to candidate TDK headwords
 * using the 371k-entry Turkish morphological inflection dictionary (tr_TR.json).
 */
function buildSurfaceToLemmaMap(corpusTokens: Set<string>): Map<string, string[]> {
  ensureRawDataDownloaded();
  const surfaceMap = new Map<string, string[]>();

  // Stream-like parse via JSON (61MB fits easily in Node memory)
  const raw: Array<Record<string, { SFX?: string[]; PFX?: string[]; Cross?: string[] }>> = JSON.parse(
    fs.readFileSync(TR_INFLECT_PATH, 'utf8')
  );

  for (const obj of raw) {
    for (const [rawHead, data] of Object.entries(obj)) {
      const head = lowerTr(rawHead);
      if (corpusTokens.has(head)) {
        const arr = surfaceMap.get(head) || [];
        if (!arr.includes(head)) arr.push(head);
        surfaceMap.set(head, arr);
      }
      if (data.SFX) {
        for (const rawForm of data.SFX) {
          const form = lowerTr(rawForm);
          if (corpusTokens.has(form)) {
            const arr = surfaceMap.get(form) || [];
            if (!arr.includes(head)) arr.push(head);
            surfaceMap.set(form, arr);
          }
        }
      }
    }
  }

  return surfaceMap;
}

// Temel Türkçe zamirler, soru ekleri ve düzensiz çekim kökleri (TDK'da çekimli biçimi madde başı olmayan yerli öğeler)
const NATIVE_TURKISH_PARTICLES_AND_FORMS = new Set<string>([
  'mı', 'mi', 'mu', 'mü',
  'mıdır', 'midir', 'mudur', 'müdür',
  'mısın', 'misin', 'musun', 'müsün',
  'mısınız', 'misiniz', 'musunuz', 'müsünüz',
  'mıyım', 'miyim', 'muyum', 'müyüm',
  'mıyız', 'miyiz', 'muyuz', 'müyüz',
  'mıydı', 'miydi', 'muydu', 'müydü',
  'mıydınız', 'miydiniz', 'muydunuz', 'müydünüz',
  'mıydılar', 'miydiler', 'muydular', 'müydüler',
  'mıdırlar', 'midirler', 'mudurlar', 'müdürler',
  'mıymış', 'miymiş', 'muymuş', 'müymüş',
  'bana', 'banadır', 'sana', 'sanadır', 'ona', 'onadır',
  'benden', 'senden', 'ondan', 'bende', 'sende', 'onda',
  'benim', 'senin', 'onun', 'bizim', 'sizin', 'onların',
  'bize', 'size', 'onlara', 'bizi', 'sizi', 'onları',
  'bizden', 'sizden', 'onlardan', 'bizde', 'sizde', 'onlarda',
  'buna', 'şuna', 'bunun', 'şunun', 'bunu', 'şunu', 'bunda', 'şunda', 'bundan', 'şundan',
  'bunlar', 'şunlar', 'bunları', 'şunları', 'bunların', 'şunların', 'bunlara', 'şunlara',
  'bunlarda', 'şunlarda', 'bunlardan', 'şunlardan', 'bunlarla', 'şunlarla',
  'andolsun', 'üzerlerine', 'üzerlerinde', 'üzerlerinden', 'üzerlerine', 'üzerlerine',
  'üzerimize', 'üzerimizde', 'üzerimizden', 'üzerinize', 'üzerinizde', 'üzerinizden',
  'üzerime', 'üzerimde', 'üzerimden', 'üzerine', 'üzerinde', 'üzerinden', 'üzerindeki', 'üzerindekileri',
  'kendilerine', 'kendilerinde', 'kendilerinden', 'kendilerini', 'kendilerinin', 'kendileriyle', 'kendileri',
  'kendimize', 'kendimizde', 'kendimizden', 'kendimizi', 'kendimizin', 'kendimizle', 'kendimiz',
  'kendinize', 'kendinizde', 'kendinizden', 'kendinizi', 'kendinizin', 'kendinizle', 'kendiniz',
  'kendime', 'kendimde', 'kendimden', 'kendimi', 'kendimin', 'kendimle', 'kendim',
  'kendine', 'kendinde', 'kendinden', 'kendini', 'kendinin', 'kendiyle', 'kendisine', 'kendisinde', 'kendisinden', 'kendisini', 'kendisinin', 'kendisiyle', 'kendisi',
  'birbirlerine', 'birbirlerini', 'birbirlerinin', 'birbirlerinden', 'birbirleriyle', 'birbirinize', 'birbirinizi', 'birbirinizin', 'birbirinizden', 'birbirinizle',
  'birbirine', 'birbirini', 'birbirinin', 'birbirinden', 'birbiriyle',
]);

// Türkçe fiil çekim, ortaç, ulaç ve çatı ekleri (uzundan kısaya)
const VERB_SUFFIXES = [
  'mayacaklarını', 'meyeceklerini', 'mayacaklarına', 'meyeceklerine', 'mayacaklarının', 'meyeceklerinin',
  'mayacaksınız', 'meyeceksiniz', 'mayacaklardır', 'meyeceklerdir', 'mayacaklar', 'meyecekler',
  'mayacağım', 'meyeceğim', 'mayacağız', 'meyeceğiz', 'mayacaksın', 'meyeceksin',
  'mayacağını', 'meyeceğini', 'mayacağına', 'meyeceğine', 'mayacağın', 'meyeceğin',
  'mayacak', 'meyecek', 'mamışlardır', 'memişlerdir', 'mamışlar', 'memişler', 'mamıştınız', 'memiştiniz',
  'mamıştık', 'memiştik', 'mamıştı', 'memişti', 'mamışsınız', 'memişsiniz', 'mamışsın', 'memişsin',
  'mamış', 'memiş', 'madıklarını', 'mediklerini', 'madıklarına', 'mediklerine', 'madıkları', 'medikleri',
  'madığını', 'mediğini', 'madığına', 'mediğine', 'madığınız', 'mediğiniz', 'madığımız', 'mediğimiz',
  'madıkça', 'medikçe', 'madılar', 'mediler', 'madınız', 'mediniz', 'madık', 'medik', 'madın', 'medin', 'madım', 'medim', 'madı', 'medi',
  'mıyorlar', 'miyorlar', 'muyorlar', 'müyorlar', 'mıyorsunuz', 'miyorsunuz', 'muyorsunuz', 'müyorsunuz',
  'mıyoruz', 'miyoruz', 'muyoruz', 'müyoruz', 'mıyorsun', 'miyorsun', 'muyorsun', 'müyorsun',
  'mıyorum', 'miyorum', 'muyorum', 'müyorum', 'mıyordu', 'miyordu', 'muyordu', 'müyordu',
  'mıyor', 'miyor', 'muyor', 'müyor',
  'mazlar', 'mezler', 'mazsınız', 'mezsiniz', 'mazsın', 'mezsin', 'mayız', 'meyiz', 'mam', 'mem',
  'mazsa', 'mezse', 'mazsanız', 'mezseniz', 'mazsan', 'mezsen', 'mazdı', 'mezdi', 'maz', 'mez',
  'mayanları', 'meyenleri', 'mayanların', 'meyenlerin', 'mayanlara', 'meyenlere', 'mayanlar', 'meyenler', 'mayan', 'meyen',
  'mayıp', 'meyip', 'madan', 'meden', 'maksızın', 'meksizin', 'masınlar', 'mesinler', 'masın', 'mesin', 'mayın', 'meyin', 'mayınız', 'meyiniz',
  'acaklarını', 'eceklerini', 'acaklarına', 'eceklerine', 'acaklarının', 'eceklerinin', 'acaklardır', 'eceklerdir',
  'acakları', 'ecekleri', 'acaklar', 'ecekler', 'acaksınız', 'eceksiniz', 'acaksın', 'eceksin',
  'acağım', 'eceğim', 'acağız', 'eceğiz', 'acağını', 'eceğini', 'acağına', 'eceğine', 'acağın', 'eceğin', 'acağı', 'eceği',
  'acak', 'ecek', 'yacak', 'yecek',
  'dıklarında', 'diklerinde', 'duklarında', 'düklerinde', 'tıklarında', 'tiklerinde', 'tuklarında', 'tüklerinde',
  'dıklarını', 'diklerini', 'duklarını', 'düklerini', 'tıklarını', 'tiklerini', 'tuklarını', 'tüklerini',
  'dıklarına', 'diklerine', 'duklarına', 'düklerine', 'tıklarına', 'tiklerine', 'tuklarına', 'tüklerine',
  'dıklarının', 'diklerinin', 'duklarının', 'düklerinin', 'tıklarının', 'tiklerinin', 'tuklarının', 'tüklerinin',
  'dıklarından', 'diklerinden', 'duklarından', 'düklerinden', 'tıklarından', 'tiklerinden', 'tuklarından', 'tüklerinden',
  'dıkları', 'dikleri', 'dukları', 'dükleri', 'tıkları', 'tikleri', 'tukları', 'tükleri',
  'dığında', 'diğinde', 'duğunda', 'düğünde', 'tığında', 'tiğinde', 'tuğunda', 'tüğünde',
  'dığını', 'diğini', 'duğunu', 'düğünü', 'tığını', 'tiğini', 'tuğunu', 'tüğünü',
  'dığına', 'diğine', 'duğuna', 'düğüne', 'tığına', 'tiğine', 'tuğuna', 'tüğüne',
  'dığının', 'diğinin', 'duğunun', 'düğünün', 'tığının', 'tiğinin', 'tuğunun', 'tüğünün',
  'dığından', 'diğinden', 'duğundan', 'düğünden', 'tığından', 'tiğinden', 'tuğundan', 'tüğünden',
  'dığınızda', 'diğinizde', 'duğunuzda', 'düğünüzde', 'tığınızda', 'tiğinizde', 'tuğunuzda', 'tüğünüzde',
  'dığınız', 'diğiniz', 'duğunuz', 'düğünüz', 'tığınız', 'tiğiniz', 'tuğunuz', 'tüğünüz',
  'dığımız', 'diğimiz', 'duğumuz', 'düğümüz', 'tığımız', 'tiğimiz', 'tuğumuz', 'tüğümüz',
  'dığı', 'diği', 'duğu', 'düğü', 'tığı', 'tiği', 'tuğu', 'tüğü',
  'dıkça', 'dikçe', 'dukça', 'dükçe', 'tıkça', 'tikçe', 'tukça', 'tükçe',
  'ıyorlardı', 'iyorlardı', 'uyorlardı', 'üyorlardı', 'ıyordunuz', 'iyordunuz', 'uyordunuz', 'üyordunuz',
  'ıyorduk', 'iyorduk', 'uyorduk', 'üyorduk', 'ıyordu', 'iyordu', 'uyordu', 'üyordu',
  'ıyorlar', 'iyorlar', 'uyorlar', 'üyorlar', 'ıyorsunuz', 'iyorsunuz', 'uyorsunuz', 'üyorsunuz',
  'ıyoruz', 'iyoruz', 'uyoruz', 'üyoruz', 'ıyorsun', 'iyorsun', 'uyorsun', 'üyorsun',
  'ıyorum', 'iyorum', 'uyorum', 'üyorum', 'ıyor', 'iyor', 'uyor', 'üyor',
  'maktadırlar', 'mektedirler', 'maktadır', 'mektedir', 'maktalar', 'mekteler', 'maktasınız', 'mektesiniz', 'makta', 'mekte',
  'mışlardır', 'mişlerdir', 'muşlardır', 'müşlerdir', 'mışlardı', 'mişlerdi', 'muşlardı', 'müşlerdi',
  'mışlar', 'mişler', 'muşlar', 'müşler', 'mışsınız', 'mişsiniz', 'muşsunuz', 'müşsünüz',
  'mışsın', 'mişsin', 'muşsun', 'müşsün', 'mışız', 'mişiz', 'muşuz', 'müşüz', 'mışım', 'mişim', 'muşum', 'müşüm',
  'mıştı', 'mişti', 'muştu', 'müştü', 'mıştır', 'miştir', 'muştur', 'müştür', 'mışsa', 'mişse', 'muşsa', 'müşse',
  'mış', 'miş', 'muş', 'müş',
  'dılar', 'diler', 'dular', 'düler', 'tılar', 'tiler', 'tular', 'tüler',
  'dınız', 'diniz', 'dunuz', 'dünüz', 'tınız', 'tiniz', 'tunuz', 'tünüz',
  'dık', 'dik', 'duk', 'dük', 'tık', 'tik', 'tuk', 'tük',
  'dım', 'dim', 'dum', 'düm', 'tım', 'tim', 'tum', 'tüm',
  'dın', 'din', 'dun', 'dün', 'tın', 'tin', 'tun', 'tün',
  'dı', 'di', 'du', 'dü', 'tı', 'ti', 'tu', 'tü',
  'salar', 'seler', 'sanız', 'seniz', 'sak', 'sek', 'sam', 'sem', 'san', 'sen', 'sa', 'se',
  'sınlar', 'sinler', 'sunlar', 'sünler', 'sınız', 'siniz', 'sunuz', 'sünüz', 'sın', 'sin', 'sun', 'sün',
  'yarak', 'yerek', 'arak', 'erek', 'yınca', 'yince', 'yunca', 'yünce', 'ınca', 'ince', 'unca', 'ünce',
  'yıp', 'yip', 'yup', 'yüp', 'ıp', 'ip', 'up', 'üp',
  'yanların', 'yenlerin', 'yanlara', 'yenlere', 'yanları', 'yenleri', 'yanlar', 'yenler', 'yan', 'yen',
  'anların', 'enlerin', 'anlara', 'enlere', 'anları', 'enleri', 'anlar', 'enler', 'an', 'en',
  'ırlar', 'irler', 'urlar', 'ürler', 'arlar', 'erler', 'ırsınız', 'irsiniz', 'ursunuz', 'ürsünüz', 'arsınız', 'ersiniz',
  'ırız', 'iriz', 'uruz', 'ürüz', 'arız', 'eriz', 'ırım', 'irim', 'urum', 'ürüm', 'arım', 'erim',
  'ırsın', 'irsin', 'ursun', 'ürsün', 'arsın', 'ersin', 'ırdı', 'irdi', 'urdu', 'ürdü', 'ardı', 'erdi',
  'ırsa', 'irse', 'ursa', 'ürse', 'arsa', 'erse', 'ır', 'ir', 'ur', 'ür', 'ar', 'er',
  'yın', 'yin', 'yun', 'yün', 'yınız', 'yiniz', 'yunuz', 'yünüz', 'ın', 'in', 'un', 'ün', 'ınız', 'iniz', 'unuz', 'ünüz',
  'yalım', 'yelim', 'alım', 'elim', 'yayım', 'yeyim', 'ayım', 'eyim', 'ya', 'ye',
  'ma', 'me', 'mak', 'mek', 'ması', 'mesi', 'masını', 'mesini', 'masına', 'mesine', 'masından', 'mesinden',
  'maları', 'meleri', 'malarını', 'melerini', 'malarına', 'melerine', 'malar', 'meler', 'mamız', 'memiz', 'manız', 'meniz',
  'ış', 'iş', 'uş', 'üş', 'yış', 'yiş', 'yuş', 'yüş', 'ıcı', 'ici', 'ucu', 'ücü', 'yıcı', 'yici', 'yucu', 'yücü',
  'r',
];

// Fallback Turkish noun suffix stripper for compound/agglutinated forms not listed in tr_TR.json
const FALLBACK_SUFFIXES = [
  'larından', 'lerinden', 'larında', 'lerinde', 'larına', 'lerine', 'larını', 'lerini', 'larıyla', 'leriyle',
  'lığından', 'liğinden', 'luğundan', 'lüğünden', 'lığıyla', 'liğiyle', 'luğuyla', 'lüğüyle',
  'lıkları', 'likleri', 'lukları', 'lükleri', 'lıklar', 'likler', 'luklar', 'lükler',
  'casına', 'cesine', 'çasına', 'çesine', 'sızın', 'sizin', 'suzun', 'süzün',
  'ların', 'lerin', 'lara', 'lere', 'ları', 'leri', 'larda', 'lerde', 'lardan', 'lerden',
  'sınız', 'siniz', 'sunuz', 'sünüz', 'mızda', 'mizde', 'muzda', 'müzde', 'mızın', 'mizin', 'muzun', 'müzün',
  'nızın', 'nizin', 'nuzun', 'nüzün', 'ndan', 'nden', 'nda', 'nde', 'nın', 'nin', 'nun', 'nün',
  'yla', 'yle', 'yken', 'ken', 'dır', 'dir', 'dur', 'dür', 'tır', 'tir', 'tur', 'tür',
  'lık', 'lik', 'luk', 'lük', 'lığı', 'liği', 'luğu', 'lüğü', 'sız', 'siz', 'suz', 'süz', 'lı', 'li', 'lu', 'lü',
  'lar', 'ler', 'dan', 'den', 'tan', 'ten', 'da', 'de', 'ta', 'te', 'la', 'le', 'ca', 'ce', 'ça', 'çe',
  'ım', 'im', 'um', 'üm', 'ın', 'in', 'un', 'ün', 'ız', 'iz', 'uz', 'üz',
  'sı', 'si', 'su', 'sü', 'yı', 'yi', 'yu', 'yü', 'ya', 'ye', 'na', 'ne', 'nı', 'ni', 'nu', 'nü',
  'ki', 'ı', 'i', 'u', 'ü', 'a', 'e', 'm', 'n', 'k',
];

function undoSoftening(stem: string): string[] {
  const out = [stem];
  if (stem.endsWith('ğ')) {
    out.push(stem.slice(0, -1) + 'k');
    out.push(stem.slice(0, -1) + 'g');
  } else if (stem.endsWith('b')) {
    out.push(stem.slice(0, -1) + 'p');
  } else if (stem.endsWith('c')) {
    out.push(stem.slice(0, -1) + 'ç');
  } else if (stem.endsWith('d')) {
    out.push(stem.slice(0, -1) + 't');
  }
  return out;
}

function tryVerbInfinitive(stem: string, lexicon: Record<string, LexiconEntry>): string | null {
  if (stem.length < 1) return null;
  const variants = new Set<string>(undoSoftening(stem));
  // Vowel-narrowing restoration before -yor / -y- (e.g. besli- -> besle-, di- -> de-, yi- -> ye-, anlı- -> anla-)
  if (stem.endsWith('ı') || stem.endsWith('u')) {
    variants.add(stem.slice(0, -1) + 'a');
  } else if (stem.endsWith('i') || stem.endsWith('ü')) {
    variants.add(stem.slice(0, -1) + 'e');
  }
  // Also try adding a/e directly for stems before -ıyor/-iyor (e.g. anl+ıyor -> anla-, beslen+iyor -> beslen-)
  variants.add(stem + 'a');
  variants.add(stem + 'e');
  // Passive/reflexive/causative stem stripping (-il/-ıl/-in/-ın/-dir/-tır/-tir/-tur/-tür/-t)
  for (const s of [...variants]) {
    if (lexicon[s + 'mak']) return s + 'mak';
    if (lexicon[s + 'mek']) return s + 'mek';
  }
  const voiceSuffixes = ['dır', 'dir', 'dur', 'dür', 'tır', 'tir', 'tur', 'tür', 'ıl', 'il', 'ul', 'ül', 'ın', 'in', 'un', 'ün', 'l', 'n', 't', 'ş'];
  for (const vs of voiceSuffixes) {
    if (stem.length > vs.length + 1 && stem.endsWith(vs)) {
      const inner = stem.slice(0, -vs.length);
      for (const v of undoSoftening(inner)) {
        if (lexicon[v + 'mak']) return v + 'mak';
        if (lexicon[v + 'mek']) return v + 'mek';
      }
    }
  }
  return null;
}

function tryResolveVerb(token: string, lexicon: Record<string, LexiconEntry>): string | null {
  // Direct verb stem check (imperatives like "gel", "bak")
  const direct = tryVerbInfinitive(token, lexicon);
  if (direct && lexicon[direct]?.hasNative) return direct;

  // Strip one or two verb/noun-after-participle layers
  for (const vs of VERB_SUFFIXES) {
    if (token.length > vs.length + 1 && token.endsWith(vs)) {
      const stem = token.slice(0, -vs.length);
      const vb = tryVerbInfinitive(stem, lexicon);
      if (vb) return vb;
      // Handle "-ebil / -abil" potential mood (e.g. "yapabilirler")
      if (stem.endsWith('abil') || stem.endsWith('ebil')) {
        const inner = stem.slice(0, -4);
        const vb2 = tryVerbInfinitive(inner, lexicon);
        if (vb2) return vb2;
      }
      // Handle causative/passive + negative or double tense (e.g. "çalıştırıp", "yalanlıyorsunuz")
      for (const vs2 of ['ma', 'me', 'dır', 'dir', 'dur', 'dür', 'tır', 'tir', 'tur', 'tür', 'ıl', 'il', 'ul', 'ül', 'ın', 'in', 'un', 'ün', 'la', 'le', 'lan', 'len', 'laş', 'leş']) {
        if (stem.length > vs2.length + 1 && stem.endsWith(vs2)) {
          const inner2 = stem.slice(0, -vs2.length);
          const vb2 = tryVerbInfinitive(inner2, lexicon);
          if (vb2) return vb2;
          // Denominative -la/-le/-lan/-len (e.g. yalan+la -> yalan)
          if ((vs2 === 'la' || vs2 === 'le' || vs2 === 'lan' || vs2 === 'len' || vs2 === 'laş' || vs2 === 'leş') && lexicon[inner2]) {
            return inner2;
          }
        }
      }
    }
  }

  // Handle participle + noun suffix (e.g. "bildiricileri", "yaşatanın", "şaşırmışlıkları", "belirlenmiş")
  for (const ns of FALLBACK_SUFFIXES) {
    if (token.length > ns.length + 3 && token.endsWith(ns)) {
      const inner = token.slice(0, -ns.length);
      for (const v of undoSoftening(inner)) {
        for (const vs of VERB_SUFFIXES) {
          if (v.length > vs.length + 1 && v.endsWith(vs)) {
            const vb = tryVerbInfinitive(v.slice(0, -vs.length), lexicon);
            if (vb) return vb;
          }
        }
      }
    }
  }

  return null;
}

function resolveWithFallback(
  token: string,
  lexicon: Record<string, LexiconEntry>,
  properNames: Set<string>
): { lemma: string; via: 'direct' | 'proper' | 'verb' | 'fallback' | 'unknown' } {
  const baseNoApostrophe = token.includes("'") ? token.split("'")[0] : token;
  const norm = stripCircumflex(baseNoApostrophe);

  if (properNames.has(baseNoApostrophe) || properNames.has(norm)) {
    return { lemma: baseNoApostrophe, via: 'proper' };
  }
  if (lexicon[baseNoApostrophe]) {
    return { lemma: baseNoApostrophe, via: 'direct' };
  }
  if (lexicon[norm]) {
    return { lemma: norm, via: 'direct' };
  }

  // Try Turkish verb morphology BEFORE noun fallback so conjugated verbs never false-match short foreign nouns
  const vb = tryResolveVerb(baseNoApostrophe, lexicon);
  if (vb) return { lemma: vb, via: 'verb' };

  // Iterative noun suffix stripping (up to 3 suffix layers)
  let candidates = new Set<string>([baseNoApostrophe]);
  for (let depth = 0; depth < 3; depth++) {
    const nextCandidates = new Set<string>();
    for (const c of candidates) {
      for (const sfx of FALLBACK_SUFFIXES) {
        if (c.length > sfx.length + 1 && c.endsWith(sfx)) {
          const stem = c.slice(0, -sfx.length);
          for (const variant of undoSoftening(stem)) {
            if (properNames.has(variant)) return { lemma: variant, via: 'proper' };
            if (lexicon[variant]) return { lemma: variant, via: 'fallback' };
            const vb2 = tryVerbInfinitive(variant, lexicon);
            if (vb2) return { lemma: vb2, via: 'verb' };
            if (variant.length >= 2) nextCandidates.add(variant);
          }
        }
      }
    }
    if (nextCandidates.size === 0) break;
    candidates = nextCandidates;
  }

  return { lemma: token, via: 'unknown' };
}

function main() {
  const args = process.argv.slice(2);
  const forceRebuild = args.includes('--rebuild-index');
  const surahFilterArg = args.find((a) => a.startsWith('--surah='));
  const surahFilter = surahFilterArg ? Number(surahFilterArg.split('=')[1]) : null;
  const topNArg = args.find((a) => a.startsWith('--top='));
  const topN = topNArg ? Number(topNArg.split('=')[1]) : 60;

  const index = loadOrBuildLexiconIndex(forceRebuild);
  const properNames = buildProperNameAllowlist();

  const mealPath = path.join(process.cwd(), 'data', 'meal', 'quran_meal.json');
  const mealData: QuranMealFile = JSON.parse(fs.readFileSync(mealPath, 'utf8'));

  // Extract tokens with occurrence counts and sample refs
  const tokenRefs = new Map<string, string[]>();
  const tokenCount = new Map<string, number>();
  let scannedAyahs = 0;

  for (const [ref, text] of Object.entries(mealData.ayahs_flat)) {
    if (surahFilter !== null) {
      const s = Number(ref.split(':')[0]);
      if (s !== surahFilter) continue;
    }
    scannedAyahs++;
    for (const m of text.matchAll(/[\p{L}]+(?:'[\p{L}]+)?/gu)) {
      const rawTok = m[0];
      const tok = lowerTr(rawTok);
      tokenCount.set(tok, (tokenCount.get(tok) || 0) + 1);
      const refs = tokenRefs.get(tok) || [];
      if (refs.length < 8 && !refs.includes(ref)) refs.push(ref);
      tokenRefs.set(tok, refs);
    }
  }

  const corpusTokens = new Set<string>(tokenCount.keys());
  // Also add apostrophe-stripped bases so tr_TR can match proper/noun stems
  for (const tok of tokenCount.keys()) {
    if (tok.includes("'")) corpusTokens.add(tok.split("'")[0]);
  }

  const surfaceToLemmas = buildSurfaceToLemmaMap(corpusTokens);

  interface LemmaAggregate {
    lemma: string;
    langs: string[];
    details: string[];
    totalOccurrences: number;
    surfaceForms: Map<string, number>;
    sampleRefs: string[];
  }

  const pureForeignByLemma = new Map<string, LemmaAggregate>();
  const homonymByLemma = new Map<string, LemmaAggregate>();
  const unknownTokens: Array<{ token: string; count: number; refs: string[] }> = [];
  let nativeTokenInstances = 0;
  let properTokenInstances = 0;
  let foreignTokenInstances = 0;
  let homonymTokenInstances = 0;
  let unknownTokenInstances = 0;

  for (const [tok, count] of tokenCount.entries()) {
    const refs = tokenRefs.get(tok) || [];
    const base = tok.includes("'") ? tok.split("'")[0] : tok;

    // 1. Proper name or core native Turkish particle/pronoun check
    if (properNames.has(base) || properNames.has(stripCircumflex(base))) {
      properTokenInstances += count;
      continue;
    }
    if (NATIVE_TURKISH_PARTICLES_AND_FORMS.has(tok) || NATIVE_TURKISH_PARTICLES_AND_FORMS.has(base)) {
      nativeTokenInstances += count;
      continue;
    }

    // 2. Collect candidate lemmas from tr_TR noun inflections, direct headword, AND Turkish verb morphology
    const candidateSet = new Set<string>();
    const mapped = surfaceToLemmas.get(tok) || surfaceToLemmas.get(base);
    if (mapped && mapped.length > 0) {
      for (const l of mapped) {
        if (index.lexicon[l]) candidateSet.add(l);
      }
    }
    if (index.lexicon[base]) {
      candidateSet.add(base);
    }
    const verbCandidate = tryResolveVerb(base, index.lexicon);
    if (verbCandidate && index.lexicon[verbCandidate]) {
      candidateSet.add(verbCandidate);
    }

    let candidateLemmas = [...candidateSet];

    // 3. Fallback suffix stripping if still empty
    if (candidateLemmas.length === 0) {
      const fb = resolveWithFallback(tok, index.lexicon, properNames);
      if (fb.via === 'proper') {
        properTokenInstances += count;
        continue;
      }
      if (fb.via === 'direct' || fb.via === 'verb' || fb.via === 'fallback') {
        candidateLemmas = [fb.lemma];
      }
    }

    if (candidateLemmas.length === 0) {
      unknownTokenInstances += count;
      unknownTokens.push({ token: tok, count, refs });
      continue;
    }

    // Prefer native Turkish analysis if ANY valid lemma is native (avoids false positives on homonyms)
    const entries = candidateLemmas.map((l) => ({ lemma: l, entry: index.lexicon[l] }));
    const pureNative = entries.find((e) => e.entry.hasNative && e.entry.foreignLangs.length === 0);
    if (pureNative) {
      nativeTokenInstances += count;
      continue;
    }

    const nativeHomonym = entries.find((e) => e.entry.hasNative);
    if (nativeHomonym) {
      homonymTokenInstances += count;
      const key = nativeHomonym.lemma;
      if (!homonymByLemma.has(key)) {
        homonymByLemma.set(key, {
          lemma: key,
          langs: nativeHomonym.entry.foreignLangs,
          details: nativeHomonym.entry.foreignDetails,
          totalOccurrences: 0,
          surfaceForms: new Map(),
          sampleRefs: [],
        });
      }
      const agg = homonymByLemma.get(key)!;
      agg.totalOccurrences += count;
      agg.surfaceForms.set(tok, (agg.surfaceForms.get(tok) || 0) + count);
      for (const r of refs) {
        if (agg.sampleRefs.length < 6 && !agg.sampleRefs.includes(r)) agg.sampleRefs.push(r);
      }
      continue;
    }

    // Pure foreign origin in TDK (no native Turkish entry)
    // Choose longest matching lemma (usually most specific stem, e.g., "sarımsak" over shorter roots)
    entries.sort((a, b) => b.lemma.length - a.lemma.length);
    const chosen = entries[0];
    if (chosen.entry.ozel) {
      properTokenInstances += count;
      continue;
    }

    foreignTokenInstances += count;
    const key = chosen.lemma;
    if (!pureForeignByLemma.has(key)) {
      pureForeignByLemma.set(key, {
        lemma: key,
        langs: chosen.entry.foreignLangs,
        details: chosen.entry.foreignDetails,
        totalOccurrences: 0,
        surfaceForms: new Map(),
        sampleRefs: [],
      });
    }
    const agg = pureForeignByLemma.get(key)!;
    agg.totalOccurrences += count;
    agg.surfaceForms.set(tok, (agg.surfaceForms.get(tok) || 0) + count);
    for (const r of refs) {
      if (agg.sampleRefs.length < 8 && !agg.sampleRefs.includes(r)) agg.sampleRefs.push(r);
    }
  }

  const foreignSorted = [...pureForeignByLemma.values()].sort(
    (a, b) => b.totalOccurrences - a.totalOccurrences
  );
  unknownTokens.sort((a, b) => b.count - a.count);

  const totalInstances =
    nativeTokenInstances +
    properTokenInstances +
    foreignTokenInstances +
    homonymTokenInstances +
    unknownTokenInstances;

  // Language distribution among pure foreign lemmas
  const langStats = new Map<string, { lemmas: number; instances: number }>();
  for (const item of foreignSorted) {
    const primaryLang = item.langs[0] || 'Diğer';
    const cur = langStats.get(primaryLang) || { lemmas: 0, instances: 0 };
    cur.lemmas++;
    cur.instances += item.totalOccurrences;
    langStats.set(primaryLang, cur);
  }

  console.log('================================================================');
  console.log(`TDK KÖKEN VE TÜRKÇE SÖZCÜK DENETİMİ (${scannedAyahs} ayet)`);
  console.log('================================================================');
  console.log(`Toplam sözcük kullanımı : ${totalInstances.toLocaleString('tr-TR')}`);
  console.log(`Benzersiz yüzey sözcük  : ${tokenCount.size.toLocaleString('tr-TR')}`);
  console.log(
    `Öz Türkçe / yerli kök   : ${nativeTokenInstances.toLocaleString('tr-TR')} (${((nativeTokenInstances / totalInstances) * 100).toFixed(2)}%)`
  );
  console.log(
    `Özel ad / temel terim   : ${properTokenInstances.toLocaleString('tr-TR')} (${((properTokenInstances / totalInstances) * 100).toFixed(2)}%)`
  );
  console.log(
    `Eşsesli (yerli+yabancı) : ${homonymTokenInstances.toLocaleString('tr-TR')} (${((homonymTokenInstances / totalInstances) * 100).toFixed(2)}%)`
  );
  console.log(
    `TDK Yabancı Kökenli     : ${foreignTokenInstances.toLocaleString('tr-TR')} (${((foreignTokenInstances / totalInstances) * 100).toFixed(2)}%) — ${foreignSorted.length} benzersiz kök`
  );
  console.log(
    `Sözlükte Tanınmayan     : ${unknownTokenInstances.toLocaleString('tr-TR')} — ${unknownTokens.length} benzersiz biçim (olası yazım/ek adayı)`
  );
  console.log('');
  console.log('Yabancı Köken Dil Dağılımı:');
  for (const [lang, st] of [...langStats.entries()].sort((a, b) => b[1].instances - a[1].instances)) {
    console.log(`  - ${lang}: ${st.lemmas} benzersiz kök, ${st.instances} kullanım`);
  }

  console.log('');
  console.log(`EN SIK GEÇEN ${Math.min(topN, foreignSorted.length)} TDK YABANCI KÖKENLİ SÖZCÜK:`);
  for (const item of foreignSorted.slice(0, topN)) {
    const topForms = [...item.surfaceForms.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([f, c]) => `${f}(${c})`)
      .join(', ');
    console.log(
      `  [${item.totalOccurrences}x] ${item.lemma} — ${item.details[0]} | örnekler: ${topForms} | ayetler: ${item.sampleRefs.slice(0, 4).join(', ')}`
    );
  }

  console.log('');
  console.log(`SÖZLÜKTE TANINMAYAN İLK ${Math.min(50, unknownTokens.length)} BİÇİM (YAZIM/EK DENETİMİ):`);
  for (const u of unknownTokens.slice(0, 50)) {
    console.log(`  [${u.count}x] ${u.token} | ayetler: ${u.refs.slice(0, 5).join(', ')}`);
  }

  // Write full Markdown report to .cache/tdk/etymology_audit_report.md
  const mdLines: string[] = [
    '# TDK Güncel Türkçe Sözlük Köken & Yazım Denetim Raporu',
    '',
    `- **Taranan ayet sayısı:** ${scannedAyahs}`,
    `- **Toplam sözcük kullanımı:** ${totalInstances.toLocaleString('tr-TR')}`,
    `- **Öz Türkçe / yerli kök:** ${nativeTokenInstances.toLocaleString('tr-TR')} (%${((nativeTokenInstances / totalInstances) * 100).toFixed(2)})`,
    `- **Özel ad / yerleşik terim:** ${properTokenInstances.toLocaleString('tr-TR')} (%${((properTokenInstances / totalInstances) * 100).toFixed(2)})`,
    `- **TDK Kesin Yabancı Kökenli:** ${foreignSorted.length} benzersiz kök (${foreignTokenInstances.toLocaleString('tr-TR')} kullanım, %${((foreignTokenInstances / totalInstances) * 100).toFixed(2)})`,
    `- **Sözlükte Tanınmayan Biçimler:** ${unknownTokens.length} benzersiz biçim (${unknownTokenInstances} kullanım)`,
    '',
    '## 1. TDK Kesin Yabancı Kökenli Sözcükler (Sıklığa Göre Tam Liste)',
    '',
    '| # | Kök | Kullanım | TDK Kökeni | Örnek Çekimler | Örnek Ayetler |',
    '| :---: | :--- | :---: | :--- | :--- | :--- |',
  ];

  foreignSorted.forEach((item, idx) => {
    const topForms = [...item.surfaceForms.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([f, c]) => `${f} (${c})`)
      .join(', ');
    mdLines.push(
      `| ${idx + 1} | **${item.lemma}** | ${item.totalOccurrences} | ${item.details[0] || item.langs.join(', ')} | ${topForms} | ${item.sampleRefs.slice(0, 5).join(', ')} |`
    );
  });

  mdLines.push('');
  mdLines.push('## 2. Sözlükte Tanınmayan Biçimler (Olası Yazım Hatası veya Ek Adayları)');
  mdLines.push('');
  mdLines.push('| # | Sözcük | Kullanım | Örnek Ayetler |');
  mdLines.push('| :---: | :--- | :---: | :--- |');
  unknownTokens.forEach((u, idx) => {
    mdLines.push(`| ${idx + 1} | \`${u.token}\` | ${u.count} | ${u.refs.slice(0, 6).join(', ')} |`);
  });

  fs.writeFileSync(REPORT_MD_PATH, mdLines.join('\n') + '\n', 'utf8');
  console.log('');
  console.log(`Tam rapor kaydedildi: ${REPORT_MD_PATH}`);
}

main();
