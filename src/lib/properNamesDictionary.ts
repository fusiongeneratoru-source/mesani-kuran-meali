export type ProperNameCategory =
  | 'peygamber'
  | 'kisi'
  | 'varlik'
  | 'topluluk'
  | 'yer'
  | 'kitap_zaman'
  | 'simge'
  | 'ifade';

export interface ProperNameInfo {
  id: string;
  turkish: string;
  arabic: string;
  lemmas: string[];
  category: ProperNameCategory;
  category_label: string;
  occurrences: number;
  origin_meaning: string;
  quran_role: string;
  translation_principle: string;
  match_patterns: string[];
  /**
   * Optional guard for very short Turkish tokens like "Ad" so they only match
   * when used as the proper name (never common Turkish words).
   */
  require_capitalized_standalone?: boolean;
}

export const PROPER_NAME_CATEGORY_LABELS: Record<ProperNameCategory, string> = {
  peygamber: 'Peygamber / Elçi',
  kisi: 'Tarihsel Kişilik',
  varlik: 'Görevli Varlık',
  topluluk: 'Topluluk / Kavim',
  yer: 'Yer / Mekân',
  kitap_zaman: 'Vahiy / Özel Zaman',
  simge: 'Anılan Put / Simge',
  ifade: 'Özel İfade / Terim',
};

const DEFAULT_PERSON_PRINCIPLE =
  'Kur’an’da özel kişi adı olarak geçtiği için çeviride parantez açılmadan kendi adıyla bırakılır; köken anlamı burada bilgilendirme olarak sunulur.';
const DEFAULT_GROUP_PRINCIPLE =
  'Kur’an’da tarihsel bir topluluğun özel adı olarak geçtiği için çeviride parantez eklenmeden özgün adıyla korunur.';
const DEFAULT_PLACE_PRINCIPLE =
  'Özel coğrafî yer veya mekân adı olduğundan çeviride parantezsiz biçimde kendi adıyla bırakılır.';
const DEFAULT_BEING_PRINCIPLE =
  'Kur’an’da belirli bir varlığın özel adı olarak geçtiği için çeviride parantez eklenmeden özgün adıyla bırakılır.';
const DEFAULT_BOOK_PRINCIPLE =
  'Özel bir vahiy geleneği veya zaman adı olduğundan çeviride parantezsiz biçimde kendi adıyla bırakılır.';
const DEFAULT_SYMBOL_PRINCIPLE =
  'Tarihsel olarak anılan özel bir ad olduğundan çeviride parantez eklenmeden özgün adıyla korunur.';

export const PROPER_NAMES_DICTIONARY: ReadonlyArray<ProperNameInfo> = [
  // =========================================================================
  // 1. PEYGAMBERLER / ELÇİLER (25)
  // =========================================================================
  {
    id: 'adem',
    turkish: 'Âdem',
    arabic: 'ءَادَم',
    lemmas: ['A^dam'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 25,
    origin_meaning:
      'Sâmî dillerde “toprak yüzeyi, kızıl-esmer toprak” (edîm / adamah) kökünden gelir ve “topraktan yaratılan insan” anlamını taşır (3:59).',
    quran_role:
      'Topraktan yaratılan, kendisine adları öğrenme ve kavrama yetisi verilen ilk insan; aynı zamanda “Âdemoğulları” hitaplarıyla bütün insanlığı simgeler (2:31–37, 7:11, 17:70).',
    translation_principle:
      'Kur’an’da geçtiği 25 yerin tamamında özel ad olarak kullanılır; genel insan için zaten “insân” ve “beşer” sözcükleri vardır. Bu yüzden çeviride parantezsiz biçimde “Âdem” bırakılır.',
    match_patterns: ['Âdemoğulları', 'Ademoğulları', 'Âdem', 'Adem'],
  },
  {
    id: 'musa',
    turkish: 'Mûsâ',
    arabic: 'مُوسَىٰ',
    lemmas: ['muwsaY`'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 136,
    origin_meaning:
      'Eski Mısır dilinde “doğmuş, çocuk / oğul” (ms / mose) anlamına gelir; İbrani geleneğinde ise Nil’den bulunmasıyla ilişkilendirilerek “sudan çekilip çıkarılan” (Moşe) anlamıyla anılır.',
    quran_role:
      'Kur’an’da adı en çok geçen elçidir. Firavun’un baskısına karşı İsrailoğullarını özgürlüğe çağırmış, vahiy ve yol gösterici kitapla görevlendirilmiştir (2:51, 20:9–98, 28:3–44).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Mûsâ', 'Musa'],
  },
  {
    id: 'ibrahim',
    turkish: 'İbrâhim',
    arabic: 'إِبْرَاهِيم',
    lemmas: ['<iboraAhiym'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 69,
    origin_meaning:
      'Sâmî dillerde “yüce baba” (Abrâm) ve “birçok topluluğun / ulusun babası” (Avrâhâm) anlamına gelir.',
    quran_role:
      'Akıl ve gözlem yoluyla putçuluğu reddeden, tek Allah’a dosdoğru yönelişin (hanîflik) ve Kâbe’nin temellerini yükseltmenin öncüsü olan elçidir (2:124–132, 6:74–83).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['İbrâhim', 'İbrahim'],
  },
  {
    id: 'nuh',
    turkish: 'Nûh',
    arabic: 'نُوح',
    lemmas: ['nuwH'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 43,
    origin_meaning:
      'Sâmî köklerde “dinginlik, huzur, rahatlama ve avutan” (Nôah) anlamını taşır.',
    quran_role:
      'Topluluğunu uzun süre sabırla tek Allah’a ve adalete çağıran, tufan sınavında inananlarla birlikte gemide kurtuluşa eren büyük elçidir (11:25–49, 71:1–28).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Nûh', 'Nuh'],
  },
  {
    id: 'yusuf',
    turkish: 'Yûsuf',
    arabic: 'يُوسُف',
    lemmas: ['yuwsuf'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 27,
    origin_meaning:
      'İbranice “artırır, çoğaltır, ekler” (Yôsêf) kökünden gelir; “Allah bereketini artırsın” dileğini taşır.',
    quran_role:
      'Kuyudan zindana, zindandan Mısır’ın hazine yönetimine uzanan yaşamıyla iffet, sabır, adil yönetim ve bağışlayıcılık örneği olarak bütün bir surede anlatılır (12:4–101).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Yûsuf', 'Yusuf'],
  },
  {
    id: 'lut',
    turkish: 'Lût',
    arabic: 'لُوط',
    lemmas: ['luwT'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 27,
    origin_meaning:
      'Sâmî dillerde “örtmek, sarmak, gizlemek” (Lôt) kökünden gelir.',
    quran_role:
      'İbrâhim’in çağdaşı olan elçidir; ahlaksızlığı, yol kesmeyi ve konuk hukukunu çiğnemeyi alışkanlık hâline getiren topluluğunu uyarmıştır (7:80–84, 11:77–83, 29:28–35).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Lût', 'Lut'],
  },
  {
    id: 'isa',
    turkish: 'Îsâ',
    arabic: 'عِيسَىٰ',
    lemmas: ['EiysaY'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 25,
    origin_meaning:
      'Doğu Süryanice “Îşô” ve İbranice “Yeşûa / Yehôşûa” kökeninden gelir; “Allah kurtarır / kurtuluş” anlamını taşır.',
    quran_role:
      'Meryem’in oğlu olarak mucizevî biçimde dünyaya gelen, İncil ile gönderilen ve kendisini ilahlaştıran iddiaları reddeden seçkin kul ve elçidir (3:45–59, 5:110–117).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Îsâ', 'İsa'],
  },
  {
    id: 'harun',
    turkish: 'Hârûn',
    arabic: 'هَٰرُون',
    lemmas: ['ha`ruwn'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 20,
    origin_meaning:
      'İbranice “Aharon” biçiminden gelir; “yüce dağ, aydınlık, yüksek mertebe” veya eski Mısır dilinde “savaşçı / yüce ad” anlamlarıyla ilişkilendirilir.',
    quran_role:
      'Mûsâ’nın kardeşi ve akıcı konuşmasıyla ona destek olarak görevlendirilen elçidir; topluluğu buzağı fitnesine karşı uyarmıştır (20:29–36, 20:90–94, 28:34–35).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Hârûn', 'Harun'],
  },
  {
    id: 'suleyman',
    turkish: 'Süleyman',
    arabic: 'سُلَيْمَٰن',
    lemmas: ['sulayoma`n'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 17,
    origin_meaning:
      'Sâmî “selâm / şalom” (barış, esenlik, bütünlük) kökünden gelir; “esenlik ve barış adamı” (Şelômo) anlamını taşır.',
    quran_role:
      'Dâvûd’un oğlu olan bilge elçi ve yönetici; kendisine verilen geniş imkânları şükürle karşılamış, büyücülük iftirasından aklanmıştır (2:102, 27:15–44, 38:30–40).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Süleyman'],
  },
  {
    id: 'ishak',
    turkish: 'İshâk',
    arabic: 'إِسْحَٰق',
    lemmas: ['<isoHaAq'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 17,
    origin_meaning:
      'Sâmî “dahika / tshahak” (gülmek, sevinmek) kökünden gelir; “gülen, sevinç getiren” (Yitshâk) anlamını taşır (11:71’de annesinin gülümsemesiyle örtüşür).',
    quran_role:
      'İbrâhim’in yaşlılığında müjdelenen oğlu, Yakub’un babası ve erdemli öncüler silsilesinin seçkin elçisidir (11:71, 21:72, 37:112–113).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['İshâk', 'İshak'],
  },
  {
    id: 'yakub',
    turkish: 'Yakub',
    arabic: 'يَعْقُوب',
    lemmas: ['yaEoquwb'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 16,
    origin_meaning:
      'Sâmî “akib” (topuk / ardından gelen) kökünden gelir; “ardından gelen, izleyen” (Ya‘akôv) anlamını taşır.',
    quran_role:
      'İshâk’ın oğlu ve Yûsuf’un babasıdır; son nefesinde dahi oğullarına yalnızca tek Allah’a teslim olmayı vasiyet eden sabırlı elçidir (2:132–133, 12:83–86).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Yakub', 'Yakup'],
  },
  {
    id: 'davud',
    turkish: 'Dâvûd',
    arabic: 'دَاوُۥد',
    lemmas: ['daAwud'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 16,
    origin_meaning:
      'Sâmî dillerde “sevilen, sevgili” (Dâvîd) anlamını taşır.',
    quran_role:
      'Câlût’a karşı zafer kazanan, kendisine Zebur, bilgelik ve adil yönetim verilen, hakla hükmetmekle görevlendirilen elçidir (2:251, 4:163, 38:17–26).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Dâvûd', 'Davud', 'Davut'],
  },
  {
    id: 'ismail',
    turkish: 'İsmâil',
    arabic: 'إِسْمَٰعِيل',
    lemmas: ['<isomaAEiyl'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 12,
    origin_meaning:
      'Sâmî “şema” (işitmek) ve “Êl” (Allah) sözcüklerinden oluşur; “Allah işitir / duayı duyar” (Yişma‘êl) anlamını taşır.',
    quran_role:
      'İbrâhim’in oğlu, Kâbe’nin temellerini babasıyla birlikte yükselten, sözüne sadık ve sabırlı elçidir (2:125–127, 19:54–55, 21:85).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['İsmâil', 'İsmail'],
  },
  {
    id: 'suayb',
    turkish: 'Şuayb',
    arabic: 'شُعَيْب',
    lemmas: ['$uEayob'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 11,
    origin_meaning:
      'Arapça “şa‘b” (topluluk, kol, dere yatağı) kökünden küçültme/sevgi biçimidir; “topluluğunu birleştiren” anlamıyla ilişkilendirilir.',
    quran_role:
      'Medyen halkına gönderilen, ölçü ve tartıda dürüstlüğü, emeğin hakkını korumayı ve ekonomik adaleti en güçlü biçimde savunan elçidir (7:85–93, 11:84–95).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Şuayb', 'Şuayp'],
  },
  {
    id: 'salih',
    turkish: 'Sâlih',
    arabic: 'صَٰلِح',
    lemmas: ['Sa`liH2'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 9,
    origin_meaning:
      'Arapça “s-l-h” (bozukluğu giderip onarmak, elverişli ve düzgün olmak) kökünden gelir; “onarıcı, dürüst ve erdemli kişi” anlamını taşır.',
    quran_role:
      'Semûd topluluğuna gönderilen, kayaları yontarak şehirler kuran halkını kibir ve bozgunculuğa karşı uyaran elçidir (7:73–79, 11:61–68, 27:45–53).',
    translation_principle:
      'Kur’an’da sıfat olarak geçtiğinde “onarıcı / düzgün” diye çevrilir; Semûd elçisinin özel adı olduğunda ise parantezsiz biçimde “Sâlih” olarak korunur.',
    match_patterns: ['Sâlih', 'Salih'],
    require_capitalized_standalone: true,
  },
  {
    id: 'hud',
    turkish: 'Hûd',
    arabic: 'هُود',
    lemmas: ['huwd'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 7,
    origin_meaning:
      'Arapça “h-v-d” (yumuşaklıkla dönmek, yönelmek) kökünden gelir; “hakka yönelen, dingin ve uyumlu” anlamıyla ilişkilendirilir.',
    quran_role:
      'Güç ve görkemleriyle böbürlenen Âd topluluğuna gönderilen, tek Allah’a yöneliş ve adalet çağrısı yapan elçidir (7:65–72, 11:50–60, 26:123–140).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Hûd', 'Hud'],
    require_capitalized_standalone: true,
  },
  {
    id: 'zekeriya',
    turkish: 'Zekeriyya',
    arabic: 'زَكَرِيَّا',
    lemmas: ['zakariy~aA'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 7,
    origin_meaning:
      'İbranice “zâkar” (anmak, hatırlamak) ve “Yâh” (Rab) köklerinden oluşur; “Allah andı / hatırladı” (Zekaryâ) anlamını taşır.',
    quran_role:
      'Meryem’in bakımını üstlenen, ileri yaşında dahi umudunu kesmeden dua eden ve kendisine Yahyâ müjdelenen elçidir (3:37–41, 19:2–11, 21:89–90).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Zekeriyya', 'Zekeriya'],
  },
  {
    id: 'yahya',
    turkish: 'Yahyâ',
    arabic: 'يَحْيَىٰ',
    lemmas: ['yaHoyaY`'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 5,
    origin_meaning:
      'Arapçada “h-y-y” kökünden “yaşar / diri kalır” anlamını çağrıştırır; İbranice “Yôhânân” (Allah lütfetti) biçimiyle de bağlantılıdır.',
    quran_role:
      'Zekeriyya’nın oğlu; çocuk yaşta kendisine bilgelik, şefkat, arınmışlık ve anne-babaya iyilik verilen seçkin elçidir (3:39, 19:7–15).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Yahyâ', 'Yahya'],
  },
  {
    id: 'muhammed',
    turkish: 'Muhammed',
    arabic: 'مُحَمَّد',
    lemmas: ['muHam~ad'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 4,
    origin_meaning:
      'Arapça “h-m-d” (bilinçli övgü) kökünden gelir; “tekrar tekrar ve hak ederek çokça övülen” anlamını taşır.',
    quran_role:
      'Kur’an’ın kendisine indirildiği son elçidir; Kur’an onun insanüstü bir varlık değil ölümlü bir elçi olduğunu özellikle vurgular (3:144, 33:40, 47:2, 48:29).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Muhammed'],
  },
  {
    id: 'ahmed',
    turkish: 'Ahmed',
    arabic: 'أَحْمَد',
    lemmas: ['>aHomad'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 1,
    origin_meaning:
      'Arapça “h-m-d” (bilinçli övgü) kökünden üstünlük biçimidir; “en çok övgüye yaraşan / en çok hamd eden” anlamını taşır.',
    quran_role:
      'Saf 61:6’da Meryem oğlu Îsâ’nın kendisinden sonra geleceğini müjdelediği elçinin adı olarak geçer.',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Ahmed', 'Ahmet'],
  },
  {
    id: 'eyyub',
    turkish: 'Eyyûb',
    arabic: 'أَيُّوب',
    lemmas: ['>ay~uwb'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 4,
    origin_meaning:
      'Sâmî dillerde “geri dönen, yönelen” (Arapça e-v-b köküne yakın) veya İbranice “İyyôv” (sınanan / düşmanlığa uğrayan) anlamlarıyla açıklanır.',
    quran_role:
      'Ağır hastalık ve kayıp sınavı karşısında sabrı, direnci ve Allah’a içten yönelişiyle örnek gösterilen elçidir (21:83–84, 38:41–44).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Eyyûb', 'Eyyub', 'Eyyüp'],
  },
  {
    id: 'yunus',
    turkish: 'Yûnus',
    arabic: 'يُونُس',
    lemmas: ['yuwnus'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 4,
    origin_meaning:
      'İbranice “Yônâ” (güvercin) sözcüğünden gelir; Arapçada “üns” (yakınlık, alışma) ses çağrışımına da sahiptir.',
    quran_role:
      'Topluluğundan aceleyle ayrılıp karanlıklar içinde içtenlikle hatasını itiraf eden ve tövbesiyle kurtuluşa eren elçidir; ayrıca “Zünnûn” (balık sahibi) diye de anılır (10:98, 21:87, 37:139–148).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Yûnus', 'Yunus'],
  },
  {
    id: 'ilyas',
    turkish: 'İlyâs',
    arabic: 'إِلْيَاس',
    lemmas: ['<iloyaAs'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 3,
    origin_meaning:
      'İbranice “Êliyyâhû” kökeninden gelir; “Benim ilâhım Rab’dir” anlamını taşır.',
    quran_role:
      'Baal putuna tapan topluluğunu tek yaratıcı Allah’a çağıran, erdemli ve seçkin elçidir (6:85, 37:123–132).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['İlyâs', 'İlyas'],
  },
  {
    id: 'elyesa',
    turkish: 'Elyesa',
    arabic: 'ٱلْيَسَع',
    lemmas: ['{loyasaEa'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 2,
    origin_meaning:
      'İbranice “Elîşa” kökeninden gelir; “Allah kurtuluştur / Allah kurtarır” anlamını taşır.',
    quran_role:
      'Sabırlı ve seçkin elçiler arasında övgüyle anılan peygamberdir (6:86, 38:48).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Elyesa'],
  },
  {
    id: 'idris',
    turkish: 'İdrîs',
    arabic: 'إِدْرِيس',
    lemmas: ['<idoriys'],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 2,
    origin_meaning:
      'Arapça “d-r-s” (okuyup incelemek, derinlemesine öğrenmek) kökünden “çokça inceleyen, öğreten” anlamıyla ilişkilendirilir.',
    quran_role:
      'Özü sözü dosdoğru, sabırlı ve yüce bir makama yükseltilmiş elçi olarak anılır (19:56–57, 21:85).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['İdrîs', 'İdris'],
  },
  {
    id: 'zulkifl',
    turkish: 'Zülkifl',
    arabic: 'ذُو ٱلْكِفْل',
    lemmas: [],
    category: 'peygamber',
    category_label: PROPER_NAME_CATEGORY_LABELS.peygamber,
    occurrences: 2,
    origin_meaning:
      'Arapça “zû” (sahip) ve “kifl” (pay, sorumluluk, kefalet) sözcüklerinden oluşur; “sorumluluk ve pay sahibi” anlamını taşır.',
    quran_role:
      'İsmâil ve İdrîs ile birlikte sabırlı, erdemli ve seçkin kullar arasında anılır (21:85, 38:48).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Zülkifl'],
  },

  // =========================================================================
  // 2. TARİHSEL KİŞİLİKLER VE FİGÜRLER
  // =========================================================================
  {
    id: 'firavun',
    turkish: 'Firavun',
    arabic: 'فِرْعَوْن',
    lemmas: ['firoEawon'],
    category: 'kisi',
    category_label: PROPER_NAME_CATEGORY_LABELS.kisi,
    occurrences: 74,
    origin_meaning:
      'Eski Mısır dilinde “Per-Âa” (Büyük Ev / Kraliyet Sarayı) sözcüğünden gelir; zamanla Mısır hükümdarlarının unvanı olmuştur.',
    quran_role:
      'Kur’an’da kibrin, baskıcı zorbalığın, halkı bölüp ezmenin ve ilahlık iddiasının en çarpıcı tarihsel simgesidir (2:49, 28:4, 79:24).',
    translation_principle:
      'Kur’an’da özel unvan ve şahıs adı gibi kullanıldığı için çeviride parantezsiz biçimde “Firavun” bırakılır.',
    match_patterns: ['Firavun'],
  },
  {
    id: 'meryem',
    turkish: 'Meryem',
    arabic: 'مَرْيَم',
    lemmas: ['maroyam'],
    category: 'kisi',
    category_label: PROPER_NAME_CATEGORY_LABELS.kisi,
    occurrences: 34,
    origin_meaning:
      'İbranice/Aramice “Miryâm” kökeninden gelir; eski Mısır dilinde “sevilen” (mry) veya Sâmî dillerde “yüce, adanmış, ibadet eden” anlamlarıyla açıklanır.',
    quran_role:
      'Kur’an’da adıyla anılan tek kadındır ve bir sureye adını verir. İffeti, Allah’a içten bağlılığı ve Îsâ’nın annesi oluşuyla bütün insanlığa örnek gösterilir (3:35–47, 19:16–34, 66:12).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Meryem'],
  },
  {
    id: 'haman',
    turkish: 'Hâmân',
    arabic: 'هَٰمَٰن',
    lemmas: ['ha`ma`n'],
    category: 'kisi',
    category_label: PROPER_NAME_CATEGORY_LABELS.kisi,
    occurrences: 6,
    origin_meaning:
      'Eski Mısır’da büyük yapı ve taş ocağı işlerinden sorumlu yüksek görevli unvanıyla (Hemen / Ha-Amen) ilişkilendirilir.',
    quran_role:
      'Firavun’un yönetim ve yapı işlerindeki en yakın yardımcısıdır; zorba iktidara destek veren bürokrasiyi temsil eder (28:6–8, 28:38, 40:36).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Hâmân', 'Haman'],
  },
  {
    id: 'karun',
    turkish: 'Kârûn',
    arabic: 'قَٰرُون',
    lemmas: ['qa`ruwn'],
    category: 'kisi',
    category_label: PROPER_NAME_CATEGORY_LABELS.kisi,
    occurrences: 4,
    origin_meaning:
      'İbranice “Kôrah” (kel / buz gibi parlak) biçimiyle bağlantılı tarihsel özel addır.',
    quran_role:
      'Mûsâ’nın topluluğundan olup büyük servetiyle şımarıp “bu bana kendi bilgimle verildi” diyerek böbürlenen zenginliğin ve kibrin simgesidir (28:76–82, 29:39).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Kârûn', 'Karun'],
  },
  {
    id: 'imran',
    turkish: 'İmrân',
    arabic: 'عِمْرَٰن',
    lemmas: ['Eimora`n'],
    category: 'kisi',
    category_label: PROPER_NAME_CATEGORY_LABELS.kisi,
    occurrences: 3,
    origin_meaning:
      'İbranice “Amrâm” (yüce halk / yüce soy) veya Arapça “a-m-r” (bayındır kılmak, uzun ömür) kökleriyle ilişkilendirilir.',
    quran_role:
      'Meryem’in babası ve seçkin “İmrân ailesi”nin (Âl-i İmrân) atası olarak anılır (3:33–35, 66:12).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['İmrân', 'İmran'],
  },
  {
    id: 'calut',
    turkish: 'Câlût',
    arabic: 'جَالُوت',
    lemmas: ['jaAluwt'],
    category: 'kisi',
    category_label: PROPER_NAME_CATEGORY_LABELS.kisi,
    occurrences: 3,
    origin_meaning:
      'İbranice “Golyat” (Goliath) biçiminden Arapçaya geçmiş özel addır; “sürgün / heybetli” anlamlarıyla ilişkilendirilir.',
    quran_role:
      'Tâlût’un ordusunun karşısına çıkan zorba savaşçı; genç Dâvûd tarafından yenilgiye uğratılarak sayıca çokluğun değil inanç ve dirayetin üstünlüğü gösterilir (2:249–251).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Câlût', 'Calut'],
  },
  {
    id: 'talut',
    turkish: 'Tâlût',
    arabic: 'طَالُوت',
    lemmas: ['TaAluwt'],
    category: 'kisi',
    category_label: PROPER_NAME_CATEGORY_LABELS.kisi,
    occurrences: 2,
    origin_meaning:
      'Arapça “t-v-l” (uzun boylu, üstün) kökünü çağrıştıran özel addır; Tevrat geleneğindeki Saul ile eşleştirilir.',
    quran_role:
      'Yönetimde mal zenginliğinin değil bilgi ve beden yeterliliğinin esas olduğunu gösteren, İsrailoğullarına önder seçilen komutan (2:247–249).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Tâlût', 'Talut'],
  },
  {
    id: 'samiri',
    turkish: 'Sâmirî',
    arabic: 'ٱلسَّامِرِىّ',
    lemmas: ['s~aAmiriY~'],
    category: 'kisi',
    category_label: PROPER_NAME_CATEGORY_LABELS.kisi,
    occurrences: 3,
    origin_meaning:
      'Sâmî kökenli topluluk veya bölge nisbesidir (Sâmir / Şomeron veya eski Mısır “yabancı/muhafız” unvanıyla ilişkilendirilir).',
    quran_role:
      'Mûsâ’nın yokluğunda altından böğüren bir buzağı heykeli yaparak halkı saptıran ve “bana dokunmayın” yalnızlığına mahkûm edilen kişidir (20:85–97).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Sâmirî', 'Samiri'],
  },
  {
    id: 'zulkarneyn',
    turkish: 'Zülkarneyn',
    arabic: 'ذُو ٱلْقَرْنَيْن',
    lemmas: [],
    category: 'kisi',
    category_label: PROPER_NAME_CATEGORY_LABELS.kisi,
    occurrences: 3,
    origin_meaning:
      'Arapça “zû” (sahip) ve “karneyn” (iki boynuz / iki çağ / doğu ve batı iki uç) sözcüklerinden oluşur; “iki çağın veya iki ucun sahibi” anlamını taşır.',
    quran_role:
      'Kendisine yeryüzünde geniş imkânlar verilen, doğuya ve batıya seferler düzenleyip mazlum halkları bozgunculara karşı koruyan adil önderdir (18:83–98).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Zülkarneyn'],
  },
  {
    id: 'lokman',
    turkish: 'Lokmân',
    arabic: 'لُقْمَٰن',
    lemmas: ['luqoma`n'],
    category: 'kisi',
    category_label: PROPER_NAME_CATEGORY_LABELS.kisi,
    occurrences: 2,
    origin_meaning:
      'Arapça “l-k-m” kökünden gelen tarihsel özel addır; İslam öncesi Arap kültüründe bilgelik ve derin kavrayışla tanınır.',
    quran_role:
      'Kendisine hikmet verilen ve bir sureye adını veren bilge kişi; oğluna tevhid, anne-babaya iyilik, alçakgönüllülük ve ölçülü yaşam üzerine evrensel öğütler verir (31:12–19).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Lokmân', 'Lokman'],
  },
  {
    id: 'azer',
    turkish: 'Âzer',
    arabic: 'ءَازَر',
    lemmas: ['A^zar'],
    category: 'kisi',
    category_label: PROPER_NAME_CATEGORY_LABELS.kisi,
    occurrences: 1,
    origin_meaning:
      'Sâmî veya eski Yakındoğu kökenli özel addır; “yardım eden” veya “ateş” anlamlarıyla ilişkilendirilir.',
    quran_role:
      'En’âm 6:74’te İbrâhim’in putçuluğa karşı uyardığı babası (veya babası konumundaki büyüğü) olarak anılır.',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Âzer', 'Azer'],
  },
  {
    id: 'uzeyr',
    turkish: 'Üzeyir',
    arabic: 'عُزَيْر',
    lemmas: ['Euzayor'],
    category: 'kisi',
    category_label: PROPER_NAME_CATEGORY_LABELS.kisi,
    occurrences: 1,
    origin_meaning:
      'İbranice “Ezrâ” (yardım / Allah’ın yardımı) adının Arapçadaki küçültme/sevgi biçimidir.',
    quran_role:
      'Tevbe 9:30’da bazı çevrelerin onu aşırı yücelterek Allah’a oğul yakıştırması eleştirilir ve tevhid ilkesi vurgulanır.',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Üzeyir', 'Uzeyr'],
  },
  {
    id: 'zeyd',
    turkish: 'Zeyd',
    arabic: 'زَيْد',
    lemmas: ['zayod'],
    category: 'kisi',
    category_label: PROPER_NAME_CATEGORY_LABELS.kisi,
    occurrences: 1,
    origin_meaning:
      'Arapça “z-y-d” (artmak, çoğalmak, bolluk) kökünden gelen özel addır.',
    quran_role:
      'Kur’an’da adı açıkça geçen tek sahâbîdir; Ahzâb 33:37’de evlatlık ile öz evlat arasındaki hukukî ayrımı netleştiren olayda anılır.',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Zeyd'],
  },
  {
    id: 'mesih',
    turkish: 'Mesih',
    arabic: 'ٱلْمَسِيح',
    lemmas: ['masiyH'],
    category: 'kisi',
    category_label: PROPER_NAME_CATEGORY_LABELS.kisi,
    occurrences: 11,
    origin_meaning:
      'Sâmî “m-s-h” (meshetmek, kutsayıp seçmek) kökünden gelir; “seçilmiş, görevlendirilmiş ve mübarek kılınmış” (Maşîah) anlamını taşır.',
    quran_role:
      'Kur’an’da Meryem oğlu Îsâ’nın seçkin unvanı olarak kullanılır; ilahlık değil, Allah’ın seçkin elçisi olma niteliğini taşır (3:45, 4:171–172, 5:72).',
    translation_principle:
      'Meryem oğlu Îsâ’nın yerleşik özel unvanı olduğu için çeviride parantezsiz biçimde “Mesih” olarak korunur.',
    match_patterns: ['Mesih'],
  },
  {
    id: 'tubba',
    turkish: 'Tübba',
    arabic: 'تُبَّع',
    lemmas: ['tub~aE'],
    category: 'kisi',
    category_label: PROPER_NAME_CATEGORY_LABELS.kisi,
    occurrences: 2,
    origin_meaning:
      'Eski Yemen’deki Himyerî hükümdarlarının genel unvanıdır; “ardından gidilen / gölge gibi izleyen önder” anlamıyla ilişkilendirilir.',
    quran_role:
      'Tarihte güçlü uygarlıklar kurup uyarıları reddettikleri için yok olan topluluklar arasında ibret olarak anılır (44:37, 50:14).',
    translation_principle: DEFAULT_PERSON_PRINCIPLE,
    match_patterns: ['Tübba'],
  },

  // =========================================================================
  // 3. GÖREVLİ VARLIKLAR VE MELEKLER
  // =========================================================================
  {
    id: 'iblis',
    turkish: 'İblîs',
    arabic: 'إِبْلِيس',
    lemmas: ['<iboliys'],
    category: 'varlik',
    category_label: PROPER_NAME_CATEGORY_LABELS.varlik,
    occurrences: 11,
    origin_meaning:
      'Arapça “e-b-l-s” (umuttan tümüyle kesilip şaşkınlıkla susakalmak) kökünden gelir; tarihsel dilbilimde Yunanca “diabolos” (karalayan, arayı bozan) sözcüğüyle de ilişkilendirilir.',
    quran_role:
      'Âdem’e saygı göstermeyi kibirle reddeden ve rahmet umudundan kopan özel figürdür (2:34, 7:11, 18:50, 38:74–76).',
    translation_principle: DEFAULT_BEING_PRINCIPLE,
    match_patterns: ['İblîs', 'İblis'],
  },
  {
    id: 'cebrail',
    turkish: 'Cebrâil / Cibrîl',
    arabic: 'جِبْرِيل',
    lemmas: ['jiboriyl'],
    category: 'varlik',
    category_label: PROPER_NAME_CATEGORY_LABELS.varlik,
    occurrences: 3,
    origin_meaning:
      'Sâmî “gebr / ceber” (güçlü, kul) ve “Êl” (Allah) köklerinden oluşur; “Allah’ın gücü / Allah’ın güçlü elçisi” (Gavrîêl) anlamını taşır.',
    quran_role:
      'Vahyi Allah’ın izniyle peygamberin gönlüne indiren ve inananlara destek olan büyük elçi varlıktır (2:97–98, 66:4).',
    translation_principle: DEFAULT_BEING_PRINCIPLE,
    match_patterns: ['Cebrâil', 'Cebrail', 'Cibrîl', 'Cibril'],
  },
  {
    id: 'mikail',
    turkish: 'Mîkâîl',
    arabic: 'مِيكَىٰل',
    lemmas: ['miykaY`l'],
    category: 'varlik',
    category_label: PROPER_NAME_CATEGORY_LABELS.varlik,
    occurrences: 1,
    origin_meaning:
      'İbranice “Mîkâêl” kökeninden gelir; “Allah’ın benzeri kimdir?” anlamını taşır.',
    quran_role:
      'Bakara 2:98’de Cebrâil ile birlikte Allah’ın seçkin elçi varlıklarından biri olarak anılır.',
    translation_principle: DEFAULT_BEING_PRINCIPLE,
    match_patterns: ['Mîkâîl', 'Mikail', 'Mikal'],
  },
  {
    id: 'harut',
    turkish: 'Hârût',
    arabic: 'هَٰرُوت',
    lemmas: ['ha`ruwt'],
    category: 'varlik',
    category_label: PROPER_NAME_CATEGORY_LABELS.varlik,
    occurrences: 1,
    origin_meaning:
      'Bâbil coğrafyasıyla bağlantılı eski Yakındoğu kökenli özel addır; kadim dil araştırmalarında “bütünlük / esenlik” kavramlarıyla ilişkilendirilir.',
    quran_role:
      'Bakara 2:102’de Mârût ile birlikte Bâbil’de insanları sınayan ve “biz yalnızca bir sınamayız, sakın gerçeği örtme” diye uyaran iki görevli elçi varlıktan biri olarak geçer.',
    translation_principle: DEFAULT_BEING_PRINCIPLE,
    match_patterns: ['Hârût', 'Harut'],
  },
  {
    id: 'marut',
    turkish: 'Mârût',
    arabic: 'مَٰرُوت',
    lemmas: ['ma`ruwt'],
    category: 'varlik',
    category_label: PROPER_NAME_CATEGORY_LABELS.varlik,
    occurrences: 1,
    origin_meaning:
      'Bâbil coğrafyasıyla bağlantılı eski Yakındoğu kökenli özel addır; kadim dil araştırmalarında “ölümsüzlük / dirilik” kavramlarıyla ilişkilendirilir.',
    quran_role:
      'Bakara 2:102’de Hârût ile birlikte Bâbil’de anılan ve insanları kötü niyetli büyücülüğe karşı açıkça uyaran iki görevli elçi varlıktan biridir.',
    translation_principle: DEFAULT_BEING_PRINCIPLE,
    match_patterns: ['Mârût', 'Marut'],
  },

  // =========================================================================
  // 4. TOPLULUKLAR VE KAVİMLER
  // =========================================================================
  {
    id: 'israil',
    turkish: 'İsrâil / İsrâiloğulları',
    arabic: 'إِسْرَٰٓءِيل',
    lemmas: ['<isoraA}iyl'],
    category: 'topluluk',
    category_label: PROPER_NAME_CATEGORY_LABELS.topluluk,
    occurrences: 43,
    origin_meaning:
      'İbranice “Yisrâêl” kökeninden gelir; “Allah ile güreşen / Allah yolunda sebat eden / Allah’ın kulu” anlamlarıyla açıklanır ve Yakub peygamberin diğer adıdır.',
    quran_role:
      'Yakub peygamberin soyundan gelen topluluğu (“İsrâiloğulları”) ifade eder; Kur’an onların tarihî sorumluluklarını, sözleşmelerini ve sınavlarını geniş biçimde işler (2:40, 3:93, 5:12).',
    translation_principle: DEFAULT_GROUP_PRINCIPLE,
    match_patterns: ['İsrâiloğulları', 'İsrailoğulları', 'İsrâil', 'İsrail'],
  },
  {
    id: 'semud',
    turkish: 'Semûd',
    arabic: 'ثَمُود',
    lemmas: ['vamuwd'],
    category: 'topluluk',
    category_label: PROPER_NAME_CATEGORY_LABELS.topluluk,
    occurrences: 26,
    origin_meaning:
      'Kuzeybatı Arabistan’da (Hicr / Medâin-i Sâlih bölgesinde) yaşamış, kayalara evler oyan kadim Arap topluluğunun adıdır; Arapçada “az su / tükenmeye yüz tutan kaynak” kökünü çağrıştırır.',
    quran_role:
      'Kendilerine Sâlih peygamberin gönderildiği, ancak mucize olarak verilen dişi deveyi kesip kibre kapıldıkları için yıkıma uğrayan topluluktur (7:73–79, 11:61–68, 91:11–15).',
    translation_principle: DEFAULT_GROUP_PRINCIPLE,
    match_patterns: ['Semûd', 'Semud'],
  },
  {
    id: 'ad',
    turkish: 'Âd',
    arabic: 'عَاد',
    lemmas: ['EaAd2'],
    category: 'topluluk',
    category_label: PROPER_NAME_CATEGORY_LABELS.topluluk,
    occurrences: 24,
    origin_meaning:
      'Güney Arabistan’da (Ahkâf bölgesinde) yaşamış kadim Arap kavminin özel adıdır.',
    quran_role:
      'Kendilerine Hûd peygamberin gönderildiği, fiziksel güçleri ve yüksek yapılarıyla böbürlenip “bizden daha güçlü kim var?” dedikleri için şiddetli bir fırtınayla yok olan topluluktur (7:65–72, 41:15–16, 89:6–8).',
    translation_principle: DEFAULT_GROUP_PRINCIPLE,
    match_patterns: ['Âd', 'Ad'],
    require_capitalized_standalone: true,
  },
  {
    id: 'medyen',
    turkish: 'Medyen',
    arabic: 'مَدْيَن',
    lemmas: ['madoyan'],
    category: 'topluluk',
    category_label: PROPER_NAME_CATEGORY_LABELS.topluluk,
    occurrences: 10,
    origin_meaning:
      'Kızıldeniz’in kuzeydoğu kıyısında, ticaret yolları üzerindeki kadim bölge ve topluluğun (Midyan) özel adıdır.',
    quran_role:
      'Şuayb peygamberin gönderildiği ve Mûsâ’nın Mısır’dan ayrıldıktan sonra yıllarca sığındığı ticaret toplumudur (7:85, 28:22–28).',
    translation_principle: DEFAULT_GROUP_PRINCIPLE,
    match_patterns: ['Medyen'],
  },
  {
    id: 'yahudiler',
    turkish: 'Yahudiler',
    arabic: 'ٱلْيَهُود',
    lemmas: ['yahuwdiy~', 'huwd2'],
    category: 'topluluk',
    category_label: PROPER_NAME_CATEGORY_LABELS.topluluk,
    occurrences: 9,
    origin_meaning:
      'Yakub’un oğlu Yehûdâ’nın (övgü / şükür) adından veya Arapça “h-v-d” (pişmanlıkla dönmek) kökünden gelen dinî-tarihsel topluluk adıdır.',
    quran_role:
      'Kur’an onları tek tip bir bütün olarak değil; aralarında dürüst, hakka bağlı olanlar ile sözünü bozanlar ayrımını gözeterek değerlendirir (2:62, 3:113–115, 5:69).',
    translation_principle: DEFAULT_GROUP_PRINCIPLE,
    match_patterns: ['Yahudiler', 'Yahudi'],
  },
  {
    id: 'nasraniler',
    turkish: 'Nasraniler (Hristiyanlar)',
    arabic: 'ٱلنَّصَٰرَىٰ',
    lemmas: ['naSoraAniy~'],
    category: 'topluluk',
    category_label: PROPER_NAME_CATEGORY_LABELS.topluluk,
    occurrences: 15,
    origin_meaning:
      'Kur’an’da Hristiyan topluluklar için kullanılan özgün addır. İsa’nın yetiştiği Nâsıra (Nazareth) kentiyle veya Arapça “n-s-r” (yardım edenler, ensâr — 3:52, 61:14) köküyle ilişkilendirilir.',
    quran_role:
      'İncil geleneğine bağlı Hristiyan toplulukları ifade eder; Kur’an onları tek tip bir bütün saymaz, tevhid ilkesini hatırlatırken içlerinden Allah’a ve son güne güvenle bağlanıp onarıcı iş yapanları ve alçakgönüllü, doğru sözlü kimseleri olumlu biçimde anar (2:62, 5:69, 5:82–83).',
    translation_principle:
      'Mealde Kur’an’ın kendi özgün özel adı olan “Nasraniler / Nasrani” korunur; tarihsel olarak Hristiyan toplulukları karşıladığı bu bilgi penceresinde açıklanır.',
    match_patterns: ['Nasrânîler', 'Nasraniler', 'Nasrani', 'Hristiyanlar', 'Hristiyan'],
  },
  {
    id: 'sabiiler',
    turkish: 'Sâbiîler',
    arabic: 'ٱلصَّٰبِـِٔينَ',
    lemmas: ['S~a`bi_#iyn'],
    category: 'topluluk',
    category_label: PROPER_NAME_CATEGORY_LABELS.topluluk,
    occurrences: 3,
    origin_meaning:
      'Aramice “s-b-a” (suya dalmak / arınmak) veya Arapça “s-b-e” (eski inançtan çıkıp yeni bir yola yönelmek) kökleriyle ilişkilendirilir.',
    quran_role:
      'Allah’a ve ahiret gününe inanıp erdemli işler yapanların karşılıklarını bulacağını bildiren ayetlerde anılan inanç topluluğudur (2:62, 5:69, 22:17).',
    translation_principle: DEFAULT_GROUP_PRINCIPLE,
    match_patterns: ['Sâbiîler', 'Sabiiler', 'Sabii'],
  },
  {
    id: 'mecusiler',
    turkish: 'Mecûsîler',
    arabic: 'ٱلْمَجُوس',
    lemmas: ['majuws'],
    category: 'topluluk',
    category_label: PROPER_NAME_CATEGORY_LABELS.topluluk,
    occurrences: 1,
    origin_meaning:
      'Eski Farsça “Maguş” (Zerdüştî din adamı / bilge sınıf) sözcüğünden Arapçaya geçmiştir.',
    quran_role:
      'Hac 22:17’de kıyamet günü aralarında Allah’ın kesin hüküm vereceği tarihî inanç toplulukları arasında anılır.',
    translation_principle: DEFAULT_GROUP_PRINCIPLE,
    match_patterns: ['Mecûsîler', 'Mecusiler', 'Mecusi'],
  },
  {
    id: 'kureys',
    turkish: 'Kureyş',
    arabic: 'قُرَيْش',
    lemmas: ['qurayo$'],
    category: 'topluluk',
    category_label: PROPER_NAME_CATEGORY_LABELS.topluluk,
    occurrences: 1,
    origin_meaning:
      'Arapça “k-r-ş” (bir araya toplamak, kazanmak, ticaret yapmak) kökünden gelir; Mekke’nin ticaret ve Kâbe hizmetiyle öne çıkan topluluğudur.',
    quran_role:
      'Kureyş Suresi (106:1–4) onlara kış ve yaz ticaret yolculuklarında sağlanan güvenlik ve bolluğun şükrü olarak yalnızca Kâbe’nin Rabbine kulluk etmeyi hatırlatır.',
    translation_principle: DEFAULT_GROUP_PRINCIPLE,
    match_patterns: ['Kureyş'],
  },
  {
    id: 'rum',
    turkish: 'Rûm',
    arabic: 'ٱلرُّوم',
    lemmas: ['r~uwm'],
    category: 'topluluk',
    category_label: PROPER_NAME_CATEGORY_LABELS.topluluk,
    occurrences: 1,
    origin_meaning:
      'Roma (Doğu Roma / Bizans) devletinin Arapçadaki yerleşik özel adıdır.',
    quran_role:
      'Rûm 30:2–4’te Sâsânîler karşısında yenilgiye uğrayan Doğu Roma’nın birkaç yıl içinde yeniden galip geleceği tarihî öngörüsüyle anılır.',
    translation_principle: DEFAULT_GROUP_PRINCIPLE,
    match_patterns: ['Rûm', 'Rum'],
    require_capitalized_standalone: true,
  },
  {
    id: 'sebe',
    turkish: 'Sebe',
    arabic: 'سَبَأ',
    lemmas: ['saba<'],
    category: 'topluluk',
    category_label: PROPER_NAME_CATEGORY_LABELS.topluluk,
    occurrences: 2,
    origin_meaning:
      'Güney Arabistan’da (bugünkü Yemen bölgesinde) gelişmiş sulama barajları ve zengin ticaretiyle tanınan kadim krallığın özel adıdır.',
    quran_role:
      'Süleyman kıssasındaki kadın hükümdar (27:22) ve nimetlere nankörlük edince baraj seliyle sarsılan uygarlık (34:15–19) olarak anılır.',
    translation_principle: DEFAULT_GROUP_PRINCIPLE,
    match_patterns: ['Sebe'],
  },
  {
    id: 'yecuc',
    turkish: 'Yecüc',
    arabic: 'يَأْجُوج',
    lemmas: ['ya>ojuwj'],
    category: 'topluluk',
    category_label: PROPER_NAME_CATEGORY_LABELS.topluluk,
    occurrences: 2,
    origin_meaning:
      'Sâmî ve kadim dillerde (Gog) yeryüzünde hızla yayılıp taşkınlık çıkaran topluluğu niteleyen özel addır; Arapça “e-c-c” (alevlenip harlamak, hızla akmak) kökünü çağrıştırır.',
    quran_role:
      'Mecüc ile birlikte Zülkarneyn’in seddiyle önü kesilen ve kıyamete yakın her tepeden akın edecek bozguncu topluluk olarak anılır (18:94, 21:96).',
    translation_principle: DEFAULT_GROUP_PRINCIPLE,
    match_patterns: ['Yecüc'],
  },
  {
    id: 'mecuc',
    turkish: 'Mecüc',
    arabic: 'مَأْجُوج',
    lemmas: ['ma>ojuwj'],
    category: 'topluluk',
    category_label: PROPER_NAME_CATEGORY_LABELS.topluluk,
    occurrences: 2,
    origin_meaning:
      'Kadim dillerdeki “Magog” adının Arapça karşılığıdır; Yecüc ile birlikte anılır.',
    quran_role:
      'Yecüc ile birlikte yeryüzünde bozgunculuk çıkaran ve Zülkarneyn’in güçlü set kurarak engellediği topluluk olarak geçer (18:94, 21:96).',
    translation_principle: DEFAULT_GROUP_PRINCIPLE,
    match_patterns: ['Mecüc'],
  },

  // =========================================================================
  // 5. YER, COĞRAFYA VE MEKÂN ADLARI
  // =========================================================================
  {
    id: 'mekke',
    turkish: 'Mekke',
    arabic: 'مَكَّة',
    lemmas: ['mak~ap'],
    category: 'yer',
    category_label: PROPER_NAME_CATEGORY_LABELS.yer,
    occurrences: 1,
    origin_meaning:
      'Hicaz’daki kadim kutsal şehrin adıdır; Arapçada “çekip toplamak, merkezi olmak” anlamlarıyla ilişkilendirilir.',
    quran_role:
      'Fetih 48:24’te Hudeybiye sürecinde çatışmanın önlendiği “Mekke’nin içi” ifadesiyle anılır.',
    translation_principle: DEFAULT_PLACE_PRINCIPLE,
    match_patterns: ['Mekke'],
  },
  {
    id: 'bekke',
    turkish: 'Bekke',
    arabic: 'بَكَّة',
    lemmas: ['bak~ap'],
    category: 'yer',
    category_label: PROPER_NAME_CATEGORY_LABELS.yer,
    occurrences: 1,
    origin_meaning:
      'Mekke’nin (özellikle Kâbe vadisinin) eski adıdır; “kalabalığın birbirine omuz verip toplandığı dar vadi” (b-k-k) anlamıyla açıklanır.',
    quran_role:
      'Âl-i İmrân 3:96’da insanlar için yeryüzünde kurulan ilk bereketli ve yol gösterici ibadet evinin bulunduğu yer olarak anılır.',
    translation_principle: DEFAULT_PLACE_PRINCIPLE,
    match_patterns: ['Bekke'],
  },
  {
    id: 'kabe',
    turkish: 'Kâbe',
    arabic: 'ٱلْكَعْبَة',
    lemmas: ['kaEobap'],
    category: 'yer',
    category_label: PROPER_NAME_CATEGORY_LABELS.yer,
    occurrences: 2,
    origin_meaning:
      'Arapça “k-a-b” (küp biçimli, dört köşeli yüksek yapı) kökünden gelir.',
    quran_role:
      'Mâide 5:95 ve 5:97’de insanların ayakta durma ve güven dayanağı kılınan dokunulmaz ev olarak anılır.',
    translation_principle: DEFAULT_PLACE_PRINCIPLE,
    match_patterns: ['Kâbe', 'Kabe'],
  },
  {
    id: 'safa',
    turkish: 'Safâ',
    arabic: 'ٱلصَّفَا',
    lemmas: ['S~afaA'],
    category: 'yer',
    category_label: PROPER_NAME_CATEGORY_LABELS.yer,
    occurrences: 1,
    origin_meaning:
      'Arapça “s-f-v” (pürüzsüz, sert ve parlak kaya) kökünden gelir; Mekke’de Kâbe yakınındaki tepenin adıdır.',
    quran_role:
      'Bakara 2:158’de Merve ile birlikte Allah’ın belirlediği hac ve umre belirtilerinden biri olarak anılır.',
    translation_principle: DEFAULT_PLACE_PRINCIPLE,
    match_patterns: ['Safâ', 'Safa'],
    require_capitalized_standalone: true,
  },
  {
    id: 'merve',
    turkish: 'Merve',
    arabic: 'ٱلْمَرْوَة',
    lemmas: ['marowap'],
    category: 'yer',
    category_label: PROPER_NAME_CATEGORY_LABELS.yer,
    occurrences: 1,
    origin_meaning:
      'Arapça “m-r-v” (beyaz, parlak çakmaktaşı) kökünden gelir; Safâ’nın karşısındaki tepenin adıdır.',
    quran_role:
      'Bakara 2:158’de Safâ ile birlikte hac ve umrede aralarında yürünülen kutsal belirti olarak geçer.',
    translation_principle: DEFAULT_PLACE_PRINCIPLE,
    match_patterns: ['Merve'],
  },
  {
    id: 'arafat',
    turkish: 'Arafat',
    arabic: 'عَرَفَٰت',
    lemmas: ['Earafa`t'],
    category: 'yer',
    category_label: PROPER_NAME_CATEGORY_LABELS.yer,
    occurrences: 1,
    origin_meaning:
      'Arapça “a-r-f” (tanımak, bilmek, buluşup tanışmak) kökünden gelir; Mekke yakınındaki geniş düzlüğün adıdır.',
    quran_role:
      'Bakara 2:198’de hac ibadeti sırasında insanların topluca durup oradan akın ettiği bölge olarak anılır.',
    translation_principle: DEFAULT_PLACE_PRINCIPLE,
    match_patterns: ['Arafat'],
  },
  {
    id: 'yesrib',
    turkish: 'Yesrib',
    arabic: 'يَثْرِب',
    lemmas: ['yavorib'],
    category: 'yer',
    category_label: PROPER_NAME_CATEGORY_LABELS.yer,
    occurrences: 1,
    origin_meaning:
      'Medine şehrinin hicretten önceki kadim adıdır; eski güney/kuzey Arabistan yazıtlarında da geçer.',
    quran_role:
      'Ahzâb 33:13’te Hendek kuşatması sırasında savunmadan kaçmak isteyen ikiyüzlülerin “Ey Yesrib halkı, geri dönün!” çağrısında geçer.',
    translation_principle: DEFAULT_PLACE_PRINCIPLE,
    match_patterns: ['Yesrib'],
  },
  {
    id: 'bedir',
    turkish: 'Bedir',
    arabic: 'بَدْر',
    lemmas: ['bador'],
    category: 'yer',
    category_label: PROPER_NAME_CATEGORY_LABELS.yer,
    occurrences: 1,
    origin_meaning:
      'Medine ile Mekke arasında, kuyularıyla bilinen bölgenin adıdır; Arapçada “dolunay” anlamını da taşır.',
    quran_role:
      'Âl-i İmrân 3:123’te inananların sayıca az ve güçsüz oldukları hâlde Allah’ın yardımıyla korundukları tarihî dönüm noktası olarak anılır.',
    translation_principle: DEFAULT_PLACE_PRINCIPLE,
    match_patterns: ['Bedir'],
  },
  {
    id: 'huneyn',
    turkish: 'Huneyn',
    arabic: 'حُنَيْن',
    lemmas: ['Hunayon'],
    category: 'yer',
    category_label: PROPER_NAME_CATEGORY_LABELS.yer,
    occurrences: 1,
    origin_meaning:
      'Mekke ile Tâif arasındaki vadinin özel adıdır.',
    quran_role:
      'Tevbe 9:25’te sayıca çokluğa güvenip böbürlenmenin tek başına zafer getirmediğini öğreten tarihî olayın mekânı olarak geçer.',
    translation_principle: DEFAULT_PLACE_PRINCIPLE,
    match_patterns: ['Huneyn'],
  },
  {
    id: 'misir',
    turkish: 'Mısır',
    arabic: 'مِصْر',
    lemmas: ['miSor'],
    category: 'yer',
    category_label: PROPER_NAME_CATEGORY_LABELS.yer,
    occurrences: 4,
    origin_meaning:
      'Sâmî dillerde (Mısr / Mitsrayim) Nil vadisindeki kadim ülkenin adıdır; cins isim olarak “büyük şehir / yerleşim” anlamında da kullanılır (2:61).',
    quran_role:
      'Yûsuf’un adil yönetimi ve Mûsâ’nın Firavun’la mücadelesinin geçtiği tarihî ülke olarak anılır (10:87, 12:21, 12:99, 43:51).',
    translation_principle: DEFAULT_PLACE_PRINCIPLE,
    match_patterns: ['Mısır'],
  },
  {
    id: 'babil',
    turkish: 'Bâbil',
    arabic: 'بَابِل',
    lemmas: ['baAbil'],
    category: 'yer',
    category_label: PROPER_NAME_CATEGORY_LABELS.yer,
    occurrences: 1,
    origin_meaning:
      'Akadca “Bâb-ili” (Tanrı’nın Kapısı) sözcüğünden gelir; Mezopotamya’nın en ünlü kadim şehridir.',
    quran_role:
      'Bakara 2:102’de Hârût ve Mârût’un sınama sahnesinin geçtiği tarihî şehir olarak anılır.',
    translation_principle: DEFAULT_PLACE_PRINCIPLE,
    match_patterns: ['Bâbil', 'Babil'],
  },
  {
    id: 'sina',
    turkish: 'Sînâ / Sînîn',
    arabic: 'سَيْنَآء / سِينِين',
    lemmas: ["sayonaA^'", 'sayonaA^', 'siyniyn'],
    category: 'yer',
    category_label: PROPER_NAME_CATEGORY_LABELS.yer,
    occurrences: 2,
    origin_meaning:
      'Mısır ile Filistin arasındaki yarımada ve kutsal dağın kadim adıdır; Tîn 95:2’de şiirsel ahenkle “Sînîn” biçiminde geçer.',
    quran_role:
      'Mûsâ’ya vahyin indirildiği ve zeytin ağaçlarıyla bereketli dağ olarak anılır (23:20, 95:2).',
    translation_principle: DEFAULT_PLACE_PRINCIPLE,
    match_patterns: ['Sînâ', 'Sina', 'Sînîn', 'Sinin'],
  },
  {
    id: 'tur',
    turkish: 'Tur (Sina Dağı)',
    arabic: 'ٱلطُّور',
    lemmas: ['Tuwr'],
    category: 'yer',
    category_label: PROPER_NAME_CATEGORY_LABELS.yer,
    occurrences: 10,
    origin_meaning:
      'Kadim Sami dillerinde ağaçlı, katmanlı dağ anlamına gelen ve Sina Yarımadası’nda Mûsâ’nın vahiy aldığı kutsal dağı (Sina Dağı) adlandıran özel yer adıdır.',
    quran_role:
      'İsrailoğulları’ndan sağlam söz alındığı, Mûsâ’ya sağ yakasından seslenildiği ve yeminle anıldığı vahiy dağı olarak geçer (2:63, 2:93, 4:154, 19:52, 20:80, 28:29, 28:46, 52:1).',
    translation_principle:
      'Sözcüğün kendi kökü dağ anlamı taşıdığı için çeviride parantez açılmadan yalın “Tur” özel adıyla verilir; Sina Dağı bilgisi ve bağlamı bu pencerede sunulur.',
    match_patterns: ['Tûr', 'Tur'],
  },
  {
    id: 'cudi',
    turkish: 'Cûdî',
    arabic: 'ٱلْجُودِىّ',
    lemmas: ['juwdiY~'],
    category: 'yer',
    category_label: PROPER_NAME_CATEGORY_LABELS.yer,
    occurrences: 1,
    origin_meaning:
      'Yukarı Mezopotamya / Doğu Anadolu hattındaki yüksek dağın kadim adıdır (Aramice Kardu / Cûdî).',
    quran_role:
      'Hûd 11:44’te tufan suları çekildiğinde Nûh’un gemisinin üzerine oturduğu dağ olarak geçer.',
    translation_principle: DEFAULT_PLACE_PRINCIPLE,
    match_patterns: ['Cûdî', 'Cudi'],
  },
  {
    id: 'hicr',
    turkish: 'Hicr',
    arabic: 'ٱلْحِجْر',
    lemmas: [],
    category: 'yer',
    category_label: PROPER_NAME_CATEGORY_LABELS.yer,
    occurrences: 1,
    origin_meaning:
      'Arapça “h-c-r” (taşla çevrili korunaklı alan / kayalık vadi) kökünden gelir; Kuzey Arabistan’da Semûd halkının yaşadığı Medâin-i Sâlih bölgesinin adıdır.',
    quran_role:
      'Hicr 15:80’de dağlardan güvenli evler yontup elçileri yalanlayan topluluğun yurdu olarak anılır.',
    translation_principle: DEFAULT_PLACE_PRINCIPLE,
    match_patterns: ['Hicr'],
  },
  {
    id: 'irem',
    turkish: 'İrem',
    arabic: 'إِرَم',
    lemmas: ['<iram'],
    category: 'yer',
    category_label: PROPER_NAME_CATEGORY_LABELS.yer,
    occurrences: 1,
    origin_meaning:
      'Eski Güney Arabistan geleneğinde yüksek sütunları ve anıtsal yapılarıyla anılan kadim şehir veya Âd boyunun adıdır.',
    quran_role:
      'Fecr 89:7’de “benzeri ülkelerde yaratılmamış dikili direkler sahibi İrem” ifadesiyle görkemli ama kibirle çöken uygarlık örneği olarak geçer.',
    translation_principle: DEFAULT_PLACE_PRINCIPLE,
    match_patterns: ['İrem'],
  },

  // =========================================================================
  // 6. VAHİY KİTAPLARI VE ÖZEL ZAMAN
  // =========================================================================
  {
    id: 'tevrat',
    turkish: 'Tevrat',
    arabic: 'ٱلتَّوْرَىٰة',
    lemmas: ['t~aworaY`p'],
    category: 'kitap_zaman',
    category_label: PROPER_NAME_CATEGORY_LABELS.kitap_zaman,
    occurrences: 18,
    origin_meaning:
      'İbranice “Tôrâ” (yol gösterme, öğreti, yasa) sözcüğünden gelir.',
    quran_role:
      'Mûsâ’ya indirilen, içinde yol göstericilik ve ışık bulunan ilâhî vahiy olarak anılır (3:3, 5:44).',
    translation_principle: DEFAULT_BOOK_PRINCIPLE,
    match_patterns: ['Tevrat'],
  },
  {
    id: 'incil',
    turkish: 'İncil',
    arabic: 'ٱلْإِنجِيل',
    lemmas: ['<injiyl'],
    category: 'kitap_zaman',
    category_label: PROPER_NAME_CATEGORY_LABELS.kitap_zaman,
    occurrences: 12,
    origin_meaning:
      'Yunanca “euangelion” (iyi haber, müjde) sözcüğünden Süryanice ve Habeşçe yoluyla Arapçaya geçmiştir.',
    quran_role:
      'Meryem oğlu Îsâ’ya verilen, Tevrat’ı doğrulayan ve içinde yol göstericilik ile ışık bulunan vahiy olarak anılır (3:3, 5:46).',
    translation_principle: DEFAULT_BOOK_PRINCIPLE,
    match_patterns: ['İncil'],
  },
  {
    id: 'zebur',
    turkish: 'Zebur',
    arabic: 'زَبُور',
    lemmas: ['zabuwr'],
    category: 'kitap_zaman',
    category_label: PROPER_NAME_CATEGORY_LABELS.kitap_zaman,
    occurrences: 3,
    origin_meaning:
      'Arapça “z-b-r” (sağlam biçimde yazmak, taş veya levha üzerine kazımak) kökünden gelir; “yazılı metin / hikmetli kitap” anlamını taşır.',
    quran_role:
      'Dâvûd peygambere verilen yazılı vahiy olarak anılır; ayrıca 21:105’te yeryüzüne erdemli kulların mirasçı olacağının yazıldığı kitap olarak geçer (4:163, 17:55, 21:105).',
    translation_principle: DEFAULT_BOOK_PRINCIPLE,
    match_patterns: ['Zebur'],
  },
  {
    id: 'ramazan',
    turkish: 'Ramazan',
    arabic: 'رَمَضَان',
    lemmas: ['ramaDaAn'],
    category: 'kitap_zaman',
    category_label: PROPER_NAME_CATEGORY_LABELS.kitap_zaman,
    occurrences: 1,
    origin_meaning:
      'Arapça “r-m-d” (güneşin taşları iyice ısıtması, kavurucu sıcaklık) kökünden gelen ay adıdır.',
    quran_role:
      'Bakara 2:185’te Kur’an’ın insanlara yol gösterici olarak kendisinde indirildiği ve orucun tutulduğu ay olarak anılır.',
    translation_principle: DEFAULT_BOOK_PRINCIPLE,
    match_patterns: ['Ramazan'],
  },

  // =========================================================================
  // 7. ANILAN PUTLAR, YILDIZ VE SİMGELER
  // =========================================================================
  {
    id: 'sira',
    turkish: 'Şi‘râ',
    arabic: 'ٱلشِّعْرَىٰ',
    lemmas: ['$~iEoraY`'],
    category: 'simge',
    category_label: PROPER_NAME_CATEGORY_LABELS.simge,
    occurrences: 1,
    origin_meaning:
      'Gökyüzünün en parlak yıldızı olan Sirius’un Arapçadaki özel adıdır.',
    quran_role:
      'Necm 53:49’da bazı eski toplulukların kutsadığı bu parlak yıldızın da yalnızca Allah’ın yaratığı ve yönetiminde olduğu vurgulanır.',
    translation_principle: DEFAULT_SYMBOL_PRINCIPLE,
    match_patterns: ['Şi‘râ', 'Şira'],
  },
  {
    id: 'lat',
    turkish: 'Lât',
    arabic: 'ٱللَّٰت',
    lemmas: ['{ll~a`t'],
    category: 'simge',
    category_label: PROPER_NAME_CATEGORY_LABELS.simge,
    occurrences: 1,
    origin_meaning:
      'İslam öncesi Arapların Tâif bölgesinde kutsadığı, adı “tanrıça” anlamındaki eski Sâmî biçimden gelen putun adıdır.',
    quran_role:
      'Necm 53:19–23’te Uzzâ ve Menât ile birlikte hiçbir gücü olmayan, insanların uydurduğu boş adlar olarak eleştirilir.',
    translation_principle: DEFAULT_SYMBOL_PRINCIPLE,
    match_patterns: ['Lât', 'Lat'],
    require_capitalized_standalone: true,
  },
  {
    id: 'uzza',
    turkish: 'Uzzâ',
    arabic: 'ٱلْعُزَّىٰ',
    lemmas: ['{loEuz~aY`'],
    category: 'simge',
    category_label: PROPER_NAME_CATEGORY_LABELS.simge,
    occurrences: 1,
    origin_meaning:
      'Arapça “a-z-z” (güçlü, üstün) kökünün dişil üstünlük biçimidir; “en güçlü” sanılan putun adıdır.',
    quran_role:
      'Necm 53:19’da Mekke çevresinde kutsanan sahte tapınma nesnelerinden biri olarak reddedilir.',
    translation_principle: DEFAULT_SYMBOL_PRINCIPLE,
    match_patterns: ['Uzzâ', 'Uzza'],
  },
  {
    id: 'menat',
    turkish: 'Menât',
    arabic: 'مَنَوٰة',
    lemmas: ['manaw`p'],
    category: 'simge',
    category_label: PROPER_NAME_CATEGORY_LABELS.simge,
    occurrences: 1,
    origin_meaning:
      'Arapça “m-n-y” (pay ayırmak, kader/yazgı) kökünden gelir; yazgı dağıttığı sanılan putun adıdır.',
    quran_role:
      'Necm 53:20’de Lât ve Uzzâ ile birlikte insanların kendi kuruntularıyla kutsadığı geçersiz semboller arasında anılır.',
    translation_principle: DEFAULT_SYMBOL_PRINCIPLE,
    match_patterns: ['Menât', 'Menat'],
  },
  {
    id: 'baal',
    turkish: 'Baal',
    arabic: 'بَعْل',
    lemmas: ['baEol2'],
    category: 'simge',
    category_label: PROPER_NAME_CATEGORY_LABELS.simge,
    occurrences: 1,
    origin_meaning:
      'Sâmî dillerde “efendi, sahip” (ba‘l) anlamına gelir; eski Ken’ân ve Fenike’de bereket/fırtına tanrısı sayılan putun adıdır.',
    quran_role:
      'Sâffât 37:125’te İlyâs peygamberin topluluğuna “en güzel yaratıcıyı bırakıp Baal’a mı yakarıyorsunuz?” sorusunda geçer.',
    translation_principle: DEFAULT_SYMBOL_PRINCIPLE,
    match_patterns: ['Baal'],
  },
  {
    id: 'vedd',
    turkish: 'Vedd',
    arabic: 'وَدّ',
    lemmas: ['wad~'],
    category: 'simge',
    category_label: PROPER_NAME_CATEGORY_LABELS.simge,
    occurrences: 1,
    origin_meaning:
      'Arapça “v-d-d” (sevgi, bağlılık) kökünden gelir; Nûh dönemindeki topluluğun kutsadığı putlardan biridir.',
    quran_role:
      'Nûh 71:23’te halkın Nûh’un tevhid çağrısına direnirken “sakın bırakmayın” dediği beş putun ilki olarak anılır.',
    translation_principle: DEFAULT_SYMBOL_PRINCIPLE,
    match_patterns: ['Vedd'],
  },
  {
    id: 'suva',
    turkish: 'Suvâ',
    arabic: 'سُوَاع',
    lemmas: ['suwaAE'],
    category: 'simge',
    category_label: PROPER_NAME_CATEGORY_LABELS.simge,
    occurrences: 1,
    origin_meaning:
      'Nûh dönemindeki topluluğun taptığı, eski Arap geleneğinde kadın suretinde anılan putun özel adıdır.',
    quran_role:
      'Nûh 71:23’te tevhid çağrısına karşı korunan beş puttan biri olarak geçer.',
    translation_principle: DEFAULT_SYMBOL_PRINCIPLE,
    match_patterns: ['Suvâ', 'Suva'],
  },
  {
    id: 'yegus',
    turkish: 'Yeğûs',
    arabic: 'يَغُوث',
    lemmas: ['yaguwv'],
    category: 'simge',
    category_label: PROPER_NAME_CATEGORY_LABELS.simge,
    occurrences: 1,
    origin_meaning:
      'Arapça “ğ-v-s” (yardıma koşmak, imdat etmek) kökünden “yardım eden” sanılan putun adıdır.',
    quran_role:
      'Nûh 71:23’te Nûh’un topluluğunun vazgeçmeyi reddettiği beş puttan biri olarak anılır.',
    translation_principle: DEFAULT_SYMBOL_PRINCIPLE,
    match_patterns: ['Yeğûs', 'Yeğus'],
  },
  {
    id: 'yeuk',
    turkish: 'Yeûk',
    arabic: 'يَعُوق',
    lemmas: ['yaEuwq'],
    category: 'simge',
    category_label: PROPER_NAME_CATEGORY_LABELS.simge,
    occurrences: 1,
    origin_meaning:
      'Arapça “a-v-k” (engel olmak, alıkoymak) kökünden “kötülüğü engelleyen” sanılan putun adıdır.',
    quran_role:
      'Nûh 71:23’te Nûh’un topluluğunun körü körüne bağlı kaldığı beş puttan biri olarak anılır.',
    translation_principle: DEFAULT_SYMBOL_PRINCIPLE,
    match_patterns: ['Yeûk', 'Yeuk'],
  },
  {
    id: 'nesr',
    turkish: 'Nesr',
    arabic: 'نَسْر',
    lemmas: ['nasor'],
    category: 'simge',
    category_label: PROPER_NAME_CATEGORY_LABELS.simge,
    occurrences: 1,
    origin_meaning:
      'Arapçada “kartal / akbaba” anlamına gelen, güç simgesi olarak kutsanmış putun özel adıdır.',
    quran_role:
      'Nûh 71:23’te Nûh’un topluluğunun bırakmak istemediği beş putun sonuncusu olarak geçer.',
    translation_principle: DEFAULT_SYMBOL_PRINCIPLE,
    match_patterns: ['Nesr'],
  },

  // =========================================================================
  // 8. ÖZEL İFADE / TERİM (1)
  // =========================================================================
  {
    id: 'raina',
    turkish: 'Raina (Râinâ)',
    arabic: 'رَٰعِنَا',
    lemmas: ['raAEi'],
    category: 'ifade',
    category_label: PROPER_NAME_CATEGORY_LABELS.ifade,
    occurrences: 2,
    origin_meaning:
      'Arapça ر-ع-ي kökünden “bizi gözet, halimizi kolla” anlamında olağan bir hitaptır; ancak dili eğip bükerek telaffuz edildiğinde “çobanımız / bizi güt”, ر-ع-ن kökünden “ahmak / savruk” veya Sâmî dillerdeki “kötümüz” çağrışımına çekilebilen çift anlamlı bir kelime oyununa dönüşür.',
    quran_role:
      'Bakara 2:104’te inananlara bu ifadeyi kullanmamaları ve onun yerine çarpıtmaya kapalı olan “Unzurnâ” (Bizi gözet / bize bakıp süre tanı) sözünü seçmeleri öğütlenir; Nisâ 4:46’da ise bu sözün diller bükülerek yaşam düzenine dil uzatmak için kullanıldığı açıklanır.',
    translation_principle:
      'Bakara 2:104’teki yasak genel bir anlama değil doğrudan bu sesli ifadeye yönelik olduğu için çeviride parantez açılmadan “Raina” biçiminde özgün söylenişiyle korunur; kök ve bağlam açıklaması bu bilgi kartında sunulur.',
    match_patterns: ['Râinâ', 'Raina'],
  },
];

// Index by Buckwalter lemma for instant O(1) lookup from Arabic word clicks / QAC morphology
const BY_LEMMA = new Map<string, ProperNameInfo>();
const BY_ID = new Map<string, ProperNameInfo>();
const PATTERN_TO_INFO = new Map<string, ProperNameInfo>();

for (const entry of PROPER_NAMES_DICTIONARY) {
  BY_ID.set(entry.id, entry);
  for (const lem of entry.lemmas) {
    BY_LEMMA.set(lem, entry);
  }
  for (const pat of entry.match_patterns) {
    PATTERN_TO_INFO.set(pat, entry);
  }
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Build a single compiled case-sensitive regex sorted longest-first (so "Âdemoğulları" matches before "Âdem", "İsrailoğulları" before "İsrail")
const SORTED_PATTERNS = Array.from(PATTERN_TO_INFO.keys()).sort((a, b) => b.length - a.length);

// Matches an exact capitalized proper name stem, optionally followed by Turkish possessive/case apostrophe suffix (e.g. Âdem'e, Musa'yı, İsrail'in)
// OR Turkish attached plural/case suffixes directly on compound stems like Âdemoğullarının, İsrailoğullarına, Yahudilerden, Nasranilere.
const COMPOUND_SUFFIXABLE_STEMS = new Set([
  'Âdemoğulları',
  'Ademoğulları',
  'İsrâiloğulları',
  'İsrailoğulları',
  'Yahudiler',
  'Nasrânîler',
  'Nasraniler',
  'Hristiyanlar',
  'Sâbiîler',
  'Sabiiler',
  'Mecûsîler',
  'Mecusiler',
]);

const COMPOUND_PATTERNS = SORTED_PATTERNS.filter((p) => COMPOUND_SUFFIXABLE_STEMS.has(p));
const STANDARD_PATTERNS = SORTED_PATTERNS.filter((p) => !COMPOUND_SUFFIXABLE_STEMS.has(p));

const PROPER_NAME_TOKEN_REGEX = new RegExp(
  `(?<![\\p{L}])(?:(?:${COMPOUND_PATTERNS.map(escapeRegExp).join('|')})(?:['’]?[a-zçğıöşü]+)?|(?:${STANDARD_PATTERNS.map(escapeRegExp).join('|')})(?:['’][a-zçğıöşü]+)?)(?![\\p{L}])`,
  'gu'
);

export interface ProperNameTextSegment {
  text: string;
  info: ProperNameInfo | null;
}

/**
 * Resolves a single matched surface token (e.g. "Âdem'e", "İsrailoğullarına", "Firavun'un")
 * back to its ProperNameInfo entry.
 */
function resolveMatchedToken(token: string): ProperNameInfo | null {
  const apostropheIdx = token.search(/['’]/);
  const base = apostropheIdx >= 0 ? token.slice(0, apostropheIdx) : token;
  const direct = PATTERN_TO_INFO.get(base);
  if (direct) return direct;
  // Compound stems with attached Turkish suffixes (e.g. "İsrailoğullarına", "Yahudilerden")
  for (const stem of COMPOUND_PATTERNS) {
    if (base.startsWith(stem)) {
      return PATTERN_TO_INFO.get(stem) ?? null;
    }
  }
  return null;
}

/**
 * Splits a Turkish translation string into plain text and interactive proper-name spans,
 * preserving the exact original text character-for-character (zero parentheses added).
 */
export function segmentTextWithProperNames(text: string): ProperNameTextSegment[] {
  if (!text) return [];
  const segments: ProperNameTextSegment[] = [];
  PROPER_NAME_TOKEN_REGEX.lastIndex = 0;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = PROPER_NAME_TOKEN_REGEX.exec(text)) !== null) {
    const matchedStr = match[0];
    const start = match.index;
    const info = resolveMatchedToken(matchedStr);
    if (!info) continue;

    // Extra safety guard for ultra-short stems like "Ad" or "Lat":
    // Never trigger if lowercase or part of a common sentence-starting word.
    if (info.require_capitalized_standalone) {
      const base = matchedStr.split(/['’]/)[0];
      if (base === 'Ad') {
        // Standalone capitalized "Ad" (e.g. "Ad topluluğu", "Ad'ın", "Ad, Firavun", "Ad da yalanladı", "Semud ile Ad")
        // Never matches "Adı/Adın/Adlar" because STANDARD_PATTERNS requires apostrophe or word boundary.
        // Guard only against hypothetical Turkish "Ad koymak / Ad vermek" sentence openings.
        const after = text.slice(start + matchedStr.length, start + matchedStr.length + 20);
        if (/^\s+(?:koy|ver|olarak|sahi|ve\s+soyad)/i.test(after)) {
          continue;
        }
      }
      if (base === 'Salih') {
        // Guard against adjective usage like "Salih amel"
        const after = text.slice(start + matchedStr.length, start + matchedStr.length + 18);
        if (/^\s+(?:amel|iş|kul|kims)/i.test(after)) {
          continue;
        }
      }
    }

    if (start > lastIndex) {
      segments.push({ text: text.slice(lastIndex, start), info: null });
    }
    segments.push({ text: matchedStr, info });
    lastIndex = start + matchedStr.length;
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex), info: null });
  }
  return segments;
}

/**
 * Extracts unique ProperNameInfo entries appearing in a Turkish translation string,
 * preserving their order of appearance.
 */
export function extractProperNamesFromText(text: string): ProperNameInfo[] {
  const seen = new Set<string>();
  const found: ProperNameInfo[] = [];
  for (const seg of segmentTextWithProperNames(text)) {
    if (seg.info && !seen.has(seg.info.id)) {
      seen.add(seg.info.id);
      found.push(seg.info);
    }
  }
  return found;
}

export function getProperNameByLemma(lemmaBw: string): ProperNameInfo | null {
  if (!lemmaBw) return null;
  return BY_LEMMA.get(lemmaBw) ?? null;
}

export function getProperNameById(id: string): ProperNameInfo | null {
  return BY_ID.get(id) ?? null;
}

function normalizeArabicProperSurface(s: string): string {
  return s
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u0653-\u0655]/g, '')
    .replace(/ءا/g, 'ا')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[ىيئ]/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/وٰ/g, 'و')
    .trim();
}

function stripMedialAlefs(s: string): string {
  if (s.length <= 2) return s;
  return s[0] + s.slice(1).replace(/ا/g, '');
}

export function getProperNameByArabicSurface(normalizedArabic: string): ProperNameInfo | null {
  if (!normalizedArabic) return null;
  const target = normalizeArabicProperSurface(normalizedArabic);
  const targetNoAl = target.replace(/^ال/, '');
  const targetCons = stripMedialAlefs(targetNoAl);
  for (const entry of PROPER_NAMES_DICTIONARY) {
    const parts = entry.arabic.split('/').map((p) => normalizeArabicProperSurface(p));
    for (const part of parts) {
      const partNoAl = part.replace(/^ال/, '');
      if (part === target || partNoAl === targetNoAl) {
        return entry;
      }
      if (partNoAl.length >= 4 && stripMedialAlefs(partNoAl) === targetCons) {
        return entry;
      }
    }
  }
  return null;
}
