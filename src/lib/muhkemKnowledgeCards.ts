import type { QuranKnowledgeCard } from './quranKnowledgeCards';

export const MUHKEM_KNOWLEDGE_CARDS: QuranKnowledgeCard[] = [
  // =========================================================================
  // 1. MUHKEM HÜKÜMLER VE İBADET (18 kart)
  // =========================================================================
  {
    id: 'muhkem-mutesabih-ayrimi',
    category: 'muhkem',
    question: 'Kur’an ayetleri neden “muhkem” ve “müteşâbih” diye ikiye ayrılır?',
    shortAnswer: 'Muhkem ayetler anlamı kesin ve Kitab’ın ana temeli (Ümmü’l-Kitâb), müteşâbihler ise benzerlik taşıyan ayetlerdir.',
    answer:
      'Âl-i İmrân 3:7, Kitap’ta açık, kesin ve bağlayıcı olan “muhkem” ayetlerin Kitab’ın anası olduğunu, diğerlerinin ise “müteşâbih” (benzeşen) olduğunu bildirir. Kalplerinde eğrilik bulunanlar fitne çıkarmak için müteşâbihlerin ardına düşerken, ilimde derinleşenler hepsini muhkem temel ışığında bir bütün olarak kabul eder.',
    rootNote:
      'ح-ك-م (muhkem) sağlamlaştırılmış, sarsılmaz kesinlikte hükmü; ش-ب-ه (müteşâbih) birbirine benzeyen çok katmanlı anlatımı; أ-م-م (Ümmü’l-Kitâb) her şeyin döndüğü ana kaynağı anlatır.',
    surahNumbers: [3],
    ayahRefs: ['3:7'],
    roots: [
      { arabic: 'ح-ك-م', label: 'Muhkem / Kesin Hüküm', slug: 'hukum_hikmet_hkm' },
      { arabic: 'ش-ب-ه', label: 'Müteşâbih / Benzeşen', slug: 'mutesabih_tesabuh_benzesme_ic_uyum_ve_belirsizlik_sbh' },
      { arabic: 'أ-م-م', label: 'Ümm / Ana Kaynak', slug: 'umm_ummet_imam_amm' },
    ],
  },
  {
    id: 'dinde-zorlama-yoktur',
    category: 'muhkem',
    question: 'Kur’an’a göre inanç seçiminde zorlama (ikrâh) yapılabilir mi?',
    shortAnswer: 'Hayır; “Yaşam ve bağlılık yolunda baskı yoktur; doğru olgunluk yolu, azgın sapkınlıktan apaçık ayrılmıştır” ilkesiyle seçim özgür iradeye bırakılmıştır.',
    answer:
      'Bakara 2:256, yaşam ve bağlılık yolunda baskı ve zorlamanın bulunmadığını kesin bir kural olarak koyar. Yûnus 10:99 ve Kehf 18:29 da insanları güven bağlamaya zorlamanın elçinin bile görevi olmadığını, “Artık dileyen sağlam güvenle bağlansın, dileyen gerçeğin üstünü örtsün!” ilkesiyle vicdan özgürlüğünün korunduğunu bildirir.',
    rootNote:
      'ك-ر-ه (ikrâh) kişiyi rızası dışında ağır baskıyla zorlamayı; ر-ش-د (rüşd) sağduyulu olgun doğruluğu; د-ي-ن (dîn) bilinçli bağlılık ve yükümlülük düzenini ifade eder.',
    surahNumbers: [2, 10, 18],
    ayahRefs: ['2:256', '10:99', '18:29'],
    roots: [
      { arabic: 'ك-ر-ه', label: 'İkrâh / Zorlama', slug: 'kerh_kurh_ve_ikrah_agir_zahmet_hosnutsuzluk_ve_zorlama_krh' },
      { arabic: 'د-ي-ن', label: 'Dîn / Yükümlülük', slug: 'deyn_diyn_medinin_dyn' },
      { arabic: 'ر-ش-د', label: 'Rüşd / Sağduyu', slug: 'rusd_ve_resad_dosdogru_istikamet_hukuki_mali_olgunluk_ve_sagduyu_rsd' },
    ],
  },
  {
    id: 'haram-kilinan-dort-yiyecek',
    category: 'muhkem',
    question: 'Kur’an’da yenmesi kesin olarak yasaklanan dört temel gıda ve zorunluluk istisnası nedir?',
    shortAnswer: 'Ölü hayvan (meyte), akıtılmış kan, domuz eti ve Allah’tan başkası adına kesilen yasaktır; çaresizlik (ıztırâr) hâlinde sınır aşmadan yemek günah değildir.',
    answer:
      'Bakara 2:173, En‘âm 6:145, Nahl 16:115 ve Mâide 5:3, yiyeceklerde helalin geniş, haramın ise dört temel başlıkta sınırlı olduğunu açıkça sayar. Hayatta kalmak için zorunlu kalan (muztar) kişinin taşkınlık ve istek göstermeden yemesi sorumluluk dışındadır.',
    rootNote:
      'ح-ر-م (haram) açık dokunulmazlık yasağını; ط-ي-ب (tayyibât) temiz ve sağlıklı nimetleri; ض-ر-ر (ıztırâr) hayati zorunluluk darlığını anlatır.',
    surahNumbers: [2, 5, 6, 16],
    ayahRefs: ['2:173', '5:3', '6:145', '16:115'],
    roots: [
      { arabic: 'ح-ر-م', label: 'Haram / Yasak', slug: 'haram_mahrum_hrm' },
      { arabic: 'ط-ي-ب', label: 'Tayyib / Temiz Gıda', slug: 'tayyib_tayyibat_tuba_temiz_saglikli_hos_tyb' },
      { arabic: 'ض-ر-ر', label: 'Iztırâr / Zorunluluk', slug: 'zarar_darlik_iztirar_drr' },
      { arabic: 'خ-ن-ز-ر', label: 'Hınzîr / Domuz', slug: 'xnzr' },
    ],
  },
  {
    id: 'abdest-ve-teyemmum-farzlari',
    category: 'muhkem',
    question: 'Salâta kalkarken abdestte hangi dört organ yıkanır/meshedilir ve su bulunmazsa ne yapılır?',
    shortAnswer: 'Yüz, dirseklere kadar eller yıkanır; baş meshedilir ve topuklara kadar ayaklar temizlenir; su yoksa temiz toprakla yüz ve ellere teyemmüm yapılır.',
    answer:
      'Mâide 5:6, salât öncesi maddi arınma adımlarını eksiksiz sayar; cünüplük hâlinde bütün bedenin yıkanmasını (gusül), hastalık, yolculuk veya su yokluğunda ise temiz toprakla teyemmümü bildirir. Ayetin sonunda “Allah size en ufak bir güçlük çıkarmak istemez; tersine sizi arındırmak ve üzerinizdeki iyiliğini tamamlamak ister” ilkesi vurgulanır.',
    rootNote:
      'غ-س-ل (gasl) su akıtarak yıkamayı; م-س-ح (mesh) eli yüzeyde gezdirerek sürmeyi; ط-ه-ر (tahâret) kirden arınıp berraklaşmayı bildirir.',
    surahNumbers: [4, 5],
    ayahRefs: ['5:6', '4:43'],
    roots: [
      { arabic: 'غ-س-ل', label: 'Gasl / Yıkamak', slug: 'gasl_ve_igtisal_su_akitarak_yikayip_arinmak_ve_gislin_gsl' },
      { arabic: 'م-س-ح', label: 'Mesh / Sürmek', slug: 'mesh_eli_yuzeyde_yayarak_gezdirmek_surmek_ve_sivazlamak_msh' },
      { arabic: 'ي-م-م', label: 'Teyemmüm / Yönelme', slug: 'ymm' },
      { arabic: 'ط-ه-ر', label: 'Tahâret / Arınma', slug: 'taharet_tathir_kirden_arinma_temizlik_thr' },
    ],
  },
  {
    id: 'oruc-vakti-ve-muafiyetleri',
    category: 'muhkem',
    question: 'Oruç (sıyâm) hangi ayda, günün hangi sınırları arasında tutulur ve kimler muaf tutulur?',
    shortAnswer: 'Kur’an’ın indirildiği Ramazan ayında tan yerinin ak ipliği kara ipliğinden seçilinceye kadar yiyip içilip geceye dek tutulur; hasta ve yolcu başka günlerde kaza eder, zorlanan fidye verir.',
    answer:
      'Bakara 2:183-187, orucun temel amacının öz-denetim ve koruma kalkanı (takvâ) kazanmak olduğunu bildirir. Kur’an, oruçta kolaylık ilkesini (“Allah sizin için kolaylık ister, sizin için güçlük istemez”) açıkça koyarak hasta, yolcu ve güç yetiremeyenler için kaza ve yoksul doyurma (fidye) hükümlerini düzenler.',
    rootNote:
      'ص-و-م (savm / sıyâm) arzuları bilinçli biçimde frenleyip kendini tutmayı; ف-د-ي (fidye) mazeret karşılığında yoksul doyurarak bedel ödemeyi; ش-ه-ر (şehr) kamerî ayı bildirir.',
    surahNumbers: [2],
    ayahRefs: ['2:183', '2:184', '2:185', '2:187'],
    roots: [
      { arabic: 'ص-و-م', label: 'Sıyâm / Öz-Denetim', slug: 'savm_siyam_kendini_tutma_oz_denetim_swm' },
      { arabic: 'ف-د-ي', label: 'Fidye / Bedel', slug: 'fidye_ve_fida_can_ve_ozgurluk_icin_bedel_koyup_kurtarmak_fdy' },
      { arabic: 'ش-ه-ر', label: 'Şehr / Ramazan Ayı', slug: 'sehr_hilal_dongusune_dayali_kameri_ay_birimi_shr' },
    ],
  },
  {
    id: 'zekat-sekiz-harcama-kalemi',
    category: 'muhkem',
    question: 'Zekât ve toplumsal paylaşım fonu (sadakât) Kur’an’a göre hangi 8 sınıfa verilir?',
    shortAnswer: 'Fakirler, miskinler, görevliler, kalpleri ısındırılacaklar, özgürleştirilecek boyunlar (köleler), borçlular, Allah yolundakiler ve yolda kalmışlar.',
    answer:
      'Tevbe 9:60, toplumsal dayanışma bütçesinin keyfî ellere değil sekiz somut ihtiyaç kalemine ayrılacağını kesin bir farz olarak düzenler. Böylece yoksullukla mücadele, borç yükünü hafifletme ve insan özgürlüğü doğrudan kurumsal bir güvenceye bağlanır.',
    rootNote:
      'ز-ك-و (zekât) malı ve toplumu kirlerinden arındırıp bereketle geliştiren paylaşımı; ص-د-ق (sadakât) inancın eylemle doğrulanmasını; ر-ق-ب (rikâb) tutsak boyunların özgürleştirilmesini anlatır.',
    surahNumbers: [9],
    ayahRefs: ['9:60'],
    roots: [
      { arabic: 'ص-د-ق', label: 'Sadakât / Doğrulayan Paylaşım', slug: 'sidk_sadaka_sdk' },
      { arabic: 'ف-ق-ر', label: 'Fakir / İhtiyaç Sahibi', slug: 'fakr_ve_fakir_omurga_kirigi_ontolojik_muhtaclik_ve_onurlu_sosyal_dayanisma_fqr' },
      { arabic: 'ر-ق-ب', label: 'Rikâb / Özgürleştirme', slug: 'rakib_ve_rakabe_uyanik_gozetim_denetim_ve_tutsak_boyunlari_ozgurlestirme_rqb' },
      { arabic: 'غ-ر-م', label: 'Ğârimîn / Borçlular', slug: 'grm' },
    ],
  },
  {
    id: 'infak-olcusu-ve-onceligi',
    category: 'muhkem',
    question: 'İnfâk (karşılıksız paylaşım) öncelikle kimlere, hangi ölçüde ve nasıl verilmelidir?',
    shortAnswer: 'Anne-baba, yakınlar, yetimler, yoksullar ve yolda kalmışlara; ölçü “Gereksinimden artanını” (el-afv) olup başa kakmadan ve incitmeden verilir.',
    answer:
      'Bakara 2:215 paylaşımın öncelik sırasını, 2:219 ise “Sana neyi paylaşıp vereceklerini da soruyorlar; şöyle karşılık ver: ‘Gereksinimden artanını.’” diyerek ölçüsünü belirler. Bakara 2:264 ise başa kakma (menn) ve incitme (ezâ) ile yapılan harcamanın yağmurun süpürdüğü çıplak kaya gibi tüm değerini yitireceğini uyarır.',
    rootNote:
      'ن-ف-ق (infâk) tıkanan serveti açıp ihtiyaç sahiplerine akıtmayı; ع-ف-و (el-afv) temel gereksinimi aşan artı imkânı; م-ن-ن (menn) iyiliği başa kakmayı ifade eder.',
    surahNumbers: [2],
    ayahRefs: ['2:215', '2:219', '2:264'],
    roots: [
      { arabic: 'ن-ف-ق', label: 'İnfâk / Akıtıp Paylaşma', slug: 'infak_nifak_nfq' },
      { arabic: 'ع-ف-و', label: 'Afv / İhtiyaç Fazlası', slug: 'afv_izi_silip_feragat_etmek_ve_ihtiyac_fazlasi_efw' },
      { arabic: 'م-ن-ن', label: 'Menn / Başa Kakma', slug: 'menn_ve_memnun_karsiliksiz_lutuf_esir_ozgurlestirme_basa_kakma_ve_kesintisiz_odul_mnn' },
    ],
  },
  {
    id: 'faiz-riba-yasagi-ve-ticaret',
    category: 'muhkem',
    question: 'Kur’an alışveriş (bey‘) ile faizi (ribâ) neden kesin biçimde birbirinden ayırır?',
    shortAnswer: 'Alışveriş karşılıklı rıza ve emek üretirken faiz emeksiz şişen haksız artıştır; tövbe edenlere yalnızca ana sermayeleri (re’sü’l-mâl) kalır.',
    answer:
      'Bakara 2:275-279, “Alışveriş de tıpkı faiz gibidir” itirazını reddederek Allah’ın alışverişi uygun ve açık kılıp faizi yasakladığını ilan eder. Faizden geri duranların ana paralarının korunduğu, böylece “ne eğrilik ve aşırılık edersiniz ne de eğriliğe ve aşırılığa uğrarsınız” dengesinin kurulduğu bildirilir.',
    rootNote:
      'ر-ب-و (ribâ) üretim ve risk olmadan borç üzerinden şişip kabaran fazlalığı; ب-ي-ع (bey‘) karşılıklı rızaya dayalı ticareti; ظ-ل-م (zulüm) ekonomik ölçüyü bozmayı bildirir.',
    surahNumbers: [2, 3],
    ayahRefs: ['2:275', '2:278', '2:279', '3:130'],
    roots: [
      { arabic: 'ر-ب-و', label: 'Ribâ / Emeksiz Artış', slug: 'riba_ve_rebiyye_yukari_kabarmak_yetistirmek_ve_emeksiz_sisen_fazlalik_rbw' },
      { arabic: 'ب-ي-ع', label: 'Bey‘ / Ticaret', slug: 'bey_ve_biat_karsilikli_rizaya_dayali_ticaret_ve_ozgur_iradeli_toplumsal_sozlesme_bye' },
      { arabic: 'ظ-ل-م', label: 'Zulüm / Haksızlık', slug: 'zulum_zulumat_zlm' },
    ],
  },
  {
    id: 'icki-kumar-fal-oklari-yasagi',
    category: 'muhkem',
    question: 'İçki (hamr), kumar (meysir), dikili taşlar ve fal okları Kur’an’da nasıl nitelenir?',
    shortAnswer: 'Aklı örten ve aranıza düşmanlık ile kin sokan bir pislik (rics) olarak nitelenir ve kesin biçimde uzak durulması (ictinâb) emredilir.',
    answer:
      'Bakara 2:219 içki ve kumardaki zararın yararından büyük olduğunu hatırlatır; Mâide 5:90-91 ise sarhoş edicileri, şans oyunlarını, sunak taşlarını ve fal oklarını şeytan işi bir bulanıklık (rics) ilan ederek toplumda düşmanlık, kin ve bilinç kopuşu ürettiği için kesin yasak koyar.',
    rootNote:
      'خ-م-ر (hamr) zihni ve yargı yetisini örtüp bürüyen sarhoş ediciyi; ي-س-ر (meysir) emeksiz şans kumarını; ر-ج-س (rics) akıl bulanıklığı ve ahlaki kirliliği anlatır.',
    surahNumbers: [2, 5],
    ayahRefs: ['5:90', '5:91', '2:219'],
    roots: [
      { arabic: 'خ-م-ر', label: 'Hamr / Aklı Örten', slug: 'hamr_ve_humur_ortmek_burumek_akli_orten_icki_ve_gogu_kapatan_ortu_xmr' },
      { arabic: 'ي-س-ر', label: 'Meysir / Kumar', slug: 'yusr_teysir_ve_meysir_engellerin_kalkip_kolaylasmasi_ve_emeksiz_kazanc_kumari_ysr' },
      { arabic: 'ر-ج-س', label: 'Rics / Bulanıklık', slug: 'rics_akletmemenin_zihinsel_bulanikligi_ve_maddi_ahlaki_kirlilik_rjs' },
    ],
  },
  {
    id: 'miras-paylasimi-ve-borc-onceligi',
    category: 'muhkem',
    question: 'Kur’an’da miras paylaşımı başlamadan önce hangi iki hak ödenir ve kadınların payı nasıldır?',
    shortAnswer: 'Paylaşımdan önce ölenin vasiyeti ve borçları ödenir; hem erkeklerin hem kadınların azından da çoğundan da farz kılınmış miras payı vardır.',
    answer:
      'Nisâ 4:7, kadını mirastan dışlayan cahiliye geleneğini yıkarak ana-baba ve yakınların bıraktığında kadınların da kesin pay sahibi olduğunu bildirir. Nisâ 4:11-12 ise eşler, çocuklar ve ana-babanın pay oranlarını tek tek sayarken her aşamada “bırakılan son paylaşım sözü yerine getirildikten ve borç ödendikten sonradır” şartını dört kez vurgular.',
    rootNote:
      'و-ر-ث (mîrâs) geride kalan malın adil hukuki devrini; و-ص-ي (vasiyet) ölmeden önce bırakılan iradi emaneti; ن-ص-ب (nasîb) herkese ayrılan sabit hak payını anlatır.',
    surahNumbers: [4],
    ayahRefs: ['4:7', '4:11', '4:12'],
    roots: [
      { arabic: 'و-ر-ث', label: 'Mîrâs / Devir', slug: 'miras_ve_varis_adil_aile_devri_yeryuzunun_salihlere_devri_ve_tek_kalici_varis_wrv' },
      { arabic: 'و-ص-ي', label: 'Vasiyet / Emanet', slug: 'vasiyet_ve_tevasu_kesintisiz_sorumluluk_bagi_emanet_devri_ve_hukuku_wsy' },
      { arabic: 'ن-ص-ب', label: 'Nasîb / Hak Payı', slug: 'nasb_nesib_ve_nusub_dimdik_dikmek_sabit_pay_sunak_taslari_ve_yogun_caba_nsb' },
    ],
  },
  {
    id: 'yetim-mali-ve-rust-cagi',
    category: 'muhkem',
    question: 'Yetimlerin malları ne zamana kadar korunur ve ne zaman kendilerine teslim edilir?',
    shortAnswer: 'Evlilik çağına ulaşıp mali olgunluk (rüşd) görülünce, tanıklar huzurunda eksiksiz teslim edilir; yetim malına ancak en güzel biçimde yaklaşılabilir.',
    answer:
      'Nisâ 4:2 ve 4:6, yetimin iyi malını kötüyle değiştirmeyi, kendi malına katıp tüketmeyi kesin biçimde yasaklar; yetimleri sınayıp olgunluk (rüşd) gördüğünde mallarını şahitlerle teslim etmeyi emreder. Nisâ 4:10 ise haksız yere yetim malı yiyenlerin karınlarına yalnızca ateş doldurduklarını bildirir.',
    rootNote:
      'ي-ت-م (yetîm) koruyucu dayanağını yitirmiş savunmasız çocuğu; ر-ش-د (rüşd) hukuki ve mali yönetim olgunluğunu; ق-س-ط (kıst) somut hak payını gözetmeyi anlatır.',
    surahNumbers: [4, 6, 17],
    ayahRefs: ['4:2', '4:6', '4:10', '6:152', '17:34'],
    roots: [
      { arabic: 'ي-ت-م', label: 'Yetîm / Korunacak Çocuk', slug: 'yetim_koruyucu_dayanagini_yitirmis_savunmasiz_cocugun_onur_ve_mal_guvencesi_ytm' },
      { arabic: 'ر-ش-د', label: 'Rüşd / Mali Olgunluk', slug: 'rusd_ve_resad_dosdogru_istikamet_hukuki_mali_olgunluk_ve_sagduyu_rsd' },
      { arabic: 'ق-س-ط', label: 'Kıst / Adil Pay', slug: 'kist_ve_iksat_somut_hak_payini_olcuyle_ayakta_tutmak_qst' },
    ],
  },
  {
    id: 'evlilik-mehir-bosanma-emzirme',
    category: 'muhkem',
    question: 'Evlilikte mehir, boşanmada bekleme süresi (iddet) ve çocuk emzirme süresi nasıl belirlenir?',
    shortAnswer: 'Mehir kadına gönül hoşluğuyla verilir; boşanma iki kez geri dönülebilir ve iddet 3 dönem (kurû) sürer; emzirme süresi tam 2 yıldır.',
    answer:
      'Nisâ 4:4 evlilik güvencesi olan mehrin kadının öz hakkı olduğunu belirtir. Bakara 2:228-233 ve Talâk 65:1-2, boşanmada kadınların evden çıkarılmamasını, iki adil tanık tutulmasını, “bilinen güzel ölçüyle birlikte tutmak ya da güzellik ve özenle yolları ayırmaktır” ilkesini ve annelerin çocuklarını tam iki yıl emzirebileceğini güvenceye alır.',
    rootNote:
      'ن-ك-ح (nikâh) resmî evlilik sözleşmesini; ط-ل-ق (talâk) onurlu çözülme hukukunu; ر-ض-ع (radâa) iki tam yıllık anne sütü ve geçim hakkını anlatır.',
    surahNumbers: [2, 4, 65],
    ayahRefs: ['4:4', '2:228', '2:229', '2:233', '65:1', '65:2'],
    roots: [
      { arabic: 'ن-ك-ح', label: 'Nikâh / Evlilik Akdi', slug: 'nikah_resmi_evlilik_sozlesmesi_ve_mesru_hayat_birligi_nkh' },
      { arabic: 'ط-ل-ق', label: 'Talâk / Ayrılma Hukuku', slug: 'talak_ve_intilak_bagdan_cozulup_acilmak_yola_koyulmak_ve_onurlu_bosanma_hukuku_tlq' },
      { arabic: 'ر-ض-ع', label: 'Radâa / Emzirme', slug: 'radaa_ve_irda_anne_sutuyle_emzirme_ucret_hakki_ve_sut_akrabaligi_rde' },
    ],
  },
  {
    id: 'yemin-keffareti-ve-ahde-vefa',
    category: 'muhkem',
    question: 'Bilinçle yapılan yemini bozmanın keffâreti (telafisi) Kur’an’da kaç aşamalıdır?',
    shortAnswer: '10 yoksulu orta hâlli doyurmak veya giydirmek ya da bir köleyi özgürleştirmektir; bunlara gücü yetmeyen 3 gün oruç tutar.',
    answer:
      'Mâide 5:1 “Ey güvenle bağlananlar, bağlayıcı sözleşmelerinizi eksiksiz yerine getirin!” buyruğuyla başlar. Mâide 5:89, dil alışkanlığıyla söylenen kasıtsız sözlerden değil, bilinçle düğümlenen yeminlerden sorumlu tutulacağımızı ve yemin bozulursa toplumsal yarara dayalı bu keffâretin ödeneceğini hükme bağlar.',
    rootNote:
      'ع-ق-د (ukûd) sıkıca düğümlenmiş bağlayıcı sözleşmeleri; ي-م-ن (eymân) verilen yeminleri; و-ف-ي (vefâ) sözün hakkını eksiksiz ödemeyi anlatır.',
    surahNumbers: [5, 17],
    ayahRefs: ['5:1', '5:89', '17:34'],
    roots: [
      { arabic: 'ع-ق-د', label: 'Ukûd / Sözleşmeler', slug: 'akd_ve_ukde_sikica_dugumleyip_baglamak_ve_sozlesme_vefasi_eqd' },
      { arabic: 'ي-م-ن', label: 'Eymân / Yeminler', slug: 'sag_el_and_eyman_meymene_ymn' },
      { arabic: 'و-ف-ي', label: 'Vefâ / Eksiksiz Ödeme', slug: 'vefa_ifa_tevfiye_teveffi_istifa_wfy' },
    ],
  },
  {
    id: 'kisas-ve-affetme-ilkesi',
    category: 'muhkem',
    question: 'Kur’an’da kısas neden “hayat kaynağı” olarak tanımlanır ve hak sahibine hangi üstün seçenek sunulur?',
    shortAnswer: 'Kısas orantısız kan davalarını önleyip can güvenliği sağlar; ancak hak sahibinin bağışlayıp diyet ve marufla uzlaşması daha üstün kılınır.',
    answer:
      'Bakara 2:178-179, kasten öldürmede yalnızca suçu işleyene yönelik denk adaleti (kısas) koyarak kabileler arası toplu intikam zincirini kırar ve “Ey öz kavrayış taşıyanlar, denk karşılık yasasında sizin için yaşam vardır; böylece duyarlılık geliştirip korunursunuz.” der. Aynı ayette ve Mâide 5:45’te hak sahibinin affetmesi kolaylık ve esirgeme olarak teşvik edilir.',
    rootNote:
      'ق-ص-ص (kısâs) suçu aşmadan izi birebir takip eden denk karşılığı; ع-ف-و (afv) hakkından feragat edip izi silmeyi; ح-ي-ي (hayât) toplumsal can güvencesini anlatır.',
    surahNumbers: [2, 5],
    ayahRefs: ['2:178', '2:179', '5:45'],
    roots: [
      { arabic: 'ق-ص-ص', label: 'Kısâs / Denk Karşılık', slug: 'kissa_ve_kisas_izi_adim_adim_takip_ve_denk_karsilik_qss' },
      { arabic: 'ح-ي-ي', label: 'Hayât / Yaşam Güvencesi', slug: 'hayat_hayy_hyy' },
      { arabic: 'ع-ف-و', label: 'Afv / Bağışlama', slug: 'afv_izi_silip_feragat_etmek_ve_ihtiyac_fazlasi_efw' },
    ],
  },
  {
    id: 'iffet-ve-kazf-dort-sahit',
    category: 'muhkem',
    question: 'İffetli kimselere zina iftirası (kazf) atanlardan kaç tanık istenir ve getiremezlerse hüküm nedir?',
    shortAnswer: 'Dört açık tanık (erbaati şühedâ) şarttır; getiremeyenlere 80 değnek cezası uygulanır ve tövbe edip düzelmedikçe tanıklıkları kabul edilmez.',
    answer:
      'İsrâ 17:32 zinaya yaklaşmamayı, Nûr 24:30-31 ise hem erkeklerin hem kadınların bakışlarını sakınıp iffetlerini (füruc) korumalarını emreder. Nûr 24:4 ise dedikodu ve itibar suikastını engellemek için dört görgü tanığı getiremeyen iftiracılara ağır yaptırım koyarak insan onurunu zırh altına alır.',
    rootNote:
      'ح-ص-ن (muhsanât) kale gibi korunmuş iffet dokunulmazlığını; غ-ض-ض (gadd) bakışı ölçülü biçimde kısmayı; ف-ر-ج (ferc) eşit iffet ve mahremiyet sınırını bildirir.',
    surahNumbers: [17, 24],
    ayahRefs: ['17:32', '24:4', '24:30', '24:31'],
    roots: [
      { arabic: 'ح-ص-ن', label: 'Muhsan / İffet Kalesi', slug: 'hisn_ve_ihsan_kale_zirh_ambar_ve_iffet_dokunulmazligi_hsn' },
      { arabic: 'غ-ض-ض', label: 'Gadd / Bakışı Sakınma', slug: 'gadd_bakisi_ve_sesi_olculu_bicimde_kisip_dizginlemek_gdd' },
      { arabic: 'ف-ر-ج', label: 'Ferc / Mahremiyet Sınırı', slug: 'ferc_ve_furuc_kozmik_catlak_yarik_ve_esit_iffet_mahremiyet_siniri_frj' },
      { arabic: 'ش-ه-د', label: 'Şühedâ / Dört Tanık', slug: 'sehadet_sahid_shd' },
    ],
  },
  {
    id: 'hac-aylari-ve-yasaklari',
    category: 'muhkem',
    question: 'Hac bilinen aylarda yapılırken hangi üç davranış kesin biçimde yasaklanır ve en hayırlı azık nedir?',
    shortAnswer: 'Cinsel taşkınlık (refes), yoldan çıkma (füsûk) ve çekişme (cidâl) yasaklanır; en hayırlı azığın ise takvâ olduğu bildirilir.',
    answer:
      'Bakara 2:197, haccın bilinen aylarda (eşhürun ma‘lûmât) gerçekleştiğini belirterek bu büyük evrensel buluşmada kırıcı tartışma, kural dışılık ve taşkınlıktan arınmayı emreder. Hac 22:27-28 ise bu buluşmanın tüm insanlık için somut yararlara tanıklık ve ortak anma vesilesi olduğunu vurgular.',
    rootNote:
      'ح-ج-ج (hacc) bilinçli büyük yönelişi; ج-د-ل (cidâl) sözü büküp çekişmeyi; ز-و-د (zâd) yolculuk için hazırlanan temel azığı bildirir.',
    surahNumbers: [2, 22],
    ayahRefs: ['2:197', '22:27', '22:28'],
    roots: [
      { arabic: 'ح-ج-ج', label: 'Hacc / Büyük Yöneliş', slug: 'huccet_muhacce_buyuk_yonelis_hjj' },
      { arabic: 'ج-د-ل', label: 'Cidâl / Çekişme', slug: 'cedel_ve_mucadele_sozu_bukup_karsilikli_cekistirmek_ve_savunma_mucadelesi_jdl' },
      { arabic: 'ز-و-د', label: 'Zâd / Azık', slug: 'zwd' },
    ],
  },
  {
    id: 'cuma-cagrisi-ve-ticaret',
    category: 'muhkem',
    question: 'Cuma günü salât için çağrı yapıldığında müminlere hangi iki aşamalı buyruk verilir?',
    shortAnswer: 'Çağrı yapıldığında alışverişi bırakıp Allah’ı anmaya koşmak; salât tamamlanınca da yeryüzüne dağılıp helal rızık aramak emredilir.',
    answer:
      'Cum‘a 62:9-10, ibadet ile çalışma hayatı arasındaki dengeyi net biçimde çizer: Toplanma günü (yevmü’l-cum‘a) çağrı yükselince ticaret geçici olarak durdurulur; ortak salât ve bilinç tazeleme bitince ise miskinliğe çekilmek yerine yeryüzüne dağılıp üretmeye dönülür.',
    rootNote:
      'ج-م-ع (cum‘a) toplumu tek odakta birleştiren toplanma gününü; س-ع-ي (sa‘y) hedefe yönelik canlı çabayı; ب-ي-ع (bey‘) ticari alışverişi ifade eder.',
    surahNumbers: [62],
    ayahRefs: ['62:9', '62:10'],
    roots: [
      { arabic: 'ج-م-ع', label: 'Cum‘a / Toplanma', slug: 'cem_cemi_jme' },
      { arabic: 'س-ع-ي', label: 'Sa‘y / Koşma ve Çaba', slug: 'say_hedefe_yonelik_hizli_yuruyus_ve_insanin_bilincli_cabasi_sEy' },
      { arabic: 'ب-ي-ع', label: 'Bey‘ / Alışveriş', slug: 'bey_ve_biat_karsilikli_rizaya_dayali_ticaret_ve_ozgur_iradeli_toplumsal_sozlesme_bye' },
    ],
  },
  {
    id: 'israf-ve-cimrilik-arasi-denge',
    category: 'muhkem',
    question: 'Kur’an harcamada saçıp savurma (tebzîr/israf) ile cimrilik arasında hangi denge ölçüsünü koyar?',
    shortAnswer: 'Ne elini boynuna bağla ne büsbütün aç; saçıp savuranlar şeytanların kardeşidir; erdemli harcama ikisi arasında dengeli (kavâm) olandır.',
    answer:
      'İsrâ 17:26-29 akrabaya, yoksula ve yolda kalmışa hakkını verirken saçıp savurmayı (tebzîr) yasaklar; cimrilik ile savurganlığın her ikisinin de pişmanlığa götürdüğünü vurgular. Furkân 25:67 ise Rahmân’ın kullarını “Onlar paylaşım için çıkarıp verdiklerinde ne savurganlık ederler ne de eli sıkı davranırlar; bu ikisinin arasında dengeli bir orta yolda dururlar.” diye tanımlar.',
    rootNote:
      'ب-ذ-ر (tebzîr) imkânı tohum gibi yersiz yerlere saçıp heba etmeyi; س-ر-ف (isrâf) makul ölçüyü aşmayı; ق-و-م (kavâm) iki uç arasındaki dik ve dengeli duruşu anlatır.',
    surahNumbers: [17, 25],
    ayahRefs: ['17:26', '17:27', '17:29', '25:67'],
    roots: [
      { arabic: 'ب-ذ-ر', label: 'Tebzîr / Saçıp Savurma', slug: 'tebzir_imkani_tohum_gibi_yersiz_ve_yikici_alanlara_sacip_heba_etmek_bzr' },
      { arabic: 'س-ر-ف', label: 'İsrâf / Ölçüyü Aşma', slug: 'israf_ve_musrif_tuketim_hukuk_guc_ve_benlikte_makul_olcuyu_ve_siniri_asmak_srf' },
      { arabic: 'ق-و-م', label: 'Kavâm / Dengeli Ölçü', slug: 'kiyam_qwm' },
    ],
  },

  // =========================================================================
  // 2. MUHKEM AHLAK VE TOPLUMSAL İLKELER (18 kart)
  // =========================================================================
  {
    id: 'iyiligin-birr-muhkem-tanimi',
    category: 'ahlak',
    question: 'Bakara 2:177’ye göre gerçek iyilik (birr) yalnızca yüzü doğuya veya batıya çevirmek midir?',
    shortAnswer: 'Hayır; gerçek iyilik inançla birlikte sevdiği maldan yakınlara, yetimlere, yoksullara ve özgürlük uğruna paylaşmak, salât, zekât, ahde vefa ve zorlukta sabırdır.',
    answer:
      'Bakara 2:177, biçimsel yön tartışmasını aşarak erdemin (birr) eksiksiz tanımını çizer: Allah’a, ahirete, meleklere, kitaplara ve nebilere güvenmek; malı sevdiği hâlde ihtiyaç sahiplerine ve kölelerin özgürlüğüne harcamak; salâtı ve zekâtı yerine getirmek; sözünde durmak ve darlıkta sebat etmektir.',
    rootNote:
      'ب-ر-ر (birr) biçimselliği aşan geniş ve kapsamlı iyiliği; و-ف-ي (vefâ) verilen söze sadakati; ص-ب-ر (sabır) zorluk ve baskı altında dirayeti anlatır.',
    surahNumbers: [2],
    ayahRefs: ['2:177'],
    roots: [
      { arabic: 'ب-ر-ر', label: 'Birr / Kapsamlı İyilik', slug: 'birr_berr_ebrar_kara_ve_kapsamli_iyilik_brr' },
      { arabic: 'و-ف-ي', label: 'Vefâ / Sözde Durma', slug: 'vefa_ifa_tevfiye_teveffi_istifa_wfy' },
      { arabic: 'ص-ب-ر', label: 'Sabır / Sebat', slug: 'sebat_direnc_istibar_sbr' },
    ],
  },
  {
    id: 'evrensel-ahlak-on-ilke',
    category: 'ahlak',
    question: 'En‘âm 6:151-153’te “Gelin, besleyip olgunlaştıranınızın size neleri kesinlikle yasakladığını okuyup aktarayım” diyerek sıralanan muhkem ilkeler nelerdir?',
    shortAnswer: 'Şirk koşmamak, ana-babaya iyilik, çocukları yoksulluk korkusuyla öldürmemek, fuhşa yaklaşmamak, haksız cana kıymamak, yetim malına dokunmamak, ölçü-tartıda dürüstlük, adil söz ve ahde vefa.',
    answer:
      'En‘âm 6:151-153, insanlığın ortak vicdanını ve dosdoğru yolu (sırât-ı müstakîm) oluşturan on evrensel muhkem yasayı peş peşe ilan eder. Her ayetin sonunda sırasıyla “Aklınızı kullanıp kavrayasınız”, “Düşünüp öğüt alasınız” ve “Kendinizi koruyup sakınasınız” çağrısıyla bu ilkelerin bilinçle yaşanması istenir.',
    rootNote:
      'و-ص-ي (vassâ) insanlığa devredilen bağlayıcı ahlak vasiyetini; ع-د-ل (adl) yakınlar aleyhine bile olsa adil söz söylemeyi; ق-س-ط (kıst) ölçü ve tartıdaki hakkaniyeti bildirir.',
    surahNumbers: [6, 17],
    ayahRefs: ['6:151', '6:152', '6:153', '17:23'],
    roots: [
      { arabic: 'و-ص-ي', label: 'Vasiyet / Temel Buyruk', slug: 'vasiyet_ve_tevasu_kesintisiz_sorumluluk_bagi_emanet_devri_ve_hukuku_wsy' },
      { arabic: 'ق-س-ط', label: 'Kıst / Hakkaniyet', slug: 'kist_ve_iksat_somut_hak_payini_olcuyle_ayakta_tutmak_qst' },
      { arabic: 'ع-د-ل', label: 'Adl / Adil Söz', slug: 'adl_iki_kefeyi_denklemek_orantili_denge_ve_fidye_edl' },
    ],
  },
  {
    id: 'ana-babaya-ihsan-ve-of-dememe',
    category: 'ahlak',
    question: 'Kur’an’da yalnızca Allah’a kulluk buyruğunun hemen ardından gelen temel insanî ödev nedir?',
    shortAnswer: 'Ana-babaya iyilik (ihsân); yaşlandıklarında onlara “öf” bile dememek, azarlamamak, onurlu söz söylemek ve merhamet kanadını indirmektir.',
    answer:
      'İsrâ 17:23-24, tevhid emrinin hemen bitişiğine ana-babaya güzel davranmayı ve onlara “Öf!” bile dememeyi yerleştirir; “Yetiştirip büyütenim! Onlar beni küçükken nasıl özenle büyütüp yetiştirdilerse, sen de onlara öyle acıyıp esirge!” yakarışını öğretir. Ahkâf 46:15 ise annenin gebelik ve emzirme zahmetini özellikle hatırlatır.',
    rootNote:
      'و-ل-د (vâlideyn) insanı dünyaya getirip yetiştiren ana-babayı; ح-س-ن (ihsân) borç savar gibi değil en zarif özenle iyilik etmeyi; ك-ر-م (kavlen kerîmâ) incitmeden onurlandıran sözü bildirir.',
    surahNumbers: [17, 46],
    ayahRefs: ['17:23', '17:24', '46:15'],
    roots: [
      { arabic: 'و-ل-د', label: 'Vâlideyn / Ana-Baba', slug: 'veled_valid_mevlud_vildan_wld' },
      { arabic: 'ح-س-ن', label: 'İhsân / Özenli İyilik', slug: 'husn_ihsan_ahsen_Hsn' },
      { arabic: 'ك-ر-م', label: 'Kerîm / Onurlu Söz', slug: 'kerem_ve_kerim_ozde_deger_evrensel_insan_onuru_ve_karsiliksiz_comertlik_krm' },
    ],
  },
  {
    id: 'can-dokunulmazligi-insanligi-yasatmak',
    category: 'ahlak',
    question: 'Mâide 5:32’de bir tek insanın hayatına kıymak ile bir canı kurtarmak neye denk tutulur?',
    shortAnswer: 'Haksız yere bir cana kıyan tüm insanlığı öldürmüş, bir canı yaşatan ise tüm insanlığı yaşatmış gibidir.',
    answer:
      'Âdem’in iki oğlunun kıssasının ardından Mâide 5:32, insan hayatının kutsal ve bölünmez değerini evrensel bir yasa olarak ilan eder. İsrâ 17:33 de Allah’ın dokunulmaz kıldığı cana haklı hukuki gerekçe olmaksızın kıyılmamasını ve yetkili mercide bile aşırılığa gidilmemesini emreder.',
    rootNote:
      'ن-ف-س (nefs) dokunulmaz bireysel canı; ق-ت-ل (katl) yaşam hakkını ortadan kaldırmayı; ح-ي-ي (ihyâ) bir hayatı koruyup yaşatmayı ifade eder.',
    surahNumbers: [5, 6, 17],
    ayahRefs: ['5:32', '6:151', '17:33'],
    roots: [
      { arabic: 'ن-ف-س', label: 'Nefs / İnsan Canı', slug: 'can_benlik_nfs' },
      { arabic: 'ح-ي-ي', label: 'İhyâ / Yaşatmak', slug: 'hayat_hayy_hyy' },
      { arabic: 'ق-ت-ل', label: 'Katl / Öldürme', slug: 'katl_kital_qtl' },
    ],
  },
  {
    id: 'bireysel-sorumluluk-yuk-tasimama',
    category: 'ahlak',
    question: 'Kur’an’da suçun ve sorumluluğun şahsîliği hangi muhkem ilkeyle konur?',
    shortAnswer: 'Hiçbir yük taşıyıcı başkasının yükünü taşımaz (lâ teziru vâziratün vizra uhrâ) ve insana ancak kendi çabasının karşılığı vardır.',
    answer:
      'En‘âm 6:164, İsrâ 17:15, Fâtır 35:18 ve Necm 53:38-39, kalıtsal suç, kabile intikamı ya da başkasının günahını üstlenme anlayışını kesin biçimde reddeder. Her birey kendi kazandığının (kesb) ve kendi bilinçli çabasının (sa‘y) hesabını doğrudan kendisi verir.',
    rootNote:
      'و-ز-ر (vizr) sırtı büken ağır sorumluluk yükünü; س-ع-ي (sa‘y) kişinin öz çabasını; ك-س-ب (kesb) iradeli eylemin kişiye yazılan bilançosunu anlatır.',
    surahNumbers: [6, 17, 35, 53],
    ayahRefs: ['6:164', '17:15', '35:18', '53:38', '53:39'],
    roots: [
      { arabic: 'و-ز-ر', label: 'Vizr / Sorumluluk Yükü', slug: 'vizr_ve_vezir_sirti_buken_agir_yuk_bireysel_sorumluluk_ve_yuk_paylasan_yardimci_wzr' },
      { arabic: 'س-ع-ي', label: 'Sa‘y / Kişisel Çaba', slug: 'say_hedefe_yonelik_hizli_yuruyus_ve_insanin_bilincli_cabasi_sEy' },
      { arabic: 'ك-س-ب', label: 'Kesb / Eylem Bilançosu', slug: 'kesb_iktisab_kazanc_sorumluluk_bilancosu_ksb' },
    ],
  },
  {
    id: 'sahitlikte-adalet-ve-ofkeye-yenilmeme',
    category: 'ahlak',
    question: 'Bir topluluğa duyulan öfke veya yakın akrabalık bağı adaletten sapmaya gerekçe olabilir mi?',
    shortAnswer: 'Hayır; kendinin, ana-babanın ve yakınların aleyhine bile olsa adaleti ayakta tutmak ve düşmanlıkla haksızlık etmemek emredilir.',
    answer:
      'Nisâ 4:135, hakkaniyetin (kıst) zenginlik, yoksulluk, akrabalık veya kişisel çıkar uğruna eğilip bükülemeyeceğini; Mâide 5:8 ise bir topluluğa duyulan öfkenin (şeneân) bile insanı hakça dengeden uzaklaştırmaması gerektiğini vurgular: “Hakça dengeyi gözetin; bu, kendini koruyup sakınmaya en yakın olandır.”',
    rootNote:
      'ق-س-ط (kıst) hakkı eksiksiz yerine getiren somut adaleti; ع-د-ل (adl) iki kefeyi denk tutan tarafsızlığı; ش-ن-أ (şeneân) içte kabaran şiddetli kin ve öfkeyi bildirir.',
    surahNumbers: [4, 5],
    ayahRefs: ['4:135', '5:8'],
    roots: [
      { arabic: 'ق-س-ط', label: 'Kıst / Adaleti Ayakta Tutma', slug: 'kist_ve_iksat_somut_hak_payini_olcuyle_ayakta_tutmak_qst' },
      { arabic: 'ع-د-ل', label: 'Adl / Tarafsız Denge', slug: 'adl_iki_kefeyi_denklemek_orantili_denge_ve_fidye_edl' },
      { arabic: 'ش-ن-أ', label: 'Şeneân / Öfke ve Kin', slug: 'senean_ve_sani_icte_kabaran_siddetli_kin_nefret_ve_dusmanlik_snA' },
    ],
  },
  {
    id: 'olcu-ve-tartida-durustluk-tatfif',
    category: 'ahlak',
    question: 'Mutaffifîn Suresi kimleri ağır biçimde kınar ve ticarette hangi ölçüyü emreder?',
    shortAnswer: 'Kendileri alırken tam ölçüp başkalarına verirken eksilten hilekârları (mutaffifîn) kınar; dosdoğru terazi (kıstâs) ve tam ölçek emreder.',
    answer:
      'Mutaffifîn 83:1-6, küçük gibi görünen ölçü-tartı hilesinin büyük hesap gününü unutmaktan kaynaklandığını vurgular. İsrâ 17:35 ve Rahmân 55:9 da ticarette ölçüyü tam tutup teraziyi eksiltmemeyi hem ekonomik güvenin hem ahlaki tutarlılığın temeli sayar.',
    rootNote:
      'ط-ف-ف (mutaffifîn) kâsenin kenarından azar azar eksilten hilekârları; ك-ي-ل (keyl) hacim ölçüsünü; و-ز-ن (vezn / mîzân) ağırlık terazisini anlatır.',
    surahNumbers: [17, 55, 83],
    ayahRefs: ['83:1', '83:2', '83:3', '17:35', '55:9'],
    roots: [
      { arabic: 'ط-ف-ف', label: 'Mutaffifîn / Eksiltenler', slug: 'tff' },
      { arabic: 'ك-ي-ل', label: 'Keyl / Ölçek', slug: 'kyl' },
      { arabic: 'و-ز-ن', label: 'Vezn / Terazi', slug: 'vezn_ve_mizan_kozmik_denge_ticari_tarti_ve_hakikat_terazisi_wzn' },
    ],
  },
  {
    id: 'zan-tecessus-giybet-yasagi',
    category: 'ahlak',
    question: 'Hucurât 49:12’de yasaklanan üç toplumsal zehir nedir ve gıybet neye benzetilir?',
    shortAnswer: 'Zannın çoğundan kaçınmak, gizli kusur araştırmamak (tecessüs) ve gıybet etmemek emredilir; gıybet ölü kardeşinin etini yemeye benzetilir.',
    answer:
      'Hucurât 49:12, toplumsal güveni içeriden çürüten üç zinciri peş peşe keser: kanıtsız kuşkuculuk (zan), mahremiyet ihlaliyle gizlice açık arama (tecessüs) ve insanın ardından çekiştirme (gıybet). Kur’an, gıybetin tiksindirici boyutunu göstermek için “İçinizden biri ölmüş kardeşinin etini yemeyi sever mi?” sorusunu yöneltir.',
    rootNote:
      'ظ-ن-ن (zan) kanıta dayanmayan tahmini; ج-س-س (tecessüs) gizli açığı yoklayıp casusluk etmeyi; غ-ي-ب (gıybet) bulunmayan kişinin onurunu arkasından çiğnemeyi anlatır.',
    surahNumbers: [49],
    ayahRefs: ['49:12'],
    roots: [
      { arabic: 'ظ-ن-ن', label: 'Zan / Kanıtsız Kuşku', slug: 'zan_kanaat_tahmin_yakin_znn' },
      { arabic: 'ج-س-س', label: 'Tecessüs / Kusur Araştırma', slug: 'jss' },
      { arabic: 'غ-ي-ب', label: 'Gıybet / Arkadan Çekiştirme', slug: 'gayb_guyub_gaib_gayabet_giybet_gyb' },
      { arabic: 'ل-ح-م', label: 'Lahm / Et', slug: 'lhm_lahm' },
    ],
  },
  {
    id: 'haber-dogrulama-tebeyyun-ve-alay-yasagi',
    category: 'ahlak',
    question: 'Güvenilmez bir kaynaktan haber geldiğinde ne yapılmalı ve topluluk içi hangi üç dil kusuru yasaktır?',
    shortAnswer: 'Fâsığın getirdiği haberi doğrulamadan (tebeyyün) harekete geçilmez; alay etmek, kusur arayıp ayıplamak (lemz) ve kötü lakap takmak yasaktır.',
    answer:
      'Hucurât 49:6, teyitsiz bilgiyle bir topluluğa zarar verip sonra pişman olmamak için haber doğrulama (tebeyyün) zorunluluğunu koyar. Hucurât 49:11 ise hiçbir erkek ya da kadın topluluğunun bir diğerini küçümseyip alaya almamasını, ima ile ayıplamamasını ve incitici lakaplarla çağırmamasını yasaklar.',
    rootNote:
      'ب-ي-ن (tebeyyün) gerçeği bulandırmadan araştırıp netleştirmeyi; س-خ-ر (suhriye) küçümseyip alaya almayı; ل-م-ز (lemz) ima ve sözle ayıplamayı; ن-ب-ز (tenâbüz) kötü damga vurmayı bildirir.',
    surahNumbers: [49],
    ayahRefs: ['49:6', '49:11'],
    roots: [
      { arabic: 'ب-ي-ن', label: 'Tebeyyün / Doğrulama', slug: 'beyan_byn' },
      { arabic: 'س-خ-ر', label: 'Suhriye / Alay Etme', slug: 'teshir_ve_suhriye_yasaya_boyun_egdirme_ve_kucumseme_sxr' },
      { arabic: 'ل-م-ز', label: 'Lemz / Ayıplama', slug: 'lemz_ve_lumeze_ima_ve_sozle_kusur_arayip_ayiplamak_lmz' },
      { arabic: 'ن-ب-ز', label: 'Tenâbüz / Kötü Lakap', slug: 'nbz_laqab' },
    ],
  },
  {
    id: 'insan-esitligi-ve-tearuf',
    category: 'ahlak',
    question: 'İnsanların farklı kavim ve kabileler hâlinde yaratılmasının amacı ve Allah katındaki tek üstünlük ölçüsü nedir?',
    shortAnswer: 'Çatışma ya da soy üstünlüğü için değil tanışıp kaynaşmak (teâruf) için yaratılmışlardır; tek üstünlük ölçüsü sorumluluk bilincidir (takvâ).',
    answer:
      'Hucurât 49:13, tüm insanlığı aynı erkek ve dişiden yaratılmış eşit bireyler olarak muhatap alır; ulus, ırk ve soy ayrıcalığını kökünden reddeder. İsrâ 17:70 de “Andolsun biz Adem oğullarını ağırlayıp değerli kıldık” diyerek bütün insanlara doğuştan gelen evrensel onur (kerâmet) tanır.',
    rootNote:
      'ش-ع-ب (şuûb) ana gövdeden dallanan büyük halkları; ع-ر-ف (teâruf) karşılıklı tanışıp bilmeyi; ك-ر-م (kerem / ekrem) soy değil ahlakla kazanılan gerçek değeri anlatır.',
    surahNumbers: [17, 49],
    ayahRefs: ['49:13', '17:70'],
    roots: [
      { arabic: 'ش-ع-ب', label: 'Şuûb / Halklar', slug: 'seb' },
      { arabic: 'ع-ر-ف', label: 'Teâruf / Tanışıp Kaynaşma', slug: 'maruf_tanima_tearuf_araf_itiraf_erf' },
      { arabic: 'ك-ر-م', label: 'Kerem / İnsan Onuru', slug: 'kerem_ve_kerim_ozde_deger_evrensel_insan_onuru_ve_karsiliksiz_comertlik_krm' },
    ],
  },
  {
    id: 'hane-mahremiyeti-izin-ve-selam',
    category: 'ahlak',
    question: 'Başkasının evine girerken hangi iki şart zorunludur ve ev içi üç mahremiyet vakti hangileridir?',
    shortAnswer: 'İzin istemek ve hane halkına selâm vermek zorunludur, “Geri dönün!” denirse geri dönülür; ev içinde sabah öncesi, öğle dinlenmesi ve yatsı sonrası üç mahremiyet vaktidir.',
    answer:
      'Nûr 24:27-28, konut dokunulmazlığını ve özel hayatı kesin bir kurala bağlar: kimse başkasının evine izinsiz ve selâmsız giremez, evde kimse yoksa ya da “Geri dönün!” denirse geri döner. Nûr 24:58 ise ev içindeki çocukların bile üç mahremiyet vaktinde (avret vakitleri) izin isteyerek odaya girmesini öğretir.',
    rootNote:
      'أ-ذ-ن (isti’zân) onay ve izin istemeyi; ب-ي-ت (buyût) mahremiyeti korunan haneleri; ع-و-ر (avret) açıkta kalmaması gereken mahremiyet zaman ve alanını bildirir.',
    surahNumbers: [24],
    ayahRefs: ['24:27', '24:28', '24:58'],
    roots: [
      { arabic: 'أ-ذ-ن', label: 'İsti’zân / İzin İsteme', slug: 'izn_uzn_ezan_istizan_azn' },
      { arabic: 'ب-ي-ت', label: 'Buyût / Hane Dokunulmazlığı', slug: 'beyt_barinak_hane_geceleme_byt' },
      { arabic: 'ع-و-ر', label: 'Avret / Mahremiyet Vakti', slug: 'avret_acikta_kalan_savunmasiz_gedik_ve_korunmasi_gereken_mahremiyet_alani_ewr' },
    ],
  },
  {
    id: 'sura-ve-emaneti-ehline-verme',
    category: 'ahlak',
    question: 'Kur’an’da kamu yönetimi ve ortak karar alma hangi iki muhkem sütun üzerine kurulur?',
    shortAnswer: 'Emanetleri liyakat sahiplerine (ehline) verip adaletle hükmetmek ve toplumsal işleri karşılıklı danışma (şûrâ) ile yürütmek.',
    answer:
      'Nisâ 4:58, görev ve sorumlulukların kayırmayla değil liyakatle verilmesini ve insanlar arasında hüküm verilirken adaletin esas alınmasını buyurur. Şûrâ 42:38 ve Âl-i İmrân 3:159 ise ortak işlerin tek adam keyfiyetiyle değil karşılıklı istişare (şûrâ) ile yürütülmesini mümin toplumun temel niteliği sayar.',
    rootNote:
      'أ-م-ن (emânât) güvenle teslim edilen yetki ve görevleri; ش-و-ر (şûrâ) balı petekten damıtır gibi ortak akılla doğru kararı ortaya çıkarmayı; ع-د-ل (adl) adil yönetimi bildirir.',
    surahNumbers: [3, 4, 42],
    ayahRefs: ['4:58', '42:38', '3:159'],
    roots: [
      { arabic: 'ش-و-ر', label: 'Şûrâ / Ortak Akıl', slug: 'sura_ve_tesavur_gosterip_aciga_cikarmak_ve_ortak_akilla_karar_damitmak_swr' },
      { arabic: 'أ-م-ن', label: 'Emânet / Güven Sorumluluğu', slug: 'iman_amn' },
      { arabic: 'ع-د-ل', label: 'Adl / Adil Hüküm', slug: 'adl_iki_kefeyi_denklemek_orantili_denge_ve_fidye_edl' },
    ],
  },
  {
    id: 'servetin-tekellesmemesi-ve-maun',
    category: 'ahlak',
    question: 'Kur’an ekonomik servetin dolaşımı ve gündelik dayanışma (mâûn) konusunda hangi net ilkeyi koyar?',
    shortAnswer: 'Servetin yalnızca zenginler arasında dönüp duran bir tekel (dûle) olmaması gerekir; yetimi itmek, yoksulu doyurmamak ve en küçük yardımı (mâûn) esirgemek dini yalanlamaktır.',
    answer:
      'Haşr 59:7, kamu gelirlerinin yetimlere, yoksullara ve yolda kalmışlara yönlendirilmesini “içinizdeki varlıklılar arasında elden ele dönüp duran bir tekel olmasın diye” gerekçesine bağlar. Mâûn 107:1-7 ise ibadetini gösterişe çevirip yetimi iten ve en temel komşuluk yardımını esirgeyen tavrı dini yalanlama olarak niteler.',
    rootNote:
      'د-و-ل (dûle) servetin dar bir zümre içinde el değiştirip dönmesini; م-ع-ن (mâûn) su gibi akıp paylaşılması gereken gündelik yardımı; ي-ت-م (yetîm) korunması gereken çocuğu anlatır.',
    surahNumbers: [59, 107],
    ayahRefs: ['59:7', '107:1', '107:2', '107:7'],
    roots: [
      { arabic: 'د-و-ل', label: 'Dûle / Servet Tekeli', slug: 'dwl' },
      { arabic: 'م-ع-ن', label: 'Mâûn / Gündelik Yardım', slug: 'maun_su_gibi_kolayca_akip_dolasacak_gundelik_temel_yardim_ve_ortak_kaynak_men' },
      { arabic: 'غ-ن-ي', label: 'Ağniyâ / Zenginler', slug: 'gina_yeterlilik_ihtiyacsizlik_gny' },
    ],
  },
  {
    id: 'soz-eylem-tutarliligi-ve-bilgisiz-yargi',
    category: 'ahlak',
    question: 'Söz-eylem çelişkisi ve bilgi sahibi olmadan yargı üretmek hakkında hangi iki muhkem uyarı vardır?',
    shortAnswer: 'Yapmayacağın şeyi söylemek Allah katında büyük nefret (makt) doğurur; hakkında bilgin olmayan şeyin ardına düşme, çünkü kulak, göz ve gönül sorumludur.',
    answer:
      'Saf 61:2-3, inananları yalnızca güzel konuşup eylemde geri durmaktan sertçe sakındırarak söz ile fiilin bütünlüğünü ister. İsrâ 17:36 ise bilgi ve kanıt olmadan iddiaların peşine takılmamayı emreder; işitme, görme ve idrak merkezinin (fuâd) her birinden hesap sorulacağını bildirir.',
    rootNote:
      'م-ق-ت (makt) tutarsızlığa karşı kabaran ağır nefreti; ق-ف-و (kafv) bilgisizce bir iddianın izini sürmeyi; ف-أ-د (fuâd) duyu verilerini tartıp hüküm kuran bilinç merkezini anlatır.',
    surahNumbers: [17, 61],
    ayahRefs: ['61:2', '61:3', '17:36'],
    roots: [
      { arabic: 'م-ق-ت', label: 'Makt / Büyük Nefret', slug: 'mqt' },
      { arabic: 'ق-ف-و', label: 'Kafv / Ardına Düşme', slug: 'qfw' },
      { arabic: 'ف-أ-د', label: 'Fuâd / Bilinç Merkezi', slug: 'fuad_ve_efide_duyu_verilerini_isleyen_sicak_idrak_ve_vicdan_merkezi_fad' },
    ],
  },
  {
    id: 'barisa-egilim-ve-mesru-savunma-siniri',
    category: 'ahlak',
    question: 'Savaşta sınır, barış çağrısına yanıt ve din nedeniyle savaşmayanlarla ilişki nasıl belirlenir?',
    shortAnswer: 'Yalnızca saldıranlarla ölçülü savunma yapılır ve sınır aşılmaz; barışa yönelene barışla karşılık verilir; savaşmayanlara iyilik (birr) ve adaletle (kıst) davranılır.',
    answer:
      'Bakara 2:190 “Allah yolunda, sizinle savaşanlara karşı savaşın; ancak ölçüyü aşmayın. Kuşkusuz Allah ölçüyü aşanları sevmez.” kuralını koyar. Enfâl 8:61 karşı taraf barışa eğilirse (cenehû li’s-selm) derhâl barışa yönelmeyi emreder; Mümtehine 60:8 ise din yüzünden savaşmayan ve yurdundan çıkarmayan herkese iyilik ve adaleti onaylar.',
    rootNote:
      'ع-د-و (i‘tidâ) meşru savunma sınırını aşıp saldırganlaşmayı; ج-ن-ح (cenâh / barışa eğilmek) kanat kırıp barışa yönelmeyi; س-ل-م (selm) kalıcı barış ve esenliği bildirir.',
    surahNumbers: [2, 8, 60],
    ayahRefs: ['2:190', '8:61', '60:8'],
    roots: [
      { arabic: 'ع-د-و', label: 'İ‘tidâ / Sınırı Aşma', slug: 'udvan_aduv_adavat_edw' },
      { arabic: 'ج-ن-ح', label: 'Cünûh / Barışa Eğilme', slug: 'cenah_ve_cunah_kanat_barisa_egilmek_ve_sorumluluk_yukunun_kalkmasi_jnh' },
      { arabic: 'س-ل-م', label: 'Selm / Barış', slug: 'selam_teslimiyet_slm' },
    ],
  },
  {
    id: 'kurtulusa-eren-muminlerin-nitelikleri',
    category: 'ahlak',
    question: 'Mü’minûn Suresi’nin başında kurtuluşa erenlerin (müflihûn) hangi somut ahlaki özellikleri sayılır?',
    shortAnswer: 'Salâtta derin saygı (huşû), boş söz ve uğraştan (lağv) yüz çevirmek, zekât/arınma eylemi, iffeti korumak, emanete ve sözleşmelere sadakat.',
    answer:
      'Mü’minûn 23:1-11, kurtuluşu (felâh) soyut bir etiket değil yaşanmış karakter bütünü olarak tanımlar. İçten saygıyla ibadet etmek, anlamsız çekişme ve boş lakırdıdan uzak durmak, toplumsal arınmaya katkı sunmak, namusu korumak ve verilen her emanete sahip çıkmak bu karakterin temel taşlarıdır.',
    rootNote:
      'ف-ل-ح (felâh / müflihûn) toprağı yarıp hasada ermek gibi emekle kalıcı kurtuluşa ulaşmayı; خ-ش-ع (huşû) içten yatışmış saygıyı; ل-غ-و (lağv) yararsız boş sözü bildirir.',
    surahNumbers: [23],
    ayahRefs: ['23:1', '23:2', '23:3', '23:8', '23:9'],
    roots: [
      { arabic: 'ف-ل-ح', label: 'Felâh / Kurtuluş', slug: 'felah_muflihun_engelleri_yarip_kalici_basariya_ermek_flh' },
      { arabic: 'خ-ش-ع', label: 'Huşû / Dingin Saygı', slug: 'husu_hasi_alcalip_yatisma_dingin_saygi_xse' },
      { arabic: 'ل-غ-و', label: 'Lağv / Boş Söz', slug: 'lagv_agirligi_ve_baglayiciligi_olmayan_bos_soz_ve_anlamsiz_yaygara_lgw' },
    ],
  },
  {
    id: 'sarp-yokus-akabe-ve-yetim-onuru',
    category: 'ahlak',
    question: 'Kur’an’ın “sarp yokuş” (akabe) diye tanımladığı erdemli eylem ve yetim/isteyene tutum nasıldır?',
    shortAnswer: 'Sarp yokuş; tutsak bir boynu özgürleştirmek ve kıtlık gününde yetimi ya da yoksulu doyurmaktır; yetim ezilmez ve yardım isteyen azarlanmaz.',
    answer:
      'Beled 90:12-17, insanın aşmakta zorlandığı sarp geçidi (akabe) köleliği kaldırmak, açlık gününde yakın yetimi ve toprağa düşmüş yoksulu doyurmak, direnç ve esirgemeyi tavsiye etmek diye tanımlar. Duhâ 93:9-10 da “Öyleyse dayanaksız kalmış çocuğu sakın ezip sindirme; sorup isteyeni de sakın tersleyip kovma” buyruğunu yerleştirir.',
    rootNote:
      'ع-ق-ب (akabe) tırmanılması özveri isteyen dik geçidi; ر-ق-ب (fekku rakabe) esaret bağından boyun çözmeyi; ط-ع-م (it‘âm) aç olanı onurla doyurmayı anlatır.',
    surahNumbers: [90, 93],
    ayahRefs: ['90:12', '90:13', '90:14', '93:9', '93:10'],
    roots: [
      { arabic: 'ع-ق-ب', label: 'Akabe / Sarp Yokuş', slug: 'akibet_ikab_eqb' },
      { arabic: 'ر-ق-ب', label: 'Rakabe / Boyun Özgürleştirme', slug: 'rakib_ve_rakabe_uyanik_gozetim_denetim_ve_tutsak_boyunlari_ozgurlestirme_rqb' },
      { arabic: 'ط-ع-م', label: 'İt‘âm / Doyurmak', slug: 'taam_ve_itam_tadip_beslenmek_ve_ac_olani_doyurmak_tem' },
    ],
  },
  {
    id: 'iyilikte-yardimlasma-ve-kotulugu-iyilikle-savma',
    category: 'ahlak',
    question: 'Toplumsal dayanışmanın sınırı nedir ve kötülüğe karşı en üstün tepki hangisidir?',
    shortAnswer: 'İyilik (birr) ve takvâda yardımlaşılır, günah ve düşmanlıkta değil; kötülüğe denk karşılık haktır ama affedip en güzel tutumla savmak düşmanı dost kılar.',
    answer:
      'Mâide 5:2, toplumsal dayanışmanın kör tarafgirlikle değil iyilik ve sorumluluk (takvâ) ekseninde kurulmasını emreder. Şûrâ 42:40 kötülüğün karşılığının ona denk olduğunu ancak affedip onaranın ödülünün Allah’a ait olduğunu belirtir; Fussilet 41:34 ise “Sen kötülüğü en güzel olanla itip sav! Bir de bakarsın, seninle arasında karşıtlık bulunan kimse sımsıcak bir koruyucu yakın gibi oluvermiş!” der.',
    rootNote:
      'ع-و-ن (teâvün) iyi amaçta el birliğiyle yardımlaşmayı; ص-ل-ح (ıslâh) bozulan ilişkiyi onarmayı; ح-س-ن (ahsen) kötülüğe karşı seçilen en yüksek erdemli tutumu ifade eder.',
    surahNumbers: [5, 41, 42],
    ayahRefs: ['5:2', '41:34', '42:40'],
    roots: [
      { arabic: 'ع-و-ن', label: 'Teâvün / Yardımlaşma', slug: 'istiane_avn_ve_teavun_olgun_guc_kivami_ve_iyilikte_yardimlasmak_ewn' },
      { arabic: 'ص-ل-ح', label: 'Islâh / Onarma', slug: 'salah_islah_slh' },
      { arabic: 'ح-س-ن', label: 'Ahsen / En Güzel Tutum', slug: 'husn_ihsan_ahsen_Hsn' },
    ],
  },
];
