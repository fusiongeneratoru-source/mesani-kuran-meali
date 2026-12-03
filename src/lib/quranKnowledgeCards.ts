export type KnowledgeCardCategory =
  | 'all'
  | 'nebiler'
  | 'sayilar'
  | 'kavramlar'
  | 'doga'
  | 'kisiler'
  | 'sureler';

export interface KnowledgeCardRootRef {
  arabic: string;
  label: string;
  slug: string;
}

export interface QuranKnowledgeCard {
  id: string;
  category: Exclude<KnowledgeCardCategory, 'all'>;
  question: string;
  shortAnswer: string;
  answer: string;
  rootNote: string;
  surahNumbers: number[];
  ayahRefs: string[];
  roots: KnowledgeCardRootRef[];
}

export interface KnowledgeCategoryMeta {
  id: KnowledgeCardCategory;
  label: string;
  shortLabel: string;
}

export const KNOWLEDGE_CATEGORIES: KnowledgeCategoryMeta[] = [
  { id: 'all', label: 'Tümü', shortLabel: 'Tümü' },
  { id: 'nebiler', label: 'Nebiler ve Kıssalar', shortLabel: 'Nebiler' },
  { id: 'sayilar', label: 'Sayılar ve Ölçüler', shortLabel: 'Sayılar' },
  { id: 'kavramlar', label: 'Kavram ve Kökler', shortLabel: 'Kavramlar' },
  { id: 'doga', label: 'Doğa ve Kozmos', shortLabel: 'Kozmos' },
  { id: 'kisiler', label: 'Kişiler ve Topluluklar', shortLabel: 'Topluluklar' },
  { id: 'sureler', label: 'Sureler ve Yapı', shortLabel: 'Sureler' },
];

export const CATEGORY_LABELS: Record<Exclude<KnowledgeCardCategory, 'all'>, string> = {
  nebiler: 'Nebiler ve Kıssalar',
  sayilar: 'Sayılar ve Ölçüler',
  kavramlar: 'Kavram ve Kökler',
  doga: 'Doğa ve Kozmos',
  kisiler: 'Kişiler ve Topluluklar',
  sureler: 'Sureler ve Yapı',
};

export const QURAN_KNOWLEDGE_CARDS: QuranKnowledgeCard[] = [
  // =========================================================================
  // 1. NEBİLER VE KISSALAR (10 kart)
  // =========================================================================
  {
    id: 'yusuf-kardes-yildiz',
    category: 'nebiler',
    question: 'Yûsuf nebi kaç kardeşti ve düşünde kaç yıldız gördü?',
    shortAnswer: 'Kendisiyle birlikte 12 kardeş (11 kardeşi vardı); düşünde 11 parlak yıldız, güneş ve ay gördü.',
    answer:
      'Yûsuf, babası Ya‘kûb’a düşünde on bir parlak yıldızın (kevkeb), güneşin ve ayın kendisine saygıyla baş eğdiğini anlatır. Kıssanın sonunda ana-babasını yönetim makamına oturttuğunda bütün kardeşleriyle birlikte bu düş gerçek olur; Yûsuf ile öz kardeşi dışındaki on ağabeyiyle toplam on iki kardeştirler.',
    rootNote:
      'ك-و-ك-ب (kevkeb) gökyüzünde parlak biçimde ışıldayan yıldız/gezegen kütlesini; أ-خ-و (ihvet) aynı kökten gelen kardeşlik bağını; س-ج-د (sücûd) ise bu bağlamda saygıyla baş eğmeyi bildirir.',
    surahNumbers: [12],
    ayahRefs: ['12:4', '12:8', '12:100'],
    roots: [
      { arabic: 'ك-و-ك-ب', label: 'Kevkeb', slug: 'kevkeb_ve_kevakib_gokyuzunde_parildayan_gezegen_ve_yildiz_kutlesi_kwkb' },
      { arabic: 'أ-خ-و', label: 'İhvet / Kardeş', slug: 'ah_uht_ihvet_ihvan_axw' },
      { arabic: 'ر-أ-ي', label: 'Rüya / Görüm', slug: 'rey_ruya_ray' },
    ],
  },
  {
    id: 'ibrahim-babasi-azer',
    category: 'nebiler',
    question: 'İbrâhîm nebinin babasının adı neydi?',
    shortAnswer: 'Kur’an’da İbrâhîm’in babası “Âzer” adıyla anılır.',
    answer:
      'En‘âm Suresi’nde İbrâhîm’in babası Âzer’e yönelerek yontulmuş putları (asnâm) sığınak ve otorite edinmesini sorguladığı aktarılır. İbrâhîm, babasına son derece yumuşak bir dille seslenip gerçeğe çağırır; ancak onun düşmanlığı kesinleşince sorumluluk bağını ayırır.',
    rootNote:
      'أ-ب-و (eb) yetiştirici baba ve ata bağını; ص-ن-م (sanem / asnâm) elde yontulup ilâhlaştırılan putları anlatır.',
    surahNumbers: [6, 9, 19],
    ayahRefs: ['6:74', '19:42', '9:114'],
    roots: [
      { arabic: 'أ-ب-و', label: 'Eb / Baba', slug: 'eb_ebeveyn_aba_abw' },
      { arabic: 'ص-ن-م', label: 'Sanem / Yontu', slug: 'Snm_asnam' },
      { arabic: 'ن-ب-أ', label: 'Nebî', slug: 'nebe_nebi_nba' },
    ],
  },
  {
    id: 'yusuf-uc-gomlek',
    category: 'nebiler',
    question: 'Yûsuf kıssasında gömlek (kamîs) kaç kez dönüm noktası olur?',
    shortAnswer: 'Üç kez: sahte kanlı gömlek, arkadan yırtılan gömlek ve babasının gözlerini açan gömlek.',
    answer:
      'Yûsuf’un gömleği kıssanın üç temel kanıtıdır: Kardeşleri onu kuyuya (cübb) atıp üzerine yalan kan bulaştırdıkları gömleği getirir; Mısır’da gömleğin arkadan yırtılması Yûsuf’un suçsuzluğunu ispatlar; sonunda Mısır’dan gönderilen gömlek babası Ya‘kûb’un yüzüne sürülünce yeniden görmeye başlar.',
    rootNote:
      'ق-م-ص (kamîs) bedeni saran gömleği; ج-ب-ب (cübb) taş örülmemiş derin su kuyusunu; ب-ص-ر (basîr) hem gözle görmeyi hem iç kavrayışı ifade eder.',
    surahNumbers: [12],
    ayahRefs: ['12:18', '12:27', '12:93'],
    roots: [
      { arabic: 'ق-م-ص', label: 'Kamîs / Gömlek', slug: 'qms' },
      { arabic: 'ج-ب-ب', label: 'Cübb / Kuyu', slug: 'jbb' },
      { arabic: 'ب-ص-ر', label: 'Basar / Görme', slug: 'basar_basiret_bsr' },
    ],
  },
  {
    id: 'nuh-gemisi-cudi',
    category: 'nebiler',
    question: 'Nûh’un gemisi taşkın çekilince nereye oturdu?',
    shortAnswer: 'Hûd Suresi’ne göre gemi “Cûdî” üzerine oturdu.',
    answer:
      'Yeryüzüne suyunu yutması, gökyüzüne de tutması buyurulunca sular çekilir, iş sonuçlanır ve Nûh’un gemisi (fülk) Cûdî üzerine yerleşir. Kur’an, gemiyi insanlık için ibretlik bir gösterge (âyet) olarak bırakıldığını bildirir.',
    rootNote:
      'ف-ل-ك (fülk) sular üzerinde yarıp ilerleyen gemiyi; ط-و-ف (tûfân) her yanı çepeçevre kuşatan büyük su taşkınını karşılar.',
    surahNumbers: [11, 29, 54],
    ayahRefs: ['11:44', '29:15', '54:13'],
    roots: [
      { arabic: 'ف-ل-ك', label: 'Fülk / Gemi', slug: 'fulk_ve_felek_denizde_yol_alan_gemi_ve_dairesel_goksel_yorunge_flk' },
      { arabic: 'ط-و-ف', label: 'Tûfân / Kuşatan Taşkın', slug: 'tavaf_taife_ve_tufan_cevrede_dolasmak_kusatmak_ve_odak_etrafinda_kumelenen_kesim_twf' },
    ],
  },
  {
    id: 'musa-dokuz-ayet',
    category: 'nebiler',
    question: 'Mûsâ’ya Firavun ve çevresine karşı kaç açık gösterge (âyet) verildi?',
    shortAnswer: 'Dokuz açık gösterge (tis‘a âyâtin beyyinât) verildi.',
    answer:
      'İsrâ ve Neml surelerinde Mûsâ’ya dokuz açık gösterge verildiği bildirilir. A‘râf Suresi’nde asâ, bembeyaz çıkan el, kuraklık/ürün kıtlığı yılları, taşkın, çekirge, haşere, kurbağalar ve kan bu göstergeler zincirinde tek tek sayılır.',
    rootNote:
      'أ-ي-ي (âyet) bir gerçeği açıkça işaret eden kanıt ve göstergeyi; ع-ص-و (asâ) dayanılan değneği ve Mûsâ kıssasındaki hakikat işaretini ifade eder.',
    surahNumbers: [7, 17, 27],
    ayahRefs: ['17:101', '27:12', '7:133'],
    roots: [
      { arabic: 'أ-ي-ي', label: 'Âyet / Gösterge', slug: 'ayet_ayy' },
      { arabic: 'ع-ص-و', label: 'Asâ / Değnek', slug: 'esw_asa' },
    ],
  },
  {
    id: 'yunus-balik-nun',
    category: 'nebiler',
    question: '“Zü’n-Nûn” (Balık Sahibi) diye anılan nebi kimdir ve karanlıkta nasıl yakardı?',
    shortAnswer: 'Yûnus nebidir; karanlıklar içinde sorumluluğu üstlenerek Allah’ı tüm eksikliklerden arındırdı.',
    answer:
      'Topluluğundan öfkeyle ayrılan Yûnus gemiden atılınca büyük bir balık (hût) tarafından yutulur. Karanlıklar içinde “Senden başka mutlak sığınak yoktur; sen her türlü eksiklikten arınıksın; kuşkusuz ben ölçüyü bozanlardan oldum” diyerek içtenlikle yönelir ve esenlikle kıyıya çıkarılır.',
    rootNote:
      'ح-و-ت (hût) büyük balığı; س-ب-ح (tesbîh / sübhân) Allah’ı her türlü eksiklikten arındırıp yücelterek akışta kalmayı anlatır.',
    surahNumbers: [21, 37, 68],
    ayahRefs: ['21:87', '37:142', '68:48'],
    roots: [
      { arabic: 'ح-و-ت', label: 'Hût / Büyük Balık', slug: 'Hwt' },
      { arabic: 'س-ب-ح', label: 'Tesbîh / Arındırma', slug: 'sebh_tesbih_subhan_sbh' },
      { arabic: 'ظ-ل-م', label: 'Zulumât / Karanlık', slug: 'zulum_zulumat_zlm' },
    ],
  },
  {
    id: 'suleyman-hudhud-sebe',
    category: 'nebiler',
    question: 'Süleymân’a Sebe ülkesinden haberi hangi kuş getirdi?',
    shortAnswer: 'Hüdhüd kuşu, güneşe secde eden Sebe topluluğunun haberini getirdi.',
    answer:
      'Süleymân kuşları denetlerken Hüdhüd’ü göremez. Kısa süre sonra dönen Hüdhüd, Sebe’den kesin bir haber (nebe’in yakîn) getirdiğini; orada bir kadının hüküm sürdüğünü ve halkın Allah’ı bırakıp güneşe baş eğdiğini bildirir.',
    rootNote:
      'ه-د-ه-د (hüdhüd) ibibik/çavuş kuşunu; ن-ب-أ (nebe’) sıradan sözü değil büyük ve sarsıcı haberi anlatır.',
    surahNumbers: [27],
    ayahRefs: ['27:20', '27:22', '27:24'],
    roots: [
      { arabic: 'ه-د-ه-د', label: 'Hüdhüd', slug: 'hdhd' },
      { arabic: 'ط-ي-ر', label: 'Tayr / Kuş', slug: 'tayr_tair_ve_tetayyur_kanatli_ucus_ugursuzluk_hurafesi_ve_eylem_akibeti_tyr' },
      { arabic: 'ش-م-س', label: 'Şems / Güneş', slug: 'sems_yorungesinde_surekli_akan_isi_ve_isik_kandili_gunes_sms' },
    ],
  },
  {
    id: 'salih-disi-deve',
    category: 'nebiler',
    question: 'Semûd topluluğuna kanıt olarak hangi canlı verildi ve su sırası nasıldı?',
    shortAnswer: 'Sâlih nebi aracılığıyla dişi deve (nâka) verildi; bir gün onun, bir gün topluluğun su içme sırası vardı.',
    answer:
      'Semûd topluluğuna açık bir gösterge ve sınama olarak Allah’ın dişi devesi bırakılır ve su paylaşımı nöbetleşe belirlenir. Ancak topluluk azgınlaşıp devenin bacaklarını keser; bunun üzerine sarsıcı bir çığlık onları yurtlarında yakalar.',
    rootNote:
      'ن-و-ق (nâka) dişi deveyi; ف-ت-ن (fitne) potada eriterek gerçek niteliği açığa çıkaran sınamayı anlatır.',
    surahNumbers: [7, 26, 54, 91],
    ayahRefs: ['7:73', '26:155', '54:27', '91:13'],
    roots: [
      { arabic: 'ن-و-ق', label: 'Nâka / Dişi Deve', slug: 'nwq' },
      { arabic: 'ف-ت-ن', label: 'Fitne / Sınama', slug: 'fitne_futun_meftun_sinama_pota_baski_ftn' },
    ],
  },
  {
    id: 'meryem-hurma-isa-besik',
    category: 'nebiler',
    question: 'Meryem doğum sancısı sırasında hangi ağacın gövdesini silkeledi ve Îsâ nerede konuştu?',
    shortAnswer: 'Hurma ağacının (nahle) gövdesini silkeledi; Îsâ daha beşikteyken (mehd) konuştu.',
    answer:
      'Meryem doğum sancısıyla bir hurma ağacının gövdesine yaslandığında, ağacı kendine doğru silkelemesi ve taze hurmalardan yiyip pınardan içmesi bildirilir. Topluluğu onu kınayınca Meryem çocuğa işaret eder; Îsâ beşikteyken Allah’ın kulu olduğunu, kendisine kitap ve nebilik verildiğini açıklar.',
    rootNote:
      'ن-خ-ل (nahle) hurma ağacını; م-ه-د (mehd) bebek için düzleştirilip hazırlanan beşik ve güvenli zemini anlatır.',
    surahNumbers: [3, 19],
    ayahRefs: ['19:23', '19:25', '19:29', '19:30'],
    roots: [
      { arabic: 'ن-خ-ل', label: 'Nahl / Hurma', slug: 'nxl' },
      { arabic: 'م-ه-د', label: 'Mehd / Beşik', slug: 'mhd' },
      { arabic: 'ص-و-م', label: 'Savm / Susma Orucu', slug: 'savm_siyam_kendini_tutma_oz_denetim_swm' },
    ],
  },
  {
    id: 'ibrahim-ismail-kabe',
    category: 'nebiler',
    question: 'Kâbe’nin (Beyt) temellerini birlikte yükselten baba ve oğul kimlerdir?',
    shortAnswer: 'İbrâhîm ve oğlu İsmâîl, Beyt’in temellerini birlikte yükseltti.',
    answer:
      'Bakara Suresi’nde İbrâhîm ile İsmâîl’in Beyt’in temellerini yükseltirken “Rabbimiz, bizden kabul buyur; soyumuzdan sana gönülden teslim olan bir topluluk çıkar” diye yakardıkları aktarılır. Hac Suresi’nde ise bu evin tüm insanlık için arındırılıp açık tutulması emredilir.',
    rootNote:
      'ب-ي-ت (beyt) sığınılıp gece kalınan barınak ve merkez evi; س-ل-م (islâm / teslimiyet) çatışmasız esenlik içinde Allah’a yönelmeyi bildirir.',
    surahNumbers: [2, 3, 22],
    ayahRefs: ['2:127', '3:96', '22:26'],
    roots: [
      { arabic: 'ب-ي-ت', label: 'Beyt / Ev', slug: 'beyt_barinak_hane_geceleme_byt' },
      { arabic: 'ح-ج-ج', label: 'Hacc / Büyük Yöneliş', slug: 'huccet_muhacce_buyuk_yonelis_hjj' },
      { arabic: 'س-ل-م', label: 'Teslimiyet / Esenlik', slug: 'selam_teslimiyet_slm' },
    ],
  },

  // =========================================================================
  // 2. SAYILAR VE ÖLÇÜLER (10 kart)
  // =========================================================================
  {
    id: 'nuh-950-yil',
    category: 'sayilar',
    question: 'Nûh nebi kendi topluluğu arasında kaç yıl kaldı?',
    shortAnswer: 'Ankebût Suresi’ne göre “elli yıl eksik bin yıl”, yani 950 yıl kaldı.',
    answer:
      'Kur’an, Nûh’un topluluğu arasında kalış süresini “elfe senetin illâ hamsîne ‘âmen” (elli yıl eksik bin yıl) ifadesiyle bildirir. Bu uzun sürenin ardından ölçüyü bozup direnen topluluğu büyük taşkın yakalar.',
    rootNote:
      'ل-ب-ث (lübs) belirli bir zaman dilimi boyunca bir yerde bekleyip kalmayı ve sürmeyi anlatır.',
    surahNumbers: [29],
    ayahRefs: ['29:14'],
    roots: [
      { arabic: 'ل-ب-ث', label: 'Lübs / Kalma Süresi', slug: 'lubs_belirli_bir_sure_bekleyip_kalmak_ve_oyalanmak_lbv' },
      { arabic: 'ع-د-د', label: 'Aded / Sayı', slug: 'add_aded_iddet_idad_saymak_sayi_hazirlamak_edd' },
    ],
  },
  {
    id: 'ashab-i-kehf-309-yil',
    category: 'sayilar',
    question: 'Mağara arkadaşları (Ashâb-ı Kehf) mağarada kaç yıl kaldı ve sayıları kesin midir?',
    shortAnswer: '300 yıl ve buna 9 yıl eklendi (309 yıl); kişi sayılarıysa Kur’an’da kesinleşmeden bırakılır.',
    answer:
      'Kehf Suresi, insanların “Üçtürler dördüncüleri köpekleridir / beştirler / yedidirler” diye tahmin yürüttüğünü, gerçek sayıyı ancak Rabbin bildiğini söyler. Kaldıkları süre ise “üç yüz yıl ve dokuz daha eklediler” diye verilir; köpeğin adı Kur’an’da geçmez.',
    rootNote:
      'ك-ه-ف (kehf) dağ içindeki geniş mağarayı; ك-ل-ب (kelb) eşikte ön ayaklarını uzatan köpeği; ل-ب-ث (lübs) uykuda geçen kalış süresini bildirir.',
    surahNumbers: [18],
    ayahRefs: ['18:18', '18:22', '18:25'],
    roots: [
      { arabic: 'ك-ه-ف', label: 'Kehf / Mağara', slug: 'khf' },
      { arabic: 'ك-ل-ب', label: 'Kelb / Köpek', slug: 'klb' },
      { arabic: 'ل-ب-ث', label: 'Lübs / Kalış', slug: 'lubs_belirli_bir_sure_bekleyip_kalmak_ve_oyalanmak_lbv' },
    ],
  },
  {
    id: 'yedi-gok-katmani',
    category: 'sayilar',
    question: 'Kur’an’da gökler kaç katman olarak yaratılmıştır?',
    shortAnswer: 'Birbiriyle tam uyum içinde yedi gök (seb‘a semâvât) olarak düzenlenmiştir.',
    answer:
      'Bakara, Mülk ve Nûh surelerinde yedi göğün birbiri üstüne (tıbâkâ) tam bir dengeyle yaratıldığı ve bakıldığında hiçbir çatlak ya da dengesizlik görülemeyeceği vurgulanır.',
    rootNote:
      'س-ب-ع (seb‘) yedi sayısını ve katmanlı tamlığı; س-م-و (semâ) yukarıda yükselen tüm göksel alanı ifade eder.',
    surahNumbers: [2, 67, 71],
    ayahRefs: ['2:29', '67:3', '71:15'],
    roots: [
      { arabic: 'س-ب-ع', label: 'Seb‘ / Yedi', slug: 'seb_ve_sebu_yedi_katmanli_tamlik_ve_yirtici_hayvan_sbe' },
      { arabic: 'س-م-و', label: 'Semâ / Gök', slug: 'sema_isim_smw' },
      { arabic: 'خ-ل-ق', label: 'Halk / Yaratılış', slug: 'halk_hlk' },
    ],
  },
  {
    id: 'on-iki-ay-dort-haram-ay',
    category: 'sayilar',
    question: 'Allah katında bir yıldaki ay sayısı kaçtır ve kaçı dokunulmaz (haram) aydır?',
    shortAnswer: 'Bir yıl 12 kamerî aydır; bunların 4’ü dokunulmaz (haram) aylardır.',
    answer:
      'Tevbe Suresi’nde göklerin ve yerin yaratıldığı günden beri Allah’ın yasasında ayların sayısının on iki olduğu, bunlardan dördünün savaşın ve saldırının yasaklandığı dokunulmaz aylar olduğu bildirilir.',
    rootNote:
      'ش-ه-ر (şehr) hilalin döngüsüyle açıkça görülen kamerî ay birimini; ح-ر-م (haram) dokunulmazlık sınırını anlatır.',
    surahNumbers: [9],
    ayahRefs: ['9:36'],
    roots: [
      { arabic: 'ش-ه-ر', label: 'Şehr / Ay', slug: 'sehr_hilal_dongusune_dayali_kameri_ay_birimi_shr' },
      { arabic: 'ح-ر-م', label: 'Haram / Dokunulmaz', slug: 'haram_mahrum_hrm' },
      { arabic: 'ع-د-د', label: 'Aded / Sayı', slug: 'add_aded_iddet_idad_saymak_sayi_hazirlamak_edd' },
    ],
  },
  {
    id: 'musa-on-iki-pinar-boy',
    category: 'sayilar',
    question: 'Mûsâ asâsıyla kayaya vurduğunda kaç pınar fışkırdı?',
    shortAnswer: 'İsrâîloğullarının 12 boyu (esbât) için 12 ayrı pınar fışkırdı.',
    answer:
      'Çölde susuz kalan topluluk için Mûsâ’ya asâsıyla taşa vurması bildirilir. Taştan on iki pınar fışkırır ve on iki koldan oluşan her topluluk kendi içeceği kaynağı açıkça tanır.',
    rootNote:
      'س-ب-ط (esbât) aynı kökten dallanıp yayılan boyları; ع-ص-و (asâ) Mûsâ’nın elindeki hakikat göstergesini anlatır.',
    surahNumbers: [2, 7],
    ayahRefs: ['2:60', '7:160'],
    roots: [
      { arabic: 'س-ب-ط', label: 'Esbât / Boylar', slug: 'sbT' },
      { arabic: 'ع-ص-و', label: 'Asâ', slug: 'esw_asa' },
      { arabic: 'م-و-ه', label: 'Mâ / Su', slug: 'ma_su_hayat_kaynagi_yaratilis_tufan_mwh' },
    ],
  },
  {
    id: 'musa-medyen-sekiz-on-yil',
    category: 'sayilar',
    question: 'Mûsâ Medyen’de kaç yıl çalışmak üzere sözleşme yaptı?',
    shortAnswer: 'En az 8 yıl (sekiz dönem); kendisi tamamlarsa 10 yıl.',
    answer:
      'Mısır’dan Medyen’e giden Mûsâ, iki kadının sürüsüne su verdikten sonra babalarıyla sekiz dönem çalışma sözleşmesi yapar. Sözleşmede “On yıla tamamlarsan o senin gönlünden kopandır” denilerek adil bir üst sınır konur.',
    rootNote:
      'ع-ش-ر (aşr) on sayısını ve ortak yaşam ölçüsünü; ع-ه-د (ahid) tarafları bağlayan sözleşmeyi ifade eder.',
    surahNumbers: [28],
    ayahRefs: ['28:27', '28:28'],
    roots: [
      { arabic: 'ع-ش-ر', label: 'Aşr / On', slug: 'asr_ve_muasere_on_sayisi_onda_bir_ve_kaynasip_birlikte_yasama_esr' },
      { arabic: 'ع-ه-د', label: 'Ahid / Sözleşme', slug: 'ahid_muahede_sozlesme_gozetim_ehd' },
    ],
  },
  {
    id: 'kirk-gece-mikat',
    category: 'sayilar',
    question: 'Mûsâ’ya Tûr’da belirlenen buluşma süresi (mîkât) kaç geceydi?',
    shortAnswer: 'Önce 30 gece belirlendi, ardından 10 gece daha eklenerek 40 geceye tamamlandı.',
    answer:
      'A‘râf Suresi’nde Mûsâ ile otuz gece için sözleşildiği, buna on gece daha eklenerek Rabbinin belirlediği vaktin kırk geceye tamamlandığı anlatılır. Bakara 2:51 de bu kırk gecelik süreci doğrudan anar.',
    rootNote:
      'ل-ي-ل (leyl) gece zaman dilimini; ع-ش-ر (aşr) eklenen onluk tamamlayıcı ölçüyü gösterir.',
    surahNumbers: [2, 7],
    ayahRefs: ['7:142', '2:51'],
    roots: [
      { arabic: 'ل-ي-ل', label: 'Leyl / Gece', slug: 'leyl_leyle_leyali_lyl' },
      { arabic: 'ع-ش-ر', label: 'Aşr / On', slug: 'asr_ve_muasere_on_sayisi_onda_bir_ve_kaynasip_birlikte_yasama_esr' },
    ],
  },
  {
    id: 'kadir-gecesi-bin-ay',
    category: 'sayilar',
    question: 'Kadir Gecesi (Leyletü’l-Kadr) kaç aydan daha değerlidir?',
    shortAnswer: 'Bin aydan (elfi şehr) daha hayırlıdır.',
    answer:
      'Kadir Suresi’nde Kur’an’ın indirildiği bu gecenin, değer ve ölçü bakımından bin aydan daha üstün olduğu; meleklerin ve Rûh’un her türlü iş için indiği, tan yeri ağarıncaya kadar esenlik (selâm) olduğu bildirilir.',
    rootNote:
      'ق-د-ر (kadr) bir şeyin gerçek ölçüsünü, değerini ve belirlenmiş kıymetini; ش-ه-ر (şehr) kamerî ayı ifade eder.',
    surahNumbers: [97, 44],
    ayahRefs: ['97:1', '97:3', '97:5'],
    roots: [
      { arabic: 'ق-د-ر', label: 'Kadr / Ölçü-Değer', slug: 'kader_kudret_qdr' },
      { arabic: 'ل-ي-ل', label: 'Leyl / Gece', slug: 'leyl_leyle_leyali_lyl' },
      { arabic: 'س-ل-م', label: 'Selâm / Esenlik', slug: 'selam_teslimiyet_slm' },
    ],
  },
  {
    id: 'ad-kavmi-yedi-gece-sekiz-gun',
    category: 'sayilar',
    question: 'Âd topluluğunu kasıp kavuran dondurucu fırtına kaç gün ve gece sürdü?',
    shortAnswer: 'Kesintisiz 7 gece ve 8 gün sürdü.',
    answer:
      'Hâkka Suresi’nde Âd topluluğunun üzerine azgın ve uğultulu bir rüzgârın yedi gece sekiz gün boyunca aralıksız salındığı, insanların içi boşalmış hurma kütükleri gibi yere serildiği betimlenir.',
    rootNote:
      'ر-و-ح (rîh) esen rüzgârı; س-ب-ع (seb‘) yedi sayısını; ن-خ-ل (nahl) hurma gövdesini ifade eder.',
    surahNumbers: [69, 41, 54],
    ayahRefs: ['69:6', '69:7'],
    roots: [
      { arabic: 'ر-و-ح', label: 'Rîh / Rüzgâr', slug: 'rih_riyah_revh_reyhan_ruzgar_ferahlik_diriltici_oz_rwh' },
      { arabic: 'س-ب-ع', label: 'Seb‘ / Yedi', slug: 'seb_ve_sebu_yedi_katmanli_tamlik_ve_yirtici_hayvan_sbe' },
      { arabic: 'ن-خ-ل', label: 'Nahl / Hurma', slug: 'nxl' },
    ],
  },
  {
    id: 'zekeriyya-uc-gun-susma',
    category: 'sayilar',
    question: 'Zekeriyyâ nebiye Yahyâ’nın müjdesiyle birlikte kaç gün insanlarla konuşmama işareti verildi?',
    shortAnswer: 'Sağlıklı olduğu hâlde 3 gün (veya 3 tam gece) boyunca insanlarla yalnızca işaretle iletişim kurdu.',
    answer:
      'Âl-i İmrân Suresi’nde üç gün, Meryem Suresi’nde ise sapasağlam olduğu hâlde üç tam gece boyunca insanlarla konuşmaması ona bir gösterge (âyet) olarak verilir; bu sürede sabah-akşam Rabbini anıp arındırması istenir.',
    rootNote:
      'أ-ي-ي (âyet) istenen somut işareti; ذ-ك-ر (zikir) bilinci diri tutup anmayı bildirir.',
    surahNumbers: [3, 19],
    ayahRefs: ['3:41', '19:10'],
    roots: [
      { arabic: 'أ-ي-ي', label: 'Âyet / İşaret', slug: 'ayet_ayy' },
      { arabic: 'ذ-ك-ر', label: 'Zikir / Anma', slug: 'zikir_zekar_zkr' },
    ],
  },

  // =========================================================================
  // 3. KAVRAM VE KÖKLER (10 kart)
  // =========================================================================
  {
    id: 'kufur-kok-anlami',
    category: 'kavramlar',
    question: 'Kur’an’da “küfür” (ك-ف-ر) kökünün fiziksel ve kavramsal özü nedir?',
    shortAnswer: 'Apaçık olan bir gerçeğin veya nimetin üzerini bilinçli biçimde örtüp gizlemektir.',
    answer:
      'Fiziksel olarak toprağın tohumu ya da bir örtünün nesneyi kapatması anlamına gelen ك-ف-ر kökü, Kur’an’da insanın fıtratına ve kanıtlara rağmen gerçeğin üstünü örtmesi ve nimetin karşılığını (şükür) gizlemesi demektir. Bu yüzden çiftçiye de tohumu toprağa örttüğü için “küffâr” denir (57:20).',
    rootNote:
      'ك-ف-ر (örtmek) kökünün Kur’an’daki en güçlü Mesânî karşıtlarından biri ش-ك-ر (nimeti açığa vurup karşılığını vermek) köküdür.',
    surahNumbers: [2, 14, 57],
    ayahRefs: ['2:6', '14:7', '57:20'],
    roots: [
      { arabic: 'ك-ف-ر', label: 'Küfür / Örtme', slug: 'kufr_kfr' },
      { arabic: 'ش-ك-ر', label: 'Şükür / Açığa Vurma', slug: 'sukr_skr' },
    ],
  },
  {
    id: 'takva-kok-anlami',
    category: 'kavramlar',
    question: '“Takvâ” (و-ق-ي) kökü yalnızca korkmak mı demektir, asıl anlamı nedir?',
    shortAnswer: 'Asıl anlamı korkmak değil; zarar ve savrulmaya karşı bilinçli bir koruma kalkanı edinmektir.',
    answer:
      'و-ق-ي kökünün somut çekirdeği, bir şeyi dış zarardan koruyup arasına kalkan koymaktır. Kur’an’da takvâ; sorumsuz davranışlardan, ölçüsüzlükten ve yıkıcı sonuçlardan bilinçli öz-denetimle sakınıp kendini korumaya almaktır.',
    rootNote:
      'و-ق-ي (vikâye / ittikâ) kökü korkudan felç olmayı değil, uyanık bir koruma ve sorumluluk kalkanı kurmayı anlatır.',
    surahNumbers: [2, 3, 49],
    ayahRefs: ['2:2', '2:177', '49:13'],
    roots: [
      { arabic: 'و-ق-ي', label: 'Vikâye / Takvâ', slug: 'vikaye_ittika_wky' },
      { arabic: 'ه-د-ي', label: 'Hidayet / Kılavuzluk', slug: 'hidayet_hdy' },
    ],
  },
  {
    id: 'nebi-ve-resul-farki',
    category: 'kavramlar',
    question: 'Kur’an’da “Nebî” (ن-ب-أ) ile “Resûl” (ر-س-ل) arasındaki kök ayrımı nedir?',
    shortAnswer: 'Nebî yüksekten gelen büyük haberi alan ve aktaran; Resûl ise belirli bir mesajla görevlendirilip gönderilen elçidir.',
    answer:
      'ن-ب-أ kökü hem yüksekliği hem de önemi büyük, sarsıcı haberi taşır. ر-س-ل kökü ise bir mesajı kesintisiz biçimde taşıyıp iletmek üzere gönderilen elçiyi bildirir. Kur’an’da melekler de elçi (resûl) olarak anılır; ancak nebîlik yalnızca vahiy alan insanlara özgüdür.',
    rootNote:
      'ن-ب-أ (yüce haber alıcısı) ve ر-س-ل (görevli elçi) birbirini tamamlayan iki ayrı kök eksenidir.',
    surahNumbers: [19, 22, 33],
    ayahRefs: ['19:51', '22:52', '33:40'],
    roots: [
      { arabic: 'ن-ب-أ', label: 'Nebe’ / Nebî', slug: 'nebe_nebi_nba' },
      { arabic: 'ر-س-ل', label: 'İrsâl / Resûl', slug: 'irsal_resul_rsl' },
      { arabic: 'و-ح-ي', label: 'Vahiy / Aktarım', slug: 'vahy_aktarim_why' },
    ],
  },
  {
    id: 'salat-kok-anlami',
    category: 'kavramlar',
    question: '“Salât” (ص-ل-و) kökünün Kur’an bütünlüğündeki temel anlamı nedir?',
    shortAnswer: 'Yakından izlemek, yönelip bağ kurmak, desteklemek ve toplumsal/bireysel diriliş ibadetini ayakta tutmaktır.',
    answer:
      'ص-ل-و kökü Kur’an’da hem Allah’a bilinçli yöneliş ve düzenli ibadet (namaz) anlamında hem de Allah’ın ve meleklerin insanı karanlıklardan aydınlığa çıkaran desteği (33:43) anlamında kullanılır. Temel eksen kopmaz bir yöneliş ve destek bağıdır.',
    rootNote:
      'ص-ل-و (salât) fiziksel olarak yarışta öndekinin hemen ardından kopmadan izlemeyi ve yönelip sımsıkı bağ kurmayı içerir.',
    surahNumbers: [2, 29, 33],
    ayahRefs: ['2:3', '29:45', '33:43'],
    roots: [
      { arabic: 'ص-ل-و', label: 'Salât / Yöneliş', slug: 'salat_slw' },
      { arabic: 'ذ-ك-ر', label: 'Zikir / Bilinç', slug: 'zikir_zekar_zkr' },
    ],
  },
  {
    id: 'sabir-kok-anlami',
    category: 'kavramlar',
    question: '“Sabır” (ص-ب-ر) edilgen biçimde boyun eğmek midir?',
    shortAnswer: 'Hayır; sabır kendini bir ilkeye bağlayıp baskı altında dağılmadan etkin biçimde direnmektir.',
    answer:
      'ص-ب-ر kökünün somut anlamı tutmak, bağlamak ve zorluk karşısında yerinden savrulmadan sebat göstermektir. Kur’an’da sabır haksızlığa boyun eğmek değil, hak ve ölçü uğruna yılmadan dayanmak ve stratejik kararlılığı sürdürmektir.',
    rootNote:
      'ص-ب-ر (sebat ve direnç) pasif bekleyişi değil, zorlu koşulda yönünü koruyan etkin dayanıklılığı anlatır.',
    surahNumbers: [2, 3, 103],
    ayahRefs: ['2:153', '3:200', '103:3'],
    roots: [
      { arabic: 'ص-ب-ر', label: 'Sabır / Direnç', slug: 'sebat_direnc_istibar_sbr' },
      { arabic: 'ح-ق-ق', label: 'Hak / Gerçek', slug: 'hak_hakikat_hqq' },
    ],
  },
  {
    id: 'furkan-nedir',
    category: 'kavramlar',
    question: 'Kur’an’ın adlarından biri olan “Furkân” (ف-ر-ق) ne demektir?',
    shortAnswer: 'Gerçek ile temelsizi, doğru ile eğriyi birbirinden kesin çizgiyle ayıran ölçüttür.',
    answer:
      'ف-ر-ق kökü iki şeyi birbirinden yarıp ayırmayı bildirir. Furkân; hem Mûsâ’ya verilen vahiy için hem Kur’an için hem de hak ile bâtılın fiilen ayrıldığı gün (8:41) için kullanılır.',
    rootNote:
      'ف-ر-ق (fark / furkân) bulanıklığı ortadan kaldırıp iki zıt kutbu net biçimde ayıran ölçüt mekanizmasıdır.',
    surahNumbers: [2, 8, 25],
    ayahRefs: ['2:185', '8:29', '25:1'],
    roots: [
      { arabic: 'ف-ر-ق', label: 'Fark / Furkân', slug: 'fark_furkan_ferik_tefrika_frq' },
      { arabic: 'ح-ق-ق', label: 'Hak', slug: 'hak_hakikat_hqq' },
      { arabic: 'ب-ط-ل', label: 'Bâtıl', slug: 'batil_ve_ibtal_temelsiz_kopuk_gibi_gecersizlesmek_btl' },
    ],
  },
  {
    id: 'iblis-ve-seytan-farki',
    category: 'kavramlar',
    question: '“İblîs” (ب-ل-س) ile “Şeytân” (ش-ط-ن) kökleri arasında nasıl bir anlam farkı vardır?',
    shortAnswer: 'İblîs umudunu ve bahanesini yitirip donakalan varlığı; Şeytân ise odaktan uzaklaşıp ayartan her türlü yıkıcı eğilimi anlatır.',
    answer:
      'ب-ل-س kökü bütün çıkış yolları kesilip derin umutsuzluk içinde susakalmayı ifade eder (İblîs de bu kopuşu taşır). ش-ط-ن kökü ise merkezden uzaklaşmayı ve kışkırtmayı anlatır; bu yüzden Kur’an’da hem insanlardan hem görünmeyen varlıklardan “şeytanlar” bulunduğu belirtilir (6:112).',
    rootNote:
      'ب-ل-س (umutsuz kilitlenme) tekil kıssadaki isme, ش-ط-ن (merkezden sapıp ayartma) ise genel bir yıkıcı tutuma işaret eder.',
    surahNumbers: [2, 6, 18],
    ayahRefs: ['2:34', '6:112', '18:50'],
    roots: [
      { arabic: 'ب-ل-س', label: 'İblâs / Umutsuz Donakalma', slug: 'iblas_ve_mublisun_tum_umudunu_ve_bahanesini_yitirip_suskun_saskinlikla_donakalmak_bls' },
      { arabic: 'ش-ط-ن', label: 'Şeytân / Uzaklaşan Ayartıcı', slug: 'setn_setan_setatin_stn' },
    ],
  },
  {
    id: 'hamd-ve-sukur-farki',
    category: 'kavramlar',
    question: '“Hamd” (ح-م-د) ile “Şükür” (ش-ك-ر) kavramları nasıl ayrılır?',
    shortAnswer: 'Hamd özdeki yetkinliği ve güzelliği bilinçle övmek; Şükür ise alınan nimetin karşılığını eylemle açığa vurmaktır.',
    answer:
      'Fatiha’nın başında yer alan hamd, yalnızca bir karşılık beklentisiyle değil, varoluşun ve düzenin kaynağı olan Allah’ın tüm yetkinliğini tanıyıp yüceltmektir. Şükür ise verilen imkânı yerinde kullanarak ve paylaşarak görünür kılmaktır.',
    rootNote:
      'ح-م-د (yetkinliğe yönelen bilinçli övgü) daha kapsayıcıdır; ش-ك-ر (nimeti görünür kılıp karşılığını ödeme) somut nimet ekseninde çalışır.',
    surahNumbers: [1, 14, 34],
    ayahRefs: ['1:2', '14:7', '34:13'],
    roots: [
      { arabic: 'ح-م-د', label: 'Hamd / Yüceltme', slug: 'hamd_hamid_mahmud_ovgu_yuceltme_hmd' },
      { arabic: 'ش-ك-ر', label: 'Şükür', slug: 'sukr_skr' },
      { arabic: 'ن-ع-م', label: 'Nimet', slug: 'nimet_naim_nem' },
    ],
  },
  {
    id: 'akletmek-kok-anlami',
    category: 'kavramlar',
    question: 'Kur’an’da “akletmek” (ع-ق-ل) neden hep fiil olarak geçer ve kök anlamı nedir?',
    shortAnswer: '“Akl” Kur’an’da durağan bir nesne değil, verileri birbirine bağlayıp kör dürtüyü frenleyen canlı bir eylemdir.',
    answer:
      'ع-ق-ل kökü somut olarak deveyi ipiyle bağlayıp savrulmaktan tutmayı anlatır. Kur’an bu kökü kırk dokuz kez hep fiil biçiminde kullanarak aklın ancak verileri ilişkilendirip yanlıştan frenleme işlevi gördüğünde değer taşıdığını vurgular.',
    rootNote:
      'ع-ق-ل (bağ kurmak ve frenlemek) kör taklidi reddeden bilinçli yargılama eylemidir.',
    surahNumbers: [2, 8, 67],
    ayahRefs: ['2:44', '8:22', '67:10'],
    roots: [
      { arabic: 'ع-ق-ل', label: 'Akl / Bağ Kurma', slug: 'akl_akletme_bag_kurma_frenleme_eql' },
      { arabic: 'ف-ك-ر', label: 'Tefekkür', slug: 'tefekkur_evren_benlik_ve_vahiy_uzerinde_bagimsiz_ve_derin_dusunme_fkr' },
    ],
  },
  {
    id: 'mesani-kavrami-nedir',
    category: 'kavramlar',
    question: 'Kur’an kendisini neden “Mesânî” (ث-ن-ي) olarak niteler?',
    shortAnswer: 'Kavramları, kıssaları ve zıt kutupları çiftleyerek karşılıklı denge içinde açıkladığı için.',
    answer:
      'Zümer 39:23 Kur’an’ı “müteşâbih ve mesânî” bir kitap diye tanımlar; Hicr 15:87 ise Fatiha’ya “Seb‘u’l-Mesânî” (çiftleşen/tekrarlanan yedi) der. Kur’an’da bir kavramın tam anlamı, karşıtıyla (ör. nûr-zulumât, hak-bâtıl, şükür-küfür) yan yana okunduğunda ortaya çıkar.',
    rootNote:
      'ث-ن-ي (ikiye katlamak, çiftlemek) Kur’an’ın iç simetri ve karşılaştırmalı anlam mimarisinin anahtarıdır.',
    surahNumbers: [1, 15, 39],
    ayahRefs: ['39:23', '15:87'],
    roots: [
      { arabic: 'ث-ن-ي', label: 'Mesânî / Çiftleme', slug: 'mesani_isneyn_tesniye_ciftleme_bukme_vny' },
      { arabic: 'ك-ت-ب', label: 'Kitâb', slug: 'kitap_ketb_ktb' },
    ],
  },

  // =========================================================================
  // 4. DOĞA VE KOZMOS İŞARETLERİ (10 kart)
  // =========================================================================
  {
    id: 'gok-yer-ratk-fetk',
    category: 'doga',
    question: 'Enbiyâ 21:30’da göklerle yerin başlangıçtaki durumu nasıl betimlenir?',
    shortAnswer: 'Birbirine sımsıkı bitişik tek kütle (ratk) hâlindeydi; sonra kuvvetle ayrılıp açıldı (fetk) ve her canlı sudan kılındı.',
    answer:
      'Kur’an, gerçeğin üstünü örtenlerin dikkatini evrenin başlangıcına çeker: Gökler ile yer aralıksız bitişik kapalı bir yapı iken yarılarak ayrılmış ve bütün canlı varlıkların temel maddesi su kılınmıştır.',
    rootNote:
      'ر-ت-ق (ratk: aralıksız kenetli bütün) ile ف-ت-ق (fetk: söküp ayırarak açmak) aynı ayette doğrudan karşıt Mesânî çiftidir.',
    surahNumbers: [21],
    ayahRefs: ['21:30'],
    roots: [
      { arabic: 'ر-ت-ق', label: 'Ratk / Kenetli Bitişiklik', slug: 'rtq' },
      { arabic: 'ف-ت-ق', label: 'Fetk / Yarıp Ayırma', slug: 'ftq' },
      { arabic: 'م-و-ه', label: 'Mâ / Su', slug: 'ma_su_hayat_kaynagi_yaratilis_tufan_mwh' },
    ],
  },
  {
    id: 'gogun-genisletilmesi',
    category: 'doga',
    question: 'Zâriyât 51:47’de göğün yapısı hakkında hangi sürekli eylem bildirilir?',
    shortAnswer: 'Göğün güçle kurulduğu ve onu sürekli genişleten (mûsi‘ûn) bir kudretin işlediği bildirilir.',
    answer:
      '“Göğü biz büyük bir güçle kurduk; kuşkusuz biz onu genişletip duranlarız” ifadesi, gök yapısının durağan değil genişleyen bir düzen içinde olduğunu vurgular.',
    rootNote:
      'و-س-ع (vüs‘ / mûsi‘ûn) darlığın karşıtı olarak alanı sürekli genişletmeyi ve kuşatıcı kapasiteyi anlatır.',
    surahNumbers: [51],
    ayahRefs: ['51:47'],
    roots: [
      { arabic: 'و-س-ع', label: 'Vüs‘ / Genişletme', slug: 'vusat_vasi_ve_sia_darligin_karsiti_kusatici_genislik_ve_kapasite_wse' },
      { arabic: 'س-م-و', label: 'Semâ / Gök', slug: 'sema_isim_smw' },
      { arabic: 'ب-ن-ي', label: 'Binâ / Kurma', slug: 'bina_ibn_bny' },
    ],
  },
  {
    id: 'demirin-indirilmesi',
    category: 'doga',
    question: 'Hadîd Suresi’nde demir (hadîd) için hangi dikkat çekici fiil kullanılır?',
    shortAnswer: 'Demir için “yarattık” yerine “indirdik” (enzelnâ) fiili kullanılır.',
    answer:
      'Hadîd 57:25, yazılı yasa ve tartı ölçütünün ardından “kendisinde çetin bir sertlik ve insanlar için pek çok yarar bulunan demiri de indirdik” diyerek demirin dış kaynaklı inişine ve uygarlık kurucu rolüne dikkat çeker.',
    rootNote:
      'ح-د-د (hadîd) sertliği ve keskin sınırı; ن-ز-ل (inzâl) yukarıdan/dışarıdan indirip yerleştirmeyi bildirir.',
    surahNumbers: [57],
    ayahRefs: ['57:25'],
    roots: [
      { arabic: 'ح-د-د', label: 'Hadîd / Demir', slug: 'hudud_ve_hadid_haklari_koruyan_ilahi_sinirlar_demir_ve_keskinlik_hdd' },
      { arabic: 'ن-ز-ل', label: 'İnzâl / İndirme', slug: 'nuzul_tenzil_nzl' },
      { arabic: 'و-ز-ن', label: 'Mîzân / Ölçü', slug: 'vezn_ve_mizan_kozmik_denge_ticari_tarti_ve_hakikat_terazisi_wzn' },
    ],
  },
  {
    id: 'iki-deniz-engeli',
    category: 'doga',
    question: 'Rahmân 55:19-20’de birbirine kavuşan iki denizin özelliği nedir?',
    shortAnswer: 'Aralarında birbirinin sınırını aşıp bozmasını önleyen bir engel (berzah) bulunur.',
    answer:
      'Kur’an, biri tatlı ve içilebilir, diğeri tuzlu ve acı iki su kütlesinin (25:53) ve birbirine kavuşan iki denizin (55:19-20) arasında görünmez bir geçiş engeli bulunduğunu, bu sayede özelliklerinin birbirine karışıp bozulmadığını vurgular.',
    rootNote:
      'ب-ح-ر (bahr / bahreyn) engin su kütlesini ve iki büyük denizi ifade eder.',
    surahNumbers: [25, 55],
    ayahRefs: ['55:19', '55:20', '25:53'],
    roots: [
      { arabic: 'ب-ح-ر', label: 'Bahr / İki Deniz', slug: 'bahr_bahreyn_ve_bahira_engin_su_kutlesi_deniz_ve_kulagi_yarilan_deve_bhr' },
      { arabic: 'م-و-ه', label: 'Mâ / Su', slug: 'ma_su_hayat_kaynagi_yaratilis_tufan_mwh' },
    ],
  },
  {
    id: 'gunes-sirac-ay-nur',
    category: 'doga',
    question: 'Kur’an güneş ile ayın ışığını hangi farklı kök kavramlarla ayırır?',
    shortAnswer: 'Güneş yakıcı ışık kaynağı (ziyâ / sirâc), ay ise yansıyan aydınlık (nûr) olarak nitelenir.',
    answer:
      'Yûnus 10:5’te güneşin “ziyâ” (parlak enerji/ışık), ayın ise “nûr” (aydınlık) kılındığı; Furkân 25:61 ve Nûh 71:16’da güneşin “sirâc” (ışık saçan kandil), ayın ise “nûr / münîr” olduğu belirtilerek iki gök cisminin fiziksel rolü ayrılır.',
    rootNote:
      'ض-و-أ (ziyâ) ve س-ر-ج (sirâc) kendinden yakıtlı ışık kaynağını; ن-و-ر (nûr) ise çevreyi aydınlatan ışığı ifade eder.',
    surahNumbers: [10, 25, 71],
    ayahRefs: ['10:5', '25:61', '71:16'],
    roots: [
      { arabic: 'س-ر-ج', label: 'Sirâc / Kandil', slug: 'srj' },
      { arabic: 'ض-و-أ', label: 'Ziyâ / Öz Işık', slug: 'dwa' },
      { arabic: 'ن-و-ر', label: 'Nûr / Aydınlık', slug: 'nur_nar_munir_nwr' },
    ],
  },
  {
    id: 'ariya-vahiy-ve-sifa',
    category: 'doga',
    question: 'Kur’an’da hangi canlıya doğrudan “vahyedildiği” (evhâ) ve ürününde şifa olduğu bildirilir?',
    shortAnswer: 'Bal arısına (nahl) dağlarda, ağaçlarda ve çardaklarda yuva kurması vahyedilir; karnından çıkan içecekte şifa vardır.',
    answer:
      'Nahl Suresi’nde Rabb’in bal arısına içgüdüsel bir program (vahiy) aktardığı, onun tüm meyvelerden beslenip Rabbinin kolaylaştırdığı yollara koyulduğu ve türlü renklerdeki balda insanlar için şifa bulunduğu anlatılır.',
    rootNote:
      'ن-ح-ل (nahl) bal arısını; و-ح-ي (vahiy) hızlı ve gizli yönlendirme/aktarımı; ش-ف-ي (şifâ) iyileştirip esenliğe kavuşturmayı ifade eder.',
    surahNumbers: [16],
    ayahRefs: ['16:68', '16:69'],
    roots: [
      { arabic: 'ن-ح-ل', label: 'Nahl / Bal Arısı', slug: 'nHl' },
      { arabic: 'و-ح-ي', label: 'Vahiy / Yönlendirme', slug: 'vahy_aktarim_why' },
      { arabic: 'ش-ف-ي', label: 'Şifâ', slug: 'sifa_hastaligi_ve_ic_darligi_giderip_esenlige_kavusturmak_sfy' },
    ],
  },
  {
    id: 'orumcek-evi-kirilganlik',
    category: 'doga',
    question: 'Kur’an’da “evlerin en dayanıksızı” hangi canlının evi olarak örnek verilir?',
    shortAnswer: 'Dişi örümceğin (ankebût) ördüğü ev örnek verilir.',
    answer:
      'Ankebût 29:41’de Allah’tan başka dayanaklar edinenlerin durumu, kendine ev edinen örümceğe benzetilir. Arapça metinde fiilin dişil (ittehazet) kullanılması, ağı örenin dişi örümcek olduğuna da dikkat çeker.',
    rootNote:
      'ع-ن-ك-ب (ankebût) örümceği; ب-ي-ت (beyt) sığınılan barınağı; م-ث-ل (mesel) çarpıcı benzetmeyi anlatır.',
    surahNumbers: [29],
    ayahRefs: ['29:41'],
    roots: [
      { arabic: 'ع-ن-ك-ب', label: 'Ankebût / Örümcek', slug: 'Enkb' },
      { arabic: 'ب-ي-ت', label: 'Beyt / Ev', slug: 'beyt_barinak_hane_geceleme_byt' },
      { arabic: 'م-ث-ل', label: 'Mesel / Örnek', slug: 'mesel_misil_mvl' },
    ],
  },
  {
    id: 'daglar-kazik-evtad',
    category: 'doga',
    question: 'Nebe’ Suresi’nde dağlar hangi somut nesneye benzetilir?',
    shortAnswer: 'Yeryüzünü sabitleyen “kazıklar” (evtâd) olarak betimlenir.',
    answer:
      'Nebe’ 78:6-7’de “Yeryüzünü bir döşek (mihâd), dağları da birer kazık (evtâd) kılmadık mı?” sorusuyla dağların yalnızca yüzeydeki çıkıntılar değil, derin köklü dengeleyiciler olduğu vurgulanır.',
    rootNote:
      'و-ت-د (evtâd) yere derinlemesine çakılan kazıkları; ج-ب-ل (cebel) yükselip sabitlenen dağ kütlelerini anlatır.',
    surahNumbers: [78, 16, 21],
    ayahRefs: ['78:6', '78:7', '16:15'],
    roots: [
      { arabic: 'و-ت-د', label: 'Evtâd / Kazıklar', slug: 'wtd' },
      { arabic: 'ج-ب-ل', label: 'Cibâl / Dağlar', slug: 'cebel_cibal_ve_cibille_yukselip_sabitlenen_daglar_ve_kalabalik_insan_kusaklari_jbl' },
      { arabic: 'م-ه-د', label: 'Mihâd / Döşek', slug: 'mhd' },
    ],
  },
  {
    id: 'gece-gunduz-tekvir',
    category: 'doga',
    question: 'Zümer 39:5’te gece ile gündüzün birbirini izlemesi hangi fiziksel hareketle anlatılır?',
    shortAnswer: 'Bir kürenin etrafına sarık sarar gibi “döndürüp sarma” (tekvîr) fiiliyle anlatılır.',
    answer:
      '“Geceyi gündüzün üstüne sarıp dürüyor, gündüzü de gecenin üstüne sarıp dürüyor” ifadesi, yeryüzü üzerinde aydınlık ile karanlığın kesintisiz dairesel sarılışını betimler.',
    rootNote:
      'ك-و-ر (tekvîr) bir kumaşı yuvarlak biçimde katlayıp sarmayı; ف-ل-ك (felek) dairesel yörüngeyi anlatır.',
    surahNumbers: [39, 36],
    ayahRefs: ['39:5', '36:40'],
    roots: [
      { arabic: 'ك-و-ر', label: 'Tekvîr / Sarıp Dürme', slug: 'kwr' },
      { arabic: 'ل-ي-ل', label: 'Leyl / Gece', slug: 'leyl_leyle_leyali_lyl' },
      { arabic: 'ف-ل-ك', label: 'Felek / Yörünge', slug: 'fulk_ve_felek_denizde_yol_alan_gemi_ve_dairesel_goksel_yorunge_flk' },
    ],
  },
  {
    id: 'karinca-vadisi-ve-suleyman',
    category: 'doga',
    question: 'Süleymân’ın ordusu Karınca Vadisi’ne yaklaştığında bir karınca ne söyledi?',
    shortAnswer: '“Ey karıncalar, yuvalarınıza girin ki Süleymân ve orduları farkına varmadan sizi ezmesin!” dedi.',
    answer:
      'Neml 27:18-19’da bir karıncanın topluluğunu uyarışı aktarılır. Bu sözü anlayan Süleymân gülümseyerek kendisine ve ana-babasına verilen nimete şükretmek ve doğru işler yapmak için Rabbine yakarır.',
    rootNote:
      'ن-م-ل (neml) karıncayı; ش-ك-ر (şükür) gücü kibre değil sorumluluğa dönüştüren bilinci ifade eder.',
    surahNumbers: [27],
    ayahRefs: ['27:18', '27:19'],
    roots: [
      { arabic: 'ن-م-ل', label: 'Neml / Karınca', slug: 'nml' },
      { arabic: 'ش-ك-ر', label: 'Şükür', slug: 'sukr_skr' },
    ],
  },

  // =========================================================================
  // 5. KİŞİLER VE TOPLULUKLAR (10 kart)
  // =========================================================================
  {
    id: 'kuranda-adi-gecen-tek-kadin',
    category: 'kisiler',
    question: 'Kur’an’da özel adıyla açıkça anılan tek kadın kimdir?',
    shortAnswer: 'Îsâ’nın annesi Meryem’dir; ayrıca adına müstakil bir sure vardır (19. Meryem Suresi).',
    answer:
      'Firavun’un eşi, Mûsâ’nın annesi, Sebe melikesi ve İmrân’ın eşi gibi pek çok kadın kıssalarda yer alsa da Kur’an’da doğrudan özel adıyla anılan tek kadın İmrân kızı Meryem’dir (34 kez geçer).',
    rootNote:
      'أ-م-م (ümm) besleyip büyüten anne ve ana kaynağı; ط-ه-ر / ص-د-ق bağlamıyla Meryem “sıddîka” (dosdoğru) diye anılır.',
    surahNumbers: [3, 19, 66],
    ayahRefs: ['3:42', '19:16', '66:12'],
    roots: [
      { arabic: 'أ-م-م', label: 'Ümm / Anne-Kaynak', slug: 'umm_ummet_imam_amm' },
      { arabic: 'ن-ف-خ', label: 'Nefh / Yaşam Soluğu', slug: 'nefh_korukle_ufleme_ilahi_yasam_solugu_ve_kiyamet_cagrisi_nfx' },
    ],
  },
  {
    id: 'kuranda-adi-gecen-tek-sahabi',
    category: 'kisiler',
    question: 'Kur’an’da özel adıyla açıkça anılan tek sahâbî kimdir?',
    shortAnswer: 'Ahzâb 33:37’de adı geçen Zeyd (Zeyd bin Hârise)’dir.',
    answer:
      'Ahzâb Suresi, evlatlık uygulamasının öz evlatlık hukukuyla karıştırılmaması gerektiğini anlatırken Zeyd’in adını açıkça zikreder. Böylece toplumda yerleşmiş bir hukuk tabusu vahiy eliyle düzeltilir.',
    rootNote:
      'ز-و-ج (zevc) evlilik bağını ve eşliği; ح-ك-م (hüküm) adil toplumsal yasayı ifade eder.',
    surahNumbers: [33],
    ayahRefs: ['33:37'],
    roots: [
      { arabic: 'ز-و-ج', label: 'Zevc / Eş', slug: 'zevc_zwj' },
      { arabic: 'ح-ك-م', label: 'Hüküm / Yasa', slug: 'hukum_hikmet_hkm' },
    ],
  },
  {
    id: 'firavun-haman-karun',
    category: 'kisiler',
    question: 'Mûsâ’ya karşı çıkan Firavun’un yanında Kur’an’da adı geçen diğer iki figür kimdir?',
    shortAnswer: 'Siyasi-bürokratik yardımcı Hâmân ve servetiyle şımaran Kârûn’dur.',
    answer:
      'Kur’an, Firavun’u siyasi zorbalığın, Hâmân’ı düzenin yürütücü bürokrasisinin, Kârûn’u ise “Bu servet bana kendi bilgimle verildi” diyen azgın servet kibrinin sembolü olarak üçlü bir güç ekseninde sunar.',
    rootNote:
      'م-ل-ك (mülk) siyasal egemenliği; ع-ل-م (ilim) Kârûn’un kibre dönüştürdüğü bilgi iddiasını; غ-ر-ق (gark) Firavun’un sulara gömülüşünü anlatır.',
    surahNumbers: [28, 29, 40],
    ayahRefs: ['28:76', '29:39', '40:24'],
    roots: [
      { arabic: 'م-ل-ك', label: 'Mülk / Egemenlik', slug: 'mulk_melik_mlk' },
      { arabic: 'ع-ل-م', label: 'İlim / Bilgi', slug: 'ilim_elm' },
      { arabic: 'غ-ر-ق', label: 'Gark / Boğulma', slug: 'grq' },
    ],
  },
  {
    id: 'zulkarneyn-seddi',
    category: 'kisiler',
    question: 'Zülkarneyn, Ye’cûc ve Me’cûc’a karşı kurduğu set (redm) için hangi iki madeni kullandı?',
    shortAnswer: 'Demir kütleleri (zübera’l-hadîd) ve üzerlerine döktüğü erimiş bakır (kıtr) kullandı.',
    answer:
      'Kehf Suresi’nde Zülkarneyn, iki dağ arasına demir blokları yığdırır, körükle ateş yakıp kor hâline getirir ve üzerine erimiş bakır dökerek aşılması ve delinmesi imkânsız sağlam bir set (redm) oluşturur.',
    rootNote:
      'ز-ب-ر (züber) iri demir bloklarını; ر-د-م (redm) boşluk bırakmadan katman katman örülen devasa setti; س-د-د (sedd) geçit kapatan engeli anlatır.',
    surahNumbers: [18],
    ayahRefs: ['18:94', '18:95', '18:96'],
    roots: [
      { arabic: 'ز-ب-ر', label: 'Züber / Demir Blok', slug: 'zbr' },
      { arabic: 'ر-د-م', label: 'Redm / Sağlam Set', slug: 'rdm' },
      { arabic: 'س-د-د', label: 'Sedd / Engel', slug: 'sdd' },
    ],
  },
  {
    id: 'talut-calut-davud',
    category: 'kisiler',
    question: 'Tâlût’un ordusu ırmakla nasıl sınandı ve Câlût’u kim alt etti?',
    shortAnswer: 'Irmaktan kana kana içenler elendi; bir avuçla yetinen azınlık direndi ve genç Dâvûd, Câlût’u öldürdü.',
    answer:
      'Bakara 2:249-251’de Tâlût’un ordusu bir ırmakla sınanır. Az sayıda sabırlı ve öz-denetimli kişi “Nice az topluluk, Allah’ın izniyle çok topluluğa üstün gelmiştir” diyerek dayanır; Dâvûd, Câlût’u yere serer ve ardından kendisine yönetim ile hikmet verilir.',
    rootNote:
      'ب-ل-و (ibtilâ) gerçek niteliği açığa çıkaran sınamayı; ص-ب-ر (sabır) sayıca azken bile direnci korumayı bildirir.',
    surahNumbers: [2],
    ayahRefs: ['2:249', '2:250', '2:251'],
    roots: [
      { arabic: 'ب-ل-و', label: 'İbtilâ / Sınama', slug: 'bela_ve_ibtila_bolluk_ve_darlikla_tarafsiz_nitelik_sinamasi_blw' },
      { arabic: 'ص-ب-ر', label: 'Sabır', slug: 'sebat_direnc_istibar_sbr' },
      { arabic: 'ح-ك-م', label: 'Hikmet', slug: 'hukum_hikmet_hkm' },
    ],
  },
  {
    id: 'samiri-ve-buzagi',
    category: 'kisiler',
    question: 'Mûsâ Tûr’dayken altından böğüren buzağı heykelini (icl) kim yaptı?',
    shortAnswer: 'Tâhâ Suresi’ne göre Sâmirî, halkın süs eşyalarını eritip böğüren bir buzağı heykeli yaptı.',
    answer:
      'Mûsâ kırk gecelik buluşmadan döndüğünde topluluğunun Sâmirî eliyle yapılan buzağıya yöneldiğini görür. Sâmirî, toplumsal dışlanma (“Bana dokunmayın!”) cezasına çarptırılır; put ise yakılıp külleri denize savrulur.',
    rootNote:
      'ع-ج-ل (icl) hem buzağıyı hem de vaktinden önce acele edip sabırsızlanmayı aynı kök çatısında birleştirir.',
    surahNumbers: [20, 7],
    ayahRefs: ['20:85', '20:88', '20:97'],
    roots: [
      { arabic: 'ع-ج-ل', label: 'İcl / Buzağı ve Acele', slug: 'acele_acile_ve_icl_vaktinden_once_acele_etmek_pesin_dunya_ve_buzagi_ejl' },
      { arabic: 'ف-ت-ن', label: 'Fitne / Sınama', slug: 'fitne_futun_meftun_sinama_pota_baski_ftn' },
    ],
  },
  {
    id: 'lokman-ogluna-ogutleri',
    category: 'kisiler',
    question: 'Lokmân’ın oğluna verdiği ilk ve en temel öğüt nedir?',
    shortAnswer: '“Yavrucuğum, Allah’a hiçbir ortak (şirk) koşma; çünkü ortak koşmak pek büyük bir ölçü bozulmasıdır (zulüm).”',
    answer:
      'Lokmân Suresi’nde kendisine hikmet verilen Lokmân, oğluna sırasıyla şirkten sakınmayı, ana-babaya iyiliği, en küçük işin bile Allah’ın bilgisi içinde olduğunu, salâtı ayakta tutmayı, iyiliği önerip kötülükten sakındırmayı, alçakgönüllü yürümeyi ve sesini kısmayı öğütler.',
    rootNote:
      'ح-ك-م (hikmet) her şeyi yerli yerine koyan derin kavrayışı; ش-ر-ك (şirk) tek otoriteye ortak katmayı; ظ-ل-م (zulüm) şeyi yerinden oynatıp ölçüyü bozmayı bildirir.',
    surahNumbers: [31],
    ayahRefs: ['31:12', '31:13', '31:17', '31:19'],
    roots: [
      { arabic: 'ح-ك-م', label: 'Hikmet', slug: 'hukum_hikmet_hkm' },
      { arabic: 'ش-ر-ك', label: 'Şirk / Ortak Koşma', slug: 'serik_istirak_srk' },
      { arabic: 'ظ-ل-م', label: 'Zulüm / Ölçü Bozma', slug: 'zulum_zulumat_zlm' },
    ],
  },
  {
    id: 'ashab-i-uhdud',
    category: 'kisiler',
    question: 'Burûc Suresi’nde anılan “Ashâb-ı Uhdûd” (Hendek Sahipleri) kimlerdir?',
    shortAnswer: 'İnananları alevli çukurlara atıp başlarında oturarak izleyen kıyıcı zorbalardır.',
    answer:
      'Burûc 85:4-8’de tutuşturulmuş ateş hendeklerinin çevresinde oturup inananlara yaptıklarına tanıklık eden kıyıcılar kınanır; inananlara duydukları tek öfkenin, onların güçlü ve övgüye layık Allah’a güvenip bağlanmaları olduğu vurgulanır.',
    rootNote:
      'خ-د-د (uhdûd) yerde uzunlamasına kazılmış derin yarık ve hendeği; ش-ه-د (şehâdet) hem tanıklığı hem tarihe düşülen kaydı bildirir.',
    surahNumbers: [85],
    ayahRefs: ['85:4', '85:5', '85:8'],
    roots: [
      { arabic: 'خ-د-د', label: 'Uhdûd / Hendek', slug: 'xdd' },
      { arabic: 'ش-ه-د', label: 'Şehâdet / Tanıklık', slug: 'sehadet_sahid_shd' },
      { arabic: 'أ-م-ن', label: 'Îmân / Güven', slug: 'iman_amn' },
    ],
  },
  {
    id: 'ashab-i-fil',
    category: 'kisiler',
    question: 'Fîl Suresi’ndeki “Fil Ordusu”nu (Ashâb-ı Fîl) hangi güç dağıttı?',
    shortAnswer: 'Sürü sürü gelen kuşlar (tayran ebâbîl), pişmiş kil taşları (siccîl) yağdırarak orduyu yenmiş ekin yaprağına çevirdi.',
    answer:
      'Kâbe’yi yıkmaya yönelen fil destekli ordunun tuzağı boşa çıkarılır; üzerlerine sürüler hâlinde gönderilen kuşların attığı sert kil taşlarıyla ordu darmadağın olur.',
    rootNote:
      'ف-ي-ل (fîl) ağır savaş gücünü; ط-ي-ر (tayr) kanatlı kuş sürülerini anlatır.',
    surahNumbers: [105],
    ayahRefs: ['105:1', '105:3', '105:4'],
    roots: [
      { arabic: 'ف-ي-ل', label: 'Fîl', slug: 'fyl' },
      { arabic: 'ط-ي-ر', label: 'Tayr / Kuş Sürüsü', slug: 'tayr_tair_ve_tetayyur_kanatli_ucus_ugursuzluk_hurafesi_ve_eylem_akibeti_tyr' },
    ],
  },
  {
    id: 'harut-ve-marut',
    category: 'kisiler',
    question: 'Bâbil’de indirilen Hârût ve Mârût insanları uyarmadan bir şey öğretir miydi?',
    shortAnswer: 'Hayır; “Biz yalnızca bir sınamayız (fitne), sakın gerçeğin üstünü örtme!” diye uyarmadan kimseye öğretmezlerdi.',
    answer:
      'Bakara 2:102, Süleymân’ın büyü yapmadığını, Bâbil’deki iki elçinin de insanlara ancak sorumluluk uyarısıyla bilgi aktardığını; eşlerin arasını ayırmak gibi zararlı işlerin Allah’ın yasası dışında kimseye zarar veremeyeceğini vurgular.',
    rootNote:
      'س-ح-ر (sihir) göz boyayıp gerçekliği çarpıtmayı; ف-ت-ن (fitne) iradeyi açığa çıkaran ahlaki sınamayı anlatır.',
    surahNumbers: [2],
    ayahRefs: ['2:102'],
    roots: [
      { arabic: 'س-ح-ر', label: 'Sihir / Göz Boyama', slug: 'sihir_sahir_meshur_seher_goz_boyama_tan_vakti_shr' },
      { arabic: 'ف-ت-ن', label: 'Fitne / Sınama', slug: 'fitne_futun_meftun_sinama_pota_baski_ftn' },
      { arabic: 'ك-ف-ر', label: 'Küfür', slug: 'kufr_kfr' },
    ],
  },

  // =========================================================================
  // 6. SURELER VE KUR'AN MİMARİSİ (10 kart)
  // =========================================================================
  {
    id: 'besmelesiz-ve-iki-besmeleli-sure',
    category: 'sureler',
    question: 'Besmele ile başlamayan tek sure ile içinde iki besmele bulunan sure hangileridir?',
    shortAnswer: 'Başında besmele bulunmayan tek sure Tevbe (9), içinde iki besmele geçen tek sure Neml (27) Suresi’dir.',
    answer:
      'Kur’an’daki 114 sureden yalnızca 9. Tevbe Suresi besmelesiz başlar. Buna karşılık 27. Neml Suresi hem başındaki besmeleyi hem de 30. ayette Süleymân’ın Sebe melikesine gönderdiği mektuptaki besmeleyi içerir; böylece toplam besmele sayısı yine 114 olur.',
    rootNote:
      'س-م-و (ism) bir varlığın tanınan adını ve yüceliğini; ر-ح-م (rahmân / rahîm) kuşatıcı esirgeme ve şefkati anlatır.',
    surahNumbers: [9, 27],
    ayahRefs: ['9:1', '27:30'],
    roots: [
      { arabic: 'س-م-و', label: 'İsim / Ad', slug: 'sema_isim_smw' },
      { arabic: 'ر-ح-م', label: 'Rahmet', slug: 'rahmet_rhm' },
    ],
  },
  {
    id: 'en-uzun-ve-en-kisa-sure',
    category: 'sureler',
    question: 'Kur’an’ın en uzun ve en kısa sureleri hangileridir?',
    shortAnswer: 'En uzun sure 286 ayetle Bakara (2), en kısa sure 3 ayetle Kevser (108) Suresi’dir.',
    answer:
      'Bakara Suresi; yaratılış, önceki topluluklar, hukuk, ekonomi, aile ve inanç ilkelerini kapsayan 286 ayetiyle en uzun suredir. Kevser Suresi ise bol iyilik, yöneliş, paylaşım ve kalıcı miras temasını üç yoğun ayette toplar.',
    rootNote:
      'ك-ت-ب (kitâb) yazılı bütünlüğü; ص-ل-و (salât) ve ذ-ب-ح / ن-ح-ر ise ibadet ile paylaşım dengesini kurar.',
    surahNumbers: [2, 108],
    ayahRefs: ['2:1', '108:1', '108:2'],
    roots: [
      { arabic: 'ك-ت-ب', label: 'Kitâb', slug: 'kitap_ketb_ktb' },
      { arabic: 'ص-ل-و', label: 'Salât', slug: 'salat_slw' },
    ],
  },
  {
    id: 'en-uzun-ayet-mudayene',
    category: 'sureler',
    question: 'Kur’an’ın en uzun ayeti hangi konuyu düzenler?',
    shortAnswer: 'Bakara 2:282 (Borçlanma / Müdâyene Ayeti), vadeli borçların yazılı sözleşme ve tanıkla güvenceye alınmasını düzenler.',
    answer:
      'Kur’an’ın tek başına en uzun ayeti olan Bakara 2:282, inanç ya da ritüel değil, toplumsal güven ve adalet adına borç ilişkilerinin yazıya geçirilmesini, adil yazman tutulmasını ve tanıklarla kayıt altına alınmasını ayrıntılı biçimde kurallar.',
    rootNote:
      'د-ي-ن (deyn) vadeli borç ve karşılıklı hak yükümlülüğünü; ع-د-ل (adl) iki tarafı denk tutan hakkaniyeti; ك-ت-ب (ketb) yazıyla sabitlemeyi bildirir.',
    surahNumbers: [2],
    ayahRefs: ['2:282'],
    roots: [
      { arabic: 'د-ي-ن', label: 'Deyn / Borç-Yükümlülük', slug: 'deyn_diyn_medinin_dyn' },
      { arabic: 'ع-د-ل', label: 'Adl / Hakkaniyet', slug: 'adl_iki_kefeyi_denklemek_orantili_denge_ve_fidye_edl' },
      { arabic: 'ك-ت-ب', label: 'Ketb / Yazmak', slug: 'kitap_ketb_ktb' },
    ],
  },
  {
    id: 'tamami-tek-kissa-yusuf',
    category: 'sureler',
    question: 'Baştan sona tek bir nebinin kıssasını kesintisiz anlatan sure hangisidir?',
    shortAnswer: '12. Yûsuf Suresi’dir ve metinde “ahsenü’l-kasas” (kıssaların en güzeli) olarak nitelenir.',
    answer:
      'Diğer nebilerin kıssaları farklı surelere tematik olarak dağılırken, Yûsuf Suresi çocukluk düşünden kuyu, zindan, kıtlık yönetimi ve aile kavuşmasına kadar bütün yaşam öyküsünü tek bir dramatik örgüde toplar.',
    rootNote:
      'ق-ص-ص (kıssa) bırakılan izi adım adım sürerek gerçek tarihî olayı aktarmayı ifade eder.',
    surahNumbers: [12],
    ayahRefs: ['12:3', '12:111'],
    roots: [
      { arabic: 'ق-ص-ص', label: 'Kıssa / İz Sürme', slug: 'kissa_ve_kisas_izi_adim_adim_takip_ve_denk_karsilik_qss' },
      { arabic: 'س-ج-ن', label: 'Sicn / Zindan', slug: 'sjn' },
    ],
  },
  {
    id: 'ilk-inen-bes-ayet-alak',
    category: 'sureler',
    question: 'Alak Suresi’nin ilk beş ayetinde insan hangi yaratılış aşaması ve hangi araçla anılır?',
    shortAnswer: 'İnsanın “alak”tan (tutunup asılı kalan özden) yaratıldığı ve bilginin “kalem” ile öğretildiği bildirilir.',
    answer:
      '“Yaratan Rabbinin adıyla oku!” çağrısıyla başlayan Alak 96:1-5, hem insanın biyolojik başlangıcını (alak) hem de bilginin kalıcı aktarımı olan okuma-yazma (kalem) disiplinini vahyin ilk ilkesi olarak yerleştirir.',
    rootNote:
      'ق-ر-أ (kırâat / Kur’an) parçaları birleştirip sesli biçimde okumayı; ع-ل-ق (alak) bir yüzeye tutunup asılı kalan embriyoyu anlatır.',
    surahNumbers: [96],
    ayahRefs: ['96:1', '96:2', '96:4', '96:5'],
    roots: [
      { arabic: 'ق-ر-أ', label: 'Kırâat / Okumak', slug: 'kuran_karee_kuru_qra' },
      { arabic: 'ع-ل-ق', label: 'Alak / Tutunan Öz', slug: 'alak_alaka_ve_muallaka_bir_yere_tutunup_asili_kalan_embriyo_ve_askida_birakmama_elq' },
      { arabic: 'ع-ل-م', label: 'İlim / Öğretme', slug: 'ilim_elm' },
    ],
  },
  {
    id: 'rahman-suresi-nakarat',
    category: 'sureler',
    question: 'Rahmân Suresi’nde hangi soru ayeti tam 31 kez tekrarlanır?',
    shortAnswer: '“O hâlde Rabbinizin hangi nimetlerini (âlâ) yalanlarsınız?” sorusu 31 kez tekrarlanır.',
    answer:
      'Rahmân Suresi, Kur’an’ın öğretilmesinden güneş-ay hesaplarına, iki denizin engeline ve ahiret dengesine kadar her kanıt öbeğinin ardından bu ritmik soruyu yineleyerek insanları ve cinleri nankörlükten uyandırır.',
    rootNote:
      'ر-ح-م (er-Rahmân) bütün varlığı kuşatan engin esirgemeyi; و-ز-ن (mîzân) evrendeki şaşmaz ölçüyü bildirir.',
    surahNumbers: [55],
    ayahRefs: ['55:13', '55:7', '55:8'],
    roots: [
      { arabic: 'ر-ح-م', label: 'Rahmân / Rahmet', slug: 'rahmet_rhm' },
      { arabic: 'و-ز-ن', label: 'Mîzân / Denge', slug: 'vezn_ve_mizan_kozmik_denge_ticari_tarti_ve_hakikat_terazisi_wzn' },
    ],
  },
  {
    id: 'muavvizeteyn-iki-siginma',
    category: 'sureler',
    question: 'Kur’an’ın son iki suresi (Felak ve Nâs) neden “iki sığınma suresi” olarak anılır?',
    shortAnswer: 'Her ikisi de “De ki: ... Rabbine sığınırım (e‘ûzü)” çağrısıyla dış ve iç tehlikelere karşı sığınma bildirir.',
    answer:
      '113. Felak Suresi karanlık, haset ve dış kaynaklı zararlara; 114. Nâs Suresi ise insanların gönlüne sızıp gizlice fısıldayan (vesvâs) iç kışkırtmalara karşı Allah’ın sığınağına yönelmeyi öğretir.',
    rootNote:
      'ع-و-ذ (istiâze / e‘ûzü) tehlike ve ayartma karşısında sağlam bir kaleye sığınmayı ifade eder.',
    surahNumbers: [113, 114],
    ayahRefs: ['113:1', '114:1', '114:4'],
    roots: [
      { arabic: 'ع-و-ذ', label: 'İstiâze / Sığınma', slug: 'istiaze_ve_maaz_tehlike_ve_kiskirtmaya_karsi_saglam_kaleye_siginmak_ewz' },
      { arabic: 'ر-ب-ب', label: 'Rabb', slug: 'rabb_rbb' },
    ],
  },
  {
    id: 'hayvan-adli-sureler',
    category: 'sureler',
    question: 'Kur’an’da adını bir hayvandan alan sureler hangileridir?',
    shortAnswer: 'Bakara (2: İnek), En‘âm (6: Davarlar), Nahl (16: Bal Arısı), Neml (27: Karınca), Ankebût (29: Örümcek) ve Fîl (105: Fil).',
    answer:
      'Bu altı sure, doğadaki en küçük böcekten (karınca, arı, örümcek) en büyük kara canlısına (fil) kadar her varlığın Kur’an’da bir ibret, denge ve düşünme göstergesi olarak kullanıldığını gösterir.',
    rootNote:
      'ن-ح-ل (arı), ن-م-ل (karınca), ع-ن-ك-ب (örümcek) ve ف-ي-ل (fil) sure başlıklarına dönüşen canlı göstergelerdir.',
    surahNumbers: [2, 6, 16, 27, 29, 105],
    ayahRefs: ['2:67', '16:68', '27:18', '29:41', '105:1'],
    roots: [
      { arabic: 'ن-ح-ل', label: 'Nahl / Arı', slug: 'nHl' },
      { arabic: 'ن-م-ل', label: 'Neml / Karınca', slug: 'nml' },
      { arabic: 'ع-ن-ك-ب', label: 'Ankebût / Örümcek', slug: 'Enkb' },
      { arabic: 'ف-ي-ل', label: 'Fîl', slug: 'fyl' },
    ],
  },
  {
    id: 'huruf-u-mukattaa-sureler',
    category: 'sureler',
    question: 'Kur’an’da kaç sure ayrı okunan harflerle (Hurûf-u Mukattaa) başlar?',
    shortAnswer: '29 sure “Elif-Lâm-Mîm”, “Yâ-Sîn”, “Tâ-Hâ”, “Kâf”, “Nûn” gibi ayrı harf dizileriyle başlar.',
    answer:
      'Bu yirmi dokuz surenin neredeyse tamamında, başlangıç harflerinin hemen ardından vahiy, Kitâb veya Kur’an’ın kendisi anılır. Harfler, bu kitabın da insanların konuştuğu aynı harflerden kurulu olduğuna dikkat çeker.',
    rootNote:
      'ك-ت-ب (kitâb) ve ق-ر-أ (Kur’an) bu başlangıç harflerinin hemen ardından gelen ana eksendir.',
    surahNumbers: [2, 3, 19, 20, 36, 50, 68],
    ayahRefs: ['2:1', '19:1', '36:1', '50:1'],
    roots: [
      { arabic: 'ك-ت-ب', label: 'Kitâb', slug: 'kitap_ketb_ktb' },
      { arabic: 'ق-ر-أ', label: 'Kur’an', slug: 'kuran_karee_kuru_qra' },
    ],
  },
  {
    id: 'fatiha-seb-ul-mesani',
    category: 'sureler',
    question: 'Fatiha Suresi Kur’an’ın geri kalanının özeti olarak hangi iki ekseni birleştirir?',
    shortAnswer: 'İlk yarıda Allah’ı tanıma ve hamd, ortada yalnızca O’na yöneliş, ikinci yarıda ise dosdoğru yol duası yer alır.',
    answer:
      'Yedi ayetlik Fatiha; Rabb, Rahmân, Rahîm ve Din Günü’nün Sahibi ekseninde tevhidi kurar; 5. ayette (“Yalnız sana kulluk eder, yalnız senden yardım dileriz”) kulla Rabbi buluşturur ve son ayetlerde dengeli yol (sırât-ı müstakîm) talebiyle tamamlanır.',
    rootNote:
      'ح-م-د (hamd), ر-ب-ب (terbiye edip büyüten Rabb) ve ه-د-ي (yol gösterme) Fatiha’nın üç temel direğidir.',
    surahNumbers: [1, 15],
    ayahRefs: ['1:1', '1:5', '1:6', '15:87'],
    roots: [
      { arabic: 'ح-م-د', label: 'Hamd', slug: 'hamd_hamid_mahmud_ovgu_yuceltme_hmd' },
      { arabic: 'ر-ب-ب', label: 'Rabb', slug: 'rabb_rbb' },
      { arabic: 'ه-د-ي', label: 'Hidayet', slug: 'hidayet_hdy' },
    ],
  },
];

export function normalizeTurkishSearchText(input: string): string {
  return input
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .replace(/[‘’'`´]/g, '')
    .trim();
}

export interface KnowledgeFilterOptions {
  category: KnowledgeCardCategory;
  query: string;
  activeSurah?: number | null;
  onlyActiveSurah?: boolean;
}

export function filterKnowledgeCards(
  cards: QuranKnowledgeCard[],
  options: KnowledgeFilterOptions
): QuranKnowledgeCard[] {
  const { category, query, activeSurah = null, onlyActiveSurah = false } = options;
  const normalizedQuery = normalizeTurkishSearchText(query);

  const filtered = cards.filter((card) => {
    if (category !== 'all' && card.category !== category) {
      return false;
    }
    if (onlyActiveSurah && activeSurah !== null && !card.surahNumbers.includes(activeSurah)) {
      return false;
    }
    if (!normalizedQuery) return true;

    const haystack = normalizeTurkishSearchText(
      [
        card.question,
        card.shortAnswer,
        card.answer,
        card.rootNote,
        card.ayahRefs.join(' '),
        card.roots.map((r) => `${r.arabic} ${r.label}`).join(' '),
      ].join(' ')
    );
    return haystack.includes(normalizedQuery);
  });

  if (activeSurah !== null && !onlyActiveSurah && !normalizedQuery && category === 'all') {
    const matching: QuranKnowledgeCard[] = [];
    const rest: QuranKnowledgeCard[] = [];
    for (const card of filtered) {
      if (card.surahNumbers.includes(activeSurah)) {
        matching.push(card);
      } else {
        rest.push(card);
      }
    }
    return [...matching, ...rest];
  }

  return filtered;
}

export interface PaginatedKnowledgeCards {
  items: QuranKnowledgeCard[];
  page: number;
  totalPages: number;
  totalItems: number;
}

export function paginateKnowledgeCards(
  cards: QuranKnowledgeCard[],
  page: number,
  pageSize: number
): PaginatedKnowledgeCards {
  const safeSize = Math.max(1, Math.floor(pageSize));
  const totalItems = cards.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safeSize));
  const safePage = Math.min(Math.max(1, Math.floor(page)), totalPages);
  const start = (safePage - 1) * safeSize;
  return {
    items: cards.slice(start, start + safeSize),
    page: safePage,
    totalPages,
    totalItems,
  };
}

export function getKnowledgeCategoryCounts(
  cards: QuranKnowledgeCard[]
): Record<KnowledgeCardCategory, number> {
  const counts: Record<KnowledgeCardCategory, number> = {
    all: cards.length,
    nebiler: 0,
    sayilar: 0,
    kavramlar: 0,
    doga: 0,
    kisiler: 0,
    sureler: 0,
  };
  for (const card of cards) {
    counts[card.category] += 1;
  }
  return counts;
}

export function parseAyahRefParts(ref: string): { surah: number; ayah: number } | null {
  const match = ref.trim().match(/^(\d+):(\d+)$/);
  if (!match) return null;
  const surah = Number(match[1]);
  const ayah = Number(match[2]);
  if (surah < 1 || surah > 114 || ayah < 1) return null;
  return { surah, ayah };
}
