import {
  canonicalArabicRoot,
  normalizeDerivatives,
  normalizeGrammarRules,
  normalizeSearchText,
  stripTashkeel,
  type RootSortKey,
} from './corpusParser';
import type { PhraseGlossaryData, RootSummary } from '../types/corpus';

/**
 * Curated everyday Turkish & common Islamic terms mapped to canonical Arabic roots
 * (hyphenless canonicalArabicRoot keys). Supplements automatic Quranic lemma
 * transliteration, phrase_glossary.json, and full dossier indexing—especially
 * for pure Turkish / Persian words whose consonants do not come from the Arabic root
 * (e.g. namaz -> صلو, oruç -> صوم, peygamber -> نبأ/رسل, günah -> ذنب/اثم).
 */
export const EVERYDAY_TURKISH_ROOT_ALIASES: Record<string, string[]> = {
  سجد: ['secde', 'mescit', 'mescid', 'sucud', 'sacid'],
  صلو: ['namaz', 'salat', 'salavat', 'musalli'],
  صوم: ['oruc', 'savm', 'siyam', 'imsak'],
  زكو: ['zekat', 'tezkiye', 'zekiy', 'arinma'],
  صدق: ['sadaka', 'sidk', 'sadik', 'dogru', 'dogruluk', 'durustluk'],
  جنن: ['cennet', 'cin', 'cinnet', 'mecnun', 'bahce'],
  جحم: ['cehennem', 'cahim'],
  نور: ['cehennem', 'ates', 'nur', 'isik', 'aydinlik'],
  سعر: ['cehennem', 'alev', 'sair'],
  ملك: ['melek', 'melaike', 'mulk', 'melik', 'malik', 'melekut', 'hukumdar'],
  نبأ: ['peygamber', 'nebi', 'nubuvvet', 'haber'],
  رسل: ['peygamber', 'resul', 'elci', 'risalet', 'mursel'],
  دعو: ['dua', 'davet', 'dava', 'cagri', 'yakaris'],
  توب: ['tovbe', 'tevbe', 'tevvab', 'pismanlik'],
  شكر: ['sukur', 'sukran', 'sakir', 'tesekkur', 'minnet'],
  صبر: ['sabir', 'sabirli', 'sebat', 'dayanma', 'tahammul'],
  وقي: ['takva', 'muttaki', 'sakinma', 'korunma'],
  رحم: ['rahmet', 'merhamet', 'rahman', 'rahim', 'esirgeme', 'sefkat'],
  عدل: ['adalet', 'adil', 'denge', 'hakkaniyet'],
  قسط: ['adalet', 'kist', 'hakkaniyet', 'esitlik'],
  أمن: ['iman', 'mumin', 'emanet', 'emin', 'guven', 'guvenlik', 'inanc'],
  كفر: ['kafir', 'kufur', 'keffaret', 'kefaret', 'inkar', 'nankor', 'nankorluk'],
  نفق: ['munafik', 'nifak', 'infak', 'nafaka', 'ikiyuzlu', 'harcama'],
  شرك: ['sirk', 'musrik', 'ortak', 'ortaklik'],
  سبح: ['tesbih', 'subhan', 'tesbihat', 'yuceltme'],
  حمد: ['hamd', 'hamt', 'ovgu', 'mahmud', 'hamid'],
  ذكر: ['zikir', 'zikr', 'hatirlama', 'ogut', 'erkek'],
  هدي: ['hidayet', 'hadi', 'dogru yol', 'rehberlik', 'hediye'],
  ضلل: ['dalalet', 'sapkinlik', 'sapma', 'yolunu kaybetme'],
  قوم: ['kiyamet', 'kavim', 'kiyam', 'ayaga kalkma', 'dikilme'],
  سوع: ['kiyamet', 'saat', 'son saat'],
  أخر: ['ahiret', 'son', 'sonraki', 'oteki dunya'],
  دنو: ['dunya', 'yakin', 'alcak'],
  قلب: ['kalp', 'gonul', 'yurek', 'donusum'],
  فأد: ['kalp', 'gonul', 'fuad', 'yurek'],
  عقل: ['akil', 'akletmek', 'dusunme', 'kavrama'],
  لبب: ['akil', 'oz akil', 'kavrayis', 'ulul elbab'],
  روح: ['ruh', 'ruzgar', 'rahatlik', 'esinti'],
  نفس: ['nefis', 'nefs', 'nefes', 'can', 'benlik', 'oz'],
  شطن: ['seytan', 'iblis', 'azgin'],
  بلس: ['iblis', 'umitsizlik', 'seytan'],
  غسل: ['gusul', 'abdest', 'yikanma', 'yikama'],
  وضأ: ['abdest'],
  قرب: ['kurban', 'yakinlik', 'yakinlasma', 'akraba'],
  نحر: ['kurban', 'bogazlama'],
  ذبح: ['kurban', 'kesme', 'bogazlama'],
  حجج: ['hac', 'hacc', 'huccet', 'delil', 'kanit'],
  عمر: ['umre', 'omur', 'imar', 'bayindirlik'],
  جهد: ['cihad', 'cihat', 'mucahit', 'mucadele', 'caba', 'gayret'],
  فتن: ['fitne', 'sinav', 'imtihan', 'ayartma', 'kargasa'],
  ذنب: ['gunah', 'suc', 'kusur'],
  أثم: ['gunah', 'ism', 'suc', 'vebal'],
  خطأ: ['gunah', 'hata', 'yanlis', 'yanilgi'],
  جنح: ['gunah', 'sakinca', 'vebal', 'kanat'],
  وزر: ['gunah', 'yuk', 'vebal', 'sorumluluk'],
  ثوب: ['sevap', 'sevab', 'odul', 'karsilik', 'giysi', 'elbise'],
  أجر: ['sevap', 'ecir', 'odul', 'ucret', 'karsilik'],
  برك: ['bereket', 'mubarek', 'bolluk'],
  قدر: ['kader', 'kadir', 'kudret', 'olcu', 'guc'],
  رزق: ['rizik', 'rizk', 'gecim', 'nimet', 'besin'],
  شفع: ['sefaat', 'aracilik', 'cift'],
  وحي: ['vahiy', 'vahy', 'ilham', 'bildirim'],
  كتب: ['kitap', 'yazmak', 'yazi', 'farz', 'mektup'],
  أيي: ['ayet', 'isaret', 'delil', 'mucize'],
  قبل: ['kible', 'kabul', 'on', 'once', 'yonelme'],
  كعب: ['kabe', 'topuk'],
  نكح: ['nikah', 'evlilik', 'evlenmek'],
  زوج: ['evlilik', 'es', 'cift', 'evlenmek'],
  طلق: ['talak', 'bosanma', 'bosamak'],
  ربو: ['faiz', 'riba', 'tefecilik', 'artma', 'tepe'],
  زني: ['zina', 'fuhus'],
  خمر: ['icki', 'sarap', 'sarhosluk', 'ortu', 'basortusu'],
  يسر: ['kumar', 'meysir', 'kolaylik', 'kolay'],
  حرم: ['haram', 'yasak', 'dokunulmaz', 'harem', 'mahrum'],
  حلل: ['helal', 'serbest', 'cozmek', 'inmek'],
  غيب: ['gayb', 'giybet', 'gorunmeyen', 'dedikodu', 'gizli'],
  كبر: ['kibir', 'buyuklenme', 'ekber', 'kebir', 'buyuk'],
  حسد: ['haset', 'kiskanclik', 'cekememezlik'],
  بخل: ['cimrilik', 'cimri'],
  شحح: ['cimrilik', 'acgozluluk', 'hris'],
  سرف: ['israf', 'asirilik', 'savurganlik'],
  بذر: ['israf', 'sacip savurma'],
  أمم: ['ummet', 'topluluk', 'anne', 'imam', 'onder'],
  شهد: ['sehit', 'sehid', 'sahit', 'tanik', 'sehadet', 'taniklik'],
  وزن: ['mizan', 'terazi', 'olcu', 'tarti'],
  ركع: ['ruku', 'egilme'],
  قنت: ['kunut', 'itaat', 'baglilik'],
  سلم: ['islam', 'musluman', 'selam', 'selamet', 'baris', 'teslimiyet', 'esenlik'],
  حسن: ['ihsan', 'guzel', 'guzellik', 'iyilik', 'muhsin'],
  خلص: ['ihlas', 'samimiyet', 'halis', 'ictenlik', 'muhlis'],
  وكل: ['tevekkul', 'vekil', 'guvenme', 'dayanma'],
  وسوس: ['vesvese', 'fisilti', 'kuruntu'],
  عذب: ['azap', 'azab', 'ceza', 'iskence', 'tatli su'],
  غفر: ['magfiret', 'istigfar', 'gufran', 'bagislama', 'bagislanma', 'af', 'gafur'],
  عفو: ['af', 'affetme', 'bagislama', 'fazlalik'],
  صفح: ['af', 'hosgoru', 'aldırmama', 'yuz cevirme'],
  صلح: ['salih', 'islah', 'baris', 'iyilik', 'duzeltme', 'sulh'],
  فسق: ['fasik', 'fisk', 'yoldan cikma'],
  ظلم: ['zalim', 'zulum', 'haksizlik', 'karanlik'],
  حقق: ['hak', 'hakikat', 'gercek', 'dogru'],
  بطل: ['batil', 'bos', 'gecersiz', 'yalan'],
  عود: ['bayram', 'id', 'donus', 'geri donme'],
  جمع: ['cuma', 'toplama', 'toplanma', 'cemaat'],
  أذن: ['ezan', 'izin', 'kulak', 'duyuru', 'bildiri'],
  أله: ['allah', 'ilah', 'tanri', 'mabud'],
  ربب: ['rab', 'rabb', 'efendi', 'egitici', 'sahip'],
  أنس: ['insan', 'insanlik', 'nas', 'unsiyet'],
  بشر: ['insan', 'beser', 'mujde', 'mubessir'],
  ورث: ['miras', 'varis', 'mirasci'],
  سرق: ['hirsizlik', 'hirsiz', 'calmak'],
  قتل: ['savas', 'oldurme', 'kital', 'catisma'],
  حرب: ['savas', 'harp', 'mihrab'],
  موت: ['olum', 'olmek', 'olu', 'mevt'],
  حيي: ['hayat', 'yasam', 'dirilmek', 'diri', 'haya', 'utanma'],
  بعث: ['dirilis', 'dirilme', 'gonderme'],
  حبب: ['sevgi', 'sevmek', 'ask', 'tane', 'tohum'],
  ودد: ['sevgi', 'dostluk', 'muhabbet', 'vedud'],
  خوف: ['korku', 'korkmak', 'endise'],
  خشي: ['korku', 'saygi korkusu', 'urperti', 'hasyet'],
  رهب: ['korku', 'dehset', 'rahip', 'ruhban'],
  حزن: ['uzuntu', 'huzun', 'keder'],
  فرح: ['sevinc', 'sevinmek', 'simarma'],
  غضب: ['ofke', 'gazap', 'kizginlik'],
  كذب: ['yalan', 'yalanci', 'yalanlama'],
  خير: ['iyilik', 'hayir', 'hayirli', 'en iyi'],
  شرر: ['kotuluk', 'ser', 'kivilcim'],
  برر: ['iyilik', 'birr', 'kara', 'erdem'],
  طهر: ['temiz', 'temizlik', 'taharet', 'arinma'],
  غني: ['zengin', 'zenginlik', 'gani', 'ihtiyacsiz'],
  فقر: ['fakir', 'yoksul', 'yoksulluk', 'muhtac'],
  سكن: ['yoksul', 'miskin', 'huzur', 'sukut', 'ev', 'mesken', 'yerlesme'],
  يتم: ['yetim', 'oksuz'],
  علم: ['bilgi', 'ilim', 'bilmek', 'alim', 'alem', 'evren'],
  عرف: ['bilgi', 'tanima', 'maruf', 'irfan', 'araf'],
  حكم: ['hikmet', 'hukum', 'hakim', 'yargi', 'karar'],
  فكر: ['dusunmek', 'tefekkur', 'fikir', 'dusunce'],
  دبر: ['dusunmek', 'tedebbur', 'tedbir', 'arka', 'sonuc'],
  قرأ: ['kuran', 'okumak', 'kiraat', 'okuma'],
  تلو: ['okumak', 'tilavet', 'izlemek'],
  رأي: ['gormek', 'ruya', 'gorus', 'gosteris', 'riya'],
  بصر: ['gormek', 'basiret', 'goz', 'kavrayis'],
  سمع: ['duymak', 'isitmek', 'dinlemek', 'semi'],
  قول: ['soylemek', 'konusmak', 'soz', 'kavl'],
  كلم: ['konusmak', 'kelime', 'kelam', 'soz'],
  شمس: ['gunes', 'sems'],
  قمر: ['ay', 'kamer'],
  نجم: ['yildiz', 'necm'],
  كوكب: ['yildiz', 'gezegen', 'kevkeb'],
  سمو: ['gok', 'sema', 'isim', 'ad', 'yukseklik'],
  أرض: ['yer', 'yeryuzu', 'arz', 'toprak'],
  موه: ['su', 'ma'],
  ترب: ['toprak', 'turab'],
  طين: ['toprak', 'camur', 'balcik'],
  جبل: ['dag', 'cebel'],
  بحر: ['deniz', 'bahr'],
  ليل: ['gece', 'leyl'],
  نهر: ['gunduz', 'nehir', 'irmak', 'nehar'],
  ولد: ['cocuk', 'evlat', 'dogurmak', 'anne', 'baba', 'valide'],
  أبو: ['baba', 'ata', 'eb'],
  أخو: ['kardes', 'uhuvvet'],
  نسو: ['kadin', 'kadinlar', 'nisa'],
  رجل: ['erkek', 'adam', 'ayak', 'ricl'],
  عهد: ['soz', 'ahit', 'antlasma', 'sozlesme'],
  وعد: ['soz', 'vaat', 'vaad'],
  قسم: ['yemin', 'bolusum', 'paylasim', 'kasem'],
  حلف: ['yemin', 'ant'],
  مرض: ['hastalik', 'hasta', 'maraz'],
  شفي: ['sifa', 'iyilesme', 'iyilestirme'],
  نوم: ['uyku', 'uyumak'],
  حلم: ['ruya', 'hilm', 'yumusaklik', 'ergenlik'],
  مول: ['mal', 'para', 'servet', 'zenginlik'],
  ذهب: ['altin', 'gitmek', 'giderme'],
  فضض: ['gumus', 'dagilma'],
  حدد: ['demir', 'sinir', 'hudut', 'keskin'],
  شجر: ['agac', 'secer', 'cekisme'],
  ثمر: ['meyve', 'urun', 'semere'],
  سبل: ['yol', 'sebil', 'yontem'],
  صرط: ['yol', 'sirat', 'cadde'],
  طرق: ['yol', 'tarik', 'tarik yildizi'],
  بيت: ['ev', 'beyt', 'hane', 'kabe', 'geceleme'],
  قري: ['sehir', 'kent', 'koy', 'karye'],
  بلد: ['sehir', 'ulke', 'belde', 'memleket'],
  ختم: ['muhur', 'muhurleme', 'hatem', 'son'],
  طبع: ['muhur', 'muhurleme', 'damga'],
  فسر: ['tefsir', 'aciklama', 'yorum'],
  أول: ['tevil', 'ilk', 'once', 'yorum', 'sonuc'],
  عجب: ['mucize', 'sasmak', 'hayret'],
  أفك: ['iftira', 'ifk', 'yalan', 'carpik'],
  بهت: ['iftira', 'buhtan', 'saskina donme'],
  قذف: ['iftira', 'atmak', 'firlatmak'],
  همز: ['dedikodu', 'kinama', 'igneleyici'],
  لمز: ['dedikodu', 'kas goz', 'ayiplayici'],
  خضع: ['tevazu', 'boyun egme', 'alcalma'],
  خشع: ['husu', 'tevazu', 'saygi', 'urperti'],
  ذلل: ['tevazu', 'alcalma', 'zillet', 'boyun egme'],
  رجو: ['umut', 'umit', 'reca', 'beklenti'],
  يأس: ['umitsizlik', 'yeis'],
  قنط: ['umitsizlik', 'umit kesme'],
  رشد: ['rust', 'olgunluk', 'dogru yol', 'bilinc'],
  تجر: ['ticaret', 'alisveris'],
  بيع: ['ticaret', 'alisveris', 'biat', 'sozlesme'],
  فلك: ['gemi', 'yorunge', 'felek'],
  سفن: ['gemi', 'sefine'],
  عسل: ['bal'],
  لبن: ['sut'],
  زيت: ['zeytin', 'yag'],
  تين: ['incir'],
  نخل: ['hurma'],
  عنب: ['uzum'],
  مطر: ['yagmur'],
  غيث: ['yagmur', 'imdat', 'yardim'],
  سحر: ['sihir', 'buyu', 'seher'],
  كهف: ['magara', 'kehf'],
  نحل: ['ari', 'nahl'],
  نمل: ['karinca', 'neml'],
  عنكب: ['orumcek', 'ankebut'],
  بقر: ['inek', 'sigir', 'bakara'],
  فيل: ['fil'],
};

const CANONICAL_EVERYDAY_ALIASES = new Map<string, string[]>();
for (const [rawKey, aliases] of Object.entries(EVERYDAY_TURKISH_ROOT_ALIASES)) {
  const canon = canonicalArabicRoot(rawKey);
  if (!canon) continue;
  const existing = CANONICAL_EVERYDAY_ALIASES.get(canon);
  if (existing) {
    existing.push(...aliases);
  } else {
    CANONICAL_EVERYDAY_ALIASES.set(canon, [...aliases]);
  }
}

const QUERY_HELPER_WORDS = new Set([
  've',
  'ile',
  'veya',
  'ya',
  'da',
  'de',
  'ne',
  'nedir',
  'demek',
  'anlami',
  'koku',
  'kok',
  'etmek',
  'olmak',
  'kilmak',
  'yapmak',
  'vermek',
  'tutmak',
  'gostermek',
  'icin',
  'gibi',
  'kuran',
  'kuranda',
  'kurani',
]);

const ARABIC_CHAR_RE = /[\u0600-\u06FF]/;
const OTHER_ROOT_PAREN_RE = /\([\u0621-\u064A](?:-[\u0621-\u064A]){1,4}\)/;

/**
 * Converts a vocalized Buckwalter lemma from `quranic-corpus-morphology-0.4.txt`
 * (e.g. `masojid`, `jan~ap`, `zakaw`p`, `nafos`, `$ahiyd`, `{sotigofaAr`, `vawaAb`)
 * into clean, natural Turkish phonetic search variants (e.g. `mescid`, `mescit`,
 * `cennet`, `zekat`, `nefs`, `nefis`, `sehid`, `sehit`, `istigfar`, `sevab`, `sevap`).
 */
export function buckwalterLemmaToTurkishVariants(rawLemma: string): string[] {
  if (!rawLemma) return [];
  // Strip numeric disambiguation suffix like `ma`lik2`
  let lem = rawLemma.trim().replace(/\d+$/, '');
  if (!lem) return [];

  // Strip definite prefix `{lo` / `Alo`
  lem = lem.replace(/^[{A]lo/, '');

  // Strip common Arabic regular plural suffixes on lemmas so singular Turkish forms match
  // e.g. `muna`fiquwn` -> `muna`fiq`, `mut~aqiyn` -> `mut~aqi`, `ka`firuwn` -> `ka`fir`
  const stemCandidates = new Set<string>([lem]);
  if (lem.endsWith('uwn') && lem.length > 5) {
    stemCandidates.add(lem.slice(0, -3));
  } else if (lem.endsWith('iyn') && lem.length > 5) {
    stemCandidates.add(lem.slice(0, -3));
  } else if (lem.endsWith('a`t') && lem.length > 5) {
    stemCandidates.add(lem.slice(0, -3));
    stemCandidates.add(lem.slice(0, -3) + 'ap');
  } else if (lem.endsWith('aAt') && lem.length > 5) {
    stemCandidates.add(lem.slice(0, -3));
    stemCandidates.add(lem.slice(0, -3) + 'ap');
  }

  const results = new Set<string>();

  for (const cand of stemCandidates) {
    const base = transliterateBuckwalterCore(cand);
    if (!base || base.length < 2) continue;

    const expanded = expandTurkishPhoneticVariants(base);
    for (const v of expanded) {
      if (v.length >= 2) results.add(v);
    }
  }

  return [...results];
}

function transliterateBuckwalterCore(input: string): string {
  // Handle special Quranic orthography: `aw`p` / `awap` (e.g., Salaw`p -> salat, zakaw`p -> zekat)
  let s = input
    .replace(/aw`p$/g, 'at')
    .replace(/aY`p$/g, 'at')
    .replace(/aY`$/g, 'a')
    .replace(/aY$/g, 'a')
    .replace(/FY$/g, 'a')
    .replace(/uwo/g, 'u')
    .replace(/uw/g, 'u')
    .replace(/iyo/g, 'i')
    .replace(/iy/g, 'i')
    .replace(/iY~/g, 'i')
    .replace(/iY/g, 'i')
    .replace(/aA/g, 'a')
    .replace(/a`/g, 'a')
    .replace(/`a/g, 'a')
    .replace(/`/g, 'a');

  // Remove non-phonetic Quranic annotation symbols (`^`, `[`, `]`, `_`, `#`, `@`, `:`, `;`, `,`, `.`)
  s = s.replace(/[\^\[\]_#@:;,.\-]/g, '');

  // Expand shadda `~` by doubling the previous consonant (except initial shadda after elided Al-)
  let unshadda = '';
  for (let i = 0; i < s.length; i += 1) {
    const ch = s[i];
    if (ch === '~') {
      if (unshadda.length > 0 && i > 1) {
        unshadda += unshadda[unshadda.length - 1];
      }
    } else {
      unshadda += ch;
    }
  }

  // Handle initial hamzat al-wasl `{` -> `i` (e.g. `{sotigofaAr` -> `istigfar`, `{t~aqaY` -> `ittaka`)
  if (unshadda.startsWith('{')) {
    unshadda = 'i' + unshadda.slice(1);
  }

  let out = '';
  for (let i = 0; i < unshadda.length; i += 1) {
    const ch = unshadda[i];
    const next = unshadda[i + 1] ?? '';
    switch (ch) {
      case 'o':
        // Sukun — no vowel
        break;
      case 'a':
      case 'u':
      case 'i':
        out += ch;
        break;
      case 'F':
      case 'N':
      case 'K':
        // Tanwin — drop on lemma
        break;
      case 'A':
        // Alif: silent at start before vowel, otherwise long `a` (avoid `aa`)
        if (i > 0 && out[out.length - 1] !== 'a') out += 'a';
        break;
      case '>':
      case '<':
      case "'":
      case '&':
      case '}':
      case '{':
        // Hamza — silent in Turkish spelling (e.g. mu&omin -> mumin, >anfaq -> anfak/infak)
        break;
      case 'b':
        out += 'b';
        break;
      case 't':
      case 'T':
        out += 't';
        break;
      case 'p':
        // Ta marbuta -> mark with `T` sentinel for expansion into both `-t` and `-e/-a`
        out += 'P';
        break;
      case 'v':
      case 's':
      case 'S':
      case '$':
        out += 's';
        break;
      case 'j':
        out += 'c';
        break;
      case 'H':
      case 'x':
      case 'h':
        out += 'h';
        break;
      case 'd':
      case 'D':
        out += 'd';
        break;
      case '*':
      case 'z':
      case 'Z':
        out += 'z';
        break;
      case 'r':
        out += 'r';
        break;
      case 'E':
        // Ayn — silent in Turkish normalized search (`Ea*aAb` -> `azab`, `Eilom` -> `ilim`)
        break;
      case 'g':
        out += 'g';
        break;
      case 'f':
        out += 'f';
        break;
      case 'q':
      case 'k':
        out += 'k';
        break;
      case 'l':
        out += 'l';
        break;
      case 'm':
        out += 'm';
        break;
      case 'n':
        out += 'n';
        break;
      case 'w':
        // `w` as consonant -> `v` (unless preceded by `u` and not followed by vowel)
        if (out.endsWith('u') && !/[aui]/.test(next)) {
          // already long u
        } else {
          out += 'v';
        }
        break;
      case 'y':
      case 'Y':
        if (out.endsWith('i') && !/[aui]/.test(next)) {
          // already long i
        } else {
          out += 'y';
        }
        break;
      default:
        if (/[a-z]/.test(ch)) out += ch;
        break;
    }
  }

  return out.replace(/([a-z])\1{2,}/g, '$1$1');
}

const CONSONANT_RE = /[bcdfghklmnprstvyz]/;

function expandTurkishPhoneticVariants(base: string): string[] {
  const seeds = new Set<string>();

  // 1. Expand Ta Marbuta sentinel `P` into both `-t` (`cennet`, `rahmet`) and empty (`cenne`, `tevbe`, `secde`)
  if (base.endsWith('P')) {
    const stem = base.slice(0, -1);
    seeds.add(stem + 't');
    seeds.add(stem);
  } else {
    seeds.add(base);
  }

  // 2. Also add deduped-geminate variant (`cennet` + `cenet`, `kefaret` + `keffaret`, `hac` + `hacc`)
  for (const s of [...seeds]) {
    const dedup = s.replace(/([bcdfghklmnprstvyz])\1/g, '$1');
    if (dedup !== s) seeds.add(dedup);
  }

  // 3. Turkish front-vowel harmony variants (`a` -> `e`, e.g. `malak` -> `melek`, `mascid` -> `mescid`,
  //    `cannat` -> `cennet`, `zakat` -> `zekat`, `tavba` -> `tevbe`, `savaab` -> `sevab`, `rasul` -> `resul`,
  //    `nabi` -> `nebi`, `sacid` / `secede`, `tasbih` -> `tesbih`)
  for (const s of [...seeds]) {
    if (s.includes('a')) {
      // All `a` -> `e` (handles `malak`->`melek`, `cannat`->`cennet`, `tavba`->`tevbe`, `nafs`->`nefs`, `sacada`->`secede`)
      seeds.add(s.replace(/a/g, 'e'));
      // First `a` -> `e` (handles `zakat`->`zekat`, `savab`->`sevab`, `sahid`->`sehid`, `rasul`->`resul`, `mascid`->`mescid`, `tasbih`->`tesbih`, `rahman`? keep both)
      seeds.add(s.replace('a', 'e'));
      // Last `a` -> `e` (handles `rahmat`->`rahmet`, `magfirat`->`magfiret`, `dalalat`->`dalalet`, `kiyamet`)
      const lastIdx = s.lastIndexOf('a');
      if (lastIdx >= 0) {
        seeds.add(s.slice(0, lastIdx) + 'e' + s.slice(lastIdx + 1));
      }
      // First + last `a` -> `e` (handles `sahadat` -> `sehadet`, `salavat` -> `selavet`, `kafarat` -> `kefaret`, `barakat` -> `bereket`, `risalat` -> `risalet`, `fazilat` -> `fazilet`)
      const firstIdx = s.indexOf('a');
      if (firstIdx >= 0 && lastIdx > firstIdx) {
        seeds.add(
          s.slice(0, firstIdx) + 'e' + s.slice(firstIdx + 1, lastIdx) + 'e' + s.slice(lastIdx + 1)
        );
      }
    }
    // `av` -> `ov` (Turkish `tevbe` / `tövbe` -> `tovbe`)
    if (s.includes('av') || s.includes('ev')) {
      seeds.add(s.replace(/([ae])v/g, 'ov'));
    }
  }

  // 4. Turkish final consonant cluster epenthesis (`CC#` -> `CiC` / `CuC` / `CeC`)
  //    e.g. `nefs` -> `nefis`/`nefes`, `sabr` -> `sabir`, `zikr` -> `zikir`, `kufr` -> `kufur`,
  //    `sukr` -> `sukur`, `zulm` -> `zulum`, `ilm` -> `ilim`, `akl` -> `akil`, `rizk` -> `rizik`, `kadr` -> `kadir`/`kader`
  for (const s of [...seeds]) {
    if (s.length >= 3) {
      const c1 = s[s.length - 2];
      const c2 = s[s.length - 1];
      if (CONSONANT_RE.test(c1) && CONSONANT_RE.test(c2) && c1 !== c2) {
        const prefix = s.slice(0, -1);
        const vowel = /[u]/.test(s) ? 'u' : 'i';
        seeds.add(`${prefix}${vowel}${c2}`);
        if (vowel === 'i') {
          seeds.add(`${prefix}e${c2}`);
        }
      }
    }
  }

  // 5. Turkish final devoicing (`-d` -> `-t`, `-b` -> `-p`)
  //    e.g. `mescid` -> `mescit`, `sehid` -> `sehit`, `sevab` -> `sevap`, `kalb` -> `kalp`, `azab` -> `azap`
  for (const s of [...seeds]) {
    if (s.endsWith('d')) {
      seeds.add(s.slice(0, -1) + 't');
    } else if (s.endsWith('b')) {
      seeds.add(s.slice(0, -1) + 'p');
    }
  }

  // 6. Arabic 3-consonant Form I past-tense `C1aC2aC3a` -> `C1eC2C3e` verbal noun (`sajada` -> `secede` -> `secde`!)
  for (const s of [...seeds]) {
    const m = s.match(/^([bcdfghklmnprstvyz])e([bcdfghklmnprstvyz])e([bcdfghklmnprstvyz])e$/);
    if (m) {
      seeds.add(`${m[1]}e${m[2]}${m[3]}e`);
    }
  }

  return [...seeds];
}

/**
 * Lightweight Turkish suffix stemmer for search queries so inflected queries
 * like `secdeye`, `secdede`, `namazi`, `kafirler`, `cennete`, `sabretmek`
 * resolve to their base word (`secde`, `namaz`, `kafir`, `cennet`, `sabr`).
 */
export function generateTurkishQueryStems(token: string): string[] {
  const stems = new Set<string>([token]);

  // Final devoicing reversal (`mescit` <-> `mescid`, `sevap` <-> `sevab`, `kalp` <-> `kalb`, `sehit` <-> `sehid`)
  if (token.length >= 4) {
    if (token.endsWith('t')) stems.add(token.slice(0, -1) + 'd');
    if (token.endsWith('p')) stems.add(token.slice(0, -1) + 'b');
    if (token.endsWith('d')) stems.add(token.slice(0, -1) + 't');
    if (token.endsWith('b')) stems.add(token.slice(0, -1) + 'p');
  }

  if (token.length < 5) return [...stems];

  // Unambiguous multi-letter Turkish suffixes (safe down to 3-char stems like `ruhlar` -> `ruh`)
  const longSuffixes = [
    'etmek',
    'olmak',
    'lerde',
    'larda',
    'lerden',
    'lardan',
    'leri',
    'lari',
    'lere',
    'lara',
    'ler',
    'lar',
    'deki',
    'daki',
    'den',
    'dan',
    'ten',
    'tan',
    'nin',
    'nun',
    'lik',
    'luk',
    'siz',
    'suz',
    'mek',
    'mak',
  ];

  // Short 1-2 letter suffixes require >= 4-char remaining stem so base words like `secde` never become `sec`
  const shortSuffixes = [
    'ye',
    'ya',
    'yi',
    'yu',
    'de',
    'da',
    'te',
    'ta',
    'si',
    'su',
    'in',
    'un',
    'im',
    'um',
    'li',
    'lu',
    'ci',
    'cu',
    'i',
    'u',
    'e',
    'a',
  ];

  const applySuffixList = (list: string[], minStemLen: number) => {
    for (const suf of list) {
      if (token.endsWith(suf) && token.length - suf.length >= minStemLen) {
        const cut = token.slice(0, -suf.length);
        stems.add(cut);
        // Turkish consonant softening reversal (`kitabi` -> `kitap`, `mescidi` -> `mescit`)
        if (cut.endsWith('b')) stems.add(cut.slice(0, -1) + 'p');
        if (cut.endsWith('d')) stems.add(cut.slice(0, -1) + 't');
      }
    }
  };

  applySuffixList(longSuffixes, 3);
  applySuffixList(shortSuffixes, 4);

  return [...stems];
}

export interface RootSearchDocument {
  summary: RootSummary;
  rootArabicCompact: string;
  rootLatinCompact: string;
  buckwalterLower: string;
  slugNorm: string;
  conceptFirstWord: string;
  conceptHead: string;
  conceptHeadWords: Set<string>;
  conceptGloss: string;
  conceptGlossWords: Set<string>;
  curatedTerms: Set<string>;
  primaryTerms: Set<string>;
  secondaryTerms: Set<string>;
  displayAliases: string[];
  arabicWords: Set<string>;
  tierCText: string;
  tierCWords: Set<string>;
  tierDText: string;
  tierDWords: Set<string>;
}

export interface BuildRootSearchDocInput {
  summary: RootSummary;
  rawLocked?: Record<string, unknown>;
  buckwalter?: string;
  specKeywords?: string[];
  stageConceptLabel?: string;
  stageRationale?: string;
  morphologyLemmas?: Iterable<string>;
  glossary?: PhraseGlossaryData | null;
}

function tokenizeNormalized(text: string): Set<string> {
  const set = new Set<string>();
  if (!text) return set;
  for (const tok of text.split(' ')) {
    if (tok.length >= 2) set.add(tok);
  }
  return set;
}

function splitHeadAndGloss(label: string): { head: string; gloss: string } {
  const parenIdx = label.indexOf('(');
  if (parenIdx > 0) {
    return {
      head: label.slice(0, parenIdx).trim(),
      gloss: label.slice(parenIdx + 1).trim(),
    };
  }
  return { head: label.trim(), gloss: '' };
}

function extractParentheticalTerms(label: string): string[] {
  const out: string[] = [];
  const matches = label.match(/\(([^)]+)\)/g);
  if (!matches) return out;
  for (const m of matches) {
    const inner = m.slice(1, -1);
    for (const part of inner.split(/[/,;·—–|]+/)) {
      const clean = normalizeSearchText(part);
      if (clean && !ARABIC_CHAR_RE.test(clean) && clean.split(' ').length <= 3) {
        out.push(clean);
      }
    }
  }
  return out;
}

function extractArabicWordsFromString(text: string): string[] {
  if (!text || !ARABIC_CHAR_RE.test(text)) return [];
  const stripped = stripTashkeel(text);
  const matches = stripped.match(/[\u0621-\u064A]{2,}/g) ?? [];
  const out: string[] = [];
  for (const m of matches) {
    const norm = normalizeSearchText(m);
    if (norm.length >= 2) {
      out.push(norm);
      if (norm.startsWith('ال') && norm.length >= 4) {
        out.push(norm.slice(2));
      }
    }
  }
  return out;
}

/**
 * Builds an in-memory multi-tier search document for a single root, aggregating:
 * - Identity (Arabic root, Latin root, Buckwalter, concept title head vs parenthetical gloss)
 * - Primary direct terms (transliterated Quranic lemmas, phrase_glossary avoid/special_terms, curated everyday Turkish aliases)
 * - Secondary terms (spec keywords, derivative parenthetical terms)
 * - Core meaning (unified_core_mechanism, physical_core, turkish_translation_protocol, derivative meanings)
 * - Extended notes (grammar, dictionary_arbitration, same_ayah_furuk, anti_distortion, anchor_ayahs)
 * Intentionally excludes `mesani_opposite` so opposite roots do not pollute search results.
 */
export function buildRootSearchDocument(input: BuildRootSearchDocInput): RootSearchDocument {
  const { summary, rawLocked } = input;
  const rootArabicCompact = canonicalArabicRoot(summary.root);
  const rootLatinCompact = normalizeSearchText(summary.root_latin).replace(/\s+/g, '');
  const buckwalterLower = (input.buckwalter ?? '').trim().toLowerCase();
  const slugNorm = normalizeSearchText(summary.slug);

  // Split BOTH concept_name and stageConceptLabel at `(` so parenthetical glosses never inflate conceptHead
  const mainSplit = splitHeadAndGloss(summary.concept_name);
  const stageSplit = splitHeadAndGloss(input.stageConceptLabel ?? '');

  const conceptHead = normalizeSearchText(`${mainSplit.head} ${stageSplit.head}`);
  const conceptGloss = normalizeSearchText(`${mainSplit.gloss} ${stageSplit.gloss}`);
  const conceptHeadWords = tokenizeNormalized(conceptHead);
  const conceptGlossWords = tokenizeNormalized(conceptGloss);
  const conceptFirstWord = normalizeSearchText(mainSplit.head).split(' ')[0] ?? '';

  const curatedTerms = new Set<string>();
  const primaryTerms = new Set<string>();
  const secondaryTerms = new Set<string>();
  const displayAliasSet = new Set<string>();
  const arabicWords = new Set<string>();

  const addTermTo = (target: Set<string>, raw: string, display?: string) => {
    const norm = normalizeSearchText(raw);
    if (!norm) return;
    target.add(norm);
    // Only split short 1-2 word aliases into individual tokens so prose doesn't pollute exact terms
    const parts = norm.split(' ');
    if (parts.length <= 2) {
      for (const tok of parts) {
        if (tok.length >= 2) target.add(tok);
      }
    }
    if (display) {
      const cleanDisp = display.trim();
      if (cleanDisp && cleanDisp.length <= 28) displayAliasSet.add(cleanDisp);
    }
  };

  // 1. Curated everyday Turkish aliases for this root (Primary + Curated tie-break)
  const curated = CANONICAL_EVERYDAY_ALIASES.get(rootArabicCompact);
  if (curated) {
    for (const alias of curated) {
      addTermTo(curatedTerms, alias);
      addTermTo(primaryTerms, alias, alias);
    }
  }

  // 2. Transliterated Quranic lemmas from morphology corpus (Primary — covers all 1,642 roots automatically!)
  if (input.morphologyLemmas) {
    for (const lem of input.morphologyLemmas) {
      for (const variant of buckwalterLemmaToTurkishVariants(lem)) {
        primaryTerms.add(variant);
      }
    }
  }

  // 3. Spec keywords (Secondary — helpful related terms, lower weight than root's own primary terms)
  if (input.specKeywords) {
    for (const kw of input.specKeywords) {
      addTermTo(secondaryTerms, kw);
    }
  }

  // 4. Derivatives (Arabic words -> arabicWords; parenthetical labels -> secondaryTerms; meanings -> Tier C)
  const derivList = normalizeDerivatives(rawLocked?.derivatives);
  const derivMeaningParts: string[] = [];
  for (const d of derivList) {
    for (const aw of extractArabicWordsFromString(d.form)) {
      arabicWords.add(aw);
    }
    for (const pt of extractParentheticalTerms(d.form)) {
      // Skip technical grammar tags like "Form I", "32 gecis", "tekil disil isim"
      if (
        !/^(form|bab|fiil|isim|sifat|masdar|gecis|tekil|cogul|ikil|disil|eril|etken|edilgen|\d+)/.test(
          pt
        )
      ) {
        addTermTo(secondaryTerms, pt);
      }
    }
    if (d.meaning) derivMeaningParts.push(d.meaning);
  }

  // 5. morphology_and_rasm.rasm_examples -> Arabic words
  const morphRasm = (rawLocked?.morphology_and_rasm ?? {}) as { rasm_examples?: unknown };
  if (Array.isArray(morphRasm.rasm_examples)) {
    for (const ex of morphRasm.rasm_examples) {
      for (const aw of extractArabicWordsFromString(String(ex))) {
        arabicWords.add(aw);
      }
    }
  }

  // 6. Phrase Glossary (canonical_turkish -> Tier C; avoid & special_terms -> Primary)
  const glossaryCanonicalParts: string[] = [];
  if (input.glossary) {
    const matchingRule = input.glossary.roots.find(
      (r) => canonicalArabicRoot(r.root) === rootArabicCompact
    );
    if (matchingRule) {
      for (const ct of matchingRule.canonical_turkish) {
        glossaryCanonicalParts.push(ct);
        for (const aw of extractArabicWordsFromString(ct)) arabicWords.add(aw);
      }
      for (const av of matchingRule.avoid) {
        // Skip avoid entries that explicitly belong to a DIFFERENT Arabic root, e.g. `şefkat (ش-ف-ق)`
        if (OTHER_ROOT_PAREN_RE.test(av)) continue;
        const cleanAv = av.replace(/\([^)]*\)/g, '').trim();
        if (cleanAv && cleanAv.split(/\s+/).length <= 3) {
          addTermTo(curatedTerms, cleanAv);
          addTermTo(primaryTerms, cleanAv, cleanAv);
        }
      }
    }
    for (const st of input.glossary.special_terms) {
      if (canonicalArabicRoot(st.root) === rootArabicCompact) {
        addTermTo(curatedTerms, st.term);
        addTermTo(primaryTerms, st.term, st.term);
        for (const aw of extractArabicWordsFromString(st.arabic)) arabicWords.add(aw);
      }
    }
  }

  // 7. Tier C: Core meaning & turkish_translation_protocol
  const trProtocol = (rawLocked?.turkish_translation_protocol ?? {}) as {
    primary?: unknown;
    contextual_variants?: unknown;
  };
  const trProtocolParts: string[] = [];
  if (typeof trProtocol.primary === 'string' && trProtocol.primary.trim()) {
    trProtocolParts.push(trProtocol.primary.trim());
    for (const aw of extractArabicWordsFromString(trProtocol.primary)) arabicWords.add(aw);
  }
  if (Array.isArray(trProtocol.contextual_variants)) {
    for (const v of trProtocol.contextual_variants) {
      const s = String(v);
      trProtocolParts.push(s);
      for (const aw of extractArabicWordsFromString(s)) arabicWords.add(aw);
    }
  }

  const tierCText = normalizeSearchText(
    [
      summary.unified_core_mechanism,
      summary.physical_core,
      ...trProtocolParts,
      ...derivMeaningParts,
      ...glossaryCanonicalParts,
    ].join(' ')
  );
  const tierCWords = tokenizeNormalized(tierCText);

  // 8. Tier D: Extended linguistic notes (excluding mesani_opposite!)
  const dictArb = (rawLocked?.dictionary_arbitration ?? {}) as Record<string, unknown>;
  const dictParts = Object.values(dictArb).filter(
    (v): v is string => typeof v === 'string' && v.trim().length > 0
  );

  const grammarParts = normalizeGrammarRules(rawLocked?.grammar_and_branch_rules).map(
    (g) => `${g.label} ${g.detail}`
  );

  const furuk = (rawLocked?.same_ayah_furuk ?? {}) as {
    paired_concepts?: unknown;
    mechanical_difference?: unknown;
    term_comparisons?: unknown;
  };
  const furukParts: string[] = [];
  if (Array.isArray(furuk.paired_concepts)) {
    furukParts.push(furuk.paired_concepts.map(String).join(' '));
  }
  if (typeof furuk.mechanical_difference === 'string') {
    furukParts.push(furuk.mechanical_difference);
  }
  if (furuk.term_comparisons && typeof furuk.term_comparisons === 'object') {
    for (const [k, v] of Object.entries(furuk.term_comparisons as Record<string, unknown>)) {
      furukParts.push(`${k} ${String(v ?? '')}`);
    }
  }

  const antiDistortion = Array.isArray(rawLocked?.anti_distortion_and_tabula_rasa)
    ? (rawLocked?.anti_distortion_and_tabula_rasa as unknown[]).map(String)
    : typeof rawLocked?.anti_distortion_and_tabula_rasa === 'string'
      ? [rawLocked.anti_distortion_and_tabula_rasa]
      : [];

  const anchorAyahs = Array.isArray(rawLocked?.anchor_ayahs)
    ? (rawLocked?.anchor_ayahs as unknown[]).map(String)
    : [];

  const tierDText = normalizeSearchText(
    [
      ...grammarParts,
      ...dictParts,
      ...furukParts,
      ...antiDistortion,
      ...anchorAyahs,
      input.stageRationale ?? '',
    ].join(' ')
  );
  const tierDWords = tokenizeNormalized(tierDText);

  return {
    summary,
    rootArabicCompact,
    rootLatinCompact,
    buckwalterLower,
    slugNorm,
    conceptFirstWord,
    conceptHead,
    conceptHeadWords,
    conceptGloss,
    conceptGlossWords,
    curatedTerms,
    primaryTerms,
    secondaryTerms,
    displayAliases: [...displayAliasSet],
    arabicWords,
    tierCText,
    tierCWords,
    tierDText,
    tierDWords,
  };
}

function hasPrefixInSet(set: Set<string>, prefix: string): boolean {
  if (prefix.length < 2) return false;
  for (const word of set) {
    if (word.startsWith(prefix)) return true;
  }
  return false;
}

function scoreSingleToken(
  doc: RootSearchDocument,
  token: string,
  rawQueryIsArabic: boolean
): { score: number; matchedAlias?: string } {
  if (!token) return { score: 0 };

  // Arabic token checks
  if (rawQueryIsArabic || ARABIC_CHAR_RE.test(token)) {
    const compactAr = canonicalArabicRoot(token);
    if (compactAr && doc.rootArabicCompact === compactAr) {
      return { score: 1300 };
    }
    if (doc.arabicWords.has(token) || (compactAr && doc.arabicWords.has(compactAr))) {
      return { score: 920 };
    }
    if (compactAr && compactAr.length >= 2 && doc.rootArabicCompact.includes(compactAr)) {
      return { score: 740 };
    }
    if (token.length >= 2) {
      for (const aw of doc.arabicWords) {
        if (aw.includes(token)) return { score: 420 };
      }
    }
    if (doc.tierCText.includes(token)) return { score: 220 };
    if (doc.tierDText.includes(token)) return { score: 90 };
    return { score: 0 };
  }

  // Exact Latin root code or Buckwalter match (`scd`, `kfr`, `sjd`, `skr`)
  if (token === doc.rootLatinCompact || (doc.buckwalterLower && token === doc.buckwalterLower)) {
    return { score: 1250 };
  }

  let bestScore = 0;
  let matchedAlias: string | undefined;

  const updateBest = (score: number, alias?: string) => {
    if (score > bestScore) {
      bestScore = score;
      matchedAlias = alias;
    }
  };

  // 1. Primary concept title headword (before parentheses)
  if (doc.conceptFirstWord && token === doc.conceptFirstWord) {
    updateBest(1120);
  } else if (doc.conceptHeadWords.has(token)) {
    updateBest(1040);
  }

  // 2. Primary direct terms (transliterated Quranic lemmas, curated everyday aliases, glossary avoid/special_terms)
  if (doc.curatedTerms.has(token)) {
    updateBest(1015, token);
  } else if (doc.primaryTerms.has(token)) {
    updateBest(980, token);
  }

  // 3. Turkish stems / final-devoicing variants on primary headwords & primary terms
  const stems = generateTurkishQueryStems(token);
  for (const st of stems) {
    if (st === token) continue;
    if (doc.conceptFirstWord && st === doc.conceptFirstWord) {
      updateBest(960);
    } else if (doc.conceptHeadWords.has(st)) {
      updateBest(910);
    } else if (doc.primaryTerms.has(st)) {
      updateBest(880, st);
    }
  }

  // 4. Secondary direct terms (spec keywords, derivative parenthetical labels) & conceptGloss
  if (doc.conceptGlossWords.has(token)) {
    updateBest(650);
  }
  if (doc.secondaryTerms.has(token)) {
    updateBest(620, token);
  }
  for (const st of stems) {
    if (st === token) continue;
    if (doc.conceptGlossWords.has(st)) {
      updateBest(580);
    } else if (doc.secondaryTerms.has(st)) {
      updateBest(560, st);
    }
  }

  // 5. Prefix match in conceptHead or primaryTerms (supports live typing `secd`, `nam`, `suku`)
  if (token.length >= 3) {
    if (doc.conceptFirstWord && doc.conceptFirstWord.startsWith(token)) {
      updateBest(560);
    } else if (hasPrefixInSet(doc.conceptHeadWords, token)) {
      updateBest(540);
    } else if (hasPrefixInSet(doc.primaryTerms, token)) {
      updateBest(520);
    } else if (hasPrefixInSet(doc.conceptGlossWords, token)) {
      updateBest(460);
    } else if (hasPrefixInSet(doc.secondaryTerms, token)) {
      updateBest(430);
    }
  }

  // Prefix match on Latin root code (`sc` -> `scd`)
  if (token.length >= 2 && doc.rootLatinCompact.startsWith(token)) {
    updateBest(500);
  }

  // 6. Tier C: Core mechanism, physical core, translation protocol, derivative meanings
  if (doc.tierCWords.has(token)) {
    updateBest(360);
  } else {
    let matchedStemInC = false;
    for (const st of stems) {
      if (st !== token && doc.tierCWords.has(st)) {
        updateBest(320);
        matchedStemInC = true;
        break;
      }
    }
    if (!matchedStemInC && token.length >= 3) {
      if (hasPrefixInSet(doc.tierCWords, token)) {
        updateBest(260);
      } else if (doc.tierCText.includes(token)) {
        updateBest(200);
      }
    }
  }

  // 7. Tier D: Grammar, dictionary arbitration, same-ayah furuk, anti-distortion, anchor ayahs
  if (doc.tierDWords.has(token)) {
    updateBest(130);
  } else {
    let matchedStemInD = false;
    for (const st of stems) {
      if (st !== token && doc.tierDWords.has(st)) {
        updateBest(110);
        matchedStemInD = true;
        break;
      }
    }
    if (!matchedStemInD && token.length >= 3) {
      if (hasPrefixInSet(doc.tierDWords, token)) {
        updateBest(95);
      } else if (doc.tierDText.includes(token)) {
        updateBest(70);
      }
    }
  }

  // Confirmation bonus when a root matches BOTH a primary signal AND its core/extended text
  if (bestScore >= 880 && (doc.tierCWords.has(token) || doc.tierDWords.has(token))) {
    bestScore += 45;
  }

  return { score: bestScore, matchedAlias };
}

/**
 * Scores a single RootSearchDocument against a raw user query.
 * Returns `0` if the document does not match.
 */
export function scoreRootDocument(
  doc: RootSearchDocument,
  rawQuery: string
): { score: number; matchHint?: string } {
  const qNorm = normalizeSearchText(rawQuery);
  if (!qNorm) return { score: 1 };

  const qCompact = qNorm.replace(/\s+/g, '');
  const qArabicCompact = canonicalArabicRoot(rawQuery);
  const queryHasArabic = ARABIC_CHAR_RE.test(rawQuery);

  // Fast exact full-query identity matches (e.g. `س-ج-د`, `سجد`, `S-C-D`, `scd`, `sjd`)
  if (queryHasArabic && qArabicCompact && doc.rootArabicCompact === qArabicCompact) {
    return { score: 1600 };
  }
  if (
    !queryHasArabic &&
    (qCompact === doc.rootLatinCompact || (doc.buckwalterLower && qCompact === doc.buckwalterLower))
  ) {
    return { score: 1550 };
  }

  // Exact full phrase bonus (only primary title & primaryTerms get the top phrase bonus)
  let phraseBonus = 0;
  let hintCandidate: string | undefined;
  if (doc.conceptFirstWord && qNorm === doc.conceptFirstWord) {
    phraseBonus += 380;
  } else if (doc.primaryTerms.has(qNorm)) {
    phraseBonus += 340;
    hintCandidate = qNorm;
  } else if (doc.conceptHead.includes(qNorm) && qNorm.length >= 3) {
    phraseBonus += 240;
  } else if (doc.conceptGloss.includes(qNorm) && qNorm.length >= 3) {
    phraseBonus += 130;
  } else if (doc.tierCText.includes(qNorm) && qNorm.length >= 4) {
    phraseBonus += 80;
  }

  const rawTokens = qNorm.split(' ').filter(Boolean);
  const meaningfulTokens = rawTokens.filter((t) => !QUERY_HELPER_WORDS.has(t));
  const tokens = meaningfulTokens.length > 0 ? meaningfulTokens : rawTokens;

  let totalScore = 0;
  for (const tok of tokens) {
    const res = scoreSingleToken(doc, tok, queryHasArabic);
    if (res.score === 0) {
      // Allow compact root match for spaced letters like `s c d` or `ك ف ر`
      if (
        tokens.length >= 2 &&
        tokens.every((t) => t.length === 1) &&
        ((queryHasArabic && qArabicCompact === doc.rootArabicCompact) ||
          (!queryHasArabic && qCompact === doc.rootLatinCompact))
      ) {
        return { score: 1500 };
      }
      return { score: 0 };
    }
    totalScore += res.score;
    if (!hintCandidate && res.matchedAlias) {
      hintCandidate = res.matchedAlias;
    }
  }

  const finalScore = Math.round(totalScore / tokens.length) + phraseBonus;

  // Build a subtle match hint ONLY when the match came from a related term/derivative
  // not already literally shown in concept_name, root, or root_latin
  let matchHint: string | undefined;
  if (hintCandidate) {
    const visibleText = normalizeSearchText(
      `${doc.summary.root} ${doc.summary.root_latin} ${doc.summary.concept_name}`
    );
    if (!visibleText.includes(hintCandidate)) {
      const pretty =
        doc.displayAliases.find((a) => normalizeSearchText(a) === hintCandidate) ??
        rawQuery.trim().toLocaleLowerCase('tr-TR');
      if (pretty && pretty.length <= 32) {
        matchHint = pretty;
      }
    }
  }

  return { score: finalScore, matchHint };
}

/**
 * Searches, scores, filters by stage, and sorts RootSearchDocuments.
 * When `query` is non-empty and `sortBy === 'rank'` (default), ranks by relevance score DESC first,
 * breaking ties by Quranic rank ASC and total occurrences DESC so the most relevant root is always #1.
 */
export function searchAndSortRootDocs(
  docs: RootSearchDocument[],
  query: string,
  stageId: string,
  sortBy: RootSortKey
): RootSummary[] {
  const hasQuery = normalizeSearchText(query).length > 0;
  const matched: Array<{ summary: RootSummary; score: number }> = [];

  for (const doc of docs) {
    if (stageId && stageId !== 'all' && doc.summary.stage_id !== stageId) {
      continue;
    }
    if (!hasQuery) {
      matched.push({ summary: doc.summary, score: 0 });
      continue;
    }
    const { score, matchHint } = scoreRootDocument(doc, query);
    if (score > 0) {
      matched.push({
        summary: matchHint ? { ...doc.summary, match_hint: matchHint } : doc.summary,
        score,
      });
    }
  }

  matched.sort((a, b) => {
    if (hasQuery && sortBy === 'rank') {
      return (
        b.score - a.score ||
        a.summary.rank - b.summary.rank ||
        b.summary.total_occurrences - a.summary.total_occurrences
      );
    }
    if (sortBy === 'frequency') {
      return (
        b.summary.total_occurrences - a.summary.total_occurrences ||
        b.score - a.score ||
        a.summary.rank - b.summary.rank
      );
    }
    if (sortBy === 'ayahs') {
      return (
        b.summary.unique_ayahs_count - a.summary.unique_ayahs_count ||
        b.score - a.score ||
        a.summary.rank - b.summary.rank
      );
    }
    if (sortBy === 'alpha') {
      return a.summary.concept_name.localeCompare(b.summary.concept_name, 'tr');
    }
    return a.summary.rank - b.summary.rank || b.summary.total_occurrences - a.summary.total_occurrences;
  });

  return matched.map((m) => m.summary);
}
