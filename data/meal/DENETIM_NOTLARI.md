# FAZ 2 — 6 AJANLI KONSEY VE İKİ KADEMELİ DENETİM NOTLARI
## Sıfır Önyargılı Mesânî Kur'an Meali (Tabula Rasa v3.0)

> **İlerleme Durumu:** `4 / 114` Tam Sure | `22 / 6.236` Ayet | `PROMPT.md` (9 Anayasal Kırmızı Çizgi) & `tools/QUALITY_CONSTITUTION.md` (15 Kural) Onaylı

Bu dosya, `data/meal/surahs/*.json` dosyalarındaki tüm surelerin **Kademe 1** *(Filolojik, Mesânî, Furûk, Harf-i Cer ve Çapraz Kök Doğruluğu)* ve **Kademe 2** *(Orijinal Devrik/Normal Yapı Sadakati, Arı & Yaşayan Türkçe ve Sıfır Tamlama Çakışması)* denetim kayıtlarını tek merkezde toplar (`python3 tools/build_meal.py` ile otomatik senkronlanır).

---

## 1. Fâtiha Suresi (الفاتحة — `1:1`–`1:7`)
- **Kaynak:** `surahs/001_fatiha.json` | **Ayet Sayısı:** `7` | **Benzersiz Kök:** `18` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`1:1-4`:** Varlığın kaynağına sığınış, bütün bilinçli övgünün tüm varlık katmanlarını besleyip olgunlaştıran ve eksiksiz karşılık gününü yöneten tek yetkiliye tahsisi
- **`1:5-7`:** Öne alınmış zamirle iki yönlü sözleşme (yalnız Allah'a boyun eğip emek sunma ve güç ile yardım dileme) ile üçlü insan rotası ayrımı

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`1:1`** | `س-م-و`, `أ-ل-ه`, `ر-ح-م`<br>Rasm: `بسم ٱلله ٱلرحمن ٱلرحيم` | بِـ dayanak/başlangıç vektörü ('adıyla'), س-م-و kimlik adı, أ-ل-ه özel ad (korundu). ر-ح-م kökünde fa'lân (ٱلرَّحْمَٰنِ: koşulsuz sarıp yaşatan) ile fa'îl (ٱلرَّحِيمِ: sürekli koruyup esirgeyen) Furûku korundu; ش-ف-ق çapraz kökü ('şefkat') dışlandı. | Standart cümle akışı korundu; parantez ve ek sıfat yok. Allah özel adı dışında tüm sözcükler Arı Türkçe; ilk okuyuşta sıfır tamlama çakışması. |
| **`1:2`** | `ح-م-د`, `أ-ل-ه`, `ر-ب-ب`, `ع-ل-م`<br>Rasm: `ٱلحمد لله رب ٱلعلمين` | ح-م-د (ٱلْحَمْدُ) cins kapsamı ve bilinçli idrak vurgusuyla verildi; ح-ق-ق ('hak') ve د-ن-و ('dünya') çapraz kökleri dışlandı. لِـ tahsis vektörü ('özgüdür'), ر-ب-ب ('besleyip olgunlaştıran') ve ع-ل-م ('tüm varlık katmanlarını') eksiksiz işlendi. | Arapça isim cümlesi akışı duru ve akışkan Türkçeyle kuruldu; 'bütün' / 'tüm' dengesiyle sözcük tekrarı önlendi, parantezsiz ve %100 Arı Türkçe. |
| **`1:3`** | `ر-ح-م`<br>Rasm: `ٱلرحمن ٱلرحيم` | 1:1 ile birebir kök, kalıp (fa'lân ↔ fa'îl) ve anlam tutarlılığı korundu; çekirdek mekanizma kaydırılmadı. | 1:2'ye bağlanan yüklem ritmi doğal ve duru Türkçe ile kuruldu; sıfır ödünç sözcük ve sıfır parantez. |
| **`1:4`** | `م-ل-ك`, `ي-و-م`, `د-ي-ن`<br>Rasm: `ملك يوم ٱلدين` | Rasm-ı Osmânî ملك çift okuması ('yetkili' + 'egemen yönetici') tek öbekte birleştirildi. د-ي-ن kilitli çekirdeği ('borcun karşılığını eksiksiz ödemek') ح-س-ب ('hesap') veya yasaklı 'din' terimine sapmadan 'Eksiksiz Karşılık' ile kuruldu; ص-ح-ب ('sahip') dışlandı. | Tamlayan 'Gününün' sonrası nesne kopması yaratmayan sıkı ve akıcı sıfat öbeği ('yetkili, egemen yöneticisidir') seçildi; ilk okuyuşta sıfır tamlama yanılsaması, %100 Arı Türkçe. |
| **`1:5`** | `ع-ب-د`, `ع-و-ن`<br>Rasm: `إياك نعبد وإياك نستعين` | ع-ب-د fiziksel çekirdeği ('pürüzsüz boyun eğme ve emek sunma') yasaklı 'ibadet/kul' ve çapraz خ-د-م ('hizmet') olmadan verildi. ع-و-ن X. bab talep yapısı ن-ص-ر Furûkunu koruyarak 'güç ile yardım dileriz' ile işlendi. | Orijinal devrik tahsis yapısı (Takdîm-Te'hîr: 'Yalnız Sana ...; yalnız Senden ...') aynen korundu; Farsça 'destek' yerine öz Türkçe 'güç ile yardım' seçildi. |
| **`1:6`** | `ه-د-ي`, `ص-ر-ط`, `ق-و-م`<br>Rasm: `ٱهدنا ٱلصرط ٱلمستقيم` | ه-د-ي çift nesneli emri ('bizi ... yöneltip eriştir'), ص-ر-ط tekil ana yol Furûku ve ق-و-م X. bab (عِوَج eğrilik zıddı: 'eğrilip bükülmeyen dosdoğru') 1:7'deki ض-ل-ل ('sapmak') köküne taşmadan ayrıştırıldı. | 1:7'ye doğal biçimde bağlanan akıcı emir cümlesi; parantez, ek sıfat ve yabancı ödünç sözcük yok. |
| **`1:7`** | `ص-ر-ط`, `ن-ع-م`, `غ-ي-ر`, `غ-ض-ب`, `ض-ل-ل`<br>Rasm: `صرط ٱلذين أنعمت عليهم غير ٱلمغضوب عليهم ولا ٱلضالين` | Üçlü çatı ve yön geçişi korundu: (1) أَنْعَمْتَ عَلَيْهِمْ (etken, ن-ع-م 'iyilik ile dirlik verdiğin'), (2) غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ (غ-ي-ر dışlama + faili gizli edilgen + عَلَى vektörü + غ-ض-ب kaya sertliğinde 'sert öfke ile yaptırım çökmüş olanların'), (3) وَلَا ٱلضَّآلِّينَ (etken, ض-ل-ل 'iz yitirip yönünden sapanların'). | Kural 15 tam uygulandı: 'olanların da,' kesin sınır durağı ve 'iz yitirip' yalın adlaştırmasıyla ilk okuyuşta sıfır tamlama yanılsaması; fazladan sıfat ('doğru' vb.) ve ödünç sözcük yok. |

---

## 112. İhlâs Suresi (الإخلاص — `112:1`–`112:4`)
- **Kaynak:** `surahs/112_ihlas.json` | **Ayet Sayısı:** `4` | **Benzersiz Kök:** `7` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`112:1-4`:** Bölünmez teklik (أَحَد) ve gediksiz sağlam dayanaklılık (صَمَد) ile türeme-doğurulma ve denkliğin kesin reddi

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`112:1`** | `ق-و-ل`, `أ-ل-ه`, `أ-ح-د`<br>Rasm: `قل هو ٱلله أحد` | ق-و-ل emri ('De ki'), أ-ل-ه özel adı (korundu) ve أ-ح-د kökünün وَاحِد (sayıca bir) ile Furûku olan 'bölünmez tek' çekirdeği eksiksiz işlendi. | Arapça düz isim cümlesi vurgulu ve duru Türkçeyle kuruldu; sıfır parantez, sıfır çapraz kök, sıfır tamlama çakışması. |
| **`112:2`** | `أ-ل-ه`, `ص-م-د`<br>Rasm: `ٱلله ٱلصمد` | ص-م-د çift aslı ('gediksiz sağlam' + 'tüm varlığın yönelip dayandığı odak') 112:3 و-ل-د Mesânî karşıtıyla uyumlu biçimde kuruldu; Farsça 'yekpare' ve Arapça 'mutlak' dışlandı. | İki kelimelik ayetin yoğun ritmi çift sıfat yığılması olmadan ('sağlam' + 'sarsılmaz' tekrarı giderildi) %100 Arı Türkçeyle kuruldu; sıfır parantez ve sıfır tamlama yanılsaması. |
| **`112:3`** | `و-ل-د`<br>Rasm: `لم يلد ولم يولد` | و-ل-د etken ('Doğurmamıştır') ↔ edilgen ('doğurulmamıştır') çatı simetrisi ve لَمْ kesin sıfırlama vektörü tam korundu. | Ayetin vurucu, kısa ikili simetrisi fazladan zamir veya sözcük eklenmeden Arı Türkçeyle kuruldu. |
| **`112:4`** | `ك-و-ن`, `ك-ف-أ`, `أ-ح-د`<br>Rasm: `ولم يكن له كفوا أحد` | ك-ف-أ ('denk' — ك-و-ن fiilinin haberi olarak), ك-و-ن + لَمْ ('olmamıştır') ve أ-ح-د olumsuz kapsayıcılığı ('tek bir varlık bile') 112:1 ile bütünlük içinde kuruldu. | Kural 13 uyarınca لَّهُۥ كُفُوًا ... أَحَدٌۢ orijinal devrik cümle vurgusu ('O'na denk olmamıştır tek bir varlık bile.') korunup 112:3 ile 'da' tekrarı önlendi; %100 Arı Türkçe. |

---

## 113. Felak Suresi (الفلق — `113:1`–`113:5`)
- **Kaynak:** `surahs/113_felak.json` | **Ayet Sayısı:** `5` | **Benzersiz Kök:** `11` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`113:1-5`:** Karanlığı yaran tan aydınlığını geliştirip olgunlaştırana (رَبِّ ٱلْفَلَقِ) sığınış ve dört katmanlı yıkıcı kötülükten (yaratılmışlar, çöken karanlık, bağlara gizlice üflenen soluklar, eyleme dökülen kıskançlık) korunma

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`113:1`** | `ق-و-ل`, `ع-و-ذ`, `ر-ب-ب`, `ف-ل-ق`<br>Rasm: `قل أعوذ برب ٱلفلق` | ق-و-ل ('De ki'), ع-و-ذ بِـ ('sığınırım'), ر-ب-ب ('geliştirip olgunlaştırana' — د-ب-ر çapraz alanına kaymadan 1:2 ve 114:1 ile uyumlu) ve ف-ل-ق ('karanlığı yaran tan aydınlığını', ش-ف-ق 'şafak' dışlandı) eksiksiz kuruldu. | Çift '-ip' yığılması giderilerek duru ve akıcı Türkçe kuruldu; %100 Arı Türkçe, sıfır parantez ve sıfır tamlama çakışması. |
| **`113:2`** | `ش-ر-ر`, `خ-ل-ق`<br>Rasm: `من شر ما خلق` | ش-ر-ر ('yıkıcı kötülüğünden') ile خ-ل-ق ('ölçüyle var ettiklerinin') fiziksel çekirdekleri korundu; Arapça 'şer' ve çapraz ض-ر-ر ('zarar') kullanılmadı. | Yalın ve akışkan tamlayan-tamlanan yapısı; ilk okuyuşta sıfır yanılsama, %100 Arı Türkçe. |
| **`113:3`** | `ش-ر-ر`, `غ-س-ق`, `و-ق-ب`<br>Rasm: `ومن شر غاسق إذا وقب` | غ-س-ق ('koyu karanlığın') ve و-ق-ب ('kuytulara çöküp gömüldüğündeki') fiziksel çekirdekleri 113:1 ف-ل-ق zıtlığıyla dengelendi; إِذَا koşulu ve 113:5 ile yapısal paralellik korundu. | Kural 15 uyarınca ayette bulunmayan 'tüm' sıfatı kaldırıldı ve özne başa alınarak ilk okuyuşta özne kayması tamamen önlendi; %100 Arı Türkçe. |
| **`113:4`** | `ش-ر-ر`, `ن-ف-ث`, `ع-ق-د`<br>Rasm: `ومن شر ٱلنفثت فى ٱلعقد` | ن-ف-ث mübalâğa kalıbı ('gizlice soluk üfleyip duranların'), 114:4-5 و-س-و-س ('fısıltı') kökünden kesin biçimde ayrıştırıldı; فِي yönü ('içine') ve ع-ق-د ('düğümlenmiş bağların') geleneksel büyü klişesi olmadan kuruldu. | Akıcı ve somut Türkçe; sıfır parantez, sıfır ödünç sözcük ve sıfır tamlama çakışması. |
| **`113:5`** | `ش-ر-ر`, `ح-س-د`<br>Rasm: `ومن شر حاسد إذا حسد` | ح-س-د (حَاسِدٍ إِذَا حَسَدَ) duygudan eyleme geçiş eşiği ('kıskanç kimsenin, kıskançlığını eyleme döktüğündeki') korundu; ش-ر-ر 113:2-4 ile birebir tutarlı. | 113:3 ile tam simetrik özne-önce akış kuruldu; kuru tamlama giderildi, %100 Arı Türkçe, sıfır parantez ve sıfır tamlama yanılsaması. |

---

## 114. Nâs Suresi (الناس — `114:1`–`114:6`)
- **Kaynak:** `surahs/114_nas.json` | **Ayet Sayısı:** `6` | **Benzersiz Kök:** `11` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`114:1-3`:** İnsanlık topluluğunun besleyip olgunlaştıranına (رَبّ), egemen yöneticisine (مَلِك) ve gönülden bağlanıp yöneldiği sığınağına (إِلَٰه) sığınış
- **`114:4-6`:** Gözden gizli olanlardan da insanlardan da gelip göğüslerin içine sinsi fısıltılar düşüren, geri çekilip pusuya sinen odağın yıkıcı kötülüğünden korunma

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`114:1`** | `ق-و-ل`, `ع-و-ذ`, `ر-ب-ب`, `ن-و-س`<br>Rasm: `قل أعوذ برب ٱلناس` | ر-ب-ب (1:2 ile birebir), ع-و-ذ بِـ (113:1 ile birebir) ve ن-و-س ('insanları') çekirdek tutarlılığı sağlandı; 114:2 مَلِك ve 114:3 إِلَٰه ile üçlü Furûk temeli kuruldu. | Yalın, duru ve 114:2-3'e doğal akışla bağlanan Arı Türkçe; sıfır parantez ve sıfır tamlama çakışması. |
| **`114:2`** | `م-ل-ك`, `ن-و-س`<br>Rasm: `ملك ٱلناس` | م-ل-ك ('egemen yöneticisine') 114:1 رَبّ (besleyip olgunlaştıran) ve 114:3 إِلَٰه (sığınak) kavramlarından kesin Furûkla ayrıştırıldı. | İki sözcüklü sıkı ritim korundu; %100 Arı Türkçe, sıfır tamlama çakışması. |
| **`114:3`** | `أ-ل-ه`, `ن-و-س`<br>Rasm: `إله ٱلناس` | أ-ل-ه çekirdeği 114:1 رَبّ ve 114:2 مَلِك sıfatlarından net biçimde ayrıldı; yasaklı 'Tanrı' ve döngüsel 'ilah' kullanılmadı. | Kural 15 uyarınca ayette bulunmayan 'tek' sıfatı çıkarıldı; 'gönülden bağlanıp yöneldiği sığınağına' ile pleonazm önlendi, sıfır tamlama yanılsaması. |
| **`114:4`** | `ش-ر-ر`, `و-س-و-س`, `خ-ن-س`<br>Rasm: `من شر ٱلوسواس ٱلخناس` | و-س-و-س (fa'lâl sürekliliği: 'durmadan fısıldayıp') ile خ-ن-س (bilinç uyanınca geri çekilip pusuya sinme) Furûku tam işlendi; ش-ر-ر 113:2-5 ile birebir ('yıkıcı kötülüğünden'). | Ayette olmayan ek ad ('kışkırtıcı') ve 'sinsice...sinen' ses yinelemesi giderildi; %100 Arı Türkçe, sıfır parantez ve sıfır tamlama çakışması. |
| **`114:5`** | `و-س-و-س`, `ص-د-ر`, `ن-و-س`<br>Rasm: `ٱلذى يوسوس فى صدور ٱلناس` | ٱلَّذِى يُوَسْوِسُ sıfat bağı, فِي içerme vektörü ('içine') ve ص-د-ر ('göğüslerinin' — ق-ل-ب 'kalp' ile Furûk) eksiksiz korundu. | Farsça 'ki o,' yapısı kaldırılarak 114:4 ve 114:6 ile kesintisiz sözdizimi zinciri kuruldu; sıfır parantez ve sıfır tamlama yanılsaması. |
| **`114:6`** | `ج-ن-ن`, `ن-و-س`<br>Rasm: `من ٱلجنة وٱلناس` | ج-ن-ن ('gözden gizli olanlardan') ↔ ن-و-س ('insanlardan') Mesânî ikiliği ve مِنَ tür açıklama vektörü yasaklı 'cin' klişesine düşmeden tam işlendi. | 114:5'teki ortaç zincirini vakur bir kapanış noktasıyla (.) tamamlayan duru Arı Türkçe; sıfır parantez ve sıfır tamlama çakışması. |

---
