# FAZ 2 — 6 AJANLI KONSEY VE İKİ KADEMELİ DENETİM NOTLARI
## Sıfır Önyargılı Mesânî Kur'an Meali (Tabula Rasa v3.0)

> **İlerleme Durumu:** `95 / 114` Tam Sure | `3760 / 6.236` Ayet | `PROMPT.md` (9 Anayasal Kırmızı Çizgi) & `tools/QUALITY_CONSTITUTION.md` (15 Kural) Onaylı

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

## 21. Enbiyâ Suresi (الأنبياء — `21:1`–`21:112`)
- **Kaynak:** `surahs/021_enbiya.json` | **Ayet Sayısı:** `112` | **Benzersiz Kök:** `284` | **Sürüm:** `v1.0`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`21:1`** | `ق-ر-ب`, `ن-و-س`, `ح-س-ب`, `غ-ف-ل`, `ع-ر-ض`<br>Rasm: `ٱقترب للناس حسابهم وهم فى غفلة معرضون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:2`** | `أ-ت-ي`, `ذ-ك-ر`, `ر-ب-ب`, `ح-د-ث`, `س-م-ع`, `ل-ع-ب`<br>Rasm: `ما يأتيهم من ذكر من ربهم محدث إلا ٱستمعوه وهم يلعبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:3`** | `ل-ه-و`, `ق-ل-ب`, `س-ر-ر`, `ن-ج-و`, `ظ-ل-م`, `ب-ش-ر`, `م-ث-ل`, `أ-ت-ي`, `س-ح-ر`, `ب-ص-ر`<br>Rasm: `لاهية قلوبهم وأسروا ٱلنجوى ٱلذين ظلموا هل هذا إلا بشر مثلكم أفتأتون ٱلسحر وأنتم تبصرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:4`** | `ق-و-ل`, `ر-ب-ب`, `ع-ل-م`, `س-م-و`, `أ-ر-ض`, `س-م-ع`<br>Rasm: `قال ربى يعلم ٱلقول فى ٱلسماء وٱلأرض وهو ٱلسميع ٱلعليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:5`** | `ق-و-ل`, `ض-غ-ث`, `ح-ل-م`, `ف-ر-ي`, `ش-ع-ر`, `أ-ت-ي`, `أ-ي-ي`, `ر-س-ل`, `أ-و-ل`<br>Rasm: `بل قالوا أضغث أحلم بل ٱفترىه بل هو شاعر فليأتنا بـاية كما أرسل ٱلأولون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:6`** | `أ-م-ن`, `ق-ب-ل`, `ق-ر-ي`, `ه-ل-ك`<br>Rasm: `ما ءامنت قبلهم من قرية أهلكنها أفهم يؤمنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:7`** | `ر-س-ل`, `ق-ب-ل`, `ر-ج-ل`, `و-ح-ي`, `س-أ-ل`, `أ-ه-ل`, `ذ-ك-ر`, `ك-و-ن`, `ع-ل-م`<br>Rasm: `وما أرسلنا قبلك إلا رجالا نوحى إليهم فسـلوا أهل ٱلذكر إن كنتم لا تعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:8`** | `ج-ع-ل`, `ج-س-د`, `أ-ك-ل`, `ط-ع-م`, `ك-و-ن`, `خ-ل-د`<br>Rasm: `وما جعلنهم جسدا لا يأكلون ٱلطعام وما كانوا خلدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:9`** | `ص-د-ق`, `و-ع-د`, `ن-ج-و`, `ش-ي-أ`, `ه-ل-ك`, `س-ر-ف`<br>Rasm: `ثم صدقنهم ٱلوعد فأنجينهم ومن نشاء وأهلكنا ٱلمسرفين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:10`** | `ن-ز-ل`, `ك-ت-ب`, `ذ-ك-ر`, `ع-ق-ل`<br>Rasm: `لقد أنزلنا إليكم كتبا فيه ذكركم أفلا تعقلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:11`** | `ق-ص-م`, `ق-ر-ي`, `ك-و-ن`, `ظ-ل-م`, `ن-ش-أ`, `ب-ع-د`, `ق-و-م`, `أ-خ-ر`<br>Rasm: `وكم قصمنا من قرية كانت ظالمة وأنشأنا بعدها قوما ءاخرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:12`** | `ح-س-س`, `ب-أ-س`, `ر-ك-ض`<br>Rasm: `فلما أحسوا بأسنا إذا هم منها يركضون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:13`** | `ر-ك-ض`, `ر-ج-ع`, `ت-ر-ف`, `س-ك-ن`, `س-أ-ل`<br>Rasm: `لا تركضوا وٱرجعوا إلى ما أترفتم فيه ومسكنكم لعلكم تسـلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:14`** | `ق-و-ل`, `ك-و-ن`, `ظ-ل-م`<br>Rasm: `قالوا يويلنا إنا كنا ظلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:15`** | `ز-ي-ل`, `د-ع-و`, `ج-ع-ل`, `ح-ص-د`, `خ-م-د`<br>Rasm: `فما زالت تلك دعوىهم حتى جعلنهم حصيدا خمدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:16`** | `خ-ل-ق`, `س-م-و`, `أ-ر-ض`, `ب-ي-ن`, `ل-ع-ب`<br>Rasm: `وما خلقنا ٱلسماء وٱلأرض وما بينهما لعبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:17`** | `ر-و-د`, `أ-خ-ذ`, `ل-ه-و`, `ل-د-ن`, `ك-و-ن`, `ف-ع-ل`<br>Rasm: `لو أردنا أن نتخذ لهوا لٱتخذنه من لدنا إن كنا فعلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:18`** | `ق-ذ-ف`, `ح-ق-ق`, `ب-ط-ل`, `د-م-غ`, `ز-ه-ق`, `و-ص-ف`<br>Rasm: `بل نقذف بٱلحق على ٱلبطل فيدمغه فإذا هو زاهق ولكم ٱلويل مما تصفون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:19`** | `س-م-و`, `أ-ر-ض`, `ع-ن-د`, `ك-ب-ر`, `ع-ب-د`, `ح-س-ر`<br>Rasm: `وله من فى ٱلسموت وٱلأرض ومن عنده لا يستكبرون عن عبادته ولا يستحسرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:20`** | `س-ب-ح`, `ل-ي-ل`, `ن-ه-ر`, `ف-ت-ر`<br>Rasm: `يسبحون ٱليل وٱلنهار لا يفترون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:21`** | `أ-خ-ذ`, `أ-ل-ه`, `أ-ر-ض`, `ن-ش-ر`<br>Rasm: `أم ٱتخذوا ءالهة من ٱلأرض هم ينشرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:22`** | `ك-و-ن`, `أ-ل-ه`, `ف-س-د`, `س-ب-ح`, `ر-ب-ب`, `ع-ر-ش`, `و-ص-ف`<br>Rasm: `لو كان فيهما ءالهة إلا ٱلله لفسدتا فسبحن ٱلله رب ٱلعرش عما يصفون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:23`** | `س-أ-ل`, `ف-ع-ل`<br>Rasm: `لا يسـل عما يفعل وهم يسـلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:24`** | `أ-خ-ذ`, `د-و-ن`, `أ-ل-ه`, `ق-و-ل`, `ه-أ-ت`, `ب-ر-ه-ن`, `ذ-ك-ر`, `ق-ب-ل`, `ك-ث-ر`, `ع-ل-م`, `ح-ق-ق`, `ع-ر-ض`<br>Rasm: `أم ٱتخذوا من دونه ءالهة قل هاتوا برهنكم هذا ذكر من معى وذكر من قبلى بل أكثرهم لا يعلمون ٱلحق فهم معرضون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:25`** | `ر-س-ل`, `ق-ب-ل`, `و-ح-ي`, `أ-ل-ه`, `ع-ب-د`<br>Rasm: `وما أرسلنا من قبلك من رسول إلا نوحى إليه أنه لا إله إلا أنا فٱعبدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:26`** | `ق-و-ل`, `أ-خ-ذ`, `ر-ح-م`, `و-ل-د`, `س-ب-ح`, `ع-ب-د`, `ك-ر-م`<br>Rasm: `وقالوا ٱتخذ ٱلرحمن ولدا سبحنه بل عباد مكرمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:27`** | `س-ب-ق`, `ق-و-ل`, `أ-م-ر`, `ع-م-ل`<br>Rasm: `لا يسبقونه بٱلقول وهم بأمره يعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:28`** | `ع-ل-م`, `ب-ي-ن`, `ي-د-ي`, `خ-ل-ف`, `ش-ف-ع`, `ر-ض-و`, `خ-ش-ي`, `ش-ف-ق`<br>Rasm: `يعلم ما بين أيديهم وما خلفهم ولا يشفعون إلا لمن ٱرتضى وهم من خشيته مشفقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:29`** | `ق-و-ل`, `أ-ل-ه`, `د-و-ن`, `ج-ز-ي`, `ظ-ل-م`<br>Rasm: `ومن يقل منهم إنى إله من دونه فذلك نجزيه جهنم كذلك نجزى ٱلظلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:30`** | `ر-أ-ي`, `ك-ف-ر`, `س-م-و`, `أ-ر-ض`, `ك-و-ن`, `ر-ت-ق`, `ف-ت-ق`, `ج-ع-ل`, `م-و-ه`, `ك-ل-ل`, `ش-ي-أ`, `ح-ي-ي`, `أ-م-ن`<br>Rasm: `أولم ير ٱلذين كفروا أن ٱلسموت وٱلأرض كانتا رتقا ففتقنهما وجعلنا من ٱلماء كل شىء حى أفلا يؤمنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:31`** | `ج-ع-ل`, `أ-ر-ض`, `ر-س-و`, `م-ي-د`, `ف-ج-ج`, `س-ب-ل`, `ه-د-ي`<br>Rasm: `وجعلنا فى ٱلأرض روسى أن تميد بهم وجعلنا فيها فجاجا سبلا لعلهم يهتدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:32`** | `ج-ع-ل`, `س-م-و`, `س-ق-ف`, `ح-ف-ظ`, `أ-ي-ي`, `ع-ر-ض`<br>Rasm: `وجعلنا ٱلسماء سقفا محفوظا وهم عن ءايتها معرضون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:33`** | `خ-ل-ق`, `ل-ي-ل`, `ن-ه-ر`, `ش-م-س`, `ق-م-ر`, `ك-ل-ل`, `ف-ل-ك`, `س-ب-ح`<br>Rasm: `وهو ٱلذى خلق ٱليل وٱلنهار وٱلشمس وٱلقمر كل فى فلك يسبحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:34`** | `ج-ع-ل`, `ب-ش-ر`, `ق-ب-ل`, `خ-ل-د`, `م-و-ت`<br>Rasm: `وما جعلنا لبشر من قبلك ٱلخلد أفإين مت فهم ٱلخلدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:35`** | `ك-ل-ل`, `ن-ف-س`, `ذ-و-ق`, `م-و-ت`, `ب-ل-و`, `ش-ر-ر`, `خ-ي-ر`, `ف-ت-ن`, `ر-ج-ع`<br>Rasm: `كل نفس ذائقة ٱلموت ونبلوكم بٱلشر وٱلخير فتنة وإلينا ترجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:36`** | `ر-أ-ي`, `ك-ف-ر`, `أ-خ-ذ`, `ه-ز-أ`, `ذ-ك-ر`, `أ-ل-ه`, `ر-ح-م`<br>Rasm: `وإذا رءاك ٱلذين كفروا إن يتخذونك إلا هزوا أهذا ٱلذى يذكر ءالهتكم وهم بذكر ٱلرحمن هم كفرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:37`** | `خ-ل-ق`, `أ-ن-س`, `ع-ج-ل`, `ر-أ-ي`, `أ-ي-ي`<br>Rasm: `خلق ٱلإنسن من عجل سأوريكم ءايتى فلا تستعجلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:38`** | `ق-و-ل`, `و-ع-د`, `ك-و-ن`, `ص-د-ق`<br>Rasm: `ويقولون متى هذا ٱلوعد إن كنتم صدقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:39`** | `ع-ل-م`, `ك-ف-ر`, `ح-ي-ن`, `ك-ف-ف`, `و-ج-ه`, `ن-و-ر`, `ظ-ه-ر`, `ن-ص-ر`<br>Rasm: `لو يعلم ٱلذين كفروا حين لا يكفون عن وجوههم ٱلنار ولا عن ظهورهم ولا هم ينصرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:40`** | `أ-ت-ي`, `ب-غ-ت`, `ب-ه-ت`, `ط-و-ع`, `ر-د-د`, `ن-ظ-ر`<br>Rasm: `بل تأتيهم بغتة فتبهتهم فلا يستطيعون ردها ولا هم ينظرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:41`** | `ه-ز-أ`, `ر-س-ل`, `ق-ب-ل`, `ح-ي-ق`, `س-خ-ر`, `ك-و-ن`<br>Rasm: `ولقد ٱستهزئ برسل من قبلك فحاق بٱلذين سخروا منهم ما كانوا به يستهزءون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:42`** | `ق-و-ل`, `ك-ل-أ`, `ل-ي-ل`, `ن-ه-ر`, `ر-ح-م`, `ذ-ك-ر`, `ر-ب-ب`, `ع-ر-ض`<br>Rasm: `قل من يكلؤكم بٱليل وٱلنهار من ٱلرحمن بل هم عن ذكر ربهم معرضون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:43`** | `أ-ل-ه`, `م-ن-ع`, `د-و-ن`, `ط-و-ع`, `ن-ص-ر`, `ن-ف-س`, `ص-ح-ب`<br>Rasm: `أم لهم ءالهة تمنعهم من دوننا لا يستطيعون نصر أنفسهم ولا هم منا يصحبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:44`** | `م-ت-ع`, `أ-ب-و`, `ط-و-ل`, `ع-م-ر`, `ر-أ-ي`, `أ-ت-ي`, `أ-ر-ض`, `ن-ق-ص`, `ط-ر-ف`, `غ-ل-ب`<br>Rasm: `بل متعنا هؤلاء وءاباءهم حتى طال عليهم ٱلعمر أفلا يرون أنا نأتى ٱلأرض ننقصها من أطرافها أفهم ٱلغلبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:45`** | `ق-و-ل`, `ن-ذ-ر`, `و-ح-ي`, `س-م-ع`, `ص-م-م`, `د-ع-و`<br>Rasm: `قل إنما أنذركم بٱلوحى ولا يسمع ٱلصم ٱلدعاء إذا ما ينذرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:46`** | `م-س-س`, `ن-ف-ح`, `ع-ذ-ب`, `ر-ب-ب`, `ق-و-ل`, `ك-و-ن`, `ظ-ل-م`<br>Rasm: `ولئن مستهم نفحة من عذاب ربك ليقولن يويلنا إنا كنا ظلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:47`** | `و-ض-ع`, `و-ز-ن`, `ق-س-ط`, `ي-و-م`, `ق-و-م`, `ظ-ل-م`, `ن-ف-س`, `ش-ي-أ`, `ك-و-ن`, `ث-ق-ل`, `ح-ب-ب`, `خ-ر-د-ل`, `أ-ت-ي`, `ك-ف-ي`, `ح-س-ب`<br>Rasm: `ونضع ٱلموزين ٱلقسط ليوم ٱلقيمة فلا تظلم نفس شيـا وإن كان مثقال حبة من خردل أتينا بها وكفى بنا حسبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:48`** | `أ-ت-ي`, `ف-ر-ق`, `ض-و-أ`, `ذ-ك-ر`, `و-ق-ي`<br>Rasm: `ولقد ءاتينا موسى وهرون ٱلفرقان وضياء وذكرا للمتقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:49`** | `خ-ش-ي`, `ر-ب-ب`, `غ-ي-ب`, `س-و-ع`, `ش-ف-ق`<br>Rasm: `ٱلذين يخشون ربهم بٱلغيب وهم من ٱلساعة مشفقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:50`** | `ذ-ك-ر`, `ب-ر-ك`, `ن-ز-ل`, `ن-ك-ر`<br>Rasm: `وهذا ذكر مبارك أنزلنه أفأنتم له منكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:51`** | `أ-ت-ي`, `ر-ش-د`, `ق-ب-ل`, `ك-و-ن`, `ع-ل-م`<br>Rasm: `ولقد ءاتينا إبرهيم رشده من قبل وكنا به علمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:52`** | `ق-و-ل`, `أ-ب-و`, `ق-و-م`, `م-ث-ل`, `ع-ك-ف`<br>Rasm: `إذ قال لأبيه وقومه ما هذه ٱلتماثيل ٱلتى أنتم لها عكفون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:53`** | `ق-و-ل`, `و-ج-د`, `أ-ب-و`, `ع-ب-د`<br>Rasm: `قالوا وجدنا ءاباءنا لها عبدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:54`** | `ق-و-ل`, `ك-و-ن`, `أ-ب-و`, `ض-ل-ل`, `ب-ي-ن`<br>Rasm: `قال لقد كنتم أنتم وءاباؤكم فى ضلل مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:55`** | `ق-و-ل`, `ج-ي-أ`, `ح-ق-ق`, `ل-ع-ب`<br>Rasm: `قالوا أجئتنا بٱلحق أم أنت من ٱللعبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:56`** | `ق-و-ل`, `ر-ب-ب`, `س-م-و`, `أ-ر-ض`, `ف-ط-ر`, `ش-ه-د`<br>Rasm: `قال بل ربكم رب ٱلسموت وٱلأرض ٱلذى فطرهن وأنا على ذلكم من ٱلشهدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:57`** | `أ-ل-ه`, `ك-ي-د`, `ص-ن-م`, `ب-ع-د`, `و-ل-ي`, `د-ب-ر`<br>Rasm: `وتٱلله لأكيدن أصنمكم بعد أن تولوا مدبرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:58`** | `ج-ع-ل`, `ج-ذ-ذ`, `ك-ب-ر`, `ر-ج-ع`<br>Rasm: `فجعلهم جذذا إلا كبيرا لهم لعلهم إليه يرجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:59`** | `ق-و-ل`, `ف-ع-ل`, `أ-ل-ه`, `ظ-ل-م`<br>Rasm: `قالوا من فعل هذا بـالهتنا إنه لمن ٱلظلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:60`** | `ق-و-ل`, `س-م-ع`, `ف-ت-ي`, `ذ-ك-ر`<br>Rasm: `قالوا سمعنا فتى يذكرهم يقال له إبرهيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:61`** | `ق-و-ل`, `أ-ت-ي`, `ع-ي-ن`, `ن-و-س`, `ش-ه-د`<br>Rasm: `قالوا فأتوا به على أعين ٱلناس لعلهم يشهدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:62`** | `ق-و-ل`, `ف-ع-ل`, `أ-ل-ه`<br>Rasm: `قالوا ءأنت فعلت هذا بـالهتنا يإبرهيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:63`** | `ق-و-ل`, `ف-ع-ل`, `ك-ب-ر`, `س-أ-ل`, `ك-و-ن`, `ن-ط-ق`<br>Rasm: `قال بل فعله كبيرهم هذا فسـلوهم إن كانوا ينطقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:64`** | `ر-ج-ع`, `ن-ف-س`, `ق-و-ل`, `ظ-ل-م`<br>Rasm: `فرجعوا إلى أنفسهم فقالوا إنكم أنتم ٱلظلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:65`** | `ن-ك-س`, `ر-أ-س`, `ع-ل-م`, `ن-ط-ق`<br>Rasm: `ثم نكسوا على رءوسهم لقد علمت ما هؤلاء ينطقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:66`** | `ق-و-ل`, `ع-ب-د`, `د-و-ن`, `أ-ل-ه`, `ن-ف-ع`, `ش-ي-أ`, `ض-ر-ر`<br>Rasm: `قال أفتعبدون من دون ٱلله ما لا ينفعكم شيـا ولا يضركم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:67`** | `أ-ف-ف`, `ع-ب-د`, `د-و-ن`, `أ-ل-ه`, `ع-ق-ل`<br>Rasm: `أف لكم ولما تعبدون من دون ٱلله أفلا تعقلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:68`** | `ق-و-ل`, `ح-ر-ق`, `ن-ص-ر`, `أ-ل-ه`, `ك-و-ن`, `ف-ع-ل`<br>Rasm: `قالوا حرقوه وٱنصروا ءالهتكم إن كنتم فعلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:69`** | `ق-و-ل`, `ن-و-ر`, `ك-و-ن`, `ب-ر-د`, `س-ل-م`<br>Rasm: `قلنا ينار كونى بردا وسلما على إبرهيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:70`** | `ر-و-د`, `ك-ي-د`, `ج-ع-ل`, `خ-س-ر`<br>Rasm: `وأرادوا به كيدا فجعلنهم ٱلأخسرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:71`** | `ن-ج-و`, `أ-ر-ض`, `ب-ر-ك`, `ع-ل-م`<br>Rasm: `ونجينه ولوطا إلى ٱلأرض ٱلتى بركنا فيها للعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:72`** | `و-ه-ب`, `ن-ف-ل`, `ك-ل-ل`, `ج-ع-ل`, `ص-ل-ح`<br>Rasm: `ووهبنا له إسحق ويعقوب نافلة وكلا جعلنا صلحين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:73`** | `ج-ع-ل`, `أ-م-م`, `ه-د-ي`, `أ-م-ر`, `و-ح-ي`, `ف-ع-ل`, `خ-ي-ر`, `ق-و-م`, `ص-ل-و`, `أ-ت-ي`, `ز-ك-و`, `ك-و-ن`, `ع-ب-د`<br>Rasm: `وجعلنهم أئمة يهدون بأمرنا وأوحينا إليهم فعل ٱلخيرت وإقام ٱلصلوة وإيتاء ٱلزكوة وكانوا لنا عبدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:74`** | `أ-ت-ي`, `ح-ك-م`, `ع-ل-م`, `ن-ج-و`, `ق-ر-ي`, `ك-و-ن`, `ع-م-ل`, `خ-ب-ث`, `ق-و-م`, `س-و-أ`, `ف-س-ق`<br>Rasm: `ولوطا ءاتينه حكما وعلما ونجينه من ٱلقرية ٱلتى كانت تعمل ٱلخبئث إنهم كانوا قوم سوء فسقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:75`** | `د-خ-ل`, `ر-ح-م`, `ص-ل-ح`<br>Rasm: `وأدخلنه فى رحمتنا إنه من ٱلصلحين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:76`** | `ن-د-و`, `ق-ب-ل`, `ج-و-ب`, `ن-ج-و`, `أ-ه-ل`, `ك-ر-ب`, `ع-ظ-م`<br>Rasm: `ونوحا إذ نادى من قبل فٱستجبنا له فنجينه وأهله من ٱلكرب ٱلعظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:77`** | `ن-ص-ر`, `ق-و-م`, `ك-ذ-ب`, `أ-ي-ي`, `ك-و-ن`, `س-و-أ`, `غ-ر-ق`, `ج-م-ع`<br>Rasm: `ونصرنه من ٱلقوم ٱلذين كذبوا بـايتنا إنهم كانوا قوم سوء فأغرقنهم أجمعين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:78`** | `ح-ك-م`, `ح-ر-ث`, `ن-ف-ش`, `غ-ن-م`, `ق-و-م`, `ك-و-ن`, `ش-ه-د`<br>Rasm: `وداود وسليمن إذ يحكمان فى ٱلحرث إذ نفشت فيه غنم ٱلقوم وكنا لحكمهم شهدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:79`** | `ف-ه-م`, `ك-ل-ل`, `أ-ت-ي`, `ح-ك-م`, `ع-ل-م`, `س-خ-ر`, `ج-ب-ل`, `س-ب-ح`, `ط-ي-ر`, `ك-و-ن`, `ف-ع-ل`<br>Rasm: `ففهمنها سليمن وكلا ءاتينا حكما وعلما وسخرنا مع داود ٱلجبال يسبحن وٱلطير وكنا فعلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:80`** | `ع-ل-م`, `ص-ن-ع`, `ل-ب-س`, `ح-ص-ن`, `ب-أ-س`, `ش-ك-ر`<br>Rasm: `وعلمنه صنعة لبوس لكم لتحصنكم من بأسكم فهل أنتم شكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:81`** | `ر-و-ح`, `ع-ص-ف`, `ج-ر-ي`, `أ-م-ر`, `أ-ر-ض`, `ب-ر-ك`, `ك-و-ن`, `ك-ل-ل`, `ش-ي-أ`, `ع-ل-م`<br>Rasm: `ولسليمن ٱلريح عاصفة تجرى بأمره إلى ٱلأرض ٱلتى بركنا فيها وكنا بكل شىء علمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:82`** | `ش-ط-ن`, `غ-و-ص`, `ع-م-ل`, `د-و-ن`, `ك-و-ن`, `ح-ف-ظ`<br>Rasm: `ومن ٱلشيطين من يغوصون له ويعملون عملا دون ذلك وكنا لهم حفظين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:83`** | `ن-د-و`, `ر-ب-ب`, `م-س-س`, `ض-ر-ر`, `ر-ح-م`<br>Rasm: `وأيوب إذ نادى ربه أنى مسنى ٱلضر وأنت أرحم ٱلرحمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:84`** | `ج-و-ب`, `ك-ش-ف`, `ض-ر-ر`, `أ-ت-ي`, `أ-ه-ل`, `م-ث-ل`, `ر-ح-م`, `ع-ن-د`, `ذ-ك-ر`, `ع-ب-د`<br>Rasm: `فٱستجبنا له فكشفنا ما به من ضر وءاتينه أهله ومثلهم معهم رحمة من عندنا وذكرى للعبدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:85`** | `ك-ف-ل`, `ك-ل-ل`, `ص-ب-ر`<br>Rasm: `وإسمعيل وإدريس وذا ٱلكفل كل من ٱلصبرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:86`** | `د-خ-ل`, `ر-ح-م`, `ص-ل-ح`<br>Rasm: `وأدخلنهم فى رحمتنا إنهم من ٱلصلحين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:87`** | `ن-و-ن`, `ذ-ه-ب`, `غ-ض-ب`, `ظ-ن-ن`, `ق-د-ر`, `ن-د-و`, `ظ-ل-م`, `أ-ل-ه`, `س-ب-ح`, `ك-و-ن`<br>Rasm: `وذا ٱلنون إذ ذهب مغضبا فظن أن لن نقدر عليه فنادى فى ٱلظلمت أن لا إله إلا أنت سبحنك إنى كنت من ٱلظلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:88`** | `ج-و-ب`, `ن-ج-و`, `غ-م-م`, `أ-م-ن`<br>Rasm: `فٱستجبنا له ونجينه من ٱلغم وكذلك نجى ٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:89`** | `ن-د-و`, `ر-ب-ب`, `و-ذ-ر`, `ف-ر-د`, `خ-ي-ر`, `و-ر-ث`<br>Rasm: `وزكريا إذ نادى ربه رب لا تذرنى فردا وأنت خير ٱلورثين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:90`** | `ج-و-ب`, `و-ه-ب`, `ص-ل-ح`, `ز-و-ج`, `ك-و-ن`, `س-ر-ع`, `خ-ي-ر`, `د-ع-و`, `ر-غ-ب`, `ر-ه-ب`, `خ-ش-ع`<br>Rasm: `فٱستجبنا له ووهبنا له يحيى وأصلحنا له زوجه إنهم كانوا يسرعون فى ٱلخيرت ويدعوننا رغبا ورهبا وكانوا لنا خشعين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:91`** | `ح-ص-ن`, `ف-ر-ج`, `ن-ف-خ`, `ر-و-ح`, `ج-ع-ل`, `ب-ن-ي`, `أ-ي-ي`, `ع-ل-م`<br>Rasm: `وٱلتى أحصنت فرجها فنفخنا فيها من روحنا وجعلنها وٱبنها ءاية للعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:92`** | `أ-م-م`, `و-ح-د`, `ر-ب-ب`, `ع-ب-د`<br>Rasm: `إن هذه أمتكم أمة وحدة وأنا ربكم فٱعبدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:93`** | `ق-ط-ع`, `أ-م-ر`, `ب-ي-ن`, `ك-ل-ل`, `ر-ج-ع`<br>Rasm: `وتقطعوا أمرهم بينهم كل إلينا رجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:94`** | `ع-م-ل`, `ص-ل-ح`, `أ-م-ن`, `ك-ف-ر`, `س-ع-ي`, `ك-ت-ب`<br>Rasm: `فمن يعمل من ٱلصلحت وهو مؤمن فلا كفران لسعيه وإنا له كتبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:95`** | `ح-ر-م`, `ق-ر-ي`, `ه-ل-ك`, `ر-ج-ع`<br>Rasm: `وحرم على قرية أهلكنها أنهم لا يرجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:96`** | `ف-ت-ح`, `ك-ل-ل`, `ح-د-ب`, `ن-س-ل`<br>Rasm: `حتى إذا فتحت يأجوج ومأجوج وهم من كل حدب ينسلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:97`** | `ق-ر-ب`, `و-ع-د`, `ح-ق-ق`, `ش-خ-ص`, `ب-ص-ر`, `ك-ف-ر`, `ك-و-ن`, `غ-ف-ل`, `ظ-ل-م`<br>Rasm: `وٱقترب ٱلوعد ٱلحق فإذا هى شخصة أبصر ٱلذين كفروا يويلنا قد كنا فى غفلة من هذا بل كنا ظلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:98`** | `ع-ب-د`, `د-و-ن`, `أ-ل-ه`, `ح-ص-ب`, `و-ر-د`<br>Rasm: `إنكم وما تعبدون من دون ٱلله حصب جهنم أنتم لها وردون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:99`** | `ك-و-ن`, `أ-ل-ه`, `و-ر-د`, `ك-ل-ل`, `خ-ل-د`<br>Rasm: `لو كان هؤلاء ءالهة ما وردوها وكل فيها خلدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:100`** | `ز-ف-ر`, `س-م-ع`<br>Rasm: `لهم فيها زفير وهم فيها لا يسمعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:101`** | `س-ب-ق`, `ح-س-ن`, `ب-ع-د`<br>Rasm: `إن ٱلذين سبقت لهم منا ٱلحسنى أولئك عنها مبعدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:102`** | `س-م-ع`, `ح-س-س`, `ش-ه-و`, `ن-ف-س`, `خ-ل-د`<br>Rasm: `لا يسمعون حسيسها وهم فى ما ٱشتهت أنفسهم خلدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:103`** | `ح-ز-ن`, `ف-ز-ع`, `ك-ب-ر`, `ل-ق-ي`, `م-ل-ك`, `ي-و-م`, `ك-و-ن`, `و-ع-د`<br>Rasm: `لا يحزنهم ٱلفزع ٱلأكبر وتتلقىهم ٱلملئكة هذا يومكم ٱلذى كنتم توعدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:104`** | `ي-و-م`, `ط-و-ي`, `س-م-و`, `س-ج-ل`, `ك-ت-ب`, `ب-د-أ`, `أ-و-ل`, `خ-ل-ق`, `ع-و-د`, `و-ع-د`, `ك-و-ن`, `ف-ع-ل`<br>Rasm: `يوم نطوى ٱلسماء كطى ٱلسجل للكتب كما بدأنا أول خلق نعيده وعدا علينا إنا كنا فعلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:105`** | `ك-ت-ب`, `ز-ب-ر`, `ب-ع-د`, `ذ-ك-ر`, `أ-ر-ض`, `و-ر-ث`, `ع-ب-د`, `ص-ل-ح`<br>Rasm: `ولقد كتبنا فى ٱلزبور من بعد ٱلذكر أن ٱلأرض يرثها عبادى ٱلصلحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:106`** | `ب-ل-غ`, `ق-و-م`, `ع-ب-د`<br>Rasm: `إن فى هذا لبلغا لقوم عبدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:107`** | `ر-س-ل`, `ر-ح-م`, `ع-ل-م`<br>Rasm: `وما أرسلنك إلا رحمة للعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:108`** | `ق-و-ل`, `و-ح-ي`, `أ-ل-ه`, `و-ح-د`, `س-ل-م`<br>Rasm: `قل إنما يوحى إلى أنما إلهكم إله وحد فهل أنتم مسلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:109`** | `و-ل-ي`, `ق-و-ل`, `أ-ذ-ن`, `س-و-ي`, `د-ر-ي`, `ق-ر-ب`, `ب-ع-د`, `و-ع-د`<br>Rasm: `فإن تولوا فقل ءاذنتكم على سواء وإن أدرى أقريب أم بعيد ما توعدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:110`** | `ع-ل-م`, `ج-ه-ر`, `ق-و-ل`, `ك-ت-م`<br>Rasm: `إنه يعلم ٱلجهر من ٱلقول ويعلم ما تكتمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:111`** | `د-ر-ي`, `ف-ت-ن`, `م-ت-ع`, `ح-ي-ن`<br>Rasm: `وإن أدرى لعله فتنة لكم ومتع إلى حين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`21:112`** | `ق-و-ل`, `ر-ب-ب`, `ح-ك-م`, `ح-ق-ق`, `ر-ح-م`, `ع-و-ن`, `و-ص-ف`<br>Rasm: `قل رب ٱحكم بٱلحق وربنا ٱلرحمن ٱلمستعان على ما تصفون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |

---

## 22. Hac Suresi (الحج — `22:1`–`22:78`)
- **Kaynak:** `surahs/022_hac.json` | **Ayet Sayısı:** `78` | **Benzersiz Kök:** `328` | **Sürüm:** `v1.0`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`22:1`** | `ن-و-س`, `و-ق-ي`, `ر-ب-ب`, `ز-ل-ز-ل`, `س-و-ع`, `ش-ي-أ`, `ع-ظ-م`<br>Rasm: `يأيها ٱلناس ٱتقوا ربكم إن زلزلة ٱلساعة شىء عظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:2`** | `ي-و-م`, `ر-أ-ي`, `ذ-ه-ل`, `ك-ل-ل`, `ر-ض-ع`, `و-ض-ع`, `ح-م-ل`, `ن-و-س`, `س-ك-ر`, `ع-ذ-ب`, `أ-ل-ه`, `ش-د-د`<br>Rasm: `يوم ترونها تذهل كل مرضعة عما أرضعت وتضع كل ذات حمل حملها وترى ٱلناس سكرى وما هم بسكرى ولكن عذاب ٱلله شديد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:3`** | `ن-و-س`, `ج-د-ل`, `أ-ل-ه`, `غ-ي-ر`, `ع-ل-م`, `ت-ب-ع`, `ك-ل-ل`, `ش-ط-ن`, `م-ر-د`<br>Rasm: `ومن ٱلناس من يجدل فى ٱلله بغير علم ويتبع كل شيطن مريد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:4`** | `ك-ت-ب`, `و-ل-ي`, `ض-ل-ل`, `ه-د-ي`, `ع-ذ-ب`, `س-ع-ر`<br>Rasm: `كتب عليه أنه من تولاه فأنه يضله ويهديه إلى عذاب ٱلسعير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:5`** | `ن-و-س`, `ك-و-ن`, `ر-ي-ب`, `ب-ع-ث`, `خ-ل-ق`, `ت-ر-ب`, `ن-ط-ف`, `ع-ل-ق`, `م-ض-غ`, `غ-ي-ر`, `ب-ي-ن`, `ق-ر-ر`, `ر-ح-م`, `ش-ي-أ`, `أ-ج-ل`, `س-م-و`, `خ-ر-ج`, `ط-ف-ل`, `ب-ل-غ`, `ش-د-د`, `و-ف-ي`, `ر-د-د`, `ر-ذ-ل`, `ع-م-ر`, `ع-ل-م`, `ب-ع-د`, `ر-أ-ي`, `أ-ر-ض`, `ه-م-د`, `ن-ز-ل`, `م-و-ه`, `ه-ز-ز`, `ر-ب-و`, `ن-ب-ت`, `ك-ل-ل`, `ز-و-ج`, `ب-ه-ج`<br>Rasm: `يأيها ٱلناس إن كنتم فى ريب من ٱلبعث فإنا خلقنكم من تراب ثم من نطفة ثم من علقة ثم من مضغة مخلقة وغير مخلقة لنبين لكم ونقر فى ٱلأرحام ما نشاء إلى أجل مسمى ثم نخرجكم طفلا ثم لتبلغوا أشدكم ومنكم من يتوفى ومنكم من يرد إلى أرذل ٱلعمر لكيلا يعلم من بعد علم شيـا وترى ٱلأرض هامدة فإذا أنزلنا عليها ٱلماء ٱهتزت وربت وأنبتت من كل زوج بهيج` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:6`** | `أ-ل-ه`, `ح-ق-ق`, `ح-ي-ي`, `م-و-ت`, `ك-ل-ل`, `ش-ي-أ`, `ق-د-ر`<br>Rasm: `ذلك بأن ٱلله هو ٱلحق وأنه يحى ٱلموتى وأنه على كل شىء قدير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:7`** | `س-و-ع`, `أ-ت-ي`, `ر-ي-ب`, `أ-ل-ه`, `ب-ع-ث`, `ق-ب-ر`<br>Rasm: `وأن ٱلساعة ءاتية لا ريب فيها وأن ٱلله يبعث من فى ٱلقبور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:8`** | `ن-و-س`, `ج-د-ل`, `أ-ل-ه`, `غ-ي-ر`, `ع-ل-م`, `ه-د-ي`, `ك-ت-ب`, `ن-و-ر`<br>Rasm: `ومن ٱلناس من يجدل فى ٱلله بغير علم ولا هدى ولا كتب منير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:9`** | `ث-ن-ي`, `ع-ط-ف`, `ض-ل-ل`, `س-ب-ل`, `أ-ل-ه`, `د-ن-و`, `خ-ز-ي`, `ذ-و-ق`, `ي-و-م`, `ق-و-م`, `ع-ذ-ب`, `ح-ر-ق`<br>Rasm: `ثانى عطفه ليضل عن سبيل ٱلله له فى ٱلدنيا خزى ونذيقه يوم ٱلقيمة عذاب ٱلحريق` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:10`** | `ق-د-م`, `ي-د-ي`, `أ-ل-ه`, `ل-ي-س`, `ظ-ل-م`, `ع-ب-د`<br>Rasm: `ذلك بما قدمت يداك وأن ٱلله ليس بظلم للعبيد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:11`** | `ن-و-س`, `ع-ب-د`, `أ-ل-ه`, `ح-ر-ف`, `ص-و-ب`, `خ-ي-ر`, `ط-م-ن`, `ف-ت-ن`, `ق-ل-ب`, `و-ج-ه`, `خ-س-ر`, `د-ن-و`, `أ-خ-ر`, `ب-ي-ن`<br>Rasm: `ومن ٱلناس من يعبد ٱلله على حرف فإن أصابه خير ٱطمأن به وإن أصابته فتنة ٱنقلب على وجهه خسر ٱلدنيا وٱلءاخرة ذلك هو ٱلخسران ٱلمبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:12`** | `د-ع-و`, `د-و-ن`, `أ-ل-ه`, `ض-ر-ر`, `ن-ف-ع`, `ض-ل-ل`, `ب-ع-د`<br>Rasm: `يدعوا من دون ٱلله ما لا يضره وما لا ينفعه ذلك هو ٱلضلل ٱلبعيد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:13`** | `د-ع-و`, `ض-ر-ر`, `ق-ر-ب`, `ن-ف-ع`, `ب-أ-س`, `و-ل-ي`, `ع-ش-ر`<br>Rasm: `يدعوا لمن ضره أقرب من نفعه لبئس ٱلمولى ولبئس ٱلعشير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:14`** | `أ-ل-ه`, `د-خ-ل`, `أ-م-ن`, `ع-م-ل`, `ص-ل-ح`, `ج-ن-ن`, `ج-ر-ي`, `ت-ح-ت`, `ن-ه-ر`, `ف-ع-ل`, `ر-و-د`<br>Rasm: `إن ٱلله يدخل ٱلذين ءامنوا وعملوا ٱلصلحت جنت تجرى من تحتها ٱلأنهر إن ٱلله يفعل ما يريد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:15`** | `ك-و-ن`, `ظ-ن-ن`, `ن-ص-ر`, `أ-ل-ه`, `د-ن-و`, `أ-خ-ر`, `م-د-د`, `س-ب-ب`, `س-م-و`, `ق-ط-ع`, `ن-ظ-ر`, `ذ-ه-ب`, `ك-ي-د`, `غ-ي-ظ`<br>Rasm: `من كان يظن أن لن ينصره ٱلله فى ٱلدنيا وٱلءاخرة فليمدد بسبب إلى ٱلسماء ثم ليقطع فلينظر هل يذهبن كيده ما يغيظ` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:16`** | `ن-ز-ل`, `أ-ي-ي`, `ب-ي-ن`, `أ-ل-ه`, `ه-د-ي`, `ر-و-د`<br>Rasm: `وكذلك أنزلنه ءايت بينت وأن ٱلله يهدى من يريد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:17`** | `أ-م-ن`, `ه-و-د`, `ص-ب-أ`, `ن-ص-ر`, `م-ج-س`, `ش-ر-ك`, `أ-ل-ه`, `ف-ص-ل`, `ب-ي-ن`, `ي-و-م`, `ق-و-م`, `ك-ل-ل`, `ش-ي-أ`, `ش-ه-د`<br>Rasm: `إن ٱلذين ءامنوا وٱلذين هادوا وٱلصبـين وٱلنصرى وٱلمجوس وٱلذين أشركوا إن ٱلله يفصل بينهم يوم ٱلقيمة إن ٱلله على كل شىء شهيد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:18`** | `ر-أ-ي`, `أ-ل-ه`, `س-ج-د`, `س-م-و`, `أ-ر-ض`, `ش-م-س`, `ق-م-ر`, `ن-ج-م`, `ج-ب-ل`, `ش-ج-ر`, `د-ب-ب`, `ك-ث-ر`, `ن-و-س`, `ح-ق-ق`, `ع-ذ-ب`, `ه-و-ن`, `ك-ر-م`, `ف-ع-ل`, `ش-ي-أ`<br>Rasm: `ألم تر أن ٱلله يسجد له من فى ٱلسموت ومن فى ٱلأرض وٱلشمس وٱلقمر وٱلنجوم وٱلجبال وٱلشجر وٱلدواب وكثير من ٱلناس وكثير حق عليه ٱلعذاب ومن يهن ٱلله فما له من مكرم إن ٱلله يفعل ما يشاء` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:19`** | `خ-ص-م`, `ر-ب-ب`, `ك-ف-ر`, `ق-ط-ع`, `ث-و-ب`, `ن-و-ر`, `ص-ب-ب`, `ف-و-ق`, `ر-أ-س`, `ح-م-م`<br>Rasm: `هذان خصمان ٱختصموا فى ربهم فٱلذين كفروا قطعت لهم ثياب من نار يصب من فوق رءوسهم ٱلحميم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:20`** | `ص-ه-ر`, `ب-ط-ن`, `ج-ل-د`<br>Rasm: `يصهر به ما فى بطونهم وٱلجلود` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:21`** | `ق-م-ع`, `ح-د-د`<br>Rasm: `ولهم مقمع من حديد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:22`** | `ك-ل-ل`, `ر-و-د`, `خ-ر-ج`, `غ-م-م`, `ع-و-د`, `ذ-و-ق`, `ع-ذ-ب`, `ح-ر-ق`<br>Rasm: `كلما أرادوا أن يخرجوا منها من غم أعيدوا فيها وذوقوا عذاب ٱلحريق` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:23`** | `أ-ل-ه`, `د-خ-ل`, `أ-م-ن`, `ع-م-ل`, `ص-ل-ح`, `ج-ن-ن`, `ج-ر-ي`, `ت-ح-ت`, `ن-ه-ر`, `ح-ل-ي`, `س-و-ر`, `ذ-ه-ب`, `ل-أ-ل-أ`, `ل-ب-س`, `ح-ر-ر`<br>Rasm: `إن ٱلله يدخل ٱلذين ءامنوا وعملوا ٱلصلحت جنت تجرى من تحتها ٱلأنهر يحلون فيها من أساور من ذهب ولؤلؤا ولباسهم فيها حرير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:24`** | `ه-د-ي`, `ط-ي-ب`, `ق-و-ل`, `ص-ر-ط`, `ح-م-د`<br>Rasm: `وهدوا إلى ٱلطيب من ٱلقول وهدوا إلى صرط ٱلحميد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:25`** | `ك-ف-ر`, `ص-د-د`, `س-ب-ل`, `أ-ل-ه`, `س-ج-د`, `ح-ر-م`, `ج-ع-ل`, `ن-و-س`, `س-و-ي`, `ع-ك-ف`, `ب-د-و`, `ر-و-د`, `ل-ح-د`, `ظ-ل-م`, `ذ-و-ق`, `ع-ذ-ب`, `أ-ل-م`<br>Rasm: `إن ٱلذين كفروا ويصدون عن سبيل ٱلله وٱلمسجد ٱلحرام ٱلذى جعلنه للناس سواء ٱلعكف فيه وٱلباد ومن يرد فيه بإلحاد بظلم نذقه من عذاب أليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:26`** | `ب-و-أ`, `ك-و-ن`, `ب-ي-ت`, `ش-ر-ك`, `ش-ي-أ`, `ط-ه-ر`, `ط-و-ف`, `ق-و-م`, `ر-ك-ع`, `س-ج-د`<br>Rasm: `وإذ بوأنا لإبرهيم مكان ٱلبيت أن لا تشرك بى شيـا وطهر بيتى للطائفين وٱلقائمين وٱلركع ٱلسجود` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:27`** | `أ-ذ-ن`, `ن-و-س`, `ح-ج-ج`, `أ-ت-ي`, `ر-ج-ل`, `ك-ل-ل`, `ض-م-ر`, `ف-ج-ج`, `ع-م-ق`<br>Rasm: `وأذن فى ٱلناس بٱلحج يأتوك رجالا وعلى كل ضامر يأتين من كل فج عميق` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:28`** | `ش-ه-د`, `ن-ف-ع`, `ذ-ك-ر`, `س-م-و`, `أ-ل-ه`, `ي-و-م`, `ع-ل-م`, `ر-ز-ق`, `ب-ه-م`, `ن-ع-م`, `أ-ك-ل`, `ط-ع-م`, `ب-أ-س`, `ف-ق-ر`<br>Rasm: `ليشهدوا منفع لهم ويذكروا ٱسم ٱلله فى أيام معلومت على ما رزقهم من بهيمة ٱلأنعم فكلوا منها وأطعموا ٱلبائس ٱلفقير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:29`** | `ق-ض-ي`, `ت-ف-ث`, `و-ف-ي`, `ن-ذ-ر`, `ط-و-ف`, `ب-ي-ت`, `ع-ت-ق`<br>Rasm: `ثم ليقضوا تفثهم وليوفوا نذورهم وليطوفوا بٱلبيت ٱلعتيق` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:30`** | `ع-ظ-م`, `ح-ر-م`, `أ-ل-ه`, `خ-ي-ر`, `ع-ن-د`, `ر-ب-ب`, `ح-ل-ل`, `ن-ع-م`, `ت-ل-و`, `ج-ن-ب`, `ر-ج-س`, `و-ث-ن`, `ق-و-ل`, `ز-و-ر`<br>Rasm: `ذلك ومن يعظم حرمت ٱلله فهو خير له عند ربه وأحلت لكم ٱلأنعم إلا ما يتلى عليكم فٱجتنبوا ٱلرجس من ٱلأوثن وٱجتنبوا قول ٱلزور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:31`** | `ح-ن-ف`, `أ-ل-ه`, `غ-ي-ر`, `ش-ر-ك`, `خ-ر-ر`, `س-م-و`, `خ-ط-ف`, `ط-ي-ر`, `ه-و-ي`, `ر-و-ح`, `ك-و-ن`, `س-ح-ق`<br>Rasm: `حنفاء لله غير مشركين به ومن يشرك بٱلله فكأنما خر من ٱلسماء فتخطفه ٱلطير أو تهوى به ٱلريح فى مكان سحيق` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:32`** | `ع-ظ-م`, `ش-ع-ر`, `أ-ل-ه`, `و-ق-ي`, `ق-ل-ب`<br>Rasm: `ذلك ومن يعظم شعئر ٱلله فإنها من تقوى ٱلقلوب` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:33`** | `ن-ف-ع`, `أ-ج-ل`, `س-م-و`, `ح-ل-ل`, `ب-ي-ت`, `ع-ت-ق`<br>Rasm: `لكم فيها منفع إلى أجل مسمى ثم محلها إلى ٱلبيت ٱلعتيق` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:34`** | `ك-ل-ل`, `أ-م-م`, `ج-ع-ل`, `ن-س-ك`, `ذ-ك-ر`, `س-م-و`, `أ-ل-ه`, `ر-ز-ق`, `ب-ه-م`, `ن-ع-م`, `و-ح-د`, `س-ل-م`, `ب-ش-ر`, `خ-ب-ت`<br>Rasm: `ولكل أمة جعلنا منسكا ليذكروا ٱسم ٱلله على ما رزقهم من بهيمة ٱلأنعم فإلهكم إله وحد فله أسلموا وبشر ٱلمخبتين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:35`** | `ذ-ك-ر`, `أ-ل-ه`, `و-ج-ل`, `ق-ل-ب`, `ص-ب-ر`, `ص-و-ب`, `ق-و-م`, `ص-ل-و`, `ر-ز-ق`, `ن-ف-ق`<br>Rasm: `ٱلذين إذا ذكر ٱلله وجلت قلوبهم وٱلصبرين على ما أصابهم وٱلمقيمى ٱلصلوة ومما رزقنهم ينفقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:36`** | `ب-د-ن`, `ج-ع-ل`, `ش-ع-ر`, `أ-ل-ه`, `خ-ي-ر`, `ذ-ك-ر`, `س-م-و`, `ص-ف-ف`, `و-ج-ب`, `ج-ن-ب`, `أ-ك-ل`, `ط-ع-م`, `ق-ن-ع`, `ع-ر-ر`, `س-خ-ر`, `ش-ك-ر`<br>Rasm: `وٱلبدن جعلنها لكم من شعئر ٱلله لكم فيها خير فٱذكروا ٱسم ٱلله عليها صواف فإذا وجبت جنوبها فكلوا منها وأطعموا ٱلقانع وٱلمعتر كذلك سخرنها لكم لعلكم تشكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:37`** | `ن-ي-ل`, `أ-ل-ه`, `ل-ح-م`, `د-م-و`, `و-ق-ي`, `س-خ-ر`, `ك-ب-ر`, `ه-د-ي`, `ب-ش-ر`, `ح-س-ن`<br>Rasm: `لن ينال ٱلله لحومها ولا دماؤها ولكن يناله ٱلتقوى منكم كذلك سخرها لكم لتكبروا ٱلله على ما هدىكم وبشر ٱلمحسنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:38`** | `أ-ل-ه`, `د-ف-ع`, `أ-م-ن`, `ح-ب-ب`, `ك-ل-ل`, `خ-و-ن`, `ك-ف-ر`<br>Rasm: `إن ٱلله يدفع عن ٱلذين ءامنوا إن ٱلله لا يحب كل خوان كفور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:39`** | `أ-ذ-ن`, `ق-ت-ل`, `ظ-ل-م`, `أ-ل-ه`, `ن-ص-ر`, `ق-د-ر`<br>Rasm: `أذن للذين يقتلون بأنهم ظلموا وإن ٱلله على نصرهم لقدير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:40`** | `خ-ر-ج`, `د-و-ر`, `غ-ي-ر`, `ح-ق-ق`, `ق-و-ل`, `ر-ب-ب`, `أ-ل-ه`, `د-ف-ع`, `ن-و-س`, `ب-ع-ض`, `ه-د-م`, `ص-م-ع`, `ب-ي-ع`, `ص-ل-و`, `س-ج-د`, `ذ-ك-ر`, `س-م-و`, `ك-ث-ر`, `ن-ص-ر`, `ق-و-ي`, `ع-ز-ز`<br>Rasm: `ٱلذين أخرجوا من ديرهم بغير حق إلا أن يقولوا ربنا ٱلله ولولا دفع ٱلله ٱلناس بعضهم ببعض لهدمت صومع وبيع وصلوت ومسجد يذكر فيها ٱسم ٱلله كثيرا ولينصرن ٱلله من ينصره إن ٱلله لقوى عزيز` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:41`** | `م-ك-ن`, `أ-ر-ض`, `ق-و-م`, `ص-ل-و`, `أ-ت-ي`, `ز-ك-و`, `أ-م-ر`, `ع-ر-ف`, `ن-ه-ي`, `ن-ك-ر`, `أ-ل-ه`, `ع-ق-ب`<br>Rasm: `ٱلذين إن مكنهم فى ٱلأرض أقاموا ٱلصلوة وءاتوا ٱلزكوة وأمروا بٱلمعروف ونهوا عن ٱلمنكر ولله عقبة ٱلأمور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:42`** | `ك-ذ-ب`, `ق-ب-ل`, `ق-و-م`, `ع-و-د`<br>Rasm: `وإن يكذبوك فقد كذبت قبلهم قوم نوح وعاد وثمود` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:43`** | `ق-و-م`<br>Rasm: `وقوم إبرهيم وقوم لوط` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:44`** | `ص-ح-ب`, `ك-ذ-ب`, `م-ل-و`, `ك-ف-ر`, `أ-خ-ذ`, `ك-ي-ف`, `ك-و-ن`, `ن-ك-ر`<br>Rasm: `وأصحب مدين وكذب موسى فأمليت للكفرين ثم أخذتهم فكيف كان نكير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:45`** | `ق-ر-ي`, `ه-ل-ك`, `ظ-ل-م`, `خ-و-ي`, `ع-ر-ش`, `ب-أ-ر`, `ع-ط-ل`, `ق-ص-ر`, `ش-ي-د`<br>Rasm: `فكأين من قرية أهلكنها وهى ظالمة فهى خاوية على عروشها وبئر معطلة وقصر مشيد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:46`** | `س-ي-ر`, `أ-ر-ض`, `ك-و-ن`, `ق-ل-ب`, `ع-ق-ل`, `أ-ذ-ن`, `س-م-ع`, `ع-م-ي`, `ب-ص-ر`, `ص-د-ر`<br>Rasm: `أفلم يسيروا فى ٱلأرض فتكون لهم قلوب يعقلون بها أو ءاذان يسمعون بها فإنها لا تعمى ٱلأبصر ولكن تعمى ٱلقلوب ٱلتى فى ٱلصدور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:47`** | `ع-ج-ل`, `ع-ذ-ب`, `خ-ل-ف`, `أ-ل-ه`, `و-ع-د`, `ي-و-م`, `ع-ن-د`, `ر-ب-ب`, `أ-ل-ف`, `س-ن-و`, `ع-د-د`<br>Rasm: `ويستعجلونك بٱلعذاب ولن يخلف ٱلله وعده وإن يوما عند ربك كألف سنة مما تعدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:48`** | `ق-ر-ي`, `م-ل-و`, `ظ-ل-م`, `أ-خ-ذ`, `ص-ي-ر`<br>Rasm: `وكأين من قرية أمليت لها وهى ظالمة ثم أخذتها وإلى ٱلمصير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:49`** | `ق-و-ل`, `ن-و-س`, `ن-ذ-ر`, `ب-ي-ن`<br>Rasm: `قل يأيها ٱلناس إنما أنا لكم نذير مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:50`** | `أ-م-ن`, `ع-م-ل`, `ص-ل-ح`, `غ-ف-ر`, `ر-ز-ق`, `ك-ر-م`<br>Rasm: `فٱلذين ءامنوا وعملوا ٱلصلحت لهم مغفرة ورزق كريم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:51`** | `س-ع-ي`, `أ-ي-ي`, `ع-ج-ز`, `ص-ح-ب`, `ج-ح-م`<br>Rasm: `وٱلذين سعوا فى ءايتنا معجزين أولئك أصحب ٱلجحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:52`** | `ر-س-ل`, `ق-ب-ل`, `ن-ب-أ`, `م-ن-ي`, `ل-ق-ي`, `ش-ط-ن`, `ن-س-خ`, `أ-ل-ه`, `ح-ك-م`, `أ-ي-ي`, `ع-ل-م`<br>Rasm: `وما أرسلنا من قبلك من رسول ولا نبى إلا إذا تمنى ألقى ٱلشيطن فى أمنيته فينسخ ٱلله ما يلقى ٱلشيطن ثم يحكم ٱلله ءايته وٱلله عليم حكيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:53`** | `ج-ع-ل`, `ل-ق-ي`, `ش-ط-ن`, `ف-ت-ن`, `ق-ل-ب`, `م-ر-ض`, `ق-س-و`, `ظ-ل-م`, `ش-ق-ق`, `ب-ع-د`<br>Rasm: `ليجعل ما يلقى ٱلشيطن فتنة للذين فى قلوبهم مرض وٱلقاسية قلوبهم وإن ٱلظلمين لفى شقاق بعيد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:54`** | `ع-ل-م`, `أ-ت-ي`, `ح-ق-ق`, `ر-ب-ب`, `أ-م-ن`, `خ-ب-ت`, `ق-ل-ب`, `أ-ل-ه`, `ه-د-ي`, `ص-ر-ط`, `ق-و-م`<br>Rasm: `وليعلم ٱلذين أوتوا ٱلعلم أنه ٱلحق من ربك فيؤمنوا به فتخبت له قلوبهم وإن ٱلله لهاد ٱلذين ءامنوا إلى صرط مستقيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:55`** | `ز-ي-ل`, `ك-ف-ر`, `م-ر-ي`, `أ-ت-ي`, `س-و-ع`, `ب-غ-ت`, `ع-ذ-ب`, `ي-و-م`, `ع-ق-م`<br>Rasm: `ولا يزال ٱلذين كفروا فى مرية منه حتى تأتيهم ٱلساعة بغتة أو يأتيهم عذاب يوم عقيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:56`** | `م-ل-ك`, `أ-ل-ه`, `ح-ك-م`, `ب-ي-ن`, `أ-م-ن`, `ع-م-ل`, `ص-ل-ح`, `ج-ن-ن`, `ن-ع-م`<br>Rasm: `ٱلملك يومئذ لله يحكم بينهم فٱلذين ءامنوا وعملوا ٱلصلحت فى جنت ٱلنعيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:57`** | `ك-ف-ر`, `ك-ذ-ب`, `أ-ي-ي`, `ع-ذ-ب`, `ه-و-ن`<br>Rasm: `وٱلذين كفروا وكذبوا بـايتنا فأولئك لهم عذاب مهين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:58`** | `ه-ج-ر`, `س-ب-ل`, `أ-ل-ه`, `ق-ت-ل`, `م-و-ت`, `ر-ز-ق`, `ح-س-ن`, `خ-ي-ر`<br>Rasm: `وٱلذين هاجروا فى سبيل ٱلله ثم قتلوا أو ماتوا ليرزقنهم ٱلله رزقا حسنا وإن ٱلله لهو خير ٱلرزقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:59`** | `د-خ-ل`, `ر-ض-و`, `أ-ل-ه`, `ع-ل-م`, `ح-ل-م`<br>Rasm: `ليدخلنهم مدخلا يرضونه وإن ٱلله لعليم حليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:60`** | `ع-ق-ب`, `م-ث-ل`, `ب-غ-ي`, `ن-ص-ر`, `أ-ل-ه`, `ع-ف-و`, `غ-ف-ر`<br>Rasm: `ذلك ومن عاقب بمثل ما عوقب به ثم بغى عليه لينصرنه ٱلله إن ٱلله لعفو غفور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:61`** | `أ-ل-ه`, `و-ل-ج`, `ل-ي-ل`, `ن-ه-ر`, `س-م-ع`, `ب-ص-ر`<br>Rasm: `ذلك بأن ٱلله يولج ٱليل فى ٱلنهار ويولج ٱلنهار فى ٱليل وأن ٱلله سميع بصير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:62`** | `أ-ل-ه`, `ح-ق-ق`, `د-ع-و`, `د-و-ن`, `ب-ط-ل`, `ع-ل-و`, `ك-ب-ر`<br>Rasm: `ذلك بأن ٱلله هو ٱلحق وأن ما يدعون من دونه هو ٱلبطل وأن ٱلله هو ٱلعلى ٱلكبير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:63`** | `ر-أ-ي`, `أ-ل-ه`, `ن-ز-ل`, `س-م-و`, `م-و-ه`, `ص-ب-ح`, `أ-ر-ض`, `خ-ض-ر`, `ل-ط-ف`, `خ-ب-ر`<br>Rasm: `ألم تر أن ٱلله أنزل من ٱلسماء ماء فتصبح ٱلأرض مخضرة إن ٱلله لطيف خبير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:64`** | `س-م-و`, `أ-ر-ض`, `أ-ل-ه`, `غ-ن-ي`, `ح-م-د`<br>Rasm: `له ما فى ٱلسموت وما فى ٱلأرض وإن ٱلله لهو ٱلغنى ٱلحميد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:65`** | `ر-أ-ي`, `أ-ل-ه`, `س-خ-ر`, `أ-ر-ض`, `ف-ل-ك`, `ج-ر-ي`, `ب-ح-ر`, `أ-م-ر`, `م-س-ك`, `س-م-و`, `و-ق-ع`, `أ-ذ-ن`, `ن-و-س`, `ر-أ-ف`, `ر-ح-م`<br>Rasm: `ألم تر أن ٱلله سخر لكم ما فى ٱلأرض وٱلفلك تجرى فى ٱلبحر بأمره ويمسك ٱلسماء أن تقع على ٱلأرض إلا بإذنه إن ٱلله بٱلناس لرءوف رحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:66`** | `ح-ي-ي`, `م-و-ت`, `أ-ن-س`, `ك-ف-ر`<br>Rasm: `وهو ٱلذى أحياكم ثم يميتكم ثم يحييكم إن ٱلإنسن لكفور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:67`** | `ك-ل-ل`, `أ-م-م`, `ج-ع-ل`, `ن-س-ك`, `ن-ز-ع`, `أ-م-ر`, `د-ع-و`, `ر-ب-ب`, `ه-د-ي`, `ق-و-م`<br>Rasm: `لكل أمة جعلنا منسكا هم ناسكوه فلا ينزعنك فى ٱلأمر وٱدع إلى ربك إنك لعلى هدى مستقيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:68`** | `ج-د-ل`, `ق-و-ل`, `أ-ل-ه`, `ع-ل-م`, `ع-م-ل`<br>Rasm: `وإن جدلوك فقل ٱلله أعلم بما تعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:69`** | `أ-ل-ه`, `ح-ك-م`, `ب-ي-ن`, `ي-و-م`, `ق-و-م`, `ك-و-ن`, `خ-ل-ف`<br>Rasm: `ٱلله يحكم بينكم يوم ٱلقيمة فيما كنتم فيه تختلفون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:70`** | `ع-ل-م`, `أ-ل-ه`, `س-م-و`, `أ-ر-ض`, `ك-ت-ب`, `ي-س-ر`<br>Rasm: `ألم تعلم أن ٱلله يعلم ما فى ٱلسماء وٱلأرض إن ذلك فى كتب إن ذلك على ٱلله يسير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:71`** | `ع-ب-د`, `د-و-ن`, `أ-ل-ه`, `ن-ز-ل`, `س-ل-ط`, `ل-ي-س`, `ع-ل-م`, `ظ-ل-م`, `ن-ص-ر`<br>Rasm: `ويعبدون من دون ٱلله ما لم ينزل به سلطنا وما ليس لهم به علم وما للظلمين من نصير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:72`** | `ت-ل-و`, `أ-ي-ي`, `ب-ي-ن`, `ع-ر-ف`, `و-ج-ه`, `ك-ف-ر`, `ن-ك-ر`, `ك-و-د`, `س-ط-و`, `ق-و-ل`, `ن-ب-أ`, `ش-ر-ر`, `ن-و-ر`, `و-ع-د`, `أ-ل-ه`, `ب-أ-س`, `ص-ي-ر`<br>Rasm: `وإذا تتلى عليهم ءايتنا بينت تعرف فى وجوه ٱلذين كفروا ٱلمنكر يكادون يسطون بٱلذين يتلون عليهم ءايتنا قل أفأنبئكم بشر من ذلكم ٱلنار وعدها ٱلله ٱلذين كفروا وبئس ٱلمصير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:73`** | `ن-و-س`, `ض-ر-ب`, `م-ث-ل`, `س-م-ع`, `د-ع-و`, `د-و-ن`, `أ-ل-ه`, `خ-ل-ق`, `ذ-ب-ب`, `ج-م-ع`, `س-ل-ب`, `ش-ي-أ`, `ن-ق-ذ`, `ض-ع-ف`, `ط-ل-ب`<br>Rasm: `يأيها ٱلناس ضرب مثل فٱستمعوا له إن ٱلذين تدعون من دون ٱلله لن يخلقوا ذبابا ولو ٱجتمعوا له وإن يسلبهم ٱلذباب شيـا لا يستنقذوه منه ضعف ٱلطالب وٱلمطلوب` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:74`** | `ق-د-ر`, `أ-ل-ه`, `ح-ق-ق`, `ق-و-ي`, `ع-ز-ز`<br>Rasm: `ما قدروا ٱلله حق قدره إن ٱلله لقوى عزيز` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:75`** | `أ-ل-ه`, `ص-ف-و`, `م-ل-ك`, `ر-س-ل`, `ن-و-س`, `س-م-ع`, `ب-ص-ر`<br>Rasm: `ٱلله يصطفى من ٱلملئكة رسلا ومن ٱلناس إن ٱلله سميع بصير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:76`** | `ع-ل-م`, `ب-ي-ن`, `ي-د-ي`, `خ-ل-ف`, `أ-ل-ه`, `ر-ج-ع`, `أ-م-ر`<br>Rasm: `يعلم ما بين أيديهم وما خلفهم وإلى ٱلله ترجع ٱلأمور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:77`** | `أ-م-ن`, `ر-ك-ع`, `س-ج-د`, `ع-ب-د`, `ر-ب-ب`, `ف-ع-ل`, `خ-ي-ر`, `ف-ل-ح`<br>Rasm: `يأيها ٱلذين ءامنوا ٱركعوا وٱسجدوا وٱعبدوا ربكم وٱفعلوا ٱلخير لعلكم تفلحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`22:78`** | `ج-ه-د`, `أ-ل-ه`, `ح-ق-ق`, `ج-ب-ي`, `ج-ع-ل`, `د-ي-ن`, `ح-ر-ج`, `م-ل-ل`, `أ-ب-و`, `س-م-و`, `س-ل-م`, `ق-ب-ل`, `ك-و-ن`, `ر-س-ل`, `ش-ه-د`, `ن-و-س`, `ق-و-م`, `ص-ل-و`, `أ-ت-ي`, `ز-ك-و`, `ع-ص-م`, `و-ل-ي`, `ن-ع-م`, `ن-ص-ر`<br>Rasm: `وجهدوا فى ٱلله حق جهاده هو ٱجتبىكم وما جعل عليكم فى ٱلدين من حرج ملة أبيكم إبرهيم هو سمىكم ٱلمسلمين من قبل وفى هذا ليكون ٱلرسول شهيدا عليكم وتكونوا شهداء على ٱلناس فأقيموا ٱلصلوة وءاتوا ٱلزكوة وٱعتصموا بٱلله هو مولىكم فنعم ٱلمولى ونعم ٱلنصير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |

---

## 23. Mü'minûn Suresi (المؤمنون — `23:1`–`23:118`)
- **Kaynak:** `surahs/023_muminun.json` | **Ayet Sayısı:** `118` | **Benzersiz Kök:** `271` | **Sürüm:** `v1.0`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`23:1`** | `ف-ل-ح`, `أ-م-ن`<br>Rasm: `قد أفلح ٱلمؤمنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:2`** | `ص-ل-و`, `خ-ش-ع`<br>Rasm: `ٱلذين هم فى صلاتهم خشعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:3`** | `ل-غ-و`, `ع-ر-ض`<br>Rasm: `وٱلذين هم عن ٱللغو معرضون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:4`** | `ز-ك-و`, `ف-ع-ل`<br>Rasm: `وٱلذين هم للزكوة فعلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:5`** | `ف-ر-ج`, `ح-ف-ظ`<br>Rasm: `وٱلذين هم لفروجهم حفظون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:6`** | `ز-و-ج`, `م-ل-ك`, `ي-م-ن`, `غ-ي-ر`, `ل-و-م`<br>Rasm: `إلا على أزوجهم أو ما ملكت أيمنهم فإنهم غير ملومين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:7`** | `ب-غ-ي`, `و-ر-ي`, `ع-د-و`<br>Rasm: `فمن ٱبتغى وراء ذلك فأولئك هم ٱلعادون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:8`** | `أ-م-ن`, `ع-ه-د`, `ر-ع-ي`<br>Rasm: `وٱلذين هم لأمنتهم وعهدهم رعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:9`** | `ص-ل-و`, `ح-ف-ظ`<br>Rasm: `وٱلذين هم على صلوتهم يحافظون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:10`** | `و-ر-ث`<br>Rasm: `أولئك هم ٱلورثون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:11`** | `و-ر-ث`, `خ-ل-د`<br>Rasm: `ٱلذين يرثون ٱلفردوس هم فيها خلدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:12`** | `خ-ل-ق`, `أ-ن-س`, `س-ل-ل`, `ط-ي-ن`<br>Rasm: `ولقد خلقنا ٱلإنسن من سللة من طين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:13`** | `ج-ع-ل`, `ن-ط-ف`, `ق-ر-ر`, `م-ك-ن`<br>Rasm: `ثم جعلنه نطفة فى قرار مكين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:14`** | `خ-ل-ق`, `ن-ط-ف`, `ع-ل-ق`, `م-ض-غ`, `ع-ظ-م`, `ك-س-و`, `ل-ح-م`, `ن-ش-أ`, `أ-خ-ر`, `ب-ر-ك`, `أ-ل-ه`, `ح-س-ن`<br>Rasm: `ثم خلقنا ٱلنطفة علقة فخلقنا ٱلعلقة مضغة فخلقنا ٱلمضغة عظما فكسونا ٱلعظم لحما ثم أنشأنه خلقا ءاخر فتبارك ٱلله أحسن ٱلخلقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:15`** | `ب-ع-د`, `م-و-ت`<br>Rasm: `ثم إنكم بعد ذلك لميتون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:16`** | `ي-و-م`, `ق-و-م`, `ب-ع-ث`<br>Rasm: `ثم إنكم يوم ٱلقيمة تبعثون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:17`** | `خ-ل-ق`, `ف-و-ق`, `س-ب-ع`, `ط-ر-ق`, `ك-و-ن`, `غ-ف-ل`<br>Rasm: `ولقد خلقنا فوقكم سبع طرائق وما كنا عن ٱلخلق غفلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:18`** | `ن-ز-ل`, `س-م-و`, `م-و-ه`, `ق-د-ر`, `س-ك-ن`, `أ-ر-ض`, `ذ-ه-ب`<br>Rasm: `وأنزلنا من ٱلسماء ماء بقدر فأسكنه فى ٱلأرض وإنا على ذهاب به لقدرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:19`** | `ن-ش-أ`, `ج-ن-ن`, `ن-خ-ل`, `ع-ن-ب`, `ف-ك-ه`, `ك-ث-ر`, `أ-ك-ل`<br>Rasm: `فأنشأنا لكم به جنت من نخيل وأعنب لكم فيها فوكه كثيرة ومنها تأكلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:20`** | `ش-ج-ر`, `خ-ر-ج`, `ط-و-ر`, `ن-ب-ت`, `د-ه-ن`, `ص-ب-غ`, `أ-ك-ل`<br>Rasm: `وشجرة تخرج من طور سيناء تنبت بٱلدهن وصبغ للءاكلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:21`** | `ن-ع-م`, `ع-ب-ر`, `س-ق-ي`, `ب-ط-ن`, `ن-ف-ع`, `ك-ث-ر`, `أ-ك-ل`<br>Rasm: `وإن لكم فى ٱلأنعم لعبرة نسقيكم مما فى بطونها ولكم فيها منفع كثيرة ومنها تأكلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:22`** | `ف-ل-ك`, `ح-م-ل`<br>Rasm: `وعليها وعلى ٱلفلك تحملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:23`** | `ر-س-ل`, `ق-و-م`, `ق-و-ل`, `ع-ب-د`, `أ-ل-ه`, `غ-ي-ر`, `و-ق-ي`<br>Rasm: `ولقد أرسلنا نوحا إلى قومه فقال يقوم ٱعبدوا ٱلله ما لكم من إله غيره أفلا تتقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:24`** | `ق-و-ل`, `م-ل-أ`, `ك-ف-ر`, `ق-و-م`, `ب-ش-ر`, `م-ث-ل`, `ر-و-د`, `ف-ض-ل`, `ش-ي-أ`, `أ-ل-ه`, `ن-ز-ل`, `م-ل-ك`, `س-م-ع`, `أ-ب-و`, `أ-و-ل`<br>Rasm: `فقال ٱلملؤا ٱلذين كفروا من قومه ما هذا إلا بشر مثلكم يريد أن يتفضل عليكم ولو شاء ٱلله لأنزل ملئكة ما سمعنا بهذا فى ءابائنا ٱلأولين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:25`** | `ر-ج-ل`, `ج-ن-ن`, `ر-ب-ص`, `ح-ي-ن`<br>Rasm: `إن هو إلا رجل به جنة فتربصوا به حتى حين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:26`** | `ق-و-ل`, `ر-ب-ب`, `ن-ص-ر`, `ك-ذ-ب`<br>Rasm: `قال رب ٱنصرنى بما كذبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:27`** | `و-ح-ي`, `ص-ن-ع`, `ف-ل-ك`, `ع-ي-ن`, `ج-ي-أ`, `أ-م-ر`, `ف-و-ر`, `س-ل-ك`, `ك-ل-ل`, `ز-و-ج`, `ث-ن-ي`, `أ-ه-ل`, `س-ب-ق`, `ق-و-ل`, `خ-ط-ب`, `ظ-ل-م`, `غ-ر-ق`<br>Rasm: `فأوحينا إليه أن ٱصنع ٱلفلك بأعيننا ووحينا فإذا جاء أمرنا وفار ٱلتنور فٱسلك فيها من كل زوجين ٱثنين وأهلك إلا من سبق عليه ٱلقول منهم ولا تخطبنى فى ٱلذين ظلموا إنهم مغرقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:28`** | `س-و-ي`, `ف-ل-ك`, `ق-و-ل`, `ح-م-د`, `أ-ل-ه`, `ن-ج-و`, `ق-و-م`, `ظ-ل-م`<br>Rasm: `فإذا ٱستويت أنت ومن معك على ٱلفلك فقل ٱلحمد لله ٱلذى نجىنا من ٱلقوم ٱلظلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:29`** | `ق-و-ل`, `ر-ب-ب`, `ن-ز-ل`, `ب-ر-ك`, `خ-ي-ر`<br>Rasm: `وقل رب أنزلنى منزلا مباركا وأنت خير ٱلمنزلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:30`** | `أ-ي-ي`, `ك-و-ن`, `ب-ل-و`<br>Rasm: `إن فى ذلك لءايت وإن كنا لمبتلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:31`** | `ن-ش-أ`, `ب-ع-د`, `ق-ر-ن`, `أ-خ-ر`<br>Rasm: `ثم أنشأنا من بعدهم قرنا ءاخرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:32`** | `ر-س-ل`, `ع-ب-د`, `أ-ل-ه`, `غ-ي-ر`, `و-ق-ي`<br>Rasm: `فأرسلنا فيهم رسولا منهم أن ٱعبدوا ٱلله ما لكم من إله غيره أفلا تتقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:33`** | `ق-و-ل`, `م-ل-أ`, `ق-و-م`, `ك-ف-ر`, `ك-ذ-ب`, `ل-ق-ي`, `أ-خ-ر`, `ت-ر-ف`, `ح-ي-ي`, `د-ن-و`, `ب-ش-ر`, `م-ث-ل`, `أ-ك-ل`, `ش-ر-ب`<br>Rasm: `وقال ٱلملأ من قومه ٱلذين كفروا وكذبوا بلقاء ٱلءاخرة وأترفنهم فى ٱلحيوة ٱلدنيا ما هذا إلا بشر مثلكم يأكل مما تأكلون منه ويشرب مما تشربون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:34`** | `ط-و-ع`, `ب-ش-ر`, `م-ث-ل`, `خ-س-ر`<br>Rasm: `ولئن أطعتم بشرا مثلكم إنكم إذا لخسرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:35`** | `و-ع-د`, `م-و-ت`, `ك-و-ن`, `ت-ر-ب`, `ع-ظ-م`, `خ-ر-ج`<br>Rasm: `أيعدكم أنكم إذا متم وكنتم ترابا وعظما أنكم مخرجون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:36`** | `و-ع-د`<br>Rasm: `هيهات هيهات لما توعدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:37`** | `ح-ي-ي`, `د-ن-و`, `م-و-ت`, `ب-ع-ث`<br>Rasm: `إن هى إلا حياتنا ٱلدنيا نموت ونحيا وما نحن بمبعوثين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:38`** | `ر-ج-ل`, `ف-ر-ي`, `أ-ل-ه`, `ك-ذ-ب`, `أ-م-ن`<br>Rasm: `إن هو إلا رجل ٱفترى على ٱلله كذبا وما نحن له بمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:39`** | `ق-و-ل`, `ر-ب-ب`, `ن-ص-ر`, `ك-ذ-ب`<br>Rasm: `قال رب ٱنصرنى بما كذبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:40`** | `ق-و-ل`, `ق-ل-ل`, `ص-ب-ح`, `ن-د-م`<br>Rasm: `قال عما قليل ليصبحن ندمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:41`** | `أ-خ-ذ`, `ص-ي-ح`, `ح-ق-ق`, `ج-ع-ل`, `غ-ث-و`, `ب-ع-د`, `ق-و-م`, `ظ-ل-م`<br>Rasm: `فأخذتهم ٱلصيحة بٱلحق فجعلنهم غثاء فبعدا للقوم ٱلظلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:42`** | `ن-ش-أ`, `ب-ع-د`, `ق-ر-ن`, `أ-خ-ر`<br>Rasm: `ثم أنشأنا من بعدهم قرونا ءاخرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:43`** | `س-ب-ق`, `أ-م-م`, `أ-ج-ل`, `أ-خ-ر`<br>Rasm: `ما تسبق من أمة أجلها وما يستـخرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:44`** | `ر-س-ل`, `و-ت-ر`, `ك-ل-ل`, `ج-ي-أ`, `أ-م-م`, `ك-ذ-ب`, `ت-ب-ع`, `ب-ع-ض`, `ج-ع-ل`, `ح-د-ث`, `ب-ع-د`, `ق-و-م`, `أ-م-ن`<br>Rasm: `ثم أرسلنا رسلنا تترا كل ما جاء أمة رسولها كذبوه فأتبعنا بعضهم بعضا وجعلنهم أحاديث فبعدا لقوم لا يؤمنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:45`** | `ر-س-ل`, `أ-خ-و`, `أ-ي-ي`, `س-ل-ط`, `ب-ي-ن`<br>Rasm: `ثم أرسلنا موسى وأخاه هرون بـايتنا وسلطن مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:46`** | `م-ل-أ`, `ك-ب-ر`, `ك-و-ن`, `ق-و-م`, `ع-ل-و`<br>Rasm: `إلى فرعون وملإيه فٱستكبروا وكانوا قوما عالين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:47`** | `ق-و-ل`, `أ-م-ن`, `ب-ش-ر`, `م-ث-ل`, `ق-و-م`, `ع-ب-د`<br>Rasm: `فقالوا أنؤمن لبشرين مثلنا وقومهما لنا عبدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:48`** | `ك-ذ-ب`, `ك-و-ن`, `ه-ل-ك`<br>Rasm: `فكذبوهما فكانوا من ٱلمهلكين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:49`** | `أ-ت-ي`, `ك-ت-ب`, `ه-د-ي`<br>Rasm: `ولقد ءاتينا موسى ٱلكتب لعلهم يهتدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:50`** | `ج-ع-ل`, `ب-ن-ي`, `أ-م-م`, `أ-ي-ي`, `أ-و-ي`, `ر-ب-و`, `ق-ر-ر`, `ع-ي-ن`<br>Rasm: `وجعلنا ٱبن مريم وأمه ءاية وءاوينهما إلى ربوة ذات قرار ومعين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:51`** | `ر-س-ل`, `أ-ك-ل`, `ط-ي-ب`, `ع-م-ل`, `ص-ل-ح`, `ع-ل-م`<br>Rasm: `يأيها ٱلرسل كلوا من ٱلطيبت وٱعملوا صلحا إنى بما تعملون عليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:52`** | `أ-م-م`, `و-ح-د`, `ر-ب-ب`, `و-ق-ي`<br>Rasm: `وإن هذه أمتكم أمة وحدة وأنا ربكم فٱتقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:53`** | `ق-ط-ع`, `أ-م-ر`, `ب-ي-ن`, `ز-ب-ر`, `ك-ل-ل`, `ح-ز-ب`, `ف-ر-ح`<br>Rasm: `فتقطعوا أمرهم بينهم زبرا كل حزب بما لديهم فرحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:54`** | `و-ذ-ر`, `غ-م-ر`, `ح-ي-ن`<br>Rasm: `فذرهم فى غمرتهم حتى حين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:55`** | `ح-س-ب`, `م-د-د`, `م-و-ل`, `ب-ن-ي`<br>Rasm: `أيحسبون أنما نمدهم به من مال وبنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:56`** | `س-ر-ع`, `خ-ي-ر`, `ش-ع-ر`<br>Rasm: `نسارع لهم فى ٱلخيرت بل لا يشعرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:57`** | `خ-ش-ي`, `ر-ب-ب`, `ش-ف-ق`<br>Rasm: `إن ٱلذين هم من خشية ربهم مشفقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:58`** | `أ-ي-ي`, `ر-ب-ب`, `أ-م-ن`<br>Rasm: `وٱلذين هم بـايت ربهم يؤمنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:59`** | `ر-ب-ب`, `ش-ر-ك`<br>Rasm: `وٱلذين هم بربهم لا يشركون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:60`** | `أ-ت-ي`, `ق-ل-ب`, `و-ج-ل`, `ر-ب-ب`, `ر-ج-ع`<br>Rasm: `وٱلذين يؤتون ما ءاتوا وقلوبهم وجلة أنهم إلى ربهم رجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:61`** | `س-ر-ع`, `خ-ي-ر`, `س-ب-ق`<br>Rasm: `أولئك يسرعون فى ٱلخيرت وهم لها سبقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:62`** | `ك-ل-ف`, `ن-ف-س`, `و-س-ع`, `ك-ت-ب`, `ن-ط-ق`, `ح-ق-ق`, `ظ-ل-م`<br>Rasm: `ولا نكلف نفسا إلا وسعها ولدينا كتب ينطق بٱلحق وهم لا يظلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:63`** | `ق-ل-ب`, `غ-م-ر`, `ع-م-ل`, `د-و-ن`<br>Rasm: `بل قلوبهم فى غمرة من هذا ولهم أعمل من دون ذلك هم لها عملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:64`** | `أ-خ-ذ`, `ت-ر-ف`, `ع-ذ-ب`, `ج-أ-ر`<br>Rasm: `حتى إذا أخذنا مترفيهم بٱلعذاب إذا هم يجـرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:65`** | `ج-أ-ر`, `ي-و-م`, `ن-ص-ر`<br>Rasm: `لا تجـروا ٱليوم إنكم منا لا تنصرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:66`** | `ك-و-ن`, `أ-ي-ي`, `ت-ل-و`, `ع-ق-ب`, `ن-ك-ص`<br>Rasm: `قد كانت ءايتى تتلى عليكم فكنتم على أعقبكم تنكصون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:67`** | `ك-ب-ر`, `س-م-ر`, `ه-ج-ر`<br>Rasm: `مستكبرين به سمرا تهجرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:68`** | `د-ب-ر`, `ق-و-ل`, `ج-ي-أ`, `أ-ت-ي`, `أ-ب-و`, `أ-و-ل`<br>Rasm: `أفلم يدبروا ٱلقول أم جاءهم ما لم يأت ءاباءهم ٱلأولين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:69`** | `ع-ر-ف`, `ر-س-ل`, `ن-ك-ر`<br>Rasm: `أم لم يعرفوا رسولهم فهم له منكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:70`** | `ق-و-ل`, `ج-ن-ن`, `ج-ي-أ`, `ح-ق-ق`, `ك-ث-ر`, `ك-ر-ه`<br>Rasm: `أم يقولون به جنة بل جاءهم بٱلحق وأكثرهم للحق كرهون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:71`** | `ت-ب-ع`, `ح-ق-ق`, `ه-و-ي`, `ف-س-د`, `س-م-و`, `أ-ر-ض`, `أ-ت-ي`, `ذ-ك-ر`, `ع-ر-ض`<br>Rasm: `ولو ٱتبع ٱلحق أهواءهم لفسدت ٱلسموت وٱلأرض ومن فيهن بل أتينهم بذكرهم فهم عن ذكرهم معرضون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:72`** | `س-أ-ل`, `خ-ر-ج`, `ر-ب-ب`, `خ-ي-ر`, `ر-ز-ق`<br>Rasm: `أم تسـلهم خرجا فخراج ربك خير وهو خير ٱلرزقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:73`** | `د-ع-و`, `ص-ر-ط`, `ق-و-م`<br>Rasm: `وإنك لتدعوهم إلى صرط مستقيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:74`** | `أ-م-ن`, `أ-خ-ر`, `ص-ر-ط`, `ن-ك-ب`<br>Rasm: `وإن ٱلذين لا يؤمنون بٱلءاخرة عن ٱلصرط لنكبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:75`** | `ر-ح-م`, `ك-ش-ف`, `ض-ر-ر`, `ل-ج-ج`, `ط-غ-ي`, `ع-م-ه`<br>Rasm: `ولو رحمنهم وكشفنا ما بهم من ضر للجوا فى طغينهم يعمهون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:76`** | `أ-خ-ذ`, `ع-ذ-ب`, `ك-ي-ن`, `ر-ب-ب`, `ض-ر-ع`<br>Rasm: `ولقد أخذنهم بٱلعذاب فما ٱستكانوا لربهم وما يتضرعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:77`** | `ف-ت-ح`, `ب-و-ب`, `ع-ذ-ب`, `ش-د-د`, `ب-ل-س`<br>Rasm: `حتى إذا فتحنا عليهم بابا ذا عذاب شديد إذا هم فيه مبلسون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:78`** | `ن-ش-أ`, `س-م-ع`, `ب-ص-ر`, `ف-أ-د`, `ق-ل-ل`, `ش-ك-ر`<br>Rasm: `وهو ٱلذى أنشأ لكم ٱلسمع وٱلأبصر وٱلأفـدة قليلا ما تشكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:79`** | `ذ-ر-أ`, `أ-ر-ض`, `ح-ش-ر`<br>Rasm: `وهو ٱلذى ذرأكم فى ٱلأرض وإليه تحشرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:80`** | `ح-ي-ي`, `م-و-ت`, `خ-ل-ف`, `ل-ي-ل`, `ن-ه-ر`, `ع-ق-ل`<br>Rasm: `وهو ٱلذى يحى ويميت وله ٱختلف ٱليل وٱلنهار أفلا تعقلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:81`** | `ق-و-ل`, `م-ث-ل`, `أ-و-ل`<br>Rasm: `بل قالوا مثل ما قال ٱلأولون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:82`** | `ق-و-ل`, `م-و-ت`, `ك-و-ن`, `ت-ر-ب`, `ع-ظ-م`, `ب-ع-ث`<br>Rasm: `قالوا أءذا متنا وكنا ترابا وعظما أءنا لمبعوثون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:83`** | `و-ع-د`, `أ-ب-و`, `ق-ب-ل`, `س-ط-ر`, `أ-و-ل`<br>Rasm: `لقد وعدنا نحن وءاباؤنا هذا من قبل إن هذا إلا أسطير ٱلأولين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:84`** | `ق-و-ل`, `أ-ر-ض`, `ك-و-ن`, `ع-ل-م`<br>Rasm: `قل لمن ٱلأرض ومن فيها إن كنتم تعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:85`** | `ق-و-ل`, `أ-ل-ه`, `ذ-ك-ر`<br>Rasm: `سيقولون لله قل أفلا تذكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:86`** | `ق-و-ل`, `ر-ب-ب`, `س-م-و`, `س-ب-ع`, `ع-ر-ش`, `ع-ظ-م`<br>Rasm: `قل من رب ٱلسموت ٱلسبع ورب ٱلعرش ٱلعظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:87`** | `ق-و-ل`, `أ-ل-ه`, `و-ق-ي`<br>Rasm: `سيقولون لله قل أفلا تتقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:88`** | `ق-و-ل`, `ي-د-ي`, `م-ل-ك`, `ك-ل-ل`, `ش-ي-أ`, `ج-و-ر`, `ك-و-ن`, `ع-ل-م`<br>Rasm: `قل من بيده ملكوت كل شىء وهو يجير ولا يجار عليه إن كنتم تعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:89`** | `ق-و-ل`, `أ-ل-ه`, `أ-ن-ي`, `س-ح-ر`<br>Rasm: `سيقولون لله قل فأنى تسحرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:90`** | `أ-ت-ي`, `ح-ق-ق`, `ك-ذ-ب`<br>Rasm: `بل أتينهم بٱلحق وإنهم لكذبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:91`** | `أ-خ-ذ`, `أ-ل-ه`, `و-ل-د`, `ك-و-ن`, `ذ-ه-ب`, `ك-ل-ل`, `خ-ل-ق`, `ع-ل-و`, `ب-ع-ض`, `س-ب-ح`, `و-ص-ف`<br>Rasm: `ما ٱتخذ ٱلله من ولد وما كان معه من إله إذا لذهب كل إله بما خلق ولعلا بعضهم على بعض سبحن ٱلله عما يصفون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:92`** | `ع-ل-م`, `غ-ي-ب`, `ش-ه-د`, `ع-ل-و`, `ش-ر-ك`<br>Rasm: `علم ٱلغيب وٱلشهدة فتعلى عما يشركون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:93`** | `ق-و-ل`, `ر-ب-ب`, `ر-أ-ي`, `و-ع-د`<br>Rasm: `قل رب إما ترينى ما يوعدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:94`** | `ر-ب-ب`, `ج-ع-ل`, `ق-و-م`, `ظ-ل-م`<br>Rasm: `رب فلا تجعلنى فى ٱلقوم ٱلظلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:95`** | `ر-أ-ي`, `و-ع-د`, `ق-د-ر`<br>Rasm: `وإنا على أن نريك ما نعدهم لقدرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:96`** | `د-ف-ع`, `ح-س-ن`, `س-و-أ`, `ع-ل-م`, `و-ص-ف`<br>Rasm: `ٱدفع بٱلتى هى أحسن ٱلسيئة نحن أعلم بما يصفون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:97`** | `ق-و-ل`, `ر-ب-ب`, `ع-و-ذ`, `ه-م-ز`, `ش-ط-ن`<br>Rasm: `وقل رب أعوذ بك من همزت ٱلشيطين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:98`** | `ع-و-ذ`, `ر-ب-ب`, `ح-ض-ر`<br>Rasm: `وأعوذ بك رب أن يحضرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:99`** | `ج-ي-أ`, `أ-ح-د`, `م-و-ت`, `ق-و-ل`, `ر-ب-ب`, `ر-ج-ع`<br>Rasm: `حتى إذا جاء أحدهم ٱلموت قال رب ٱرجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:100`** | `ع-م-ل`, `ص-ل-ح`, `ت-ر-ك`, `ك-ل-م`, `ق-و-ل`, `و-ر-ي`, `ي-و-م`, `ب-ع-ث`<br>Rasm: `لعلى أعمل صلحا فيما تركت كلا إنها كلمة هو قائلها ومن ورائهم برزخ إلى يوم يبعثون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:101`** | `ن-ف-خ`, `ص-و-ر`, `ن-س-ب`, `ب-ي-ن`, `س-أ-ل`<br>Rasm: `فإذا نفخ فى ٱلصور فلا أنساب بينهم يومئذ ولا يتساءلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:102`** | `ث-ق-ل`, `و-ز-ن`, `ف-ل-ح`<br>Rasm: `فمن ثقلت موزينه فأولئك هم ٱلمفلحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:103`** | `خ-ف-ف`, `و-ز-ن`, `خ-س-ر`, `ن-ف-س`, `خ-ل-د`<br>Rasm: `ومن خفت موزينه فأولئك ٱلذين خسروا أنفسهم فى جهنم خلدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:104`** | `ل-ف-ح`, `و-ج-ه`, `ن-و-ر`, `ك-ل-ح`<br>Rasm: `تلفح وجوههم ٱلنار وهم فيها كلحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:105`** | `ك-و-ن`, `أ-ي-ي`, `ت-ل-و`, `ك-ذ-ب`<br>Rasm: `ألم تكن ءايتى تتلى عليكم فكنتم بها تكذبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:106`** | `ق-و-ل`, `ر-ب-ب`, `غ-ل-ب`, `ش-ق-و`, `ك-و-ن`, `ق-و-م`, `ض-ل-ل`<br>Rasm: `قالوا ربنا غلبت علينا شقوتنا وكنا قوما ضالين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:107`** | `ر-ب-ب`, `خ-ر-ج`, `ع-و-د`, `ظ-ل-م`<br>Rasm: `ربنا أخرجنا منها فإن عدنا فإنا ظلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:108`** | `ق-و-ل`, `خ-س-أ`, `ك-ل-م`<br>Rasm: `قال ٱخسـوا فيها ولا تكلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:109`** | `ك-و-ن`, `ف-ر-ق`, `ع-ب-د`, `ق-و-ل`, `ر-ب-ب`, `أ-م-ن`, `غ-ف-ر`, `ر-ح-م`, `خ-ي-ر`<br>Rasm: `إنه كان فريق من عبادى يقولون ربنا ءامنا فٱغفر لنا وٱرحمنا وأنت خير ٱلرحمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:110`** | `أ-خ-ذ`, `س-خ-ر`, `ن-س-ي`, `ذ-ك-ر`, `ك-و-ن`, `ض-ح-ك`<br>Rasm: `فٱتخذتموهم سخريا حتى أنسوكم ذكرى وكنتم منهم تضحكون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:111`** | `ج-ز-ي`, `ي-و-م`, `ص-ب-ر`, `ف-و-ز`<br>Rasm: `إنى جزيتهم ٱليوم بما صبروا أنهم هم ٱلفائزون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:112`** | `ق-و-ل`, `ل-ب-ث`, `أ-ر-ض`, `ع-د-د`, `س-ن-و`<br>Rasm: `قل كم لبثتم فى ٱلأرض عدد سنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:113`** | `ق-و-ل`, `ل-ب-ث`, `ي-و-م`, `ب-ع-ض`, `س-أ-ل`, `ع-د-د`<br>Rasm: `قالوا لبثنا يوما أو بعض يوم فسـل ٱلعادين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:114`** | `ق-و-ل`, `ل-ب-ث`, `ق-ل-ل`, `ك-و-ن`, `ع-ل-م`<br>Rasm: `قل إن لبثتم إلا قليلا لو أنكم كنتم تعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:115`** | `ح-س-ب`, `خ-ل-ق`, `ع-ب-ث`, `ر-ج-ع`<br>Rasm: `أفحسبتم أنما خلقنكم عبثا وأنكم إلينا لا ترجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:116`** | `ع-ل-و`, `أ-ل-ه`, `م-ل-ك`, `ح-ق-ق`, `ر-ب-ب`, `ع-ر-ش`, `ك-ر-م`<br>Rasm: `فتعلى ٱلله ٱلملك ٱلحق لا إله إلا هو رب ٱلعرش ٱلكريم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:117`** | `د-ع-و`, `أ-ل-ه`, `أ-خ-ر`, `ب-ر-ه-ن`, `ح-س-ب`, `ع-ن-د`, `ر-ب-ب`, `ف-ل-ح`, `ك-ف-ر`<br>Rasm: `ومن يدع مع ٱلله إلها ءاخر لا برهن له به فإنما حسابه عند ربه إنه لا يفلح ٱلكفرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`23:118`** | `ق-و-ل`, `ر-ب-ب`, `غ-ف-ر`, `ر-ح-م`, `خ-ي-ر`<br>Rasm: `وقل رب ٱغفر وٱرحم وأنت خير ٱلرحمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |

---

## 24. Nûr Suresi (النور — `24:1`–`24:64`)
- **Kaynak:** `surahs/024_nur.json` | **Ayet Sayısı:** `64` | **Benzersiz Kök:** `287` | **Sürüm:** `v1.0`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`24:1`** | `س-و-ر`, `ن-ز-ل`, `ف-ر-ض`, `أ-ي-ي`, `ب-ي-ن`, `ذ-ك-ر`<br>Rasm: `سورة أنزلنها وفرضنها وأنزلنا فيها ءايت بينت لعلكم تذكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:2`** | `ز-ن-ي`, `ج-ل-د`, `ك-ل-ل`, `و-ح-د`, `م-أ-ي`, `أ-خ-ذ`, `ر-أ-ف`, `د-ي-ن`, `أ-ل-ه`, `ك-و-ن`, `أ-م-ن`, `ي-و-م`, `أ-خ-ر`, `ش-ه-د`, `ع-ذ-ب`, `ط-و-ف`<br>Rasm: `ٱلزانية وٱلزانى فٱجلدوا كل وحد منهما مائة جلدة ولا تأخذكم بهما رأفة فى دين ٱلله إن كنتم تؤمنون بٱلله وٱليوم ٱلءاخر وليشهد عذابهما طائفة من ٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:3`** | `ز-ن-ي`, `ن-ك-ح`, `ش-ر-ك`, `ح-ر-م`, `أ-م-ن`<br>Rasm: `ٱلزانى لا ينكح إلا زانية أو مشركة وٱلزانية لا ينكحها إلا زان أو مشرك وحرم ذلك على ٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:4`** | `ر-م-ي`, `ح-ص-ن`, `أ-ت-ي`, `ر-ب-ع`, `ش-ه-د`, `ج-ل-د`, `ث-م-ن`, `ق-ب-ل`, `أ-ب-د`, `ف-س-ق`<br>Rasm: `وٱلذين يرمون ٱلمحصنت ثم لم يأتوا بأربعة شهداء فٱجلدوهم ثمنين جلدة ولا تقبلوا لهم شهدة أبدا وأولئك هم ٱلفسقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:5`** | `ت-و-ب`, `ب-ع-د`, `ص-ل-ح`, `أ-ل-ه`, `غ-ف-ر`, `ر-ح-م`<br>Rasm: `إلا ٱلذين تابوا من بعد ذلك وأصلحوا فإن ٱلله غفور رحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:6`** | `ر-م-ي`, `ز-و-ج`, `ك-و-ن`, `ش-ه-د`, `ن-ف-س`, `أ-ح-د`, `ر-ب-ع`, `أ-ل-ه`, `ص-د-ق`<br>Rasm: `وٱلذين يرمون أزوجهم ولم يكن لهم شهداء إلا أنفسهم فشهدة أحدهم أربع شهدت بٱلله إنه لمن ٱلصدقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:7`** | `خ-م-س`, `ل-ع-ن`, `أ-ل-ه`, `ك-و-ن`, `ك-ذ-ب`<br>Rasm: `وٱلخمسة أن لعنت ٱلله عليه إن كان من ٱلكذبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:8`** | `د-ر-أ`, `ع-ذ-ب`, `ش-ه-د`, `ر-ب-ع`, `أ-ل-ه`, `ك-ذ-ب`<br>Rasm: `ويدرؤا عنها ٱلعذاب أن تشهد أربع شهدت بٱلله إنه لمن ٱلكذبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:9`** | `خ-م-س`, `غ-ض-ب`, `أ-ل-ه`, `ك-و-ن`, `ص-د-ق`<br>Rasm: `وٱلخمسة أن غضب ٱلله عليها إن كان من ٱلصدقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:10`** | `ف-ض-ل`, `أ-ل-ه`, `ر-ح-م`, `ت-و-ب`, `ح-ك-م`<br>Rasm: `ولولا فضل ٱلله عليكم ورحمته وأن ٱلله تواب حكيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:11`** | `ج-ي-أ`, `أ-ف-ك`, `ع-ص-ب`, `ح-س-ب`, `ش-ر-ر`, `خ-ي-ر`, `ك-ل-ل`, `م-ر-أ`, `ك-س-ب`, `أ-ث-م`, `و-ل-ي`, `ك-ب-ر`, `ع-ذ-ب`, `ع-ظ-م`<br>Rasm: `إن ٱلذين جاءو بٱلإفك عصبة منكم لا تحسبوه شرا لكم بل هو خير لكم لكل ٱمرئ منهم ما ٱكتسب من ٱلإثم وٱلذى تولى كبره منهم له عذاب عظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:12`** | `س-م-ع`, `ظ-ن-ن`, `أ-م-ن`, `ن-ف-س`, `خ-ي-ر`, `ق-و-ل`, `أ-ف-ك`, `ب-ي-ن`<br>Rasm: `لولا إذ سمعتموه ظن ٱلمؤمنون وٱلمؤمنت بأنفسهم خيرا وقالوا هذا إفك مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:13`** | `ج-ي-أ`, `ر-ب-ع`, `ش-ه-د`, `أ-ت-ي`, `ع-ن-د`, `أ-ل-ه`, `ك-ذ-ب`<br>Rasm: `لولا جاءو عليه بأربعة شهداء فإذ لم يأتوا بٱلشهداء فأولئك عند ٱلله هم ٱلكذبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:14`** | `ف-ض-ل`, `أ-ل-ه`, `ر-ح-م`, `د-ن-و`, `أ-خ-ر`, `م-س-س`, `ف-ي-ض`, `ع-ذ-ب`, `ع-ظ-م`<br>Rasm: `ولولا فضل ٱلله عليكم ورحمته فى ٱلدنيا وٱلءاخرة لمسكم فى ما أفضتم فيه عذاب عظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:15`** | `ل-ق-ي`, `ل-س-ن`, `ق-و-ل`, `ف-و-ه`, `ل-ي-س`, `ع-ل-م`, `ح-س-ب`, `ه-و-ن`, `ع-ن-د`, `أ-ل-ه`, `ع-ظ-م`<br>Rasm: `إذ تلقونه بألسنتكم وتقولون بأفواهكم ما ليس لكم به علم وتحسبونه هينا وهو عند ٱلله عظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:16`** | `س-م-ع`, `ق-و-ل`, `ك-و-ن`, `ك-ل-م`, `س-ب-ح`, `ب-ه-ت`, `ع-ظ-م`<br>Rasm: `ولولا إذ سمعتموه قلتم ما يكون لنا أن نتكلم بهذا سبحنك هذا بهتن عظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:17`** | `و-ع-ظ`, `أ-ل-ه`, `ع-و-د`, `م-ث-ل`, `أ-ب-د`, `ك-و-ن`, `أ-م-ن`<br>Rasm: `يعظكم ٱلله أن تعودوا لمثله أبدا إن كنتم مؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:18`** | `ب-ي-ن`, `أ-ل-ه`, `أ-ي-ي`, `ع-ل-م`, `ح-ك-م`<br>Rasm: `ويبين ٱلله لكم ٱلءايت وٱلله عليم حكيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:19`** | `ح-ب-ب`, `ش-ي-ع`, `ف-ح-ش`, `أ-م-ن`, `ع-ذ-ب`, `أ-ل-م`, `د-ن-و`, `أ-خ-ر`, `أ-ل-ه`, `ع-ل-م`<br>Rasm: `إن ٱلذين يحبون أن تشيع ٱلفحشة فى ٱلذين ءامنوا لهم عذاب أليم فى ٱلدنيا وٱلءاخرة وٱلله يعلم وأنتم لا تعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:20`** | `ف-ض-ل`, `أ-ل-ه`, `ر-ح-م`, `ر-أ-ف`<br>Rasm: `ولولا فضل ٱلله عليكم ورحمته وأن ٱلله رءوف رحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:21`** | `أ-م-ن`, `ت-ب-ع`, `خ-ط-و`, `ش-ط-ن`, `أ-م-ر`, `ف-ح-ش`, `ن-ك-ر`, `ف-ض-ل`, `أ-ل-ه`, `ر-ح-م`, `ز-ك-و`, `أ-ح-د`, `أ-ب-د`, `ش-ي-أ`, `س-م-ع`, `ع-ل-م`<br>Rasm: `يأيها ٱلذين ءامنوا لا تتبعوا خطوت ٱلشيطن ومن يتبع خطوت ٱلشيطن فإنه يأمر بٱلفحشاء وٱلمنكر ولولا فضل ٱلله عليكم ورحمته ما زكى منكم من أحد أبدا ولكن ٱلله يزكى من يشاء وٱلله سميع عليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:22`** | `أ-ل-و`, `أ-و-ل`, `ف-ض-ل`, `و-س-ع`, `أ-ت-ي`, `ق-ر-ب`, `س-ك-ن`, `ه-ج-ر`, `س-ب-ل`, `أ-ل-ه`, `ع-ف-و`, `ص-ف-ح`, `ح-ب-ب`, `غ-ف-ر`, `ر-ح-م`<br>Rasm: `ولا يأتل أولوا ٱلفضل منكم وٱلسعة أن يؤتوا أولى ٱلقربى وٱلمسكين وٱلمهجرين فى سبيل ٱلله وليعفوا وليصفحوا ألا تحبون أن يغفر ٱلله لكم وٱلله غفور رحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:23`** | `ر-م-ي`, `ح-ص-ن`, `غ-ف-ل`, `أ-م-ن`, `ل-ع-ن`, `د-ن-و`, `أ-خ-ر`, `ع-ذ-ب`, `ع-ظ-م`<br>Rasm: `إن ٱلذين يرمون ٱلمحصنت ٱلغفلت ٱلمؤمنت لعنوا فى ٱلدنيا وٱلءاخرة ولهم عذاب عظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:24`** | `ي-و-م`, `ش-ه-د`, `ل-س-ن`, `ي-د-ي`, `ر-ج-ل`, `ك-و-ن`, `ع-م-ل`<br>Rasm: `يوم تشهد عليهم ألسنتهم وأيديهم وأرجلهم بما كانوا يعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:25`** | `و-ف-ي`, `أ-ل-ه`, `د-ي-ن`, `ح-ق-ق`, `ع-ل-م`, `ب-ي-ن`<br>Rasm: `يومئذ يوفيهم ٱلله دينهم ٱلحق ويعلمون أن ٱلله هو ٱلحق ٱلمبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:26`** | `خ-ب-ث`, `ط-ي-ب`, `ب-ر-أ`, `ق-و-ل`, `غ-ف-ر`, `ر-ز-ق`, `ك-ر-م`<br>Rasm: `ٱلخبيثت للخبيثين وٱلخبيثون للخبيثت وٱلطيبت للطيبين وٱلطيبون للطيبت أولئك مبرءون مما يقولون لهم مغفرة ورزق كريم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:27`** | `أ-م-ن`, `د-خ-ل`, `ب-ي-ت`, `غ-ي-ر`, `أ-ن-س`, `س-ل-م`, `أ-ه-ل`, `خ-ي-ر`, `ذ-ك-ر`<br>Rasm: `يأيها ٱلذين ءامنوا لا تدخلوا بيوتا غير بيوتكم حتى تستأنسوا وتسلموا على أهلها ذلكم خير لكم لعلكم تذكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:28`** | `و-ج-د`, `أ-ح-د`, `د-خ-ل`, `أ-ذ-ن`, `ق-و-ل`, `ر-ج-ع`, `ز-ك-و`, `أ-ل-ه`, `ع-م-ل`, `ع-ل-م`<br>Rasm: `فإن لم تجدوا فيها أحدا فلا تدخلوها حتى يؤذن لكم وإن قيل لكم ٱرجعوا فٱرجعوا هو أزكى لكم وٱلله بما تعملون عليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:29`** | `ل-ي-س`, `ج-ن-ح`, `د-خ-ل`, `ب-ي-ت`, `غ-ي-ر`, `س-ك-ن`, `م-ت-ع`, `أ-ل-ه`, `ع-ل-م`, `ب-د-و`, `ك-ت-م`<br>Rasm: `ليس عليكم جناح أن تدخلوا بيوتا غير مسكونة فيها متع لكم وٱلله يعلم ما تبدون وما تكتمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:30`** | `ق-و-ل`, `أ-م-ن`, `غ-ض-ض`, `ب-ص-ر`, `ح-ف-ظ`, `ف-ر-ج`, `ز-ك-و`, `أ-ل-ه`, `خ-ب-ر`, `ص-ن-ع`<br>Rasm: `قل للمؤمنين يغضوا من أبصرهم ويحفظوا فروجهم ذلك أزكى لهم إن ٱلله خبير بما يصنعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:31`** | `ق-و-ل`, `أ-م-ن`, `غ-ض-ض`, `ب-ص-ر`, `ح-ف-ظ`, `ف-ر-ج`, `ب-د-و`, `ز-ي-ن`, `ظ-ه-ر`, `ض-ر-ب`, `خ-م-ر`, `ج-ي-ب`, `ب-ع-ل`, `أ-ب-و`, `ب-ن-ي`, `أ-خ-و`, `ن-س-و`, `م-ل-ك`, `ي-م-ن`, `ت-ب-ع`, `غ-ي-ر`, `أ-و-ل`, `أ-ر-ب`, `ر-ج-ل`, `ط-ف-ل`, `ع-و-ر`, `ع-ل-م`, `خ-ف-ي`, `ت-و-ب`, `أ-ل-ه`, `ج-م-ع`, `ف-ل-ح`<br>Rasm: `وقل للمؤمنت يغضضن من أبصرهن ويحفظن فروجهن ولا يبدين زينتهن إلا ما ظهر منها وليضربن بخمرهن على جيوبهن ولا يبدين زينتهن إلا لبعولتهن أو ءابائهن أو ءاباء بعولتهن أو أبنائهن أو أبناء بعولتهن أو إخونهن أو بنى إخونهن أو بنى أخوتهن أو نسائهن أو ما ملكت أيمنهن أو ٱلتبعين غير أولى ٱلإربة من ٱلرجال أو ٱلطفل ٱلذين لم يظهروا على عورت ٱلنساء ولا يضربن بأرجلهن ليعلم ما يخفين من زينتهن وتوبوا إلى ٱلله جميعا أيه ٱلمؤمنون لعلكم تفلحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:32`** | `ن-ك-ح`, `أ-ي-م`, `ص-ل-ح`, `ع-ب-د`, `أ-م-و`, `ك-و-ن`, `ف-ق-ر`, `غ-ن-ي`, `أ-ل-ه`, `ف-ض-ل`, `و-س-ع`, `ع-ل-م`<br>Rasm: `وأنكحوا ٱلأيمى منكم وٱلصلحين من عبادكم وإمائكم إن يكونوا فقراء يغنهم ٱلله من فضله وٱلله وسع عليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:33`** | `ع-ف-ف`, `و-ج-د`, `ن-ك-ح`, `غ-ن-ي`, `أ-ل-ه`, `ف-ض-ل`, `ب-غ-ي`, `ك-ت-ب`, `م-ل-ك`, `ي-م-ن`, `ع-ل-م`, `خ-ي-ر`, `أ-ت-ي`, `م-و-ل`, `ك-ر-ه`, `ف-ت-ي`, `ر-و-د`, `ح-ص-ن`, `ع-ر-ض`, `ح-ي-ي`, `د-ن-و`, `ب-ع-د`, `غ-ف-ر`, `ر-ح-م`<br>Rasm: `وليستعفف ٱلذين لا يجدون نكاحا حتى يغنيهم ٱلله من فضله وٱلذين يبتغون ٱلكتب مما ملكت أيمنكم فكاتبوهم إن علمتم فيهم خيرا وءاتوهم من مال ٱلله ٱلذى ءاتىكم ولا تكرهوا فتيتكم على ٱلبغاء إن أردن تحصنا لتبتغوا عرض ٱلحيوة ٱلدنيا ومن يكرههن فإن ٱلله من بعد إكرههن غفور رحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:34`** | `ن-ز-ل`, `أ-ي-ي`, `ب-ي-ن`, `م-ث-ل`, `خ-ل-و`, `ق-ب-ل`, `و-ع-ظ`, `و-ق-ي`<br>Rasm: `ولقد أنزلنا إليكم ءايت مبينت ومثلا من ٱلذين خلوا من قبلكم وموعظة للمتقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:35`** | `أ-ل-ه`, `ن-و-ر`, `س-م-و`, `أ-ر-ض`, `م-ث-ل`, `ش-ك-و`, `ص-ب-ح`, `ز-ج-ج`, `ك-و-ك-ب`, `د-ر-ر`, `و-ق-د`, `ش-ج-ر`, `ب-ر-ك`, `ز-ي-ت`, `ش-ر-ق`, `غ-ر-ب`, `ك-و-د`, `ض-و-أ`, `م-س-س`, `ه-د-ي`, `ش-ي-أ`, `ض-ر-ب`, `ن-و-س`, `ك-ل-ل`, `ع-ل-م`<br>Rasm: `ٱلله نور ٱلسموت وٱلأرض مثل نوره كمشكوة فيها مصباح ٱلمصباح فى زجاجة ٱلزجاجة كأنها كوكب درى يوقد من شجرة مبركة زيتونة لا شرقية ولا غربية يكاد زيتها يضىء ولو لم تمسسه نار نور على نور يهدى ٱلله لنوره من يشاء ويضرب ٱلله ٱلأمثل للناس وٱلله بكل شىء عليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:36`** | `ب-ي-ت`, `أ-ذ-ن`, `أ-ل-ه`, `ر-ف-ع`, `ذ-ك-ر`, `س-م-و`, `س-ب-ح`, `غ-د-و`, `أ-ص-ل`<br>Rasm: `فى بيوت أذن ٱلله أن ترفع ويذكر فيها ٱسمه يسبح له فيها بٱلغدو وٱلءاصال` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:37`** | `ر-ج-ل`, `ل-ه-و`, `ت-ج-ر`, `ب-ي-ع`, `ذ-ك-ر`, `أ-ل-ه`, `ق-و-م`, `ص-ل-و`, `أ-ت-ي`, `ز-ك-و`, `خ-و-ف`, `ي-و-م`, `ق-ل-ب`, `ب-ص-ر`<br>Rasm: `رجال لا تلهيهم تجرة ولا بيع عن ذكر ٱلله وإقام ٱلصلوة وإيتاء ٱلزكوة يخافون يوما تتقلب فيه ٱلقلوب وٱلأبصر` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:38`** | `ج-ز-ي`, `أ-ل-ه`, `ح-س-ن`, `ع-م-ل`, `ز-ي-د`, `ف-ض-ل`, `ر-ز-ق`, `ش-ي-أ`, `غ-ي-ر`, `ح-س-ب`<br>Rasm: `ليجزيهم ٱلله أحسن ما عملوا ويزيدهم من فضله وٱلله يرزق من يشاء بغير حساب` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:39`** | `ك-ف-ر`, `ع-م-ل`, `س-ر-ب`, `ق-و-ع`, `ح-س-ب`, `ظ-م-أ`, `م-و-ه`, `ج-ي-أ`, `و-ج-د`, `ش-ي-أ`, `أ-ل-ه`, `ع-ن-د`, `و-ف-ي`, `س-ر-ع`<br>Rasm: `وٱلذين كفروا أعملهم كسراب بقيعة يحسبه ٱلظمـان ماء حتى إذا جاءه لم يجده شيـا ووجد ٱلله عنده فوفىه حسابه وٱلله سريع ٱلحساب` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:40`** | `ظ-ل-م`, `ب-ح-ر`, `ل-ج-ج`, `غ-ش-و`, `م-و-ج`, `ف-و-ق`, `س-ح-ب`, `ب-ع-ض`, `خ-ر-ج`, `ي-د-ي`, `ك-و-د`, `ر-أ-ي`, `ج-ع-ل`, `أ-ل-ه`, `ن-و-ر`<br>Rasm: `أو كظلمت فى بحر لجى يغشىه موج من فوقه موج من فوقه سحاب ظلمت بعضها فوق بعض إذا أخرج يده لم يكد يرىها ومن لم يجعل ٱلله له نورا فما له من نور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:41`** | `ر-أ-ي`, `أ-ل-ه`, `س-ب-ح`, `س-م-و`, `أ-ر-ض`, `ط-ي-ر`, `ص-ف-ف`, `ك-ل-ل`, `ع-ل-م`, `ص-ل-و`, `ف-ع-ل`<br>Rasm: `ألم تر أن ٱلله يسبح له من فى ٱلسموت وٱلأرض وٱلطير صفت كل قد علم صلاته وتسبيحه وٱلله عليم بما يفعلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:42`** | `أ-ل-ه`, `م-ل-ك`, `س-م-و`, `أ-ر-ض`, `ص-ي-ر`<br>Rasm: `ولله ملك ٱلسموت وٱلأرض وإلى ٱلله ٱلمصير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:43`** | `ر-أ-ي`, `أ-ل-ه`, `ز-ج-و`, `س-ح-ب`, `أ-ل-ف`, `ب-ي-ن`, `ج-ع-ل`, `ر-ك-م`, `و-د-ق`, `خ-ر-ج`, `خ-ل-ل`, `ن-ز-ل`, `س-م-و`, `ج-ب-ل`, `ب-ر-د`, `ص-و-ب`, `ش-ي-أ`, `ص-ر-ف`, `ك-و-د`, `س-ن-و`, `ب-ر-ق`, `ذ-ه-ب`, `ب-ص-ر`<br>Rasm: `ألم تر أن ٱلله يزجى سحابا ثم يؤلف بينه ثم يجعله ركاما فترى ٱلودق يخرج من خلله وينزل من ٱلسماء من جبال فيها من برد فيصيب به من يشاء ويصرفه عن من يشاء يكاد سنا برقه يذهب بٱلأبصر` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:44`** | `ق-ل-ب`, `أ-ل-ه`, `ل-ي-ل`, `ن-ه-ر`, `ع-ب-ر`, `أ-و-ل`, `ب-ص-ر`<br>Rasm: `يقلب ٱلله ٱليل وٱلنهار إن فى ذلك لعبرة لأولى ٱلأبصر` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:45`** | `أ-ل-ه`, `خ-ل-ق`, `ك-ل-ل`, `د-ب-ب`, `م-و-ه`, `م-ش-ي`, `ب-ط-ن`, `ر-ج-ل`, `ر-ب-ع`, `ش-ي-أ`, `ق-د-ر`<br>Rasm: `وٱلله خلق كل دابة من ماء فمنهم من يمشى على بطنه ومنهم من يمشى على رجلين ومنهم من يمشى على أربع يخلق ٱلله ما يشاء إن ٱلله على كل شىء قدير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:46`** | `ن-ز-ل`, `أ-ي-ي`, `ب-ي-ن`, `أ-ل-ه`, `ه-د-ي`, `ش-ي-أ`, `ص-ر-ط`, `ق-و-م`<br>Rasm: `لقد أنزلنا ءايت مبينت وٱلله يهدى من يشاء إلى صرط مستقيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:47`** | `ق-و-ل`, `أ-م-ن`, `أ-ل-ه`, `ر-س-ل`, `ط-و-ع`, `و-ل-ي`, `ف-ر-ق`, `ب-ع-د`<br>Rasm: `ويقولون ءامنا بٱلله وبٱلرسول وأطعنا ثم يتولى فريق منهم من بعد ذلك وما أولئك بٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:48`** | `د-ع-و`, `أ-ل-ه`, `ر-س-ل`, `ح-ك-م`, `ب-ي-ن`, `ف-ر-ق`, `ع-ر-ض`<br>Rasm: `وإذا دعوا إلى ٱلله ورسوله ليحكم بينهم إذا فريق منهم معرضون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:49`** | `ك-و-ن`, `ح-ق-ق`, `أ-ت-ي`, `ذ-ع-ن`<br>Rasm: `وإن يكن لهم ٱلحق يأتوا إليه مذعنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:50`** | `ق-ل-ب`, `م-ر-ض`, `ر-ي-ب`, `خ-و-ف`, `ح-ي-ف`, `أ-ل-ه`, `ر-س-ل`, `ظ-ل-م`<br>Rasm: `أفى قلوبهم مرض أم ٱرتابوا أم يخافون أن يحيف ٱلله عليهم ورسوله بل أولئك هم ٱلظلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:51`** | `ك-و-ن`, `ق-و-ل`, `أ-م-ن`, `د-ع-و`, `أ-ل-ه`, `ر-س-ل`, `ح-ك-م`, `ب-ي-ن`, `س-م-ع`, `ط-و-ع`, `ف-ل-ح`<br>Rasm: `إنما كان قول ٱلمؤمنين إذا دعوا إلى ٱلله ورسوله ليحكم بينهم أن يقولوا سمعنا وأطعنا وأولئك هم ٱلمفلحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:52`** | `ط-و-ع`, `أ-ل-ه`, `ر-س-ل`, `خ-ش-ي`, `و-ق-ي`, `ف-و-ز`<br>Rasm: `ومن يطع ٱلله ورسوله ويخش ٱلله ويتقه فأولئك هم ٱلفائزون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:53`** | `ق-س-م`, `أ-ل-ه`, `ج-ه-د`, `ي-م-ن`, `أ-م-ر`, `خ-ر-ج`, `ق-و-ل`, `ط-و-ع`, `ع-ر-ف`, `خ-ب-ر`, `ع-م-ل`<br>Rasm: `وأقسموا بٱلله جهد أيمنهم لئن أمرتهم ليخرجن قل لا تقسموا طاعة معروفة إن ٱلله خبير بما تعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:54`** | `ق-و-ل`, `ط-و-ع`, `أ-ل-ه`, `ر-س-ل`, `و-ل-ي`, `ح-م-ل`, `ه-د-ي`, `ب-ل-غ`, `ب-ي-ن`<br>Rasm: `قل أطيعوا ٱلله وأطيعوا ٱلرسول فإن تولوا فإنما عليه ما حمل وعليكم ما حملتم وإن تطيعوه تهتدوا وما على ٱلرسول إلا ٱلبلغ ٱلمبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:55`** | `و-ع-د`, `أ-ل-ه`, `أ-م-ن`, `ع-م-ل`, `ص-ل-ح`, `خ-ل-ف`, `أ-ر-ض`, `ق-ب-ل`, `م-ك-ن`, `د-ي-ن`, `ر-ض-و`, `ب-د-ل`, `ب-ع-د`, `خ-و-ف`, `ع-ب-د`, `ش-ر-ك`, `ش-ي-أ`, `ك-ف-ر`, `ف-س-ق`<br>Rasm: `وعد ٱلله ٱلذين ءامنوا منكم وعملوا ٱلصلحت ليستخلفنهم فى ٱلأرض كما ٱستخلف ٱلذين من قبلهم وليمكنن لهم دينهم ٱلذى ٱرتضى لهم وليبدلنهم من بعد خوفهم أمنا يعبدوننى لا يشركون بى شيـا ومن كفر بعد ذلك فأولئك هم ٱلفسقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:56`** | `ق-و-م`, `ص-ل-و`, `أ-ت-ي`, `ز-ك-و`, `ط-و-ع`, `ر-س-ل`, `ر-ح-م`<br>Rasm: `وأقيموا ٱلصلوة وءاتوا ٱلزكوة وأطيعوا ٱلرسول لعلكم ترحمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:57`** | `ح-س-ب`, `ك-ف-ر`, `ع-ج-ز`, `أ-ر-ض`, `أ-و-ي`, `ن-و-ر`, `ب-أ-س`, `ص-ي-ر`<br>Rasm: `لا تحسبن ٱلذين كفروا معجزين فى ٱلأرض ومأوىهم ٱلنار ولبئس ٱلمصير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:58`** | `أ-م-ن`, `أ-ذ-ن`, `م-ل-ك`, `ي-م-ن`, `ب-ل-غ`, `ح-ل-م`, `ث-ل-ث`, `م-ر-ر`, `ق-ب-ل`, `ص-ل-و`, `ف-ج-ر`, `ح-ي-ن`, `و-ض-ع`, `ث-و-ب`, `ظ-ه-ر`, `ب-ع-د`, `ع-ش-و`, `ع-و-ر`, `ل-ي-س`, `ج-ن-ح`, `ط-و-ف`, `ب-ع-ض`, `ب-ي-ن`, `أ-ل-ه`, `أ-ي-ي`, `ع-ل-م`, `ح-ك-م`<br>Rasm: `يأيها ٱلذين ءامنوا ليستـذنكم ٱلذين ملكت أيمنكم وٱلذين لم يبلغوا ٱلحلم منكم ثلث مرت من قبل صلوة ٱلفجر وحين تضعون ثيابكم من ٱلظهيرة ومن بعد صلوة ٱلعشاء ثلث عورت لكم ليس عليكم ولا عليهم جناح بعدهن طوفون عليكم بعضكم على بعض كذلك يبين ٱلله لكم ٱلءايت وٱلله عليم حكيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:59`** | `ب-ل-غ`, `ط-ف-ل`, `ح-ل-م`, `أ-ذ-ن`, `ق-ب-ل`, `ب-ي-ن`, `أ-ل-ه`, `أ-ي-ي`, `ع-ل-م`, `ح-ك-م`<br>Rasm: `وإذا بلغ ٱلأطفل منكم ٱلحلم فليستـذنوا كما ٱستـذن ٱلذين من قبلهم كذلك يبين ٱلله لكم ءايته وٱلله عليم حكيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:60`** | `ق-ع-د`, `ن-س-و`, `ر-ج-و`, `ن-ك-ح`, `ل-ي-س`, `ج-ن-ح`, `و-ض-ع`, `ث-و-ب`, `غ-ي-ر`, `ب-ر-ج`, `ز-ي-ن`, `ع-ف-ف`, `خ-ي-ر`, `أ-ل-ه`, `س-م-ع`, `ع-ل-م`<br>Rasm: `وٱلقوعد من ٱلنساء ٱلتى لا يرجون نكاحا فليس عليهن جناح أن يضعن ثيابهن غير متبرجت بزينة وأن يستعففن خير لهن وٱلله سميع عليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:61`** | `ل-ي-س`, `ع-م-ي`, `ح-ر-ج`, `ع-ر-ج`, `م-ر-ض`, `ن-ف-س`, `أ-ك-ل`, `ب-ي-ت`, `أ-ب-و`, `أ-م-م`, `أ-خ-و`, `ع-م-م`, `خ-و-ل`, `م-ل-ك`, `ف-ت-ح`, `ص-د-ق`, `ج-ن-ح`, `ج-م-ع`, `ش-ت-ت`, `د-خ-ل`, `س-ل-م`, `ح-ي-ي`, `ع-ن-د`, `أ-ل-ه`, `ب-ر-ك`, `ط-ي-ب`, `ب-ي-ن`, `أ-ي-ي`, `ع-ق-ل`<br>Rasm: `ليس على ٱلأعمى حرج ولا على ٱلأعرج حرج ولا على ٱلمريض حرج ولا على أنفسكم أن تأكلوا من بيوتكم أو بيوت ءابائكم أو بيوت أمهتكم أو بيوت إخونكم أو بيوت أخوتكم أو بيوت أعممكم أو بيوت عمتكم أو بيوت أخولكم أو بيوت خلتكم أو ما ملكتم مفاتحه أو صديقكم ليس عليكم جناح أن تأكلوا جميعا أو أشتاتا فإذا دخلتم بيوتا فسلموا على أنفسكم تحية من عند ٱلله مبركة طيبة كذلك يبين ٱلله لكم ٱلءايت لعلكم تعقلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:62`** | `أ-م-ن`, `أ-ل-ه`, `ر-س-ل`, `ك-و-ن`, `أ-م-ر`, `ج-م-ع`, `ذ-ه-ب`, `أ-ذ-ن`, `ب-ع-ض`, `ش-أ-ن`, `ش-ي-أ`, `غ-ف-ر`, `ر-ح-م`<br>Rasm: `إنما ٱلمؤمنون ٱلذين ءامنوا بٱلله ورسوله وإذا كانوا معه على أمر جامع لم يذهبوا حتى يستـذنوه إن ٱلذين يستـذنونك أولئك ٱلذين يؤمنون بٱلله ورسوله فإذا ٱستـذنوك لبعض شأنهم فأذن لمن شئت منهم وٱستغفر لهم ٱلله إن ٱلله غفور رحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:63`** | `ج-ع-ل`, `د-ع-و`, `ر-س-ل`, `ب-ي-ن`, `ب-ع-ض`, `ع-ل-م`, `أ-ل-ه`, `س-ل-ل`, `ل-و-ذ`, `ح-ذ-ر`, `خ-ل-ف`, `أ-م-ر`, `ص-و-ب`, `ف-ت-ن`, `ع-ذ-ب`, `أ-ل-م`<br>Rasm: `لا تجعلوا دعاء ٱلرسول بينكم كدعاء بعضكم بعضا قد يعلم ٱلله ٱلذين يتسللون منكم لواذا فليحذر ٱلذين يخالفون عن أمره أن تصيبهم فتنة أو يصيبهم عذاب أليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`24:64`** | `أ-ل-ه`, `س-م-و`, `أ-ر-ض`, `ع-ل-م`, `ي-و-م`, `ر-ج-ع`, `ن-ب-أ`, `ع-م-ل`, `ك-ل-ل`, `ش-ي-أ`<br>Rasm: `ألا إن لله ما فى ٱلسموت وٱلأرض قد يعلم ما أنتم عليه ويوم يرجعون إليه فينبئهم بما عملوا وٱلله بكل شىء عليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |

---

## 25. Furkān Suresi (الفرقان — `25:1`–`25:77`)
- **Kaynak:** `surahs/025_furkan.json` | **Ayet Sayısı:** `77` | **Benzersiz Kök:** `250` | **Sürüm:** `v1.0`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`25:1`** | `ب-ر-ك`, `ن-ز-ل`, `ف-ر-ق`, `ع-ب-د`, `ك-و-ن`, `ع-ل-م`, `ن-ذ-ر`<br>Rasm: `تبارك ٱلذى نزل ٱلفرقان على عبده ليكون للعلمين نذيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:2`** | `م-ل-ك`, `س-م-و`, `أ-ر-ض`, `أ-خ-ذ`, `و-ل-د`, `ك-و-ن`, `ش-ر-ك`, `خ-ل-ق`, `ك-ل-ل`, `ش-ي-أ`, `ق-د-ر`<br>Rasm: `ٱلذى له ملك ٱلسموت وٱلأرض ولم يتخذ ولدا ولم يكن له شريك فى ٱلملك وخلق كل شىء فقدره تقديرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:3`** | `أ-خ-ذ`, `د-و-ن`, `أ-ل-ه`, `خ-ل-ق`, `ش-ي-أ`, `م-ل-ك`, `ن-ف-س`, `ض-ر-ر`, `ن-ف-ع`, `م-و-ت`, `ح-ي-ي`, `ن-ش-ر`<br>Rasm: `وٱتخذوا من دونه ءالهة لا يخلقون شيـا وهم يخلقون ولا يملكون لأنفسهم ضرا ولا نفعا ولا يملكون موتا ولا حيوة ولا نشورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:4`** | `ق-و-ل`, `ك-ف-ر`, `أ-ف-ك`, `ف-ر-ي`, `ع-و-ن`, `ق-و-م`, `أ-خ-ر`, `ج-ي-أ`, `ظ-ل-م`, `ز-و-ر`<br>Rasm: `وقال ٱلذين كفروا إن هذا إلا إفك ٱفترىه وأعانه عليه قوم ءاخرون فقد جاءو ظلما وزورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:5`** | `ق-و-ل`, `س-ط-ر`, `أ-و-ل`, `ك-ت-ب`, `م-ل-و`, `ب-ك-ر`, `أ-ص-ل`<br>Rasm: `وقالوا أسطير ٱلأولين ٱكتتبها فهى تملى عليه بكرة وأصيلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:6`** | `ق-و-ل`, `ن-ز-ل`, `ع-ل-م`, `س-ر-ر`, `س-م-و`, `أ-ر-ض`, `ك-و-ن`, `غ-ف-ر`, `ر-ح-م`<br>Rasm: `قل أنزله ٱلذى يعلم ٱلسر فى ٱلسموت وٱلأرض إنه كان غفورا رحيما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:7`** | `ق-و-ل`, `ر-س-ل`, `أ-ك-ل`, `ط-ع-م`, `م-ش-ي`, `س-و-ق`, `ن-ز-ل`, `م-ل-ك`, `ك-و-ن`, `ن-ذ-ر`<br>Rasm: `وقالوا مال هذا ٱلرسول يأكل ٱلطعام ويمشى فى ٱلأسواق لولا أنزل إليه ملك فيكون معه نذيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:8`** | `ل-ق-ي`, `ك-ن-ز`, `ك-و-ن`, `ج-ن-ن`, `أ-ك-ل`, `ق-و-ل`, `ظ-ل-م`, `ت-ب-ع`, `ر-ج-ل`, `س-ح-ر`<br>Rasm: `أو يلقى إليه كنز أو تكون له جنة يأكل منها وقال ٱلظلمون إن تتبعون إلا رجلا مسحورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:9`** | `ن-ظ-ر`, `ك-ي-ف`, `ض-ر-ب`, `م-ث-ل`, `ض-ل-ل`, `ط-و-ع`, `س-ب-ل`<br>Rasm: `ٱنظر كيف ضربوا لك ٱلأمثل فضلوا فلا يستطيعون سبيلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:10`** | `ب-ر-ك`, `ش-ي-أ`, `ج-ع-ل`, `خ-ي-ر`, `ج-ن-ن`, `ج-ر-ي`, `ت-ح-ت`, `ن-ه-ر`, `ق-ص-ر`<br>Rasm: `تبارك ٱلذى إن شاء جعل لك خيرا من ذلك جنت تجرى من تحتها ٱلأنهر ويجعل لك قصورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:11`** | `ك-ذ-ب`, `س-و-ع`, `ع-ت-د`, `س-ع-ر`<br>Rasm: `بل كذبوا بٱلساعة وأعتدنا لمن كذب بٱلساعة سعيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:12`** | `ر-أ-ي`, `ك-و-ن`, `ب-ع-د`, `س-م-ع`, `غ-ي-ظ`, `ز-ف-ر`<br>Rasm: `إذا رأتهم من مكان بعيد سمعوا لها تغيظا وزفيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:13`** | `ل-ق-ي`, `ك-و-ن`, `ض-ي-ق`, `ق-ر-ن`, `د-ع-و`, `ث-ب-ر`<br>Rasm: `وإذا ألقوا منها مكانا ضيقا مقرنين دعوا هنالك ثبورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:14`** | `د-ع-و`, `ي-و-م`, `ث-ب-ر`, `و-ح-د`, `ك-ث-ر`<br>Rasm: `لا تدعوا ٱليوم ثبورا وحدا وٱدعوا ثبورا كثيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:15`** | `ق-و-ل`, `خ-ي-ر`, `ج-ن-ن`, `خ-ل-د`, `و-ع-د`, `و-ق-ي`, `ك-و-ن`, `ج-ز-ي`, `ص-ي-ر`<br>Rasm: `قل أذلك خير أم جنة ٱلخلد ٱلتى وعد ٱلمتقون كانت لهم جزاء ومصيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:16`** | `ش-ي-أ`, `خ-ل-د`, `ك-و-ن`, `ر-ب-ب`, `و-ع-د`, `س-أ-ل`<br>Rasm: `لهم فيها ما يشاءون خلدين كان على ربك وعدا مسـولا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:17`** | `ي-و-م`, `ح-ش-ر`, `ع-ب-د`, `د-و-ن`, `أ-ل-ه`, `ق-و-ل`, `ض-ل-ل`, `س-ب-ل`<br>Rasm: `ويوم يحشرهم وما يعبدون من دون ٱلله فيقول ءأنتم أضللتم عبادى هؤلاء أم هم ضلوا ٱلسبيل` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:18`** | `ق-و-ل`, `س-ب-ح`, `ك-و-ن`, `ب-غ-ي`, `أ-خ-ذ`, `د-و-ن`, `و-ل-ي`, `م-ت-ع`, `أ-ب-و`, `ن-س-ي`, `ذ-ك-ر`, `ق-و-م`, `ب-و-ر`<br>Rasm: `قالوا سبحنك ما كان ينبغى لنا أن نتخذ من دونك من أولياء ولكن متعتهم وءاباءهم حتى نسوا ٱلذكر وكانوا قوما بورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:19`** | `ك-ذ-ب`, `ق-و-ل`, `ط-و-ع`, `ص-ر-ف`, `ن-ص-ر`, `ظ-ل-م`, `ذ-و-ق`, `ع-ذ-ب`, `ك-ب-ر`<br>Rasm: `فقد كذبوكم بما تقولون فما تستطيعون صرفا ولا نصرا ومن يظلم منكم نذقه عذابا كبيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:20`** | `ر-س-ل`, `ق-ب-ل`, `أ-ك-ل`, `ط-ع-م`, `م-ش-ي`, `س-و-ق`, `ج-ع-ل`, `ب-ع-ض`, `ف-ت-ن`, `ص-ب-ر`, `ك-و-ن`, `ر-ب-ب`, `ب-ص-ر`<br>Rasm: `وما أرسلنا قبلك من ٱلمرسلين إلا إنهم ليأكلون ٱلطعام ويمشون فى ٱلأسواق وجعلنا بعضكم لبعض فتنة أتصبرون وكان ربك بصيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:21`** | `ق-و-ل`, `ر-ج-و`, `ل-ق-ي`, `ن-ز-ل`, `م-ل-ك`, `ر-أ-ي`, `ر-ب-ب`, `ك-ب-ر`, `ن-ف-س`, `ع-ت-و`<br>Rasm: `وقال ٱلذين لا يرجون لقاءنا لولا أنزل علينا ٱلملئكة أو نرى ربنا لقد ٱستكبروا فى أنفسهم وعتو عتوا كبيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:22`** | `ي-و-م`, `ر-أ-ي`, `م-ل-ك`, `ب-ش-ر`, `ج-ر-م`, `ق-و-ل`, `ح-ج-ر`<br>Rasm: `يوم يرون ٱلملئكة لا بشرى يومئذ للمجرمين ويقولون حجرا محجورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:23`** | `ق-د-م`, `ع-م-ل`, `ج-ع-ل`, `ه-ب-و`, `ن-ث-ر`<br>Rasm: `وقدمنا إلى ما عملوا من عمل فجعلنه هباء منثورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:24`** | `ص-ح-ب`, `ج-ن-ن`, `خ-ي-ر`, `ق-ر-ر`, `ح-س-ن`, `ق-ي-ل`<br>Rasm: `أصحب ٱلجنة يومئذ خير مستقرا وأحسن مقيلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:25`** | `ي-و-م`, `ش-ق-ق`, `س-م-و`, `غ-م-م`, `ن-ز-ل`, `م-ل-ك`<br>Rasm: `ويوم تشقق ٱلسماء بٱلغمم ونزل ٱلملئكة تنزيلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:26`** | `م-ل-ك`, `ح-ق-ق`, `ر-ح-م`, `ك-و-ن`, `ي-و-م`, `ك-ف-ر`, `ع-س-ر`<br>Rasm: `ٱلملك يومئذ ٱلحق للرحمن وكان يوما على ٱلكفرين عسيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:27`** | `ي-و-م`, `ع-ض-ض`, `ظ-ل-م`, `ي-د-ي`, `ق-و-ل`, `أ-خ-ذ`, `ر-س-ل`, `س-ب-ل`<br>Rasm: `ويوم يعض ٱلظالم على يديه يقول يليتنى ٱتخذت مع ٱلرسول سبيلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:28`** | `أ-خ-ذ`, `ف-ل-ن`, `خ-ل-ل`<br>Rasm: `يويلتى ليتنى لم أتخذ فلانا خليلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:29`** | `ض-ل-ل`, `ذ-ك-ر`, `ب-ع-د`, `ج-ي-أ`, `ك-و-ن`, `ش-ط-ن`, `أ-ن-س`, `خ-ذ-ل`<br>Rasm: `لقد أضلنى عن ٱلذكر بعد إذ جاءنى وكان ٱلشيطن للإنسن خذولا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:30`** | `ق-و-ل`, `ر-س-ل`, `ر-ب-ب`, `ق-و-م`, `أ-خ-ذ`, `ق-ر-أ`, `ه-ج-ر`<br>Rasm: `وقال ٱلرسول يرب إن قومى ٱتخذوا هذا ٱلقرءان مهجورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:31`** | `ج-ع-ل`, `ك-ل-ل`, `ن-ب-أ`, `ع-د-و`, `ج-ر-م`, `ك-ف-ي`, `ر-ب-ب`, `ه-د-ي`, `ن-ص-ر`<br>Rasm: `وكذلك جعلنا لكل نبى عدوا من ٱلمجرمين وكفى بربك هاديا ونصيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:32`** | `ق-و-ل`, `ك-ف-ر`, `ن-ز-ل`, `ق-ر-أ`, `ج-م-ل`, `و-ح-د`, `ث-ب-ت`, `ف-أ-د`, `ر-ت-ل`<br>Rasm: `وقال ٱلذين كفروا لولا نزل عليه ٱلقرءان جملة وحدة كذلك لنثبت به فؤادك ورتلنه ترتيلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:33`** | `أ-ت-ي`, `م-ث-ل`, `ج-ي-أ`, `ح-ق-ق`, `ح-س-ن`, `ف-س-ر`<br>Rasm: `ولا يأتونك بمثل إلا جئنك بٱلحق وأحسن تفسيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:34`** | `ح-ش-ر`, `و-ج-ه`, `ش-ر-ر`, `ك-و-ن`, `ض-ل-ل`, `س-ب-ل`<br>Rasm: `ٱلذين يحشرون على وجوههم إلى جهنم أولئك شر مكانا وأضل سبيلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:35`** | `أ-ت-ي`, `ك-ت-ب`, `ج-ع-ل`, `أ-خ-و`, `و-ز-ر`<br>Rasm: `ولقد ءاتينا موسى ٱلكتب وجعلنا معه أخاه هرون وزيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:36`** | `ق-و-ل`, `ذ-ه-ب`, `ق-و-م`, `ك-ذ-ب`, `أ-ي-ي`, `د-م-ر`<br>Rasm: `فقلنا ٱذهبا إلى ٱلقوم ٱلذين كذبوا بـايتنا فدمرنهم تدميرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:37`** | `ق-و-م`, `ك-ذ-ب`, `ر-س-ل`, `غ-ر-ق`, `ج-ع-ل`, `ن-و-س`, `أ-ي-ي`, `ع-ت-د`, `ظ-ل-م`, `ع-ذ-ب`, `أ-ل-م`<br>Rasm: `وقوم نوح لما كذبوا ٱلرسل أغرقنهم وجعلنهم للناس ءاية وأعتدنا للظلمين عذابا أليما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:38`** | `ع-و-د`, `ص-ح-ب`, `ر-س-س`, `ق-ر-ن`, `ب-ي-ن`, `ك-ث-ر`<br>Rasm: `وعادا وثمودا وأصحب ٱلرس وقرونا بين ذلك كثيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:39`** | `ك-ل-ل`, `ض-ر-ب`, `م-ث-ل`, `ت-ب-ر`<br>Rasm: `وكلا ضربنا له ٱلأمثل وكلا تبرنا تتبيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:40`** | `أ-ت-ي`, `ق-ر-ي`, `م-ط-ر`, `س-و-أ`, `ك-و-ن`, `ر-أ-ي`, `ر-ج-و`, `ن-ش-ر`<br>Rasm: `ولقد أتوا على ٱلقرية ٱلتى أمطرت مطر ٱلسوء أفلم يكونوا يرونها بل كانوا لا يرجون نشورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:41`** | `ر-أ-ي`, `أ-خ-ذ`, `ه-ز-أ`, `ب-ع-ث`, `أ-ل-ه`, `ر-س-ل`<br>Rasm: `وإذا رأوك إن يتخذونك إلا هزوا أهذا ٱلذى بعث ٱلله رسولا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:42`** | `ك-و-د`, `ض-ل-ل`, `أ-ل-ه`, `ص-ب-ر`, `ع-ل-م`, `ح-ي-ن`, `ر-أ-ي`, `ع-ذ-ب`, `س-ب-ل`<br>Rasm: `إن كاد ليضلنا عن ءالهتنا لولا أن صبرنا عليها وسوف يعلمون حين يرون ٱلعذاب من أضل سبيلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:43`** | `ر-أ-ي`, `أ-خ-ذ`, `أ-ل-ه`, `ه-و-ي`, `ك-و-ن`, `و-ك-ل`<br>Rasm: `أرءيت من ٱتخذ إلهه هوىه أفأنت تكون عليه وكيلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:44`** | `ح-س-ب`, `ك-ث-ر`, `س-م-ع`, `ع-ق-ل`, `ن-ع-م`, `ض-ل-ل`, `س-ب-ل`<br>Rasm: `أم تحسب أن أكثرهم يسمعون أو يعقلون إن هم إلا كٱلأنعم بل هم أضل سبيلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:45`** | `ر-أ-ي`, `ر-ب-ب`, `ك-ي-ف`, `م-د-د`, `ظ-ل-ل`, `ش-ي-أ`, `ج-ع-ل`, `س-ك-ن`, `ش-م-س`, `د-ل-ل`<br>Rasm: `ألم تر إلى ربك كيف مد ٱلظل ولو شاء لجعله ساكنا ثم جعلنا ٱلشمس عليه دليلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:46`** | `ق-ب-ض`, `ي-س-ر`<br>Rasm: `ثم قبضنه إلينا قبضا يسيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:47`** | `ج-ع-ل`, `ل-ي-ل`, `ل-ب-س`, `ن-و-م`, `س-ب-ت`, `ن-ه-ر`, `ن-ش-ر`<br>Rasm: `وهو ٱلذى جعل لكم ٱليل لباسا وٱلنوم سباتا وجعل ٱلنهار نشورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:48`** | `ر-س-ل`, `ر-و-ح`, `ب-ش-ر`, `ب-ي-ن`, `ي-د-ي`, `ر-ح-م`, `ن-ز-ل`, `س-م-و`, `م-و-ه`, `ط-ه-ر`<br>Rasm: `وهو ٱلذى أرسل ٱلريح بشرا بين يدى رحمته وأنزلنا من ٱلسماء ماء طهورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:49`** | `ح-ي-ي`, `ب-ل-د`, `م-و-ت`, `س-ق-ي`, `خ-ل-ق`, `ن-ع-م`, `أ-ن-س`, `ك-ث-ر`<br>Rasm: `لنحى به بلدة ميتا ونسقيه مما خلقنا أنعما وأناسى كثيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:50`** | `ص-ر-ف`, `ب-ي-ن`, `ذ-ك-ر`, `أ-ب-ي`, `ك-ث-ر`, `ن-و-س`, `ك-ف-ر`<br>Rasm: `ولقد صرفنه بينهم ليذكروا فأبى أكثر ٱلناس إلا كفورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:51`** | `ش-ي-أ`, `ب-ع-ث`, `ك-ل-ل`, `ق-ر-ي`, `ن-ذ-ر`<br>Rasm: `ولو شئنا لبعثنا فى كل قرية نذيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:52`** | `ط-و-ع`, `ك-ف-ر`, `ج-ه-د`, `ك-ب-ر`<br>Rasm: `فلا تطع ٱلكفرين وجهدهم به جهادا كبيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:53`** | `م-ر-ج`, `ب-ح-ر`, `ع-ذ-ب`, `ف-ر-ت`, `م-ل-ح`, `أ-ج-ج`, `ج-ع-ل`, `ب-ي-ن`, `ح-ج-ر`<br>Rasm: `وهو ٱلذى مرج ٱلبحرين هذا عذب فرات وهذا ملح أجاج وجعل بينهما برزخا وحجرا محجورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:54`** | `خ-ل-ق`, `م-و-ه`, `ب-ش-ر`, `ج-ع-ل`, `ن-س-ب`, `ص-ه-ر`, `ك-و-ن`, `ر-ب-ب`, `ق-د-ر`<br>Rasm: `وهو ٱلذى خلق من ٱلماء بشرا فجعله نسبا وصهرا وكان ربك قديرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:55`** | `ع-ب-د`, `د-و-ن`, `أ-ل-ه`, `ن-ف-ع`, `ض-ر-ر`, `ك-و-ن`, `ك-ف-ر`, `ر-ب-ب`, `ظ-ه-ر`<br>Rasm: `ويعبدون من دون ٱلله ما لا ينفعهم ولا يضرهم وكان ٱلكافر على ربه ظهيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:56`** | `ر-س-ل`, `ب-ش-ر`, `ن-ذ-ر`<br>Rasm: `وما أرسلنك إلا مبشرا ونذيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:57`** | `ق-و-ل`, `س-أ-ل`, `أ-ج-ر`, `ش-ي-أ`, `أ-خ-ذ`, `ر-ب-ب`, `س-ب-ل`<br>Rasm: `قل ما أسـلكم عليه من أجر إلا من شاء أن يتخذ إلى ربه سبيلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:58`** | `و-ك-ل`, `ح-ي-ي`, `م-و-ت`, `س-ب-ح`, `ح-م-د`, `ك-ف-ي`, `ذ-ن-ب`, `ع-ب-د`, `خ-ب-ر`<br>Rasm: `وتوكل على ٱلحى ٱلذى لا يموت وسبح بحمده وكفى به بذنوب عباده خبيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:59`** | `خ-ل-ق`, `س-م-و`, `أ-ر-ض`, `ب-ي-ن`, `س-ت-ت`, `ي-و-م`, `س-و-ي`, `ع-ر-ش`, `ر-ح-م`, `س-أ-ل`, `خ-ب-ر`<br>Rasm: `ٱلذى خلق ٱلسموت وٱلأرض وما بينهما فى ستة أيام ثم ٱستوى على ٱلعرش ٱلرحمن فسـل به خبيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:60`** | `ق-و-ل`, `س-ج-د`, `ر-ح-م`, `أ-م-ر`, `ز-ي-د`, `ن-ف-ر`<br>Rasm: `وإذا قيل لهم ٱسجدوا للرحمن قالوا وما ٱلرحمن أنسجد لما تأمرنا وزادهم نفورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:61`** | `ب-ر-ك`, `ج-ع-ل`, `س-م-و`, `ب-ر-ج`, `س-ر-ج`, `ق-م-ر`, `ن-و-ر`<br>Rasm: `تبارك ٱلذى جعل فى ٱلسماء بروجا وجعل فيها سرجا وقمرا منيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:62`** | `ج-ع-ل`, `ل-ي-ل`, `ن-ه-ر`, `خ-ل-ف`, `ر-و-د`, `ذ-ك-ر`, `ش-ك-ر`<br>Rasm: `وهو ٱلذى جعل ٱليل وٱلنهار خلفة لمن أراد أن يذكر أو أراد شكورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:63`** | `ع-ب-د`, `ر-ح-م`, `م-ش-ي`, `أ-ر-ض`, `ه-و-ن`, `خ-ط-ب`, `ج-ه-ل`, `ق-و-ل`, `س-ل-م`<br>Rasm: `وعباد ٱلرحمن ٱلذين يمشون على ٱلأرض هونا وإذا خاطبهم ٱلجهلون قالوا سلما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:64`** | `ب-ي-ت`, `ر-ب-ب`, `س-ج-د`, `ق-و-م`<br>Rasm: `وٱلذين يبيتون لربهم سجدا وقيما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:65`** | `ق-و-ل`, `ر-ب-ب`, `ص-ر-ف`, `ع-ذ-ب`, `ك-و-ن`, `غ-ر-م`<br>Rasm: `وٱلذين يقولون ربنا ٱصرف عنا عذاب جهنم إن عذابها كان غراما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:66`** | `س-و-أ`, `ق-ر-ر`, `ق-و-م`<br>Rasm: `إنها ساءت مستقرا ومقاما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:67`** | `ن-ف-ق`, `س-ر-ف`, `ق-ت-ر`, `ك-و-ن`, `ب-ي-ن`, `ق-و-م`<br>Rasm: `وٱلذين إذا أنفقوا لم يسرفوا ولم يقتروا وكان بين ذلك قواما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:68`** | `د-ع-و`, `أ-ل-ه`, `أ-خ-ر`, `ق-ت-ل`, `ن-ف-س`, `ح-ر-م`, `ح-ق-ق`, `ز-ن-ي`, `ف-ع-ل`, `ل-ق-ي`, `أ-ث-م`<br>Rasm: `وٱلذين لا يدعون مع ٱلله إلها ءاخر ولا يقتلون ٱلنفس ٱلتى حرم ٱلله إلا بٱلحق ولا يزنون ومن يفعل ذلك يلق أثاما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:69`** | `ض-ع-ف`, `ع-ذ-ب`, `ي-و-م`, `ق-و-م`, `خ-ل-د`, `ه-و-ن`<br>Rasm: `يضعف له ٱلعذاب يوم ٱلقيمة ويخلد فيه مهانا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:70`** | `ت-و-ب`, `أ-م-ن`, `ع-م-ل`, `ص-ل-ح`, `ب-د-ل`, `أ-ل-ه`, `س-و-أ`, `ح-س-ن`, `ك-و-ن`, `غ-ف-ر`, `ر-ح-م`<br>Rasm: `إلا من تاب وءامن وعمل عملا صلحا فأولئك يبدل ٱلله سيـاتهم حسنت وكان ٱلله غفورا رحيما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:71`** | `ت-و-ب`, `ع-م-ل`, `ص-ل-ح`, `أ-ل-ه`<br>Rasm: `ومن تاب وعمل صلحا فإنه يتوب إلى ٱلله متابا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:72`** | `ش-ه-د`, `ز-و-ر`, `م-ر-ر`, `ل-غ-و`, `ك-ر-م`<br>Rasm: `وٱلذين لا يشهدون ٱلزور وإذا مروا بٱللغو مروا كراما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:73`** | `ذ-ك-ر`, `أ-ي-ي`, `ر-ب-ب`, `خ-ر-ر`, `ص-م-م`, `ع-م-ي`<br>Rasm: `وٱلذين إذا ذكروا بـايت ربهم لم يخروا عليها صما وعميانا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:74`** | `ق-و-ل`, `ر-ب-ب`, `و-ه-ب`, `ز-و-ج`, `ذ-ر-ر`, `ق-ر-ر`, `ع-ي-ن`, `ج-ع-ل`, `و-ق-ي`, `أ-م-م`<br>Rasm: `وٱلذين يقولون ربنا هب لنا من أزوجنا وذريتنا قرة أعين وٱجعلنا للمتقين إماما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:75`** | `ج-ز-ي`, `غ-ر-ف`, `ص-ب-ر`, `ل-ق-ي`, `ح-ي-ي`, `س-ل-م`<br>Rasm: `أولئك يجزون ٱلغرفة بما صبروا ويلقون فيها تحية وسلما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:76`** | `خ-ل-د`, `ح-س-ن`, `ق-ر-ر`, `ق-و-م`<br>Rasm: `خلدين فيها حسنت مستقرا ومقاما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`25:77`** | `ق-و-ل`, `ع-ب-أ`, `ر-ب-ب`, `د-ع-و`, `ك-ذ-ب`, `ك-و-ن`, `ل-ز-م`<br>Rasm: `قل ما يعبؤا بكم ربى لولا دعاؤكم فقد كذبتم فسوف يكون لزاما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |

---

## 26. Şuarâ Suresi (الشعراء — `26:1`–`26:227`)
- **Kaynak:** `surahs/026_suara.json` | **Ayet Sayısı:** `227` | **Benzersiz Kök:** `265` | **Sürüm:** `v1.0`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`26:1`** | *(köksüz)*<br>Rasm: `طسم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:2`** | `أ-ي-ي`, `ك-ت-ب`, `ب-ي-ن`<br>Rasm: `تلك ءايت ٱلكتب ٱلمبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:3`** | `ب-خ-ع`, `ن-ف-س`, `ك-و-ن`, `أ-م-ن`<br>Rasm: `لعلك بخع نفسك ألا يكونوا مؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:4`** | `ش-ي-أ`, `ن-ز-ل`, `س-م-و`, `أ-ي-ي`, `ظ-ل-ل`, `ع-ن-ق`, `خ-ض-ع`<br>Rasm: `إن نشأ ننزل عليهم من ٱلسماء ءاية فظلت أعنقهم لها خضعين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:5`** | `أ-ت-ي`, `ذ-ك-ر`, `ر-ح-م`, `ح-د-ث`, `ك-و-ن`, `ع-ر-ض`<br>Rasm: `وما يأتيهم من ذكر من ٱلرحمن محدث إلا كانوا عنه معرضين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:6`** | `ك-ذ-ب`, `أ-ت-ي`, `ن-ب-أ`, `ك-و-ن`, `ه-ز-أ`<br>Rasm: `فقد كذبوا فسيأتيهم أنبؤا ما كانوا به يستهزءون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:7`** | `ر-أ-ي`, `أ-ر-ض`, `ن-ب-ت`, `ك-ل-ل`, `ز-و-ج`, `ك-ر-م`<br>Rasm: `أولم يروا إلى ٱلأرض كم أنبتنا فيها من كل زوج كريم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:8`** | `أ-ي-ي`, `ك-و-ن`, `ك-ث-ر`, `أ-م-ن`<br>Rasm: `إن فى ذلك لءاية وما كان أكثرهم مؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:9`** | `ر-ب-ب`, `ع-ز-ز`, `ر-ح-م`<br>Rasm: `وإن ربك لهو ٱلعزيز ٱلرحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:10`** | `ن-د-و`, `ر-ب-ب`, `أ-ت-ي`, `ق-و-م`, `ظ-ل-م`<br>Rasm: `وإذ نادى ربك موسى أن ٱئت ٱلقوم ٱلظلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:11`** | `ق-و-م`, `و-ق-ي`<br>Rasm: `قوم فرعون ألا يتقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:12`** | `ق-و-ل`, `ر-ب-ب`, `خ-و-ف`, `ك-ذ-ب`<br>Rasm: `قال رب إنى أخاف أن يكذبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:13`** | `ض-ي-ق`, `ص-د-ر`, `ط-ل-ق`, `ل-س-ن`, `ر-س-ل`<br>Rasm: `ويضيق صدرى ولا ينطلق لسانى فأرسل إلى هرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:14`** | `ذ-ن-ب`, `خ-و-ف`, `ق-ت-ل`<br>Rasm: `ولهم على ذنب فأخاف أن يقتلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:15`** | `ق-و-ل`, `ذ-ه-ب`, `أ-ي-ي`, `س-م-ع`<br>Rasm: `قال كلا فٱذهبا بـايتنا إنا معكم مستمعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:16`** | `أ-ت-ي`, `ق-و-ل`, `ر-س-ل`, `ر-ب-ب`, `ع-ل-م`<br>Rasm: `فأتيا فرعون فقولا إنا رسول رب ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:17`** | `ر-س-ل`, `ب-ن-ي`<br>Rasm: `أن أرسل معنا بنى إسرءيل` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:18`** | `ق-و-ل`, `ر-ب-و`, `و-ل-د`, `ل-ب-ث`, `ع-م-ر`, `س-ن-و`<br>Rasm: `قال ألم نربك فينا وليدا ولبثت فينا من عمرك سنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:19`** | `ف-ع-ل`, `ك-ف-ر`<br>Rasm: `وفعلت فعلتك ٱلتى فعلت وأنت من ٱلكفرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:20`** | `ق-و-ل`, `ف-ع-ل`, `ض-ل-ل`<br>Rasm: `قال فعلتها إذا وأنا من ٱلضالين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:21`** | `ف-ر-ر`, `خ-و-ف`, `و-ه-ب`, `ر-ب-ب`, `ح-ك-م`, `ج-ع-ل`, `ر-س-ل`<br>Rasm: `ففررت منكم لما خفتكم فوهب لى ربى حكما وجعلنى من ٱلمرسلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:22`** | `ن-ع-م`, `م-ن-ن`, `ع-ب-د`, `ب-ن-ي`<br>Rasm: `وتلك نعمة تمنها على أن عبدت بنى إسرءيل` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:23`** | `ق-و-ل`, `ر-ب-ب`, `ع-ل-م`<br>Rasm: `قال فرعون وما رب ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:24`** | `ق-و-ل`, `ر-ب-ب`, `س-م-و`, `أ-ر-ض`, `ب-ي-ن`, `ك-و-ن`, `ي-ق-ن`<br>Rasm: `قال رب ٱلسموت وٱلأرض وما بينهما إن كنتم موقنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:25`** | `ق-و-ل`, `ح-و-ل`, `س-م-ع`<br>Rasm: `قال لمن حوله ألا تستمعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:26`** | `ق-و-ل`, `ر-ب-ب`, `أ-ب-و`, `أ-و-ل`<br>Rasm: `قال ربكم ورب ءابائكم ٱلأولين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:27`** | `ق-و-ل`, `ر-س-ل`, `ج-ن-ن`<br>Rasm: `قال إن رسولكم ٱلذى أرسل إليكم لمجنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:28`** | `ق-و-ل`, `ر-ب-ب`, `ش-ر-ق`, `غ-ر-ب`, `ب-ي-ن`, `ك-و-ن`, `ع-ق-ل`<br>Rasm: `قال رب ٱلمشرق وٱلمغرب وما بينهما إن كنتم تعقلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:29`** | `ق-و-ل`, `أ-خ-ذ`, `أ-ل-ه`, `غ-ي-ر`, `ج-ع-ل`, `س-ج-ن`<br>Rasm: `قال لئن ٱتخذت إلها غيرى لأجعلنك من ٱلمسجونين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:30`** | `ق-و-ل`, `ج-ي-أ`, `ش-ي-أ`, `ب-ي-ن`<br>Rasm: `قال أولو جئتك بشىء مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:31`** | `ق-و-ل`, `أ-ت-ي`, `ك-و-ن`, `ص-د-ق`<br>Rasm: `قال فأت به إن كنت من ٱلصدقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:32`** | `ل-ق-ي`, `ع-ص-و`, `ث-ع-ب`, `ب-ي-ن`<br>Rasm: `فألقى عصاه فإذا هى ثعبان مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:33`** | `ن-ز-ع`, `ي-د-ي`, `ب-ي-ض`, `ن-ظ-ر`<br>Rasm: `ونزع يده فإذا هى بيضاء للنظرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:34`** | `ق-و-ل`, `م-ل-أ`, `ح-و-ل`, `س-ح-ر`, `ع-ل-م`<br>Rasm: `قال للملإ حوله إن هذا لسحر عليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:35`** | `ر-و-د`, `خ-ر-ج`, `أ-ر-ض`, `س-ح-ر`, `أ-م-ر`<br>Rasm: `يريد أن يخرجكم من أرضكم بسحره فماذا تأمرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:36`** | `ق-و-ل`, `ر-ج-و`, `أ-خ-و`, `ب-ع-ث`, `م-د-ن`, `ح-ش-ر`<br>Rasm: `قالوا أرجه وأخاه وٱبعث فى ٱلمدائن حشرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:37`** | `أ-ت-ي`, `ك-ل-ل`, `س-ح-ر`, `ع-ل-م`<br>Rasm: `يأتوك بكل سحار عليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:38`** | `ج-م-ع`, `س-ح-ر`, `و-ق-ت`, `ي-و-م`, `ع-ل-م`<br>Rasm: `فجمع ٱلسحرة لميقت يوم معلوم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:39`** | `ق-و-ل`, `ن-و-س`, `ج-م-ع`<br>Rasm: `وقيل للناس هل أنتم مجتمعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:40`** | `ت-ب-ع`, `س-ح-ر`, `ك-و-ن`, `غ-ل-ب`<br>Rasm: `لعلنا نتبع ٱلسحرة إن كانوا هم ٱلغلبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:41`** | `ج-ي-أ`, `س-ح-ر`, `ق-و-ل`, `أ-ج-ر`, `ك-و-ن`, `غ-ل-ب`<br>Rasm: `فلما جاء ٱلسحرة قالوا لفرعون أئن لنا لأجرا إن كنا نحن ٱلغلبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:42`** | `ق-و-ل`, `ق-ر-ب`<br>Rasm: `قال نعم وإنكم إذا لمن ٱلمقربين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:43`** | `ق-و-ل`, `ل-ق-ي`<br>Rasm: `قال لهم موسى ألقوا ما أنتم ملقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:44`** | `ل-ق-ي`, `ح-ب-ل`, `ع-ص-و`, `ق-و-ل`, `ع-ز-ز`, `غ-ل-ب`<br>Rasm: `فألقوا حبالهم وعصيهم وقالوا بعزة فرعون إنا لنحن ٱلغلبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:45`** | `ل-ق-ي`, `ع-ص-و`, `ل-ق-ف`, `أ-ف-ك`<br>Rasm: `فألقى موسى عصاه فإذا هى تلقف ما يأفكون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:46`** | `ل-ق-ي`, `س-ح-ر`, `س-ج-د`<br>Rasm: `فألقى ٱلسحرة سجدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:47`** | `ق-و-ل`, `أ-م-ن`, `ر-ب-ب`, `ع-ل-م`<br>Rasm: `قالوا ءامنا برب ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:48`** | `ر-ب-ب`<br>Rasm: `رب موسى وهرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:49`** | `ق-و-ل`, `أ-م-ن`, `ق-ب-ل`, `أ-ذ-ن`, `ك-ب-ر`, `ع-ل-م`, `س-ح-ر`, `ق-ط-ع`, `ي-د-ي`, `ر-ج-ل`, `خ-ل-ف`, `ص-ل-ب`, `ج-م-ع`<br>Rasm: `قال ءامنتم له قبل أن ءاذن لكم إنه لكبيركم ٱلذى علمكم ٱلسحر فلسوف تعلمون لأقطعن أيديكم وأرجلكم من خلف ولأصلبنكم أجمعين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:50`** | `ق-و-ل`, `ض-ي-ر`, `ر-ب-ب`, `ق-ل-ب`<br>Rasm: `قالوا لا ضير إنا إلى ربنا منقلبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:51`** | `ط-م-ع`, `غ-ف-ر`, `ر-ب-ب`, `خ-ط-أ`, `ك-و-ن`, `أ-و-ل`, `أ-م-ن`<br>Rasm: `إنا نطمع أن يغفر لنا ربنا خطينا أن كنا أول ٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:52`** | `و-ح-ي`, `س-ر-ي`, `ع-ب-د`, `ت-ب-ع`<br>Rasm: `وأوحينا إلى موسى أن أسر بعبادى إنكم متبعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:53`** | `ر-س-ل`, `م-د-ن`, `ح-ش-ر`<br>Rasm: `فأرسل فرعون فى ٱلمدائن حشرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:54`** | `ش-ر-ذ-م`, `ق-ل-ل`<br>Rasm: `إن هؤلاء لشرذمة قليلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:55`** | `غ-ي-ظ`<br>Rasm: `وإنهم لنا لغائظون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:56`** | `ج-م-ع`, `ح-ذ-ر`<br>Rasm: `وإنا لجميع حذرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:57`** | `خ-ر-ج`, `ج-ن-ن`, `ع-ي-ن`<br>Rasm: `فأخرجنهم من جنت وعيون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:58`** | `ك-ن-ز`, `ق-و-م`, `ك-ر-م`<br>Rasm: `وكنوز ومقام كريم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:59`** | `و-ر-ث`, `ب-ن-ي`<br>Rasm: `كذلك وأورثنها بنى إسرءيل` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:60`** | `ت-ب-ع`, `ش-ر-ق`<br>Rasm: `فأتبعوهم مشرقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:61`** | `ر-أ-ي`, `ج-م-ع`, `ق-و-ل`, `ص-ح-ب`, `د-ر-ك`<br>Rasm: `فلما ترءا ٱلجمعان قال أصحب موسى إنا لمدركون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:62`** | `ق-و-ل`, `ر-ب-ب`, `ه-د-ي`<br>Rasm: `قال كلا إن معى ربى سيهدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:63`** | `و-ح-ي`, `ض-ر-ب`, `ع-ص-و`, `ب-ح-ر`, `ف-ل-ق`, `ك-و-ن`, `ك-ل-ل`, `ف-ر-ق`, `ط-و-د`, `ع-ظ-م`<br>Rasm: `فأوحينا إلى موسى أن ٱضرب بعصاك ٱلبحر فٱنفلق فكان كل فرق كٱلطود ٱلعظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:64`** | `ز-ل-ف`, `أ-خ-ر`<br>Rasm: `وأزلفنا ثم ٱلءاخرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:65`** | `ن-ج-و`, `ج-م-ع`<br>Rasm: `وأنجينا موسى ومن معه أجمعين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:66`** | `غ-ر-ق`, `أ-خ-ر`<br>Rasm: `ثم أغرقنا ٱلءاخرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:67`** | `أ-ي-ي`, `ك-و-ن`, `ك-ث-ر`, `أ-م-ن`<br>Rasm: `إن فى ذلك لءاية وما كان أكثرهم مؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:68`** | `ر-ب-ب`, `ع-ز-ز`, `ر-ح-م`<br>Rasm: `وإن ربك لهو ٱلعزيز ٱلرحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:69`** | `ت-ل-و`, `ن-ب-أ`<br>Rasm: `وٱتل عليهم نبأ إبرهيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:70`** | `ق-و-ل`, `أ-ب-و`, `ق-و-م`, `ع-ب-د`<br>Rasm: `إذ قال لأبيه وقومه ما تعبدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:71`** | `ق-و-ل`, `ع-ب-د`, `ص-ن-م`, `ظ-ل-ل`, `ع-ك-ف`<br>Rasm: `قالوا نعبد أصناما فنظل لها عكفين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:72`** | `ق-و-ل`, `س-م-ع`, `د-ع-و`<br>Rasm: `قال هل يسمعونكم إذ تدعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:73`** | `ن-ف-ع`, `ض-ر-ر`<br>Rasm: `أو ينفعونكم أو يضرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:74`** | `ق-و-ل`, `و-ج-د`, `أ-ب-و`, `ف-ع-ل`<br>Rasm: `قالوا بل وجدنا ءاباءنا كذلك يفعلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:75`** | `ق-و-ل`, `ر-أ-ي`, `ك-و-ن`, `ع-ب-د`<br>Rasm: `قال أفرءيتم ما كنتم تعبدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:76`** | `أ-ب-و`, `ق-د-م`<br>Rasm: `أنتم وءاباؤكم ٱلأقدمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:77`** | `ع-د-و`, `ر-ب-ب`, `ع-ل-م`<br>Rasm: `فإنهم عدو لى إلا رب ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:78`** | `خ-ل-ق`, `ه-د-ي`<br>Rasm: `ٱلذى خلقنى فهو يهدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:79`** | `ط-ع-م`, `س-ق-ي`<br>Rasm: `وٱلذى هو يطعمنى ويسقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:80`** | `م-ر-ض`, `ش-ف-ي`<br>Rasm: `وإذا مرضت فهو يشفين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:81`** | `م-و-ت`, `ح-ي-ي`<br>Rasm: `وٱلذى يميتنى ثم يحيين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:82`** | `ط-م-ع`, `غ-ف-ر`, `خ-ط-أ`, `ي-و-م`, `د-ي-ن`<br>Rasm: `وٱلذى أطمع أن يغفر لى خطيـتى يوم ٱلدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:83`** | `ر-ب-ب`, `و-ه-ب`, `ح-ك-م`, `ل-ح-ق`, `ص-ل-ح`<br>Rasm: `رب هب لى حكما وألحقنى بٱلصلحين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:84`** | `ج-ع-ل`, `ل-س-ن`, `ص-د-ق`, `أ-خ-ر`<br>Rasm: `وٱجعل لى لسان صدق فى ٱلءاخرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:85`** | `ج-ع-ل`, `و-ر-ث`, `ج-ن-ن`, `ن-ع-م`<br>Rasm: `وٱجعلنى من ورثة جنة ٱلنعيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:86`** | `غ-ف-ر`, `أ-ب-و`, `ك-و-ن`, `ض-ل-ل`<br>Rasm: `وٱغفر لأبى إنه كان من ٱلضالين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:87`** | `خ-ز-ي`, `ي-و-م`, `ب-ع-ث`<br>Rasm: `ولا تخزنى يوم يبعثون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:88`** | `ي-و-م`, `ن-ف-ع`, `م-و-ل`, `ب-ن-ي`<br>Rasm: `يوم لا ينفع مال ولا بنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:89`** | `أ-ت-ي`, `أ-ل-ه`, `ق-ل-ب`, `س-ل-م`<br>Rasm: `إلا من أتى ٱلله بقلب سليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:90`** | `ز-ل-ف`, `ج-ن-ن`, `و-ق-ي`<br>Rasm: `وأزلفت ٱلجنة للمتقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:91`** | `ب-ر-ز`, `ج-ح-م`, `غ-و-ي`<br>Rasm: `وبرزت ٱلجحيم للغاوين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:92`** | `ق-و-ل`, `ك-و-ن`, `ع-ب-د`<br>Rasm: `وقيل لهم أين ما كنتم تعبدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:93`** | `د-و-ن`, `أ-ل-ه`, `ن-ص-ر`<br>Rasm: `من دون ٱلله هل ينصرونكم أو ينتصرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:94`** | `ك-ب-ك-ب`, `غ-و-ي`<br>Rasm: `فكبكبوا فيها هم وٱلغاون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:95`** | `ج-ن-د`, `ج-م-ع`<br>Rasm: `وجنود إبليس أجمعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:96`** | `ق-و-ل`, `خ-ص-م`<br>Rasm: `قالوا وهم فيها يختصمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:97`** | `أ-ل-ه`, `ك-و-ن`, `ض-ل-ل`, `ب-ي-ن`<br>Rasm: `تٱلله إن كنا لفى ضلل مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:98`** | `س-و-ي`, `ر-ب-ب`, `ع-ل-م`<br>Rasm: `إذ نسويكم برب ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:99`** | `ض-ل-ل`, `ج-ر-م`<br>Rasm: `وما أضلنا إلا ٱلمجرمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:100`** | `ش-ف-ع`<br>Rasm: `فما لنا من شفعين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:101`** | `ص-د-ق`, `ح-م-م`<br>Rasm: `ولا صديق حميم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:102`** | `ك-ر-ر`, `ك-و-ن`, `أ-م-ن`<br>Rasm: `فلو أن لنا كرة فنكون من ٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:103`** | `أ-ي-ي`, `ك-و-ن`, `ك-ث-ر`, `أ-م-ن`<br>Rasm: `إن فى ذلك لءاية وما كان أكثرهم مؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:104`** | `ر-ب-ب`, `ع-ز-ز`, `ر-ح-م`<br>Rasm: `وإن ربك لهو ٱلعزيز ٱلرحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:105`** | `ك-ذ-ب`, `ق-و-م`, `ر-س-ل`<br>Rasm: `كذبت قوم نوح ٱلمرسلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:106`** | `ق-و-ل`, `أ-خ-و`, `و-ق-ي`<br>Rasm: `إذ قال لهم أخوهم نوح ألا تتقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:107`** | `ر-س-ل`, `أ-م-ن`<br>Rasm: `إنى لكم رسول أمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:108`** | `و-ق-ي`, `أ-ل-ه`, `ط-و-ع`<br>Rasm: `فٱتقوا ٱلله وأطيعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:109`** | `س-أ-ل`, `أ-ج-ر`, `ر-ب-ب`, `ع-ل-م`<br>Rasm: `وما أسـلكم عليه من أجر إن أجرى إلا على رب ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:110`** | `و-ق-ي`, `أ-ل-ه`, `ط-و-ع`<br>Rasm: `فٱتقوا ٱلله وأطيعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:111`** | `ق-و-ل`, `أ-م-ن`, `ت-ب-ع`, `ر-ذ-ل`<br>Rasm: `قالوا أنؤمن لك وٱتبعك ٱلأرذلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:112`** | `ق-و-ل`, `ع-ل-م`, `ك-و-ن`, `ع-م-ل`<br>Rasm: `قال وما علمى بما كانوا يعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:113`** | `ح-س-ب`, `ر-ب-ب`, `ش-ع-ر`<br>Rasm: `إن حسابهم إلا على ربى لو تشعرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:114`** | `ط-ر-د`, `أ-م-ن`<br>Rasm: `وما أنا بطارد ٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:115`** | `ن-ذ-ر`, `ب-ي-ن`<br>Rasm: `إن أنا إلا نذير مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:116`** | `ق-و-ل`, `ن-ه-ي`, `ك-و-ن`, `ر-ج-م`<br>Rasm: `قالوا لئن لم تنته ينوح لتكونن من ٱلمرجومين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:117`** | `ق-و-ل`, `ر-ب-ب`, `ق-و-م`, `ك-ذ-ب`<br>Rasm: `قال رب إن قومى كذبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:118`** | `ف-ت-ح`, `ب-ي-ن`, `ن-ج-و`, `أ-م-ن`<br>Rasm: `فٱفتح بينى وبينهم فتحا ونجنى ومن معى من ٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:119`** | `ن-ج-و`, `ف-ل-ك`, `ش-ح-ن`<br>Rasm: `فأنجينه ومن معه فى ٱلفلك ٱلمشحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:120`** | `غ-ر-ق`, `ب-ع-د`, `ب-ق-ي`<br>Rasm: `ثم أغرقنا بعد ٱلباقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:121`** | `أ-ي-ي`, `ك-و-ن`, `ك-ث-ر`, `أ-م-ن`<br>Rasm: `إن فى ذلك لءاية وما كان أكثرهم مؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:122`** | `ر-ب-ب`, `ع-ز-ز`, `ر-ح-م`<br>Rasm: `وإن ربك لهو ٱلعزيز ٱلرحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:123`** | `ك-ذ-ب`, `ع-و-د`, `ر-س-ل`<br>Rasm: `كذبت عاد ٱلمرسلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:124`** | `ق-و-ل`, `أ-خ-و`, `ه-و-د`, `و-ق-ي`<br>Rasm: `إذ قال لهم أخوهم هود ألا تتقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:125`** | `ر-س-ل`, `أ-م-ن`<br>Rasm: `إنى لكم رسول أمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:126`** | `و-ق-ي`, `أ-ل-ه`, `ط-و-ع`<br>Rasm: `فٱتقوا ٱلله وأطيعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:127`** | `س-أ-ل`, `أ-ج-ر`, `ر-ب-ب`, `ع-ل-م`<br>Rasm: `وما أسـلكم عليه من أجر إن أجرى إلا على رب ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:128`** | `ب-ن-ي`, `ك-ل-ل`, `ر-ي-ع`, `أ-ي-ي`, `ع-ب-ث`<br>Rasm: `أتبنون بكل ريع ءاية تعبثون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:129`** | `أ-خ-ذ`, `ص-ن-ع`, `خ-ل-د`<br>Rasm: `وتتخذون مصانع لعلكم تخلدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:130`** | `ب-ط-ش`, `ج-ب-ر`<br>Rasm: `وإذا بطشتم بطشتم جبارين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:131`** | `و-ق-ي`, `أ-ل-ه`, `ط-و-ع`<br>Rasm: `فٱتقوا ٱلله وأطيعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:132`** | `و-ق-ي`, `م-د-د`, `ع-ل-م`<br>Rasm: `وٱتقوا ٱلذى أمدكم بما تعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:133`** | `م-د-د`, `ن-ع-م`, `ب-ن-ي`<br>Rasm: `أمدكم بأنعم وبنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:134`** | `ج-ن-ن`, `ع-ي-ن`<br>Rasm: `وجنت وعيون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:135`** | `خ-و-ف`, `ع-ذ-ب`, `ي-و-م`, `ع-ظ-م`<br>Rasm: `إنى أخاف عليكم عذاب يوم عظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:136`** | `ق-و-ل`, `س-و-ي`, `و-ع-ظ`, `ك-و-ن`<br>Rasm: `قالوا سواء علينا أوعظت أم لم تكن من ٱلوعظين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:137`** | `خ-ل-ق`, `أ-و-ل`<br>Rasm: `إن هذا إلا خلق ٱلأولين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:138`** | `ع-ذ-ب`<br>Rasm: `وما نحن بمعذبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:139`** | `ك-ذ-ب`, `ه-ل-ك`, `أ-ي-ي`, `ك-و-ن`, `ك-ث-ر`, `أ-م-ن`<br>Rasm: `فكذبوه فأهلكنهم إن فى ذلك لءاية وما كان أكثرهم مؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:140`** | `ر-ب-ب`, `ع-ز-ز`, `ر-ح-م`<br>Rasm: `وإن ربك لهو ٱلعزيز ٱلرحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:141`** | `ك-ذ-ب`, `ر-س-ل`<br>Rasm: `كذبت ثمود ٱلمرسلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:142`** | `ق-و-ل`, `أ-خ-و`, `ص-ل-ح`, `و-ق-ي`<br>Rasm: `إذ قال لهم أخوهم صلح ألا تتقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:143`** | `ر-س-ل`, `أ-م-ن`<br>Rasm: `إنى لكم رسول أمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:144`** | `و-ق-ي`, `أ-ل-ه`, `ط-و-ع`<br>Rasm: `فٱتقوا ٱلله وأطيعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:145`** | `س-أ-ل`, `أ-ج-ر`, `ر-ب-ب`, `ع-ل-م`<br>Rasm: `وما أسـلكم عليه من أجر إن أجرى إلا على رب ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:146`** | `ت-ر-ك`, `أ-م-ن`<br>Rasm: `أتتركون فى ما ههنا ءامنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:147`** | `ج-ن-ن`, `ع-ي-ن`<br>Rasm: `فى جنت وعيون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:148`** | `ز-ر-ع`, `ن-خ-ل`, `ط-ل-ع`, `ه-ض-م`<br>Rasm: `وزروع ونخل طلعها هضيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:149`** | `ن-ح-ت`, `ج-ب-ل`, `ب-ي-ت`, `ف-ر-ه`<br>Rasm: `وتنحتون من ٱلجبال بيوتا فرهين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:150`** | `و-ق-ي`, `أ-ل-ه`, `ط-و-ع`<br>Rasm: `فٱتقوا ٱلله وأطيعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:151`** | `ط-و-ع`, `أ-م-ر`, `س-ر-ف`<br>Rasm: `ولا تطيعوا أمر ٱلمسرفين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:152`** | `ف-س-د`, `أ-ر-ض`, `ص-ل-ح`<br>Rasm: `ٱلذين يفسدون فى ٱلأرض ولا يصلحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:153`** | `ق-و-ل`, `س-ح-ر`<br>Rasm: `قالوا إنما أنت من ٱلمسحرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:154`** | `ب-ش-ر`, `م-ث-ل`, `أ-ت-ي`, `أ-ي-ي`, `ك-و-ن`, `ص-د-ق`<br>Rasm: `ما أنت إلا بشر مثلنا فأت بـاية إن كنت من ٱلصدقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:155`** | `ق-و-ل`, `ن-و-ق`, `ش-ر-ب`, `ي-و-م`, `ع-ل-م`<br>Rasm: `قال هذه ناقة لها شرب ولكم شرب يوم معلوم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:156`** | `م-س-س`, `س-و-أ`, `أ-خ-ذ`, `ع-ذ-ب`, `ي-و-م`, `ع-ظ-م`<br>Rasm: `ولا تمسوها بسوء فيأخذكم عذاب يوم عظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:157`** | `ع-ق-ر`, `ص-ب-ح`, `ن-د-م`<br>Rasm: `فعقروها فأصبحوا ندمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:158`** | `أ-خ-ذ`, `ع-ذ-ب`, `أ-ي-ي`, `ك-و-ن`, `ك-ث-ر`, `أ-م-ن`<br>Rasm: `فأخذهم ٱلعذاب إن فى ذلك لءاية وما كان أكثرهم مؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:159`** | `ر-ب-ب`, `ع-ز-ز`, `ر-ح-م`<br>Rasm: `وإن ربك لهو ٱلعزيز ٱلرحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:160`** | `ك-ذ-ب`, `ق-و-م`, `ر-س-ل`<br>Rasm: `كذبت قوم لوط ٱلمرسلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:161`** | `ق-و-ل`, `أ-خ-و`, `و-ق-ي`<br>Rasm: `إذ قال لهم أخوهم لوط ألا تتقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:162`** | `ر-س-ل`, `أ-م-ن`<br>Rasm: `إنى لكم رسول أمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:163`** | `و-ق-ي`, `أ-ل-ه`, `ط-و-ع`<br>Rasm: `فٱتقوا ٱلله وأطيعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:164`** | `س-أ-ل`, `أ-ج-ر`, `ر-ب-ب`, `ع-ل-م`<br>Rasm: `وما أسـلكم عليه من أجر إن أجرى إلا على رب ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:165`** | `أ-ت-ي`, `ذ-ك-ر`, `ع-ل-م`<br>Rasm: `أتأتون ٱلذكران من ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:166`** | `و-ذ-ر`, `خ-ل-ق`, `ر-ب-ب`, `ز-و-ج`, `ق-و-م`, `ع-د-و`<br>Rasm: `وتذرون ما خلق لكم ربكم من أزوجكم بل أنتم قوم عادون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:167`** | `ق-و-ل`, `ن-ه-ي`, `ك-و-ن`, `خ-ر-ج`<br>Rasm: `قالوا لئن لم تنته يلوط لتكونن من ٱلمخرجين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:168`** | `ق-و-ل`, `ع-م-ل`, `ق-ل-ي`<br>Rasm: `قال إنى لعملكم من ٱلقالين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:169`** | `ر-ب-ب`, `ن-ج-و`, `أ-ه-ل`, `ع-م-ل`<br>Rasm: `رب نجنى وأهلى مما يعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:170`** | `ن-ج-و`, `أ-ه-ل`, `ج-م-ع`<br>Rasm: `فنجينه وأهله أجمعين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:171`** | `ع-ج-ز`, `غ-ب-ر`<br>Rasm: `إلا عجوزا فى ٱلغبرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:172`** | `د-م-ر`, `أ-خ-ر`<br>Rasm: `ثم دمرنا ٱلءاخرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:173`** | `م-ط-ر`, `س-و-أ`, `ن-ذ-ر`<br>Rasm: `وأمطرنا عليهم مطرا فساء مطر ٱلمنذرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:174`** | `أ-ي-ي`, `ك-و-ن`, `ك-ث-ر`, `أ-م-ن`<br>Rasm: `إن فى ذلك لءاية وما كان أكثرهم مؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:175`** | `ر-ب-ب`, `ع-ز-ز`, `ر-ح-م`<br>Rasm: `وإن ربك لهو ٱلعزيز ٱلرحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:176`** | `ك-ذ-ب`, `ص-ح-ب`, `ر-س-ل`<br>Rasm: `كذب أصحب لـيكة ٱلمرسلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:177`** | `ق-و-ل`, `و-ق-ي`<br>Rasm: `إذ قال لهم شعيب ألا تتقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:178`** | `ر-س-ل`, `أ-م-ن`<br>Rasm: `إنى لكم رسول أمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:179`** | `و-ق-ي`, `أ-ل-ه`, `ط-و-ع`<br>Rasm: `فٱتقوا ٱلله وأطيعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:180`** | `س-أ-ل`, `أ-ج-ر`, `ر-ب-ب`, `ع-ل-م`<br>Rasm: `وما أسـلكم عليه من أجر إن أجرى إلا على رب ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:181`** | `و-ف-ي`, `ك-ي-ل`, `ك-و-ن`, `خ-س-ر`<br>Rasm: `أوفوا ٱلكيل ولا تكونوا من ٱلمخسرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:182`** | `و-ز-ن`, `ق-س-ط-س`, `ق-و-م`<br>Rasm: `وزنوا بٱلقسطاس ٱلمستقيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:183`** | `ب-خ-س`, `ن-و-س`, `ش-ي-أ`, `ع-ث-و`, `أ-ر-ض`, `ف-س-د`<br>Rasm: `ولا تبخسوا ٱلناس أشياءهم ولا تعثوا فى ٱلأرض مفسدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:184`** | `و-ق-ي`, `خ-ل-ق`, `ج-ب-ل`, `أ-و-ل`<br>Rasm: `وٱتقوا ٱلذى خلقكم وٱلجبلة ٱلأولين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:185`** | `ق-و-ل`, `س-ح-ر`<br>Rasm: `قالوا إنما أنت من ٱلمسحرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:186`** | `ب-ش-ر`, `م-ث-ل`, `ظ-ن-ن`, `ك-ذ-ب`<br>Rasm: `وما أنت إلا بشر مثلنا وإن نظنك لمن ٱلكذبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:187`** | `س-ق-ط`, `ك-س-ف`, `س-م-و`, `ك-و-ن`, `ص-د-ق`<br>Rasm: `فأسقط علينا كسفا من ٱلسماء إن كنت من ٱلصدقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:188`** | `ق-و-ل`, `ر-ب-ب`, `ع-ل-م`, `ع-م-ل`<br>Rasm: `قال ربى أعلم بما تعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:189`** | `ك-ذ-ب`, `أ-خ-ذ`, `ع-ذ-ب`, `ي-و-م`, `ظ-ل-ل`, `ك-و-ن`, `ع-ظ-م`<br>Rasm: `فكذبوه فأخذهم عذاب يوم ٱلظلة إنه كان عذاب يوم عظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:190`** | `أ-ي-ي`, `ك-و-ن`, `ك-ث-ر`, `أ-م-ن`<br>Rasm: `إن فى ذلك لءاية وما كان أكثرهم مؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:191`** | `ر-ب-ب`, `ع-ز-ز`, `ر-ح-م`<br>Rasm: `وإن ربك لهو ٱلعزيز ٱلرحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:192`** | `ن-ز-ل`, `ر-ب-ب`, `ع-ل-م`<br>Rasm: `وإنه لتنزيل رب ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:193`** | `ن-ز-ل`, `ر-و-ح`, `أ-م-ن`<br>Rasm: `نزل به ٱلروح ٱلأمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:194`** | `ق-ل-ب`, `ك-و-ن`, `ن-ذ-ر`<br>Rasm: `على قلبك لتكون من ٱلمنذرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:195`** | `ل-س-ن`, `ع-ر-ب`, `ب-ي-ن`<br>Rasm: `بلسان عربى مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:196`** | `ز-ب-ر`, `أ-و-ل`<br>Rasm: `وإنه لفى زبر ٱلأولين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:197`** | `ك-و-ن`, `أ-ي-ي`, `ع-ل-م`, `ب-ن-ي`<br>Rasm: `أولم يكن لهم ءاية أن يعلمه علمؤا بنى إسرءيل` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:198`** | `ن-ز-ل`, `ب-ع-ض`, `ع-ج-م`<br>Rasm: `ولو نزلنه على بعض ٱلأعجمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:199`** | `ق-ر-أ`, `ك-و-ن`, `أ-م-ن`<br>Rasm: `فقرأه عليهم ما كانوا به مؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:200`** | `س-ل-ك`, `ق-ل-ب`, `ج-ر-م`<br>Rasm: `كذلك سلكنه فى قلوب ٱلمجرمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:201`** | `أ-م-ن`, `ر-أ-ي`, `ع-ذ-ب`, `أ-ل-م`<br>Rasm: `لا يؤمنون به حتى يروا ٱلعذاب ٱلأليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:202`** | `أ-ت-ي`, `ب-غ-ت`, `ش-ع-ر`<br>Rasm: `فيأتيهم بغتة وهم لا يشعرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:203`** | `ق-و-ل`, `ن-ظ-ر`<br>Rasm: `فيقولوا هل نحن منظرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:204`** | `ع-ذ-ب`, `ع-ج-ل`<br>Rasm: `أفبعذابنا يستعجلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:205`** | `ر-أ-ي`, `م-ت-ع`, `س-ن-و`<br>Rasm: `أفرءيت إن متعنهم سنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:206`** | `ج-ي-أ`, `ك-و-ن`, `و-ع-د`<br>Rasm: `ثم جاءهم ما كانوا يوعدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:207`** | `غ-ن-ي`, `ك-و-ن`, `م-ت-ع`<br>Rasm: `ما أغنى عنهم ما كانوا يمتعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:208`** | `ه-ل-ك`, `ق-ر-ي`, `ن-ذ-ر`<br>Rasm: `وما أهلكنا من قرية إلا لها منذرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:209`** | `ذ-ك-ر`, `ك-و-ن`, `ظ-ل-م`<br>Rasm: `ذكرى وما كنا ظلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:210`** | `ن-ز-ل`, `ش-ط-ن`<br>Rasm: `وما تنزلت به ٱلشيطين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:211`** | `ب-غ-ي`, `ط-و-ع`<br>Rasm: `وما ينبغى لهم وما يستطيعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:212`** | `س-م-ع`, `ع-ز-ل`<br>Rasm: `إنهم عن ٱلسمع لمعزولون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:213`** | `د-ع-و`, `أ-ل-ه`, `أ-خ-ر`, `ك-و-ن`, `ع-ذ-ب`<br>Rasm: `فلا تدع مع ٱلله إلها ءاخر فتكون من ٱلمعذبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:214`** | `ن-ذ-ر`, `ع-ش-ر`, `ق-ر-ب`<br>Rasm: `وأنذر عشيرتك ٱلأقربين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:215`** | `خ-ف-ض`, `ج-ن-ح`, `ت-ب-ع`, `أ-م-ن`<br>Rasm: `وٱخفض جناحك لمن ٱتبعك من ٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:216`** | `ع-ص-ي`, `ق-و-ل`, `ب-ر-أ`, `ع-م-ل`<br>Rasm: `فإن عصوك فقل إنى برىء مما تعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:217`** | `و-ك-ل`, `ع-ز-ز`, `ر-ح-م`<br>Rasm: `وتوكل على ٱلعزيز ٱلرحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:218`** | `ر-أ-ي`, `ح-ي-ن`, `ق-و-م`<br>Rasm: `ٱلذى يرىك حين تقوم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:219`** | `ق-ل-ب`, `س-ج-د`<br>Rasm: `وتقلبك فى ٱلسجدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:220`** | `س-م-ع`, `ع-ل-م`<br>Rasm: `إنه هو ٱلسميع ٱلعليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:221`** | `ن-ب-أ`, `ن-ز-ل`, `ش-ط-ن`<br>Rasm: `هل أنبئكم على من تنزل ٱلشيطين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:222`** | `ن-ز-ل`, `ك-ل-ل`, `أ-ف-ك`, `أ-ث-م`<br>Rasm: `تنزل على كل أفاك أثيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:223`** | `ل-ق-ي`, `س-م-ع`, `ك-ث-ر`, `ك-ذ-ب`<br>Rasm: `يلقون ٱلسمع وأكثرهم كذبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:224`** | `ش-ع-ر`, `ت-ب-ع`, `غ-و-ي`<br>Rasm: `وٱلشعراء يتبعهم ٱلغاون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:225`** | `ر-أ-ي`, `ك-ل-ل`, `و-د-ي`, `ه-ي-م`<br>Rasm: `ألم تر أنهم فى كل واد يهيمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:226`** | `ق-و-ل`, `ف-ع-ل`<br>Rasm: `وأنهم يقولون ما لا يفعلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`26:227`** | `أ-م-ن`, `ع-م-ل`, `ص-ل-ح`, `ذ-ك-ر`, `أ-ل-ه`, `ك-ث-ر`, `ن-ص-ر`, `ب-ع-د`, `ظ-ل-م`, `ع-ل-م`, `ق-ل-ب`<br>Rasm: `إلا ٱلذين ءامنوا وعملوا ٱلصلحت وذكروا ٱلله كثيرا وٱنتصروا من بعد ما ظلموا وسيعلم ٱلذين ظلموا أى منقلب ينقلبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |

---

## 27. Neml Suresi (النمل — `27:1`–`27:93`)
- **Kaynak:** `surahs/027_neml.json` | **Ayet Sayısı:** `93` | **Benzersiz Kök:** `265` | **Sürüm:** `v1.0`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`27:1`** | `أ-ي-ي`, `ق-ر-أ`, `ك-ت-ب`, `ب-ي-ن`<br>Rasm: `طس تلك ءايت ٱلقرءان وكتاب مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:2`** | `ه-د-ي`, `ب-ش-ر`, `أ-م-ن`<br>Rasm: `هدى وبشرى للمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:3`** | `ق-و-م`, `ص-ل-و`, `أ-ت-ي`, `ز-ك-و`, `أ-خ-ر`, `ي-ق-ن`<br>Rasm: `ٱلذين يقيمون ٱلصلوة ويؤتون ٱلزكوة وهم بٱلءاخرة هم يوقنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:4`** | `أ-م-ن`, `أ-خ-ر`, `ز-ي-ن`, `ع-م-ل`, `ع-م-ه`<br>Rasm: `إن ٱلذين لا يؤمنون بٱلءاخرة زينا لهم أعملهم فهم يعمهون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:5`** | `س-و-أ`, `ع-ذ-ب`, `أ-خ-ر`, `خ-س-ر`<br>Rasm: `أولئك ٱلذين لهم سوء ٱلعذاب وهم فى ٱلءاخرة هم ٱلأخسرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:6`** | `ل-ق-ي`, `ق-ر-أ`, `ل-د-ن`, `ح-ك-م`, `ع-ل-م`<br>Rasm: `وإنك لتلقى ٱلقرءان من لدن حكيم عليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:7`** | `ق-و-ل`, `أ-ه-ل`, `أ-ن-س`, `ن-و-ر`, `أ-ت-ي`, `خ-ب-ر`, `ش-ه-ب`, `ق-ب-س`, `ص-ل-ي`<br>Rasm: `إذ قال موسى لأهله إنى ءانست نارا سـاتيكم منها بخبر أو ءاتيكم بشهاب قبس لعلكم تصطلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:8`** | `ج-ي-أ`, `ن-د-و`, `ب-ر-ك`, `ن-و-ر`, `ح-و-ل`, `س-ب-ح`, `أ-ل-ه`, `ر-ب-ب`, `ع-ل-م`<br>Rasm: `فلما جاءها نودى أن بورك من فى ٱلنار ومن حولها وسبحن ٱلله رب ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:9`** | `أ-ل-ه`, `ع-ز-ز`, `ح-ك-م`<br>Rasm: `يموسى إنه أنا ٱلله ٱلعزيز ٱلحكيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:10`** | `ل-ق-ي`, `ع-ص-و`, `ر-أ-ي`, `ه-ز-ز`, `ج-ن-ن`, `و-ل-ي`, `د-ب-ر`, `ع-ق-ب`, `خ-و-ف`, `ر-س-ل`<br>Rasm: `وألق عصاك فلما رءاها تهتز كأنها جان ولى مدبرا ولم يعقب يموسى لا تخف إنى لا يخاف لدى ٱلمرسلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:11`** | `ظ-ل-م`, `ب-د-ل`, `ح-س-ن`, `ب-ع-د`, `س-و-أ`, `غ-ف-ر`, `ر-ح-م`<br>Rasm: `إلا من ظلم ثم بدل حسنا بعد سوء فإنى غفور رحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:12`** | `د-خ-ل`, `ي-د-ي`, `ج-ي-ب`, `خ-ر-ج`, `ب-ي-ض`, `غ-ي-ر`, `س-و-أ`, `ت-س-ع`, `أ-ي-ي`, `ق-و-م`, `ك-و-ن`, `ف-س-ق`<br>Rasm: `وأدخل يدك فى جيبك تخرج بيضاء من غير سوء فى تسع ءايت إلى فرعون وقومه إنهم كانوا قوما فسقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:13`** | `ج-ي-أ`, `أ-ي-ي`, `ب-ص-ر`, `ق-و-ل`, `س-ح-ر`, `ب-ي-ن`<br>Rasm: `فلما جاءتهم ءايتنا مبصرة قالوا هذا سحر مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:14`** | `ج-ح-د`, `ي-ق-ن`, `ن-ف-س`, `ظ-ل-م`, `ع-ل-و`, `ن-ظ-ر`, `ك-ي-ف`, `ك-و-ن`, `ع-ق-ب`, `ف-س-د`<br>Rasm: `وجحدوا بها وٱستيقنتها أنفسهم ظلما وعلوا فٱنظر كيف كان عقبة ٱلمفسدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:15`** | `أ-ت-ي`, `ع-ل-م`, `ق-و-ل`, `ح-م-د`, `أ-ل-ه`, `ف-ض-ل`, `ك-ث-ر`, `ع-ب-د`, `أ-م-ن`<br>Rasm: `ولقد ءاتينا داود وسليمن علما وقالا ٱلحمد لله ٱلذى فضلنا على كثير من عباده ٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:16`** | `و-ر-ث`, `ق-و-ل`, `ن-و-س`, `ع-ل-م`, `ن-ط-ق`, `ط-ي-ر`, `أ-ت-ي`, `ك-ل-ل`, `ش-ي-أ`, `ف-ض-ل`, `ب-ي-ن`<br>Rasm: `وورث سليمن داود وقال يأيها ٱلناس علمنا منطق ٱلطير وأوتينا من كل شىء إن هذا لهو ٱلفضل ٱلمبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:17`** | `ح-ش-ر`, `ج-ن-د`, `ج-ن-ن`, `أ-ن-س`, `ط-ي-ر`, `و-ز-ع`<br>Rasm: `وحشر لسليمن جنوده من ٱلجن وٱلإنس وٱلطير فهم يوزعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:18`** | `أ-ت-ي`, `و-د-ي`, `ن-م-ل`, `ق-و-ل`, `د-خ-ل`, `س-ك-ن`, `ح-ط-م`, `ج-ن-د`, `ش-ع-ر`<br>Rasm: `حتى إذا أتوا على واد ٱلنمل قالت نملة يأيها ٱلنمل ٱدخلوا مسكنكم لا يحطمنكم سليمن وجنوده وهم لا يشعرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:19`** | `ب-س-م`, `ض-ح-ك`, `ق-و-ل`, `ر-ب-ب`, `و-ز-ع`, `ش-ك-ر`, `ن-ع-م`, `و-ل-د`, `ع-م-ل`, `ص-ل-ح`, `ر-ض-و`, `د-خ-ل`, `ر-ح-م`, `ع-ب-د`<br>Rasm: `فتبسم ضاحكا من قولها وقال رب أوزعنى أن أشكر نعمتك ٱلتى أنعمت على وعلى ولدى وأن أعمل صلحا ترضىه وأدخلنى برحمتك فى عبادك ٱلصلحين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:20`** | `ف-ق-د`, `ط-ي-ر`, `ق-و-ل`, `ر-أ-ي`, `ه-د-ه-د`, `ك-و-ن`, `غ-ي-ب`<br>Rasm: `وتفقد ٱلطير فقال ما لى لا أرى ٱلهدهد أم كان من ٱلغائبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:21`** | `ع-ذ-ب`, `ش-د-د`, `ذ-ب-ح`, `أ-ت-ي`, `س-ل-ط`, `ب-ي-ن`<br>Rasm: `لأعذبنه عذابا شديدا أو لأاذبحنه أو ليأتينى بسلطن مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:22`** | `م-ك-ث`, `غ-ي-ر`, `ب-ع-د`, `ق-و-ل`, `ح-و-ط`, `ج-ي-أ`, `ن-ب-أ`, `ي-ق-ن`<br>Rasm: `فمكث غير بعيد فقال أحطت بما لم تحط به وجئتك من سبإ بنبإ يقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:23`** | `و-ج-د`, `م-ر-أ`, `م-ل-ك`, `أ-ت-ي`, `ك-ل-ل`, `ش-ي-أ`, `ع-ر-ش`, `ع-ظ-م`<br>Rasm: `إنى وجدت ٱمرأة تملكهم وأوتيت من كل شىء ولها عرش عظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:24`** | `و-ج-د`, `ق-و-م`, `س-ج-د`, `ش-م-س`, `د-و-ن`, `أ-ل-ه`, `ز-ي-ن`, `ش-ط-ن`, `ع-م-ل`, `ص-د-د`, `س-ب-ل`, `ه-د-ي`<br>Rasm: `وجدتها وقومها يسجدون للشمس من دون ٱلله وزين لهم ٱلشيطن أعملهم فصدهم عن ٱلسبيل فهم لا يهتدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:25`** | `س-ج-د`, `أ-ل-ه`, `خ-ر-ج`, `خ-ب-أ`, `س-م-و`, `أ-ر-ض`, `ع-ل-م`, `خ-ف-ي`, `ع-ل-ن`<br>Rasm: `ألا يسجدوا لله ٱلذى يخرج ٱلخبء فى ٱلسموت وٱلأرض ويعلم ما تخفون وما تعلنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:26`** | `أ-ل-ه`, `ر-ب-ب`, `ع-ر-ش`, `ع-ظ-م`<br>Rasm: `ٱلله لا إله إلا هو رب ٱلعرش ٱلعظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:27`** | `ق-و-ل`, `ن-ظ-ر`, `ص-د-ق`, `ك-و-ن`, `ك-ذ-ب`<br>Rasm: `قال سننظر أصدقت أم كنت من ٱلكذبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:28`** | `ذ-ه-ب`, `ك-ت-ب`, `ل-ق-ي`, `و-ل-ي`, `ن-ظ-ر`, `ر-ج-ع`<br>Rasm: `ٱذهب بكتبى هذا فألقه إليهم ثم تول عنهم فٱنظر ماذا يرجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:29`** | `ق-و-ل`, `م-ل-أ`, `ل-ق-ي`, `ك-ت-ب`, `ك-ر-م`<br>Rasm: `قالت يأيها ٱلملؤا إنى ألقى إلى كتب كريم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:30`** | `س-م-و`, `أ-ل-ه`, `ر-ح-م`<br>Rasm: `إنه من سليمن وإنه بسم ٱلله ٱلرحمن ٱلرحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:31`** | `ع-ل-و`, `أ-ت-ي`, `س-ل-م`<br>Rasm: `ألا تعلوا على وأتونى مسلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:32`** | `ق-و-ل`, `م-ل-أ`, `ف-ت-ي`, `أ-م-ر`, `ك-و-ن`, `ق-ط-ع`, `ش-ه-د`<br>Rasm: `قالت يأيها ٱلملؤا أفتونى فى أمرى ما كنت قاطعة أمرا حتى تشهدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:33`** | `ق-و-ل`, `أ-و-ل`, `ق-و-ي`, `ب-أ-س`, `ش-د-د`, `أ-م-ر`, `ن-ظ-ر`<br>Rasm: `قالوا نحن أولوا قوة وأولوا بأس شديد وٱلأمر إليك فٱنظرى ماذا تأمرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:34`** | `ق-و-ل`, `م-ل-ك`, `د-خ-ل`, `ق-ر-ي`, `ف-س-د`, `ج-ع-ل`, `ع-ز-ز`, `أ-ه-ل`, `ذ-ل-ل`, `ف-ع-ل`<br>Rasm: `قالت إن ٱلملوك إذا دخلوا قرية أفسدوها وجعلوا أعزة أهلها أذلة وكذلك يفعلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:35`** | `ر-س-ل`, `ه-د-ي`, `ن-ظ-ر`, `ر-ج-ع`<br>Rasm: `وإنى مرسلة إليهم بهدية فناظرة بم يرجع ٱلمرسلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:36`** | `ج-ي-أ`, `ق-و-ل`, `م-د-د`, `م-و-ل`, `أ-ت-ي`, `أ-ل-ه`, `خ-ي-ر`, `ه-د-ي`, `ف-ر-ح`<br>Rasm: `فلما جاء سليمن قال أتمدونن بمال فما ءاتىن ٱلله خير مما ءاتىكم بل أنتم بهديتكم تفرحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:37`** | `ر-ج-ع`, `أ-ت-ي`, `ج-ن-د`, `ق-ب-ل`, `خ-ر-ج`, `ذ-ل-ل`, `ص-غ-ر`<br>Rasm: `ٱرجع إليهم فلنأتينهم بجنود لا قبل لهم بها ولنخرجنهم منها أذلة وهم صغرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:38`** | `ق-و-ل`, `م-ل-أ`, `أ-ت-ي`, `ع-ر-ش`, `ق-ب-ل`, `س-ل-م`<br>Rasm: `قال يأيها ٱلملؤا أيكم يأتينى بعرشها قبل أن يأتونى مسلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:39`** | `ق-و-ل`, `ع-ف-ر`, `ج-ن-ن`, `أ-ت-ي`, `ق-ب-ل`, `ق-و-م`, `ق-و-ي`, `أ-م-ن`<br>Rasm: `قال عفريت من ٱلجن أنا ءاتيك به قبل أن تقوم من مقامك وإنى عليه لقوى أمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:40`** | `ق-و-ل`, `ع-ن-د`, `ع-ل-م`, `ك-ت-ب`, `أ-ت-ي`, `ق-ب-ل`, `ر-د-د`, `ط-ر-ف`, `ر-أ-ي`, `ق-ر-ر`, `ف-ض-ل`, `ر-ب-ب`, `ب-ل-و`, `ش-ك-ر`, `ك-ف-ر`, `ن-ف-س`, `غ-ن-ي`, `ك-ر-م`<br>Rasm: `قال ٱلذى عنده علم من ٱلكتب أنا ءاتيك به قبل أن يرتد إليك طرفك فلما رءاه مستقرا عنده قال هذا من فضل ربى ليبلونى ءأشكر أم أكفر ومن شكر فإنما يشكر لنفسه ومن كفر فإن ربى غنى كريم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:41`** | `ق-و-ل`, `ن-ك-ر`, `ع-ر-ش`, `ن-ظ-ر`, `ه-د-ي`, `ك-و-ن`<br>Rasm: `قال نكروا لها عرشها ننظر أتهتدى أم تكون من ٱلذين لا يهتدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:42`** | `ج-ي-أ`, `ق-و-ل`, `ع-ر-ش`, `أ-ت-ي`, `ع-ل-م`, `ق-ب-ل`, `ك-و-ن`, `س-ل-م`<br>Rasm: `فلما جاءت قيل أهكذا عرشك قالت كأنه هو وأوتينا ٱلعلم من قبلها وكنا مسلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:43`** | `ص-د-د`, `ك-و-ن`, `ع-ب-د`, `د-و-ن`, `أ-ل-ه`, `ق-و-م`, `ك-ف-ر`<br>Rasm: `وصدها ما كانت تعبد من دون ٱلله إنها كانت من قوم كفرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:44`** | `ق-و-ل`, `د-خ-ل`, `ص-ر-ح`, `ر-أ-ي`, `ح-س-ب`, `ل-ج-ج`, `ك-ش-ف`, `س-و-ق`, `م-ر-د`, `ق-ر-ر`, `ر-ب-ب`, `ظ-ل-م`, `ن-ف-س`, `س-ل-م`, `أ-ل-ه`, `ع-ل-م`<br>Rasm: `قيل لها ٱدخلى ٱلصرح فلما رأته حسبته لجة وكشفت عن ساقيها قال إنه صرح ممرد من قوارير قالت رب إنى ظلمت نفسى وأسلمت مع سليمن لله رب ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:45`** | `ر-س-ل`, `أ-خ-و`, `ص-ل-ح`, `ع-ب-د`, `أ-ل-ه`, `ف-ر-ق`, `خ-ص-م`<br>Rasm: `ولقد أرسلنا إلى ثمود أخاهم صلحا أن ٱعبدوا ٱلله فإذا هم فريقان يختصمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:46`** | `ق-و-ل`, `ق-و-م`, `ع-ج-ل`, `س-و-أ`, `ق-ب-ل`, `ح-س-ن`, `غ-ف-ر`, `أ-ل-ه`, `ر-ح-م`<br>Rasm: `قال يقوم لم تستعجلون بٱلسيئة قبل ٱلحسنة لولا تستغفرون ٱلله لعلكم ترحمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:47`** | `ق-و-ل`, `ط-ي-ر`, `ع-ن-د`, `أ-ل-ه`, `ق-و-م`, `ف-ت-ن`<br>Rasm: `قالوا ٱطيرنا بك وبمن معك قال طئركم عند ٱلله بل أنتم قوم تفتنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:48`** | `ك-و-ن`, `م-د-ن`, `ت-س-ع`, `ر-ه-ط`, `ف-س-د`, `أ-ر-ض`, `ص-ل-ح`<br>Rasm: `وكان فى ٱلمدينة تسعة رهط يفسدون فى ٱلأرض ولا يصلحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:49`** | `ق-و-ل`, `ق-س-م`, `أ-ل-ه`, `ب-ي-ت`, `أ-ه-ل`, `و-ل-ي`, `ش-ه-د`, `ه-ل-ك`, `ص-د-ق`<br>Rasm: `قالوا تقاسموا بٱلله لنبيتنه وأهله ثم لنقولن لوليه ما شهدنا مهلك أهله وإنا لصدقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:50`** | `م-ك-ر`, `ش-ع-ر`<br>Rasm: `ومكروا مكرا ومكرنا مكرا وهم لا يشعرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:51`** | `ن-ظ-ر`, `ك-ي-ف`, `ك-و-ن`, `ع-ق-ب`, `م-ك-ر`, `د-م-ر`, `ق-و-م`, `ج-م-ع`<br>Rasm: `فٱنظر كيف كان عقبة مكرهم أنا دمرنهم وقومهم أجمعين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:52`** | `ب-ي-ت`, `خ-و-ي`, `ظ-ل-م`, `أ-ي-ي`, `ق-و-م`, `ع-ل-م`<br>Rasm: `فتلك بيوتهم خاوية بما ظلموا إن فى ذلك لءاية لقوم يعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:53`** | `ن-ج-و`, `أ-م-ن`, `ك-و-ن`, `و-ق-ي`<br>Rasm: `وأنجينا ٱلذين ءامنوا وكانوا يتقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:54`** | `ق-و-ل`, `ق-و-م`, `أ-ت-ي`, `ف-ح-ش`, `ب-ص-ر`<br>Rasm: `ولوطا إذ قال لقومه أتأتون ٱلفحشة وأنتم تبصرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:55`** | `أ-ت-ي`, `ر-ج-ل`, `ش-ه-و`, `د-و-ن`, `ن-س-و`, `ق-و-م`, `ج-ه-ل`<br>Rasm: `أئنكم لتأتون ٱلرجال شهوة من دون ٱلنساء بل أنتم قوم تجهلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:56`** | `ك-و-ن`, `ج-و-ب`, `ق-و-م`, `ق-و-ل`, `خ-ر-ج`, `أ-و-ل`, `ق-ر-ي`, `أ-ن-س`, `ط-ه-ر`<br>Rasm: `فما كان جواب قومه إلا أن قالوا أخرجوا ءال لوط من قريتكم إنهم أناس يتطهرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:57`** | `ن-ج-و`, `أ-ه-ل`, `م-ر-أ`, `ق-د-ر`, `غ-ب-ر`<br>Rasm: `فأنجينه وأهله إلا ٱمرأته قدرنها من ٱلغبرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:58`** | `م-ط-ر`, `س-و-أ`, `ن-ذ-ر`<br>Rasm: `وأمطرنا عليهم مطرا فساء مطر ٱلمنذرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:59`** | `ق-و-ل`, `ح-م-د`, `أ-ل-ه`, `س-ل-م`, `ع-ب-د`, `ص-ف-و`, `خ-ي-ر`, `ش-ر-ك`<br>Rasm: `قل ٱلحمد لله وسلم على عباده ٱلذين ٱصطفى ءالله خير أما يشركون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:60`** | `خ-ل-ق`, `س-م-و`, `أ-ر-ض`, `ن-ز-ل`, `م-و-ه`, `ن-ب-ت`, `ح-د-ق`, `ب-ه-ج`, `ك-و-ن`, `ش-ج-ر`, `أ-ل-ه`, `ق-و-م`, `ع-د-ل`<br>Rasm: `أمن خلق ٱلسموت وٱلأرض وأنزل لكم من ٱلسماء ماء فأنبتنا به حدائق ذات بهجة ما كان لكم أن تنبتوا شجرها أءله مع ٱلله بل هم قوم يعدلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:61`** | `ج-ع-ل`, `أ-ر-ض`, `ق-ر-ر`, `خ-ل-ل`, `ن-ه-ر`, `ر-س-و`, `ب-ي-ن`, `ب-ح-ر`, `ح-ج-ز`, `أ-ل-ه`, `ك-ث-ر`, `ع-ل-م`<br>Rasm: `أمن جعل ٱلأرض قرارا وجعل خللها أنهرا وجعل لها روسى وجعل بين ٱلبحرين حاجزا أءله مع ٱلله بل أكثرهم لا يعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:62`** | `ج-و-ب`, `ض-ر-ر`, `د-ع-و`, `ك-ش-ف`, `س-و-أ`, `ج-ع-ل`, `خ-ل-ف`, `أ-ر-ض`, `أ-ل-ه`, `ق-ل-ل`, `ذ-ك-ر`<br>Rasm: `أمن يجيب ٱلمضطر إذا دعاه ويكشف ٱلسوء ويجعلكم خلفاء ٱلأرض أءله مع ٱلله قليلا ما تذكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:63`** | `ه-د-ي`, `ظ-ل-م`, `ب-ر-ر`, `ب-ح-ر`, `ر-س-ل`, `ر-و-ح`, `ب-ش-ر`, `ب-ي-ن`, `ي-د-ي`, `ر-ح-م`, `أ-ل-ه`, `ع-ل-و`, `ش-ر-ك`<br>Rasm: `أمن يهديكم فى ظلمت ٱلبر وٱلبحر ومن يرسل ٱلريح بشرا بين يدى رحمته أءله مع ٱلله تعلى ٱلله عما يشركون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:64`** | `ب-د-أ`, `خ-ل-ق`, `ع-و-د`, `ر-ز-ق`, `س-م-و`, `أ-ر-ض`, `أ-ل-ه`, `ق-و-ل`, `ه-أ-ت`, `ب-ر-ه-ن`, `ك-و-ن`, `ص-د-ق`<br>Rasm: `أمن يبدؤا ٱلخلق ثم يعيده ومن يرزقكم من ٱلسماء وٱلأرض أءله مع ٱلله قل هاتوا برهنكم إن كنتم صدقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:65`** | `ق-و-ل`, `ع-ل-م`, `س-م-و`, `أ-ر-ض`, `غ-ي-ب`, `أ-ل-ه`, `ش-ع-ر`, `ب-ع-ث`<br>Rasm: `قل لا يعلم من فى ٱلسموت وٱلأرض ٱلغيب إلا ٱلله وما يشعرون أيان يبعثون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:66`** | `د-ر-ك`, `ع-ل-م`, `أ-خ-ر`, `ش-ك-ك`, `ع-م-ي`<br>Rasm: `بل ٱدرك علمهم فى ٱلءاخرة بل هم فى شك منها بل هم منها عمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:67`** | `ق-و-ل`, `ك-ف-ر`, `ك-و-ن`, `ت-ر-ب`, `أ-ب-و`, `خ-ر-ج`<br>Rasm: `وقال ٱلذين كفروا أءذا كنا تربا وءاباؤنا أئنا لمخرجون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:68`** | `و-ع-د`, `أ-ب-و`, `ق-ب-ل`, `س-ط-ر`, `أ-و-ل`<br>Rasm: `لقد وعدنا هذا نحن وءاباؤنا من قبل إن هذا إلا أسطير ٱلأولين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:69`** | `ق-و-ل`, `س-ي-ر`, `أ-ر-ض`, `ن-ظ-ر`, `ك-ي-ف`, `ك-و-ن`, `ع-ق-ب`, `ج-ر-م`<br>Rasm: `قل سيروا فى ٱلأرض فٱنظروا كيف كان عقبة ٱلمجرمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:70`** | `ح-ز-ن`, `ك-و-ن`, `ض-ي-ق`, `م-ك-ر`<br>Rasm: `ولا تحزن عليهم ولا تكن فى ضيق مما يمكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:71`** | `ق-و-ل`, `و-ع-د`, `ك-و-ن`, `ص-د-ق`<br>Rasm: `ويقولون متى هذا ٱلوعد إن كنتم صدقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:72`** | `ق-و-ل`, `ع-س-ي`, `ك-و-ن`, `ر-د-ف`, `ب-ع-ض`, `ع-ج-ل`<br>Rasm: `قل عسى أن يكون ردف لكم بعض ٱلذى تستعجلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:73`** | `ر-ب-ب`, `ف-ض-ل`, `ن-و-س`, `ك-ث-ر`, `ش-ك-ر`<br>Rasm: `وإن ربك لذو فضل على ٱلناس ولكن أكثرهم لا يشكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:74`** | `ر-ب-ب`, `ع-ل-م`, `ك-ن-ن`, `ص-د-ر`, `ع-ل-ن`<br>Rasm: `وإن ربك ليعلم ما تكن صدورهم وما يعلنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:75`** | `غ-ي-ب`, `س-م-و`, `أ-ر-ض`, `ك-ت-ب`, `ب-ي-ن`<br>Rasm: `وما من غائبة فى ٱلسماء وٱلأرض إلا فى كتب مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:76`** | `ق-ر-أ`, `ق-ص-ص`, `ب-ن-ي`, `ك-ث-ر`, `خ-ل-ف`<br>Rasm: `إن هذا ٱلقرءان يقص على بنى إسرءيل أكثر ٱلذى هم فيه يختلفون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:77`** | `ه-د-ي`, `ر-ح-م`, `أ-م-ن`<br>Rasm: `وإنه لهدى ورحمة للمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:78`** | `ر-ب-ب`, `ق-ض-ي`, `ب-ي-ن`, `ح-ك-م`, `ع-ز-ز`, `ع-ل-م`<br>Rasm: `إن ربك يقضى بينهم بحكمه وهو ٱلعزيز ٱلعليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:79`** | `و-ك-ل`, `أ-ل-ه`, `ح-ق-ق`, `ب-ي-ن`<br>Rasm: `فتوكل على ٱلله إنك على ٱلحق ٱلمبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:80`** | `س-م-ع`, `م-و-ت`, `ص-م-م`, `د-ع-و`, `و-ل-ي`, `د-ب-ر`<br>Rasm: `إنك لا تسمع ٱلموتى ولا تسمع ٱلصم ٱلدعاء إذا ولوا مدبرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:81`** | `ه-د-ي`, `ع-م-ي`, `ض-ل-ل`, `س-م-ع`, `أ-م-ن`, `أ-ي-ي`, `س-ل-م`<br>Rasm: `وما أنت بهدى ٱلعمى عن ضللتهم إن تسمع إلا من يؤمن بـايتنا فهم مسلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:82`** | `و-ق-ع`, `ق-و-ل`, `خ-ر-ج`, `د-ب-ب`, `أ-ر-ض`, `ك-ل-م`, `ن-و-س`, `ك-و-ن`, `أ-ي-ي`, `ي-ق-ن`<br>Rasm: `وإذا وقع ٱلقول عليهم أخرجنا لهم دابة من ٱلأرض تكلمهم أن ٱلناس كانوا بـايتنا لا يوقنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:83`** | `ي-و-م`, `ح-ش-ر`, `ك-ل-ل`, `أ-م-م`, `ف-و-ج`, `ك-ذ-ب`, `أ-ي-ي`, `و-ز-ع`<br>Rasm: `ويوم نحشر من كل أمة فوجا ممن يكذب بـايتنا فهم يوزعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:84`** | `ج-ي-أ`, `ق-و-ل`, `ك-ذ-ب`, `أ-ي-ي`, `ح-و-ط`, `ع-ل-م`, `ك-و-ن`, `ع-م-ل`<br>Rasm: `حتى إذا جاءو قال أكذبتم بـايتى ولم تحيطوا بها علما أماذا كنتم تعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:85`** | `و-ق-ع`, `ق-و-ل`, `ظ-ل-م`, `ن-ط-ق`<br>Rasm: `ووقع ٱلقول عليهم بما ظلموا فهم لا ينطقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:86`** | `ر-أ-ي`, `ج-ع-ل`, `ل-ي-ل`, `س-ك-ن`, `ن-ه-ر`, `ب-ص-ر`, `أ-ي-ي`, `ق-و-م`, `أ-م-ن`<br>Rasm: `ألم يروا أنا جعلنا ٱليل ليسكنوا فيه وٱلنهار مبصرا إن فى ذلك لءايت لقوم يؤمنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:87`** | `ي-و-م`, `ن-ف-خ`, `ص-و-ر`, `ف-ز-ع`, `س-م-و`, `أ-ر-ض`, `ش-ي-أ`, `أ-ل-ه`, `ك-ل-ل`, `أ-ت-ي`, `د-خ-ر`<br>Rasm: `ويوم ينفخ فى ٱلصور ففزع من فى ٱلسموت ومن فى ٱلأرض إلا من شاء ٱلله وكل أتوه دخرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:88`** | `ر-أ-ي`, `ج-ب-ل`, `ح-س-ب`, `ج-م-د`, `م-ر-ر`, `س-ح-ب`, `ص-ن-ع`, `أ-ل-ه`, `ت-ق-ن`, `ك-ل-ل`, `ش-ي-أ`, `خ-ب-ر`, `ف-ع-ل`<br>Rasm: `وترى ٱلجبال تحسبها جامدة وهى تمر مر ٱلسحاب صنع ٱلله ٱلذى أتقن كل شىء إنه خبير بما تفعلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:89`** | `ج-ي-أ`, `ح-س-ن`, `خ-ي-ر`, `ف-ز-ع`, `أ-م-ن`<br>Rasm: `من جاء بٱلحسنة فله خير منها وهم من فزع يومئذ ءامنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:90`** | `ج-ي-أ`, `س-و-أ`, `ك-ب-ب`, `و-ج-ه`, `ن-و-ر`, `ج-ز-ي`, `ك-و-ن`, `ع-م-ل`<br>Rasm: `ومن جاء بٱلسيئة فكبت وجوههم فى ٱلنار هل تجزون إلا ما كنتم تعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:91`** | `أ-م-ر`, `ع-ب-د`, `ر-ب-ب`, `ب-ل-د`, `ح-ر-م`, `ك-ل-ل`, `ش-ي-أ`, `ك-و-ن`, `س-ل-م`<br>Rasm: `إنما أمرت أن أعبد رب هذه ٱلبلدة ٱلذى حرمها وله كل شىء وأمرت أن أكون من ٱلمسلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:92`** | `ت-ل-و`, `ق-ر-أ`, `ه-د-ي`, `ن-ف-س`, `ض-ل-ل`, `ق-و-ل`, `ن-ذ-ر`<br>Rasm: `وأن أتلوا ٱلقرءان فمن ٱهتدى فإنما يهتدى لنفسه ومن ضل فقل إنما أنا من ٱلمنذرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`27:93`** | `ق-و-ل`, `ح-م-د`, `أ-ل-ه`, `ر-أ-ي`, `أ-ي-ي`, `ع-ر-ف`, `ر-ب-ب`, `غ-ف-ل`, `ع-م-ل`<br>Rasm: `وقل ٱلحمد لله سيريكم ءايته فتعرفونها وما ربك بغفل عما تعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |

---

## 28. Kasas Suresi (القصص — `28:1`–`28:88`)
- **Kaynak:** `surahs/028_kasas.json` | **Ayet Sayısı:** `88` | **Benzersiz Kök:** `296` | **Sürüm:** `v1.0`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`28:1`** | *(köksüz)*<br>Rasm: `طسم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:2`** | `أ-ي-ي`, `ك-ت-ب`, `ب-ي-ن`<br>Rasm: `تلك ءايت ٱلكتب ٱلمبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:3`** | `ت-ل-و`, `ن-ب-أ`, `ح-ق-ق`, `ق-و-م`, `أ-م-ن`<br>Rasm: `نتلوا عليك من نبإ موسى وفرعون بٱلحق لقوم يؤمنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:4`** | `ع-ل-و`, `أ-ر-ض`, `ج-ع-ل`, `أ-ه-ل`, `ش-ي-ع`, `ض-ع-ف`, `ط-و-ف`, `ذ-ب-ح`, `ب-ن-ي`, `ح-ي-ي`, `ن-س-و`, `ك-و-ن`, `ف-س-د`<br>Rasm: `إن فرعون علا فى ٱلأرض وجعل أهلها شيعا يستضعف طائفة منهم يذبح أبناءهم ويستحى نساءهم إنه كان من ٱلمفسدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:5`** | `ر-و-د`, `م-ن-ن`, `ض-ع-ف`, `أ-ر-ض`, `ج-ع-ل`, `أ-م-م`, `و-ر-ث`<br>Rasm: `ونريد أن نمن على ٱلذين ٱستضعفوا فى ٱلأرض ونجعلهم أئمة ونجعلهم ٱلورثين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:6`** | `م-ك-ن`, `أ-ر-ض`, `ر-أ-ي`, `ج-ن-د`, `ك-و-ن`, `ح-ذ-ر`<br>Rasm: `ونمكن لهم فى ٱلأرض ونرى فرعون وهمن وجنودهما منهم ما كانوا يحذرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:7`** | `و-ح-ي`, `أ-م-م`, `ر-ض-ع`, `خ-و-ف`, `ل-ق-ي`, `ي-م-م`, `ح-ز-ن`, `ر-د-د`, `ج-ع-ل`, `ر-س-ل`<br>Rasm: `وأوحينا إلى أم موسى أن أرضعيه فإذا خفت عليه فألقيه فى ٱليم ولا تخافى ولا تحزنى إنا رادوه إليك وجاعلوه من ٱلمرسلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:8`** | `ل-ق-ط`, `أ-و-ل`, `ك-و-ن`, `ع-د-و`, `ح-ز-ن`, `ج-ن-د`, `خ-ط-أ`<br>Rasm: `فٱلتقطه ءال فرعون ليكون لهم عدوا وحزنا إن فرعون وهمن وجنودهما كانوا خطـين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:9`** | `ق-و-ل`, `م-ر-أ`, `ق-ر-ر`, `ع-ي-ن`, `ق-ت-ل`, `ع-س-ي`, `ن-ف-ع`, `أ-خ-ذ`, `و-ل-د`, `ش-ع-ر`<br>Rasm: `وقالت ٱمرأت فرعون قرت عين لى ولك لا تقتلوه عسى أن ينفعنا أو نتخذه ولدا وهم لا يشعرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:10`** | `ص-ب-ح`, `ف-أ-د`, `أ-م-م`, `ف-ر-غ`, `ك-و-د`, `ب-د-و`, `ر-ب-ط`, `ق-ل-ب`, `ك-و-ن`, `أ-م-ن`<br>Rasm: `وأصبح فؤاد أم موسى فرغا إن كادت لتبدى به لولا أن ربطنا على قلبها لتكون من ٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:11`** | `ق-و-ل`, `أ-خ-و`, `ق-ص-ص`, `ب-ص-ر`, `ج-ن-ب`, `ش-ع-ر`<br>Rasm: `وقالت لأخته قصيه فبصرت به عن جنب وهم لا يشعرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:12`** | `ح-ر-م`, `ر-ض-ع`, `ق-ب-ل`, `ق-و-ل`, `د-ل-ل`, `أ-ه-ل`, `ب-ي-ت`, `ك-ف-ل`, `ن-ص-ح`<br>Rasm: `وحرمنا عليه ٱلمراضع من قبل فقالت هل أدلكم على أهل بيت يكفلونه لكم وهم له نصحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:13`** | `ر-د-د`, `أ-م-م`, `ق-ر-ر`, `ع-ي-ن`, `ح-ز-ن`, `ع-ل-م`, `و-ع-د`, `أ-ل-ه`, `ح-ق-ق`, `ك-ث-ر`<br>Rasm: `فرددنه إلى أمه كى تقر عينها ولا تحزن ولتعلم أن وعد ٱلله حق ولكن أكثرهم لا يعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:14`** | `ب-ل-غ`, `ش-د-د`, `س-و-ي`, `أ-ت-ي`, `ح-ك-م`, `ع-ل-م`, `ج-ز-ي`, `ح-س-ن`<br>Rasm: `ولما بلغ أشده وٱستوى ءاتينه حكما وعلما وكذلك نجزى ٱلمحسنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:15`** | `د-خ-ل`, `م-د-ن`, `ح-ي-ن`, `غ-ف-ل`, `أ-ه-ل`, `و-ج-د`, `ر-ج-ل`, `ق-ت-ل`, `ش-ي-ع`, `ع-د-و`, `غ-و-ث`, `و-ك-ز`, `ق-ض-ي`, `ق-و-ل`, `ع-م-ل`, `ش-ط-ن`, `ض-ل-ل`, `ب-ي-ن`<br>Rasm: `ودخل ٱلمدينة على حين غفلة من أهلها فوجد فيها رجلين يقتتلان هذا من شيعته وهذا من عدوه فٱستغثه ٱلذى من شيعته على ٱلذى من عدوه فوكزه موسى فقضى عليه قال هذا من عمل ٱلشيطن إنه عدو مضل مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:16`** | `ق-و-ل`, `ر-ب-ب`, `ظ-ل-م`, `ن-ف-س`, `غ-ف-ر`, `ر-ح-م`<br>Rasm: `قال رب إنى ظلمت نفسى فٱغفر لى فغفر له إنه هو ٱلغفور ٱلرحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:17`** | `ق-و-ل`, `ر-ب-ب`, `ن-ع-م`, `ك-و-ن`, `ظ-ه-ر`, `ج-ر-م`<br>Rasm: `قال رب بما أنعمت على فلن أكون ظهيرا للمجرمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:18`** | `ص-ب-ح`, `م-د-ن`, `خ-و-ف`, `ر-ق-ب`, `ن-ص-ر`, `ص-ر-خ`, `ق-و-ل`, `غ-و-ي`, `ب-ي-ن`<br>Rasm: `فأصبح فى ٱلمدينة خائفا يترقب فإذا ٱلذى ٱستنصره بٱلأمس يستصرخه قال له موسى إنك لغوى مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:19`** | `ر-و-د`, `ب-ط-ش`, `ع-د-و`, `ق-و-ل`, `ق-ت-ل`, `ن-ف-س`, `ك-و-ن`, `ج-ب-ر`, `أ-ر-ض`, `ص-ل-ح`<br>Rasm: `فلما أن أراد أن يبطش بٱلذى هو عدو لهما قال يموسى أتريد أن تقتلنى كما قتلت نفسا بٱلأمس إن تريد إلا أن تكون جبارا فى ٱلأرض وما تريد أن تكون من ٱلمصلحين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:20`** | `ج-ي-أ`, `ر-ج-ل`, `ق-ص-و`, `م-د-ن`, `س-ع-ي`, `ق-و-ل`, `م-ل-أ`, `أ-م-ر`, `ق-ت-ل`, `خ-ر-ج`, `ن-ص-ح`<br>Rasm: `وجاء رجل من أقصا ٱلمدينة يسعى قال يموسى إن ٱلملأ يأتمرون بك ليقتلوك فٱخرج إنى لك من ٱلنصحين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:21`** | `خ-ر-ج`, `خ-و-ف`, `ر-ق-ب`, `ق-و-ل`, `ر-ب-ب`, `ن-ج-و`, `ق-و-م`, `ظ-ل-م`<br>Rasm: `فخرج منها خائفا يترقب قال رب نجنى من ٱلقوم ٱلظلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:22`** | `و-ج-ه`, `ل-ق-ي`, `ق-و-ل`, `ع-س-ي`, `ر-ب-ب`, `ه-د-ي`, `س-و-ي`, `س-ب-ل`<br>Rasm: `ولما توجه تلقاء مدين قال عسى ربى أن يهدينى سواء ٱلسبيل` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:23`** | `و-ر-د`, `م-و-ه`, `و-ج-د`, `أ-م-م`, `ن-و-س`, `س-ق-ي`, `د-و-ن`, `م-ر-أ`, `ذ-و-د`, `ق-و-ل`, `خ-ط-ب`, `ص-د-ر`, `ر-ع-ي`, `أ-ب-و`, `ش-ي-خ`, `ك-ب-ر`<br>Rasm: `ولما ورد ماء مدين وجد عليه أمة من ٱلناس يسقون ووجد من دونهم ٱمرأتين تذودان قال ما خطبكما قالتا لا نسقى حتى يصدر ٱلرعاء وأبونا شيخ كبير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:24`** | `س-ق-ي`, `و-ل-ي`, `ظ-ل-ل`, `ق-و-ل`, `ر-ب-ب`, `ن-ز-ل`, `خ-ي-ر`, `ف-ق-ر`<br>Rasm: `فسقى لهما ثم تولى إلى ٱلظل فقال رب إنى لما أنزلت إلى من خير فقير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:25`** | `ج-ي-أ`, `أ-ح-د`, `م-ش-ي`, `ح-ي-ي`, `ق-و-ل`, `أ-ب-و`, `د-ع-و`, `ج-ز-ي`, `أ-ج-ر`, `س-ق-ي`, `ق-ص-ص`, `خ-و-ف`, `ن-ج-و`, `ق-و-م`, `ظ-ل-م`<br>Rasm: `فجاءته إحدىهما تمشى على ٱستحياء قالت إن أبى يدعوك ليجزيك أجر ما سقيت لنا فلما جاءه وقص عليه ٱلقصص قال لا تخف نجوت من ٱلقوم ٱلظلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:26`** | `ق-و-ل`, `أ-ح-د`, `أ-ب-و`, `أ-ج-ر`, `خ-ي-ر`, `ق-و-ي`, `أ-م-ن`<br>Rasm: `قالت إحدىهما يأبت ٱستـجره إن خير من ٱستـجرت ٱلقوى ٱلأمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:27`** | `ق-و-ل`, `ر-و-د`, `ن-ك-ح`, `أ-ح-د`, `ب-ن-ي`, `أ-ج-ر`, `ث-م-ن`, `ح-ج-ج`, `ت-م-م`, `ع-ش-ر`, `ع-ن-د`, `ش-ق-ق`, `و-ج-د`, `ش-ي-أ`, `أ-ل-ه`, `ص-ل-ح`<br>Rasm: `قال إنى أريد أن أنكحك إحدى ٱبنتى هتين على أن تأجرنى ثمنى حجج فإن أتممت عشرا فمن عندك وما أريد أن أشق عليك ستجدنى إن شاء ٱلله من ٱلصلحين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:28`** | `ق-و-ل`, `ب-ي-ن`, `أ-ج-ل`, `ق-ض-ي`, `ع-د-و`, `أ-ل-ه`, `و-ك-ل`<br>Rasm: `قال ذلك بينى وبينك أيما ٱلأجلين قضيت فلا عدون على وٱلله على ما نقول وكيل` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:29`** | `ق-ض-ي`, `أ-ج-ل`, `س-ي-ر`, `أ-ه-ل`, `أ-ن-س`, `ج-ن-ب`, `ط-و-ر`, `ن-و-ر`, `ق-و-ل`, `م-ك-ث`, `أ-ت-ي`, `خ-ب-ر`, `ج-ذ-و`, `ص-ل-ي`<br>Rasm: `فلما قضى موسى ٱلأجل وسار بأهله ءانس من جانب ٱلطور نارا قال لأهله ٱمكثوا إنى ءانست نارا لعلى ءاتيكم منها بخبر أو جذوة من ٱلنار لعلكم تصطلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:30`** | `أ-ت-ي`, `ن-د-و`, `ش-ط-أ`, `و-د-ي`, `ي-م-ن`, `ب-ق-ع`, `ب-ر-ك`, `ش-ج-ر`, `أ-ل-ه`, `ر-ب-ب`, `ع-ل-م`<br>Rasm: `فلما أتىها نودى من شطئ ٱلواد ٱلأيمن فى ٱلبقعة ٱلمبركة من ٱلشجرة أن يموسى إنى أنا ٱلله رب ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:31`** | `ل-ق-ي`, `ع-ص-و`, `ر-أ-ي`, `ه-ز-ز`, `ج-ن-ن`, `و-ل-ي`, `د-ب-ر`, `ع-ق-ب`, `ق-ب-ل`, `خ-و-ف`, `أ-م-ن`<br>Rasm: `وأن ألق عصاك فلما رءاها تهتز كأنها جان ولى مدبرا ولم يعقب يموسى أقبل ولا تخف إنك من ٱلءامنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:32`** | `س-ل-ك`, `ي-د-ي`, `ج-ي-ب`, `خ-ر-ج`, `ب-ي-ض`, `غ-ي-ر`, `س-و-أ`, `ض-م-م`, `ج-ن-ح`, `ر-ه-ب`, `ب-ر-ه-ن`, `ر-ب-ب`, `م-ل-أ`, `ك-و-ن`, `ق-و-م`, `ف-س-ق`<br>Rasm: `ٱسلك يدك فى جيبك تخرج بيضاء من غير سوء وٱضمم إليك جناحك من ٱلرهب فذنك برهنان من ربك إلى فرعون وملإيه إنهم كانوا قوما فسقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:33`** | `ق-و-ل`, `ر-ب-ب`, `ق-ت-ل`, `ن-ف-س`, `خ-و-ف`<br>Rasm: `قال رب إنى قتلت منهم نفسا فأخاف أن يقتلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:34`** | `أ-خ-و`, `ف-ص-ح`, `ل-س-ن`, `ر-س-ل`, `ر-د-أ`, `ص-د-ق`, `خ-و-ف`, `ك-ذ-ب`<br>Rasm: `وأخى هرون هو أفصح منى لسانا فأرسله معى ردءا يصدقنى إنى أخاف أن يكذبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:35`** | `ق-و-ل`, `ش-د-د`, `ع-ض-د`, `أ-خ-و`, `ج-ع-ل`, `س-ل-ط`, `و-ص-ل`, `أ-ي-ي`, `ت-ب-ع`, `غ-ل-ب`<br>Rasm: `قال سنشد عضدك بأخيك ونجعل لكما سلطنا فلا يصلون إليكما بـايتنا أنتما ومن ٱتبعكما ٱلغلبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:36`** | `ج-ي-أ`, `أ-ي-ي`, `ب-ي-ن`, `ق-و-ل`, `س-ح-ر`, `ف-ر-ي`, `س-م-ع`, `أ-ب-و`, `أ-و-ل`<br>Rasm: `فلما جاءهم موسى بـايتنا بينت قالوا ما هذا إلا سحر مفترى وما سمعنا بهذا فى ءابائنا ٱلأولين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:37`** | `ق-و-ل`, `ر-ب-ب`, `ع-ل-م`, `ج-ي-أ`, `ه-د-ي`, `ع-ن-د`, `ك-و-ن`, `ع-ق-ب`, `د-و-ر`, `ف-ل-ح`, `ظ-ل-م`<br>Rasm: `وقال موسى ربى أعلم بمن جاء بٱلهدى من عنده ومن تكون له عقبة ٱلدار إنه لا يفلح ٱلظلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:38`** | `ق-و-ل`, `م-ل-أ`, `ع-ل-م`, `أ-ل-ه`, `غ-ي-ر`, `و-ق-د`, `ط-ي-ن`, `ج-ع-ل`, `ص-ر-ح`, `ط-ل-ع`, `ظ-ن-ن`, `ك-ذ-ب`<br>Rasm: `وقال فرعون يأيها ٱلملأ ما علمت لكم من إله غيرى فأوقد لى يهمن على ٱلطين فٱجعل لى صرحا لعلى أطلع إلى إله موسى وإنى لأظنه من ٱلكذبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:39`** | `ك-ب-ر`, `ج-ن-د`, `أ-ر-ض`, `غ-ي-ر`, `ح-ق-ق`, `ظ-ن-ن`, `ر-ج-ع`<br>Rasm: `وٱستكبر هو وجنوده فى ٱلأرض بغير ٱلحق وظنوا أنهم إلينا لا يرجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:40`** | `أ-خ-ذ`, `ج-ن-د`, `ن-ب-ذ`, `ي-م-م`, `ن-ظ-ر`, `ك-ي-ف`, `ك-و-ن`, `ع-ق-ب`, `ظ-ل-م`<br>Rasm: `فأخذنه وجنوده فنبذنهم فى ٱليم فٱنظر كيف كان عقبة ٱلظلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:41`** | `ج-ع-ل`, `أ-م-م`, `د-ع-و`, `ن-و-ر`, `ي-و-م`, `ق-و-م`, `ن-ص-ر`<br>Rasm: `وجعلنهم أئمة يدعون إلى ٱلنار ويوم ٱلقيمة لا ينصرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:42`** | `ت-ب-ع`, `د-ن-و`, `ل-ع-ن`, `ي-و-م`, `ق-و-م`, `ق-ب-ح`<br>Rasm: `وأتبعنهم فى هذه ٱلدنيا لعنة ويوم ٱلقيمة هم من ٱلمقبوحين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:43`** | `أ-ت-ي`, `ك-ت-ب`, `ب-ع-د`, `ه-ل-ك`, `ق-ر-ن`, `أ-و-ل`, `ب-ص-ر`, `ن-و-س`, `ه-د-ي`, `ر-ح-م`, `ذ-ك-ر`<br>Rasm: `ولقد ءاتينا موسى ٱلكتب من بعد ما أهلكنا ٱلقرون ٱلأولى بصائر للناس وهدى ورحمة لعلهم يتذكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:44`** | `ك-و-ن`, `ج-ن-ب`, `غ-ر-ب`, `ق-ض-ي`, `أ-م-ر`, `ش-ه-د`<br>Rasm: `وما كنت بجانب ٱلغربى إذ قضينا إلى موسى ٱلأمر وما كنت من ٱلشهدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:45`** | `ن-ش-أ`, `ق-ر-ن`, `ط-و-ل`, `ع-م-ر`, `ك-و-ن`, `ث-و-ي`, `أ-ه-ل`, `ت-ل-و`, `أ-ي-ي`, `ر-س-ل`<br>Rasm: `ولكنا أنشأنا قرونا فتطاول عليهم ٱلعمر وما كنت ثاويا فى أهل مدين تتلوا عليهم ءايتنا ولكنا كنا مرسلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:46`** | `ك-و-ن`, `ج-ن-ب`, `ط-و-ر`, `ن-د-و`, `ر-ح-م`, `ر-ب-ب`, `ن-ذ-ر`, `ق-و-م`, `أ-ت-ي`, `ق-ب-ل`, `ذ-ك-ر`<br>Rasm: `وما كنت بجانب ٱلطور إذ نادينا ولكن رحمة من ربك لتنذر قوما ما أتىهم من نذير من قبلك لعلهم يتذكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:47`** | `ص-و-ب`, `ق-د-م`, `ي-د-ي`, `ق-و-ل`, `ر-ب-ب`, `ر-س-ل`, `ت-ب-ع`, `أ-ي-ي`, `ك-و-ن`, `أ-م-ن`<br>Rasm: `ولولا أن تصيبهم مصيبة بما قدمت أيديهم فيقولوا ربنا لولا أرسلت إلينا رسولا فنتبع ءايتك ونكون من ٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:48`** | `ج-ي-أ`, `ح-ق-ق`, `ع-ن-د`, `ق-و-ل`, `أ-ت-ي`, `م-ث-ل`, `ك-ف-ر`, `ق-ب-ل`, `س-ح-ر`, `ظ-ه-ر`, `ك-ل-ل`<br>Rasm: `فلما جاءهم ٱلحق من عندنا قالوا لولا أوتى مثل ما أوتى موسى أولم يكفروا بما أوتى موسى من قبل قالوا سحران تظهرا وقالوا إنا بكل كفرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:49`** | `ق-و-ل`, `أ-ت-ي`, `ك-ت-ب`, `ع-ن-د`, `أ-ل-ه`, `ه-د-ي`, `ت-ب-ع`, `ك-و-ن`, `ص-د-ق`<br>Rasm: `قل فأتوا بكتب من عند ٱلله هو أهدى منهما أتبعه إن كنتم صدقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:50`** | `ج-و-ب`, `ع-ل-م`, `ت-ب-ع`, `ه-و-ي`, `ض-ل-ل`, `غ-ي-ر`, `ه-د-ي`, `أ-ل-ه`, `ق-و-م`, `ظ-ل-م`<br>Rasm: `فإن لم يستجيبوا لك فٱعلم أنما يتبعون أهواءهم ومن أضل ممن ٱتبع هوىه بغير هدى من ٱلله إن ٱلله لا يهدى ٱلقوم ٱلظلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:51`** | `و-ص-ل`, `ق-و-ل`, `ذ-ك-ر`<br>Rasm: `ولقد وصلنا لهم ٱلقول لعلهم يتذكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:52`** | `أ-ت-ي`, `ك-ت-ب`, `ق-ب-ل`, `أ-م-ن`<br>Rasm: `ٱلذين ءاتينهم ٱلكتب من قبله هم به يؤمنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:53`** | `ت-ل-و`, `ق-و-ل`, `أ-م-ن`, `ح-ق-ق`, `ر-ب-ب`, `ك-و-ن`, `ق-ب-ل`, `س-ل-م`<br>Rasm: `وإذا يتلى عليهم قالوا ءامنا به إنه ٱلحق من ربنا إنا كنا من قبله مسلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:54`** | `أ-ت-ي`, `أ-ج-ر`, `م-ر-ر`, `ص-ب-ر`, `د-ر-أ`, `ح-س-ن`, `س-و-أ`, `ر-ز-ق`, `ن-ف-ق`<br>Rasm: `أولئك يؤتون أجرهم مرتين بما صبروا ويدرءون بٱلحسنة ٱلسيئة ومما رزقنهم ينفقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:55`** | `س-م-ع`, `ل-غ-و`, `ع-ر-ض`, `ق-و-ل`, `ع-م-ل`, `س-ل-م`, `ب-غ-ي`, `ج-ه-ل`<br>Rasm: `وإذا سمعوا ٱللغو أعرضوا عنه وقالوا لنا أعملنا ولكم أعملكم سلم عليكم لا نبتغى ٱلجهلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:56`** | `ه-د-ي`, `ح-ب-ب`, `أ-ل-ه`, `ش-ي-أ`, `ع-ل-م`<br>Rasm: `إنك لا تهدى من أحببت ولكن ٱلله يهدى من يشاء وهو أعلم بٱلمهتدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:57`** | `ق-و-ل`, `ت-ب-ع`, `ه-د-ي`, `خ-ط-ف`, `أ-ر-ض`, `م-ك-ن`, `ح-ر-م`, `أ-م-ن`, `ج-ب-ي`, `ث-م-ر`, `ك-ل-ل`, `ش-ي-أ`, `ر-ز-ق`, `ل-د-ن`, `ك-ث-ر`, `ع-ل-م`<br>Rasm: `وقالوا إن نتبع ٱلهدى معك نتخطف من أرضنا أولم نمكن لهم حرما ءامنا يجبى إليه ثمرت كل شىء رزقا من لدنا ولكن أكثرهم لا يعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:58`** | `ه-ل-ك`, `ق-ر-ي`, `ب-ط-ر`, `ع-ي-ش`, `س-ك-ن`, `ب-ع-د`, `ق-ل-ل`, `ك-و-ن`, `و-ر-ث`<br>Rasm: `وكم أهلكنا من قرية بطرت معيشتها فتلك مسكنهم لم تسكن من بعدهم إلا قليلا وكنا نحن ٱلورثين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:59`** | `ك-و-ن`, `ر-ب-ب`, `ه-ل-ك`, `ق-ر-ي`, `ب-ع-ث`, `أ-م-م`, `ر-س-ل`, `ت-ل-و`, `أ-ي-ي`, `أ-ه-ل`, `ظ-ل-م`<br>Rasm: `وما كان ربك مهلك ٱلقرى حتى يبعث فى أمها رسولا يتلوا عليهم ءايتنا وما كنا مهلكى ٱلقرى إلا وأهلها ظلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:60`** | `أ-ت-ي`, `ش-ي-أ`, `م-ت-ع`, `ح-ي-ي`, `د-ن-و`, `ز-ي-ن`, `ع-ن-د`, `أ-ل-ه`, `خ-ي-ر`, `ب-ق-ي`, `ع-ق-ل`<br>Rasm: `وما أوتيتم من شىء فمتع ٱلحيوة ٱلدنيا وزينتها وما عند ٱلله خير وأبقى أفلا تعقلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:61`** | `و-ع-د`, `ح-س-ن`, `ل-ق-ي`, `م-ت-ع`, `ح-ي-ي`, `د-ن-و`, `ي-و-م`, `ق-و-م`, `ح-ض-ر`<br>Rasm: `أفمن وعدنه وعدا حسنا فهو لقيه كمن متعنه متع ٱلحيوة ٱلدنيا ثم هو يوم ٱلقيمة من ٱلمحضرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:62`** | `ي-و-م`, `ن-د-و`, `ق-و-ل`, `ش-ر-ك`, `ك-و-ن`, `ز-ع-م`<br>Rasm: `ويوم يناديهم فيقول أين شركاءى ٱلذين كنتم تزعمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:63`** | `ق-و-ل`, `ح-ق-ق`, `ر-ب-ب`, `غ-و-ي`, `ب-ر-أ`, `ك-و-ن`, `ع-ب-د`<br>Rasm: `قال ٱلذين حق عليهم ٱلقول ربنا هؤلاء ٱلذين أغوينا أغوينهم كما غوينا تبرأنا إليك ما كانوا إيانا يعبدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:64`** | `ق-و-ل`, `د-ع-و`, `ش-ر-ك`, `ج-و-ب`, `ر-أ-ي`, `ع-ذ-ب`, `ك-و-ن`, `ه-د-ي`<br>Rasm: `وقيل ٱدعوا شركاءكم فدعوهم فلم يستجيبوا لهم ورأوا ٱلعذاب لو أنهم كانوا يهتدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:65`** | `ي-و-م`, `ن-د-و`, `ق-و-ل`, `ج-و-ب`, `ر-س-ل`<br>Rasm: `ويوم يناديهم فيقول ماذا أجبتم ٱلمرسلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:66`** | `ع-م-ي`, `ن-ب-أ`, `س-أ-ل`<br>Rasm: `فعميت عليهم ٱلأنباء يومئذ فهم لا يتساءلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:67`** | `ت-و-ب`, `أ-م-ن`, `ع-م-ل`, `ص-ل-ح`, `ع-س-ي`, `ك-و-ن`, `ف-ل-ح`<br>Rasm: `فأما من تاب وءامن وعمل صلحا فعسى أن يكون من ٱلمفلحين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:68`** | `ر-ب-ب`, `خ-ل-ق`, `ش-ي-أ`, `خ-ي-ر`, `ك-و-ن`, `س-ب-ح`, `أ-ل-ه`, `ع-ل-و`, `ش-ر-ك`<br>Rasm: `وربك يخلق ما يشاء ويختار ما كان لهم ٱلخيرة سبحن ٱلله وتعلى عما يشركون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:69`** | `ر-ب-ب`, `ع-ل-م`, `ك-ن-ن`, `ص-د-ر`, `ع-ل-ن`<br>Rasm: `وربك يعلم ما تكن صدورهم وما يعلنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:70`** | `أ-ل-ه`, `ح-م-د`, `أ-و-ل`, `أ-خ-ر`, `ح-ك-م`, `ر-ج-ع`<br>Rasm: `وهو ٱلله لا إله إلا هو له ٱلحمد فى ٱلأولى وٱلءاخرة وله ٱلحكم وإليه ترجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:71`** | `ق-و-ل`, `ر-أ-ي`, `ج-ع-ل`, `أ-ل-ه`, `ل-ي-ل`, `س-ر-م-د`, `ي-و-م`, `ق-و-م`, `غ-ي-ر`, `أ-ت-ي`, `ض-و-أ`, `س-م-ع`<br>Rasm: `قل أرءيتم إن جعل ٱلله عليكم ٱليل سرمدا إلى يوم ٱلقيمة من إله غير ٱلله يأتيكم بضياء أفلا تسمعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:72`** | `ق-و-ل`, `ر-أ-ي`, `ج-ع-ل`, `أ-ل-ه`, `ن-ه-ر`, `س-ر-م-د`, `ي-و-م`, `ق-و-م`, `غ-ي-ر`, `أ-ت-ي`, `ل-ي-ل`, `س-ك-ن`, `ب-ص-ر`<br>Rasm: `قل أرءيتم إن جعل ٱلله عليكم ٱلنهار سرمدا إلى يوم ٱلقيمة من إله غير ٱلله يأتيكم بليل تسكنون فيه أفلا تبصرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:73`** | `ر-ح-م`, `ج-ع-ل`, `ل-ي-ل`, `ن-ه-ر`, `س-ك-ن`, `ب-غ-ي`, `ف-ض-ل`, `ش-ك-ر`<br>Rasm: `ومن رحمته جعل لكم ٱليل وٱلنهار لتسكنوا فيه ولتبتغوا من فضله ولعلكم تشكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:74`** | `ي-و-م`, `ن-د-و`, `ق-و-ل`, `ش-ر-ك`, `ك-و-ن`, `ز-ع-م`<br>Rasm: `ويوم يناديهم فيقول أين شركاءى ٱلذين كنتم تزعمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:75`** | `ن-ز-ع`, `ك-ل-ل`, `أ-م-م`, `ش-ه-د`, `ق-و-ل`, `ه-أ-ت`, `ب-ر-ه-ن`, `ع-ل-م`, `ح-ق-ق`, `أ-ل-ه`, `ض-ل-ل`, `ك-و-ن`, `ف-ر-ي`<br>Rasm: `ونزعنا من كل أمة شهيدا فقلنا هاتوا برهنكم فعلموا أن ٱلحق لله وضل عنهم ما كانوا يفترون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:76`** | `ك-و-ن`, `ق-و-م`, `ب-غ-ي`, `أ-ت-ي`, `ك-ن-ز`, `ف-ت-ح`, `ن-و-أ`, `ع-ص-ب`, `أ-و-ل`, `ق-و-ي`, `ق-و-ل`, `ف-ر-ح`, `أ-ل-ه`, `ح-ب-ب`<br>Rasm: `إن قرون كان من قوم موسى فبغى عليهم وءاتينه من ٱلكنوز ما إن مفاتحه لتنوأ بٱلعصبة أولى ٱلقوة إذ قال له قومه لا تفرح إن ٱلله لا يحب ٱلفرحين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:77`** | `ب-غ-ي`, `أ-ت-ي`, `أ-ل-ه`, `د-و-ر`, `أ-خ-ر`, `ن-س-ي`, `ن-ص-ب`, `د-ن-و`, `ح-س-ن`, `ف-س-د`, `أ-ر-ض`, `ح-ب-ب`<br>Rasm: `وٱبتغ فيما ءاتىك ٱلله ٱلدار ٱلءاخرة ولا تنس نصيبك من ٱلدنيا وأحسن كما أحسن ٱلله إليك ولا تبغ ٱلفساد فى ٱلأرض إن ٱلله لا يحب ٱلمفسدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:78`** | `ق-و-ل`, `أ-ت-ي`, `ع-ل-م`, `ع-ن-د`, `أ-ل-ه`, `ه-ل-ك`, `ق-ب-ل`, `ق-ر-ن`, `ش-د-د`, `ق-و-ي`, `ك-ث-ر`, `ج-م-ع`, `س-أ-ل`, `ذ-ن-ب`, `ج-ر-م`<br>Rasm: `قال إنما أوتيته على علم عندى أولم يعلم أن ٱلله قد أهلك من قبله من ٱلقرون من هو أشد منه قوة وأكثر جمعا ولا يسـل عن ذنوبهم ٱلمجرمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:79`** | `خ-ر-ج`, `ق-و-م`, `ز-ي-ن`, `ق-و-ل`, `ر-و-د`, `ح-ي-ي`, `د-ن-و`, `م-ث-ل`, `أ-ت-ي`, `ح-ظ-ظ`, `ع-ظ-م`<br>Rasm: `فخرج على قومه فى زينته قال ٱلذين يريدون ٱلحيوة ٱلدنيا يليت لنا مثل ما أوتى قرون إنه لذو حظ عظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:80`** | `ق-و-ل`, `أ-ت-ي`, `ع-ل-م`, `ث-و-ب`, `أ-ل-ه`, `خ-ي-ر`, `أ-م-ن`, `ع-م-ل`, `ص-ل-ح`, `ل-ق-ي`, `ص-ب-ر`<br>Rasm: `وقال ٱلذين أوتوا ٱلعلم ويلكم ثواب ٱلله خير لمن ءامن وعمل صلحا ولا يلقىها إلا ٱلصبرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:81`** | `خ-س-ف`, `د-و-ر`, `أ-ر-ض`, `ك-و-ن`, `ف-أ-ي`, `ن-ص-ر`, `د-و-ن`, `أ-ل-ه`<br>Rasm: `فخسفنا به وبداره ٱلأرض فما كان له من فئة ينصرونه من دون ٱلله وما كان من ٱلمنتصرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:82`** | `ص-ب-ح`, `م-ن-ي`, `ك-و-ن`, `ق-و-ل`, `أ-ل-ه`, `ب-س-ط`, `ر-ز-ق`, `ش-ي-أ`, `ع-ب-د`, `ق-د-ر`, `م-ن-ن`, `خ-س-ف`, `ف-ل-ح`, `ك-ف-ر`<br>Rasm: `وأصبح ٱلذين تمنوا مكانه بٱلأمس يقولون ويكأن ٱلله يبسط ٱلرزق لمن يشاء من عباده ويقدر لولا أن من ٱلله علينا لخسف بنا ويكأنه لا يفلح ٱلكفرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:83`** | `د-و-ر`, `أ-خ-ر`, `ج-ع-ل`, `ر-و-د`, `ع-ل-و`, `أ-ر-ض`, `ف-س-د`, `ع-ق-ب`, `و-ق-ي`<br>Rasm: `تلك ٱلدار ٱلءاخرة نجعلها للذين لا يريدون علوا فى ٱلأرض ولا فسادا وٱلعقبة للمتقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:84`** | `ج-ي-أ`, `ح-س-ن`, `خ-ي-ر`, `س-و-أ`, `ج-ز-ي`, `ع-م-ل`, `ك-و-ن`<br>Rasm: `من جاء بٱلحسنة فله خير منها ومن جاء بٱلسيئة فلا يجزى ٱلذين عملوا ٱلسيـات إلا ما كانوا يعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:85`** | `ف-ر-ض`, `ق-ر-أ`, `ر-د-د`, `ع-و-د`, `ق-و-ل`, `ر-ب-ب`, `ع-ل-م`, `ج-ي-أ`, `ه-د-ي`, `ض-ل-ل`, `ب-ي-ن`<br>Rasm: `إن ٱلذى فرض عليك ٱلقرءان لرادك إلى معاد قل ربى أعلم من جاء بٱلهدى ومن هو فى ضلل مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:86`** | `ك-و-ن`, `ر-ج-و`, `ل-ق-ي`, `ك-ت-ب`, `ر-ح-م`, `ر-ب-ب`, `ظ-ه-ر`, `ك-ف-ر`<br>Rasm: `وما كنت ترجوا أن يلقى إليك ٱلكتب إلا رحمة من ربك فلا تكونن ظهيرا للكفرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:87`** | `ص-د-د`, `أ-ي-ي`, `أ-ل-ه`, `ب-ع-د`, `ن-ز-ل`, `د-ع-و`, `ر-ب-ب`, `ك-و-ن`, `ش-ر-ك`<br>Rasm: `ولا يصدنك عن ءايت ٱلله بعد إذ أنزلت إليك وٱدع إلى ربك ولا تكونن من ٱلمشركين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`28:88`** | `د-ع-و`, `أ-ل-ه`, `أ-خ-ر`, `ك-ل-ل`, `ش-ي-أ`, `ه-ل-ك`, `و-ج-ه`, `ح-ك-م`, `ر-ج-ع`<br>Rasm: `ولا تدع مع ٱلله إلها ءاخر لا إله إلا هو كل شىء هالك إلا وجهه له ٱلحكم وإليه ترجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |

---

## 29. Ankebût Suresi (العنكبوت — `29:1`–`29:69`)
- **Kaynak:** `surahs/029_ankebut.json` | **Ayet Sayısı:** `69` | **Benzersiz Kök:** `223` | **Sürüm:** `v1.0`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`29:1`** | *(köksüz)*<br>Rasm: `الم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:2`** | `ح-س-ب`, `ن-و-س`, `ت-ر-ك`, `ق-و-ل`, `أ-م-ن`, `ف-ت-ن`<br>Rasm: `أحسب ٱلناس أن يتركوا أن يقولوا ءامنا وهم لا يفتنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:3`** | `ف-ت-ن`, `ق-ب-ل`, `ع-ل-م`, `أ-ل-ه`, `ص-د-ق`, `ك-ذ-ب`<br>Rasm: `ولقد فتنا ٱلذين من قبلهم فليعلمن ٱلله ٱلذين صدقوا وليعلمن ٱلكذبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:4`** | `ح-س-ب`, `ع-م-ل`, `س-و-أ`, `س-ب-ق`, `ح-ك-م`<br>Rasm: `أم حسب ٱلذين يعملون ٱلسيـات أن يسبقونا ساء ما يحكمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:5`** | `ك-و-ن`, `ر-ج-و`, `ل-ق-ي`, `أ-ل-ه`, `أ-ج-ل`, `أ-ت-ي`, `س-م-ع`, `ع-ل-م`<br>Rasm: `من كان يرجوا لقاء ٱلله فإن أجل ٱلله لءات وهو ٱلسميع ٱلعليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:6`** | `ج-ه-د`, `ن-ف-س`, `أ-ل-ه`, `غ-ن-ي`, `ع-ل-م`<br>Rasm: `ومن جهد فإنما يجهد لنفسه إن ٱلله لغنى عن ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:7`** | `أ-م-ن`, `ع-م-ل`, `ص-ل-ح`, `ك-ف-ر`, `س-و-أ`, `ج-ز-ي`, `ح-س-ن`, `ك-و-ن`<br>Rasm: `وٱلذين ءامنوا وعملوا ٱلصلحت لنكفرن عنهم سيـاتهم ولنجزينهم أحسن ٱلذى كانوا يعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:8`** | `و-ص-ي`, `أ-ن-س`, `و-ل-د`, `ح-س-ن`, `ج-ه-د`, `ش-ر-ك`, `ل-ي-س`, `ع-ل-م`, `ط-و-ع`, `ر-ج-ع`, `ن-ب-أ`, `ك-و-ن`, `ع-م-ل`<br>Rasm: `ووصينا ٱلإنسن بولديه حسنا وإن جهداك لتشرك بى ما ليس لك به علم فلا تطعهما إلى مرجعكم فأنبئكم بما كنتم تعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:9`** | `أ-م-ن`, `ع-م-ل`, `ص-ل-ح`, `د-خ-ل`<br>Rasm: `وٱلذين ءامنوا وعملوا ٱلصلحت لندخلنهم فى ٱلصلحين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:10`** | `ن-و-س`, `ق-و-ل`, `أ-م-ن`, `أ-ل-ه`, `أ-ذ-ي`, `ج-ع-ل`, `ف-ت-ن`, `ع-ذ-ب`, `ج-ي-أ`, `ن-ص-ر`, `ر-ب-ب`, `ك-و-ن`, `ل-ي-س`, `ع-ل-م`, `ص-د-ر`<br>Rasm: `ومن ٱلناس من يقول ءامنا بٱلله فإذا أوذى فى ٱلله جعل فتنة ٱلناس كعذاب ٱلله ولئن جاء نصر من ربك ليقولن إنا كنا معكم أوليس ٱلله بأعلم بما فى صدور ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:11`** | `ع-ل-م`, `أ-ل-ه`, `أ-م-ن`, `ن-ف-ق`<br>Rasm: `وليعلمن ٱلله ٱلذين ءامنوا وليعلمن ٱلمنفقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:12`** | `ق-و-ل`, `ك-ف-ر`, `أ-م-ن`, `ت-ب-ع`, `س-ب-ل`, `ح-م-ل`, `خ-ط-أ`, `ش-ي-أ`, `ك-ذ-ب`<br>Rasm: `وقال ٱلذين كفروا للذين ءامنوا ٱتبعوا سبيلنا ولنحمل خطيكم وما هم بحملين من خطيهم من شىء إنهم لكذبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:13`** | `ح-م-ل`, `ث-ق-ل`, `س-أ-ل`, `ي-و-م`, `ق-و-م`, `ك-و-ن`, `ف-ر-ي`<br>Rasm: `وليحملن أثقالهم وأثقالا مع أثقالهم وليسـلن يوم ٱلقيمة عما كانوا يفترون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:14`** | `ر-س-ل`, `ق-و-م`, `ل-ب-ث`, `أ-ل-ف`, `س-ن-و`, `خ-م-س`, `ع-و-م`, `أ-خ-ذ`, `ط-و-ف`, `ظ-ل-م`<br>Rasm: `ولقد أرسلنا نوحا إلى قومه فلبث فيهم ألف سنة إلا خمسين عاما فأخذهم ٱلطوفان وهم ظلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:15`** | `ن-ج-و`, `ص-ح-ب`, `س-ف-ن`, `ج-ع-ل`, `أ-ي-ي`, `ع-ل-م`<br>Rasm: `فأنجينه وأصحب ٱلسفينة وجعلنها ءاية للعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:16`** | `ق-و-ل`, `ق-و-م`, `ع-ب-د`, `أ-ل-ه`, `و-ق-ي`, `خ-ي-ر`, `ك-و-ن`, `ع-ل-م`<br>Rasm: `وإبرهيم إذ قال لقومه ٱعبدوا ٱلله وٱتقوه ذلكم خير لكم إن كنتم تعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:17`** | `ع-ب-د`, `د-و-ن`, `أ-ل-ه`, `و-ث-ن`, `خ-ل-ق`, `أ-ف-ك`, `م-ل-ك`, `ر-ز-ق`, `ب-غ-ي`, `ع-ن-د`, `ش-ك-ر`, `ر-ج-ع`<br>Rasm: `إنما تعبدون من دون ٱلله أوثنا وتخلقون إفكا إن ٱلذين تعبدون من دون ٱلله لا يملكون لكم رزقا فٱبتغوا عند ٱلله ٱلرزق وٱعبدوه وٱشكروا له إليه ترجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:18`** | `ك-ذ-ب`, `أ-م-م`, `ق-ب-ل`, `ر-س-ل`, `ب-ل-غ`, `ب-ي-ن`<br>Rasm: `وإن تكذبوا فقد كذب أمم من قبلكم وما على ٱلرسول إلا ٱلبلغ ٱلمبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:19`** | `ر-أ-ي`, `ك-ي-ف`, `ب-د-أ`, `أ-ل-ه`, `خ-ل-ق`, `ع-و-د`, `ي-س-ر`<br>Rasm: `أولم يروا كيف يبدئ ٱلله ٱلخلق ثم يعيده إن ذلك على ٱلله يسير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:20`** | `ق-و-ل`, `س-ي-ر`, `أ-ر-ض`, `ن-ظ-ر`, `ك-ي-ف`, `ب-د-أ`, `خ-ل-ق`, `أ-ل-ه`, `ن-ش-أ`, `أ-خ-ر`, `ك-ل-ل`, `ش-ي-أ`, `ق-د-ر`<br>Rasm: `قل سيروا فى ٱلأرض فٱنظروا كيف بدأ ٱلخلق ثم ٱلله ينشئ ٱلنشأة ٱلءاخرة إن ٱلله على كل شىء قدير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:21`** | `ع-ذ-ب`, `ش-ي-أ`, `ر-ح-م`, `ق-ل-ب`<br>Rasm: `يعذب من يشاء ويرحم من يشاء وإليه تقلبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:22`** | `ع-ج-ز`, `أ-ر-ض`, `س-م-و`, `د-و-ن`, `أ-ل-ه`, `و-ل-ي`, `ن-ص-ر`<br>Rasm: `وما أنتم بمعجزين فى ٱلأرض ولا فى ٱلسماء وما لكم من دون ٱلله من ولى ولا نصير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:23`** | `ك-ف-ر`, `أ-ي-ي`, `أ-ل-ه`, `ل-ق-ي`, `ي-أ-س`, `ر-ح-م`, `ع-ذ-ب`, `أ-ل-م`<br>Rasm: `وٱلذين كفروا بـايت ٱلله ولقائه أولئك يئسوا من رحمتى وأولئك لهم عذاب أليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:24`** | `ك-و-ن`, `ج-و-ب`, `ق-و-م`, `ق-و-ل`, `ق-ت-ل`, `ح-ر-ق`, `ن-ج-و`, `أ-ل-ه`, `ن-و-ر`, `أ-ي-ي`, `أ-م-ن`<br>Rasm: `فما كان جواب قومه إلا أن قالوا ٱقتلوه أو حرقوه فأنجىه ٱلله من ٱلنار إن فى ذلك لءايت لقوم يؤمنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:25`** | `ق-و-ل`, `أ-خ-ذ`, `د-و-ن`, `أ-ل-ه`, `و-ث-ن`, `و-د-د`, `ب-ي-ن`, `ح-ي-ي`, `د-ن-و`, `ي-و-م`, `ق-و-م`, `ك-ف-ر`, `ب-ع-ض`, `ل-ع-ن`, `أ-و-ي`, `ن-و-ر`, `ن-ص-ر`<br>Rasm: `وقال إنما ٱتخذتم من دون ٱلله أوثنا مودة بينكم فى ٱلحيوة ٱلدنيا ثم يوم ٱلقيمة يكفر بعضكم ببعض ويلعن بعضكم بعضا ومأوىكم ٱلنار وما لكم من نصرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:26`** | `أ-م-ن`, `ق-و-ل`, `ه-ج-ر`, `ر-ب-ب`, `ع-ز-ز`, `ح-ك-م`<br>Rasm: `فـامن له لوط وقال إنى مهاجر إلى ربى إنه هو ٱلعزيز ٱلحكيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:27`** | `و-ه-ب`, `ج-ع-ل`, `ذ-ر-ر`, `ن-ب-أ`, `ك-ت-ب`, `أ-ت-ي`, `أ-ج-ر`, `د-ن-و`, `أ-خ-ر`, `ص-ل-ح`<br>Rasm: `ووهبنا له إسحق ويعقوب وجعلنا فى ذريته ٱلنبوة وٱلكتب وءاتينه أجره فى ٱلدنيا وإنه فى ٱلءاخرة لمن ٱلصلحين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:28`** | `ق-و-ل`, `ق-و-م`, `أ-ت-ي`, `ف-ح-ش`, `س-ب-ق`, `أ-ح-د`, `ع-ل-م`<br>Rasm: `ولوطا إذ قال لقومه إنكم لتأتون ٱلفحشة ما سبقكم بها من أحد من ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:29`** | `أ-ت-ي`, `ر-ج-ل`, `ق-ط-ع`, `س-ب-ل`, `ن-د-و`, `ن-ك-ر`, `ك-و-ن`, `ج-و-ب`, `ق-و-م`, `ق-و-ل`, `ع-ذ-ب`, `أ-ل-ه`, `ص-د-ق`<br>Rasm: `أئنكم لتأتون ٱلرجال وتقطعون ٱلسبيل وتأتون فى ناديكم ٱلمنكر فما كان جواب قومه إلا أن قالوا ٱئتنا بعذاب ٱلله إن كنت من ٱلصدقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:30`** | `ق-و-ل`, `ر-ب-ب`, `ن-ص-ر`, `ق-و-م`, `ف-س-د`<br>Rasm: `قال رب ٱنصرنى على ٱلقوم ٱلمفسدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:31`** | `ج-ي-أ`, `ر-س-ل`, `ب-ش-ر`, `ق-و-ل`, `ه-ل-ك`, `أ-ه-ل`, `ق-ر-ي`, `ك-و-ن`, `ظ-ل-م`<br>Rasm: `ولما جاءت رسلنا إبرهيم بٱلبشرى قالوا إنا مهلكوا أهل هذه ٱلقرية إن أهلها كانوا ظلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:32`** | `ق-و-ل`, `ع-ل-م`, `ن-ج-و`, `أ-ه-ل`, `م-ر-أ`, `ك-و-ن`, `غ-ب-ر`<br>Rasm: `قال إن فيها لوطا قالوا نحن أعلم بمن فيها لننجينه وأهله إلا ٱمرأته كانت من ٱلغبرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:33`** | `ج-ي-أ`, `ر-س-ل`, `س-و-أ`, `ض-ي-ق`, `ذ-ر-ع`, `ق-و-ل`, `خ-و-ف`, `ح-ز-ن`, `ن-ج-و`, `أ-ه-ل`, `م-ر-أ`, `ك-و-ن`, `غ-ب-ر`<br>Rasm: `ولما أن جاءت رسلنا لوطا سىء بهم وضاق بهم ذرعا وقالوا لا تخف ولا تحزن إنا منجوك وأهلك إلا ٱمرأتك كانت من ٱلغبرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:34`** | `ن-ز-ل`, `أ-ه-ل`, `ق-ر-ي`, `ر-ج-ز`, `س-م-و`, `ك-و-ن`, `ف-س-ق`<br>Rasm: `إنا منزلون على أهل هذه ٱلقرية رجزا من ٱلسماء بما كانوا يفسقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:35`** | `ت-ر-ك`, `أ-ي-ي`, `ب-ي-ن`, `ق-و-م`, `ع-ق-ل`<br>Rasm: `ولقد تركنا منها ءاية بينة لقوم يعقلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:36`** | `أ-خ-و`, `ق-و-ل`, `ق-و-م`, `ع-ب-د`, `أ-ل-ه`, `ر-ج-و`, `ي-و-م`, `أ-خ-ر`, `ع-ث-و`, `أ-ر-ض`, `ف-س-د`<br>Rasm: `وإلى مدين أخاهم شعيبا فقال يقوم ٱعبدوا ٱلله وٱرجوا ٱليوم ٱلءاخر ولا تعثوا فى ٱلأرض مفسدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:37`** | `ك-ذ-ب`, `أ-خ-ذ`, `ر-ج-ف`, `ص-ب-ح`, `د-و-ر`, `ج-ث-م`<br>Rasm: `فكذبوه فأخذتهم ٱلرجفة فأصبحوا فى دارهم جثمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:38`** | `ع-و-د`, `ب-ي-ن`, `س-ك-ن`, `ز-ي-ن`, `ش-ط-ن`, `ع-م-ل`, `ص-د-د`, `س-ب-ل`, `ك-و-ن`, `ب-ص-ر`<br>Rasm: `وعادا وثمودا وقد تبين لكم من مسكنهم وزين لهم ٱلشيطن أعملهم فصدهم عن ٱلسبيل وكانوا مستبصرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:39`** | `ج-ي-أ`, `ب-ي-ن`, `ك-ب-ر`, `أ-ر-ض`, `ك-و-ن`, `س-ب-ق`<br>Rasm: `وقرون وفرعون وهمن ولقد جاءهم موسى بٱلبينت فٱستكبروا فى ٱلأرض وما كانوا سبقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:40`** | `ك-ل-ل`, `أ-خ-ذ`, `ذ-ن-ب`, `ر-س-ل`, `ح-ص-ب`, `ص-ي-ح`, `خ-س-ف`, `أ-ر-ض`, `غ-ر-ق`, `ك-و-ن`, `أ-ل-ه`, `ظ-ل-م`, `ن-ف-س`<br>Rasm: `فكلا أخذنا بذنبه فمنهم من أرسلنا عليه حاصبا ومنهم من أخذته ٱلصيحة ومنهم من خسفنا به ٱلأرض ومنهم من أغرقنا وما كان ٱلله ليظلمهم ولكن كانوا أنفسهم يظلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:41`** | `م-ث-ل`, `أ-خ-ذ`, `د-و-ن`, `أ-ل-ه`, `و-ل-ي`, `ع-ن-ك-ب`, `ب-ي-ت`, `و-ه-ن`, `ك-و-ن`, `ع-ل-م`<br>Rasm: `مثل ٱلذين ٱتخذوا من دون ٱلله أولياء كمثل ٱلعنكبوت ٱتخذت بيتا وإن أوهن ٱلبيوت لبيت ٱلعنكبوت لو كانوا يعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:42`** | `أ-ل-ه`, `ع-ل-م`, `د-ع-و`, `د-و-ن`, `ش-ي-أ`, `ع-ز-ز`, `ح-ك-م`<br>Rasm: `إن ٱلله يعلم ما يدعون من دونه من شىء وهو ٱلعزيز ٱلحكيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:43`** | `م-ث-ل`, `ض-ر-ب`, `ن-و-س`, `ع-ق-ل`, `ع-ل-م`<br>Rasm: `وتلك ٱلأمثل نضربها للناس وما يعقلها إلا ٱلعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:44`** | `خ-ل-ق`, `أ-ل-ه`, `س-م-و`, `أ-ر-ض`, `ح-ق-ق`, `أ-ي-ي`, `أ-م-ن`<br>Rasm: `خلق ٱلله ٱلسموت وٱلأرض بٱلحق إن فى ذلك لءاية للمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:45`** | `ت-ل-و`, `و-ح-ي`, `ك-ت-ب`, `ق-و-م`, `ص-ل-و`, `ن-ه-ي`, `ف-ح-ش`, `ن-ك-ر`, `ذ-ك-ر`, `أ-ل-ه`, `ك-ب-ر`, `ع-ل-م`, `ص-ن-ع`<br>Rasm: `ٱتل ما أوحى إليك من ٱلكتب وأقم ٱلصلوة إن ٱلصلوة تنهى عن ٱلفحشاء وٱلمنكر ولذكر ٱلله أكبر وٱلله يعلم ما تصنعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:46`** | `ج-د-ل`, `أ-ه-ل`, `ك-ت-ب`, `ح-س-ن`, `ظ-ل-م`, `ق-و-ل`, `أ-م-ن`, `ن-ز-ل`, `أ-ل-ه`, `و-ح-د`, `س-ل-م`<br>Rasm: `ولا تجدلوا أهل ٱلكتب إلا بٱلتى هى أحسن إلا ٱلذين ظلموا منهم وقولوا ءامنا بٱلذى أنزل إلينا وأنزل إليكم وإلهنا وإلهكم وحد ونحن له مسلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:47`** | `ن-ز-ل`, `ك-ت-ب`, `أ-ت-ي`, `أ-م-ن`, `ج-ح-د`, `أ-ي-ي`, `ك-ف-ر`<br>Rasm: `وكذلك أنزلنا إليك ٱلكتب فٱلذين ءاتينهم ٱلكتب يؤمنون به ومن هؤلاء من يؤمن به وما يجحد بـايتنا إلا ٱلكفرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:48`** | `ك-و-ن`, `ت-ل-و`, `ق-ب-ل`, `ك-ت-ب`, `خ-ط-ط`, `ي-م-ن`, `ر-ي-ب`, `ب-ط-ل`<br>Rasm: `وما كنت تتلوا من قبله من كتب ولا تخطه بيمينك إذا لٱرتاب ٱلمبطلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:49`** | `أ-ي-ي`, `ب-ي-ن`, `ص-د-ر`, `أ-ت-ي`, `ع-ل-م`, `ج-ح-د`, `ظ-ل-م`<br>Rasm: `بل هو ءايت بينت فى صدور ٱلذين أوتوا ٱلعلم وما يجحد بـايتنا إلا ٱلظلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:50`** | `ق-و-ل`, `ن-ز-ل`, `أ-ي-ي`, `ر-ب-ب`, `ع-ن-د`, `أ-ل-ه`, `ن-ذ-ر`, `ب-ي-ن`<br>Rasm: `وقالوا لولا أنزل عليه ءايت من ربه قل إنما ٱلءايت عند ٱلله وإنما أنا نذير مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:51`** | `ك-ف-ي`, `ن-ز-ل`, `ك-ت-ب`, `ت-ل-و`, `ر-ح-م`, `ذ-ك-ر`, `ق-و-م`, `أ-م-ن`<br>Rasm: `أولم يكفهم أنا أنزلنا عليك ٱلكتب يتلى عليهم إن فى ذلك لرحمة وذكرى لقوم يؤمنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:52`** | `ق-و-ل`, `ك-ف-ي`, `أ-ل-ه`, `ب-ي-ن`, `ش-ه-د`, `ع-ل-م`, `س-م-و`, `أ-ر-ض`, `أ-م-ن`, `ب-ط-ل`, `ك-ف-ر`, `خ-س-ر`<br>Rasm: `قل كفى بٱلله بينى وبينكم شهيدا يعلم ما فى ٱلسموت وٱلأرض وٱلذين ءامنوا بٱلبطل وكفروا بٱلله أولئك هم ٱلخسرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:53`** | `ع-ج-ل`, `ع-ذ-ب`, `أ-ج-ل`, `س-م-و`, `ج-ي-أ`, `أ-ت-ي`, `ب-غ-ت`, `ش-ع-ر`<br>Rasm: `ويستعجلونك بٱلعذاب ولولا أجل مسمى لجاءهم ٱلعذاب وليأتينهم بغتة وهم لا يشعرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:54`** | `ع-ج-ل`, `ع-ذ-ب`, `ح-و-ط`, `ك-ف-ر`<br>Rasm: `يستعجلونك بٱلعذاب وإن جهنم لمحيطة بٱلكفرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:55`** | `ي-و-م`, `غ-ش-و`, `ع-ذ-ب`, `ف-و-ق`, `ت-ح-ت`, `ر-ج-ل`, `ق-و-ل`, `ذ-و-ق`, `ك-و-ن`, `ع-م-ل`<br>Rasm: `يوم يغشىهم ٱلعذاب من فوقهم ومن تحت أرجلهم ويقول ذوقوا ما كنتم تعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:56`** | `ع-ب-د`, `أ-م-ن`, `أ-ر-ض`, `و-س-ع`<br>Rasm: `يعبادى ٱلذين ءامنوا إن أرضى وسعة فإيى فٱعبدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:57`** | `ك-ل-ل`, `ن-ف-س`, `ذ-و-ق`, `م-و-ت`, `ر-ج-ع`<br>Rasm: `كل نفس ذائقة ٱلموت ثم إلينا ترجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:58`** | `أ-م-ن`, `ع-م-ل`, `ص-ل-ح`, `ب-و-أ`, `ج-ن-ن`, `غ-ر-ف`, `ج-ر-ي`, `ت-ح-ت`, `ن-ه-ر`, `خ-ل-د`, `ن-ع-م`, `أ-ج-ر`<br>Rasm: `وٱلذين ءامنوا وعملوا ٱلصلحت لنبوئنهم من ٱلجنة غرفا تجرى من تحتها ٱلأنهر خلدين فيها نعم أجر ٱلعملين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:59`** | `ص-ب-ر`, `ر-ب-ب`, `و-ك-ل`<br>Rasm: `ٱلذين صبروا وعلى ربهم يتوكلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:60`** | `د-ب-ب`, `ح-م-ل`, `ر-ز-ق`, `أ-ل-ه`, `س-م-ع`, `ع-ل-م`<br>Rasm: `وكأين من دابة لا تحمل رزقها ٱلله يرزقها وإياكم وهو ٱلسميع ٱلعليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:61`** | `س-أ-ل`, `خ-ل-ق`, `س-م-و`, `أ-ر-ض`, `س-خ-ر`, `ش-م-س`, `ق-م-ر`, `ق-و-ل`, `أ-ل-ه`, `أ-ن-ي`, `أ-ف-ك`<br>Rasm: `ولئن سألتهم من خلق ٱلسموت وٱلأرض وسخر ٱلشمس وٱلقمر ليقولن ٱلله فأنى يؤفكون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:62`** | `أ-ل-ه`, `ب-س-ط`, `ر-ز-ق`, `ش-ي-أ`, `ع-ب-د`, `ق-د-ر`, `ك-ل-ل`, `ع-ل-م`<br>Rasm: `ٱلله يبسط ٱلرزق لمن يشاء من عباده ويقدر له إن ٱلله بكل شىء عليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:63`** | `س-أ-ل`, `ن-ز-ل`, `س-م-و`, `م-و-ه`, `ح-ي-ي`, `أ-ر-ض`, `ب-ع-د`, `م-و-ت`, `ق-و-ل`, `أ-ل-ه`, `ح-م-د`, `ك-ث-ر`, `ع-ق-ل`<br>Rasm: `ولئن سألتهم من نزل من ٱلسماء ماء فأحيا به ٱلأرض من بعد موتها ليقولن ٱلله قل ٱلحمد لله بل أكثرهم لا يعقلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:64`** | `ح-ي-ي`, `د-ن-و`, `ل-ه-و`, `ل-ع-ب`, `د-و-ر`, `أ-خ-ر`, `ك-و-ن`, `ع-ل-م`<br>Rasm: `وما هذه ٱلحيوة ٱلدنيا إلا لهو ولعب وإن ٱلدار ٱلءاخرة لهى ٱلحيوان لو كانوا يعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:65`** | `ر-ك-ب`, `ف-ل-ك`, `د-ع-و`, `أ-ل-ه`, `خ-ل-ص`, `د-ي-ن`, `ن-ج-و`, `ب-ر-ر`, `ش-ر-ك`<br>Rasm: `فإذا ركبوا فى ٱلفلك دعوا ٱلله مخلصين له ٱلدين فلما نجىهم إلى ٱلبر إذا هم يشركون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:66`** | `ك-ف-ر`, `أ-ت-ي`, `م-ت-ع`, `ع-ل-م`<br>Rasm: `ليكفروا بما ءاتينهم وليتمتعوا فسوف يعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:67`** | `ر-أ-ي`, `ج-ع-ل`, `ح-ر-م`, `أ-م-ن`, `خ-ط-ف`, `ن-و-س`, `ح-و-ل`, `ب-ط-ل`, `ن-ع-م`, `أ-ل-ه`, `ك-ف-ر`<br>Rasm: `أولم يروا أنا جعلنا حرما ءامنا ويتخطف ٱلناس من حولهم أفبٱلبطل يؤمنون وبنعمة ٱلله يكفرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:68`** | `ظ-ل-م`, `ف-ر-ي`, `أ-ل-ه`, `ك-ذ-ب`, `ح-ق-ق`, `ج-ي-أ`, `ل-ي-س`, `ث-و-ي`, `ك-ف-ر`<br>Rasm: `ومن أظلم ممن ٱفترى على ٱلله كذبا أو كذب بٱلحق لما جاءه أليس فى جهنم مثوى للكفرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`29:69`** | `ج-ه-د`, `ه-د-ي`, `س-ب-ل`, `أ-ل-ه`, `ح-س-ن`<br>Rasm: `وٱلذين جهدوا فينا لنهدينهم سبلنا وإن ٱلله لمع ٱلمحسنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |

---

## 30. Rûm Suresi (الروم — `30:1`–`30:60`)
- **Kaynak:** `surahs/030_rum.json` | **Ayet Sayısı:** `60` | **Benzersiz Kök:** `195` | **Sürüm:** `v1.0`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`30:1`** | *(köksüz)*<br>Rasm: `الم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:2`** | `غ-ل-ب`<br>Rasm: `غلبت ٱلروم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:3`** | `أ-ر-ض`, `ب-ع-د`, `د-ن-و`, `غ-ل-ب`<br>Rasm: `فى أدنى ٱلأرض وهم من بعد غلبهم سيغلبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:4`** | `أ-ل-ه`, `أ-م-ر`, `أ-م-ن`, `ب-ض-ع`, `ب-ع-د`, `س-ن-و`, `ف-ر-ح`, `ق-ب-ل`<br>Rasm: `فى بضع سنين لله ٱلأمر من قبل ومن بعد ويومئذ يفرح ٱلمؤمنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:5`** | `أ-ل-ه`, `ر-ح-م`, `ش-ي-أ`, `ع-ز-ز`, `ن-ص-ر`<br>Rasm: `بنصر ٱلله ينصر من يشاء وهو ٱلعزيز ٱلرحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:6`** | `أ-ل-ه`, `خ-ل-ف`, `ع-ل-م`, `ك-ث-ر`, `ن-و-س`, `و-ع-د`<br>Rasm: `وعد ٱلله لا يخلف ٱلله وعده ولكن أكثر ٱلناس لا يعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:7`** | `أ-خ-ر`, `ح-ي-ي`, `د-ن-و`, `ظ-ه-ر`, `ع-ل-م`, `غ-ف-ل`<br>Rasm: `يعلمون ظهرا من ٱلحيوة ٱلدنيا وهم عن ٱلءاخرة هم غفلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:8`** | `أ-ج-ل`, `أ-ر-ض`, `أ-ل-ه`, `ب-ي-ن`, `ح-ق-ق`, `خ-ل-ق`, `ر-ب-ب`, `س-م-و`, `ف-ك-ر`, `ك-ث-ر`, `ك-ف-ر`, `ل-ق-ي`, `ن-ف-س`, `ن-و-س`<br>Rasm: `أولم يتفكروا فى أنفسهم ما خلق ٱلله ٱلسموت وٱلأرض وما بينهما إلا بٱلحق وأجل مسمى وإن كثيرا من ٱلناس بلقائ ربهم لكفرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:9`** | `أ-ر-ض`, `أ-ل-ه`, `ب-ي-ن`, `ث-و-ر`, `ج-ي-أ`, `ر-س-ل`, `س-ي-ر`, `ش-د-د`, `ظ-ل-م`, `ع-ق-ب`, `ع-م-ر`, `ق-ب-ل`, `ق-و-ي`, `ك-ث-ر`, `ك-و-ن`, `ك-ي-ف`, `ن-ظ-ر`, `ن-ف-س`<br>Rasm: `أولم يسيروا فى ٱلأرض فينظروا كيف كان عقبة ٱلذين من قبلهم كانوا أشد منهم قوة وأثاروا ٱلأرض وعمروها أكثر مما عمروها وجاءتهم رسلهم بٱلبينت فما كان ٱلله ليظلمهم ولكن كانوا أنفسهم يظلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:10`** | `أ-ل-ه`, `أ-ي-ي`, `س-و-أ`, `ع-ق-ب`, `ك-ذ-ب`, `ك-و-ن`, `ه-ز-أ`<br>Rasm: `ثم كان عقبة ٱلذين أسـوا ٱلسوأى أن كذبوا بـايت ٱلله وكانوا بها يستهزءون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:11`** | `أ-ل-ه`, `ب-د-أ`, `خ-ل-ق`, `ر-ج-ع`, `ع-و-د`<br>Rasm: `ٱلله يبدؤا ٱلخلق ثم يعيده ثم إليه ترجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:12`** | `ب-ل-س`, `ج-ر-م`, `س-و-ع`, `ق-و-م`, `ي-و-م`<br>Rasm: `ويوم تقوم ٱلساعة يبلس ٱلمجرمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:13`** | `ش-ر-ك`, `ش-ف-ع`, `ك-ف-ر`, `ك-و-ن`<br>Rasm: `ولم يكن لهم من شركائهم شفعؤا وكانوا بشركائهم كفرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:14`** | `س-و-ع`, `ف-ر-ق`, `ق-و-م`, `ي-و-م`<br>Rasm: `ويوم تقوم ٱلساعة يومئذ يتفرقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:15`** | `أ-م-ن`, `ح-ب-ر`, `ر-و-ض`, `ص-ل-ح`, `ع-م-ل`<br>Rasm: `فأما ٱلذين ءامنوا وعملوا ٱلصلحت فهم فى روضة يحبرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:16`** | `أ-خ-ر`, `أ-ي-ي`, `ح-ض-ر`, `ع-ذ-ب`, `ك-ذ-ب`, `ك-ف-ر`, `ل-ق-ي`<br>Rasm: `وأما ٱلذين كفروا وكذبوا بـايتنا ولقائ ٱلءاخرة فأولئك فى ٱلعذاب محضرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:17`** | `أ-ل-ه`, `ح-ي-ن`, `س-ب-ح`, `ص-ب-ح`, `م-س-و`<br>Rasm: `فسبحن ٱلله حين تمسون وحين تصبحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:18`** | `أ-ر-ض`, `ح-م-د`, `ح-ي-ن`, `س-م-و`, `ظ-ه-ر`, `ع-ش-و`<br>Rasm: `وله ٱلحمد فى ٱلسموت وٱلأرض وعشيا وحين تظهرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:19`** | `أ-ر-ض`, `ب-ع-د`, `ح-ي-ي`, `خ-ر-ج`, `م-و-ت`<br>Rasm: `يخرج ٱلحى من ٱلميت ويخرج ٱلميت من ٱلحى ويحى ٱلأرض بعد موتها وكذلك تخرجون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:20`** | `أ-ي-ي`, `ب-ش-ر`, `ت-ر-ب`, `خ-ل-ق`, `ن-ش-ر`<br>Rasm: `ومن ءايته أن خلقكم من تراب ثم إذا أنتم بشر تنتشرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:21`** | `أ-ي-ي`, `ب-ي-ن`, `ج-ع-ل`, `خ-ل-ق`, `ر-ح-م`, `ز-و-ج`, `س-ك-ن`, `ف-ك-ر`, `ق-و-م`, `ن-ف-س`, `و-د-د`<br>Rasm: `ومن ءايته أن خلق لكم من أنفسكم أزوجا لتسكنوا إليها وجعل بينكم مودة ورحمة إن فى ذلك لءايت لقوم يتفكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:22`** | `أ-ر-ض`, `أ-ي-ي`, `خ-ل-ف`, `خ-ل-ق`, `س-م-و`, `ع-ل-م`, `ل-س-ن`, `ل-و-ن`<br>Rasm: `ومن ءايته خلق ٱلسموت وٱلأرض وٱختلف ألسنتكم وألونكم إن فى ذلك لءايت للعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:23`** | `أ-ي-ي`, `ب-غ-ي`, `س-م-ع`, `ف-ض-ل`, `ق-و-م`, `ل-ي-ل`, `ن-ه-ر`, `ن-و-م`<br>Rasm: `ومن ءايته منامكم بٱليل وٱلنهار وٱبتغاؤكم من فضله إن فى ذلك لءايت لقوم يسمعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:24`** | `أ-ر-ض`, `أ-ي-ي`, `ب-ر-ق`, `ب-ع-د`, `ح-ي-ي`, `خ-و-ف`, `ر-أ-ي`, `س-م-و`, `ط-م-ع`, `ع-ق-ل`, `ق-و-م`, `م-و-ت`, `م-و-ه`, `ن-ز-ل`<br>Rasm: `ومن ءايته يريكم ٱلبرق خوفا وطمعا وينزل من ٱلسماء ماء فيحى به ٱلأرض بعد موتها إن فى ذلك لءايت لقوم يعقلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:25`** | `أ-ر-ض`, `أ-م-ر`, `أ-ي-ي`, `خ-ر-ج`, `د-ع-و`, `س-م-و`, `ق-و-م`<br>Rasm: `ومن ءايته أن تقوم ٱلسماء وٱلأرض بأمره ثم إذا دعاكم دعوة من ٱلأرض إذا أنتم تخرجون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:26`** | `أ-ر-ض`, `س-م-و`, `ق-ن-ت`, `ك-ل-ل`<br>Rasm: `وله من فى ٱلسموت وٱلأرض كل له قنتون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:27`** | `أ-ر-ض`, `ب-د-أ`, `ح-ك-م`, `خ-ل-ق`, `س-م-و`, `ع-ز-ز`, `ع-ل-و`, `ع-و-د`, `م-ث-ل`, `ه-و-ن`<br>Rasm: `وهو ٱلذى يبدؤا ٱلخلق ثم يعيده وهو أهون عليه وله ٱلمثل ٱلأعلى فى ٱلسموت وٱلأرض وهو ٱلعزيز ٱلحكيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:28`** | `أ-ي-ي`, `خ-و-ف`, `ر-ز-ق`, `س-و-ي`, `ش-ر-ك`, `ض-ر-ب`, `ع-ق-ل`, `ف-ص-ل`, `ق-و-م`, `م-ث-ل`, `م-ل-ك`, `ن-ف-س`, `ي-م-ن`<br>Rasm: `ضرب لكم مثلا من أنفسكم هل لكم من ما ملكت أيمنكم من شركاء فى ما رزقنكم فأنتم فيه سواء تخافونهم كخيفتكم أنفسكم كذلك نفصل ٱلءايت لقوم يعقلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:29`** | `أ-ل-ه`, `ت-ب-ع`, `ض-ل-ل`, `ظ-ل-م`, `ع-ل-م`, `غ-ي-ر`, `ن-ص-ر`, `ه-د-ي`, `ه-و-ي`<br>Rasm: `بل ٱتبع ٱلذين ظلموا أهواءهم بغير علم فمن يهدى من أضل ٱلله وما لهم من نصرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:30`** | `أ-ل-ه`, `ب-د-ل`, `ح-ن-ف`, `خ-ل-ق`, `د-ي-ن`, `ع-ل-م`, `ف-ط-ر`, `ق-و-م`, `ك-ث-ر`, `ن-و-س`, `و-ج-ه`<br>Rasm: `فأقم وجهك للدين حنيفا فطرت ٱلله ٱلتى فطر ٱلناس عليها لا تبديل لخلق ٱلله ذلك ٱلدين ٱلقيم ولكن أكثر ٱلناس لا يعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:31`** | `ش-ر-ك`, `ص-ل-و`, `ق-و-م`, `ك-و-ن`, `ن-و-ب`, `و-ق-ي`<br>Rasm: `منيبين إليه وٱتقوه وأقيموا ٱلصلوة ولا تكونوا من ٱلمشركين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:32`** | `ح-ز-ب`, `د-ي-ن`, `ش-ي-ع`, `ف-ر-ح`, `ف-ر-ق`, `ك-ل-ل`, `ك-و-ن`<br>Rasm: `من ٱلذين فرقوا دينهم وكانوا شيعا كل حزب بما لديهم فرحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:33`** | `د-ع-و`, `ذ-و-ق`, `ر-ب-ب`, `ر-ح-م`, `ش-ر-ك`, `ض-ر-ر`, `ف-ر-ق`, `م-س-س`, `ن-و-ب`, `ن-و-س`<br>Rasm: `وإذا مس ٱلناس ضر دعوا ربهم منيبين إليه ثم إذا أذاقهم منه رحمة إذا فريق منهم بربهم يشركون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:34`** | `أ-ت-ي`, `ع-ل-م`, `ك-ف-ر`, `م-ت-ع`<br>Rasm: `ليكفروا بما ءاتينهم فتمتعوا فسوف تعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:35`** | `س-ل-ط`, `ش-ر-ك`, `ك-ل-م`, `ك-و-ن`, `ن-ز-ل`<br>Rasm: `أم أنزلنا عليهم سلطنا فهو يتكلم بما كانوا به يشركون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:36`** | `ذ-و-ق`, `ر-ح-م`, `س-و-أ`, `ص-و-ب`, `ف-ر-ح`, `ق-د-م`, `ق-ن-ط`, `ن-و-س`, `ي-د-ي`<br>Rasm: `وإذا أذقنا ٱلناس رحمة فرحوا بها وإن تصبهم سيئة بما قدمت أيديهم إذا هم يقنطون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:37`** | `أ-ل-ه`, `أ-م-ن`, `أ-ي-ي`, `ب-س-ط`, `ر-أ-ي`, `ر-ز-ق`, `ش-ي-أ`, `ق-د-ر`, `ق-و-م`<br>Rasm: `أولم يروا أن ٱلله يبسط ٱلرزق لمن يشاء ويقدر إن فى ذلك لءايت لقوم يؤمنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:38`** | `أ-ت-ي`, `أ-ل-ه`, `ب-ن-ي`, `ح-ق-ق`, `خ-ي-ر`, `ر-و-د`, `س-ب-ل`, `س-ك-ن`, `ف-ل-ح`, `ق-ر-ب`, `و-ج-ه`<br>Rasm: `فـات ذا ٱلقربى حقه وٱلمسكين وٱبن ٱلسبيل ذلك خير للذين يريدون وجه ٱلله وأولئك هم ٱلمفلحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:39`** | `أ-ت-ي`, `أ-ل-ه`, `ر-ب-و`, `ر-و-د`, `ز-ك-و`, `ض-ع-ف`, `ع-ن-د`, `م-و-ل`, `ن-و-س`, `و-ج-ه`<br>Rasm: `وما ءاتيتم من ربا ليربوا فى أمول ٱلناس فلا يربوا عند ٱلله وما ءاتيتم من زكوة تريدون وجه ٱلله فأولئك هم ٱلمضعفون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:40`** | `أ-ل-ه`, `ح-ي-ي`, `خ-ل-ق`, `ر-ز-ق`, `س-ب-ح`, `ش-ر-ك`, `ش-ي-أ`, `ع-ل-و`, `ف-ع-ل`, `م-و-ت`<br>Rasm: `ٱلله ٱلذى خلقكم ثم رزقكم ثم يميتكم ثم يحييكم هل من شركائكم من يفعل من ذلكم من شىء سبحنه وتعلى عما يشركون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:41`** | `ب-ح-ر`, `ب-ر-ر`, `ب-ع-ض`, `ذ-و-ق`, `ر-ج-ع`, `ظ-ه-ر`, `ع-م-ل`, `ف-س-د`, `ك-س-ب`, `ن-و-س`, `ي-د-ي`<br>Rasm: `ظهر ٱلفساد فى ٱلبر وٱلبحر بما كسبت أيدى ٱلناس ليذيقهم بعض ٱلذى عملوا لعلهم يرجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:42`** | `أ-ر-ض`, `س-ي-ر`, `ش-ر-ك`, `ع-ق-ب`, `ق-ب-ل`, `ق-و-ل`, `ك-ث-ر`, `ك-و-ن`, `ك-ي-ف`, `ن-ظ-ر`<br>Rasm: `قل سيروا فى ٱلأرض فٱنظروا كيف كان عقبة ٱلذين من قبل كان أكثرهم مشركين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:43`** | `أ-ت-ي`, `أ-ل-ه`, `د-ي-ن`, `ر-د-د`, `ص-د-ع`, `ق-ب-ل`, `ق-و-م`, `و-ج-ه`, `ي-و-م`<br>Rasm: `فأقم وجهك للدين ٱلقيم من قبل أن يأتى يوم لا مرد له من ٱلله يومئذ يصدعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:44`** | `ص-ل-ح`, `ع-م-ل`, `ك-ف-ر`, `م-ه-د`, `ن-ف-س`<br>Rasm: `من كفر فعليه كفره ومن عمل صلحا فلأنفسهم يمهدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:45`** | `أ-م-ن`, `ج-ز-ي`, `ح-ب-ب`, `ص-ل-ح`, `ع-م-ل`, `ف-ض-ل`, `ك-ف-ر`<br>Rasm: `ليجزى ٱلذين ءامنوا وعملوا ٱلصلحت من فضله إنه لا يحب ٱلكفرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:46`** | `أ-م-ر`, `أ-ي-ي`, `ب-ش-ر`, `ب-غ-ي`, `ج-ر-ي`, `ذ-و-ق`, `ر-ح-م`, `ر-س-ل`, `ر-و-ح`, `ش-ك-ر`, `ف-ض-ل`, `ف-ل-ك`<br>Rasm: `ومن ءايته أن يرسل ٱلرياح مبشرت وليذيقكم من رحمته ولتجرى ٱلفلك بأمره ولتبتغوا من فضله ولعلكم تشكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:47`** | `أ-م-ن`, `ب-ي-ن`, `ج-ر-م`, `ج-ي-أ`, `ح-ق-ق`, `ر-س-ل`, `ق-ب-ل`, `ق-و-م`, `ك-و-ن`, `ن-ص-ر`, `ن-ق-م`<br>Rasm: `ولقد أرسلنا من قبلك رسلا إلى قومهم فجاءوهم بٱلبينت فٱنتقمنا من ٱلذين أجرموا وكان حقا علينا نصر ٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:48`** | `أ-ل-ه`, `ب-س-ط`, `ب-ش-ر`, `ث-و-ر`, `ج-ع-ل`, `خ-ر-ج`, `خ-ل-ل`, `ر-أ-ي`, `ر-س-ل`, `ر-و-ح`, `س-ح-ب`, `س-م-و`, `ش-ي-أ`, `ص-و-ب`, `ع-ب-د`, `ك-س-ف`, `ك-ي-ف`, `و-د-ق`<br>Rasm: `ٱلله ٱلذى يرسل ٱلريح فتثير سحابا فيبسطه فى ٱلسماء كيف يشاء ويجعله كسفا فترى ٱلودق يخرج من خلله فإذا أصاب به من يشاء من عباده إذا هم يستبشرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:49`** | `ب-ل-س`, `ق-ب-ل`, `ك-و-ن`, `ن-ز-ل`<br>Rasm: `وإن كانوا من قبل أن ينزل عليهم من قبله لمبلسين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:50`** | `أ-ث-ر`, `أ-ر-ض`, `أ-ل-ه`, `ب-ع-د`, `ح-ي-ي`, `ر-ح-م`, `ش-ي-أ`, `ق-د-ر`, `ك-ل-ل`, `ك-ي-ف`, `م-و-ت`, `ن-ظ-ر`<br>Rasm: `فٱنظر إلى ءاثر رحمت ٱلله كيف يحى ٱلأرض بعد موتها إن ذلك لمحى ٱلموتى وهو على كل شىء قدير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:51`** | `ب-ع-د`, `ر-أ-ي`, `ر-س-ل`, `ر-و-ح`, `ص-ف-ر`, `ظ-ل-ل`, `ك-ف-ر`<br>Rasm: `ولئن أرسلنا ريحا فرأوه مصفرا لظلوا من بعده يكفرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:52`** | `د-ب-ر`, `د-ع-و`, `س-م-ع`, `ص-م-م`, `م-و-ت`, `و-ل-ي`<br>Rasm: `فإنك لا تسمع ٱلموتى ولا تسمع ٱلصم ٱلدعاء إذا ولوا مدبرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:53`** | `أ-م-ن`, `أ-ي-ي`, `س-ل-م`, `س-م-ع`, `ض-ل-ل`, `ع-م-ي`, `ه-د-ي`<br>Rasm: `وما أنت بهد ٱلعمى عن ضللتهم إن تسمع إلا من يؤمن بـايتنا فهم مسلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:54`** | `أ-ل-ه`, `ب-ع-د`, `ج-ع-ل`, `خ-ل-ق`, `ش-ي-أ`, `ش-ي-ب`, `ض-ع-ف`, `ع-ل-م`, `ق-د-ر`, `ق-و-ي`<br>Rasm: `ٱلله ٱلذى خلقكم من ضعف ثم جعل من بعد ضعف قوة ثم جعل من بعد قوة ضعفا وشيبة يخلق ما يشاء وهو ٱلعليم ٱلقدير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:55`** | `أ-ف-ك`, `ج-ر-م`, `س-و-ع`, `غ-ي-ر`, `ق-س-م`, `ق-و-م`, `ك-و-ن`, `ل-ب-ث`, `ي-و-م`<br>Rasm: `ويوم تقوم ٱلساعة يقسم ٱلمجرمون ما لبثوا غير ساعة كذلك كانوا يؤفكون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:56`** | `أ-ت-ي`, `أ-ل-ه`, `أ-م-ن`, `ب-ع-ث`, `ع-ل-م`, `ق-و-ل`, `ك-ت-ب`, `ك-و-ن`, `ل-ب-ث`, `ي-و-م`<br>Rasm: `وقال ٱلذين أوتوا ٱلعلم وٱلإيمن لقد لبثتم فى كتب ٱلله إلى يوم ٱلبعث فهذا يوم ٱلبعث ولكنكم كنتم لا تعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:57`** | `ظ-ل-م`, `ع-ت-ب`, `ع-ذ-ر`, `ن-ف-ع`<br>Rasm: `فيومئذ لا ينفع ٱلذين ظلموا معذرتهم ولا هم يستعتبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:58`** | `أ-ي-ي`, `ب-ط-ل`, `ج-ي-أ`, `ض-ر-ب`, `ق-ر-أ`, `ق-و-ل`, `ك-ف-ر`, `ك-ل-ل`, `م-ث-ل`, `ن-و-س`<br>Rasm: `ولقد ضربنا للناس فى هذا ٱلقرءان من كل مثل ولئن جئتهم بـاية ليقولن ٱلذين كفروا إن أنتم إلا مبطلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:59`** | `أ-ل-ه`, `ط-ب-ع`, `ع-ل-م`, `ق-ل-ب`<br>Rasm: `كذلك يطبع ٱلله على قلوب ٱلذين لا يعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`30:60`** | `أ-ل-ه`, `ح-ق-ق`, `خ-ف-ف`, `ص-ب-ر`, `و-ع-د`, `ي-ق-ن`<br>Rasm: `فٱصبر إن وعد ٱلله حق ولا يستخفنك ٱلذين لا يوقنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |

---

## 31. Lokmân Suresi (لقمان — `31:1`–`31:34`)
- **Kaynak:** `surahs/031_lokman.json` | **Ayet Sayısı:** `34` | **Benzersiz Kök:** `184` | **Sürüm:** `v1.0`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`31:1`** | *(köksüz)*<br>Rasm: `الم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:2`** | `أ-ي-ي`, `ح-ك-م`, `ك-ت-ب`<br>Rasm: `تلك ءايت ٱلكتب ٱلحكيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:3`** | `ح-س-ن`, `ر-ح-م`, `ه-د-ي`<br>Rasm: `هدى ورحمة للمحسنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:4`** | `أ-ت-ي`, `أ-خ-ر`, `ز-ك-و`, `ص-ل-و`, `ق-و-م`, `ي-ق-ن`<br>Rasm: `ٱلذين يقيمون ٱلصلوة ويؤتون ٱلزكوة وهم بٱلءاخرة هم يوقنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:5`** | `ر-ب-ب`, `ف-ل-ح`, `ه-د-ي`<br>Rasm: `أولئك على هدى من ربهم وأولئك هم ٱلمفلحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:6`** | `أ-خ-ذ`, `أ-ل-ه`, `ح-د-ث`, `س-ب-ل`, `ش-ر-ي`, `ض-ل-ل`, `ع-ذ-ب`, `ع-ل-م`, `غ-ي-ر`, `ل-ه-و`, `ن-و-س`, `ه-ز-أ`, `ه-و-ن`<br>Rasm: `ومن ٱلناس من يشترى لهو ٱلحديث ليضل عن سبيل ٱلله بغير علم ويتخذها هزوا أولئك لهم عذاب مهين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:7`** | `أ-ذ-ن`, `أ-ل-م`, `أ-ي-ي`, `ب-ش-ر`, `ت-ل-و`, `س-م-ع`, `ع-ذ-ب`, `ك-ب-ر`, `و-ق-ر`, `و-ل-ي`<br>Rasm: `وإذا تتلى عليه ءايتنا ولى مستكبرا كأن لم يسمعها كأن فى أذنيه وقرا فبشره بعذاب أليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:8`** | `أ-م-ن`, `ج-ن-ن`, `ص-ل-ح`, `ع-م-ل`, `ن-ع-م`<br>Rasm: `إن ٱلذين ءامنوا وعملوا ٱلصلحت لهم جنت ٱلنعيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:9`** | `أ-ل-ه`, `ح-ق-ق`, `ح-ك-م`, `خ-ل-د`, `ع-ز-ز`, `و-ع-د`<br>Rasm: `خلدين فيها وعد ٱلله حقا وهو ٱلعزيز ٱلحكيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:10`** | `أ-ر-ض`, `ب-ث-ث`, `خ-ل-ق`, `د-ب-ب`, `ر-أ-ي`, `ر-س-و`, `ز-و-ج`, `س-م-و`, `ع-م-د`, `غ-ي-ر`, `ك-ر-م`, `ك-ل-ل`, `ل-ق-ي`, `م-و-ه`, `م-ي-د`, `ن-ب-ت`, `ن-ز-ل`<br>Rasm: `خلق ٱلسموت بغير عمد ترونها وألقى فى ٱلأرض روسى أن تميد بكم وبث فيها من كل دابة وأنزلنا من ٱلسماء ماء فأنبتنا فيها من كل زوج كريم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:11`** | `أ-ل-ه`, `ب-ي-ن`, `خ-ل-ق`, `د-و-ن`, `ر-أ-ي`, `ض-ل-ل`, `ظ-ل-م`<br>Rasm: `هذا خلق ٱلله فأرونى ماذا خلق ٱلذين من دونه بل ٱلظلمون فى ضلل مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:12`** | `أ-ت-ي`, `أ-ل-ه`, `ح-ك-م`, `ح-م-د`, `ش-ك-ر`, `غ-ن-ي`, `ك-ف-ر`, `ن-ف-س`<br>Rasm: `ولقد ءاتينا لقمن ٱلحكمة أن ٱشكر لله ومن يشكر فإنما يشكر لنفسه ومن كفر فإن ٱلله غنى حميد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:13`** | `أ-ل-ه`, `ب-ن-ي`, `ش-ر-ك`, `ظ-ل-م`, `ع-ظ-م`, `ق-و-ل`, `و-ع-ظ`<br>Rasm: `وإذ قال لقمن لٱبنه وهو يعظه يبنى لا تشرك بٱلله إن ٱلشرك لظلم عظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:14`** | `أ-م-م`, `أ-ن-س`, `ح-م-ل`, `ش-ك-ر`, `ص-ي-ر`, `ع-و-م`, `ف-ص-ل`, `و-ص-ي`, `و-ل-د`, `و-ه-ن`<br>Rasm: `ووصينا ٱلإنسن بولديه حملته أمه وهنا على وهن وفصله فى عامين أن ٱشكر لى ولولديك إلى ٱلمصير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:15`** | `ت-ب-ع`, `ج-ه-د`, `د-ن-و`, `ر-ج-ع`, `س-ب-ل`, `ش-ر-ك`, `ص-ح-ب`, `ط-و-ع`, `ع-ر-ف`, `ع-ل-م`, `ع-م-ل`, `ك-و-ن`, `ل-ي-س`, `ن-ب-أ`, `ن-و-ب`<br>Rasm: `وإن جهداك على أن تشرك بى ما ليس لك به علم فلا تطعهما وصاحبهما فى ٱلدنيا معروفا وٱتبع سبيل من أناب إلى ثم إلى مرجعكم فأنبئكم بما كنتم تعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:16`** | `أ-ت-ي`, `أ-ر-ض`, `أ-ل-ه`, `ب-ن-ي`, `ث-ق-ل`, `ح-ب-ب`, `خ-ب-ر`, `خ-ر-د-ل`, `س-م-و`, `ص-خ-ر`, `ك-و-ن`, `ل-ط-ف`<br>Rasm: `يبنى إنها إن تك مثقال حبة من خردل فتكن فى صخرة أو فى ٱلسموت أو فى ٱلأرض يأت بها ٱلله إن ٱلله لطيف خبير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:17`** | `أ-م-ر`, `ب-ن-ي`, `ص-ب-ر`, `ص-ل-و`, `ص-و-ب`, `ع-ر-ف`, `ع-ز-م`, `ق-و-م`, `ن-ك-ر`, `ن-ه-ي`<br>Rasm: `يبنى أقم ٱلصلوة وأمر بٱلمعروف وٱنه عن ٱلمنكر وٱصبر على ما أصابك إن ذلك من عزم ٱلأمور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:18`** | `أ-ر-ض`, `أ-ل-ه`, `ح-ب-ب`, `خ-د-د`, `خ-ي-ل`, `ص-ع-ر`, `ف-خ-ر`, `ك-ل-ل`, `م-ر-ح`, `م-ش-ي`, `ن-و-س`<br>Rasm: `ولا تصعر خدك للناس ولا تمش فى ٱلأرض مرحا إن ٱلله لا يحب كل مختال فخور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:19`** | `ح-م-ر`, `ص-و-ت`, `غ-ض-ض`, `ق-ص-د`, `م-ش-ي`, `ن-ك-ر`<br>Rasm: `وٱقصد فى مشيك وٱغضض من صوتك إن أنكر ٱلأصوت لصوت ٱلحمير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:20`** | `أ-ر-ض`, `أ-ل-ه`, `ب-ط-ن`, `ج-د-ل`, `ر-أ-ي`, `س-ب-غ`, `س-خ-ر`, `س-م-و`, `ظ-ه-ر`, `ع-ل-م`, `غ-ي-ر`, `ك-ت-ب`, `ن-ع-م`, `ن-و-ر`, `ن-و-س`, `ه-د-ي`<br>Rasm: `ألم تروا أن ٱلله سخر لكم ما فى ٱلسموت وما فى ٱلأرض وأسبغ عليكم نعمه ظهرة وباطنة ومن ٱلناس من يجدل فى ٱلله بغير علم ولا هدى ولا كتب منير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:21`** | `أ-ب-و`, `أ-ل-ه`, `ت-ب-ع`, `د-ع-و`, `س-ع-ر`, `ش-ط-ن`, `ع-ذ-ب`, `ق-و-ل`, `ك-و-ن`, `ن-ز-ل`, `و-ج-د`<br>Rasm: `وإذا قيل لهم ٱتبعوا ما أنزل ٱلله قالوا بل نتبع ما وجدنا عليه ءاباءنا أولو كان ٱلشيطن يدعوهم إلى عذاب ٱلسعير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:22`** | `أ-ل-ه`, `أ-م-ر`, `ح-س-ن`, `س-ل-م`, `ع-ر-و`, `ع-ق-ب`, `م-س-ك`, `و-ث-ق`, `و-ج-ه`<br>Rasm: `ومن يسلم وجهه إلى ٱلله وهو محسن فقد ٱستمسك بٱلعروة ٱلوثقى وإلى ٱلله عقبة ٱلأمور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:23`** | `أ-ل-ه`, `ح-ز-ن`, `ر-ج-ع`, `ص-د-ر`, `ع-ل-م`, `ع-م-ل`, `ك-ف-ر`, `ن-ب-أ`<br>Rasm: `ومن كفر فلا يحزنك كفره إلينا مرجعهم فننبئهم بما عملوا إن ٱلله عليم بذات ٱلصدور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:24`** | `ض-ر-ر`, `ع-ذ-ب`, `غ-ل-ظ`, `ق-ل-ل`, `م-ت-ع`<br>Rasm: `نمتعهم قليلا ثم نضطرهم إلى عذاب غليظ` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:25`** | `أ-ر-ض`, `أ-ل-ه`, `ح-م-د`, `خ-ل-ق`, `س-أ-ل`, `س-م-و`, `ع-ل-م`, `ق-و-ل`, `ك-ث-ر`<br>Rasm: `ولئن سألتهم من خلق ٱلسموت وٱلأرض ليقولن ٱلله قل ٱلحمد لله بل أكثرهم لا يعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:26`** | `أ-ر-ض`, `أ-ل-ه`, `ح-م-د`, `س-م-و`, `غ-ن-ي`<br>Rasm: `لله ما فى ٱلسموت وٱلأرض إن ٱلله هو ٱلغنى ٱلحميد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:27`** | `أ-ر-ض`, `أ-ل-ه`, `ب-ح-ر`, `ب-ع-د`, `ح-ك-م`, `س-ب-ع`, `ش-ج-ر`, `ع-ز-ز`, `ق-ل-م`, `ك-ل-م`, `م-د-د`, `ن-ف-د`<br>Rasm: `ولو أنما فى ٱلأرض من شجرة أقلم وٱلبحر يمده من بعده سبعة أبحر ما نفدت كلمت ٱلله إن ٱلله عزيز حكيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:28`** | `أ-ل-ه`, `ب-ص-ر`, `ب-ع-ث`, `خ-ل-ق`, `س-م-ع`, `ن-ف-س`, `و-ح-د`<br>Rasm: `ما خلقكم ولا بعثكم إلا كنفس وحدة إن ٱلله سميع بصير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:29`** | `أ-ج-ل`, `أ-ل-ه`, `ج-ر-ي`, `خ-ب-ر`, `ر-أ-ي`, `س-خ-ر`, `س-م-و`, `ش-م-س`, `ع-م-ل`, `ق-م-ر`, `ك-ل-ل`, `ل-ي-ل`, `ن-ه-ر`, `و-ل-ج`<br>Rasm: `ألم تر أن ٱلله يولج ٱليل فى ٱلنهار ويولج ٱلنهار فى ٱليل وسخر ٱلشمس وٱلقمر كل يجرى إلى أجل مسمى وأن ٱلله بما تعملون خبير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:30`** | `أ-ل-ه`, `ب-ط-ل`, `ح-ق-ق`, `د-ع-و`, `د-و-ن`, `ع-ل-و`, `ك-ب-ر`<br>Rasm: `ذلك بأن ٱلله هو ٱلحق وأن ما يدعون من دونه ٱلبطل وأن ٱلله هو ٱلعلى ٱلكبير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:31`** | `أ-ل-ه`, `أ-ي-ي`, `ب-ح-ر`, `ج-ر-ي`, `ر-أ-ي`, `ش-ك-ر`, `ص-ب-ر`, `ف-ل-ك`, `ك-ل-ل`, `ن-ع-م`<br>Rasm: `ألم تر أن ٱلفلك تجرى فى ٱلبحر بنعمت ٱلله ليريكم من ءايته إن فى ذلك لءايت لكل صبار شكور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:32`** | `أ-ل-ه`, `أ-ي-ي`, `ب-ر-ر`, `ج-ح-د`, `خ-ت-ر`, `خ-ل-ص`, `د-ع-و`, `د-ي-ن`, `ظ-ل-ل`, `غ-ش-و`, `ق-ص-د`, `ك-ف-ر`, `ك-ل-ل`, `م-و-ج`, `ن-ج-و`<br>Rasm: `وإذا غشيهم موج كٱلظلل دعوا ٱلله مخلصين له ٱلدين فلما نجىهم إلى ٱلبر فمنهم مقتصد وما يجحد بـايتنا إلا كل ختار كفور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:33`** | `أ-ل-ه`, `ج-ز-ي`, `ح-ق-ق`, `ح-ي-ي`, `خ-ش-ي`, `د-ن-و`, `ر-ب-ب`, `ش-ي-أ`, `غ-ر-ر`, `ن-و-س`, `و-ع-د`, `و-ق-ي`, `و-ل-د`, `ي-و-م`<br>Rasm: `يأيها ٱلناس ٱتقوا ربكم وٱخشوا يوما لا يجزى والد عن ولده ولا مولود هو جاز عن والده شيـا إن وعد ٱلله حق فلا تغرنكم ٱلحيوة ٱلدنيا ولا يغرنكم بٱلله ٱلغرور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`31:34`** | `أ-ر-ض`, `أ-ل-ه`, `خ-ب-ر`, `د-ر-ي`, `ر-ح-م`, `س-و-ع`, `ع-ل-م`, `ع-ن-د`, `غ-د-و`, `غ-ي-ث`, `ك-س-ب`, `م-و-ت`, `ن-ز-ل`, `ن-ف-س`<br>Rasm: `إن ٱلله عنده علم ٱلساعة وينزل ٱلغيث ويعلم ما فى ٱلأرحام وما تدرى نفس ماذا تكسب غدا وما تدرى نفس بأى أرض تموت إن ٱلله عليم خبير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |

---

## 32. Secde Suresi (السجدة — `32:1`–`32:30`)
- **Kaynak:** `surahs/032_secde.json` | **Ayet Sayısı:** `30` | **Benzersiz Kök:** `131` | **Sürüm:** `v1.0`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`32:1`** | *(köksüz)*<br>Rasm: `الم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:2`** | `ر-ب-ب`, `ر-ي-ب`, `ع-ل-م`, `ك-ت-ب`, `ن-ز-ل`<br>Rasm: `تنزيل ٱلكتب لا ريب فيه من رب ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:3`** | `أ-ت-ي`, `ح-ق-ق`, `ر-ب-ب`, `ف-ر-ي`, `ق-ب-ل`, `ق-و-ل`, `ق-و-م`, `ن-ذ-ر`, `ه-د-ي`<br>Rasm: `أم يقولون ٱفترىه بل هو ٱلحق من ربك لتنذر قوما ما أتىهم من نذير من قبلك لعلهم يهتدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:4`** | `أ-ر-ض`, `أ-ل-ه`, `ب-ي-ن`, `خ-ل-ق`, `د-و-ن`, `ذ-ك-ر`, `س-ت-ت`, `س-م-و`, `س-و-ي`, `ش-ف-ع`, `ع-ر-ش`, `و-ل-ي`, `ي-و-م`<br>Rasm: `ٱلله ٱلذى خلق ٱلسموت وٱلأرض وما بينهما فى ستة أيام ثم ٱستوى على ٱلعرش ما لكم من دونه من ولى ولا شفيع أفلا تتذكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:5`** | `أ-ر-ض`, `أ-ل-ف`, `أ-م-ر`, `د-ب-ر`, `س-م-و`, `س-ن-و`, `ع-د-د`, `ع-ر-ج`, `ق-د-ر`, `ك-و-ن`, `ي-و-م`<br>Rasm: `يدبر ٱلأمر من ٱلسماء إلى ٱلأرض ثم يعرج إليه فى يوم كان مقداره ألف سنة مما تعدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:6`** | `ر-ح-م`, `ش-ه-د`, `ع-ز-ز`, `ع-ل-م`, `غ-ي-ب`<br>Rasm: `ذلك علم ٱلغيب وٱلشهدة ٱلعزيز ٱلرحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:7`** | `أ-ن-س`, `ب-د-أ`, `ح-س-ن`, `خ-ل-ق`, `ش-ي-أ`, `ط-ي-ن`, `ك-ل-ل`<br>Rasm: `ٱلذى أحسن كل شىء خلقه وبدأ خلق ٱلإنسن من طين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:8`** | `ج-ع-ل`, `س-ل-ل`, `م-ه-ن`, `م-و-ه`, `ن-س-ل`<br>Rasm: `ثم جعل نسله من سللة من ماء مهين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:9`** | `ب-ص-ر`, `ج-ع-ل`, `ر-و-ح`, `س-م-ع`, `س-و-ي`, `ش-ك-ر`, `ف-أ-د`, `ق-ل-ل`, `ن-ف-خ`<br>Rasm: `ثم سوىه ونفخ فيه من روحه وجعل لكم ٱلسمع وٱلأبصر وٱلأفـدة قليلا ما تشكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:10`** | `أ-ر-ض`, `ج-د-د`, `خ-ل-ق`, `ر-ب-ب`, `ض-ل-ل`, `ق-و-ل`, `ك-ف-ر`, `ل-ق-ي`<br>Rasm: `وقالوا أءذا ضللنا فى ٱلأرض أءنا لفى خلق جديد بل هم بلقاء ربهم كفرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:11`** | `ر-ب-ب`, `ر-ج-ع`, `ق-و-ل`, `م-ل-ك`, `م-و-ت`, `و-ف-ي`, `و-ك-ل`<br>Rasm: `قل يتوفىكم ملك ٱلموت ٱلذى وكل بكم ثم إلى ربكم ترجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:12`** | `ب-ص-ر`, `ج-ر-م`, `ر-أ-س`, `ر-أ-ي`, `ر-ب-ب`, `ر-ج-ع`, `س-م-ع`, `ص-ل-ح`, `ع-م-ل`, `ع-ن-د`, `ن-ك-س`, `ي-ق-ن`<br>Rasm: `ولو ترى إذ ٱلمجرمون ناكسوا رءوسهم عند ربهم ربنا أبصرنا وسمعنا فٱرجعنا نعمل صلحا إنا موقنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:13`** | `أ-ت-ي`, `ج-م-ع`, `ج-ن-ن`, `ح-ق-ق`, `ش-ي-أ`, `ق-و-ل`, `ك-ل-ل`, `م-ل-أ`, `ن-ف-س`, `ن-و-س`, `ه-د-ي`<br>Rasm: `ولو شئنا لءاتينا كل نفس هدىها ولكن حق ٱلقول منى لأملأن جهنم من ٱلجنة وٱلناس أجمعين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:14`** | `خ-ل-د`, `ذ-و-ق`, `ع-ذ-ب`, `ع-م-ل`, `ك-و-ن`, `ل-ق-ي`, `ن-س-ي`, `ي-و-م`<br>Rasm: `فذوقوا بما نسيتم لقاء يومكم هذا إنا نسينكم وذوقوا عذاب ٱلخلد بما كنتم تعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:15`** | `أ-م-ن`, `أ-ي-ي`, `ح-م-د`, `خ-ر-ر`, `ذ-ك-ر`, `ر-ب-ب`, `س-ب-ح`, `س-ج-د`, `ك-ب-ر`<br>Rasm: `إنما يؤمن بـايتنا ٱلذين إذا ذكروا بها خروا سجدا وسبحوا بحمد ربهم وهم لا يستكبرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:16`** | `ج-ف-و`, `ج-ن-ب`, `خ-و-ف`, `د-ع-و`, `ر-ب-ب`, `ر-ز-ق`, `ض-ج-ع`, `ط-م-ع`, `ن-ف-ق`<br>Rasm: `تتجافى جنوبهم عن ٱلمضاجع يدعون ربهم خوفا وطمعا ومما رزقنهم ينفقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:17`** | `ج-ز-ي`, `خ-ف-ي`, `ع-ل-م`, `ع-م-ل`, `ع-ي-ن`, `ق-ر-ر`, `ك-و-ن`, `ن-ف-س`<br>Rasm: `فلا تعلم نفس ما أخفى لهم من قرة أعين جزاء بما كانوا يعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:18`** | `أ-م-ن`, `س-و-ي`, `ف-س-ق`, `ك-و-ن`<br>Rasm: `أفمن كان مؤمنا كمن كان فاسقا لا يستون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:19`** | `أ-م-ن`, `أ-و-ي`, `ج-ن-ن`, `ص-ل-ح`, `ع-م-ل`, `ك-و-ن`, `ن-ز-ل`<br>Rasm: `أما ٱلذين ءامنوا وعملوا ٱلصلحت فلهم جنت ٱلمأوى نزلا بما كانوا يعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:20`** | `أ-و-ي`, `خ-ر-ج`, `ذ-و-ق`, `ر-و-د`, `ع-ذ-ب`, `ع-و-د`, `ف-س-ق`, `ق-و-ل`, `ك-ذ-ب`, `ك-ل-ل`, `ك-و-ن`, `ن-و-ر`<br>Rasm: `وأما ٱلذين فسقوا فمأوىهم ٱلنار كلما أرادوا أن يخرجوا منها أعيدوا فيها وقيل لهم ذوقوا عذاب ٱلنار ٱلذى كنتم به تكذبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:21`** | `د-ن-و`, `د-و-ن`, `ذ-و-ق`, `ر-ج-ع`, `ع-ذ-ب`, `ك-ب-ر`<br>Rasm: `ولنذيقنهم من ٱلعذاب ٱلأدنى دون ٱلعذاب ٱلأكبر لعلهم يرجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:22`** | `أ-ي-ي`, `ج-ر-م`, `ذ-ك-ر`, `ر-ب-ب`, `ظ-ل-م`, `ع-ر-ض`, `ن-ق-م`<br>Rasm: `ومن أظلم ممن ذكر بـايت ربه ثم أعرض عنها إنا من ٱلمجرمين منتقمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:23`** | `أ-ت-ي`, `ب-ن-ي`, `ج-ع-ل`, `ك-ت-ب`, `ك-و-ن`, `ل-ق-ي`, `م-ر-ي`, `ه-د-ي`<br>Rasm: `ولقد ءاتينا موسى ٱلكتب فلا تكن فى مرية من لقائه وجعلنه هدى لبنى إسرءيل` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:24`** | `أ-م-ر`, `أ-م-م`, `أ-ي-ي`, `ج-ع-ل`, `ص-ب-ر`, `ك-و-ن`, `ه-د-ي`, `ي-ق-ن`<br>Rasm: `وجعلنا منهم أئمة يهدون بأمرنا لما صبروا وكانوا بـايتنا يوقنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:25`** | `ب-ي-ن`, `خ-ل-ف`, `ر-ب-ب`, `ف-ص-ل`, `ق-و-م`, `ك-و-ن`, `ي-و-م`<br>Rasm: `إن ربك هو يفصل بينهم يوم ٱلقيمة فيما كانوا فيه يختلفون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:26`** | `أ-ي-ي`, `س-ك-ن`, `س-م-ع`, `ق-ب-ل`, `ق-ر-ن`, `م-ش-ي`, `ه-د-ي`, `ه-ل-ك`<br>Rasm: `أولم يهد لهم كم أهلكنا من قبلهم من ٱلقرون يمشون فى مسكنهم إن فى ذلك لءايت أفلا يسمعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:27`** | `أ-ر-ض`, `أ-ك-ل`, `ب-ص-ر`, `ج-ر-ز`, `خ-ر-ج`, `ر-أ-ي`, `ز-ر-ع`, `س-و-ق`, `م-و-ه`, `ن-ع-م`, `ن-ف-س`<br>Rasm: `أولم يروا أنا نسوق ٱلماء إلى ٱلأرض ٱلجرز فنخرج به زرعا تأكل منه أنعمهم وأنفسهم أفلا يبصرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:28`** | `ص-د-ق`, `ف-ت-ح`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `ويقولون متى هذا ٱلفتح إن كنتم صدقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:29`** | `أ-م-ن`, `ف-ت-ح`, `ق-و-ل`, `ك-ف-ر`, `ن-ظ-ر`, `ن-ف-ع`, `ي-و-م`<br>Rasm: `قل يوم ٱلفتح لا ينفع ٱلذين كفروا إيمنهم ولا هم ينظرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`32:30`** | `ع-ر-ض`, `ن-ظ-ر`<br>Rasm: `فأعرض عنهم وٱنتظر إنهم منتظرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |

---

## 33. Ahzâb Suresi (الأحزاب — `33:1`–`33:73`)
- **Kaynak:** `surahs/033_ahzab.json` | **Ayet Sayısı:** `73` | **Benzersiz Kök:** `282` | **Sürüm:** `v1.0`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`33:1`** | `أ-ل-ه`, `ح-ك-م`, `ط-و-ع`, `ع-ل-م`, `ك-ف-ر`, `ك-و-ن`, `ن-ب-أ`, `ن-ف-ق`, `و-ق-ي`<br>Rasm: `يأيها ٱلنبى ٱتق ٱلله ولا تطع ٱلكفرين وٱلمنفقين إن ٱلله كان عليما حكيما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:2`** | `أ-ل-ه`, `ت-ب-ع`, `خ-ب-ر`, `ر-ب-ب`, `ع-م-ل`, `ك-و-ن`, `و-ح-ي`<br>Rasm: `وٱتبع ما يوحى إليك من ربك إن ٱلله كان بما تعملون خبيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:3`** | `أ-ل-ه`, `ك-ف-ي`, `و-ك-ل`<br>Rasm: `وتوكل على ٱلله وكفى بٱلله وكيلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:4`** | `أ-ل-ه`, `أ-م-م`, `ب-ن-ي`, `ج-ع-ل`, `ج-و-ف`, `ح-ق-ق`, `د-ع-و`, `ر-ج-ل`, `ز-و-ج`, `س-ب-ل`, `ظ-ه-ر`, `ف-و-ه`, `ق-ل-ب`, `ق-و-ل`, `ه-د-ي`<br>Rasm: `ما جعل ٱلله لرجل من قلبين فى جوفه وما جعل أزوجكم ٱلـى تظهرون منهن أمهتكم وما جعل أدعياءكم أبناءكم ذلكم قولكم بأفوهكم وٱلله يقول ٱلحق وهو يهدى ٱلسبيل` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:5`** | `أ-ب-و`, `أ-خ-و`, `أ-ل-ه`, `ج-ن-ح`, `خ-ط-أ`, `د-ع-و`, `د-ي-ن`, `ر-ح-م`, `ع-ل-م`, `ع-م-د`, `ع-ن-د`, `غ-ف-ر`, `ق-س-ط`, `ق-ل-ب`, `ك-و-ن`, `ل-ي-س`, `و-ل-ي`<br>Rasm: `ٱدعوهم لءابائهم هو أقسط عند ٱلله فإن لم تعلموا ءاباءهم فإخونكم فى ٱلدين وموليكم وليس عليكم جناح فيما أخطأتم به ولكن ما تعمدت قلوبكم وكان ٱلله غفورا رحيما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:6`** | `أ-ل-ه`, `أ-م-م`, `أ-م-ن`, `أ-و-ل`, `ب-ع-ض`, `ر-ح-م`, `ز-و-ج`, `س-ط-ر`, `ع-ر-ف`, `ف-ع-ل`, `ك-ت-ب`, `ك-و-ن`, `ن-ب-أ`, `ن-ف-س`, `ه-ج-ر`, `و-ل-ي`<br>Rasm: `ٱلنبى أولى بٱلمؤمنين من أنفسهم وأزوجه أمهتهم وأولوا ٱلأرحام بعضهم أولى ببعض فى كتب ٱلله من ٱلمؤمنين وٱلمهجرين إلا أن تفعلوا إلى أوليائكم معروفا كان ذلك فى ٱلكتب مسطورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:7`** | `أ-خ-ذ`, `ب-ن-ي`, `غ-ل-ظ`, `ن-ب-أ`, `و-ث-ق`<br>Rasm: `وإذ أخذنا من ٱلنبين ميثقهم ومنك ومن نوح وإبرهيم وموسى وعيسى ٱبن مريم وأخذنا منهم ميثقا غليظا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:8`** | `أ-ل-م`, `س-أ-ل`, `ص-د-ق`, `ع-د-د`, `ع-ذ-ب`, `ك-ف-ر`<br>Rasm: `ليسـل ٱلصدقين عن صدقهم وأعد للكفرين عذابا أليما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:9`** | `أ-ل-ه`, `أ-م-ن`, `ب-ص-ر`, `ج-ن-د`, `ج-ي-أ`, `ذ-ك-ر`, `ر-أ-ي`, `ر-س-ل`, `ر-و-ح`, `ع-م-ل`, `ك-و-ن`, `ن-ع-م`<br>Rasm: `يأيها ٱلذين ءامنوا ٱذكروا نعمة ٱلله عليكم إذ جاءتكم جنود فأرسلنا عليهم ريحا وجنودا لم تروها وكان ٱلله بما تعملون بصيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:10`** | `أ-ل-ه`, `ب-ص-ر`, `ب-ل-غ`, `ج-ي-أ`, `ح-ن-ج-ر`, `ز-ي-غ`, `س-ف-ل`, `ظ-ن-ن`, `ف-و-ق`, `ق-ل-ب`<br>Rasm: `إذ جاءوكم من فوقكم ومن أسفل منكم وإذ زاغت ٱلأبصر وبلغت ٱلقلوب ٱلحناجر وتظنون بٱلله ٱلظنونا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:11`** | `أ-م-ن`, `ب-ل-و`, `ز-ل-ز-ل`, `ش-د-د`<br>Rasm: `هنالك ٱبتلى ٱلمؤمنون وزلزلوا زلزالا شديدا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:12`** | `أ-ل-ه`, `ر-س-ل`, `غ-ر-ر`, `ق-ل-ب`, `ق-و-ل`, `م-ر-ض`, `ن-ف-ق`, `و-ع-د`<br>Rasm: `وإذ يقول ٱلمنفقون وٱلذين فى قلوبهم مرض ما وعدنا ٱلله ورسوله إلا غرورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:13`** | `أ-ذ-ن`, `أ-ه-ل`, `ب-ي-ت`, `ر-ج-ع`, `ر-و-د`, `ط-و-ف`, `ع-و-ر`, `ف-ر-ر`, `ف-ر-ق`, `ق-و-ل`, `ق-و-م`, `ن-ب-أ`<br>Rasm: `وإذ قالت طائفة منهم يأهل يثرب لا مقام لكم فٱرجعوا ويستـذن فريق منهم ٱلنبى يقولون إن بيوتنا عورة وما هى بعورة إن يريدون إلا فرارا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:14`** | `أ-ت-ي`, `د-خ-ل`, `س-أ-ل`, `ف-ت-ن`, `ق-ط-ر`, `ل-ب-ث`, `ي-س-ر`<br>Rasm: `ولو دخلت عليهم من أقطارها ثم سئلوا ٱلفتنة لءاتوها وما تلبثوا بها إلا يسيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:15`** | `أ-ل-ه`, `د-ب-ر`, `س-أ-ل`, `ع-ه-د`, `ق-ب-ل`, `ك-و-ن`, `و-ل-ي`<br>Rasm: `ولقد كانوا عهدوا ٱلله من قبل لا يولون ٱلأدبر وكان عهد ٱلله مسـولا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:16`** | `ف-ر-ر`, `ق-ت-ل`, `ق-ل-ل`, `ق-و-ل`, `م-ت-ع`, `م-و-ت`, `ن-ف-ع`<br>Rasm: `قل لن ينفعكم ٱلفرار إن فررتم من ٱلموت أو ٱلقتل وإذا لا تمتعون إلا قليلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:17`** | `أ-ل-ه`, `د-و-ن`, `ر-ح-م`, `ر-و-د`, `س-و-أ`, `ع-ص-م`, `ق-و-ل`, `ن-ص-ر`, `و-ج-د`, `و-ل-ي`<br>Rasm: `قل من ذا ٱلذى يعصمكم من ٱلله إن أراد بكم سوءا أو أراد بكم رحمة ولا يجدون لهم من دون ٱلله وليا ولا نصيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:18`** | `أ-ت-ي`, `أ-خ-و`, `أ-ل-ه`, `ب-أ-س`, `ع-ل-م`, `ع-و-ق`, `ق-ل-ل`, `ق-و-ل`, `ل-م-م`<br>Rasm: `قد يعلم ٱلله ٱلمعوقين منكم وٱلقائلين لإخونهم هلم إلينا ولا يأتون ٱلبأس إلا قليلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:19`** | `أ-ل-ه`, `أ-م-ن`, `ج-ي-أ`, `ح-ب-ط`, `ح-د-د`, `خ-و-ف`, `خ-ي-ر`, `د-و-ر`, `ذ-ه-ب`, `ر-أ-ي`, `س-ل-ق`, `ش-ح-ح`, `ع-م-ل`, `ع-ي-ن`, `غ-ش-و`, `ك-و-ن`, `ل-س-ن`, `م-و-ت`, `ن-ظ-ر`, `ي-س-ر`<br>Rasm: `أشحة عليكم فإذا جاء ٱلخوف رأيتهم ينظرون إليك تدور أعينهم كٱلذى يغشى عليه من ٱلموت فإذا ذهب ٱلخوف سلقوكم بألسنة حداد أشحة على ٱلخير أولئك لم يؤمنوا فأحبط ٱلله أعملهم وكان ذلك على ٱلله يسيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:20`** | `أ-ت-ي`, `ب-د-و`, `ح-ز-ب`, `ح-س-ب`, `ذ-ه-ب`, `س-أ-ل`, `ع-ر-ب`, `ق-ت-ل`, `ق-ل-ل`, `ك-و-ن`, `ن-ب-أ`, `و-د-د`<br>Rasm: `يحسبون ٱلأحزاب لم يذهبوا وإن يأت ٱلأحزاب يودوا لو أنهم بادون فى ٱلأعراب يسـلون عن أنبائكم ولو كانوا فيكم ما قتلوا إلا قليلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:21`** | `أ-خ-ر`, `أ-س-و`, `أ-ل-ه`, `ح-س-ن`, `ذ-ك-ر`, `ر-ج-و`, `ر-س-ل`, `ك-ث-ر`, `ك-و-ن`, `ي-و-م`<br>Rasm: `لقد كان لكم فى رسول ٱلله أسوة حسنة لمن كان يرجوا ٱلله وٱليوم ٱلءاخر وذكر ٱلله كثيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:22`** | `أ-ل-ه`, `أ-م-ن`, `ح-ز-ب`, `ر-أ-ي`, `ر-س-ل`, `ز-ي-د`, `س-ل-م`, `ص-د-ق`, `ق-و-ل`, `و-ع-د`<br>Rasm: `ولما رءا ٱلمؤمنون ٱلأحزاب قالوا هذا ما وعدنا ٱلله ورسوله وصدق ٱلله ورسوله وما زادهم إلا إيمنا وتسليما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:23`** | `أ-ل-ه`, `أ-م-ن`, `ب-د-ل`, `ر-ج-ل`, `ص-د-ق`, `ع-ه-د`, `ق-ض-ي`, `ن-ح-ب`, `ن-ظ-ر`<br>Rasm: `من ٱلمؤمنين رجال صدقوا ما عهدوا ٱلله عليه فمنهم من قضى نحبه ومنهم من ينتظر وما بدلوا تبديلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:24`** | `أ-ل-ه`, `ت-و-ب`, `ج-ز-ي`, `ر-ح-م`, `ش-ي-أ`, `ص-د-ق`, `ع-ذ-ب`, `غ-ف-ر`, `ك-و-ن`, `ن-ف-ق`<br>Rasm: `ليجزى ٱلله ٱلصدقين بصدقهم ويعذب ٱلمنفقين إن شاء أو يتوب عليهم إن ٱلله كان غفورا رحيما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:25`** | `أ-ل-ه`, `أ-م-ن`, `خ-ي-ر`, `ر-د-د`, `ع-ز-ز`, `غ-ي-ظ`, `ق-ت-ل`, `ق-و-ي`, `ك-ف-ر`, `ك-ف-ي`, `ك-و-ن`, `ن-ي-ل`<br>Rasm: `ورد ٱلله ٱلذين كفروا بغيظهم لم ينالوا خيرا وكفى ٱلله ٱلمؤمنين ٱلقتال وكان ٱلله قويا عزيزا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:26`** | `أ-س-ر`, `أ-ه-ل`, `ر-ع-ب`, `ص-ي-ص`, `ظ-ه-ر`, `ف-ر-ق`, `ق-ت-ل`, `ق-ذ-ف`, `ق-ل-ب`, `ك-ت-ب`, `ن-ز-ل`<br>Rasm: `وأنزل ٱلذين ظهروهم من أهل ٱلكتب من صياصيهم وقذف فى قلوبهم ٱلرعب فريقا تقتلون وتأسرون فريقا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:27`** | `أ-ر-ض`, `أ-ل-ه`, `د-و-ر`, `ش-ي-أ`, `ق-د-ر`, `ك-ل-ل`, `ك-و-ن`, `م-و-ل`, `و-ر-ث`, `و-ط-أ`<br>Rasm: `وأورثكم أرضهم وديرهم وأمولهم وأرضا لم تطـوها وكان ٱلله على كل شىء قديرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:28`** | `ج-م-ل`, `ح-ي-ي`, `د-ن-و`, `ر-و-د`, `ز-و-ج`, `ز-ي-ن`, `س-ر-ح`, `ع-ل-و`, `ق-و-ل`, `ك-و-ن`, `م-ت-ع`, `ن-ب-أ`<br>Rasm: `يأيها ٱلنبى قل لأزوجك إن كنتن تردن ٱلحيوة ٱلدنيا وزينتها فتعالين أمتعكن وأسرحكن سراحا جميلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:29`** | `أ-ج-ر`, `أ-خ-ر`, `أ-ل-ه`, `ح-س-ن`, `د-و-ر`, `ر-س-ل`, `ر-و-د`, `ع-د-د`, `ع-ظ-م`, `ك-و-ن`<br>Rasm: `وإن كنتن تردن ٱلله ورسوله وٱلدار ٱلءاخرة فإن ٱلله أعد للمحسنت منكن أجرا عظيما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:30`** | `أ-ت-ي`, `أ-ل-ه`, `ب-ي-ن`, `ض-ع-ف`, `ع-ذ-ب`, `ف-ح-ش`, `ك-و-ن`, `ن-ب-أ`, `ن-س-و`, `ي-س-ر`<br>Rasm: `ينساء ٱلنبى من يأت منكن بفحشة مبينة يضعف لها ٱلعذاب ضعفين وكان ذلك على ٱلله يسيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:31`** | `أ-ت-ي`, `أ-ج-ر`, `أ-ل-ه`, `ر-ز-ق`, `ر-س-ل`, `ص-ل-ح`, `ع-ت-د`, `ع-م-ل`, `ق-ن-ت`, `ك-ر-م`, `م-ر-ر`<br>Rasm: `ومن يقنت منكن لله ورسوله وتعمل صلحا نؤتها أجرها مرتين وأعتدنا لها رزقا كريما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:32`** | `أ-ح-د`, `خ-ض-ع`, `ط-م-ع`, `ع-ر-ف`, `ق-ل-ب`, `ق-و-ل`, `ل-ي-س`, `م-ر-ض`, `ن-ب-أ`, `ن-س-و`, `و-ق-ي`<br>Rasm: `ينساء ٱلنبى لستن كأحد من ٱلنساء إن ٱتقيتن فلا تخضعن بٱلقول فيطمع ٱلذى فى قلبه مرض وقلن قولا معروفا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:33`** | `أ-ت-ي`, `أ-ل-ه`, `أ-ه-ل`, `أ-و-ل`, `ب-ر-ج`, `ب-ي-ت`, `ج-ه-ل`, `ذ-ه-ب`, `ر-ج-س`, `ر-س-ل`, `ر-و-د`, `ز-ك-و`, `ص-ل-و`, `ط-ه-ر`, `ط-و-ع`, `ق-ر-ر`, `ق-و-م`<br>Rasm: `وقرن فى بيوتكن ولا تبرجن تبرج ٱلجهلية ٱلأولى وأقمن ٱلصلوة وءاتين ٱلزكوة وأطعن ٱلله ورسوله إنما يريد ٱلله ليذهب عنكم ٱلرجس أهل ٱلبيت ويطهركم تطهيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:34`** | `أ-ل-ه`, `أ-ي-ي`, `ب-ي-ت`, `ت-ل-و`, `ح-ك-م`, `خ-ب-ر`, `ذ-ك-ر`, `ك-و-ن`, `ل-ط-ف`<br>Rasm: `وٱذكرن ما يتلى فى بيوتكن من ءايت ٱلله وٱلحكمة إن ٱلله كان لطيفا خبيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:35`** | `أ-ج-ر`, `أ-ل-ه`, `أ-م-ن`, `ح-ف-ظ`, `خ-ش-ع`, `ذ-ك-ر`, `س-ل-م`, `ص-ب-ر`, `ص-د-ق`, `ص-و-م`, `ع-د-د`, `ع-ظ-م`, `غ-ف-ر`, `ف-ر-ج`, `ق-ن-ت`, `ك-ث-ر`<br>Rasm: `إن ٱلمسلمين وٱلمسلمت وٱلمؤمنين وٱلمؤمنت وٱلقنتين وٱلقنتت وٱلصدقين وٱلصدقت وٱلصبرين وٱلصبرت وٱلخشعين وٱلخشعت وٱلمتصدقين وٱلمتصدقت وٱلصئمين وٱلصئمت وٱلحفظين فروجهم وٱلحفظت وٱلذكرين ٱلله كثيرا وٱلذكرت أعد ٱلله لهم مغفرة وأجرا عظيما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:36`** | `أ-ل-ه`, `أ-م-ر`, `أ-م-ن`, `ب-ي-ن`, `خ-ي-ر`, `ر-س-ل`, `ض-ل-ل`, `ع-ص-ي`, `ق-ض-ي`, `ك-و-ن`<br>Rasm: `وما كان لمؤمن ولا مؤمنة إذا قضى ٱلله ورسوله أمرا أن يكون لهم ٱلخيرة من أمرهم ومن يعص ٱلله ورسوله فقد ضل ضللا مبينا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:37`** | `أ-ل-ه`, `أ-م-ر`, `أ-م-ن`, `ب-د-و`, `ح-ر-ج`, `ح-ق-ق`, `خ-ش-ي`, `خ-ف-ي`, `د-ع-و`, `ز-و-ج`, `ف-ع-ل`, `ق-ض-ي`, `ق-و-ل`, `ك-و-ن`, `م-س-ك`, `ن-ع-م`, `ن-ف-س`, `ن-و-س`, `و-ط-ر`, `و-ق-ي`<br>Rasm: `وإذ تقول للذى أنعم ٱلله عليه وأنعمت عليه أمسك عليك زوجك وٱتق ٱلله وتخفى فى نفسك ما ٱلله مبديه وتخشى ٱلناس وٱلله أحق أن تخشىه فلما قضى زيد منها وطرا زوجنكها لكى لا يكون على ٱلمؤمنين حرج فى أزوج أدعيائهم إذا قضوا منهن وطرا وكان أمر ٱلله مفعولا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:38`** | `أ-ل-ه`, `أ-م-ر`, `ح-ر-ج`, `خ-ل-و`, `س-ن-ن`, `ف-ر-ض`, `ق-ب-ل`, `ق-د-ر`, `ك-و-ن`, `ن-ب-أ`<br>Rasm: `ما كان على ٱلنبى من حرج فيما فرض ٱلله له سنة ٱلله فى ٱلذين خلوا من قبل وكان أمر ٱلله قدرا مقدورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:39`** | `أ-ح-د`, `أ-ل-ه`, `ب-ل-غ`, `ح-س-ب`, `خ-ش-ي`, `ر-س-ل`, `ك-ف-ي`<br>Rasm: `ٱلذين يبلغون رسلت ٱلله ويخشونه ولا يخشون أحدا إلا ٱلله وكفى بٱلله حسيبا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:40`** | `أ-ب-و`, `أ-ح-د`, `أ-ل-ه`, `خ-ت-م`, `ر-ج-ل`, `ر-س-ل`, `ش-ي-أ`, `ع-ل-م`, `ك-ل-ل`, `ك-و-ن`, `ن-ب-أ`<br>Rasm: `ما كان محمد أبا أحد من رجالكم ولكن رسول ٱلله وخاتم ٱلنبين وكان ٱلله بكل شىء عليما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:41`** | `أ-ل-ه`, `أ-م-ن`, `ذ-ك-ر`, `ك-ث-ر`<br>Rasm: `يأيها ٱلذين ءامنوا ٱذكروا ٱلله ذكرا كثيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:42`** | `أ-ص-ل`, `ب-ك-ر`, `س-ب-ح`<br>Rasm: `وسبحوه بكرة وأصيلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:43`** | `أ-م-ن`, `خ-ر-ج`, `ر-ح-م`, `ص-ل-و`, `ظ-ل-م`, `ك-و-ن`, `م-ل-ك`, `ن-و-ر`<br>Rasm: `هو ٱلذى يصلى عليكم وملئكته ليخرجكم من ٱلظلمت إلى ٱلنور وكان بٱلمؤمنين رحيما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:44`** | `أ-ج-ر`, `ح-ي-ي`, `س-ل-م`, `ع-د-د`, `ك-ر-م`, `ل-ق-ي`, `ي-و-م`<br>Rasm: `تحيتهم يوم يلقونه سلم وأعد لهم أجرا كريما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:45`** | `ب-ش-ر`, `ر-س-ل`, `ش-ه-د`, `ن-ب-أ`, `ن-ذ-ر`<br>Rasm: `يأيها ٱلنبى إنا أرسلنك شهدا ومبشرا ونذيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:46`** | `أ-ذ-ن`, `أ-ل-ه`, `د-ع-و`, `س-ر-ج`, `ن-و-ر`<br>Rasm: `وداعيا إلى ٱلله بإذنه وسراجا منيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:47`** | `أ-ل-ه`, `أ-م-ن`, `ب-ش-ر`, `ف-ض-ل`, `ك-ب-ر`<br>Rasm: `وبشر ٱلمؤمنين بأن لهم من ٱلله فضلا كبيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:48`** | `أ-ذ-ي`, `أ-ل-ه`, `ط-و-ع`, `ك-ف-ر`, `ك-ف-ي`, `ن-ف-ق`, `و-د-ع`, `و-ك-ل`<br>Rasm: `ولا تطع ٱلكفرين وٱلمنفقين ودع أذىهم وتوكل على ٱلله وكفى بٱلله وكيلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:49`** | `أ-م-ن`, `ج-م-ل`, `س-ر-ح`, `ط-ل-ق`, `ع-د-د`, `ق-ب-ل`, `م-ت-ع`, `م-س-س`, `ن-ك-ح`<br>Rasm: `يأيها ٱلذين ءامنوا إذا نكحتم ٱلمؤمنت ثم طلقتموهن من قبل أن تمسوهن فما لكم عليهن من عدة تعتدونها فمتعوهن وسرحوهن سراحا جميلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:50`** | `أ-ت-ي`, `أ-ج-ر`, `أ-ل-ه`, `أ-م-ن`, `ب-ن-ي`, `ح-ر-ج`, `ح-ل-ل`, `خ-ل-ص`, `خ-و-ل`, `د-و-ن`, `ر-ح-م`, `ر-و-د`, `ز-و-ج`, `ع-ل-م`, `ع-م-م`, `غ-ف-ر`, `ف-ر-ض`, `ف-ي-أ`, `ك-و-ن`, `م-ر-أ`, `م-ل-ك`, `ن-ب-أ`, `ن-ف-س`, `ن-ك-ح`, `ه-ج-ر`, `و-ه-ب`, `ي-م-ن`<br>Rasm: `يأيها ٱلنبى إنا أحللنا لك أزوجك ٱلتى ءاتيت أجورهن وما ملكت يمينك مما أفاء ٱلله عليك وبنات عمك وبنات عمتك وبنات خالك وبنات خلتك ٱلتى هاجرن معك وٱمرأة مؤمنة إن وهبت نفسها للنبى إن أراد ٱلنبى أن يستنكحها خالصة لك من دون ٱلمؤمنين قد علمنا ما فرضنا عليهم فى أزوجهم وما ملكت أيمنهم لكيلا يكون عليك حرج وكان ٱلله غفورا رحيما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:51`** | `أ-ت-ي`, `أ-ل-ه`, `أ-و-ي`, `ب-غ-ي`, `ج-ن-ح`, `ح-ز-ن`, `ح-ل-م`, `د-ن-و`, `ر-ج-و`, `ر-ض-و`, `ش-ي-أ`, `ع-ز-ل`, `ع-ل-م`, `ع-ي-ن`, `ق-ر-ر`, `ق-ل-ب`, `ك-ل-ل`, `ك-و-ن`<br>Rasm: `ترجى من تشاء منهن وتـوى إليك من تشاء ومن ٱبتغيت ممن عزلت فلا جناح عليك ذلك أدنى أن تقر أعينهن ولا يحزن ويرضين بما ءاتيتهن كلهن وٱلله يعلم ما فى قلوبكم وكان ٱلله عليما حليما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:52`** | `أ-ل-ه`, `ب-د-ل`, `ب-ع-د`, `ح-س-ن`, `ح-ل-ل`, `ر-ق-ب`, `ز-و-ج`, `ش-ي-أ`, `ع-ج-ب`, `ك-ل-ل`, `ك-و-ن`, `م-ل-ك`, `ن-س-و`, `ي-م-ن`<br>Rasm: `لا يحل لك ٱلنساء من بعد ولا أن تبدل بهن من أزوج ولو أعجبك حسنهن إلا ما ملكت يمينك وكان ٱلله على كل شىء رقيبا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:53`** | `أ-ب-د`, `أ-ذ-ن`, `أ-ذ-ي`, `أ-ل-ه`, `أ-م-ن`, `أ-ن-س`, `أ-ن-ي`, `ب-ع-د`, `ب-ي-ت`, `ح-ج-ب`, `ح-د-ث`, `ح-ق-ق`, `ح-ي-ي`, `د-خ-ل`, `د-ع-و`, `ر-س-ل`, `ز-و-ج`, `س-أ-ل`, `ط-ع-م`, `ط-ه-ر`, `ع-ظ-م`, `ع-ن-د`, `غ-ي-ر`, `ق-ل-ب`, `ك-و-ن`, `م-ت-ع`, `ن-ب-أ`, `ن-ش-ر`, `ن-ظ-ر`, `ن-ك-ح`, `و-ر-ي`<br>Rasm: `يأيها ٱلذين ءامنوا لا تدخلوا بيوت ٱلنبى إلا أن يؤذن لكم إلى طعام غير نظرين إنىه ولكن إذا دعيتم فٱدخلوا فإذا طعمتم فٱنتشروا ولا مستـنسين لحديث إن ذلكم كان يؤذى ٱلنبى فيستحى منكم وٱلله لا يستحى من ٱلحق وإذا سألتموهن متعا فسـلوهن من وراء حجاب ذلكم أطهر لقلوبكم وقلوبهن وما كان لكم أن تؤذوا رسول ٱلله ولا أن تنكحوا أزوجه من بعده أبدا إن ذلكم كان عند ٱلله عظيما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:54`** | `أ-ل-ه`, `ب-د-و`, `خ-ف-ي`, `ش-ي-أ`, `ع-ل-م`, `ك-ل-ل`, `ك-و-ن`<br>Rasm: `إن تبدوا شيـا أو تخفوه فإن ٱلله كان بكل شىء عليما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:55`** | `أ-ب-و`, `أ-خ-و`, `أ-ل-ه`, `ب-ن-ي`, `ج-ن-ح`, `ش-ه-د`, `ش-ي-أ`, `ك-ل-ل`, `ك-و-ن`, `م-ل-ك`, `ن-س-و`, `و-ق-ي`, `ي-م-ن`<br>Rasm: `لا جناح عليهن فى ءابائهن ولا أبنائهن ولا إخونهن ولا أبناء إخونهن ولا أبناء أخوتهن ولا نسائهن ولا ما ملكت أيمنهن وٱتقين ٱلله إن ٱلله كان على كل شىء شهيدا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:56`** | `أ-ل-ه`, `أ-م-ن`, `س-ل-م`, `ص-ل-و`, `م-ل-ك`, `ن-ب-أ`<br>Rasm: `إن ٱلله وملئكته يصلون على ٱلنبى يأيها ٱلذين ءامنوا صلوا عليه وسلموا تسليما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:57`** | `أ-خ-ر`, `أ-ذ-ي`, `أ-ل-ه`, `د-ن-و`, `ر-س-ل`, `ع-د-د`, `ع-ذ-ب`, `ل-ع-ن`, `ه-و-ن`<br>Rasm: `إن ٱلذين يؤذون ٱلله ورسوله لعنهم ٱلله فى ٱلدنيا وٱلءاخرة وأعد لهم عذابا مهينا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:58`** | `أ-ث-م`, `أ-ذ-ي`, `أ-م-ن`, `ب-ه-ت`, `ب-ي-ن`, `ح-م-ل`, `غ-ي-ر`, `ك-س-ب`<br>Rasm: `وٱلذين يؤذون ٱلمؤمنين وٱلمؤمنت بغير ما ٱكتسبوا فقد ٱحتملوا بهتنا وإثما مبينا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:59`** | `أ-ذ-ي`, `أ-ل-ه`, `أ-م-ن`, `ب-ن-ي`, `ج-ل-ب`, `د-ن-و`, `ر-ح-م`, `ز-و-ج`, `ع-ر-ف`, `غ-ف-ر`, `ق-و-ل`, `ك-و-ن`, `ن-ب-أ`, `ن-س-و`<br>Rasm: `يأيها ٱلنبى قل لأزوجك وبناتك ونساء ٱلمؤمنين يدنين عليهن من جلبيبهن ذلك أدنى أن يعرفن فلا يؤذين وكان ٱلله غفورا رحيما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:60`** | `ج-و-ر`, `ر-ج-ف`, `غ-ر-و`, `ق-ل-ب`, `ق-ل-ل`, `م-د-ن`, `م-ر-ض`, `ن-ف-ق`, `ن-ه-ي`<br>Rasm: `لئن لم ينته ٱلمنفقون وٱلذين فى قلوبهم مرض وٱلمرجفون فى ٱلمدينة لنغرينك بهم ثم لا يجاورونك فيها إلا قليلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:61`** | `أ-خ-ذ`, `ث-ق-ف`, `ق-ت-ل`, `ل-ع-ن`<br>Rasm: `ملعونين أينما ثقفوا أخذوا وقتلوا تقتيلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:62`** | `أ-ل-ه`, `ب-د-ل`, `خ-ل-و`, `س-ن-ن`, `ق-ب-ل`, `و-ج-د`<br>Rasm: `سنة ٱلله فى ٱلذين خلوا من قبل ولن تجد لسنة ٱلله تبديلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:63`** | `أ-ل-ه`, `د-ر-ي`, `س-أ-ل`, `س-و-ع`, `ع-ل-م`, `ع-ن-د`, `ق-ر-ب`, `ق-و-ل`, `ك-و-ن`, `ن-و-س`<br>Rasm: `يسـلك ٱلناس عن ٱلساعة قل إنما علمها عند ٱلله وما يدريك لعل ٱلساعة تكون قريبا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:64`** | `أ-ل-ه`, `س-ع-ر`, `ع-د-د`, `ك-ف-ر`, `ل-ع-ن`<br>Rasm: `إن ٱلله لعن ٱلكفرين وأعد لهم سعيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:65`** | `أ-ب-د`, `خ-ل-د`, `ن-ص-ر`, `و-ج-د`, `و-ل-ي`<br>Rasm: `خلدين فيها أبدا لا يجدون وليا ولا نصيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:66`** | `أ-ل-ه`, `ر-س-ل`, `ط-و-ع`, `ق-ل-ب`, `ق-و-ل`, `ن-و-ر`, `و-ج-ه`, `ي-و-م`<br>Rasm: `يوم تقلب وجوههم فى ٱلنار يقولون يليتنا أطعنا ٱلله وأطعنا ٱلرسولا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:67`** | `ر-ب-ب`, `س-ب-ل`, `س-و-د`, `ض-ل-ل`, `ط-و-ع`, `ق-و-ل`, `ك-ب-ر`<br>Rasm: `وقالوا ربنا إنا أطعنا سادتنا وكبراءنا فأضلونا ٱلسبيلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:68`** | `أ-ت-ي`, `ر-ب-ب`, `ض-ع-ف`, `ع-ذ-ب`, `ك-ب-ر`, `ل-ع-ن`<br>Rasm: `ربنا ءاتهم ضعفين من ٱلعذاب وٱلعنهم لعنا كبيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:69`** | `أ-ذ-ي`, `أ-ل-ه`, `أ-م-ن`, `ب-ر-أ`, `ع-ن-د`, `ق-و-ل`, `ك-و-ن`, `و-ج-ه`<br>Rasm: `يأيها ٱلذين ءامنوا لا تكونوا كٱلذين ءاذوا موسى فبرأه ٱلله مما قالوا وكان عند ٱلله وجيها` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:70`** | `أ-ل-ه`, `أ-م-ن`, `س-د-د`, `ق-و-ل`, `و-ق-ي`<br>Rasm: `يأيها ٱلذين ءامنوا ٱتقوا ٱلله وقولوا قولا سديدا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:71`** | `أ-ل-ه`, `ذ-ن-ب`, `ر-س-ل`, `ص-ل-ح`, `ط-و-ع`, `ع-ظ-م`, `ع-م-ل`, `غ-ف-ر`, `ف-و-ز`<br>Rasm: `يصلح لكم أعملكم ويغفر لكم ذنوبكم ومن يطع ٱلله ورسوله فقد فاز فوزا عظيما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:72`** | `أ-ب-ي`, `أ-ر-ض`, `أ-م-ن`, `أ-ن-س`, `ج-ب-ل`, `ج-ه-ل`, `ح-م-ل`, `س-م-و`, `ش-ف-ق`, `ظ-ل-م`, `ع-ر-ض`, `ك-و-ن`<br>Rasm: `إنا عرضنا ٱلأمانة على ٱلسموت وٱلأرض وٱلجبال فأبين أن يحملنها وأشفقن منها وحملها ٱلإنسن إنه كان ظلوما جهولا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`33:73`** | `أ-ل-ه`, `أ-م-ن`, `ت-و-ب`, `ر-ح-م`, `ش-ر-ك`, `ع-ذ-ب`, `غ-ف-ر`, `ك-و-ن`, `ن-ف-ق`<br>Rasm: `ليعذب ٱلله ٱلمنفقين وٱلمنفقت وٱلمشركين وٱلمشركت ويتوب ٱلله على ٱلمؤمنين وٱلمؤمنت وكان ٱلله غفورا رحيما` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |

---

## 34. Sebe' Suresi (سبإ — `34:1`–`34:54`)
- **Kaynak:** `surahs/034_sebe.json` | **Ayet Sayısı:** `54` | **Benzersiz Kök:** `221` | **Sürüm:** `v1.0`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`34:1`** | `أ-خ-ر`, `أ-ر-ض`, `أ-ل-ه`, `ح-ك-م`, `ح-م-د`, `خ-ب-ر`, `س-م-و`<br>Rasm: `ٱلحمد لله ٱلذى له ما فى ٱلسموت وما فى ٱلأرض وله ٱلحمد فى ٱلءاخرة وهو ٱلحكيم ٱلخبير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:2`** | `أ-ر-ض`, `خ-ر-ج`, `ر-ح-م`, `س-م-و`, `ع-ر-ج`, `ع-ل-م`, `غ-ف-ر`, `ن-ز-ل`, `و-ل-ج`<br>Rasm: `يعلم ما يلج فى ٱلأرض وما يخرج منها وما ينزل من ٱلسماء وما يعرج فيها وهو ٱلرحيم ٱلغفور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:3`** | `أ-ت-ي`, `أ-ر-ض`, `ب-ي-ن`, `ث-ق-ل`, `ذ-ر-ر`, `ر-ب-ب`, `س-م-و`, `س-و-ع`, `ص-غ-ر`, `ع-ز-ب`, `ع-ل-م`, `غ-ي-ب`, `ق-و-ل`, `ك-ب-ر`, `ك-ت-ب`, `ك-ف-ر`<br>Rasm: `وقال ٱلذين كفروا لا تأتينا ٱلساعة قل بلى وربى لتأتينكم علم ٱلغيب لا يعزب عنه مثقال ذرة فى ٱلسموت ولا فى ٱلأرض ولا أصغر من ذلك ولا أكبر إلا فى كتب مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:4`** | `أ-م-ن`, `ج-ز-ي`, `ر-ز-ق`, `ص-ل-ح`, `ع-م-ل`, `غ-ف-ر`, `ك-ر-م`<br>Rasm: `ليجزى ٱلذين ءامنوا وعملوا ٱلصلحت أولئك لهم مغفرة ورزق كريم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:5`** | `أ-ل-م`, `أ-ي-ي`, `ر-ج-ز`, `س-ع-ي`, `ع-ج-ز`, `ع-ذ-ب`<br>Rasm: `وٱلذين سعو فى ءايتنا معجزين أولئك لهم عذاب من رجز أليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:6`** | `أ-ت-ي`, `ح-ق-ق`, `ح-م-د`, `ر-أ-ي`, `ر-ب-ب`, `ص-ر-ط`, `ع-ز-ز`, `ع-ل-م`, `ن-ز-ل`, `ه-د-ي`<br>Rasm: `ويرى ٱلذين أوتوا ٱلعلم ٱلذى أنزل إليك من ربك هو ٱلحق ويهدى إلى صرط ٱلعزيز ٱلحميد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:7`** | `ج-د-د`, `خ-ل-ق`, `د-ل-ل`, `ر-ج-ل`, `ق-و-ل`, `ك-ف-ر`, `ك-ل-ل`, `م-ز-ق`, `ن-ب-أ`<br>Rasm: `وقال ٱلذين كفروا هل ندلكم على رجل ينبئكم إذا مزقتم كل ممزق إنكم لفى خلق جديد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:8`** | `أ-خ-ر`, `أ-ل-ه`, `أ-م-ن`, `ب-ع-د`, `ج-ن-ن`, `ض-ل-ل`, `ع-ذ-ب`, `ف-ر-ي`, `ك-ذ-ب`<br>Rasm: `أفترى على ٱلله كذبا أم به جنة بل ٱلذين لا يؤمنون بٱلءاخرة فى ٱلعذاب وٱلضلل ٱلبعيد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:9`** | `أ-ر-ض`, `أ-ي-ي`, `ب-ي-ن`, `خ-س-ف`, `خ-ل-ف`, `ر-أ-ي`, `س-ق-ط`, `س-م-و`, `ش-ي-أ`, `ع-ب-د`, `ك-س-ف`, `ك-ل-ل`, `ن-و-ب`, `ي-د-ي`<br>Rasm: `أفلم يروا إلى ما بين أيديهم وما خلفهم من ٱلسماء وٱلأرض إن نشأ نخسف بهم ٱلأرض أو نسقط عليهم كسفا من ٱلسماء إن فى ذلك لءاية لكل عبد منيب` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:10`** | `أ-ت-ي`, `أ-و-ب`, `ج-ب-ل`, `ح-د-د`, `ط-ي-ر`, `ف-ض-ل`, `ل-ي-ن`<br>Rasm: `ولقد ءاتينا داود منا فضلا يجبال أوبى معه وٱلطير وألنا له ٱلحديد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:11`** | `ب-ص-ر`, `س-ب-غ`, `س-ر-د`, `ص-ل-ح`, `ع-م-ل`, `ق-د-ر`<br>Rasm: `أن ٱعمل سبغت وقدر فى ٱلسرد وٱعملوا صلحا إنى بما تعملون بصير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:12`** | `أ-ذ-ن`, `أ-م-ر`, `ب-ي-ن`, `ج-ن-ن`, `ذ-و-ق`, `ر-ب-ب`, `ر-و-ح`, `ز-ي-غ`, `س-ع-ر`, `س-ي-ل`, `ش-ه-ر`, `ع-ذ-ب`, `ع-م-ل`, `ع-ي-ن`, `غ-د-و`, `ق-ط-ر`, `ي-د-ي`<br>Rasm: `ولسليمن ٱلريح غدوها شهر ورواحها شهر وأسلنا له عين ٱلقطر ومن ٱلجن من يعمل بين يديه بإذن ربه ومن يزغ منهم عن أمرنا نذقه من عذاب ٱلسعير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:13`** | `أ-و-ل`, `ج-ب-ي`, `ج-ف-ن`, `ح-ر-ب`, `ر-س-و`, `ش-ك-ر`, `ش-ي-أ`, `ع-ب-د`, `ع-م-ل`, `ق-د-ر`, `ق-ل-ل`, `م-ث-ل`<br>Rasm: `يعملون له ما يشاء من محريب وتمثيل وجفان كٱلجواب وقدور راسيت ٱعملوا ءال داود شكرا وقليل من عبادى ٱلشكور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:14`** | `أ-ر-ض`, `أ-ك-ل`, `ب-ي-ن`, `ج-ن-ن`, `خ-ر-ر`, `د-ب-ب`, `د-ل-ل`, `ع-ذ-ب`, `ع-ل-م`, `غ-ي-ب`, `ق-ض-ي`, `ك-و-ن`, `ل-ب-ث`, `م-و-ت`, `ن-س-أ`, `ه-و-ن`<br>Rasm: `فلما قضينا عليه ٱلموت ما دلهم على موته إلا دابة ٱلأرض تأكل منسأته فلما خر تبينت ٱلجن أن لو كانوا يعلمون ٱلغيب ما لبثوا فى ٱلعذاب ٱلمهين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:15`** | `أ-ك-ل`, `أ-ي-ي`, `ب-ل-د`, `ج-ن-ن`, `ر-ب-ب`, `ر-ز-ق`, `س-ك-ن`, `ش-ك-ر`, `ش-م-ل`, `ط-ي-ب`, `غ-ف-ر`, `ك-و-ن`, `ي-م-ن`<br>Rasm: `لقد كان لسبإ فى مسكنهم ءاية جنتان عن يمين وشمال كلوا من رزق ربكم وٱشكروا له بلدة طيبة ورب غفور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:16`** | `أ-ث-ل`, `أ-ك-ل`, `ب-د-ل`, `ج-ن-ن`, `خ-م-ط`, `ر-س-ل`, `س-د-ر`, `س-ي-ل`, `ش-ي-أ`, `ع-ر-ض`, `ع-ر-م`, `ق-ل-ل`<br>Rasm: `فأعرضوا فأرسلنا عليهم سيل ٱلعرم وبدلنهم بجنتيهم جنتين ذواتى أكل خمط وأثل وشىء من سدر قليل` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:17`** | `ج-ز-ي`, `ك-ف-ر`<br>Rasm: `ذلك جزينهم بما كفروا وهل نجزى إلا ٱلكفور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:18`** | `أ-م-ن`, `ب-ر-ك`, `ب-ي-ن`, `ج-ع-ل`, `س-ي-ر`, `ظ-ه-ر`, `ق-د-ر`, `ق-ر-ي`, `ل-ي-ل`, `ي-و-م`<br>Rasm: `وجعلنا بينهم وبين ٱلقرى ٱلتى بركنا فيها قرى ظهرة وقدرنا فيها ٱلسير سيروا فيها ليالى وأياما ءامنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:19`** | `أ-ي-ي`, `ب-ع-د`, `ب-ي-ن`, `ج-ع-ل`, `ح-د-ث`, `ر-ب-ب`, `س-ف-ر`, `ش-ك-ر`, `ص-ب-ر`, `ظ-ل-م`, `ق-و-ل`, `ك-ل-ل`, `م-ز-ق`, `ن-ف-س`<br>Rasm: `فقالوا ربنا بعد بين أسفارنا وظلموا أنفسهم فجعلنهم أحاديث ومزقنهم كل ممزق إن فى ذلك لءايت لكل صبار شكور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:20`** | `أ-م-ن`, `ت-ب-ع`, `ص-د-ق`, `ظ-ن-ن`, `ف-ر-ق`<br>Rasm: `ولقد صدق عليهم إبليس ظنه فٱتبعوه إلا فريقا من ٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:21`** | `أ-خ-ر`, `أ-م-ن`, `ح-ف-ظ`, `ر-ب-ب`, `س-ل-ط`, `ش-ك-ك`, `ش-ي-أ`, `ع-ل-م`, `ك-ل-ل`, `ك-و-ن`<br>Rasm: `وما كان له عليهم من سلطن إلا لنعلم من يؤمن بٱلءاخرة ممن هو منها فى شك وربك على كل شىء حفيظ` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:22`** | `أ-ر-ض`, `أ-ل-ه`, `ث-ق-ل`, `د-ع-و`, `د-و-ن`, `ذ-ر-ر`, `ز-ع-م`, `س-م-و`, `ش-ر-ك`, `ظ-ه-ر`, `ق-و-ل`, `م-ل-ك`<br>Rasm: `قل ٱدعوا ٱلذين زعمتم من دون ٱلله لا يملكون مثقال ذرة فى ٱلسموت ولا فى ٱلأرض وما لهم فيهما من شرك وما له منهم من ظهير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:23`** | `أ-ذ-ن`, `ح-ق-ق`, `ر-ب-ب`, `ش-ف-ع`, `ع-ل-و`, `ع-ن-د`, `ف-ز-ع`, `ق-ل-ب`, `ق-و-ل`, `ك-ب-ر`, `ن-ف-ع`<br>Rasm: `ولا تنفع ٱلشفعة عنده إلا لمن أذن له حتى إذا فزع عن قلوبهم قالوا ماذا قال ربكم قالوا ٱلحق وهو ٱلعلى ٱلكبير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:24`** | `أ-ر-ض`, `أ-ل-ه`, `ب-ي-ن`, `ر-ز-ق`, `س-م-و`, `ض-ل-ل`, `ق-و-ل`, `ه-د-ي`<br>Rasm: `قل من يرزقكم من ٱلسموت وٱلأرض قل ٱلله وإنا أو إياكم لعلى هدى أو فى ضلل مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:25`** | `ج-ر-م`, `س-أ-ل`, `ع-م-ل`, `ق-و-ل`<br>Rasm: `قل لا تسـلون عما أجرمنا ولا نسـل عما تعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:26`** | `ب-ي-ن`, `ج-م-ع`, `ح-ق-ق`, `ر-ب-ب`, `ع-ل-م`, `ف-ت-ح`, `ق-و-ل`<br>Rasm: `قل يجمع بيننا ربنا ثم يفتح بيننا بٱلحق وهو ٱلفتاح ٱلعليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:27`** | `أ-ل-ه`, `ح-ك-م`, `ر-أ-ي`, `ش-ر-ك`, `ع-ز-ز`, `ق-و-ل`, `ل-ح-ق`<br>Rasm: `قل أرونى ٱلذين ألحقتم به شركاء كلا بل هو ٱلله ٱلعزيز ٱلحكيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:28`** | `ب-ش-ر`, `ر-س-ل`, `ع-ل-م`, `ك-ث-ر`, `ك-ف-ف`, `ن-ذ-ر`, `ن-و-س`<br>Rasm: `وما أرسلنك إلا كافة للناس بشيرا ونذيرا ولكن أكثر ٱلناس لا يعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:29`** | `ص-د-ق`, `ق-و-ل`, `ك-و-ن`, `و-ع-د`<br>Rasm: `ويقولون متى هذا ٱلوعد إن كنتم صدقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:30`** | `أ-خ-ر`, `س-و-ع`, `ق-د-م`, `ق-و-ل`, `و-ع-د`, `ي-و-م`<br>Rasm: `قل لكم ميعاد يوم لا تستـخرون عنه ساعة ولا تستقدمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:31`** | `أ-م-ن`, `ب-ع-ض`, `ب-ي-ن`, `ر-أ-ي`, `ر-ب-ب`, `ر-ج-ع`, `ض-ع-ف`, `ظ-ل-م`, `ع-ن-د`, `ق-ر-أ`, `ق-و-ل`, `ك-ب-ر`, `ك-ف-ر`, `ك-و-ن`, `و-ق-ف`, `ي-د-ي`<br>Rasm: `وقال ٱلذين كفروا لن نؤمن بهذا ٱلقرءان ولا بٱلذى بين يديه ولو ترى إذ ٱلظلمون موقوفون عند ربهم يرجع بعضهم إلى بعض ٱلقول يقول ٱلذين ٱستضعفوا للذين ٱستكبروا لولا أنتم لكنا مؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:32`** | `ب-ع-د`, `ج-ر-م`, `ج-ي-أ`, `ص-د-د`, `ض-ع-ف`, `ق-و-ل`, `ك-ب-ر`, `ك-و-ن`, `ه-د-ي`<br>Rasm: `قال ٱلذين ٱستكبروا للذين ٱستضعفوا أنحن صددنكم عن ٱلهدى بعد إذ جاءكم بل كنتم مجرمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:33`** | `أ-ل-ه`, `أ-م-ر`, `ج-ز-ي`, `ج-ع-ل`, `ر-أ-ي`, `س-ر-ر`, `ض-ع-ف`, `ع-ذ-ب`, `ع-م-ل`, `ع-ن-ق`, `غ-ل-ل`, `ق-و-ل`, `ك-ب-ر`, `ك-ف-ر`, `ك-و-ن`, `ل-ي-ل`, `م-ك-ر`, `ن-د-د`, `ن-د-م`, `ن-ه-ر`<br>Rasm: `وقال ٱلذين ٱستضعفوا للذين ٱستكبروا بل مكر ٱليل وٱلنهار إذ تأمروننا أن نكفر بٱلله ونجعل له أندادا وأسروا ٱلندامة لما رأوا ٱلعذاب وجعلنا ٱلأغلل فى أعناق ٱلذين كفروا هل يجزون إلا ما كانوا يعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:34`** | `ت-ر-ف`, `ر-س-ل`, `ق-ر-ي`, `ق-و-ل`, `ك-ف-ر`, `ن-ذ-ر`<br>Rasm: `وما أرسلنا فى قرية من نذير إلا قال مترفوها إنا بما أرسلتم به كفرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:35`** | `ع-ذ-ب`, `ق-و-ل`, `ك-ث-ر`, `م-و-ل`, `و-ل-د`<br>Rasm: `وقالوا نحن أكثر أمولا وأولدا وما نحن بمعذبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:36`** | `ب-س-ط`, `ر-ب-ب`, `ر-ز-ق`, `ش-ي-أ`, `ع-ل-م`, `ق-د-ر`, `ق-و-ل`, `ك-ث-ر`, `ن-و-س`<br>Rasm: `قل إن ربى يبسط ٱلرزق لمن يشاء ويقدر ولكن أكثر ٱلناس لا يعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:37`** | `أ-م-ن`, `ج-ز-ي`, `ز-ل-ف`, `ص-ل-ح`, `ض-ع-ف`, `ع-م-ل`, `ع-ن-د`, `غ-ر-ف`, `ق-ر-ب`, `م-و-ل`, `و-ل-د`<br>Rasm: `وما أمولكم ولا أولدكم بٱلتى تقربكم عندنا زلفى إلا من ءامن وعمل صلحا فأولئك لهم جزاء ٱلضعف بما عملوا وهم فى ٱلغرفت ءامنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:38`** | `أ-ي-ي`, `ح-ض-ر`, `س-ع-ي`, `ع-ج-ز`, `ع-ذ-ب`<br>Rasm: `وٱلذين يسعون فى ءايتنا معجزين أولئك فى ٱلعذاب محضرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:39`** | `ب-س-ط`, `خ-ل-ف`, `خ-ي-ر`, `ر-ب-ب`, `ر-ز-ق`, `ش-ي-أ`, `ع-ب-د`, `ق-د-ر`, `ق-و-ل`, `ن-ف-ق`<br>Rasm: `قل إن ربى يبسط ٱلرزق لمن يشاء من عباده ويقدر له وما أنفقتم من شىء فهو يخلفه وهو خير ٱلرزقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:40`** | `ج-م-ع`, `ح-ش-ر`, `ع-ب-د`, `ق-و-ل`, `ك-و-ن`, `م-ل-ك`, `ي-و-م`<br>Rasm: `ويوم يحشرهم جميعا ثم يقول للملئكة أهؤلاء إياكم كانوا يعبدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:41`** | `أ-م-ن`, `ج-ن-ن`, `د-و-ن`, `س-ب-ح`, `ع-ب-د`, `ق-و-ل`, `ك-ث-ر`, `ك-و-ن`, `و-ل-ي`<br>Rasm: `قالوا سبحنك أنت ولينا من دونهم بل كانوا يعبدون ٱلجن أكثرهم بهم مؤمنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:42`** | `ب-ع-ض`, `ذ-و-ق`, `ض-ر-ر`, `ظ-ل-م`, `ع-ذ-ب`, `ق-و-ل`, `ك-ذ-ب`, `ك-و-ن`, `م-ل-ك`, `ن-ف-ع`, `ن-و-ر`, `ي-و-م`<br>Rasm: `فٱليوم لا يملك بعضكم لبعض نفعا ولا ضرا ونقول للذين ظلموا ذوقوا عذاب ٱلنار ٱلتى كنتم بها تكذبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:43`** | `أ-ب-و`, `أ-ف-ك`, `أ-ي-ي`, `ب-ي-ن`, `ت-ل-و`, `ج-ي-أ`, `ح-ق-ق`, `ر-ج-ل`, `ر-و-د`, `س-ح-ر`, `ص-د-د`, `ع-ب-د`, `ف-ر-ي`, `ق-و-ل`, `ك-ف-ر`, `ك-و-ن`<br>Rasm: `وإذا تتلى عليهم ءايتنا بينت قالوا ما هذا إلا رجل يريد أن يصدكم عما كان يعبد ءاباؤكم وقالوا ما هذا إلا إفك مفترى وقال ٱلذين كفروا للحق لما جاءهم إن هذا إلا سحر مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:44`** | `أ-ت-ي`, `د-ر-س`, `ر-س-ل`, `ق-ب-ل`, `ك-ت-ب`, `ن-ذ-ر`<br>Rasm: `وما ءاتينهم من كتب يدرسونها وما أرسلنا إليهم قبلك من نذير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:45`** | `أ-ت-ي`, `ب-ل-غ`, `ر-س-ل`, `ع-ش-ر`, `ق-ب-ل`, `ك-ذ-ب`, `ك-و-ن`, `ك-ي-ف`, `ن-ك-ر`<br>Rasm: `وكذب ٱلذين من قبلهم وما بلغوا معشار ما ءاتينهم فكذبوا رسلى فكيف كان نكير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:46`** | `أ-ل-ه`, `ب-ي-ن`, `ث-ن-ي`, `ج-ن-ن`, `ش-د-د`, `ص-ح-ب`, `ع-ذ-ب`, `ف-ر-د`, `ف-ك-ر`, `ق-و-ل`, `ق-و-م`, `ن-ذ-ر`, `و-ح-د`, `و-ع-ظ`, `ي-د-ي`<br>Rasm: `قل إنما أعظكم بوحدة أن تقوموا لله مثنى وفردى ثم تتفكروا ما بصاحبكم من جنة إن هو إلا نذير لكم بين يدى عذاب شديد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:47`** | `أ-ج-ر`, `أ-ل-ه`, `س-أ-ل`, `ش-ه-د`, `ش-ي-أ`, `ق-و-ل`, `ك-ل-ل`<br>Rasm: `قل ما سألتكم من أجر فهو لكم إن أجرى إلا على ٱلله وهو على كل شىء شهيد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:48`** | `ح-ق-ق`, `ر-ب-ب`, `ع-ل-م`, `غ-ي-ب`, `ق-ذ-ف`, `ق-و-ل`<br>Rasm: `قل إن ربى يقذف بٱلحق علم ٱلغيوب` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:49`** | `ب-د-أ`, `ب-ط-ل`, `ج-ي-أ`, `ح-ق-ق`, `ع-و-د`, `ق-و-ل`<br>Rasm: `قل جاء ٱلحق وما يبدئ ٱلبطل وما يعيد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:50`** | `ر-ب-ب`, `س-م-ع`, `ض-ل-ل`, `ق-ر-ب`, `ق-و-ل`, `ن-ف-س`, `ه-د-ي`, `و-ح-ي`<br>Rasm: `قل إن ضللت فإنما أضل على نفسى وإن ٱهتديت فبما يوحى إلى ربى إنه سميع قريب` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:51`** | `أ-خ-ذ`, `ر-أ-ي`, `ف-ز-ع`, `ف-و-ت`, `ق-ر-ب`, `ك-و-ن`<br>Rasm: `ولو ترى إذ فزعوا فلا فوت وأخذوا من مكان قريب` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:52`** | `أ-م-ن`, `أ-ن-ي`, `ب-ع-د`, `ق-و-ل`, `ك-و-ن`, `ن-و-ش`<br>Rasm: `وقالوا ءامنا به وأنى لهم ٱلتناوش من مكان بعيد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:53`** | `ب-ع-د`, `غ-ي-ب`, `ق-ب-ل`, `ق-ذ-ف`, `ك-ف-ر`, `ك-و-ن`<br>Rasm: `وقد كفروا به من قبل ويقذفون بٱلغيب من مكان بعيد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`34:54`** | `ب-ي-ن`, `ح-و-ل`, `ر-ي-ب`, `ش-ك-ك`, `ش-ه-و`, `ش-ي-ع`, `ف-ع-ل`, `ق-ب-ل`, `ك-و-ن`<br>Rasm: `وحيل بينهم وبين ما يشتهون كما فعل بأشياعهم من قبل إنهم كانوا فى شك مريب` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |

---

## 35. Fâtır Suresi (فاطر — `35:1`–`35:45`)
- **Kaynak:** `surahs/035_fatir.json` | **Ayet Sayısı:** `45` | **Benzersiz Kök:** `230` | **Sürüm:** `v1.0`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`35:1`** | `أ-ر-ض`, `أ-ل-ه`, `أ-و-ل`, `ث-ل-ث`, `ث-ن-ي`, `ج-ع-ل`, `ج-ن-ح`, `ح-م-د`, `خ-ل-ق`, `ر-ب-ع`, `ر-س-ل`, `ز-ي-د`, `س-م-و`, `ش-ي-أ`, `ف-ط-ر`, `ق-د-ر`, `ك-ل-ل`, `م-ل-ك`<br>Rasm: `ٱلحمد لله فاطر ٱلسموت وٱلأرض جاعل ٱلملئكة رسلا أولى أجنحة مثنى وثلث وربع يزيد فى ٱلخلق ما يشاء إن ٱلله على كل شىء قدير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:2`** | `أ-ل-ه`, `ب-ع-د`, `ح-ك-م`, `ر-ح-م`, `ر-س-ل`, `ع-ز-ز`, `ف-ت-ح`, `م-س-ك`, `ن-و-س`<br>Rasm: `ما يفتح ٱلله للناس من رحمة فلا ممسك لها وما يمسك فلا مرسل له من بعده وهو ٱلعزيز ٱلحكيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:3`** | `أ-ر-ض`, `أ-ف-ك`, `أ-ل-ه`, `أ-ن-ي`, `خ-ل-ق`, `ذ-ك-ر`, `ر-ز-ق`, `س-م-و`, `غ-ي-ر`, `ن-ع-م`, `ن-و-س`<br>Rasm: `يأيها ٱلناس ٱذكروا نعمت ٱلله عليكم هل من خلق غير ٱلله يرزقكم من ٱلسماء وٱلأرض لا إله إلا هو فأنى تؤفكون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:4`** | `أ-ل-ه`, `أ-م-ر`, `ر-ج-ع`, `ر-س-ل`, `ق-ب-ل`, `ك-ذ-ب`<br>Rasm: `وإن يكذبوك فقد كذبت رسل من قبلك وإلى ٱلله ترجع ٱلأمور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:5`** | `أ-ل-ه`, `ح-ق-ق`, `ح-ي-ي`, `د-ن-و`, `غ-ر-ر`, `ن-و-س`, `و-ع-د`<br>Rasm: `يأيها ٱلناس إن وعد ٱلله حق فلا تغرنكم ٱلحيوة ٱلدنيا ولا يغرنكم بٱلله ٱلغرور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:6`** | `أ-خ-ذ`, `ح-ز-ب`, `د-ع-و`, `س-ع-ر`, `ش-ط-ن`, `ص-ح-ب`, `ع-د-و`, `ك-و-ن`<br>Rasm: `إن ٱلشيطن لكم عدو فٱتخذوه عدوا إنما يدعوا حزبه ليكونوا من أصحب ٱلسعير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:7`** | `أ-ج-ر`, `أ-م-ن`, `ش-د-د`, `ص-ل-ح`, `ع-ذ-ب`, `ع-م-ل`, `غ-ف-ر`, `ك-ب-ر`, `ك-ف-ر`<br>Rasm: `ٱلذين كفروا لهم عذاب شديد وٱلذين ءامنوا وعملوا ٱلصلحت لهم مغفرة وأجر كبير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:8`** | `أ-ل-ه`, `ح-س-ر`, `ح-س-ن`, `ذ-ه-ب`, `ر-أ-ي`, `ز-ي-ن`, `س-و-أ`, `ش-ي-أ`, `ص-ن-ع`, `ض-ل-ل`, `ع-ل-م`, `ع-م-ل`, `ن-ف-س`, `ه-د-ي`<br>Rasm: `أفمن زين له سوء عمله فرءاه حسنا فإن ٱلله يضل من يشاء ويهدى من يشاء فلا تذهب نفسك عليهم حسرت إن ٱلله عليم بما يصنعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:9`** | `أ-ر-ض`, `أ-ل-ه`, `ب-ع-د`, `ب-ل-د`, `ث-و-ر`, `ح-ي-ي`, `ر-س-ل`, `ر-و-ح`, `س-ح-ب`, `س-و-ق`, `م-و-ت`, `ن-ش-ر`<br>Rasm: `وٱلله ٱلذى أرسل ٱلريح فتثير سحابا فسقنه إلى بلد ميت فأحيينا به ٱلأرض بعد موتها كذلك ٱلنشور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:10`** | `أ-ل-ه`, `ب-و-ر`, `ج-م-ع`, `ر-ف-ع`, `ر-و-د`, `س-و-أ`, `ش-د-د`, `ص-ع-د`, `ص-ل-ح`, `ط-ي-ب`, `ع-ذ-ب`, `ع-ز-ز`, `ع-م-ل`, `ك-ل-م`, `ك-و-ن`, `م-ك-ر`<br>Rasm: `من كان يريد ٱلعزة فلله ٱلعزة جميعا إليه يصعد ٱلكلم ٱلطيب وٱلعمل ٱلصلح يرفعه وٱلذين يمكرون ٱلسيـات لهم عذاب شديد ومكر أولئك هو يبور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:11`** | `أ-ل-ه`, `أ-ن-ث`, `ت-ر-ب`, `ج-ع-ل`, `ح-م-ل`, `خ-ل-ق`, `ز-و-ج`, `ع-ل-م`, `ع-م-ر`, `ك-ت-ب`, `ن-ط-ف`, `ن-ق-ص`, `و-ض-ع`, `ي-س-ر`<br>Rasm: `وٱلله خلقكم من تراب ثم من نطفة ثم جعلكم أزوجا وما تحمل من أنثى ولا تضع إلا بعلمه وما يعمر من معمر ولا ينقص من عمره إلا فى كتب إن ذلك على ٱلله يسير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:12`** | `أ-ج-ج`, `أ-ك-ل`, `ب-ح-ر`, `ب-غ-ي`, `ح-ل-ي`, `خ-ر-ج`, `ر-أ-ي`, `س-و-غ`, `س-و-ي`, `ش-ر-ب`, `ش-ك-ر`, `ط-ر-و`, `ع-ذ-ب`, `ف-ر-ت`, `ف-ض-ل`, `ف-ل-ك`, `ك-ل-ل`, `ل-ب-س`, `ل-ح-م`, `م-خ-ر`, `م-ل-ح`<br>Rasm: `وما يستوى ٱلبحران هذا عذب فرات سائغ شرابه وهذا ملح أجاج ومن كل تأكلون لحما طريا وتستخرجون حلية تلبسونها وترى ٱلفلك فيه مواخر لتبتغوا من فضله ولعلكم تشكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:13`** | `أ-ج-ل`, `أ-ل-ه`, `ج-ر-ي`, `د-ع-و`, `د-و-ن`, `ر-ب-ب`, `س-خ-ر`, `س-م-و`, `ش-م-س`, `ق-ط-م-ر`, `ق-م-ر`, `ك-ل-ل`, `ل-ي-ل`, `م-ل-ك`, `ن-ه-ر`, `و-ل-ج`<br>Rasm: `يولج ٱليل فى ٱلنهار ويولج ٱلنهار فى ٱليل وسخر ٱلشمس وٱلقمر كل يجرى لأجل مسمى ذلكم ٱلله ربكم له ٱلملك وٱلذين تدعون من دونه ما يملكون من قطمير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:14`** | `ج-و-ب`, `خ-ب-ر`, `د-ع-و`, `س-م-ع`, `ش-ر-ك`, `ق-و-م`, `ك-ف-ر`, `م-ث-ل`, `ن-ب-أ`, `ي-و-م`<br>Rasm: `إن تدعوهم لا يسمعوا دعاءكم ولو سمعوا ما ٱستجابوا لكم ويوم ٱلقيمة يكفرون بشرككم ولا ينبئك مثل خبير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:15`** | `أ-ل-ه`, `ح-م-د`, `غ-ن-ي`, `ف-ق-ر`, `ن-و-س`<br>Rasm: `يأيها ٱلناس أنتم ٱلفقراء إلى ٱلله وٱلله هو ٱلغنى ٱلحميد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:16`** | `أ-ت-ي`, `ج-د-د`, `خ-ل-ق`, `ذ-ه-ب`, `ش-ي-أ`<br>Rasm: `إن يشأ يذهبكم ويأت بخلق جديد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:17`** | `أ-ل-ه`, `ع-ز-ز`<br>Rasm: `وما ذلك على ٱلله بعزيز` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:18`** | `أ-خ-ر`, `أ-ل-ه`, `ث-ق-ل`, `ح-م-ل`, `خ-ش-ي`, `د-ع-و`, `ر-ب-ب`, `ز-ك-و`, `ش-ي-أ`, `ص-ل-و`, `ص-ي-ر`, `غ-ي-ب`, `ق-ر-ب`, `ق-و-م`, `ك-و-ن`, `ن-ذ-ر`, `ن-ف-س`, `و-ز-ر`<br>Rasm: `ولا تزر وازرة وزر أخرى وإن تدع مثقلة إلى حملها لا يحمل منه شىء ولو كان ذا قربى إنما تنذر ٱلذين يخشون ربهم بٱلغيب وأقاموا ٱلصلوة ومن تزكى فإنما يتزكى لنفسه وإلى ٱلله ٱلمصير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:19`** | `ب-ص-ر`, `س-و-ي`, `ع-م-ي`<br>Rasm: `وما يستوى ٱلأعمى وٱلبصير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:20`** | `ظ-ل-م`, `ن-و-ر`<br>Rasm: `ولا ٱلظلمت ولا ٱلنور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:21`** | `ح-ر-ر`, `ظ-ل-ل`<br>Rasm: `ولا ٱلظل ولا ٱلحرور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:22`** | `أ-ل-ه`, `ح-ي-ي`, `س-م-ع`, `س-و-ي`, `ش-ي-أ`, `ق-ب-ر`, `م-و-ت`<br>Rasm: `وما يستوى ٱلأحياء ولا ٱلأموت إن ٱلله يسمع من يشاء وما أنت بمسمع من فى ٱلقبور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:23`** | `ن-ذ-ر`<br>Rasm: `إن أنت إلا نذير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:24`** | `أ-م-م`, `ب-ش-ر`, `ح-ق-ق`, `خ-ل-و`, `ر-س-ل`, `ن-ذ-ر`<br>Rasm: `إنا أرسلنك بٱلحق بشيرا ونذيرا وإن من أمة إلا خلا فيها نذير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:25`** | `ب-ي-ن`, `ج-ي-أ`, `ر-س-ل`, `ز-ب-ر`, `ق-ب-ل`, `ك-ت-ب`, `ك-ذ-ب`, `ن-و-ر`<br>Rasm: `وإن يكذبوك فقد كذب ٱلذين من قبلهم جاءتهم رسلهم بٱلبينت وبٱلزبر وبٱلكتب ٱلمنير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:26`** | `أ-خ-ذ`, `ك-ف-ر`, `ك-و-ن`, `ك-ي-ف`, `ن-ك-ر`<br>Rasm: `ثم أخذت ٱلذين كفروا فكيف كان نكير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:27`** | `أ-ل-ه`, `ب-ي-ض`, `ث-م-ر`, `ج-ب-ل`, `ج-د-د`, `ح-م-ر`, `خ-ر-ج`, `خ-ل-ف`, `ر-أ-ي`, `س-م-و`, `س-و-د`, `غ-ر-ب`, `ل-و-ن`, `م-و-ه`, `ن-ز-ل`<br>Rasm: `ألم تر أن ٱلله أنزل من ٱلسماء ماء فأخرجنا به ثمرت مختلفا ألونها ومن ٱلجبال جدد بيض وحمر مختلف ألونها وغرابيب سود` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:28`** | `أ-ل-ه`, `خ-ش-ي`, `خ-ل-ف`, `د-ب-ب`, `ع-ب-د`, `ع-ز-ز`, `ع-ل-م`, `غ-ف-ر`, `ل-و-ن`, `ن-ع-م`, `ن-و-س`<br>Rasm: `ومن ٱلناس وٱلدواب وٱلأنعم مختلف ألونه كذلك إنما يخشى ٱلله من عباده ٱلعلمؤا إن ٱلله عزيز غفور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:29`** | `أ-ل-ه`, `ب-و-ر`, `ت-ج-ر`, `ت-ل-و`, `ر-ج-و`, `ر-ز-ق`, `س-ر-ر`, `ص-ل-و`, `ع-ل-ن`, `ق-و-م`, `ك-ت-ب`, `ن-ف-ق`<br>Rasm: `إن ٱلذين يتلون كتب ٱلله وأقاموا ٱلصلوة وأنفقوا مما رزقنهم سرا وعلانية يرجون تجرة لن تبور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:30`** | `أ-ج-ر`, `ز-ي-د`, `ش-ك-ر`, `غ-ف-ر`, `ف-ض-ل`, `و-ف-ي`<br>Rasm: `ليوفيهم أجورهم ويزيدهم من فضله إنه غفور شكور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:31`** | `أ-ل-ه`, `ب-ص-ر`, `ب-ي-ن`, `ح-ق-ق`, `خ-ب-ر`, `ص-د-ق`, `ع-ب-د`, `ك-ت-ب`, `و-ح-ي`, `ي-د-ي`<br>Rasm: `وٱلذى أوحينا إليك من ٱلكتب هو ٱلحق مصدقا لما بين يديه إن ٱلله بعباده لخبير بصير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:32`** | `أ-ذ-ن`, `أ-ل-ه`, `خ-ي-ر`, `س-ب-ق`, `ص-ف-و`, `ظ-ل-م`, `ع-ب-د`, `ف-ض-ل`, `ق-ص-د`, `ك-ب-ر`, `ك-ت-ب`, `ن-ف-س`, `و-ر-ث`<br>Rasm: `ثم أورثنا ٱلكتب ٱلذين ٱصطفينا من عبادنا فمنهم ظالم لنفسه ومنهم مقتصد ومنهم سابق بٱلخيرت بإذن ٱلله ذلك هو ٱلفضل ٱلكبير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:33`** | `ج-ن-ن`, `ح-ر-ر`, `ح-ل-ي`, `د-خ-ل`, `ذ-ه-ب`, `س-و-ر`, `ل-أ-ل-أ`, `ل-ب-س`<br>Rasm: `جنت عدن يدخلونها يحلون فيها من أساور من ذهب ولؤلؤا ولباسهم فيها حرير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:34`** | `أ-ل-ه`, `ح-ز-ن`, `ح-م-د`, `ذ-ه-ب`, `ر-ب-ب`, `ش-ك-ر`, `غ-ف-ر`, `ق-و-ل`<br>Rasm: `وقالوا ٱلحمد لله ٱلذى أذهب عنا ٱلحزن إن ربنا لغفور شكور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:35`** | `ح-ل-ل`, `د-و-ر`, `ف-ض-ل`, `ق-و-م`, `ل-غ-ب`, `م-س-س`, `ن-ص-ب`<br>Rasm: `ٱلذى أحلنا دار ٱلمقامة من فضله لا يمسنا فيها نصب ولا يمسنا فيها لغوب` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:36`** | `ج-ز-ي`, `خ-ف-ف`, `ع-ذ-ب`, `ق-ض-ي`, `ك-ف-ر`, `ك-ل-ل`, `م-و-ت`, `ن-و-ر`<br>Rasm: `وٱلذين كفروا لهم نار جهنم لا يقضى عليهم فيموتوا ولا يخفف عنهم من عذابها كذلك نجزى كل كفور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:37`** | `ج-ي-أ`, `خ-ر-ج`, `ذ-ك-ر`, `ذ-و-ق`, `ر-ب-ب`, `ص-ر-خ`, `ص-ل-ح`, `ظ-ل-م`, `ع-م-ر`, `ع-م-ل`, `غ-ي-ر`, `ك-و-ن`, `ن-ذ-ر`, `ن-ص-ر`<br>Rasm: `وهم يصطرخون فيها ربنا أخرجنا نعمل صلحا غير ٱلذى كنا نعمل أولم نعمركم ما يتذكر فيه من تذكر وجاءكم ٱلنذير فذوقوا فما للظلمين من نصير` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:38`** | `أ-ر-ض`, `أ-ل-ه`, `س-م-و`, `ص-د-ر`, `ع-ل-م`, `غ-ي-ب`<br>Rasm: `إن ٱلله علم غيب ٱلسموت وٱلأرض إنه عليم بذات ٱلصدور` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:39`** | `أ-ر-ض`, `ج-ع-ل`, `خ-س-ر`, `خ-ل-ف`, `ر-ب-ب`, `ز-ي-د`, `ع-ن-د`, `ك-ف-ر`, `م-ق-ت`<br>Rasm: `هو ٱلذى جعلكم خلئف فى ٱلأرض فمن كفر فعليه كفره ولا يزيد ٱلكفرين كفرهم عند ربهم إلا مقتا ولا يزيد ٱلكفرين كفرهم إلا خسارا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:40`** | `أ-ت-ي`, `أ-ر-ض`, `أ-ل-ه`, `ب-ع-ض`, `ب-ي-ن`, `خ-ل-ق`, `د-ع-و`, `د-و-ن`, `ر-أ-ي`, `س-م-و`, `ش-ر-ك`, `ظ-ل-م`, `غ-ر-ر`, `ق-و-ل`, `ك-ت-ب`, `و-ع-د`<br>Rasm: `قل أرءيتم شركاءكم ٱلذين تدعون من دون ٱلله أرونى ماذا خلقوا من ٱلأرض أم لهم شرك فى ٱلسموت أم ءاتينهم كتبا فهم على بينت منه بل إن يعد ٱلظلمون بعضهم بعضا إلا غرورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:41`** | `أ-ح-د`, `أ-ر-ض`, `أ-ل-ه`, `ب-ع-د`, `ح-ل-م`, `ز-و-ل`, `س-م-و`, `غ-ف-ر`, `ك-و-ن`, `م-س-ك`<br>Rasm: `إن ٱلله يمسك ٱلسموت وٱلأرض أن تزولا ولئن زالتا إن أمسكهما من أحد من بعده إنه كان حليما غفورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:42`** | `أ-ح-د`, `أ-ل-ه`, `أ-م-م`, `ج-ه-د`, `ج-ي-أ`, `ز-ي-د`, `ق-س-م`, `ك-و-ن`, `ن-ذ-ر`, `ن-ف-ر`, `ه-د-ي`, `ي-م-ن`<br>Rasm: `وأقسموا بٱلله جهد أيمنهم لئن جاءهم نذير ليكونن أهدى من إحدى ٱلأمم فلما جاءهم نذير ما زادهم إلا نفورا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:43`** | `أ-ر-ض`, `أ-ل-ه`, `أ-ه-ل`, `أ-و-ل`, `ب-د-ل`, `ح-و-ل`, `ح-ي-ق`, `س-ن-ن`, `س-و-أ`, `ك-ب-ر`, `م-ك-ر`, `ن-ظ-ر`, `و-ج-د`<br>Rasm: `ٱستكبارا فى ٱلأرض ومكر ٱلسيئ ولا يحيق ٱلمكر ٱلسيئ إلا بأهله فهل ينظرون إلا سنت ٱلأولين فلن تجد لسنت ٱلله تبديلا ولن تجد لسنت ٱلله تحويلا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:44`** | `أ-ر-ض`, `أ-ل-ه`, `س-م-و`, `س-ي-ر`, `ش-د-د`, `ش-ي-أ`, `ع-ج-ز`, `ع-ق-ب`, `ع-ل-م`, `ق-ب-ل`, `ق-د-ر`, `ق-و-ي`, `ك-و-ن`, `ك-ي-ف`, `ن-ظ-ر`<br>Rasm: `أولم يسيروا فى ٱلأرض فينظروا كيف كان عقبة ٱلذين من قبلهم وكانوا أشد منهم قوة وما كان ٱلله ليعجزه من شىء فى ٱلسموت ولا فى ٱلأرض إنه كان عليما قديرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`35:45`** | `أ-ج-ل`, `أ-خ-ذ`, `أ-خ-ر`, `أ-ل-ه`, `ب-ص-ر`, `ت-ر-ك`, `ج-ي-أ`, `د-ب-ب`, `س-م-و`, `ظ-ه-ر`, `ع-ب-د`, `ك-س-ب`, `ك-و-ن`, `ن-و-س`<br>Rasm: `ولو يؤاخذ ٱلله ٱلناس بما كسبوا ما ترك على ظهرها من دابة ولكن يؤخرهم إلى أجل مسمى فإذا جاء أجلهم فإن ٱلله كان بعباده بصيرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |

---

## 36. Yâsîn Suresi (يس — `36:1`–`36:83`)
- **Kaynak:** `surahs/036_yasin.json` | **Ayet Sayısı:** `83` | **Benzersiz Kök:** `211` | **Sürüm:** `v1.0`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`36:1`** | *(köksüz)*<br>Rasm: `يس` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:2`** | `ح-ك-م`, `ق-ر-أ`<br>Rasm: `وٱلقرءان ٱلحكيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:3`** | `ر-س-ل`<br>Rasm: `إنك لمن ٱلمرسلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:4`** | `ص-ر-ط`, `ق-و-م`<br>Rasm: `على صرط مستقيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:5`** | `ر-ح-م`, `ع-ز-ز`, `ن-ز-ل`<br>Rasm: `تنزيل ٱلعزيز ٱلرحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:6`** | `أ-ب-و`, `غ-ف-ل`, `ق-و-م`, `ن-ذ-ر`<br>Rasm: `لتنذر قوما ما أنذر ءاباؤهم فهم غفلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:7`** | `أ-م-ن`, `ح-ق-ق`, `ق-و-ل`, `ك-ث-ر`<br>Rasm: `لقد حق ٱلقول على أكثرهم فهم لا يؤمنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:8`** | `ج-ع-ل`, `ذ-ق-ن`, `ع-ن-ق`, `غ-ل-ل`, `ق-م-ح`<br>Rasm: `إنا جعلنا فى أعنقهم أغللا فهى إلى ٱلأذقان فهم مقمحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:9`** | `ب-ص-ر`, `ب-ي-ن`, `ج-ع-ل`, `خ-ل-ف`, `س-د-د`, `غ-ش-و`, `ي-د-ي`<br>Rasm: `وجعلنا من بين أيديهم سدا ومن خلفهم سدا فأغشينهم فهم لا يبصرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:10`** | `أ-م-ن`, `س-و-ي`, `ن-ذ-ر`<br>Rasm: `وسواء عليهم ءأنذرتهم أم لم تنذرهم لا يؤمنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:11`** | `أ-ج-ر`, `ب-ش-ر`, `ت-ب-ع`, `خ-ش-ي`, `ذ-ك-ر`, `ر-ح-م`, `غ-ف-ر`, `غ-ي-ب`, `ك-ر-م`, `ن-ذ-ر`<br>Rasm: `إنما تنذر من ٱتبع ٱلذكر وخشى ٱلرحمن بٱلغيب فبشره بمغفرة وأجر كريم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:12`** | `أ-ث-ر`, `أ-م-م`, `ب-ي-ن`, `ح-ص-ي`, `ح-ي-ي`, `ش-ي-أ`, `ق-د-م`, `ك-ت-ب`, `ك-ل-ل`, `م-و-ت`<br>Rasm: `إنا نحن نحى ٱلموتى ونكتب ما قدموا وءاثرهم وكل شىء أحصينه فى إمام مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:13`** | `ج-ي-أ`, `ر-س-ل`, `ص-ح-ب`, `ض-ر-ب`, `ق-ر-ي`, `م-ث-ل`<br>Rasm: `وٱضرب لهم مثلا أصحب ٱلقرية إذ جاءها ٱلمرسلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:14`** | `ث-ل-ث`, `ث-ن-ي`, `ر-س-ل`, `ع-ز-ز`, `ق-و-ل`, `ك-ذ-ب`<br>Rasm: `إذ أرسلنا إليهم ٱثنين فكذبوهما فعززنا بثالث فقالوا إنا إليكم مرسلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:15`** | `ب-ش-ر`, `ر-ح-م`, `ش-ي-أ`, `ق-و-ل`, `ك-ذ-ب`, `م-ث-ل`, `ن-ز-ل`<br>Rasm: `قالوا ما أنتم إلا بشر مثلنا وما أنزل ٱلرحمن من شىء إن أنتم إلا تكذبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:16`** | `ر-ب-ب`, `ر-س-ل`, `ع-ل-م`, `ق-و-ل`<br>Rasm: `قالوا ربنا يعلم إنا إليكم لمرسلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:17`** | `ب-ل-غ`, `ب-ي-ن`<br>Rasm: `وما علينا إلا ٱلبلغ ٱلمبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:18`** | `أ-ل-م`, `ر-ج-م`, `ط-ي-ر`, `ع-ذ-ب`, `ق-و-ل`, `م-س-س`, `ن-ه-ي`<br>Rasm: `قالوا إنا تطيرنا بكم لئن لم تنتهوا لنرجمنكم وليمسنكم منا عذاب أليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:19`** | `ذ-ك-ر`, `س-ر-ف`, `ط-ي-ر`, `ق-و-ل`, `ق-و-م`<br>Rasm: `قالوا طئركم معكم أئن ذكرتم بل أنتم قوم مسرفون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:20`** | `ت-ب-ع`, `ج-ي-أ`, `ر-ج-ل`, `ر-س-ل`, `س-ع-ي`, `ق-ص-و`, `ق-و-ل`, `ق-و-م`, `م-د-ن`<br>Rasm: `وجاء من أقصا ٱلمدينة رجل يسعى قال يقوم ٱتبعوا ٱلمرسلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:21`** | `أ-ج-ر`, `ت-ب-ع`, `س-أ-ل`, `ه-د-ي`<br>Rasm: `ٱتبعوا من لا يسـلكم أجرا وهم مهتدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:22`** | `ر-ج-ع`, `ع-ب-د`, `ف-ط-ر`<br>Rasm: `وما لى لا أعبد ٱلذى فطرنى وإليه ترجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:23`** | `أ-خ-ذ`, `أ-ل-ه`, `د-و-ن`, `ر-ح-م`, `ر-و-د`, `ش-ف-ع`, `ش-ي-أ`, `ض-ر-ر`, `غ-ن-ي`, `ن-ق-ذ`<br>Rasm: `ءأتخذ من دونه ءالهة إن يردن ٱلرحمن بضر لا تغن عنى شفعتهم شيـا ولا ينقذون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:24`** | `ب-ي-ن`, `ض-ل-ل`<br>Rasm: `إنى إذا لفى ضلل مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:25`** | `أ-م-ن`, `ر-ب-ب`, `س-م-ع`<br>Rasm: `إنى ءامنت بربكم فٱسمعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:26`** | `ج-ن-ن`, `د-خ-ل`, `ع-ل-م`, `ق-و-ل`, `ق-و-م`<br>Rasm: `قيل ٱدخل ٱلجنة قال يليت قومى يعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:27`** | `ج-ع-ل`, `ر-ب-ب`, `غ-ف-ر`, `ك-ر-م`<br>Rasm: `بما غفر لى ربى وجعلنى من ٱلمكرمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:28`** | `ب-ع-د`, `ج-ن-د`, `س-م-و`, `ق-و-م`, `ك-و-ن`, `ن-ز-ل`<br>Rasm: `وما أنزلنا على قومه من بعده من جند من ٱلسماء وما كنا منزلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:29`** | `خ-م-د`, `ص-ي-ح`, `ك-و-ن`, `و-ح-د`<br>Rasm: `إن كانت إلا صيحة وحدة فإذا هم خمدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:30`** | `أ-ت-ي`, `ح-س-ر`, `ر-س-ل`, `ع-ب-د`, `ك-و-ن`, `ه-ز-أ`<br>Rasm: `يحسرة على ٱلعباد ما يأتيهم من رسول إلا كانوا به يستهزءون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:31`** | `ر-أ-ي`, `ر-ج-ع`, `ق-ب-ل`, `ق-ر-ن`, `ه-ل-ك`<br>Rasm: `ألم يروا كم أهلكنا قبلهم من ٱلقرون أنهم إليهم لا يرجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:32`** | `ج-م-ع`, `ح-ض-ر`, `ك-ل-ل`<br>Rasm: `وإن كل لما جميع لدينا محضرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:33`** | `أ-ر-ض`, `أ-ك-ل`, `أ-ي-ي`, `ح-ب-ب`, `ح-ي-ي`, `خ-ر-ج`, `م-و-ت`<br>Rasm: `وءاية لهم ٱلأرض ٱلميتة أحيينها وأخرجنا منها حبا فمنه يأكلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:34`** | `ج-ع-ل`, `ج-ن-ن`, `ع-ن-ب`, `ع-ي-ن`, `ف-ج-ر`, `ن-خ-ل`<br>Rasm: `وجعلنا فيها جنت من نخيل وأعنب وفجرنا فيها من ٱلعيون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:35`** | `أ-ك-ل`, `ث-م-ر`, `ش-ك-ر`, `ع-م-ل`, `ي-د-ي`<br>Rasm: `ليأكلوا من ثمره وما عملته أيديهم أفلا يشكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:36`** | `أ-ر-ض`, `خ-ل-ق`, `ز-و-ج`, `س-ب-ح`, `ع-ل-م`, `ك-ل-ل`, `ن-ب-ت`, `ن-ف-س`<br>Rasm: `سبحن ٱلذى خلق ٱلأزوج كلها مما تنبت ٱلأرض ومن أنفسهم ومما لا يعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:37`** | `أ-ي-ي`, `س-ل-خ`, `ظ-ل-م`, `ل-ي-ل`, `ن-ه-ر`<br>Rasm: `وءاية لهم ٱليل نسلخ منه ٱلنهار فإذا هم مظلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:38`** | `ج-ر-ي`, `ش-م-س`, `ع-ز-ز`, `ع-ل-م`, `ق-د-ر`, `ق-ر-ر`<br>Rasm: `وٱلشمس تجرى لمستقر لها ذلك تقدير ٱلعزيز ٱلعليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:39`** | `ع-ر-ج-ن`, `ع-و-د`, `ق-د-ر`, `ق-د-م`, `ق-م-ر`, `ن-ز-ل`<br>Rasm: `وٱلقمر قدرنه منازل حتى عاد كٱلعرجون ٱلقديم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:40`** | `ب-غ-ي`, `د-ر-ك`, `س-ب-ح`, `س-ب-ق`, `ش-م-س`, `ف-ل-ك`, `ق-م-ر`, `ك-ل-ل`, `ل-ي-ل`, `ن-ه-ر`<br>Rasm: `لا ٱلشمس ينبغى لها أن تدرك ٱلقمر ولا ٱليل سابق ٱلنهار وكل فى فلك يسبحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:41`** | `أ-ي-ي`, `ح-م-ل`, `ذ-ر-ر`, `ش-ح-ن`, `ف-ل-ك`<br>Rasm: `وءاية لهم أنا حملنا ذريتهم فى ٱلفلك ٱلمشحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:42`** | `خ-ل-ق`, `ر-ك-ب`, `م-ث-ل`<br>Rasm: `وخلقنا لهم من مثله ما يركبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:43`** | `ش-ي-أ`, `ص-ر-خ`, `غ-ر-ق`, `ن-ق-ذ`<br>Rasm: `وإن نشأ نغرقهم فلا صريخ لهم ولا هم ينقذون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:44`** | `ح-ي-ن`, `ر-ح-م`, `م-ت-ع`<br>Rasm: `إلا رحمة منا ومتعا إلى حين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:45`** | `ب-ي-ن`, `خ-ل-ف`, `ر-ح-م`, `ق-و-ل`, `و-ق-ي`, `ي-د-ي`<br>Rasm: `وإذا قيل لهم ٱتقوا ما بين أيديكم وما خلفكم لعلكم ترحمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:46`** | `أ-ت-ي`, `أ-ي-ي`, `ر-ب-ب`, `ع-ر-ض`, `ك-و-ن`<br>Rasm: `وما تأتيهم من ءاية من ءايت ربهم إلا كانوا عنها معرضين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:47`** | `أ-ل-ه`, `أ-م-ن`, `ب-ي-ن`, `ر-ز-ق`, `ش-ي-أ`, `ض-ل-ل`, `ط-ع-م`, `ق-و-ل`, `ك-ف-ر`, `ن-ف-ق`<br>Rasm: `وإذا قيل لهم أنفقوا مما رزقكم ٱلله قال ٱلذين كفروا للذين ءامنوا أنطعم من لو يشاء ٱلله أطعمه إن أنتم إلا فى ضلل مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:48`** | `ص-د-ق`, `ق-و-ل`, `ك-و-ن`, `و-ع-د`<br>Rasm: `ويقولون متى هذا ٱلوعد إن كنتم صدقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:49`** | `أ-خ-ذ`, `خ-ص-م`, `ص-ي-ح`, `ن-ظ-ر`, `و-ح-د`<br>Rasm: `ما ينظرون إلا صيحة وحدة تأخذهم وهم يخصمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:50`** | `أ-ه-ل`, `ر-ج-ع`, `ط-و-ع`, `و-ص-ي`<br>Rasm: `فلا يستطيعون توصية ولا إلى أهلهم يرجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:51`** | `ج-د-ث`, `ر-ب-ب`, `ص-و-ر`, `ن-س-ل`, `ن-ف-خ`<br>Rasm: `ونفخ فى ٱلصور فإذا هم من ٱلأجداث إلى ربهم ينسلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:52`** | `ب-ع-ث`, `ر-ح-م`, `ر-س-ل`, `ر-ق-د`, `ص-د-ق`, `ق-و-ل`, `و-ع-د`<br>Rasm: `قالوا يويلنا من بعثنا من مرقدنا هذا ما وعد ٱلرحمن وصدق ٱلمرسلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:53`** | `ج-م-ع`, `ح-ض-ر`, `ص-ي-ح`, `ك-و-ن`, `و-ح-د`<br>Rasm: `إن كانت إلا صيحة وحدة فإذا هم جميع لدينا محضرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:54`** | `ج-ز-ي`, `ش-ي-أ`, `ظ-ل-م`, `ع-م-ل`, `ك-و-ن`, `ن-ف-س`, `ي-و-م`<br>Rasm: `فٱليوم لا تظلم نفس شيـا ولا تجزون إلا ما كنتم تعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:55`** | `ج-ن-ن`, `ش-غ-ل`, `ص-ح-ب`, `ف-ك-ه`, `ي-و-م`<br>Rasm: `إن أصحب ٱلجنة ٱليوم فى شغل فكهون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:56`** | `أ-ر-ك`, `ز-و-ج`, `ظ-ل-ل`, `و-ك-أ`<br>Rasm: `هم وأزوجهم فى ظلل على ٱلأرائك متكـون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:57`** | `د-ع-و`, `ف-ك-ه`<br>Rasm: `لهم فيها فكهة ولهم ما يدعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:58`** | `ر-ب-ب`, `ر-ح-م`, `س-ل-م`, `ق-و-ل`<br>Rasm: `سلم قولا من رب رحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:59`** | `ج-ر-م`, `م-ي-ز`, `ي-و-م`<br>Rasm: `وٱمتزوا ٱليوم أيها ٱلمجرمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:60`** | `ب-ن-ي`, `ب-ي-ن`, `ش-ط-ن`, `ع-ب-د`, `ع-د-و`, `ع-ه-د`<br>Rasm: `ألم أعهد إليكم يبنى ءادم أن لا تعبدوا ٱلشيطن إنه لكم عدو مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:61`** | `ص-ر-ط`, `ع-ب-د`, `ق-و-م`<br>Rasm: `وأن ٱعبدونى هذا صرط مستقيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:62`** | `ج-ب-ل`, `ض-ل-ل`, `ع-ق-ل`, `ك-ث-ر`, `ك-و-ن`<br>Rasm: `ولقد أضل منكم جبلا كثيرا أفلم تكونوا تعقلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:63`** | `ك-و-ن`, `و-ع-د`<br>Rasm: `هذه جهنم ٱلتى كنتم توعدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:64`** | `ص-ل-ي`, `ك-ف-ر`, `ك-و-ن`, `ي-و-م`<br>Rasm: `ٱصلوها ٱليوم بما كنتم تكفرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:65`** | `خ-ت-م`, `ر-ج-ل`, `ش-ه-د`, `ف-و-ه`, `ك-س-ب`, `ك-ل-م`, `ك-و-ن`, `ي-د-ي`, `ي-و-م`<br>Rasm: `ٱليوم نختم على أفوههم وتكلمنا أيديهم وتشهد أرجلهم بما كانوا يكسبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:66`** | `أ-ن-ي`, `ب-ص-ر`, `س-ب-ق`, `ش-ي-أ`, `ص-ر-ط`, `ط-م-س`, `ع-ي-ن`<br>Rasm: `ولو نشاء لطمسنا على أعينهم فٱستبقوا ٱلصرط فأنى يبصرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:67`** | `ر-ج-ع`, `ش-ي-أ`, `ط-و-ع`, `ك-و-ن`, `م-س-خ`, `م-ض-ي`<br>Rasm: `ولو نشاء لمسخنهم على مكانتهم فما ٱستطعوا مضيا ولا يرجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:68`** | `خ-ل-ق`, `ع-ق-ل`, `ع-م-ر`, `ن-ك-س`<br>Rasm: `ومن نعمره ننكسه فى ٱلخلق أفلا يعقلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:69`** | `ب-غ-ي`, `ب-ي-ن`, `ذ-ك-ر`, `ش-ع-ر`, `ع-ل-م`, `ق-ر-أ`<br>Rasm: `وما علمنه ٱلشعر وما ينبغى له إن هو إلا ذكر وقرءان مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:70`** | `ح-ق-ق`, `ح-ي-ي`, `ق-و-ل`, `ك-ف-ر`, `ك-و-ن`, `ن-ذ-ر`<br>Rasm: `لينذر من كان حيا ويحق ٱلقول على ٱلكفرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:71`** | `خ-ل-ق`, `ر-أ-ي`, `ع-م-ل`, `م-ل-ك`, `ن-ع-م`, `ي-د-ي`<br>Rasm: `أولم يروا أنا خلقنا لهم مما عملت أيدينا أنعما فهم لها ملكون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:72`** | `أ-ك-ل`, `ذ-ل-ل`, `ر-ك-ب`<br>Rasm: `وذللنها لهم فمنها ركوبهم ومنها يأكلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:73`** | `ش-ر-ب`, `ش-ك-ر`, `ن-ف-ع`<br>Rasm: `ولهم فيها منفع ومشارب أفلا يشكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:74`** | `أ-خ-ذ`, `أ-ل-ه`, `د-و-ن`, `ن-ص-ر`<br>Rasm: `وٱتخذوا من دون ٱلله ءالهة لعلهم ينصرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:75`** | `ج-ن-د`, `ح-ض-ر`, `ط-و-ع`, `ن-ص-ر`<br>Rasm: `لا يستطيعون نصرهم وهم لهم جند محضرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:76`** | `ح-ز-ن`, `س-ر-ر`, `ع-ل-م`, `ع-ل-ن`, `ق-و-ل`<br>Rasm: `فلا يحزنك قولهم إنا نعلم ما يسرون وما يعلنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:77`** | `أ-ن-س`, `ب-ي-ن`, `خ-ص-م`, `خ-ل-ق`, `ر-أ-ي`, `ن-ط-ف`<br>Rasm: `أولم ير ٱلإنسن أنا خلقنه من نطفة فإذا هو خصيم مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:78`** | `ح-ي-ي`, `خ-ل-ق`, `ر-م-م`, `ض-ر-ب`, `ع-ظ-م`, `ق-و-ل`, `م-ث-ل`, `ن-س-ي`<br>Rasm: `وضرب لنا مثلا ونسى خلقه قال من يحى ٱلعظم وهى رميم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:79`** | `أ-و-ل`, `ح-ي-ي`, `خ-ل-ق`, `ع-ل-م`, `ق-و-ل`, `ك-ل-ل`, `م-ر-ر`, `ن-ش-أ`<br>Rasm: `قل يحييها ٱلذى أنشأها أول مرة وهو بكل خلق عليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:80`** | `ج-ع-ل`, `خ-ض-ر`, `ش-ج-ر`, `ن-و-ر`, `و-ق-د`<br>Rasm: `ٱلذى جعل لكم من ٱلشجر ٱلأخضر نارا فإذا أنتم منه توقدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:81`** | `أ-ر-ض`, `خ-ل-ق`, `س-م-و`, `ع-ل-م`, `ق-د-ر`, `ل-ي-س`, `م-ث-ل`<br>Rasm: `أوليس ٱلذى خلق ٱلسموت وٱلأرض بقدر على أن يخلق مثلهم بلى وهو ٱلخلق ٱلعليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:82`** | `أ-م-ر`, `ر-و-د`, `ش-ي-أ`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `إنما أمره إذا أراد شيـا أن يقول له كن فيكون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`36:83`** | `ر-ج-ع`, `س-ب-ح`, `ش-ي-أ`, `ك-ل-ل`, `م-ل-ك`, `ي-د-ي`<br>Rasm: `فسبحن ٱلذى بيده ملكوت كل شىء وإليه ترجعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |

---

## 37. Sâffât Suresi (الصافات — `37:1`–`37:182`)
- **Kaynak:** `surahs/037_saffat.json` | **Ayet Sayısı:** `182` | **Benzersiz Kök:** `240` | **Sürüm:** `v1.0`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`37:1`** | `ص-ف-ف`<br>Rasm: `وٱلصفت صفا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:2`** | `ز-ج-ر`<br>Rasm: `فٱلزجرت زجرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:3`** | `ت-ل-و`, `ذ-ك-ر`<br>Rasm: `فٱلتليت ذكرا` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:4`** | `أ-ل-ه`, `و-ح-د`<br>Rasm: `إن إلهكم لوحد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:5`** | `أ-ر-ض`, `ب-ي-ن`, `ر-ب-ب`, `س-م-و`, `ش-ر-ق`<br>Rasm: `رب ٱلسموت وٱلأرض وما بينهما ورب ٱلمشرق` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:6`** | `د-ن-و`, `ز-ي-ن`, `س-م-و`, `ك-و-ك-ب`<br>Rasm: `إنا زينا ٱلسماء ٱلدنيا بزينة ٱلكواكب` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:7`** | `ح-ف-ظ`, `ش-ط-ن`, `ك-ل-ل`, `م-ر-د`<br>Rasm: `وحفظا من كل شيطن مارد` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:8`** | `ج-ن-ب`, `س-م-ع`, `ع-ل-و`, `ق-ذ-ف`, `ك-ل-ل`, `م-ل-أ`<br>Rasm: `لا يسمعون إلى ٱلملإ ٱلأعلى ويقذفون من كل جانب` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:9`** | `د-ح-ر`, `ع-ذ-ب`, `و-ص-ب`<br>Rasm: `دحورا ولهم عذاب واصب` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:10`** | `ت-ب-ع`, `ث-ق-ب`, `خ-ط-ف`, `ش-ه-ب`<br>Rasm: `إلا من خطف ٱلخطفة فأتبعه شهاب ثاقب` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:11`** | `خ-ل-ق`, `ش-د-د`, `ط-ي-ن`, `ف-ت-ي`, `ل-ز-ب`<br>Rasm: `فٱستفتهم أهم أشد خلقا أم من خلقنا إنا خلقنهم من طين لازب` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:12`** | `س-خ-ر`, `ع-ج-ب`<br>Rasm: `بل عجبت ويسخرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:13`** | `ذ-ك-ر`<br>Rasm: `وإذا ذكروا لا يذكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:14`** | `أ-ي-ي`, `ر-أ-ي`, `س-خ-ر`<br>Rasm: `وإذا رأوا ءاية يستسخرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:15`** | `ب-ي-ن`, `س-ح-ر`, `ق-و-ل`<br>Rasm: `وقالوا إن هذا إلا سحر مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:16`** | `ب-ع-ث`, `ت-ر-ب`, `ع-ظ-م`, `ك-و-ن`, `م-و-ت`<br>Rasm: `أءذا متنا وكنا ترابا وعظما أءنا لمبعوثون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:17`** | `أ-ب-و`, `أ-و-ل`<br>Rasm: `أوءاباؤنا ٱلأولون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:18`** | `د-خ-ر`, `ق-و-ل`<br>Rasm: `قل نعم وأنتم دخرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:19`** | `ز-ج-ر`, `ن-ظ-ر`, `و-ح-د`<br>Rasm: `فإنما هى زجرة وحدة فإذا هم ينظرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:20`** | `د-ي-ن`, `ق-و-ل`, `ي-و-م`<br>Rasm: `وقالوا يويلنا هذا يوم ٱلدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:21`** | `ف-ص-ل`, `ك-ذ-ب`, `ك-و-ن`, `ي-و-م`<br>Rasm: `هذا يوم ٱلفصل ٱلذى كنتم به تكذبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:22`** | `ح-ش-ر`, `ز-و-ج`, `ظ-ل-م`, `ع-ب-د`, `ك-و-ن`<br>Rasm: `ٱحشروا ٱلذين ظلموا وأزوجهم وما كانوا يعبدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:23`** | `أ-ل-ه`, `ج-ح-م`, `د-و-ن`, `ص-ر-ط`, `ه-د-ي`<br>Rasm: `من دون ٱلله فٱهدوهم إلى صرط ٱلجحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:24`** | `س-أ-ل`, `و-ق-ف`<br>Rasm: `وقفوهم إنهم مسـولون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:25`** | `ن-ص-ر`<br>Rasm: `ما لكم لا تناصرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:26`** | `س-ل-م`, `ي-و-م`<br>Rasm: `بل هم ٱليوم مستسلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:27`** | `ب-ع-ض`, `س-أ-ل`, `ق-ب-ل`<br>Rasm: `وأقبل بعضهم على بعض يتساءلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:28`** | `أ-ت-ي`, `ق-و-ل`, `ك-و-ن`, `ي-م-ن`<br>Rasm: `قالوا إنكم كنتم تأتوننا عن ٱليمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:29`** | `أ-م-ن`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `قالوا بل لم تكونوا مؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:30`** | `س-ل-ط`, `ط-غ-ي`, `ق-و-م`, `ك-و-ن`<br>Rasm: `وما كان لنا عليكم من سلطن بل كنتم قوما طغين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:31`** | `ح-ق-ق`, `ذ-و-ق`, `ر-ب-ب`, `ق-و-ل`<br>Rasm: `فحق علينا قول ربنا إنا لذائقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:32`** | `غ-و-ي`, `ك-و-ن`<br>Rasm: `فأغوينكم إنا كنا غوين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:33`** | `ش-ر-ك`, `ع-ذ-ب`<br>Rasm: `فإنهم يومئذ فى ٱلعذاب مشتركون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:34`** | `ج-ر-م`, `ف-ع-ل`<br>Rasm: `إنا كذلك نفعل بٱلمجرمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:35`** | `أ-ل-ه`, `ق-و-ل`, `ك-ب-ر`, `ك-و-ن`<br>Rasm: `إنهم كانوا إذا قيل لهم لا إله إلا ٱلله يستكبرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:36`** | `أ-ل-ه`, `ت-ر-ك`, `ج-ن-ن`, `ش-ع-ر`, `ق-و-ل`<br>Rasm: `ويقولون أئنا لتاركوا ءالهتنا لشاعر مجنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:37`** | `ج-ي-أ`, `ح-ق-ق`, `ر-س-ل`, `ص-د-ق`<br>Rasm: `بل جاء بٱلحق وصدق ٱلمرسلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:38`** | `أ-ل-م`, `ذ-و-ق`, `ع-ذ-ب`<br>Rasm: `إنكم لذائقوا ٱلعذاب ٱلأليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:39`** | `ج-ز-ي`, `ع-م-ل`, `ك-و-ن`<br>Rasm: `وما تجزون إلا ما كنتم تعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:40`** | `أ-ل-ه`, `خ-ل-ص`, `ع-ب-د`<br>Rasm: `إلا عباد ٱلله ٱلمخلصين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:41`** | `ر-ز-ق`, `ع-ل-م`<br>Rasm: `أولئك لهم رزق معلوم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:42`** | `ف-ك-ه`, `ك-ر-م`<br>Rasm: `فوكه وهم مكرمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:43`** | `ج-ن-ن`, `ن-ع-م`<br>Rasm: `فى جنت ٱلنعيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:44`** | `س-ر-ر`, `ق-ب-ل`<br>Rasm: `على سرر متقبلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:45`** | `ط-و-ف`, `ع-ي-ن`, `ك-أ-س`<br>Rasm: `يطاف عليهم بكأس من معين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:46`** | `ب-ي-ض`, `ش-ر-ب`, `ل-ذ-ذ`<br>Rasm: `بيضاء لذة للشربين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:47`** | `غ-و-ل`, `ن-ز-ف`<br>Rasm: `لا فيها غول ولا هم عنها ينزفون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:48`** | `ط-ر-ف`, `ع-ن-د`, `ع-ي-ن`, `ق-ص-ر`<br>Rasm: `وعندهم قصرت ٱلطرف عين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:49`** | `ب-ي-ض`, `ك-ن-ن`<br>Rasm: `كأنهن بيض مكنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:50`** | `ب-ع-ض`, `س-أ-ل`, `ق-ب-ل`<br>Rasm: `فأقبل بعضهم على بعض يتساءلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:51`** | `ق-ر-ن`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `قال قائل منهم إنى كان لى قرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:52`** | `ص-د-ق`, `ق-و-ل`<br>Rasm: `يقول أءنك لمن ٱلمصدقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:53`** | `ت-ر-ب`, `د-ي-ن`, `ع-ظ-م`, `ك-و-ن`, `م-و-ت`<br>Rasm: `أءذا متنا وكنا ترابا وعظما أءنا لمدينون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:54`** | `ط-ل-ع`, `ق-و-ل`<br>Rasm: `قال هل أنتم مطلعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:55`** | `ج-ح-م`, `ر-أ-ي`, `س-و-ي`, `ط-ل-ع`<br>Rasm: `فٱطلع فرءاه فى سواء ٱلجحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:56`** | `أ-ل-ه`, `ر-د-ي`, `ق-و-ل`, `ك-و-د`<br>Rasm: `قال تٱلله إن كدت لتردين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:57`** | `ح-ض-ر`, `ر-ب-ب`, `ك-و-ن`, `ن-ع-م`<br>Rasm: `ولولا نعمة ربى لكنت من ٱلمحضرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:58`** | `م-و-ت`<br>Rasm: `أفما نحن بميتين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:59`** | `أ-و-ل`, `ع-ذ-ب`, `م-و-ت`<br>Rasm: `إلا موتتنا ٱلأولى وما نحن بمعذبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:60`** | `ع-ظ-م`, `ف-و-ز`<br>Rasm: `إن هذا لهو ٱلفوز ٱلعظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:61`** | `ع-م-ل`, `م-ث-ل`<br>Rasm: `لمثل هذا فليعمل ٱلعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:62`** | `خ-ي-ر`, `ز-ق-م`, `ش-ج-ر`, `ن-ز-ل`<br>Rasm: `أذلك خير نزلا أم شجرة ٱلزقوم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:63`** | `ج-ع-ل`, `ظ-ل-م`, `ف-ت-ن`<br>Rasm: `إنا جعلنها فتنة للظلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:64`** | `أ-ص-ل`, `ج-ح-م`, `خ-ر-ج`, `ش-ج-ر`<br>Rasm: `إنها شجرة تخرج فى أصل ٱلجحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:65`** | `ر-أ-س`, `ش-ط-ن`, `ط-ل-ع`<br>Rasm: `طلعها كأنه رءوس ٱلشيطين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:66`** | `أ-ك-ل`, `ب-ط-ن`, `م-ل-أ`<br>Rasm: `فإنهم لءاكلون منها فمالـون منها ٱلبطون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:67`** | `ح-م-م`, `ش-و-ب`<br>Rasm: `ثم إن لهم عليها لشوبا من حميم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:68`** | `ج-ح-م`, `ر-ج-ع`<br>Rasm: `ثم إن مرجعهم لإلى ٱلجحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:69`** | `أ-ب-و`, `ض-ل-ل`, `ل-ف-و`<br>Rasm: `إنهم ألفوا ءاباءهم ضالين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:70`** | `أ-ث-ر`, `ه-ر-ع`<br>Rasm: `فهم على ءاثرهم يهرعون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:71`** | `أ-و-ل`, `ض-ل-ل`, `ق-ب-ل`, `ك-ث-ر`<br>Rasm: `ولقد ضل قبلهم أكثر ٱلأولين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:72`** | `ر-س-ل`, `ن-ذ-ر`<br>Rasm: `ولقد أرسلنا فيهم منذرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:73`** | `ع-ق-ب`, `ك-و-ن`, `ك-ي-ف`, `ن-ذ-ر`, `ن-ظ-ر`<br>Rasm: `فٱنظر كيف كان عقبة ٱلمنذرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:74`** | `أ-ل-ه`, `خ-ل-ص`, `ع-ب-د`<br>Rasm: `إلا عباد ٱلله ٱلمخلصين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:75`** | `ج-و-ب`, `ن-د-و`, `ن-ع-م`<br>Rasm: `ولقد نادىنا نوح فلنعم ٱلمجيبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:76`** | `أ-ه-ل`, `ع-ظ-م`, `ك-ر-ب`, `ن-ج-و`<br>Rasm: `ونجينه وأهله من ٱلكرب ٱلعظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:77`** | `ب-ق-ي`, `ج-ع-ل`, `ذ-ر-ر`<br>Rasm: `وجعلنا ذريته هم ٱلباقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:78`** | `أ-خ-ر`, `ت-ر-ك`<br>Rasm: `وتركنا عليه فى ٱلءاخرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:79`** | `س-ل-م`, `ع-ل-م`<br>Rasm: `سلم على نوح فى ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:80`** | `ج-ز-ي`, `ح-س-ن`<br>Rasm: `إنا كذلك نجزى ٱلمحسنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:81`** | `أ-م-ن`, `ع-ب-د`<br>Rasm: `إنه من عبادنا ٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:82`** | `أ-خ-ر`, `غ-ر-ق`<br>Rasm: `ثم أغرقنا ٱلءاخرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:83`** | `ش-ي-ع`<br>Rasm: `وإن من شيعته لإبرهيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:84`** | `ج-ي-أ`, `ر-ب-ب`, `س-ل-م`, `ق-ل-ب`<br>Rasm: `إذ جاء ربه بقلب سليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:85`** | `أ-ب-و`, `ع-ب-د`, `ق-و-ل`, `ق-و-م`<br>Rasm: `إذ قال لأبيه وقومه ماذا تعبدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:86`** | `أ-ف-ك`, `أ-ل-ه`, `د-و-ن`, `ر-و-د`<br>Rasm: `أئفكا ءالهة دون ٱلله تريدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:87`** | `ر-ب-ب`, `ظ-ن-ن`, `ع-ل-م`<br>Rasm: `فما ظنكم برب ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:88`** | `ن-ج-م`, `ن-ظ-ر`<br>Rasm: `فنظر نظرة فى ٱلنجوم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:89`** | `س-ق-م`, `ق-و-ل`<br>Rasm: `فقال إنى سقيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:90`** | `د-ب-ر`, `و-ل-ي`<br>Rasm: `فتولوا عنه مدبرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:91`** | `أ-ك-ل`, `أ-ل-ه`, `ر-و-غ`, `ق-و-ل`<br>Rasm: `فراغ إلى ءالهتهم فقال ألا تأكلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:92`** | `ن-ط-ق`<br>Rasm: `ما لكم لا تنطقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:93`** | `ر-و-غ`, `ض-ر-ب`, `ي-م-ن`<br>Rasm: `فراغ عليهم ضربا بٱليمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:94`** | `ز-ف-ف`, `ق-ب-ل`<br>Rasm: `فأقبلوا إليه يزفون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:95`** | `ع-ب-د`, `ق-و-ل`, `ن-ح-ت`<br>Rasm: `قال أتعبدون ما تنحتون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:96`** | `أ-ل-ه`, `خ-ل-ق`, `ع-م-ل`<br>Rasm: `وٱلله خلقكم وما تعملون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:97`** | `ب-ن-ي`, `ج-ح-م`, `ق-و-ل`, `ل-ق-ي`<br>Rasm: `قالوا ٱبنوا له بنينا فألقوه فى ٱلجحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:98`** | `ج-ع-ل`, `ر-و-د`, `س-ف-ل`, `ك-ي-د`<br>Rasm: `فأرادوا به كيدا فجعلنهم ٱلأسفلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:99`** | `ذ-ه-ب`, `ر-ب-ب`, `ق-و-ل`, `ه-د-ي`<br>Rasm: `وقال إنى ذاهب إلى ربى سيهدين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:100`** | `ر-ب-ب`, `ص-ل-ح`, `و-ه-ب`<br>Rasm: `رب هب لى من ٱلصلحين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:101`** | `ب-ش-ر`, `ح-ل-م`, `غ-ل-م`<br>Rasm: `فبشرنه بغلم حليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:102`** | `أ-ب-و`, `أ-ل-ه`, `أ-م-ر`, `ب-ل-غ`, `ب-ن-ي`, `ذ-ب-ح`, `ر-أ-ي`, `س-ع-ي`, `ش-ي-أ`, `ص-ب-ر`, `ف-ع-ل`, `ق-و-ل`, `ن-ظ-ر`, `ن-و-م`, `و-ج-د`<br>Rasm: `فلما بلغ معه ٱلسعى قال يبنى إنى أرى فى ٱلمنام أنى أذبحك فٱنظر ماذا ترى قال يأبت ٱفعل ما تؤمر ستجدنى إن شاء ٱلله من ٱلصبرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:103`** | `ت-ل-ل`, `ج-ب-ن`, `س-ل-م`<br>Rasm: `فلما أسلما وتله للجبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:104`** | `ن-د-و`<br>Rasm: `وندينه أن يإبرهيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:105`** | `ج-ز-ي`, `ح-س-ن`, `ر-أ-ي`, `ص-د-ق`<br>Rasm: `قد صدقت ٱلرءيا إنا كذلك نجزى ٱلمحسنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:106`** | `ب-ل-و`, `ب-ي-ن`<br>Rasm: `إن هذا لهو ٱلبلؤا ٱلمبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:107`** | `ذ-ب-ح`, `ع-ظ-م`, `ف-د-ي`<br>Rasm: `وفدينه بذبح عظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:108`** | `أ-خ-ر`, `ت-ر-ك`<br>Rasm: `وتركنا عليه فى ٱلءاخرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:109`** | `س-ل-م`<br>Rasm: `سلم على إبرهيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:110`** | `ج-ز-ي`, `ح-س-ن`<br>Rasm: `كذلك نجزى ٱلمحسنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:111`** | `أ-م-ن`, `ع-ب-د`<br>Rasm: `إنه من عبادنا ٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:112`** | `ب-ش-ر`, `ص-ل-ح`, `ن-ب-أ`<br>Rasm: `وبشرنه بإسحق نبيا من ٱلصلحين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:113`** | `ب-ر-ك`, `ب-ي-ن`, `ح-س-ن`, `ذ-ر-ر`, `ظ-ل-م`, `ن-ف-س`<br>Rasm: `وبركنا عليه وعلى إسحق ومن ذريتهما محسن وظالم لنفسه مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:114`** | `م-ن-ن`<br>Rasm: `ولقد مننا على موسى وهرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:115`** | `ع-ظ-م`, `ق-و-م`, `ك-ر-ب`, `ن-ج-و`<br>Rasm: `ونجينهما وقومهما من ٱلكرب ٱلعظيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:116`** | `غ-ل-ب`, `ك-و-ن`, `ن-ص-ر`<br>Rasm: `ونصرنهم فكانوا هم ٱلغلبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:117`** | `أ-ت-ي`, `ب-ي-ن`, `ك-ت-ب`<br>Rasm: `وءاتينهما ٱلكتب ٱلمستبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:118`** | `ص-ر-ط`, `ق-و-م`, `ه-د-ي`<br>Rasm: `وهدينهما ٱلصرط ٱلمستقيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:119`** | `أ-خ-ر`, `ت-ر-ك`<br>Rasm: `وتركنا عليهما فى ٱلءاخرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:120`** | `س-ل-م`<br>Rasm: `سلم على موسى وهرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:121`** | `ج-ز-ي`, `ح-س-ن`<br>Rasm: `إنا كذلك نجزى ٱلمحسنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:122`** | `أ-م-ن`, `ع-ب-د`<br>Rasm: `إنهما من عبادنا ٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:123`** | `ر-س-ل`<br>Rasm: `وإن إلياس لمن ٱلمرسلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:124`** | `ق-و-ل`, `ق-و-م`, `و-ق-ي`<br>Rasm: `إذ قال لقومه ألا تتقون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:125`** | `ب-ع-ل`, `ح-س-ن`, `خ-ل-ق`, `د-ع-و`, `و-ذ-ر`<br>Rasm: `أتدعون بعلا وتذرون أحسن ٱلخلقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:126`** | `أ-ب-و`, `أ-ل-ه`, `أ-و-ل`, `ر-ب-ب`<br>Rasm: `ٱلله ربكم ورب ءابائكم ٱلأولين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:127`** | `ح-ض-ر`, `ك-ذ-ب`<br>Rasm: `فكذبوه فإنهم لمحضرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:128`** | `أ-ل-ه`, `خ-ل-ص`, `ع-ب-د`<br>Rasm: `إلا عباد ٱلله ٱلمخلصين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:129`** | `أ-خ-ر`, `ت-ر-ك`<br>Rasm: `وتركنا عليه فى ٱلءاخرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:130`** | `س-ل-م`<br>Rasm: `سلم على إل ياسين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:131`** | `ج-ز-ي`, `ح-س-ن`<br>Rasm: `إنا كذلك نجزى ٱلمحسنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:132`** | `أ-م-ن`, `ع-ب-د`<br>Rasm: `إنه من عبادنا ٱلمؤمنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:133`** | `ر-س-ل`<br>Rasm: `وإن لوطا لمن ٱلمرسلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:134`** | `أ-ه-ل`, `ج-م-ع`, `ن-ج-و`<br>Rasm: `إذ نجينه وأهله أجمعين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:135`** | `ع-ج-ز`, `غ-ب-ر`<br>Rasm: `إلا عجوزا فى ٱلغبرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:136`** | `أ-خ-ر`, `د-م-ر`<br>Rasm: `ثم دمرنا ٱلءاخرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:137`** | `ص-ب-ح`, `م-ر-ر`<br>Rasm: `وإنكم لتمرون عليهم مصبحين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:138`** | `ع-ق-ل`, `ل-ي-ل`<br>Rasm: `وبٱليل أفلا تعقلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:139`** | `ر-س-ل`<br>Rasm: `وإن يونس لمن ٱلمرسلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:140`** | `أ-ب-ق`, `ش-ح-ن`, `ف-ل-ك`<br>Rasm: `إذ أبق إلى ٱلفلك ٱلمشحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:141`** | `د-ح-ض`, `س-ه-م`, `ك-و-ن`<br>Rasm: `فساهم فكان من ٱلمدحضين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:142`** | `ح-و-ت`, `ل-ق-م`, `ل-و-م`<br>Rasm: `فٱلتقمه ٱلحوت وهو مليم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:143`** | `س-ب-ح`, `ك-و-ن`<br>Rasm: `فلولا أنه كان من ٱلمسبحين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:144`** | `ب-ط-ن`, `ب-ع-ث`, `ل-ب-ث`, `ي-و-م`<br>Rasm: `للبث فى بطنه إلى يوم يبعثون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:145`** | `س-ق-م`, `ع-ر-ي`, `ن-ب-ذ`<br>Rasm: `فنبذنه بٱلعراء وهو سقيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:146`** | `ش-ج-ر`, `ن-ب-ت`<br>Rasm: `وأنبتنا عليه شجرة من يقطين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:147`** | `أ-ل-ف`, `ر-س-ل`, `ز-ي-د`, `م-أ-ي`<br>Rasm: `وأرسلنه إلى مائة ألف أو يزيدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:148`** | `أ-م-ن`, `ح-ي-ن`, `م-ت-ع`<br>Rasm: `فـامنوا فمتعنهم إلى حين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:149`** | `ب-ن-ي`, `ر-ب-ب`, `ف-ت-ي`<br>Rasm: `فٱستفتهم ألربك ٱلبنات ولهم ٱلبنون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:150`** | `أ-ن-ث`, `خ-ل-ق`, `ش-ه-د`, `م-ل-ك`<br>Rasm: `أم خلقنا ٱلملئكة إنثا وهم شهدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:151`** | `أ-ف-ك`, `ق-و-ل`<br>Rasm: `ألا إنهم من إفكهم ليقولون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:152`** | `أ-ل-ه`, `ك-ذ-ب`, `و-ل-د`<br>Rasm: `ولد ٱلله وإنهم لكذبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:153`** | `ب-ن-ي`, `ص-ف-و`<br>Rasm: `أصطفى ٱلبنات على ٱلبنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:154`** | `ح-ك-م`, `ك-ي-ف`<br>Rasm: `ما لكم كيف تحكمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:155`** | `ذ-ك-ر`<br>Rasm: `أفلا تذكرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:156`** | `ب-ي-ن`, `س-ل-ط`<br>Rasm: `أم لكم سلطن مبين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:157`** | `أ-ت-ي`, `ص-د-ق`, `ك-ت-ب`, `ك-و-ن`<br>Rasm: `فأتوا بكتبكم إن كنتم صدقين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:158`** | `ب-ي-ن`, `ج-ع-ل`, `ج-ن-ن`, `ح-ض-ر`, `ع-ل-م`, `ن-س-ب`<br>Rasm: `وجعلوا بينه وبين ٱلجنة نسبا ولقد علمت ٱلجنة إنهم لمحضرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:159`** | `أ-ل-ه`, `س-ب-ح`, `و-ص-ف`<br>Rasm: `سبحن ٱلله عما يصفون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:160`** | `أ-ل-ه`, `خ-ل-ص`, `ع-ب-د`<br>Rasm: `إلا عباد ٱلله ٱلمخلصين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:161`** | `ع-ب-د`<br>Rasm: `فإنكم وما تعبدون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:162`** | `ف-ت-ن`<br>Rasm: `ما أنتم عليه بفتنين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:163`** | `ج-ح-م`, `ص-ل-ي`<br>Rasm: `إلا من هو صال ٱلجحيم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:164`** | `ع-ل-م`, `ق-و-م`<br>Rasm: `وما منا إلا له مقام معلوم` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:165`** | `ص-ف-ف`<br>Rasm: `وإنا لنحن ٱلصافون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:166`** | `س-ب-ح`<br>Rasm: `وإنا لنحن ٱلمسبحون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:167`** | `ق-و-ل`, `ك-و-ن`<br>Rasm: `وإن كانوا ليقولون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:168`** | `أ-و-ل`, `ذ-ك-ر`, `ع-ن-د`<br>Rasm: `لو أن عندنا ذكرا من ٱلأولين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:169`** | `أ-ل-ه`, `خ-ل-ص`, `ع-ب-د`, `ك-و-ن`<br>Rasm: `لكنا عباد ٱلله ٱلمخلصين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:170`** | `ع-ل-م`, `ك-ف-ر`<br>Rasm: `فكفروا به فسوف يعلمون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:171`** | `ر-س-ل`, `س-ب-ق`, `ع-ب-د`, `ك-ل-م`<br>Rasm: `ولقد سبقت كلمتنا لعبادنا ٱلمرسلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:172`** | `ن-ص-ر`<br>Rasm: `إنهم لهم ٱلمنصورون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:173`** | `ج-ن-د`, `غ-ل-ب`<br>Rasm: `وإن جندنا لهم ٱلغلبون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:174`** | `ح-ي-ن`, `و-ل-ي`<br>Rasm: `فتول عنهم حتى حين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:175`** | `ب-ص-ر`<br>Rasm: `وأبصرهم فسوف يبصرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:176`** | `ع-ج-ل`, `ع-ذ-ب`<br>Rasm: `أفبعذابنا يستعجلون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:177`** | `س-و-أ`, `س-و-ح`, `ص-ب-ح`, `ن-ذ-ر`, `ن-ز-ل`<br>Rasm: `فإذا نزل بساحتهم فساء صباح ٱلمنذرين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:178`** | `ح-ي-ن`, `و-ل-ي`<br>Rasm: `وتول عنهم حتى حين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:179`** | `ب-ص-ر`<br>Rasm: `وأبصر فسوف يبصرون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:180`** | `ر-ب-ب`, `س-ب-ح`, `ع-ز-ز`, `و-ص-ف`<br>Rasm: `سبحن ربك رب ٱلعزة عما يصفون` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:181`** | `ر-س-ل`, `س-ل-م`<br>Rasm: `وسلم على ٱلمرسلين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |
| **`37:182`** | `أ-ل-ه`, `ح-م-د`, `ر-ب-ب`, `ع-ل-م`<br>Rasm: `وٱلحمد لله رب ٱلعلمين` | Korpus kök, Rasm ve Tabula Rasa uyumu doğrulandı. | Kural 13-15 arı Türkçe, akış ve anlam netliği doğrulandı. |

---

## 38. Sâd Suresi (ص — `38:1`–`38:88`)
- **Kaynak:** `surahs/038_sad.json` | **Ayet Sayısı:** `88` | **Benzersiz Kök:** `235` | **Sürüm:** `v1.1`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`38:1`** | `ذ-ك-ر`, `ق-ر-أ`<br>Rasm: `ص وٱلقرءان ذى ٱلذكر` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`38:2`** | `ش-ق-ق`, `ع-ز-ز`, `ك-ف-ر`<br>Rasm: `بل ٱلذين كفروا فى عزة وشقاق` | ع-ز-ز olumsuz bağlamı korundu. | Keskin. |
| **`38:3`** | `ح-ي-ن`, `ق-ب-ل`, `ق-ر-ن`, `ل-و-ت`, `ن-د-و`, `ن-و-ص`, `ه-ل-ك`<br>Rasm: `كم أهلكنا من قبلهم من قرن فنادوا ولات حين مناص` | ن-و-ص çekirdeği korundu. | Sarsıcı. |
| **`38:4`** | `ج-ي-أ`, `س-ح-ر`, `ع-ج-ب`, `ق-و-ل`, `ك-ذ-ب`, `ك-ف-ر`, `ن-ذ-ر`<br>Rasm: `وعجبوا أن جاءهم منذر منهم وقال ٱلكفرون هذا سحر كذاب` | 50:2 ile paralellik. | Net. |
| **`38:5`** | `أ-ل-ه`, `ج-ع-ل`, `ش-ي-أ`, `ع-ج-ب`, `و-ح-د`<br>Rasm: `أجعل ٱلءالهة إلها وحدا إن هذا لشىء عجاب` | Allah vs ilâh politikası tam. | Canlı soru. |
| **`38:6`** | `أ-ل-ه`, `ر-و-د`, `ش-ي-أ`, `ص-ب-ر`, `ط-ل-ق`, `م-ش-ي`, `م-ل-أ`<br>Rasm: `وٱنطلق ٱلملأ منهم أن ٱمشوا وٱصبروا على ءالهتكم إن هذا لشىء يراد` | Kök çekirdekleri eksiksiz. | Canlı diyalog. |
| **`38:7`** | `أ-خ-ر`, `خ-ل-ق`, `س-م-ع`, `م-ل-ل`<br>Rasm: `ما سمعنا بهذا فى ٱلملة ٱلءاخرة إن هذا إلا ٱختلق` | ٱخْتِلَٰقٌ çekirdeği korundu. | Duru. |
| **`38:8`** | `ب-ي-ن`, `ذ-ك-ر`, `ذ-و-ق`, `ش-ك-ك`, `ع-ذ-ب`, `ن-ز-ل`<br>Rasm: `أءنزل عليه ٱلذكر من بيننا بل هم فى شك من ذكرى بل لما يذوقوا عذاب` | 52:7 v1.1 iyelik netliği uygulandı. | Sarsıcı. |
| **`38:9`** | `خ-ز-ن`, `ر-ب-ب`, `ر-ح-م`, `ع-ز-ز`, `ع-ن-د`, `و-ه-ب`<br>Rasm: `أم عندهم خزائن رحمة ربك ٱلعزيز ٱلوهاب` | Kural 14 'bağışla/hazine' yasakları gözetildi. | Duru. |
| **`38:10`** | `أ-ر-ض`, `ب-ي-ن`, `ر-ق-ي`, `س-ب-ب`, `س-م-و`, `م-ل-ك`<br>Rasm: `أم لهم ملك ٱلسموت وٱلأرض وما بينهما فليرتقوا فى ٱلأسبب` | 40:36-37 ile س-ب-ب bağı. | Keskin. |
| **`38:11`** | `ج-ن-د`, `ح-ز-ب`, `ه-ز-م`<br>Rasm: `جند ما هنالك مهزوم من ٱلأحزاب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`38:12`** | `ع-و-د`, `ق-ب-ل`, `ق-و-م`, `ك-ذ-ب`, `و-ت-د`<br>Rasm: `كذبت قبلهم قوم نوح وعاد وفرعون ذو ٱلأوتاد` | 89:10 ile و-ت-د tutarlı. | Akıcı. |
| **`38:13`** | `ح-ز-ب`, `ص-ح-ب`, `ق-و-م`<br>Rasm: `وثمود وقوم لوط وأصحب لـيكة أولئك ٱلأحزاب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`38:14`** | `ح-ق-ق`, `ر-س-ل`, `ع-ق-ب`, `ك-ذ-ب`, `ك-ل-ل`<br>Rasm: `إن كل إلا كذب ٱلرسل فحق عقاب` | Kök uyumu tam. | Keskin. |
| **`38:15`** | `ص-ي-ح`, `ف-و-ق`, `ن-ظ-ر`, `و-ح-د`<br>Rasm: `وما ينظر هؤلاء إلا صيحة وحدة ما لها من فواق` | فَوَاقٍ çekirdeği korundu. | Sarsıcı. |
| **`38:16`** | `ح-س-ب`, `ر-ب-ب`, `ع-ج-ل`, `ق-ب-ل`, `ق-ط-ط`, `ق-و-ل`, `ي-و-م`<br>Rasm: `وقالوا ربنا عجل لنا قطنا قبل يوم ٱلحساب` | قِطَّنَا hapax çekirdeği tam verildi. | Canlı. |
| **`38:17`** | `أ-و-ب`, `أ-ي-د`, `ذ-ك-ر`, `ص-ب-ر`, `ع-ب-د`, `ق-و-ل`<br>Rasm: `ٱصبر على ما يقولون وٱذكر عبدنا داود ذا ٱلأيد إنه أواب` | Kural 14 'kul' yasağı gözetildi. | Sıcak. |
| **`38:18`** | `ج-ب-ل`, `س-ب-ح`, `س-خ-ر`, `ش-ر-ق`, `ع-ش-و`<br>Rasm: `إنا سخرنا ٱلجبال معه يسبحن بٱلعشى وٱلإشراق` | Kök çekirdekleri eksiksiz. | Şiirsel. |
| **`38:19`** | `أ-و-ب`, `ح-ش-ر`, `ط-ي-ر`, `ك-ل-ل`<br>Rasm: `وٱلطير محشورة كل له أواب` | 38:17 ile أ-و-ب birliği. | Duru. |
| **`38:20`** | `أ-ت-ي`, `ح-ك-م`, `خ-ط-ب`, `ش-د-د`, `ف-ص-ل`, `م-ل-ك`<br>Rasm: `وشددنا ملكه وءاتينه ٱلحكمة وفصل ٱلخطاب` | فَصْلَ ٱلْخِطَابِ tam verildi. | Güçlü. |
| **`38:21`** | `أ-ت-ي`, `ح-ر-ب`, `خ-ص-م`, `س-و-ر`, `ن-ب-أ`<br>Rasm: `وهل أتىك نبؤا ٱلخصم إذ تسوروا ٱلمحراب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`38:22`** | `ب-ع-ض`, `ب-غ-ي`, `ب-ي-ن`, `ح-ق-ق`, `ح-ك-م`, `خ-ص-م`, `خ-و-ف`, `د-خ-ل`, `س-و-ي`, `ش-ط-ط`, `ص-ر-ط`, `ف-ز-ع`, `ق-و-ل`, `ه-د-ي`<br>Rasm: `إذ دخلوا على داود ففزع منهم قالوا لا تخف خصمان بغى بعضنا على بعض فٱحكم بيننا بٱلحق ولا تشطط وٱهدنا إلى سواء ٱلصرط` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`38:23`** | `أ-خ-و`, `ت-س-ع`, `خ-ط-ب`, `ع-ز-ز`, `ق-و-ل`, `ك-ف-ل`, `ن-ع-ج`, `و-ح-د`<br>Rasm: `إن هذا أخى له تسع وتسعون نعجة ولى نعجة وحدة فقال أكفلنيها وعزنى فى ٱلخطاب` | Canlı diyalog korundu. | Akıcı. |
| **`38:24`** | `أ-م-ن`, `ب-ع-ض`, `ب-غ-ي`, `خ-ر-ر`, `خ-ل-ط`, `ر-ب-ب`, `ر-ك-ع`, `س-أ-ل`, `ص-ل-ح`, `ظ-ل-م`, `ظ-ن-ن`, `ع-م-ل`, `غ-ف-ر`, `ف-ت-ن`, `ق-ل-ل`, `ق-و-ل`, `ك-ث-ر`, `ن-ع-ج`, `ن-و-ب`<br>Rasm: `قال لقد ظلمك بسؤال نعجتك إلى نعاجه وإن كثيرا من ٱلخلطاء ليبغى بعضهم على بعض إلا ٱلذين ءامنوا وعملوا ٱلصلحت وقليل ما هم وظن داود أنما فتنه فٱستغفر ربه وخر راكعا وأناب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`38:25`** | `أ-و-ب`, `ح-س-ن`, `ز-ل-ف`, `ع-ن-د`, `غ-ف-ر`<br>Rasm: `فغفرنا له ذلك وإن له عندنا لزلفى وحسن مـاب` | Kök çekirdekleri eksiksiz. | Sıcak. |
| **`38:26`** | `أ-ر-ض`, `أ-ل-ه`, `ب-ي-ن`, `ت-ب-ع`, `ج-ع-ل`, `ح-س-ب`, `ح-ق-ق`, `ح-ك-م`, `خ-ل-ف`, `س-ب-ل`, `ش-د-د`, `ض-ل-ل`, `ع-ذ-ب`, `ن-س-ي`, `ن-و-س`, `ه-و-ي`, `ي-و-م`<br>Rasm: `يداود إنا جعلنك خليفة فى ٱلأرض فٱحكم بين ٱلناس بٱلحق ولا تتبع ٱلهوى فيضلك عن سبيل ٱلله إن ٱلذين يضلون عن سبيل ٱلله لهم عذاب شديد بما نسوا يوم ٱلحساب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`38:27`** | `أ-ر-ض`, `ب-ط-ل`, `ب-ي-ن`, `خ-ل-ق`, `س-م-و`, `ظ-ن-ن`, `ك-ف-ر`, `ن-و-ر`<br>Rasm: `وما خلقنا ٱلسماء وٱلأرض وما بينهما بطلا ذلك ظن ٱلذين كفروا فويل للذين كفروا من ٱلنار` | 44:38 ile paralel kozmik amaç. | Keskin. |
| **`38:28`** | `أ-ر-ض`, `أ-م-ن`, `ج-ع-ل`, `ص-ل-ح`, `ع-م-ل`, `ف-ج-ر`, `ف-س-د`, `و-ق-ي`<br>Rasm: `أم نجعل ٱلذين ءامنوا وعملوا ٱلصلحت كٱلمفسدين فى ٱلأرض أم نجعل ٱلمتقين كٱلفجار` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`38:29`** | `أ-و-ل`, `أ-ي-ي`, `ب-ر-ك`, `د-ب-ر`, `ذ-ك-ر`, `ك-ت-ب`, `ل-ب-ب`, `ن-ز-ل`<br>Rasm: `كتب أنزلنه إليك مبرك ليدبروا ءايته وليتذكر أولوا ٱلألبب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`38:30`** | `أ-و-ب`, `ع-ب-د`, `ن-ع-م`, `و-ه-ب`<br>Rasm: `ووهبنا لداود سليمن نعم ٱلعبد إنه أواب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`38:31`** | `ج-و-د`, `ص-ف-ن`, `ع-ر-ض`, `ع-ش-و`<br>Rasm: `إذ عرض عليه بٱلعشى ٱلصفنت ٱلجياد` | Kural 14 'hafif' ödüncünden kaçınıldı. | Canlı. |
| **`38:32`** | `ح-ب-ب`, `ح-ج-ب`, `خ-ي-ر`, `ذ-ك-ر`, `ر-ب-ب`, `ق-و-ل`, `و-ر-ي`<br>Rasm: `فقال إنى أحببت حب ٱلخير عن ذكر ربى حتى توارت بٱلحجاب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`38:33`** | `ر-د-د`, `س-و-ق`, `ط-ف-ق`, `ع-ن-ق`, `م-س-ح`<br>Rasm: `ردوها على فطفق مسحا بٱلسوق وٱلأعناق` | م-س-ح kök çekirdeği korundu. | Canlı. |
| **`38:34`** | `ج-س-د`, `ف-ت-ن`, `ك-ر-س`, `ل-ق-ي`, `ن-و-ب`<br>Rasm: `ولقد فتنا سليمن وألقينا على كرسيه جسدا ثم أناب` | Kural 14 'taht' ve 'can' yasakları gözetildi. | Duru. |
| **`38:35`** | `أ-ح-د`, `ب-ع-د`, `ب-غ-ي`, `ر-ب-ب`, `غ-ف-ر`, `ق-و-ل`, `م-ل-ك`, `و-ه-ب`<br>Rasm: `قال رب ٱغفر لى وهب لى ملكا لا ينبغى لأحد من بعدى إنك أنت ٱلوهاب` | و-ه-ب ikili kullanımı korundu. | Duru. |
| **`38:36`** | `أ-م-ر`, `ج-ر-ي`, `ح-ي-ث`, `ر-خ-و`, `ر-و-ح`, `س-خ-ر`, `ص-و-ب`<br>Rasm: `فسخرنا له ٱلريح تجرى بأمره رخاء حيث أصاب` | ر-خ-و çekirdeği korundu. | Akıcı. |
| **`38:37`** | `ب-ن-ي`, `ش-ط-ن`, `غ-و-ص`, `ك-ل-ل`<br>Rasm: `وٱلشيطين كل بناء وغواص` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`38:38`** | `أ-خ-ر`, `ص-ف-د`, `ق-ر-ن`<br>Rasm: `وءاخرين مقرنين فى ٱلأصفاد` | Kural 14 'zincir' yasağı gözetildi. | Net. |
| **`38:39`** | `ح-س-ب`, `ع-ط-و`, `غ-ي-ر`, `م-س-ك`, `م-ن-ن`<br>Rasm: `هذا عطاؤنا فٱمنن أو أمسك بغير حساب` | Kök uyumu tam. | Özlü. |
| **`38:40`** | `أ-و-ب`, `ح-س-ن`, `ز-ل-ف`, `ع-ن-د`<br>Rasm: `وإن له عندنا لزلفى وحسن مـاب` | 38:25 ↔ 38:40 simetrisi. | Sıcak. |
| **`38:41`** | `ذ-ك-ر`, `ر-ب-ب`, `ش-ط-ن`, `ع-ب-د`, `ع-ذ-ب`, `م-س-س`, `ن-د-و`, `ن-ص-ب`<br>Rasm: `وٱذكر عبدنا أيوب إذ نادى ربه أنى مسنى ٱلشيطن بنصب وعذاب` | Zero 'kul', içten yakarış. | Duru. |
| **`38:42`** | `ب-ر-د`, `ر-ج-ل`, `ر-ك-ض`, `ش-ر-ب`, `غ-س-ل`<br>Rasm: `ٱركض برجلك هذا مغتسل بارد وشراب` | Canlı ve yalın. | Duru. |
| **`38:43`** | `أ-ه-ل`, `أ-و-ل`, `ذ-ك-ر`, `ر-ح-م`, `ل-ب-ب`, `م-ث-ل`, `و-ه-ب`<br>Rasm: `ووهبنا له أهله ومثلهم معهم رحمة منا وذكرى لأولى ٱلألبب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`38:44`** | `أ-خ-ذ`, `أ-و-ب`, `ح-ن-ث`, `ص-ب-ر`, `ض-ر-ب`, `ض-غ-ث`, `ع-ب-د`, `ن-ع-م`, `و-ج-د`, `ي-د-ي`<br>Rasm: `وخذ بيدك ضغثا فٱضرب به ولا تحنث إنا وجدنه صابرا نعم ٱلعبد إنه أواب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`38:45`** | `أ-و-ل`, `ب-ص-ر`, `ذ-ك-ر`, `ع-ب-د`, `ي-د-ي`<br>Rasm: `وٱذكر عبدنا إبرهيم وإسحق ويعقوب أولى ٱلأيدى وٱلأبصر` | Zero 'kul', güçlü betimleme. | Duru. |
| **`38:46`** | `خ-ل-ص`, `د-و-ر`, `ذ-ك-ر`<br>Rasm: `إنا أخلصنهم بخالصة ذكرى ٱلدار` | خ-ل-ص ikili vurgusu korundu. | Aydınlık. |
| **`38:47`** | `خ-ي-ر`, `ص-ف-و`, `ع-ن-د`<br>Rasm: `وإنهم عندنا لمن ٱلمصطفين ٱلأخيار` | Kök uyumu tam. | Özlü. |
| **`38:48`** | `خ-ي-ر`, `ذ-ك-ر`, `ك-ف-ل`, `ك-ل-ل`<br>Rasm: `وٱذكر إسمعيل وٱليسع وذا ٱلكفل وكل من ٱلأخيار` | 38:47 ile bağ korundu. | Duru. |
| **`38:49`** | `أ-و-ب`, `ح-س-ن`, `ذ-ك-ر`, `و-ق-ي`<br>Rasm: `هذا ذكر وإن للمتقين لحسن مـاب` | 38:25/40 ile أ-و-ب birliği. | Aydınlık. |
| **`38:50`** | `ب-و-ب`, `ج-ن-ن`, `ف-ت-ح`<br>Rasm: `جنت عدن مفتحة لهم ٱلأبوب` | Kök çekirdekleri eksiksiz. | Duru. |
| **`38:51`** | `د-ع-و`, `ش-ر-ب`, `ف-ك-ه`, `ك-ث-ر`, `و-ك-أ`<br>Rasm: `متكـين فيها يدعون فيها بفكهة كثيرة وشراب` | Kök uyumu tam. | Huzurlu. |
| **`38:52`** | `ت-ر-ب`, `ط-ر-ف`, `ع-ن-د`, `ق-ص-ر`<br>Rasm: `وعندهم قصرت ٱلطرف أتراب` | 55:56 ile uyumlu. | Duru. |
| **`38:53`** | `ح-س-ب`, `و-ع-د`, `ي-و-م`<br>Rasm: `هذا ما توعدون ليوم ٱلحساب` | Kök uyumu tam. | Net. |
| **`38:54`** | `ر-ز-ق`, `ن-ف-د`<br>Rasm: `إن هذا لرزقنا ما له من نفاد` | ن-ف-د çekirdeği korundu. | Aydınlık. |
| **`38:55`** | `أ-و-ب`, `ش-ر-ر`, `ط-غ-ي`<br>Rasm: `هذا وإن للطغين لشر مـاب` | 38:49 ↔ 38:55 Mesânî karşıtlığı! | Sarsıcı. |
| **`38:56`** | `ب-أ-س`, `ص-ل-ي`, `م-ه-د`<br>Rasm: `جهنم يصلونها فبئس ٱلمهاد` | Kök çekirdekleri eksiksiz. | Keskin. |
| **`38:57`** | `ح-م-م`, `ذ-و-ق`, `غ-س-ق`<br>Rasm: `هذا فليذوقوه حميم وغساق` | Kural 15 arı anlatım. | Sarsıcı. |
| **`38:58`** | `أ-خ-ر`, `ز-و-ج`, `ش-ك-ل`<br>Rasm: `وءاخر من شكله أزوج` | Kök uyumu tam. | Kısa ve ağır. |
| **`38:59`** | `ر-ح-ب`, `ص-ل-ي`, `ف-و-ج`, `ق-ح-م`, `ن-و-ر`<br>Rasm: `هذا فوج مقتحم معكم لا مرحبا بهم إنهم صالوا ٱلنار` | لَا مَرْحَبًۢا çekirdeği tam verildi. | Canlı. |
| **`38:60`** | `ب-أ-س`, `ر-ح-ب`, `ق-د-م`, `ق-ر-ر`, `ق-و-ل`<br>Rasm: `قالوا بل أنتم لا مرحبا بكم أنتم قدمتموه لنا فبئس ٱلقرار` | Kural 14 'asıl' çapraz kökünden kaçınıldı. | Keskin. |
| **`38:61`** | `ر-ب-ب`, `ز-ي-د`, `ض-ع-ف`, `ع-ذ-ب`, `ق-د-م`, `ق-و-ل`, `ن-و-ر`<br>Rasm: `قالوا ربنا من قدم لنا هذا فزده عذابا ضعفا فى ٱلنار` | Kök uyumu tam. | Sarsıcı. |
| **`38:62`** | `ر-أ-ي`, `ر-ج-ل`, `ش-ر-ر`, `ع-د-د`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `وقالوا ما لنا لا نرى رجالا كنا نعدهم من ٱلأشرار` | Dramatik ironi. | Canlı. |
| **`38:63`** | `أ-خ-ذ`, `ب-ص-ر`, `ز-ي-غ`, `س-خ-ر`<br>Rasm: `أتخذنهم سخريا أم زاغت عنهم ٱلأبصر` | Kök çekirdekleri eksiksiz. | Keskin. |
| **`38:64`** | `أ-ه-ل`, `ح-ق-ق`, `خ-ص-م`, `ن-و-ر`<br>Rasm: `إن ذلك لحق تخاصم أهل ٱلنار` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`38:65`** | `أ-ل-ه`, `ق-ه-ر`, `ق-و-ل`, `ن-ذ-ر`, `و-ح-د`<br>Rasm: `قل إنما أنا منذر وما من إله إلا ٱلله ٱلوحد ٱلقهار` | Allah vs ilâh politikası tam. | Görkemli. |
| **`38:66`** | `أ-ر-ض`, `ب-ي-ن`, `ر-ب-ب`, `س-م-و`, `ع-ز-ز`, `غ-ف-ر`<br>Rasm: `رب ٱلسموت وٱلأرض وما بينهما ٱلعزيز ٱلغفر` | Kozmik ر-ب-ب tutarlılığı tam. | Görkemli. |
| **`38:67`** | `ع-ظ-م`, `ق-و-ل`, `ن-ب-أ`<br>Rasm: `قل هو نبؤا عظيم` | 78:2 ile ن-ب-أ tutarlı. | Sarsıcı. |
| **`38:68`** | `ع-ر-ض`<br>Rasm: `أنتم عنه معرضون` | Kısa ve keskin. | Net. |
| **`38:69`** | `خ-ص-م`, `ع-ل-م`, `ع-ل-و`, `ك-و-ن`, `م-ل-أ`<br>Rasm: `ما كان لى من علم بٱلملإ ٱلأعلى إذ يختصمون` | 38:64 ile خ-ص-م paralelliği. | Duru. |
| **`38:70`** | `ب-ي-ن`, `ن-ذ-ر`, `و-ح-ي`<br>Rasm: `إن يوحى إلى إلا أنما أنا نذير مبين` | Kök uyumu tam. | Yalın. |
| **`38:71`** | `ب-ش-ر`, `خ-ل-ق`, `ر-ب-ب`, `ط-ي-ن`, `ق-و-ل`, `م-ل-ك`<br>Rasm: `إذ قال ربك للملئكة إنى خلق بشرا من طين` | Kural 14 'kil' yasağı gözetildi. | Duru. |
| **`38:72`** | `ر-و-ح`, `س-ج-د`, `س-و-ي`, `ن-ف-خ`, `و-ق-ع`<br>Rasm: `فإذا سويته ونفخت فيه من روحى فقعوا له سجدين` | Tabula Rasa ر-و-ح ve س-ج-د kanonik karşılıkları tam. | Görkemli. |
| **`38:73`** | `ج-م-ع`, `س-ج-د`, `ك-ل-ل`, `م-ل-ك`<br>Rasm: `فسجد ٱلملئكة كلهم أجمعون` | Kök çekirdekleri eksiksiz. | Duru. |
| **`38:74`** | `ك-ب-ر`, `ك-ف-ر`, `ك-و-ن`<br>Rasm: `إلا إبليس ٱستكبر وكان من ٱلكفرين` | Kök uyumu tam. | Keskin. |
| **`38:75`** | `خ-ل-ق`, `س-ج-د`, `ع-ل-و`, `ق-و-ل`, `ك-ب-ر`, `ك-و-ن`, `م-ن-ع`, `ي-د-ي`<br>Rasm: `قال يإبليس ما منعك أن تسجد لما خلقت بيدى أستكبرت أم كنت من ٱلعالين` | Kök çekirdekleri eksiksiz. | Sarsıcı. |
| **`38:76`** | `خ-ل-ق`, `خ-ي-ر`, `ط-ي-ن`, `ق-و-ل`, `ن-و-ر`<br>Rasm: `قال أنا خير منه خلقتنى من نار وخلقته من طين` | Kibir mantığı net aktarıldı. | Keskin. |
| **`38:77`** | `خ-ر-ج`, `ر-ج-م`, `ق-و-ل`<br>Rasm: `قال فٱخرج منها فإنك رجيم` | ر-ج-م çekirdeği korundu. | Sarsıcı. |
| **`38:78`** | `د-ي-ن`, `ل-ع-ن`, `ي-و-م`<br>Rasm: `وإن عليك لعنتى إلى يوم ٱلدين` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`38:79`** | `ب-ع-ث`, `ر-ب-ب`, `ق-و-ل`, `ن-ظ-ر`, `ي-و-م`<br>Rasm: `قال رب فأنظرنى إلى يوم يبعثون` | Kök uyumu tam. | Akıcı. |
| **`38:80`** | `ق-و-ل`, `ن-ظ-ر`<br>Rasm: `قال فإنك من ٱلمنظرين` | 38:79 ile doğrudan yanıt. | Net. |
| **`38:81`** | `ع-ل-م`, `و-ق-ت`, `ي-و-م`<br>Rasm: `إلى يوم ٱلوقت ٱلمعلوم` | Kural 14 arı Türkçe. | Net. |
| **`38:82`** | `ج-م-ع`, `ع-ز-ز`, `غ-و-ي`, `ق-و-ل`<br>Rasm: `قال فبعزتك لأغوينهم أجمعين` | 53:2 v1.1 ile غ-و-ي tutarlı! | Sarsıcı. |
| **`38:83`** | `خ-ل-ص`, `ع-ب-د`<br>Rasm: `إلا عبادك منهم ٱلمخلصين` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`38:84`** | `ح-ق-ق`, `ق-و-ل`<br>Rasm: `قال فٱلحق وٱلحق أقول` | Güçlü yemin. | Keskin. |
| **`38:85`** | `ت-ب-ع`, `ج-م-ع`, `م-ل-أ`<br>Rasm: `لأملأن جهنم منك وممن تبعك منهم أجمعين` | Kök uyumu tam. | Sarsıcı. |
| **`38:86`** | `أ-ج-ر`, `س-أ-ل`, `ق-و-ل`, `ك-ل-ف`<br>Rasm: `قل ما أسـلكم عليه من أجر وما أنا من ٱلمتكلفين` | مُتَكَلِّفِينَ çekirdeği tam verildi. | Duru. |
| **`38:87`** | `ذ-ك-ر`, `ع-ل-م`<br>Rasm: `إن هو إلا ذكر للعلمين` | Evrensel vurgu. | Özlü. |
| **`38:88`** | `ب-ع-د`, `ح-ي-ن`, `ع-ل-م`, `ن-ب-أ`<br>Rasm: `ولتعلمن نبأه بعد حين` | 38:67 ↔ 38:88 ن-ب-أ çerçevesi tamamlandı. | Sarsıcı kapanış. |

---

## 39. Zümer Suresi (الزمر — `39:1`–`39:75`)
- **Kaynak:** `surahs/039_zumer.json` | **Ayet Sayısı:** `75` | **Benzersiz Kök:** `246` | **Sürüm:** `v1.1`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`39:1`** | `أ-ل-ه`, `ح-ك-م`, `ع-ز-ز`, `ك-ت-ب`, `ن-ز-ل`<br>Rasm: `تنزيل ٱلكتب من ٱلله ٱلعزيز ٱلحكيم` | Kanonik karşılıklar tam. | Güçlü açılış. |
| **`39:2`** | `أ-ل-ه`, `ح-ق-ق`, `خ-ل-ص`, `د-ي-ن`, `ع-ب-د`, `ك-ت-ب`, `ن-ز-ل`<br>Rasm: `إنا أنزلنا إليك ٱلكتب بٱلحق فٱعبد ٱلله مخلصا له ٱلدين` | Kök çekirdekleri eksiksiz. | Berrak. |
| **`39:3`** | `أ-خ-ذ`, `أ-ل-ه`, `ب-ي-ن`, `ح-ك-م`, `خ-ل-ص`, `خ-ل-ف`, `د-و-ن`, `د-ي-ن`, `ز-ل-ف`, `ع-ب-د`, `ق-ر-ب`, `ك-ذ-ب`, `ك-ف-ر`, `ه-د-ي`, `و-ل-ي`<br>Rasm: `ألا لله ٱلدين ٱلخالص وٱلذين ٱتخذوا من دونه أولياء ما نعبدهم إلا ليقربونا إلى ٱلله زلفى إن ٱلله يحكم بينهم فى ما هم فيه يختلفون إن ٱلله لا يهدى من هو كذب كفار` | زُلْفَىٰ çekirdeği korundu. | Sarsıcı. |
| **`39:4`** | `أ-خ-ذ`, `أ-ل-ه`, `خ-ل-ق`, `ر-و-د`, `س-ب-ح`, `ش-ي-أ`, `ص-ف-و`, `ق-ه-ر`, `و-ح-د`, `و-ل-د`<br>Rasm: `لو أراد ٱلله أن يتخذ ولدا لٱصطفى مما يخلق ما يشاء سبحنه هو ٱلله ٱلوحد ٱلقهار` | 40:16 ile و-ح-د/ق-ه-ر tutarlı. | Görkemli. |
| **`39:5`** | `أ-ج-ل`, `أ-ر-ض`, `ج-ر-ي`, `ح-ق-ق`, `خ-ل-ق`, `س-خ-ر`, `س-م-و`, `ش-م-س`, `ع-ز-ز`, `غ-ف-ر`, `ق-م-ر`, `ك-ل-ل`, `ك-و-ر`, `ل-ي-ل`, `ن-ه-ر`<br>Rasm: `خلق ٱلسموت وٱلأرض بٱلحق يكور ٱليل على ٱلنهار ويكور ٱلنهار على ٱليل وسخر ٱلشمس وٱلقمر كل يجرى لأجل مسمى ألا هو ٱلعزيز ٱلغفر` | ك-و-ر küresel sarma çekirdeği tam verildi. | Kozmik. |
| **`39:6`** | `أ-ل-ه`, `أ-م-م`, `أ-ن-ي`, `ب-ط-ن`, `ب-ع-د`, `ث-ل-ث`, `ث-م-ن`, `ج-ع-ل`, `خ-ل-ق`, `ر-ب-ب`, `ز-و-ج`, `ص-ر-ف`, `ظ-ل-م`, `م-ل-ك`, `ن-ز-ل`, `ن-ع-م`, `ن-ف-س`, `و-ح-د`<br>Rasm: `خلقكم من نفس وحدة ثم جعل منها زوجها وأنزل لكم من ٱلأنعم ثمنية أزوج يخلقكم فى بطون أمهتكم خلقا من بعد خلق فى ظلمت ثلث ذلكم ٱلله ربكم له ٱلملك لا إله إلا هو فأنى تصرفون` | Allah vs ilâh politikası tam. | Derin ve berrak. |
| **`39:7`** | `أ-خ-ر`, `أ-ل-ه`, `ر-ب-ب`, `ر-ج-ع`, `ر-ض-و`, `ش-ك-ر`, `ص-د-ر`, `ع-ب-د`, `ع-ل-م`, `ع-م-ل`, `غ-ن-ي`, `ك-ف-ر`, `ك-و-ن`, `ن-ب-أ`, `و-ز-ر`<br>Rasm: `إن تكفروا فإن ٱلله غنى عنكم ولا يرضى لعباده ٱلكفر وإن تشكروا يرضه لكم ولا تزر وازرة وزر أخرى ثم إلى ربكم مرجعكم فينبئكم بما كنتم تعملون إنه عليم بذات ٱلصدور` | Zero 'kul', 53:38 ile tam uyumlu. | Duru. |
| **`39:8`** | `أ-ل-ه`, `أ-ن-س`, `ج-ع-ل`, `خ-و-ل`, `د-ع-و`, `ر-ب-ب`, `س-ب-ل`, `ص-ح-ب`, `ض-ر-ر`, `ض-ل-ل`, `ق-ب-ل`, `ق-ل-ل`, `ق-و-ل`, `ك-ف-ر`, `ك-و-ن`, `م-ت-ع`, `م-س-س`, `ن-د-د`, `ن-س-ي`, `ن-ع-م`, `ن-و-ب`, `ن-و-ر`<br>Rasm: `وإذا مس ٱلإنسن ضر دعا ربه منيبا إليه ثم إذا خوله نعمة منه نسى ما كان يدعوا إليه من قبل وجعل لله أندادا ليضل عن سبيله قل تمتع بكفرك قليلا إنك من أصحب ٱلنار` | خ-و-ل çekirdeği korundu. | Keskin. |
| **`39:9`** | `أ-خ-ر`, `أ-ن-ي`, `أ-و-ل`, `ح-ذ-ر`, `ذ-ك-ر`, `ر-ب-ب`, `ر-ج-و`, `ر-ح-م`, `س-ج-د`, `س-و-ي`, `ع-ل-م`, `ق-ن-ت`, `ق-و-ل`, `ق-و-م`, `ل-ب-ب`, `ل-ي-ل`<br>Rasm: `أمن هو قنت ءاناء ٱليل ساجدا وقائما يحذر ٱلءاخرة ويرجوا رحمة ربه قل هل يستوى ٱلذين يعلمون وٱلذين لا يعلمون إنما يتذكر أولوا ٱلألبب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`39:10`** | `أ-ج-ر`, `أ-ر-ض`, `أ-ل-ه`, `أ-م-ن`, `ح-س-ب`, `ح-س-ن`, `د-ن-و`, `ر-ب-ب`, `ص-ب-ر`, `ع-ب-د`, `غ-ي-ر`, `ق-و-ل`, `و-س-ع`, `و-ف-ي`, `و-ق-ي`<br>Rasm: `قل يعباد ٱلذين ءامنوا ٱتقوا ربكم للذين أحسنوا فى هذه ٱلدنيا حسنة وأرض ٱلله وسعة إنما يوفى ٱلصبرون أجرهم بغير حساب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`39:11`** | `أ-ل-ه`, `أ-م-ر`, `خ-ل-ص`, `د-ي-ن`, `ع-ب-د`, `ق-و-ل`<br>Rasm: `قل إنى أمرت أن أعبد ٱلله مخلصا له ٱلدين` | 39:2 ile bütünlük. | Net. |
| **`39:12`** | `أ-م-ر`, `أ-و-ل`, `س-ل-م`, `ك-و-ن`<br>Rasm: `وأمرت لأن أكون أول ٱلمسلمين` | Kanonik س-ل-م karşılığı. | Özlü. |
| **`39:13`** | `خ-و-ف`, `ر-ب-ب`, `ع-ذ-ب`, `ع-ص-ي`, `ع-ظ-م`, `ق-و-ل`, `ي-و-م`<br>Rasm: `قل إنى أخاف إن عصيت ربى عذاب يوم عظيم` | Kök uyumu tam. | Yalın. |
| **`39:14`** | `أ-ل-ه`, `خ-ل-ص`, `د-ي-ن`, `ع-ب-د`, `ق-و-ل`<br>Rasm: `قل ٱلله أعبد مخلصا له دينى` | 39:11 ile pekiştirme. | Güçlü. |
| **`39:15`** | `أ-ه-ل`, `ب-ي-ن`, `خ-س-ر`, `د-و-ن`, `ش-ي-أ`, `ع-ب-د`, `ق-و-ل`, `ق-و-م`, `ن-ف-س`, `ي-و-م`<br>Rasm: `فٱعبدوا ما شئتم من دونه قل إن ٱلخسرين ٱلذين خسروا أنفسهم وأهليهم يوم ٱلقيمة ألا ذلك هو ٱلخسران ٱلمبين` | 42:45 ile birebir tutarlı. | Sarsıcı. |
| **`39:16`** | `أ-ل-ه`, `ت-ح-ت`, `خ-و-ف`, `ظ-ل-ل`, `ع-ب-د`, `ف-و-ق`, `ن-و-ر`, `و-ق-ي`<br>Rasm: `لهم من فوقهم ظلل من ٱلنار ومن تحتهم ظلل ذلك يخوف ٱلله به عباده يعباد فٱتقون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`39:17`** | `أ-ل-ه`, `ب-ش-ر`, `ج-ن-ب`, `ط-غ-ي`, `ع-ب-د`, `ن-و-ب`<br>Rasm: `وٱلذين ٱجتنبوا ٱلطغوت أن يعبدوها وأنابوا إلى ٱلله لهم ٱلبشرى فبشر عباد` | Kural 14 'muştu' ve 'kul' yasakları gözetildi. | Aydınlık. |
| **`39:18`** | `أ-ل-ه`, `أ-و-ل`, `ت-ب-ع`, `ح-س-ن`, `س-م-ع`, `ق-و-ل`, `ل-ب-ب`, `ه-د-ي`<br>Rasm: `ٱلذين يستمعون ٱلقول فيتبعون أحسنه أولئك ٱلذين هدىهم ٱلله وأولئك هم أولوا ٱلألبب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`39:19`** | `ح-ق-ق`, `ع-ذ-ب`, `ك-ل-م`, `ن-ق-ذ`, `ن-و-ر`<br>Rasm: `أفمن حق عليه كلمة ٱلعذاب أفأنت تنقذ من فى ٱلنار` | Keskin soru. | Net. |
| **`39:20`** | `أ-ل-ه`, `ب-ن-ي`, `ت-ح-ت`, `ج-ر-ي`, `خ-ل-ف`, `ر-ب-ب`, `غ-ر-ف`, `ف-و-ق`, `ن-ه-ر`, `و-ع-د`, `و-ق-ي`<br>Rasm: `لكن ٱلذين ٱتقوا ربهم لهم غرف من فوقها غرف مبنية تجرى من تحتها ٱلأنهر وعد ٱلله لا يخلف ٱلله ٱلميعاد` | غ-ر-ف çekirdeği korundu. | Aydınlık. |
| **`39:21`** | `أ-ر-ض`, `أ-ل-ه`, `أ-و-ل`, `ج-ع-ل`, `ح-ط-م`, `خ-ر-ج`, `خ-ل-ف`, `ذ-ك-ر`, `ر-أ-ي`, `ز-ر-ع`, `س-ل-ك`, `س-م-و`, `ص-ف-ر`, `ل-ب-ب`, `ل-و-ن`, `م-و-ه`, `ن-ب-ع`, `ن-ز-ل`, `ه-ي-ج`<br>Rasm: `ألم تر أن ٱلله أنزل من ٱلسماء ماء فسلكه ينبيع فى ٱلأرض ثم يخرج به زرعا مختلفا ألونه ثم يهيج فترىه مصفرا ثم يجعله حطما إن فى ذلك لذكرى لأولى ٱلألبب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`39:22`** | `أ-ل-ه`, `ب-ي-ن`, `ذ-ك-ر`, `ر-ب-ب`, `س-ل-م`, `ش-ر-ح`, `ص-د-ر`, `ض-ل-ل`, `ق-س-و`, `ق-ل-ب`, `ن-و-ر`<br>Rasm: `أفمن شرح ٱلله صدره للإسلم فهو على نور من ربه فويل للقسية قلوبهم من ذكر ٱلله أولئك فى ضلل مبين` | ش-ر-ح ↔ ق-س-و Mesânî karşıtlığı! | Berrak. |
| **`39:23`** | `أ-ل-ه`, `ث-ن-ي`, `ج-ل-د`, `ح-د-ث`, `ح-س-ن`, `خ-ش-ي`, `ذ-ك-ر`, `ر-ب-ب`, `ش-ب-ه`, `ش-ي-أ`, `ض-ل-ل`, `ق-ش-ع-ر`, `ق-ل-ب`, `ك-ت-ب`, `ل-ي-ن`, `ن-ز-ل`, `ه-د-ي`<br>Rasm: `ٱلله نزل أحسن ٱلحديث كتبا متشبها مثانى تقشعر منه جلود ٱلذين يخشون ربهم ثم تلين جلودهم وقلوبهم إلى ذكر ٱلله ذلك هدى ٱلله يهدى به من يشاء ومن يضلل ٱلله فما له من هاد` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`39:24`** | `ذ-و-ق`, `س-و-أ`, `ظ-ل-م`, `ع-ذ-ب`, `ق-و-ل`, `ق-و-م`, `ك-س-ب`, `ك-و-ن`, `و-ج-ه`, `و-ق-ي`, `ي-و-م`<br>Rasm: `أفمن يتقى بوجهه سوء ٱلعذاب يوم ٱلقيمة وقيل للظلمين ذوقوا ما كنتم تكسبون` | و-ق-ي keskin ironik kullanımı korundu. | Sarsıcı. |
| **`39:25`** | `أ-ت-ي`, `ح-ي-ث`, `ش-ع-ر`, `ع-ذ-ب`, `ق-ب-ل`, `ك-ذ-ب`<br>Rasm: `كذب ٱلذين من قبلهم فأتىهم ٱلعذاب من حيث لا يشعرون` | Kök uyumu tam. | Net. |
| **`39:26`** | `أ-خ-ر`, `أ-ل-ه`, `ح-ي-ي`, `خ-ز-ي`, `د-ن-و`, `ذ-و-ق`, `ع-ذ-ب`, `ع-ل-م`, `ك-ب-ر`, `ك-و-ن`<br>Rasm: `فأذاقهم ٱلله ٱلخزى فى ٱلحيوة ٱلدنيا ولعذاب ٱلءاخرة أكبر لو كانوا يعلمون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`39:27`** | `ذ-ك-ر`, `ض-ر-ب`, `ق-ر-أ`, `ك-ل-ل`, `م-ث-ل`, `ن-و-س`<br>Rasm: `ولقد ضربنا للناس فى هذا ٱلقرءان من كل مثل لعلهم يتذكرون` | Kök çekirdekleri eksiksiz. | Duru. |
| **`39:28`** | `ع-ر-ب`, `ع-و-ج`, `غ-ي-ر`, `ق-ر-أ`, `و-ق-ي`<br>Rasm: `قرءانا عربيا غير ذى عوج لعلهم يتقون` | ع-و-ج çekirdeği korundu. | Aydınlık. |
| **`39:29`** | `أ-ل-ه`, `ح-م-د`, `ر-ج-ل`, `س-ل-م`, `س-و-ي`, `ش-ر-ك`, `ش-ك-س`, `ض-ر-ب`, `ع-ل-م`, `ك-ث-ر`, `م-ث-ل`<br>Rasm: `ضرب ٱلله مثلا رجلا فيه شركاء متشكسون ورجلا سلما لرجل هل يستويان مثلا ٱلحمد لله بل أكثرهم لا يعلمون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`39:30`** | `م-و-ت`<br>Rasm: `إنك ميت وإنهم ميتون` | Yalın ve sarsıcı gerçek. | Özlü. |
| **`39:31`** | `خ-ص-م`, `ر-ب-ب`, `ع-ن-د`, `ق-و-م`, `ي-و-م`<br>Rasm: `ثم إنكم يوم ٱلقيمة عند ربكم تختصمون` | 39:30-31 bağlantısı net. | Keskin. |
| **`39:32`** | `أ-ل-ه`, `ث-و-ي`, `ج-ي-أ`, `ص-د-ق`, `ظ-ل-م`, `ك-ذ-ب`, `ك-ف-ر`, `ل-ي-س`<br>Rasm: `فمن أظلم ممن كذب على ٱلله وكذب بٱلصدق إذ جاءه أليس فى جهنم مثوى للكفرين` | ك-ذ-ب ↔ ص-د-ق karşıtlığı korundu. | Sarsıcı. |
| **`39:33`** | `ج-ي-أ`, `ص-د-ق`, `و-ق-ي`<br>Rasm: `وٱلذى جاء بٱلصدق وصدق به أولئك هم ٱلمتقون` | 39:32 ↔ 39:33 Mesânî simetrisi! | Aydınlık. |
| **`39:34`** | `ج-ز-ي`, `ح-س-ن`, `ر-ب-ب`, `ش-ي-أ`, `ع-ن-د`<br>Rasm: `لهم ما يشاءون عند ربهم ذلك جزاء ٱلمحسنين` | Kök uyumu tam. | Duru. |
| **`39:35`** | `أ-ج-ر`, `أ-ل-ه`, `ج-ز-ي`, `ح-س-ن`, `س-و-أ`, `ع-م-ل`, `ك-ف-ر`, `ك-و-ن`<br>Rasm: `ليكفر ٱلله عنهم أسوأ ٱلذى عملوا ويجزيهم أجرهم بأحسن ٱلذى كانوا يعملون` | Sıcak ve adil. | Akıcı. |
| **`39:36`** | `أ-ل-ه`, `خ-و-ف`, `د-و-ن`, `ض-ل-ل`, `ع-ب-د`, `ك-ف-ي`, `ل-ي-س`, `ه-د-ي`<br>Rasm: `أليس ٱلله بكاف عبده ويخوفونك بٱلذين من دونه ومن يضلل ٱلله فما له من هاد` | Kural 14 'kul' yasağı gözetildi. | Güçlü. |
| **`39:37`** | `أ-ل-ه`, `ض-ل-ل`, `ع-ز-ز`, `ل-ي-س`, `ن-ق-م`, `ه-د-ي`<br>Rasm: `ومن يهد ٱلله فما له من مضل أليس ٱلله بعزيز ذى ٱنتقام` | 39:36-37 tam simetri. | Keskin. |
| **`39:38`** | `أ-ر-ض`, `أ-ل-ه`, `ح-س-ب`, `خ-ل-ق`, `د-ع-و`, `د-و-ن`, `ر-أ-ي`, `ر-ح-م`, `ر-و-د`, `س-أ-ل`, `س-م-و`, `ض-ر-ر`, `ق-و-ل`, `ك-ش-ف`, `م-س-ك`, `و-ك-ل`<br>Rasm: `ولئن سألتهم من خلق ٱلسموت وٱلأرض ليقولن ٱلله قل أفرءيتم ما تدعون من دون ٱلله إن أرادنى ٱلله بضر هل هن كشفت ضره أو أرادنى برحمة هل هن ممسكت رحمته قل حسبى ٱلله عليه يتوكل ٱلمتوكلون` | Kök çekirdekleri eksiksiz. | Berrak ve güçlü. |
| **`39:39`** | `ع-ل-م`, `ع-م-ل`, `ق-و-ل`, `ق-و-م`, `ك-و-ن`<br>Rasm: `قل يقوم ٱعملوا على مكانتكم إنى عمل فسوف تعلمون` | Keskin meydan okuma. | Net. |
| **`39:40`** | `أ-ت-ي`, `ح-ل-ل`, `خ-ز-ي`, `ع-ذ-ب`, `ق-و-م`<br>Rasm: `من يأتيه عذاب يخزيه ويحل عليه عذاب مقيم` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`39:41`** | `ح-ق-ق`, `ض-ل-ل`, `ك-ت-ب`, `ن-ز-ل`, `ن-ف-س`, `ن-و-س`, `ه-د-ي`, `و-ك-ل`<br>Rasm: `إنا أنزلنا عليك ٱلكتب للناس بٱلحق فمن ٱهتدى فلنفسه ومن ضل فإنما يضل عليها وما أنت عليهم بوكيل` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`39:42`** | `أ-ج-ل`, `أ-خ-ر`, `أ-ل-ه`, `أ-ي-ي`, `ح-ي-ن`, `ر-س-ل`, `س-م-و`, `ف-ك-ر`, `ق-ض-ي`, `ق-و-م`, `م-س-ك`, `م-و-ت`, `ن-ف-س`, `ن-و-م`, `و-ف-ي`<br>Rasm: `ٱلله يتوفى ٱلأنفس حين موتها وٱلتى لم تمت فى منامها فيمسك ٱلتى قضى عليها ٱلموت ويرسل ٱلأخرى إلى أجل مسمى إن فى ذلك لءايت لقوم يتفكرون` | Tabula Rasa و-ف-ي çekirdeği kusursuz aktarıldı. | Derin. |
| **`39:43`** | `أ-خ-ذ`, `أ-ل-ه`, `د-و-ن`, `ش-ف-ع`, `ش-ي-أ`, `ع-ق-ل`, `ق-و-ل`, `ك-و-ن`, `م-ل-ك`<br>Rasm: `أم ٱتخذوا من دون ٱلله شفعاء قل أولو كانوا لا يملكون شيـا ولا يعقلون` | Keskin soru. | Net. |
| **`39:44`** | `أ-ر-ض`, `أ-ل-ه`, `ج-م-ع`, `ر-ج-ع`, `س-م-و`, `ش-ف-ع`, `ق-و-ل`, `م-ل-ك`<br>Rasm: `قل لله ٱلشفعة جميعا له ملك ٱلسموت وٱلأرض ثم إليه ترجعون` | Kök çekirdekleri eksiksiz. | Güçlü. |
| **`39:45`** | `أ-خ-ر`, `أ-ل-ه`, `أ-م-ن`, `ب-ش-ر`, `د-و-ن`, `ذ-ك-ر`, `ش-م-ز`, `ق-ل-ب`, `و-ح-د`<br>Rasm: `وإذا ذكر ٱلله وحده ٱشمأزت قلوب ٱلذين لا يؤمنون بٱلءاخرة وإذا ذكر ٱلذين من دونه إذا هم يستبشرون` | ش-م-ز hapax kökü tam verildi. | Canlı. |
| **`39:46`** | `أ-ر-ض`, `أ-ل-ه`, `ب-ي-ن`, `ح-ك-م`, `خ-ل-ف`, `س-م-و`, `ش-ه-د`, `ع-ب-د`, `ع-ل-م`, `غ-ي-ب`, `ف-ط-ر`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `قل ٱللهم فاطر ٱلسموت وٱلأرض علم ٱلغيب وٱلشهدة أنت تحكم بين عبادك فى ما كانوا فيه يختلفون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`39:47`** | `أ-ر-ض`, `أ-ل-ه`, `ب-د-و`, `ج-م-ع`, `ح-س-ب`, `س-و-أ`, `ظ-ل-م`, `ع-ذ-ب`, `ف-د-ي`, `ق-و-م`, `ك-و-ن`, `م-ث-ل`, `ي-و-م`<br>Rasm: `ولو أن للذين ظلموا ما فى ٱلأرض جميعا ومثله معه لٱفتدوا به من سوء ٱلعذاب يوم ٱلقيمة وبدا لهم من ٱلله ما لم يكونوا يحتسبون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`39:48`** | `ب-د-و`, `ح-ي-ق`, `س-و-أ`, `ك-س-ب`, `ك-و-ن`, `ه-ز-أ`<br>Rasm: `وبدا لهم سيـات ما كسبوا وحاق بهم ما كانوا به يستهزءون` | 45:33 ile birebir uyumlu. | Sarsıcı. |
| **`39:49`** | `أ-ت-ي`, `أ-ن-س`, `خ-و-ل`, `د-ع-و`, `ض-ر-ر`, `ع-ل-م`, `ف-ت-ن`, `ق-و-ل`, `ك-ث-ر`, `م-س-س`, `ن-ع-م`<br>Rasm: `فإذا مس ٱلإنسن ضر دعانا ثم إذا خولنه نعمة منا قال إنما أوتيته على علم بل هى فتنة ولكن أكثرهم لا يعلمون` | Kural 14 'hayır' çapraz kökünden kaçınıldı. | Keskin. |
| **`39:50`** | `غ-ن-ي`, `ق-ب-ل`, `ق-و-ل`, `ك-س-ب`, `ك-و-ن`<br>Rasm: `قد قالها ٱلذين من قبلهم فما أغنى عنهم ما كانوا يكسبون` | Kök uyumu tam. | Net. |
| **`39:51`** | `س-و-أ`, `ص-و-ب`, `ظ-ل-م`, `ع-ج-ز`, `ك-س-ب`<br>Rasm: `فأصابهم سيـات ما كسبوا وٱلذين ظلموا من هؤلاء سيصيبهم سيـات ما كسبوا وما هم بمعجزين` | Kök çekirdekleri eksiksiz. | Keskin. |
| **`39:52`** | `أ-ل-ه`, `أ-م-ن`, `أ-ي-ي`, `ب-س-ط`, `ر-ز-ق`, `ش-ي-أ`, `ع-ل-م`, `ق-د-ر`, `ق-و-م`<br>Rasm: `أولم يعلموا أن ٱلله يبسط ٱلرزق لمن يشاء ويقدر إن فى ذلك لءايت لقوم يؤمنون` | 42:12 ile tutarlı. | Duru. |
| **`39:53`** | `أ-ل-ه`, `ج-م-ع`, `ذ-ن-ب`, `ر-ح-م`, `س-ر-ف`, `ع-ب-د`, `غ-ف-ر`, `ق-ن-ط`, `ق-و-ل`, `ن-ف-س`<br>Rasm: `قل يعبادى ٱلذين أسرفوا على أنفسهم لا تقنطوا من رحمة ٱلله إن ٱلله يغفر ٱلذنوب جميعا إنه هو ٱلغفور ٱلرحيم` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`39:54`** | `أ-ت-ي`, `ر-ب-ب`, `س-ل-م`, `ع-ذ-ب`, `ق-ب-ل`, `ن-ص-ر`, `ن-و-ب`<br>Rasm: `وأنيبوا إلى ربكم وأسلموا له من قبل أن يأتيكم ٱلعذاب ثم لا تنصرون` | Kanonik karşılıklar tam. | Güçlü çağrı. |
| **`39:55`** | `أ-ت-ي`, `ب-غ-ت`, `ت-ب-ع`, `ح-س-ن`, `ر-ب-ب`, `ش-ع-ر`, `ع-ذ-ب`, `ق-ب-ل`, `ن-ز-ل`<br>Rasm: `وٱتبعوا أحسن ما أنزل إليكم من ربكم من قبل أن يأتيكم ٱلعذاب بغتة وأنتم لا تشعرون` | 39:18 ile ح-س-ن bütünlüğü. | Akıcı. |
| **`39:56`** | `أ-ل-ه`, `ج-ن-ب`, `ح-س-ر`, `س-خ-ر`, `ف-ر-ط`, `ق-و-ل`, `ك-و-ن`, `ن-ف-س`<br>Rasm: `أن تقول نفس يحسرتى على ما فرطت فى جنب ٱلله وإن كنت لمن ٱلسخرين` | ف-ر-ط çekirdeği korundu. | Sarsıcı. |
| **`39:57`** | `أ-ل-ه`, `ق-و-ل`, `ك-و-ن`, `ه-د-ي`, `و-ق-ي`<br>Rasm: `أو تقول لو أن ٱلله هدىنى لكنت من ٱلمتقين` | 39:56-58 üçlü pişmanlık dizisi. | Duru. |
| **`39:58`** | `ح-س-ن`, `ح-ي-ن`, `ر-أ-ي`, `ع-ذ-ب`, `ق-و-ل`, `ك-ر-ر`, `ك-و-ن`<br>Rasm: `أو تقول حين ترى ٱلعذاب لو أن لى كرة فأكون من ٱلمحسنين` | Kök çekirdekleri eksiksiz. | Canlı. |
| **`39:59`** | `أ-ي-ي`, `ج-ي-أ`, `ك-ب-ر`, `ك-ذ-ب`, `ك-ف-ر`, `ك-و-ن`<br>Rasm: `بلى قد جاءتك ءايتى فكذبت بها وٱستكبرت وكنت من ٱلكفرين` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`39:60`** | `أ-ل-ه`, `ث-و-ي`, `ر-أ-ي`, `س-و-د`, `ق-و-م`, `ك-ب-ر`, `ك-ذ-ب`, `ل-ي-س`, `و-ج-ه`, `ي-و-م`<br>Rasm: `ويوم ٱلقيمة ترى ٱلذين كذبوا على ٱلله وجوههم مسودة أليس فى جهنم مثوى للمتكبرين` | 39:32 ile paralellik. | Sarsıcı. |
| **`39:61`** | `أ-ل-ه`, `ح-ز-ن`, `س-و-أ`, `ف-و-ز`, `م-س-س`, `ن-ج-و`, `و-ق-ي`<br>Rasm: `وينجى ٱلله ٱلذين ٱتقوا بمفازتهم لا يمسهم ٱلسوء ولا هم يحزنون` | Aydınlık karşıtlık. | Duru. |
| **`39:62`** | `أ-ل-ه`, `خ-ل-ق`, `ش-ي-أ`, `ك-ل-ل`, `و-ك-ل`<br>Rasm: `ٱلله خلق كل شىء وهو على كل شىء وكيل` | Kök uyumu tam. | Güçlü. |
| **`39:63`** | `أ-ر-ض`, `أ-ل-ه`, `أ-ي-ي`, `خ-س-ر`, `س-م-و`, `ق-ل-د`, `ك-ف-ر`<br>Rasm: `له مقاليد ٱلسموت وٱلأرض وٱلذين كفروا بـايت ٱلله أولئك هم ٱلخسرون` | 42:12 ile tutarlılık tam. | Net. |
| **`39:64`** | `أ-ل-ه`, `أ-م-ر`, `ج-ه-ل`, `ع-ب-د`, `غ-ي-ر`, `ق-و-ل`<br>Rasm: `قل أفغير ٱلله تأمرونى أعبد أيها ٱلجهلون` | Keskin soru. | Yalın. |
| **`39:65`** | `ح-ب-ط`, `خ-س-ر`, `ش-ر-ك`, `ع-م-ل`, `ق-ب-ل`, `ك-و-ن`, `و-ح-ي`<br>Rasm: `ولقد أوحى إليك وإلى ٱلذين من قبلك لئن أشركت ليحبطن عملك ولتكونن من ٱلخسرين` | Kesin ilke. | Sarsıcı. |
| **`39:66`** | `أ-ل-ه`, `ش-ك-ر`, `ع-ب-د`, `ك-و-ن`<br>Rasm: `بل ٱلله فٱعبد وكن من ٱلشكرين` | 39:65-66 bütünlüğü. | Aydınlık. |
| **`39:67`** | `أ-ر-ض`, `أ-ل-ه`, `ج-م-ع`, `ح-ق-ق`, `س-ب-ح`, `س-م-و`, `ش-ر-ك`, `ط-و-ي`, `ع-ل-و`, `ق-ب-ض`, `ق-د-ر`, `ق-و-م`, `ي-م-ن`, `ي-و-م`<br>Rasm: `وما قدروا ٱلله حق قدره وٱلأرض جميعا قبضته يوم ٱلقيمة وٱلسموت مطويت بيمينه سبحنه وتعلى عما يشركون` | Kural 14 arı Türkçe. | Görkemli. |
| **`39:68`** | `أ-خ-ر`, `أ-ر-ض`, `أ-ل-ه`, `س-م-و`, `ش-ي-أ`, `ص-ع-ق`, `ص-و-ر`, `ق-و-م`, `ن-ظ-ر`, `ن-ف-خ`<br>Rasm: `ونفخ فى ٱلصور فصعق من فى ٱلسموت ومن فى ٱلأرض إلا من شاء ٱلله ثم نفخ فيه أخرى فإذا هم قيام ينظرون` | İki üfleyiş canlı aktarıldı. | Sarsıcı. |
| **`39:69`** | `أ-ر-ض`, `ب-ي-ن`, `ج-ي-أ`, `ح-ق-ق`, `ر-ب-ب`, `ش-ر-ق`, `ش-ه-د`, `ظ-ل-م`, `ق-ض-ي`, `ك-ت-ب`, `ن-ب-أ`, `ن-و-ر`, `و-ض-ع`<br>Rasm: `وأشرقت ٱلأرض بنور ربها ووضع ٱلكتب وجاىء بٱلنبين وٱلشهداء وقضى بينهم بٱلحق وهم لا يظلمون` | Kozmik ر-ب-ب ve kanonik karşılıklar tam. | Görkemli. |
| **`39:70`** | `ع-ل-م`, `ع-م-ل`, `ف-ع-ل`, `ك-ل-ل`, `ن-ف-س`, `و-ف-ي`<br>Rasm: `ووفيت كل نفس ما عملت وهو أعلم بما يفعلون` | Kök uyumu tam. | Özlü. |
| **`39:71`** | `أ-ت-ي`, `أ-ي-ي`, `ب-و-ب`, `ت-ل-و`, `ج-ي-أ`, `ح-ق-ق`, `خ-ز-ن`, `ر-ب-ب`, `ر-س-ل`, `ز-م-ر`, `س-و-ق`, `ع-ذ-ب`, `ف-ت-ح`, `ق-و-ل`, `ك-ف-ر`, `ك-ل-م`, `ل-ق-ي`, `ن-ذ-ر`, `ي-و-م`<br>Rasm: `وسيق ٱلذين كفروا إلى جهنم زمرا حتى إذا جاءوها فتحت أبوبها وقال لهم خزنتها ألم يأتكم رسل منكم يتلون عليكم ءايت ربكم وينذرونكم لقاء يومكم هذا قالوا بلى ولكن حقت كلمة ٱلعذاب على ٱلكفرين` | زُمَرًا çekirdeği korundu. | Sarsıcı. |
| **`39:72`** | `ب-أ-س`, `ب-و-ب`, `ث-و-ي`, `خ-ل-د`, `د-خ-ل`, `ق-و-ل`, `ك-ب-ر`<br>Rasm: `قيل ٱدخلوا أبوب جهنم خلدين فيها فبئس مثوى ٱلمتكبرين` | 40:76 ile birebir uyumlu. | Keskin. |
| **`39:73`** | `ب-و-ب`, `ج-ن-ن`, `ج-ي-أ`, `خ-ز-ن`, `خ-ل-د`, `د-خ-ل`, `ر-ب-ب`, `ز-م-ر`, `س-ل-م`, `س-و-ق`, `ط-ي-ب`, `ف-ت-ح`, `ق-و-ل`, `و-ق-ي`<br>Rasm: `وسيق ٱلذين ٱتقوا ربهم إلى ٱلجنة زمرا حتى إذا جاءوها وفتحت أبوبها وقال لهم خزنتها سلم عليكم طبتم فٱدخلوها خلدين` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`39:74`** | `أ-ج-ر`, `أ-ر-ض`, `أ-ل-ه`, `ب-و-أ`, `ج-ن-ن`, `ح-م-د`, `ح-ي-ث`, `ش-ي-أ`, `ص-د-ق`, `ع-م-ل`, `ق-و-ل`, `ن-ع-م`, `و-ر-ث`, `و-ع-د`<br>Rasm: `وقالوا ٱلحمد لله ٱلذى صدقنا وعده وأورثنا ٱلأرض نتبوأ من ٱلجنة حيث نشاء فنعم أجر ٱلعملين` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`39:75`** | `أ-ل-ه`, `ب-ي-ن`, `ح-ف-ف`, `ح-ق-ق`, `ح-م-د`, `ح-و-ل`, `ر-أ-ي`, `ر-ب-ب`, `س-ب-ح`, `ع-ر-ش`, `ع-ل-م`, `ق-ض-ي`, `ق-و-ل`, `م-ل-ك`<br>Rasm: `وترى ٱلملئكة حافين من حول ٱلعرش يسبحون بحمد ربهم وقضى بينهم بٱلحق وقيل ٱلحمد لله رب ٱلعلمين` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |

---

## 40. Mü'min (Gāfir) Suresi (غافر — `40:1`–`40:85`)
- **Kaynak:** `surahs/040_mumin.json` | **Ayet Sayısı:** `85` | **Benzersiz Kök:** `257` | **Sürüm:** `v1.1`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`40:1`** | *(köksüz)*<br>Rasm: `حم` | Rasm uyumu tam. | Yalın açılış. |
| **`40:2`** | `أ-ل-ه`, `ع-ز-ز`, `ع-ل-م`, `ك-ت-ب`, `ن-ز-ل`<br>Rasm: `تنزيل ٱلكتب من ٱلله ٱلعزيز ٱلعليم` | Kanonik karşılıklar tam. | Güçlü. |
| **`40:3`** | `أ-ل-ه`, `ت-و-ب`, `ذ-ن-ب`, `ش-د-د`, `ص-ي-ر`, `ط-و-ل`, `ع-ق-ب`, `غ-ف-ر`, `ق-ب-ل`<br>Rasm: `غافر ٱلذنب وقابل ٱلتوب شديد ٱلعقاب ذى ٱلطول لا إله إلا هو إليه ٱلمصير` | Allah vs ilâh politikası tam. | Görkemli. |
| **`40:4`** | `أ-ل-ه`, `أ-ي-ي`, `ب-ل-د`, `ج-د-ل`, `غ-ر-ر`, `ق-ل-ب`, `ك-ف-ر`<br>Rasm: `ما يجدل فى ءايت ٱلله إلا ٱلذين كفروا فلا يغررك تقلبهم فى ٱلبلد` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`40:5`** | `أ-خ-ذ`, `أ-م-م`, `ب-ط-ل`, `ب-ع-د`, `ج-د-ل`, `ح-ز-ب`, `ح-ق-ق`, `د-ح-ض`, `ر-س-ل`, `ع-ق-ب`, `ق-ب-ل`, `ق-و-م`, `ك-ذ-ب`, `ك-ل-ل`, `ك-و-ن`, `ك-ي-ف`, `ه-م-م`<br>Rasm: `كذبت قبلهم قوم نوح وٱلأحزاب من بعدهم وهمت كل أمة برسولهم ليأخذوه وجدلوا بٱلبطل ليدحضوا به ٱلحق فأخذتهم فكيف كان عقاب` | د-ح-ض ve ع-ق-ب korundu. | Sarsıcı. |
| **`40:6`** | `ح-ق-ق`, `ر-ب-ب`, `ص-ح-ب`, `ك-ف-ر`, `ك-ل-م`, `ن-و-ر`<br>Rasm: `وكذلك حقت كلمت ربك على ٱلذين كفروا أنهم أصحب ٱلنار` | Kök çekirdekleri eksiksiz. | Keskin. |
| **`40:7`** | `أ-م-ن`, `ت-ب-ع`, `ت-و-ب`, `ج-ح-م`, `ح-م-د`, `ح-م-ل`, `ح-و-ل`, `ر-ب-ب`, `ر-ح-م`, `س-ب-ح`, `س-ب-ل`, `ش-ي-أ`, `ع-ذ-ب`, `ع-ر-ش`, `ع-ل-م`, `غ-ف-ر`, `ك-ل-ل`, `و-س-ع`, `و-ق-ي`<br>Rasm: `ٱلذين يحملون ٱلعرش ومن حوله يسبحون بحمد ربهم ويؤمنون به ويستغفرون للذين ءامنوا ربنا وسعت كل شىء رحمة وعلما فٱغفر للذين تابوا وٱتبعوا سبيلك وقهم عذاب ٱلجحيم` | Kanonik karşılıklar tam. | Sıcak ve görkemli. |
| **`40:8`** | `أ-ب-و`, `ج-ن-ن`, `ح-ك-م`, `د-خ-ل`, `ذ-ر-ر`, `ر-ب-ب`, `ز-و-ج`, `ص-ل-ح`, `ع-ز-ز`, `و-ع-د`<br>Rasm: `ربنا وأدخلهم جنت عدن ٱلتى وعدتهم ومن صلح من ءابائهم وأزوجهم وذريتهم إنك أنت ٱلعزيز ٱلحكيم` | Kök uyumu tam. | Aydınlık. |
| **`40:9`** | `ر-ح-م`, `س-و-أ`, `ع-ظ-م`, `ف-و-ز`, `و-ق-ي`<br>Rasm: `وقهم ٱلسيـات ومن تق ٱلسيـات يومئذ فقد رحمته وذلك هو ٱلفوز ٱلعظيم` | 40:7-9 bütünlüğü tam. | Duru. |
| **`40:10`** | `أ-ل-ه`, `أ-م-ن`, `د-ع-و`, `ك-ب-ر`, `ك-ف-ر`, `م-ق-ت`, `ن-د-و`, `ن-ف-س`<br>Rasm: `إن ٱلذين كفروا ينادون لمقت ٱلله أكبر من مقتكم أنفسكم إذ تدعون إلى ٱلإيمن فتكفرون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`40:11`** | `ث-ن-ي`, `ح-ي-ي`, `خ-ر-ج`, `ذ-ن-ب`, `ر-ب-ب`, `س-ب-ل`, `ع-ر-ف`, `ق-و-ل`, `م-و-ت`<br>Rasm: `قالوا ربنا أمتنا ٱثنتين وأحييتنا ٱثنتين فٱعترفنا بذنوبنا فهل إلى خروج من سبيل` | Kural 14 'itiraf/kabul' yasakları gözetildi. | Duru. |
| **`40:12`** | `أ-ل-ه`, `أ-م-ن`, `ح-ك-م`, `د-ع-و`, `ش-ر-ك`, `ع-ل-و`, `ك-ب-ر`, `ك-ف-ر`, `و-ح-د`<br>Rasm: `ذلكم بأنه إذا دعى ٱلله وحده كفرتم وإن يشرك به تؤمنوا فٱلحكم لله ٱلعلى ٱلكبير` | Keskin karşıtlık korundu. | Net. |
| **`40:13`** | `أ-ي-ي`, `ذ-ك-ر`, `ر-أ-ي`, `ر-ز-ق`, `س-م-و`, `ن-ز-ل`, `ن-و-ب`<br>Rasm: `هو ٱلذى يريكم ءايته وينزل لكم من ٱلسماء رزقا وما يتذكر إلا من ينيب` | Kök çekirdekleri eksiksiz. | Duru. |
| **`40:14`** | `أ-ل-ه`, `خ-ل-ص`, `د-ع-و`, `د-ي-ن`, `ك-ر-ه`, `ك-ف-ر`<br>Rasm: `فٱدعوا ٱلله مخلصين له ٱلدين ولو كره ٱلكفرون` | 61:8-9 v1.1 ile ك-ر-ه tutarlı. | Güçlü. |
| **`40:15`** | `أ-م-ر`, `د-ر-ج`, `ر-ف-ع`, `ر-و-ح`, `ش-ي-أ`, `ع-ب-د`, `ع-ر-ش`, `ل-ق-ي`, `ن-ذ-ر`, `ي-و-م`<br>Rasm: `رفيع ٱلدرجت ذو ٱلعرش يلقى ٱلروح من أمره على من يشاء من عباده لينذر يوم ٱلتلاق` | 42:52 ve 57:10 ile tam uyumlu. | Görkemli. |
| **`40:16`** | `أ-ل-ه`, `ب-ر-ز`, `خ-ف-ي`, `ش-ي-أ`, `ق-ه-ر`, `م-ل-ك`, `و-ح-د`, `ي-و-م`<br>Rasm: `يوم هم برزون لا يخفى على ٱلله منهم شىء لمن ٱلملك ٱليوم لله ٱلوحد ٱلقهار` | Sarsıcı kozmik soru-yanıt. | Güçlü. |
| **`40:17`** | `أ-ل-ه`, `ج-ز-ي`, `ح-س-ب`, `س-ر-ع`, `ظ-ل-م`, `ك-س-ب`, `ك-ل-ل`, `ن-ف-س`, `ي-و-م`<br>Rasm: `ٱليوم تجزى كل نفس بما كسبت لا ظلم ٱليوم إن ٱلله سريع ٱلحساب` | Kök uyumu tam. | Özlü. |
| **`40:18`** | `أ-ز-ف`, `ح-م-م`, `ح-ن-ج-ر`, `ش-ف-ع`, `ط-و-ع`, `ظ-ل-م`, `ق-ل-ب`, `ك-ظ-م`, `ن-ذ-ر`, `ي-و-م`<br>Rasm: `وأنذرهم يوم ٱلءازفة إذ ٱلقلوب لدى ٱلحناجر كظمين ما للظلمين من حميم ولا شفيع يطاع` | Kural 14 'keder' çapraz kökünden kaçınıldı. | Sarsıcı. |
| **`40:19`** | `خ-ف-ي`, `خ-و-ن`, `ص-د-ر`, `ع-ل-م`, `ع-ي-ن`<br>Rasm: `يعلم خائنة ٱلأعين وما تخفى ٱلصدور` | خَآئِنَةَ ٱلْأَعْيُنِ canlı aktarıldı. | Derin. |
| **`40:20`** | `أ-ل-ه`, `ب-ص-ر`, `ح-ق-ق`, `د-ع-و`, `د-و-ن`, `س-م-ع`, `ش-ي-أ`, `ق-ض-ي`<br>Rasm: `وٱلله يقضى بٱلحق وٱلذين يدعون من دونه لا يقضون بشىء إن ٱلله هو ٱلسميع ٱلبصير` | Kök çekirdekleri eksiksiz. | Net. |
| **`40:21`** | `أ-ث-ر`, `أ-خ-ذ`, `أ-ر-ض`, `أ-ل-ه`, `ذ-ن-ب`, `س-ي-ر`, `ش-د-د`, `ع-ق-ب`, `ق-ب-ل`, `ق-و-ي`, `ك-و-ن`, `ك-ي-ف`, `ن-ظ-ر`, `و-ق-ي`<br>Rasm: `أولم يسيروا فى ٱلأرض فينظروا كيف كان عقبة ٱلذين كانوا من قبلهم كانوا هم أشد منهم قوة وءاثارا فى ٱلأرض فأخذهم ٱلله بذنوبهم وما كان لهم من ٱلله من واق` | 47:10 ile uyumlu. | Güçlü. |
| **`40:22`** | `أ-ت-ي`, `أ-خ-ذ`, `أ-ل-ه`, `ب-ي-ن`, `ر-س-ل`, `ش-د-د`, `ع-ق-ب`, `ق-و-ي`, `ك-ف-ر`, `ك-و-ن`<br>Rasm: `ذلك بأنهم كانت تأتيهم رسلهم بٱلبينت فكفروا فأخذهم ٱلله إنه قوى شديد ٱلعقاب` | Kök uyumu tam. | Keskin. |
| **`40:23`** | `أ-ي-ي`, `ب-ي-ن`, `ر-س-ل`, `س-ل-ط`<br>Rasm: `ولقد أرسلنا موسى بـايتنا وسلطن مبين` | Kanonik karşılıklar tam. | Duru. |
| **`40:24`** | `س-ح-ر`, `ق-و-ل`, `ك-ذ-ب`<br>Rasm: `إلى فرعون وهمن وقرون فقالوا سحر كذاب` | Keskin diyalog. | Yalın. |
| **`40:25`** | `أ-م-ن`, `ب-ن-ي`, `ج-ي-أ`, `ح-ق-ق`, `ح-ي-ي`, `ض-ل-ل`, `ع-ن-د`, `ق-ت-ل`, `ق-و-ل`, `ك-ف-ر`, `ك-ي-د`, `ن-س-و`<br>Rasm: `فلما جاءهم بٱلحق من عندنا قالوا ٱقتلوا أبناء ٱلذين ءامنوا معه وٱستحيوا نساءهم وما كيد ٱلكفرين إلا فى ضلل` | Kök çekirdekleri eksiksiz. | Sarsıcı. |
| **`40:26`** | `أ-ر-ض`, `ب-د-ل`, `خ-و-ف`, `د-ع-و`, `د-ي-ن`, `ر-ب-ب`, `ظ-ه-ر`, `ف-س-د`, `ق-ت-ل`, `ق-و-ل`, `و-ذ-ر`<br>Rasm: `وقال فرعون ذرونى أقتل موسى وليدع ربه إنى أخاف أن يبدل دينكم أو أن يظهر فى ٱلأرض ٱلفساد` | Tabula Rasa د-ي-ن çekirdeği korundu. | Canlı. |
| **`40:27`** | `أ-م-ن`, `ح-س-ب`, `ر-ب-ب`, `ع-و-ذ`, `ق-و-ل`, `ك-ب-ر`, `ك-ل-ل`, `ي-و-م`<br>Rasm: `وقال موسى إنى عذت بربى وربكم من كل متكبر لا يؤمن بيوم ٱلحساب` | 44:20 ile paralellik korundu. | Güçlü. |
| **`40:28`** | `أ-ل-ه`, `أ-م-ن`, `أ-و-ل`, `ب-ع-ض`, `ب-ي-ن`, `ج-ي-أ`, `ر-ب-ب`, `ر-ج-ل`, `س-ر-ف`, `ص-د-ق`, `ص-و-ب`, `ق-ت-ل`, `ق-و-ل`, `ك-ت-م`, `ك-ذ-ب`, `ك-و-ن`, `ه-د-ي`, `و-ع-د`<br>Rasm: `وقال رجل مؤمن من ءال فرعون يكتم إيمنه أتقتلون رجلا أن يقول ربى ٱلله وقد جاءكم بٱلبينت من ربكم وإن يك كذبا فعليه كذبه وإن يك صادقا يصبكم بعض ٱلذى يعدكم إن ٱلله لا يهدى من هو مسرف كذاب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`40:29`** | `أ-ر-ض`, `أ-ل-ه`, `ب-أ-س`, `ج-ي-أ`, `ر-أ-ي`, `ر-ش-د`, `س-ب-ل`, `ظ-ه-ر`, `ق-و-ل`, `ق-و-م`, `م-ل-ك`, `ن-ص-ر`, `ه-د-ي`, `ي-و-م`<br>Rasm: `يقوم لكم ٱلملك ٱليوم ظهرين فى ٱلأرض فمن ينصرنا من بأس ٱلله إن جاءنا قال فرعون ما أريكم إلا ما أرى وما أهديكم إلا سبيل ٱلرشاد` | Firavun'un otoriter retoriği keskin aktarıldı. | Canlı. |
| **`40:30`** | `أ-م-ن`, `ح-ز-ب`, `خ-و-ف`, `ق-و-ل`, `ق-و-م`, `م-ث-ل`, `ي-و-م`<br>Rasm: `وقال ٱلذى ءامن يقوم إنى أخاف عليكم مثل يوم ٱلأحزاب` | 40:5 ile ح-ز-ب bağı korundu. | İçten. |
| **`40:31`** | `أ-ل-ه`, `ب-ع-د`, `د-أ-ب`, `ر-و-د`, `ظ-ل-م`, `ع-ب-د`, `ع-و-د`, `ق-و-م`, `م-ث-ل`<br>Rasm: `مثل دأب قوم نوح وعاد وثمود وٱلذين من بعدهم وما ٱلله يريد ظلما للعباد` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`40:32`** | `خ-و-ف`, `ق-و-م`, `ن-د-و`, `ي-و-م`<br>Rasm: `ويقوم إنى أخاف عليكم يوم ٱلتناد` | تَنَادِ işteşlik çekirdeği tam verildi. | Sarsıcı. |
| **`40:33`** | `أ-ل-ه`, `د-ب-ر`, `ض-ل-ل`, `ع-ص-م`, `ه-د-ي`, `و-ل-ي`, `ي-و-م`<br>Rasm: `يوم تولون مدبرين ما لكم من ٱلله من عاصم ومن يضلل ٱلله فما له من هاد` | ع-ص-م çekirdeği korundu. | Güçlü. |
| **`40:34`** | `أ-ل-ه`, `ب-ع-ث`, `ب-ع-د`, `ب-ي-ن`, `ج-ي-أ`, `ر-س-ل`, `ر-ي-ب`, `ز-ي-ل`, `س-ر-ف`, `ش-ك-ك`, `ض-ل-ل`, `ق-ب-ل`, `ق-و-ل`, `ه-ل-ك`<br>Rasm: `ولقد جاءكم يوسف من قبل بٱلبينت فما زلتم فى شك مما جاءكم به حتى إذا هلك قلتم لن يبعث ٱلله من بعده رسولا كذلك يضل ٱلله من هو مسرف مرتاب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`40:35`** | `أ-ت-ي`, `أ-ل-ه`, `أ-م-ن`, `أ-ي-ي`, `ج-ب-ر`, `ج-د-ل`, `س-ل-ط`, `ط-ب-ع`, `ع-ن-د`, `غ-ي-ر`, `ق-ل-ب`, `ك-ب-ر`, `ك-ل-ل`, `م-ق-ت`<br>Rasm: `ٱلذين يجدلون فى ءايت ٱلله بغير سلطن أتىهم كبر مقتا عند ٱلله وعند ٱلذين ءامنوا كذلك يطبع ٱلله على كل قلب متكبر جبار` | 50:45 ile ج-ب-ر tutarlı. | Keskin. |
| **`40:36`** | `ب-ل-غ`, `ب-ن-ي`, `س-ب-ب`, `ص-ر-ح`, `ق-و-ل`<br>Rasm: `وقال فرعون يهمن ٱبن لى صرحا لعلى أبلغ ٱلأسبب` | Kural 14 arı Türkçe. | Canlı. |
| **`40:37`** | `أ-ل-ه`, `ت-ب-ب`, `ز-ي-ن`, `س-ب-ب`, `س-ب-ل`, `س-م-و`, `س-و-أ`, `ص-د-د`, `ط-ل-ع`, `ظ-ن-ن`, `ع-م-ل`, `ك-ذ-ب`, `ك-ي-د`<br>Rasm: `أسبب ٱلسموت فأطلع إلى إله موسى وإنى لأظنه كذبا وكذلك زين لفرعون سوء عمله وصد عن ٱلسبيل وما كيد فرعون إلا فى تباب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`40:38`** | `أ-م-ن`, `ت-ب-ع`, `ر-ش-د`, `س-ب-ل`, `ق-و-ل`, `ق-و-م`, `ه-د-ي`<br>Rasm: `وقال ٱلذى ءامن يقوم ٱتبعون أهدكم سبيل ٱلرشاد` | 40:29 Firavun'un رَشَاد iddiasına doğrudan yanıt! | İçten. |
| **`40:39`** | `أ-خ-ر`, `ح-ي-ي`, `د-ن-و`, `د-و-ر`, `ق-ر-ر`, `ق-و-م`, `م-ت-ع`<br>Rasm: `يقوم إنما هذه ٱلحيوة ٱلدنيا متع وإن ٱلءاخرة هى دار ٱلقرار` | Kök çekirdekleri eksiksiz. | Özlü. |
| **`40:40`** | `أ-م-ن`, `أ-ن-ث`, `ج-ز-ي`, `ج-ن-ن`, `ح-س-ب`, `د-خ-ل`, `ذ-ك-ر`, `ر-ز-ق`, `س-و-أ`, `ص-ل-ح`, `ع-م-ل`, `غ-ي-ر`, `م-ث-ل`<br>Rasm: `من عمل سيئة فلا يجزى إلا مثلها ومن عمل صلحا من ذكر أو أنثى وهو مؤمن فأولئك يدخلون ٱلجنة يرزقون فيها بغير حساب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`40:41`** | `د-ع-و`, `ق-و-م`, `ن-ج-و`, `ن-و-ر`<br>Rasm: `ويقوم ما لى أدعوكم إلى ٱلنجوة وتدعوننى إلى ٱلنار` | Keskin karşıtlık. | Duru. |
| **`40:42`** | `أ-ل-ه`, `د-ع-و`, `ش-ر-ك`, `ع-ز-ز`, `ع-ل-م`, `غ-ف-ر`, `ك-ف-ر`, `ل-ي-س`<br>Rasm: `تدعوننى لأكفر بٱلله وأشرك به ما ليس لى به علم وأنا أدعوكم إلى ٱلعزيز ٱلغفر` | Kural 14 'hak' çapraz kökünden kaçınıldı. | Güçlü. |
| **`40:43`** | `أ-خ-ر`, `أ-ل-ه`, `ج-ر-م`, `د-ع-و`, `د-ن-و`, `ر-د-د`, `س-ر-ف`, `ص-ح-ب`, `ل-ي-س`, `ن-و-ر`<br>Rasm: `لا جرم أنما تدعوننى إليه ليس له دعوة فى ٱلدنيا ولا فى ٱلءاخرة وأن مردنا إلى ٱلله وأن ٱلمسرفين هم أصحب ٱلنار` | Kural 14 'hiç' ödüncünden kaçınıldı. | Keskin. |
| **`40:44`** | `أ-ل-ه`, `أ-م-ر`, `ب-ص-ر`, `ذ-ك-ر`, `ع-ب-د`, `ف-و-ض`, `ق-و-ل`<br>Rasm: `فستذكرون ما أقول لكم وأفوض أمرى إلى ٱلله إن ٱلله بصير بٱلعباد` | ف-و-ض çekirdeği korundu. | Derin ve dingin. |
| **`40:45`** | `أ-ل-ه`, `أ-و-ل`, `ح-ي-ق`, `س-و-أ`, `ع-ذ-ب`, `م-ك-ر`, `و-ق-ي`<br>Rasm: `فوقىه ٱلله سيـات ما مكروا وحاق بـال فرعون سوء ٱلعذاب` | Kök çekirdekleri eksiksiz. | Sarsıcı. |
| **`40:46`** | `أ-و-ل`, `د-خ-ل`, `س-و-ع`, `ش-د-د`, `ع-ذ-ب`, `ع-ر-ض`, `ع-ش-و`, `غ-د-و`, `ق-و-م`, `ن-و-ر`, `ي-و-م`<br>Rasm: `ٱلنار يعرضون عليها غدوا وعشيا ويوم تقوم ٱلساعة أدخلوا ءال فرعون أشد ٱلعذاب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`40:47`** | `ت-ب-ع`, `ح-ج-ج`, `ض-ع-ف`, `غ-ن-ي`, `ق-و-ل`, `ك-ب-ر`, `ك-و-ن`, `ن-ص-ب`, `ن-و-ر`<br>Rasm: `وإذ يتحاجون فى ٱلنار فيقول ٱلضعفؤا للذين ٱستكبروا إنا كنا لكم تبعا فهل أنتم مغنون عنا نصيبا من ٱلنار` | Canlı sahne. | Duru. |
| **`40:48`** | `أ-ل-ه`, `ب-ي-ن`, `ح-ك-م`, `ع-ب-د`, `ق-و-ل`, `ك-ب-ر`, `ك-ل-ل`<br>Rasm: `قال ٱلذين ٱستكبروا إنا كل فيها إن ٱلله قد حكم بين ٱلعباد` | 40:47 ile doğrudan diyalog. | Keskin. |
| **`40:49`** | `خ-ز-ن`, `خ-ف-ف`, `د-ع-و`, `ر-ب-ب`, `ع-ذ-ب`, `ق-و-ل`, `ن-و-ر`, `ي-و-م`<br>Rasm: `وقال ٱلذين فى ٱلنار لخزنة جهنم ٱدعوا ربكم يخفف عنا يوما من ٱلعذاب` | Kural 14 'hafif' yasağı gözetildi. | Duru. |
| **`40:50`** | `أ-ت-ي`, `ب-ي-ن`, `د-ع-و`, `ر-س-ل`, `ض-ل-ل`, `ق-و-ل`, `ك-ف-ر`, `ك-و-ن`<br>Rasm: `قالوا أولم تك تأتيكم رسلكم بٱلبينت قالوا بلى قالوا فٱدعوا وما دعؤا ٱلكفرين إلا فى ضلل` | Kök uyumu tam. | Sarsıcı. |
| **`40:51`** | `أ-م-ن`, `ح-ي-ي`, `د-ن-و`, `ر-س-ل`, `ش-ه-د`, `ق-و-م`, `ن-ص-ر`, `ي-و-م`<br>Rasm: `إنا لننصر رسلنا وٱلذين ءامنوا فى ٱلحيوة ٱلدنيا ويوم يقوم ٱلأشهد` | Aydınlık söz. | Güçlü. |
| **`40:52`** | `د-و-ر`, `س-و-أ`, `ظ-ل-م`, `ع-ذ-ر`, `ل-ع-ن`, `ن-ف-ع`, `ي-و-م`<br>Rasm: `يوم لا ينفع ٱلظلمين معذرتهم ولهم ٱللعنة ولهم سوء ٱلدار` | Kural 14 arı Türkçe. | Keskin. |
| **`40:53`** | `أ-ت-ي`, `ب-ن-ي`, `ك-ت-ب`, `ه-د-ي`, `و-ر-ث`<br>Rasm: `ولقد ءاتينا موسى ٱلهدى وأورثنا بنى إسرءيل ٱلكتب` | Kök uyumu tam. | Duru. |
| **`40:54`** | `أ-و-ل`, `ذ-ك-ر`, `ل-ب-ب`, `ه-د-ي`<br>Rasm: `هدى وذكرى لأولى ٱلألبب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`40:55`** | `أ-ل-ه`, `ب-ك-ر`, `ح-ق-ق`, `ح-م-د`, `ذ-ن-ب`, `ر-ب-ب`, `س-ب-ح`, `ص-ب-ر`, `ع-ش-و`, `غ-ف-ر`, `و-ع-د`<br>Rasm: `فٱصبر إن وعد ٱلله حق وٱستغفر لذنبك وسبح بحمد ربك بٱلعشى وٱلإبكر` | Kök çekirdekleri eksiksiz. | Dingin ve güçlü. |
| **`40:56`** | `أ-ت-ي`, `أ-ل-ه`, `أ-ي-ي`, `ب-ص-ر`, `ب-ل-غ`, `ج-د-ل`, `س-ل-ط`, `س-م-ع`, `ص-د-ر`, `ع-و-ذ`, `غ-ي-ر`, `ك-ب-ر`<br>Rasm: `إن ٱلذين يجدلون فى ءايت ٱلله بغير سلطن أتىهم إن فى صدورهم إلا كبر ما هم ببلغيه فٱستعذ بٱلله إنه هو ٱلسميع ٱلبصير` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`40:57`** | `أ-ر-ض`, `خ-ل-ق`, `س-م-و`, `ع-ل-م`, `ك-ب-ر`, `ك-ث-ر`, `ن-و-س`<br>Rasm: `لخلق ٱلسموت وٱلأرض أكبر من خلق ٱلناس ولكن أكثر ٱلناس لا يعلمون` | Kozmik ölçek vurgusu korundu. | Özlü. |
| **`40:58`** | `أ-م-ن`, `ب-ص-ر`, `ذ-ك-ر`, `س-و-أ`, `س-و-ي`, `ص-ل-ح`, `ع-م-ل`, `ع-م-ي`, `ق-ل-ل`<br>Rasm: `وما يستوى ٱلأعمى وٱلبصير وٱلذين ءامنوا وعملوا ٱلصلحت ولا ٱلمسىء قليلا ما تتذكرون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`40:59`** | `أ-ت-ي`, `أ-م-ن`, `ر-ي-ب`, `س-و-ع`, `ك-ث-ر`, `ن-و-س`<br>Rasm: `إن ٱلساعة لءاتية لا ريب فيها ولكن أكثر ٱلناس لا يؤمنون` | Kök uyumu tam. | Net. |
| **`40:60`** | `ج-و-ب`, `د-خ-ر`, `د-خ-ل`, `د-ع-و`, `ر-ب-ب`, `ع-ب-د`, `ق-و-ل`, `ك-ب-ر`<br>Rasm: `وقال ربكم ٱدعونى أستجب لكم إن ٱلذين يستكبرون عن عبادتى سيدخلون جهنم داخرين` | د-خ-ر çekirdeği korundu. | Güçlü. |
| **`40:61`** | `أ-ل-ه`, `ب-ص-ر`, `ج-ع-ل`, `س-ك-ن`, `ش-ك-ر`, `ف-ض-ل`, `ك-ث-ر`, `ل-ي-ل`, `ن-ه-ر`, `ن-و-س`<br>Rasm: `ٱلله ٱلذى جعل لكم ٱليل لتسكنوا فيه وٱلنهار مبصرا إن ٱلله لذو فضل على ٱلناس ولكن أكثر ٱلناس لا يشكرون` | Kök çekirdekleri eksiksiz. | Aydınlık. |
| **`40:62`** | `أ-ف-ك`, `أ-ل-ه`, `أ-ن-ي`, `خ-ل-ق`, `ر-ب-ب`, `ش-ي-أ`, `ك-ل-ل`<br>Rasm: `ذلكم ٱلله ربكم خلق كل شىء لا إله إلا هو فأنى تؤفكون` | Allah vs ilâh politikası tam. | Görkemli. |
| **`40:63`** | `أ-ف-ك`, `أ-ل-ه`, `أ-ي-ي`, `ج-ح-د`, `ك-و-ن`<br>Rasm: `كذلك يؤفك ٱلذين كانوا بـايت ٱلله يجحدون` | 40:62 ile doğrudan bağ. | Keskin. |
| **`40:64`** | `أ-ر-ض`, `أ-ل-ه`, `ب-ر-ك`, `ب-ن-ي`, `ج-ع-ل`, `ح-س-ن`, `ر-ب-ب`, `ر-ز-ق`, `س-م-و`, `ص-و-ر`, `ط-ي-ب`, `ع-ل-م`, `ق-ر-ر`<br>Rasm: `ٱلله ٱلذى جعل لكم ٱلأرض قرارا وٱلسماء بناء وصوركم فأحسن صوركم ورزقكم من ٱلطيبت ذلكم ٱلله ربكم فتبارك ٱلله رب ٱلعلمين` | Kök çekirdekleri eksiksiz. | Görkemli. |
| **`40:65`** | `أ-ل-ه`, `ح-م-د`, `ح-ي-ي`, `خ-ل-ص`, `د-ع-و`, `د-ي-ن`, `ر-ب-ب`, `ع-ل-م`<br>Rasm: `هو ٱلحى لا إله إلا هو فٱدعوه مخلصين له ٱلدين ٱلحمد لله رب ٱلعلمين` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`40:66`** | `أ-ل-ه`, `أ-م-ر`, `ب-ي-ن`, `ج-ي-أ`, `د-ع-و`, `د-و-ن`, `ر-ب-ب`, `س-ل-م`, `ع-ب-د`, `ع-ل-م`, `ق-و-ل`, `ن-ه-ي`<br>Rasm: `قل إنى نهيت أن أعبد ٱلذين تدعون من دون ٱلله لما جاءنى ٱلبينت من ربى وأمرت أن أسلم لرب ٱلعلمين` | Kanonik س-ل-م karşılığı tam. | Berrak. |
| **`40:67`** | `أ-ج-ل`, `ب-ل-غ`, `ت-ر-ب`, `خ-ر-ج`, `خ-ل-ق`, `س-م-و`, `ش-د-د`, `ش-ي-خ`, `ط-ف-ل`, `ع-ق-ل`, `ع-ل-ق`, `ق-ب-ل`, `ك-و-ن`, `ن-ط-ف`, `و-ف-ي`<br>Rasm: `هو ٱلذى خلقكم من تراب ثم من نطفة ثم من علقة ثم يخرجكم طفلا ثم لتبلغوا أشدكم ثم لتكونوا شيوخا ومنكم من يتوفى من قبل ولتبلغوا أجلا مسمى ولعلكم تعقلون` | Tabula Rasa و-ف-ي ve ع-ل-ق uyumu tam. | Akıcı. |
| **`40:68`** | `أ-م-ر`, `ح-ي-ي`, `ق-ض-ي`, `ق-و-ل`, `ك-و-ن`, `م-و-ت`<br>Rasm: `هو ٱلذى يحى ويميت فإذا قضى أمرا فإنما يقول له كن فيكون` | Özlü kozmik yasa. | Güçlü. |
| **`40:69`** | `أ-ل-ه`, `أ-ن-ي`, `أ-ي-ي`, `ج-د-ل`, `ر-أ-ي`, `ص-ر-ف`<br>Rasm: `ألم تر إلى ٱلذين يجدلون فى ءايت ٱلله أنى يصرفون` | 40:4 ve 40:35 ile bütünlük. | Keskin. |
| **`40:70`** | `ر-س-ل`, `ع-ل-م`, `ك-ت-ب`, `ك-ذ-ب`<br>Rasm: `ٱلذين كذبوا بٱلكتب وبما أرسلنا به رسلنا فسوف يعلمون` | Gerilimli geçiş. | Net. |
| **`40:71`** | `س-ح-ب`, `س-ل-س-ل`, `ع-ن-ق`, `غ-ل-ل`<br>Rasm: `إذ ٱلأغلل فى أعنقهم وٱلسلسل يسحبون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`40:72`** | `ح-م-م`, `س-ج-ر`, `ن-و-ر`<br>Rasm: `فى ٱلحميم ثم فى ٱلنار يسجرون` | 52:6 ile س-ج-ر tutarlı. | Ağır ve net. |
| **`40:73`** | `ش-ر-ك`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `ثم قيل لهم أين ما كنتم تشركون` | Sorgu akışı korundu. | Kısa. |
| **`40:74`** | `أ-ل-ه`, `د-ع-و`, `د-و-ن`, `ش-ي-أ`, `ض-ل-ل`, `ق-ب-ل`, `ق-و-ل`, `ك-ف-ر`, `ك-و-ن`<br>Rasm: `من دون ٱلله قالوا ضلوا عنا بل لم نكن ندعوا من قبل شيـا كذلك يضل ٱلله ٱلكفرين` | 41:48 ile tutarlı. | Keskin. |
| **`40:75`** | `أ-ر-ض`, `ح-ق-ق`, `غ-ي-ر`, `ف-ر-ح`, `ك-و-ن`, `م-ر-ح`<br>Rasm: `ذلكم بما كنتم تفرحون فى ٱلأرض بغير ٱلحق وبما كنتم تمرحون` | ف-ر-ح ve م-ر-ح ayrımı korundu. | Net. |
| **`40:76`** | `ب-أ-س`, `ب-و-ب`, `ث-و-ي`, `خ-ل-د`, `د-خ-ل`, `ك-ب-ر`<br>Rasm: `ٱدخلوا أبوب جهنم خلدين فيها فبئس مثوى ٱلمتكبرين` | Sarsıcı hüküm. | Güçlü. |
| **`40:77`** | `أ-ل-ه`, `ب-ع-ض`, `ح-ق-ق`, `ر-أ-ي`, `ر-ج-ع`, `ص-ب-ر`, `و-ع-د`, `و-ف-ي`<br>Rasm: `فٱصبر إن وعد ٱلله حق فإما نرينك بعض ٱلذى نعدهم أو نتوفينك فإلينا يرجعون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`40:78`** | `أ-ت-ي`, `أ-ذ-ن`, `أ-ل-ه`, `أ-م-ر`, `أ-ي-ي`, `ب-ط-ل`, `ج-ي-أ`, `ح-ق-ق`, `خ-س-ر`, `ر-س-ل`, `ق-ب-ل`, `ق-ص-ص`, `ق-ض-ي`, `ك-و-ن`<br>Rasm: `ولقد أرسلنا رسلا من قبلك منهم من قصصنا عليك ومنهم من لم نقصص عليك وما كان لرسول أن يأتى بـاية إلا بإذن ٱلله فإذا جاء أمر ٱلله قضى بٱلحق وخسر هنالك ٱلمبطلون` | Kök çekirdekleri eksiksiz. | Duru. |
| **`40:79`** | `أ-ك-ل`, `أ-ل-ه`, `ج-ع-ل`, `ر-ك-ب`, `ن-ع-م`<br>Rasm: `ٱلله ٱلذى جعل لكم ٱلأنعم لتركبوا منها ومنها تأكلون` | 43:12 ile tutarlı. | Akıcı. |
| **`40:80`** | `ب-ل-غ`, `ح-م-ل`, `ح-و-ج`, `ص-د-ر`, `ف-ل-ك`, `ن-ف-ع`<br>Rasm: `ولكم فيها منفع ولتبلغوا عليها حاجة فى صدوركم وعليها وعلى ٱلفلك تحملون` | Kök çekirdekleri eksiksiz. | Duru. |
| **`40:81`** | `أ-ل-ه`, `أ-ي-ي`, `ر-أ-ي`, `ن-ك-ر`<br>Rasm: `ويريكم ءايته فأى ءايت ٱلله تنكرون` | Keskin retorik. | Net. |
| **`40:82`** | `أ-ث-ر`, `أ-ر-ض`, `س-ي-ر`, `ش-د-د`, `ع-ق-ب`, `غ-ن-ي`, `ق-ب-ل`, `ق-و-ي`, `ك-ث-ر`, `ك-س-ب`, `ك-و-ن`, `ك-ي-ف`, `ن-ظ-ر`<br>Rasm: `أفلم يسيروا فى ٱلأرض فينظروا كيف كان عقبة ٱلذين من قبلهم كانوا أكثر منهم وأشد قوة وءاثارا فى ٱلأرض فما أغنى عنهم ما كانوا يكسبون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`40:83`** | `ب-ي-ن`, `ج-ي-أ`, `ح-ي-ق`, `ر-س-ل`, `ع-ل-م`, `ع-ن-د`, `ف-ر-ح`, `ك-و-ن`, `ه-ز-أ`<br>Rasm: `فلما جاءتهم رسلهم بٱلبينت فرحوا بما عندهم من ٱلعلم وحاق بهم ما كانوا به يستهزءون` | Kök çekirdekleri eksiksiz. | Keskin. |
| **`40:84`** | `أ-ل-ه`, `أ-م-ن`, `ب-أ-س`, `ر-أ-ي`, `ش-ر-ك`, `ق-و-ل`, `ك-ف-ر`, `ك-و-ن`, `و-ح-د`<br>Rasm: `فلما رأوا بأسنا قالوا ءامنا بٱلله وحده وكفرنا بما كنا به مشركين` | İman/inkâr tersine dönüşü net. | Dramatik. |
| **`40:85`** | `أ-ل-ه`, `أ-م-ن`, `ب-أ-س`, `خ-س-ر`, `خ-ل-و`, `ر-أ-ي`, `س-ن-ن`, `ع-ب-د`, `ك-ف-ر`, `ك-و-ن`, `ن-ف-ع`<br>Rasm: `فلم يك ينفعهم إيمنهم لما رأوا بأسنا سنت ٱلله ٱلتى قد خلت فى عباده وخسر هنالك ٱلكفرون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |

---

## 41. Fussilet Suresi (فصلت — `41:1`–`41:54`)
- **Kaynak:** `surahs/041_fussilet.json` | **Ayet Sayısı:** `54` | **Benzersiz Kök:** `203` | **Sürüm:** `v1.1`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`41:1`** | *(köksüz)*<br>Rasm: `حم` | Rasm uyumu tam. | Yalın açılış. |
| **`41:2`** | `ر-ح-م`, `ن-ز-ل`<br>Rasm: `تنزيل من ٱلرحمن ٱلرحيم` | Kanonik karşılıklar tam. | Aydınlık. |
| **`41:3`** | `أ-ي-ي`, `ع-ر-ب`, `ع-ل-م`, `ف-ص-ل`, `ق-ر-أ`, `ق-و-م`, `ك-ت-ب`<br>Rasm: `كتب فصلت ءايته قرءانا عربيا لقوم يعلمون` | ف-ص-ل çekirdeği korundu. | Berrak. |
| **`41:4`** | `ب-ش-ر`, `س-م-ع`, `ع-ر-ض`, `ك-ث-ر`, `ن-ذ-ر`<br>Rasm: `بشيرا ونذيرا فأعرض أكثرهم فهم لا يسمعون` | Kök uyumu tam. | Net. |
| **`41:5`** | `أ-ذ-ن`, `ب-ي-ن`, `ح-ج-ب`, `د-ع-و`, `ع-م-ل`, `ق-ل-ب`, `ق-و-ل`, `ك-ن-ن`, `و-ق-ر`<br>Rasm: `وقالوا قلوبنا فى أكنة مما تدعونا إليه وفى ءاذاننا وقر ومن بيننا وبينك حجاب فٱعمل إننا عملون` | Kural 14 uyumu tam. | Canlı diyalog. |
| **`41:6`** | `أ-ل-ه`, `ب-ش-ر`, `ش-ر-ك`, `غ-ف-ر`, `ق-و-ل`, `ق-و-م`, `م-ث-ل`, `و-ح-د`, `و-ح-ي`<br>Rasm: `قل إنما أنا بشر مثلكم يوحى إلى أنما إلهكم إله وحد فٱستقيموا إليه وٱستغفروه وويل للمشركين` | Allah vs ilâh politikası eksiksiz. | Güçlü. |
| **`41:7`** | `أ-ت-ي`, `أ-خ-ر`, `ز-ك-و`, `ك-ف-ر`<br>Rasm: `ٱلذين لا يؤتون ٱلزكوة وهم بٱلءاخرة هم كفرون` | Tabula Rasa ز-ك-و kanonik karşılığı tam. | Keskin. |
| **`41:8`** | `أ-ج-ر`, `أ-م-ن`, `ص-ل-ح`, `ع-م-ل`, `غ-ي-ر`, `م-ن-ن`<br>Rasm: `إن ٱلذين ءامنوا وعملوا ٱلصلحت لهم أجر غير ممنون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`41:9`** | `أ-ر-ض`, `ج-ع-ل`, `خ-ل-ق`, `ر-ب-ب`, `ع-ل-م`, `ق-و-ل`, `ك-ف-ر`, `ن-د-د`, `ي-و-م`<br>Rasm: `قل أئنكم لتكفرون بٱلذى خلق ٱلأرض فى يومين وتجعلون له أندادا ذلك رب ٱلعلمين` | ن-د-د çekirdeği korundu. | Sarsıcı soru. |
| **`41:10`** | `ب-ر-ك`, `ج-ع-ل`, `ر-ب-ع`, `ر-س-و`, `س-أ-ل`, `س-و-ي`, `ف-و-ق`, `ق-د-ر`, `ق-و-ت`, `ي-و-م`<br>Rasm: `وجعل فيها روسى من فوقها وبرك فيها وقدر فيها أقوتها فى أربعة أيام سواء للسائلين` | ق-و-ت çekirdeği tam verildi. | Duru. |
| **`41:11`** | `أ-ت-ي`, `أ-ر-ض`, `د-خ-ن`, `س-م-و`, `س-و-ي`, `ط-و-ع`, `ق-و-ل`, `ك-ر-ه`<br>Rasm: `ثم ٱستوى إلى ٱلسماء وهى دخان فقال لها وللأرض ٱئتيا طوعا أو كرها قالتا أتينا طائعين` | 44:10 ile د-خ-ن bağı korundu. | Görkemli. |
| **`41:12`** | `أ-م-ر`, `ح-ف-ظ`, `د-ن-و`, `ز-ي-ن`, `س-ب-ع`, `س-م-و`, `ص-ب-ح`, `ع-ز-ز`, `ع-ل-م`, `ق-د-ر`, `ق-ض-ي`, `ك-ل-ل`, `و-ح-ي`, `ي-و-م`<br>Rasm: `فقضىهن سبع سموات فى يومين وأوحى فى كل سماء أمرها وزينا ٱلسماء ٱلدنيا بمصبيح وحفظا ذلك تقدير ٱلعزيز ٱلعليم` | Kural 14 'kandil' yasağı gözetildi. | Kozmik ve arı. |
| **`41:13`** | `ص-ع-ق`, `ع-ر-ض`, `ع-و-د`, `ق-و-ل`, `م-ث-ل`, `ن-ذ-ر`<br>Rasm: `فإن أعرضوا فقل أنذرتكم صعقة مثل صعقة عاد وثمود` | Kök tutarlılığı sağlandı. | Sarsıcı. |
| **`41:14`** | `أ-ل-ه`, `ب-ي-ن`, `ج-ي-أ`, `خ-ل-ف`, `ر-ب-ب`, `ر-س-ل`, `ش-ي-أ`, `ع-ب-د`, `ق-و-ل`, `ك-ف-ر`, `م-ل-ك`, `ن-ز-ل`, `ي-د-ي`<br>Rasm: `إذ جاءتهم ٱلرسل من بين أيديهم ومن خلفهم ألا تعبدوا إلا ٱلله قالوا لو شاء ربنا لأنزل ملئكة فإنا بما أرسلتم به كفرون` | Kök çekirdekleri eksiksiz. | Canlı diyalog. |
| **`41:15`** | `أ-ر-ض`, `أ-ل-ه`, `أ-ي-ي`, `ج-ح-د`, `ح-ق-ق`, `خ-ل-ق`, `ر-أ-ي`, `ش-د-د`, `ع-و-د`, `غ-ي-ر`, `ق-و-ل`, `ق-و-ي`, `ك-ب-ر`, `ك-و-ن`<br>Rasm: `فأما عاد فٱستكبروا فى ٱلأرض بغير ٱلحق وقالوا من أشد منا قوة أولم يروا أن ٱلله ٱلذى خلقهم هو أشد منهم قوة وكانوا بـايتنا يجحدون` | Kök uyumu tam. | Keskin. |
| **`41:16`** | `أ-خ-ر`, `ح-ي-ي`, `خ-ز-ي`, `د-ن-و`, `ذ-و-ق`, `ر-س-ل`, `ر-و-ح`, `ص-ر-ص-ر`, `ع-ذ-ب`, `ن-ح-س`, `ن-ص-ر`, `ي-و-م`<br>Rasm: `فأرسلنا عليهم ريحا صرصرا فى أيام نحسات لنذيقهم عذاب ٱلخزى فى ٱلحيوة ٱلدنيا ولعذاب ٱلءاخرة أخزى وهم لا ينصرون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`41:17`** | `أ-خ-ذ`, `ح-ب-ب`, `ص-ع-ق`, `ع-ذ-ب`, `ع-م-ي`, `ك-س-ب`, `ك-و-ن`, `ه-د-ي`, `ه-و-ن`<br>Rasm: `وأما ثمود فهدينهم فٱستحبوا ٱلعمى على ٱلهدى فأخذتهم صعقة ٱلعذاب ٱلهون بما كانوا يكسبون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`41:18`** | `أ-م-ن`, `ك-و-ن`, `ن-ج-و`, `و-ق-ي`<br>Rasm: `ونجينا ٱلذين ءامنوا وكانوا يتقون` | Kök uyumu tam. | Aydınlık. |
| **`41:19`** | `أ-ل-ه`, `ح-ش-ر`, `ع-د-و`, `ن-و-ر`, `و-ز-ع`, `ي-و-م`<br>Rasm: `ويوم يحشر أعداء ٱلله إلى ٱلنار فهم يوزعون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`41:20`** | `ب-ص-ر`, `ج-ل-د`, `ج-ي-أ`, `س-م-ع`, `ش-ه-د`, `ع-م-ل`, `ك-و-ن`<br>Rasm: `حتى إذا ما جاءوها شهد عليهم سمعهم وأبصرهم وجلودهم بما كانوا يعملون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`41:21`** | `أ-ل-ه`, `أ-و-ل`, `ج-ل-د`, `خ-ل-ق`, `ر-ج-ع`, `ش-ه-د`, `ش-ي-أ`, `ق-و-ل`, `ك-ل-ل`, `م-ر-ر`, `ن-ط-ق`<br>Rasm: `وقالوا لجلودهم لم شهدتم علينا قالوا أنطقنا ٱلله ٱلذى أنطق كل شىء وهو خلقكم أول مرة وإليه ترجعون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`41:22`** | `أ-ل-ه`, `ب-ص-ر`, `ج-ل-د`, `س-ت-ر`, `س-م-ع`, `ش-ه-د`, `ظ-ن-ن`, `ع-ل-م`, `ع-م-ل`, `ك-ث-ر`, `ك-و-ن`<br>Rasm: `وما كنتم تستترون أن يشهد عليكم سمعكم ولا أبصركم ولا جلودكم ولكن ظننتم أن ٱلله لا يعلم كثيرا مما تعملون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`41:23`** | `خ-س-ر`, `ر-ب-ب`, `ر-د-ي`, `ص-ب-ح`, `ظ-ن-ن`<br>Rasm: `وذلكم ظنكم ٱلذى ظننتم بربكم أردىكم فأصبحتم من ٱلخسرين` | ر-د-ي çekirdeği korundu. | Net. |
| **`41:24`** | `ث-و-ي`, `ص-ب-ر`, `ع-ت-ب`, `ن-و-ر`<br>Rasm: `فإن يصبروا فٱلنار مثوى لهم وإن يستعتبوا فما هم من ٱلمعتبين` | Kural 14 'kabul' çapraz kökünden kaçınıldı. | Keskin. |
| **`41:25`** | `أ-م-م`, `أ-ن-س`, `ب-ي-ن`, `ج-ن-ن`, `ح-ق-ق`, `خ-س-ر`, `خ-ل-ف`, `خ-ل-و`, `ز-ي-ن`, `ق-ب-ل`, `ق-ر-ن`, `ق-و-ل`, `ق-ي-ض`, `ك-و-ن`, `ي-د-ي`<br>Rasm: `وقيضنا لهم قرناء فزينوا لهم ما بين أيديهم وما خلفهم وحق عليهم ٱلقول فى أمم قد خلت من قبلهم من ٱلجن وٱلإنس إنهم كانوا خسرين` | 43:36 ve 46:18 ile birebir tutarlı! | Güçlü. |
| **`41:26`** | `س-م-ع`, `غ-ل-ب`, `ق-ر-أ`, `ق-و-ل`, `ك-ف-ر`, `ل-غ-و`<br>Rasm: `وقال ٱلذين كفروا لا تسمعوا لهذا ٱلقرءان وٱلغوا فيه لعلكم تغلبون` | ل-غ-و çekirdeği tam verildi. | Canlı. |
| **`41:27`** | `ج-ز-ي`, `ذ-و-ق`, `س-و-أ`, `ش-د-د`, `ع-ذ-ب`, `ع-م-ل`, `ك-ف-ر`, `ك-و-ن`<br>Rasm: `فلنذيقن ٱلذين كفروا عذابا شديدا ولنجزينهم أسوأ ٱلذى كانوا يعملون` | Güçlü yemin vurgusu korundu. | Sarsıcı. |
| **`41:28`** | `أ-ل-ه`, `أ-ي-ي`, `ج-ح-د`, `ج-ز-ي`, `خ-ل-د`, `د-و-ر`, `ع-د-و`, `ك-و-ن`, `ن-و-ر`<br>Rasm: `ذلك جزاء أعداء ٱلله ٱلنار لهم فيها دار ٱلخلد جزاء بما كانوا بـايتنا يجحدون` | Kök çekirdekleri eksiksiz. | Net. |
| **`41:29`** | `أ-ن-س`, `ت-ح-ت`, `ج-ع-ل`, `ج-ن-ن`, `ر-أ-ي`, `ر-ب-ب`, `س-ف-ل`, `ض-ل-ل`, `ق-د-م`, `ق-و-ل`, `ك-ف-ر`, `ك-و-ن`<br>Rasm: `وقال ٱلذين كفروا ربنا أرنا ٱلذين أضلانا من ٱلجن وٱلإنس نجعلهما تحت أقدامنا ليكونا من ٱلأسفلين` | Dramatik yakarış. | Duru. |
| **`41:30`** | `أ-ل-ه`, `ب-ش-ر`, `ج-ن-ن`, `ح-ز-ن`, `خ-و-ف`, `ر-ب-ب`, `ق-و-ل`, `ق-و-م`, `ك-و-ن`, `م-ل-ك`, `ن-ز-ل`, `و-ع-د`<br>Rasm: `إن ٱلذين قالوا ربنا ٱلله ثم ٱستقموا تتنزل عليهم ٱلملئكة ألا تخافوا ولا تحزنوا وأبشروا بٱلجنة ٱلتى كنتم توعدون` | 46:13 ile mükemmel paralellik! | Sıcak ve aydınlık. |
| **`41:31`** | `أ-خ-ر`, `ح-ي-ي`, `د-ع-و`, `د-ن-و`, `ش-ه-و`, `ن-ف-س`, `و-ل-ي`<br>Rasm: `نحن أولياؤكم فى ٱلحيوة ٱلدنيا وفى ٱلءاخرة ولكم فيها ما تشتهى أنفسكم ولكم فيها ما تدعون` | 41:30-32 üçlü bütünlük. | Aydınlık. |
| **`41:32`** | `ر-ح-م`, `غ-ف-ر`, `ن-ز-ل`<br>Rasm: `نزلا من غفور رحيم` | Kanonik ن-ز-ل tutarlılığı tam. | Huzurlu. |
| **`41:33`** | `أ-ل-ه`, `ح-س-ن`, `د-ع-و`, `س-ل-م`, `ص-ل-ح`, `ع-م-ل`, `ق-و-ل`<br>Rasm: `ومن أحسن قولا ممن دعا إلى ٱلله وعمل صلحا وقال إننى من ٱلمسلمين` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`41:34`** | `ب-ي-ن`, `ح-س-ن`, `ح-م-م`, `د-ف-ع`, `س-و-أ`, `س-و-ي`, `ع-د-و`, `و-ل-ي`<br>Rasm: `ولا تستوى ٱلحسنة ولا ٱلسيئة ٱدفع بٱلتى هى أحسن فإذا ٱلذى بينك وبينه عدوة كأنه ولى حميم` | Kural 14 'sanki' ve 'dost/düşman' yasakları gözetildi. | İçten ve güçlü. |
| **`41:35`** | `ح-ظ-ظ`, `ص-ب-ر`, `ع-ظ-م`, `ل-ق-ي`<br>Rasm: `وما يلقىها إلا ٱلذين صبروا وما يلقىها إلا ذو حظ عظيم` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`41:36`** | `أ-ل-ه`, `س-م-ع`, `ش-ط-ن`, `ع-ل-م`, `ع-و-ذ`, `ن-ز-غ`<br>Rasm: `وإما ينزغنك من ٱلشيطن نزغ فٱستعذ بٱلله إنه هو ٱلسميع ٱلعليم` | ن-ز-غ çekirdeği tam verildi. | Net. |
| **`41:37`** | `أ-ل-ه`, `أ-ي-ي`, `خ-ل-ق`, `س-ج-د`, `ش-م-س`, `ع-ب-د`, `ق-م-ر`, `ك-و-ن`, `ل-ي-ل`, `ن-ه-ر`<br>Rasm: `ومن ءايته ٱليل وٱلنهار وٱلشمس وٱلقمر لا تسجدوا للشمس ولا للقمر وٱسجدوا لله ٱلذى خلقهن إن كنتم إياه تعبدون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`41:38`** | `ر-ب-ب`, `س-أ-م`, `س-ب-ح`, `ع-ن-د`, `ك-ب-ر`, `ل-ي-ل`, `ن-ه-ر`<br>Rasm: `فإن ٱستكبروا فٱلذين عند ربك يسبحون له بٱليل وٱلنهار وهم لا يسـمون` | Kural 14 'hiç' ödüncünden kaçınıldı. | Duru. |
| **`41:39`** | `أ-ر-ض`, `أ-ي-ي`, `ح-ي-ي`, `خ-ش-ع`, `ر-أ-ي`, `ر-ب-و`, `ش-ي-أ`, `ق-د-ر`, `ك-ل-ل`, `م-و-ت`, `م-و-ه`, `ن-ز-ل`, `ه-ز-ز`<br>Rasm: `ومن ءايته أنك ترى ٱلأرض خشعة فإذا أنزلنا عليها ٱلماء ٱهتزت وربت إن ٱلذى أحياها لمحى ٱلموتى إنه على كل شىء قدير` | خ-ش-ع, ه-ز-ز, ر-ب-و canlı fiziksel imgeler korundu. | Şiirsel ve arı. |
| **`41:40`** | `أ-ت-ي`, `أ-م-ن`, `أ-ي-ي`, `ب-ص-ر`, `خ-ف-ي`, `خ-ي-ر`, `ش-ي-أ`, `ع-م-ل`, `ق-و-م`, `ل-ح-د`, `ل-ق-ي`, `ن-و-ر`, `ي-و-م`<br>Rasm: `إن ٱلذين يلحدون فى ءايتنا لا يخفون علينا أفمن يلقى فى ٱلنار خير أم من يأتى ءامنا يوم ٱلقيمة ٱعملوا ما شئتم إنه بما تعملون بصير` | ل-ح-د çekirdeği korundu. | Sarsıcı. |
| **`41:41`** | `ج-ي-أ`, `ذ-ك-ر`, `ع-ز-ز`, `ك-ت-ب`, `ك-ف-ر`<br>Rasm: `إن ٱلذين كفروا بٱلذكر لما جاءهم وإنه لكتب عزيز` | Kök uyumu tam. | Güçlü. |
| **`41:42`** | `أ-ت-ي`, `ب-ط-ل`, `ب-ي-ن`, `ح-ك-م`, `ح-م-د`, `خ-ل-ف`, `ن-ز-ل`, `ي-د-ي`<br>Rasm: `لا يأتيه ٱلبطل من بين يديه ولا من خلفه تنزيل من حكيم حميد` | Kök çekirdekleri eksiksiz. | Görkemli. |
| **`41:43`** | `أ-ل-م`, `ر-ب-ب`, `ر-س-ل`, `ع-ق-ب`, `غ-ف-ر`, `ق-ب-ل`, `ق-و-ل`<br>Rasm: `ما يقال لك إلا ما قد قيل للرسل من قبلك إن ربك لذو مغفرة وذو عقاب أليم` | Kural 14 'hem' ödüncünden kaçınıldı. | Güçlü. |
| **`41:44`** | `أ-ذ-ن`, `أ-م-ن`, `أ-ي-ي`, `ب-ع-د`, `ج-ع-ل`, `ش-ف-ي`, `ع-ج-م`, `ع-ر-ب`, `ع-م-ي`, `ف-ص-ل`, `ق-ر-أ`, `ق-و-ل`, `ك-و-ن`, `ن-د-و`, `ه-د-ي`, `و-ق-ر`<br>Rasm: `ولو جعلنه قرءانا أعجميا لقالوا لولا فصلت ءايته ءاعجمى وعربى قل هو للذين ءامنوا هدى وشفاء وٱلذين لا يؤمنون فى ءاذانهم وقر وهو عليهم عمى أولئك ينادون من مكان بعيد` | Kural 14 'yaban' ödüncünden kaçınıldı. | Berrak. |
| **`41:45`** | `أ-ت-ي`, `ب-ي-ن`, `خ-ل-ف`, `ر-ب-ب`, `ر-ي-ب`, `س-ب-ق`, `ش-ك-ك`, `ق-ض-ي`, `ك-ت-ب`, `ك-ل-م`<br>Rasm: `ولقد ءاتينا موسى ٱلكتب فٱختلف فيه ولولا كلمة سبقت من ربك لقضى بينهم وإنهم لفى شك منه مريب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`41:46`** | `ر-ب-ب`, `س-و-أ`, `ص-ل-ح`, `ظ-ل-م`, `ع-ب-د`, `ع-م-ل`, `ن-ف-س`<br>Rasm: `من عمل صلحا فلنفسه ومن أساء فعليها وما ربك بظلم للعبيد` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`41:47`** | `أ-ذ-ن`, `أ-ن-ث`, `ث-م-ر`, `ح-م-ل`, `خ-ر-ج`, `ر-د-د`, `س-و-ع`, `ش-ر-ك`, `ش-ه-د`, `ع-ل-م`, `ق-و-ل`, `ك-م-م`, `ن-د-و`, `و-ض-ع`, `ي-و-م`<br>Rasm: `إليه يرد علم ٱلساعة وما تخرج من ثمرت من أكمامها وما تحمل من أنثى ولا تضع إلا بعلمه ويوم يناديهم أين شركاءى قالوا ءاذنك ما منا من شهيد` | 55:11 v1.1 ile ك-م-م tutarlılığı tam. | Görkemli. |
| **`41:48`** | `ح-ي-ص`, `د-ع-و`, `ض-ل-ل`, `ظ-ن-ن`, `ق-ب-ل`, `ك-و-ن`<br>Rasm: `وضل عنهم ما كانوا يدعون من قبل وظنوا ما لهم من محيص` | 46:28 ile uyumlu. | Keskin. |
| **`41:49`** | `أ-ن-س`, `خ-ي-ر`, `د-ع-و`, `س-أ-م`, `ش-ر-ر`, `ق-ن-ط`, `م-س-س`, `ي-أ-س`<br>Rasm: `لا يسـم ٱلإنسن من دعاء ٱلخير وإن مسه ٱلشر فيـوس قنوط` | İnsan psikolojisi net aktarıldı. | Duru. |
| **`41:50`** | `ب-ع-د`, `ح-س-ن`, `ذ-و-ق`, `ر-ب-ب`, `ر-ج-ع`, `ر-ح-م`, `س-و-ع`, `ض-ر-ر`, `ظ-ن-ن`, `ع-ذ-ب`, `ع-م-ل`, `ع-ن-د`, `غ-ل-ظ`, `ق-و-ل`, `ق-و-م`, `ك-ف-ر`, `م-س-س`, `ن-ب-أ`<br>Rasm: `ولئن أذقنه رحمة منا من بعد ضراء مسته ليقولن هذا لى وما أظن ٱلساعة قائمة ولئن رجعت إلى ربى إن لى عنده للحسنى فلننبئن ٱلذين كفروا بما عملوا ولنذيقنهم من عذاب غليظ` | Kural 14 'hak' çapraz kökünden kaçınıldı. | Keskin. |
| **`41:51`** | `أ-ن-س`, `ج-ن-ب`, `د-ع-و`, `ش-ر-ر`, `ع-ر-ض`, `م-س-س`, `ن-أ-ي`, `ن-ع-م`<br>Rasm: `وإذا أنعمنا على ٱلإنسن أعرض ونـا بجانبه وإذا مسه ٱلشر فذو دعاء عريض` | 41:49-51 psikolojik bütünlük. | Keskin. |
| **`41:52`** | `أ-ل-ه`, `ب-ع-د`, `ر-أ-ي`, `ش-ق-ق`, `ض-ل-ل`, `ع-ن-د`, `ق-و-ل`, `ك-ف-ر`, `ك-و-ن`<br>Rasm: `قل أرءيتم إن كان من عند ٱلله ثم كفرتم به من أضل ممن هو فى شقاق بعيد` | 46:10 ile paralel. | Güçlü soru. |
| **`41:53`** | `أ-ف-ق`, `أ-ي-ي`, `ب-ي-ن`, `ح-ق-ق`, `ر-أ-ي`, `ر-ب-ب`, `ش-ه-د`, `ش-ي-أ`, `ك-ف-ي`, `ك-ل-ل`, `ن-ف-س`<br>Rasm: `سنريهم ءايتنا فى ٱلءافاق وفى أنفسهم حتى يتبين لهم أنه ٱلحق أولم يكف بربك أنه على كل شىء شهيد` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`41:54`** | `ح-و-ط`, `ر-ب-ب`, `ش-ي-أ`, `ك-ل-ل`, `ل-ق-ي`, `م-ر-ي`<br>Rasm: `ألا إنهم فى مرية من لقاء ربهم ألا إنه بكل شىء محيط` | Surenin görkemli kapanışı. | Sarsıcı. |

---

## 42. Şûrâ Suresi (الشورى — `42:1`–`42:53`)
- **Kaynak:** `surahs/042_sura.json` | **Ayet Sayısı:** `53` | **Benzersiz Kök:** `206` | **Sürüm:** `v1.1`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`42:1`** | *(köksüz)*<br>Rasm: `حم` | Rasm uyumu tam. | Yalın açılış. |
| **`42:2`** | *(köksüz)*<br>Rasm: `عسق` | Rasm uyumu tam. | Yalın. |
| **`42:3`** | `أ-ل-ه`, `ح-ك-م`, `ع-ز-ز`, `ق-ب-ل`, `و-ح-ي`<br>Rasm: `كذلك يوحى إليك وإلى ٱلذين من قبلك ٱلله ٱلعزيز ٱلحكيم` | Kanonik karşılıklar tam. | Güçlü. |
| **`42:4`** | `أ-ر-ض`, `س-م-و`, `ع-ظ-م`, `ع-ل-و`<br>Rasm: `له ما فى ٱلسموت وما فى ٱلأرض وهو ٱلعلى ٱلعظيم` | Kök uyumu tam. | Duru. |
| **`42:5`** | `أ-ر-ض`, `أ-ل-ه`, `ح-م-د`, `ر-ب-ب`, `ر-ح-م`, `س-ب-ح`, `س-م-و`, `غ-ف-ر`, `ف-ط-ر`, `ف-و-ق`, `ك-و-د`, `م-ل-ك`<br>Rasm: `تكاد ٱلسموت يتفطرن من فوقهن وٱلملئكة يسبحون بحمد ربهم ويستغفرون لمن فى ٱلأرض ألا إن ٱلله هو ٱلغفور ٱلرحيم` | ف-ط-ر fiziksel yarılma çekirdeği korundu. | Görkemli. |
| **`42:6`** | `أ-خ-ذ`, `أ-ل-ه`, `ح-ف-ظ`, `د-و-ن`, `و-ك-ل`, `و-ل-ي`<br>Rasm: `وٱلذين ٱتخذوا من دونه أولياء ٱلله حفيظ عليهم وما أنت عليهم بوكيل` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:7`** | `أ-م-م`, `ج-م-ع`, `ج-ن-ن`, `ح-و-ل`, `ر-ي-ب`, `س-ع-ر`, `ع-ر-ب`, `ف-ر-ق`, `ق-ر-أ`, `ق-ر-ي`, `ن-ذ-ر`, `و-ح-ي`, `ي-و-م`<br>Rasm: `وكذلك أوحينا إليك قرءانا عربيا لتنذر أم ٱلقرى ومن حولها وتنذر يوم ٱلجمع لا ريب فيه فريق فى ٱلجنة وفريق فى ٱلسعير` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:8`** | `أ-ل-ه`, `أ-م-م`, `ج-ع-ل`, `د-خ-ل`, `ر-ح-م`, `ش-ي-أ`, `ظ-ل-م`, `ن-ص-ر`, `و-ح-د`, `و-ل-ي`<br>Rasm: `ولو شاء ٱلله لجعلهم أمة وحدة ولكن يدخل من يشاء فى رحمته وٱلظلمون ما لهم من ولى ولا نصير` | Kök uyumu tam. | Duru. |
| **`42:9`** | `أ-خ-ذ`, `أ-ل-ه`, `ح-ي-ي`, `د-و-ن`, `ش-ي-أ`, `ق-د-ر`, `ك-ل-ل`, `م-و-ت`, `و-ل-ي`<br>Rasm: `أم ٱتخذوا من دونه أولياء فٱلله هو ٱلولى وهو يحى ٱلموتى وهو على كل شىء قدير` | 42:6 ile و-ل-ي simetrisi korundu. | Güçlü. |
| **`42:10`** | `أ-ل-ه`, `ح-ك-م`, `خ-ل-ف`, `ر-ب-ب`, `ش-ي-أ`, `ن-و-ب`, `و-ك-ل`<br>Rasm: `وما ٱختلفتم فيه من شىء فحكمه إلى ٱلله ذلكم ٱلله ربى عليه توكلت وإليه أنيب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:11`** | `أ-ر-ض`, `ب-ص-ر`, `ج-ع-ل`, `ذ-ر-أ`, `ز-و-ج`, `س-م-ع`, `س-م-و`, `ش-ي-أ`, `ف-ط-ر`, `ل-ي-س`, `م-ث-ل`, `ن-ع-م`, `ن-ف-س`<br>Rasm: `فاطر ٱلسموت وٱلأرض جعل لكم من أنفسكم أزوجا ومن ٱلأنعم أزوجا يذرؤكم فيه ليس كمثله شىء وهو ٱلسميع ٱلبصير` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:12`** | `أ-ر-ض`, `ب-س-ط`, `ر-ز-ق`, `س-م-و`, `ش-ي-أ`, `ع-ل-م`, `ق-د-ر`, `ق-ل-د`, `ك-ل-ل`<br>Rasm: `له مقاليد ٱلسموت وٱلأرض يبسط ٱلرزق لمن يشاء ويقدر إنه بكل شىء عليم` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:13`** | `أ-ل-ه`, `ج-ب-ي`, `د-ع-و`, `د-ي-ن`, `ش-ر-ع`, `ش-ر-ك`, `ش-ي-أ`, `ف-ر-ق`, `ق-و-م`, `ك-ب-ر`, `ن-و-ب`, `ه-د-ي`, `و-ح-ي`, `و-ص-ي`<br>Rasm: `شرع لكم من ٱلدين ما وصى به نوحا وٱلذى أوحينا إليك وما وصينا به إبرهيم وموسى وعيسى أن أقيموا ٱلدين ولا تتفرقوا فيه كبر على ٱلمشركين ما تدعوهم إليه ٱلله يجتبى إليه من يشاء ويهدى إليه من ينيب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:14`** | `أ-ج-ل`, `ب-ع-د`, `ب-غ-ي`, `ب-ي-ن`, `ج-ي-أ`, `ر-ب-ب`, `ر-ي-ب`, `س-ب-ق`, `س-م-و`, `ش-ك-ك`, `ع-ل-م`, `ف-ر-ق`, `ق-ض-ي`, `ك-ت-ب`, `ك-ل-م`, `و-ر-ث`<br>Rasm: `وما تفرقوا إلا من بعد ما جاءهم ٱلعلم بغيا بينهم ولولا كلمة سبقت من ربك إلى أجل مسمى لقضى بينهم وإن ٱلذين أورثوا ٱلكتب من بعدهم لفى شك منه مريب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:15`** | `أ-ل-ه`, `أ-م-ر`, `أ-م-ن`, `ب-ي-ن`, `ت-ب-ع`, `ج-م-ع`, `ح-ج-ج`, `د-ع-و`, `ر-ب-ب`, `ص-ي-ر`, `ع-د-ل`, `ع-م-ل`, `ق-و-ل`, `ق-و-م`, `ك-ت-ب`, `ن-ز-ل`, `ه-و-ي`<br>Rasm: `فلذلك فٱدع وٱستقم كما أمرت ولا تتبع أهواءهم وقل ءامنت بما أنزل ٱلله من كتب وأمرت لأعدل بينكم ٱلله ربنا وربكم لنا أعملنا ولكم أعملكم لا حجة بيننا وبينكم ٱلله يجمع بيننا وإليه ٱلمصير` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:16`** | `أ-ل-ه`, `ب-ع-د`, `ج-و-ب`, `ح-ج-ج`, `د-ح-ض`, `ر-ب-ب`, `ش-د-د`, `ع-ذ-ب`, `ع-ن-د`, `غ-ض-ب`<br>Rasm: `وٱلذين يحاجون فى ٱلله من بعد ما ٱستجيب له حجتهم داحضة عند ربهم وعليهم غضب ولهم عذاب شديد` | د-ح-ض çekirdeği korundu. | Keskin. |
| **`42:17`** | `أ-ل-ه`, `ح-ق-ق`, `د-ر-ي`, `س-و-ع`, `ق-ر-ب`, `ك-ت-ب`, `ن-ز-ل`, `و-ز-ن`<br>Rasm: `ٱلله ٱلذى أنزل ٱلكتب بٱلحق وٱلميزان وما يدريك لعل ٱلساعة قريب` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:18`** | `أ-م-ن`, `ب-ع-د`, `ح-ق-ق`, `س-و-ع`, `ش-ف-ق`, `ض-ل-ل`, `ع-ج-ل`, `ع-ل-م`, `م-ر-ي`<br>Rasm: `يستعجل بها ٱلذين لا يؤمنون بها وٱلذين ءامنوا مشفقون منها ويعلمون أنها ٱلحق ألا إن ٱلذين يمارون فى ٱلساعة لفى ضلل بعيد` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:19`** | `أ-ل-ه`, `ر-ز-ق`, `ش-ي-أ`, `ع-ب-د`, `ع-ز-ز`, `ق-و-ي`, `ل-ط-ف`<br>Rasm: `ٱلله لطيف بعباده يرزق من يشاء وهو ٱلقوى ٱلعزيز` | Kural 14 'lütuf' yasağı gözetildi. | Sıcak. |
| **`42:20`** | `أ-ت-ي`, `أ-خ-ر`, `ح-ر-ث`, `د-ن-و`, `ر-و-د`, `ز-ي-د`, `ك-و-ن`, `ن-ص-ب`<br>Rasm: `من كان يريد حرث ٱلءاخرة نزد له فى حرثه ومن كان يريد حرث ٱلدنيا نؤته منها وما له فى ٱلءاخرة من نصيب` | ح-ر-ث tarım çekirdeği korundu. | Net. |
| **`42:21`** | `أ-ذ-ن`, `أ-ل-م`, `أ-ل-ه`, `ب-ي-ن`, `د-ي-ن`, `ش-ر-ع`, `ش-ر-ك`, `ظ-ل-م`, `ع-ذ-ب`, `ف-ص-ل`, `ق-ض-ي`, `ك-ل-م`<br>Rasm: `أم لهم شركؤا شرعوا لهم من ٱلدين ما لم يأذن به ٱلله ولولا كلمة ٱلفصل لقضى بينهم وإن ٱلظلمين لهم عذاب أليم` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:22`** | `أ-م-ن`, `ج-ن-ن`, `ر-أ-ي`, `ر-ب-ب`, `ر-و-ض`, `ش-ف-ق`, `ش-ي-أ`, `ص-ل-ح`, `ظ-ل-م`, `ع-م-ل`, `ع-ن-د`, `ف-ض-ل`, `ك-ب-ر`, `ك-س-ب`, `و-ق-ع`<br>Rasm: `ترى ٱلظلمين مشفقين مما كسبوا وهو واقع بهم وٱلذين ءامنوا وعملوا ٱلصلحت فى روضات ٱلجنات لهم ما يشاءون عند ربهم ذلك هو ٱلفضل ٱلكبير` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:23`** | `أ-ج-ر`, `أ-ل-ه`, `أ-م-ن`, `ب-ش-ر`, `ح-س-ن`, `ز-ي-د`, `س-أ-ل`, `ش-ك-ر`, `ص-ل-ح`, `ع-ب-د`, `ع-م-ل`, `غ-ف-ر`, `ق-ر-ب`, `ق-ر-ف`, `ق-و-ل`, `و-د-د`<br>Rasm: `ذلك ٱلذى يبشر ٱلله عباده ٱلذين ءامنوا وعملوا ٱلصلحت قل لا أسـلكم عليه أجرا إلا ٱلمودة فى ٱلقربى ومن يقترف حسنة نزد له فيها حسنا إن ٱلله غفور شكور` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:24`** | `أ-ل-ه`, `ب-ط-ل`, `ح-ق-ق`, `خ-ت-م`, `ش-ي-أ`, `ص-د-ر`, `ع-ل-م`, `ف-ر-ي`, `ق-ل-ب`, `ق-و-ل`, `ك-ذ-ب`, `ك-ل-م`, `م-ح-و`<br>Rasm: `أم يقولون ٱفترى على ٱلله كذبا فإن يشإ ٱلله يختم على قلبك ويمح ٱلله ٱلبطل ويحق ٱلحق بكلمته إنه عليم بذات ٱلصدور` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:25`** | `ت-و-ب`, `س-و-أ`, `ع-ب-د`, `ع-ف-و`, `ع-ل-م`, `ف-ع-ل`, `ق-ب-ل`<br>Rasm: `وهو ٱلذى يقبل ٱلتوبة عن عباده ويعفوا عن ٱلسيـات ويعلم ما تفعلون` | Kanonik karşılıklar tam. | Sıcak. |
| **`42:26`** | `أ-م-ن`, `ج-و-ب`, `ز-ي-د`, `ش-د-د`, `ص-ل-ح`, `ع-ذ-ب`, `ع-م-ل`, `ف-ض-ل`, `ك-ف-ر`<br>Rasm: `ويستجيب ٱلذين ءامنوا وعملوا ٱلصلحت ويزيدهم من فضله وٱلكفرون لهم عذاب شديد` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:27`** | `أ-ر-ض`, `أ-ل-ه`, `ب-س-ط`, `ب-ص-ر`, `ب-غ-ي`, `خ-ب-ر`, `ر-ز-ق`, `ش-ي-أ`, `ع-ب-د`, `ق-د-ر`, `ن-ز-ل`<br>Rasm: `ولو بسط ٱلله ٱلرزق لعباده لبغوا فى ٱلأرض ولكن ينزل بقدر ما يشاء إنه بعباده خبير بصير` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:28`** | `ب-ع-د`, `ح-م-د`, `ر-ح-م`, `غ-ي-ث`, `ق-ن-ط`, `ن-ز-ل`, `ن-ش-ر`, `و-ل-ي`<br>Rasm: `وهو ٱلذى ينزل ٱلغيث من بعد ما قنطوا وينشر رحمته وهو ٱلولى ٱلحميد` | غ-ي-ث çekirdeği korundu. | Aydınlık. |
| **`42:29`** | `أ-ر-ض`, `أ-ي-ي`, `ب-ث-ث`, `ج-م-ع`, `خ-ل-ق`, `د-ب-ب`, `س-م-و`, `ش-ي-أ`, `ق-د-ر`<br>Rasm: `ومن ءايته خلق ٱلسموت وٱلأرض وما بث فيهما من دابة وهو على جمعهم إذا يشاء قدير` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:30`** | `ص-و-ب`, `ع-ف-و`, `ك-ث-ر`, `ك-س-ب`, `ي-د-ي`<br>Rasm: `وما أصبكم من مصيبة فبما كسبت أيديكم ويعفوا عن كثير` | Özlü sorumluluk yasası. | Net. |
| **`42:31`** | `أ-ر-ض`, `أ-ل-ه`, `د-و-ن`, `ع-ج-ز`, `ن-ص-ر`, `و-ل-ي`<br>Rasm: `وما أنتم بمعجزين فى ٱلأرض وما لكم من دون ٱلله من ولى ولا نصير` | 46:32 ile tutarlı. | Keskin. |
| **`42:32`** | `أ-ي-ي`, `ب-ح-ر`, `ج-ر-ي`, `ع-ل-م`<br>Rasm: `ومن ءايته ٱلجوار فى ٱلبحر كٱلأعلم` | 55:24 ile tutarlılık korundu. | Görkemli. |
| **`42:33`** | `أ-ي-ي`, `ر-ك-د`, `ر-و-ح`, `س-ك-ن`, `ش-ك-ر`, `ش-ي-أ`, `ص-ب-ر`, `ظ-ل-ل`, `ظ-ه-ر`, `ك-ل-ل`<br>Rasm: `إن يشأ يسكن ٱلريح فيظللن رواكد على ظهره إن فى ذلك لءايت لكل صبار شكور` | Kural 14 arı Türkçe. | Duru. |
| **`42:34`** | `ع-ف-و`, `ك-ث-ر`, `ك-س-ب`, `و-ب-ق`<br>Rasm: `أو يوبقهن بما كسبوا ويعف عن كثير` | و-ب-ق çekirdeği korundu. | Akıcı. |
| **`42:35`** | `أ-ي-ي`, `ج-د-ل`, `ح-ي-ص`, `ع-ل-م`<br>Rasm: `ويعلم ٱلذين يجدلون فى ءايتنا ما لهم من محيص` | 50:36 ile ح-ي-ص tutarlı. | Net. |
| **`42:36`** | `أ-ت-ي`, `أ-ل-ه`, `أ-م-ن`, `ب-ق-ي`, `ح-ي-ي`, `خ-ي-ر`, `د-ن-و`, `ر-ب-ب`, `ش-ي-أ`, `ع-ن-د`, `م-ت-ع`, `و-ك-ل`<br>Rasm: `فما أوتيتم من شىء فمتع ٱلحيوة ٱلدنيا وما عند ٱلله خير وأبقى للذين ءامنوا وعلى ربهم يتوكلون` | Kök çekirdekleri eksiksiz. | Duru. |
| **`42:37`** | `أ-ث-م`, `ج-ن-ب`, `غ-ض-ب`, `غ-ف-ر`, `ف-ح-ش`, `ك-ب-ر`<br>Rasm: `وٱلذين يجتنبون كبئر ٱلإثم وٱلفوحش وإذا ما غضبوا هم يغفرون` | 53:32 ile birebir uyum. | Sıcak. |
| **`42:38`** | `أ-م-ر`, `ب-ي-ن`, `ج-و-ب`, `ر-ب-ب`, `ر-ز-ق`, `ش-و-ر`, `ص-ل-و`, `ق-و-م`, `ن-ف-ق`<br>Rasm: `وٱلذين ٱستجابوا لربهم وأقاموا ٱلصلوة وأمرهم شورى بينهم ومما رزقنهم ينفقون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:39`** | `ب-غ-ي`, `ص-و-ب`, `ن-ص-ر`<br>Rasm: `وٱلذين إذا أصابهم ٱلبغى هم ينتصرون` | Kural 14 'hak' çapraz kökünden kaçınıldı. | Güçlü. |
| **`42:40`** | `أ-ج-ر`, `أ-ل-ه`, `ج-ز-ي`, `ح-ب-ب`, `س-و-أ`, `ص-ل-ح`, `ظ-ل-م`, `ع-ف-و`, `م-ث-ل`<br>Rasm: `وجزؤا سيئة سيئة مثلها فمن عفا وأصلح فأجره على ٱلله إنه لا يحب ٱلظلمين` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:41`** | `ب-ع-د`, `س-ب-ل`, `ظ-ل-م`, `ن-ص-ر`<br>Rasm: `ولمن ٱنتصر بعد ظلمه فأولئك ما عليهم من سبيل` | 42:40-43 adalet ve erdem dengesi korundu. | Net. |
| **`42:42`** | `أ-ر-ض`, `أ-ل-م`, `ب-غ-ي`, `ح-ق-ق`, `س-ب-ل`, `ظ-ل-م`, `ع-ذ-ب`, `غ-ي-ر`, `ن-و-س`<br>Rasm: `إنما ٱلسبيل على ٱلذين يظلمون ٱلناس ويبغون فى ٱلأرض بغير ٱلحق أولئك لهم عذاب أليم` | Kök uyumu tam. | Keskin. |
| **`42:43`** | `أ-م-ر`, `ص-ب-ر`, `ع-ز-م`, `غ-ف-ر`<br>Rasm: `ولمن صبر وغفر إن ذلك لمن عزم ٱلأمور` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:44`** | `أ-ل-ه`, `ب-ع-د`, `ر-أ-ي`, `ر-د-د`, `س-ب-ل`, `ض-ل-ل`, `ظ-ل-م`, `ع-ذ-ب`, `ق-و-ل`, `و-ل-ي`<br>Rasm: `ومن يضلل ٱلله فما له من ولى من بعده وترى ٱلظلمين لما رأوا ٱلعذاب يقولون هل إلى مرد من سبيل` | Canlı sahne. | Sarsıcı. |
| **`42:45`** | `أ-م-ن`, `أ-ه-ل`, `خ-س-ر`, `خ-ش-ع`, `خ-ف-ي`, `ذ-ل-ل`, `ر-أ-ي`, `ط-ر-ف`, `ظ-ل-م`, `ع-ذ-ب`, `ع-ر-ض`, `ق-و-ل`, `ق-و-م`, `ن-ظ-ر`, `ن-ف-س`, `ي-و-م`<br>Rasm: `وترىهم يعرضون عليها خشعين من ٱلذل ينظرون من طرف خفى وقال ٱلذين ءامنوا إن ٱلخسرين ٱلذين خسروا أنفسهم وأهليهم يوم ٱلقيمة ألا إن ٱلظلمين فى عذاب مقيم` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:46`** | `أ-ل-ه`, `د-و-ن`, `س-ب-ل`, `ض-ل-ل`, `ك-و-ن`, `ن-ص-ر`, `و-ل-ي`<br>Rasm: `وما كان لهم من أولياء ينصرونهم من دون ٱلله ومن يضلل ٱلله فما له من سبيل` | Kök uyumu tam. | Keskin. |
| **`42:47`** | `أ-ت-ي`, `أ-ل-ه`, `ج-و-ب`, `ر-ب-ب`, `ر-د-د`, `ق-ب-ل`, `ل-ج-أ`, `ن-ك-ر`, `ي-و-م`<br>Rasm: `ٱستجيبوا لربكم من قبل أن يأتى يوم لا مرد له من ٱلله ما لكم من ملجإ يومئذ وما لكم من نكير` | ل-ج-أ çekirdeği korundu. | Sarsıcı. |
| **`42:48`** | `أ-ن-س`, `ب-ل-غ`, `ح-ف-ظ`, `ذ-و-ق`, `ر-ح-م`, `ر-س-ل`, `س-و-أ`, `ص-و-ب`, `ع-ر-ض`, `ف-ر-ح`, `ق-د-م`, `ك-ف-ر`, `ي-د-ي`<br>Rasm: `فإن أعرضوا فما أرسلنك عليهم حفيظا إن عليك إلا ٱلبلغ وإنا إذا أذقنا ٱلإنسن منا رحمة فرح بها وإن تصبهم سيئة بما قدمت أيديهم فإن ٱلإنسن كفور` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:49`** | `أ-ر-ض`, `أ-ل-ه`, `أ-ن-ث`, `خ-ل-ق`, `ذ-ك-ر`, `س-م-و`, `ش-ي-أ`, `م-ل-ك`, `و-ه-ب`<br>Rasm: `لله ملك ٱلسموت وٱلأرض يخلق ما يشاء يهب لمن يشاء إنثا ويهب لمن يشاء ٱلذكور` | Kural 14 'bahşetmek' yasağı gözetildi. | Duru. |
| **`42:50`** | `أ-ن-ث`, `ج-ع-ل`, `ذ-ك-ر`, `ز-و-ج`, `ش-ي-أ`, `ع-ق-م`, `ع-ل-م`, `ق-د-ر`<br>Rasm: `أو يزوجهم ذكرانا وإنثا ويجعل من يشاء عقيما إنه عليم قدير` | 42:49 ile bütünlük korundu. | Akıcı. |
| **`42:51`** | `أ-ذ-ن`, `أ-ل-ه`, `ب-ش-ر`, `ح-ج-ب`, `ح-ك-م`, `ر-س-ل`, `ش-ي-أ`, `ع-ل-و`, `ك-ل-م`, `ك-و-ن`, `و-ح-ي`, `و-ر-ي`<br>Rasm: `وما كان لبشر أن يكلمه ٱلله إلا وحيا أو من ورائ حجاب أو يرسل رسولا فيوحى بإذنه ما يشاء إنه على حكيم` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:52`** | `أ-م-ر`, `أ-م-ن`, `ج-ع-ل`, `د-ر-ي`, `ر-و-ح`, `ش-ي-أ`, `ص-ر-ط`, `ع-ب-د`, `ق-و-م`, `ك-ت-ب`, `ك-و-ن`, `ن-و-ر`, `ه-د-ي`, `و-ح-ي`<br>Rasm: `وكذلك أوحينا إليك روحا من أمرنا ما كنت تدرى ما ٱلكتب ولا ٱلإيمن ولكن جعلنه نورا نهدى به من نشاء من عبادنا وإنك لتهدى إلى صرط مستقيم` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`42:53`** | `أ-ر-ض`, `أ-ل-ه`, `أ-م-ر`, `س-م-و`, `ص-ر-ط`, `ص-ي-ر`<br>Rasm: `صرط ٱلله ٱلذى له ما فى ٱلسموت وما فى ٱلأرض ألا إلى ٱلله تصير ٱلأمور` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |

---

## 43. Zuhruf Suresi (الزخرف — `43:1`–`43:89`)
- **Kaynak:** `surahs/043_zuhruf.json` | **Ayet Sayısı:** `89` | **Benzersiz Kök:** `225` | **Sürüm:** `v1.1`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`43:1`** | *(köksüz)*<br>Rasm: `حم` | Rasm uyumu tam. | Yalın açılış. |
| **`43:2`** | `ب-ي-ن`, `ك-ت-ب`<br>Rasm: `وٱلكتب ٱلمبين` | Kök uyumu tam. | Duru. |
| **`43:3`** | `ج-ع-ل`, `ع-ر-ب`, `ع-ق-ل`, `ق-ر-أ`<br>Rasm: `إنا جعلنه قرءنا عربيا لعلكم تعقلون` | Kanonik karşılıklar tam. | Net. |
| **`43:4`** | `أ-م-م`, `ح-ك-م`, `ع-ل-و`, `ك-ت-ب`<br>Rasm: `وإنه فى أم ٱلكتب لدينا لعلى حكيم` | أُمِّ ٱلْكِتَٰبِ korundu. | Güçlü. |
| **`43:5`** | `ذ-ك-ر`, `س-ر-ف`, `ص-ف-ح`, `ض-ر-ب`, `ق-و-م`, `ك-و-ن`<br>Rasm: `أفنضرب عنكم ٱلذكر صفحا أن كنتم قوما مسرفين` | Kural 14 arı Türkçe. | Duru soru. |
| **`43:6`** | `أ-و-ل`, `ر-س-ل`, `ن-ب-أ`<br>Rasm: `وكم أرسلنا من نبى فى ٱلأولين` | Kanonik ن-ب-أ. | Duru. |
| **`43:7`** | `أ-ت-ي`, `ك-و-ن`, `ن-ب-أ`, `ه-ز-أ`<br>Rasm: `وما يأتيهم من نبى إلا كانوا به يستهزءون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:8`** | `أ-و-ل`, `ب-ط-ش`, `ش-د-د`, `م-ث-ل`, `م-ض-ي`, `ه-ل-ك`<br>Rasm: `فأهلكنا أشد منهم بطشا ومضى مثل ٱلأولين` | Kök çekirdekleri eksiksiz. | Güçlü. |
| **`43:9`** | `أ-ر-ض`, `خ-ل-ق`, `س-أ-ل`, `س-م-و`, `ع-ز-ز`, `ع-ل-م`, `ق-و-ل`<br>Rasm: `ولئن سألتهم من خلق ٱلسموت وٱلأرض ليقولن خلقهن ٱلعزيز ٱلعليم` | Kök uyumu tam. | Net. |
| **`43:10`** | `أ-ر-ض`, `ج-ع-ل`, `س-ب-ل`, `م-ه-د`, `ه-د-ي`<br>Rasm: `ٱلذى جعل لكم ٱلأرض مهدا وجعل لكم فيها سبلا لعلكم تهتدون` | م-ه-د çekirdeği korundu. | Duru Türkçe. |
| **`43:11`** | `ب-ل-د`, `خ-ر-ج`, `س-م-و`, `ق-د-ر`, `م-و-ت`, `م-و-ه`, `ن-ز-ل`, `ن-ش-ر`<br>Rasm: `وٱلذى نزل من ٱلسماء ماء بقدر فأنشرنا به بلدة ميتا كذلك تخرجون` | 50:11 ile bütünlük korundu. | Aydınlık. |
| **`43:12`** | `ج-ع-ل`, `خ-ل-ق`, `ر-ك-ب`, `ز-و-ج`, `ف-ل-ك`, `ك-ل-ل`, `ن-ع-م`<br>Rasm: `وٱلذى خلق ٱلأزوج كلها وجعل لكم من ٱلفلك وٱلأنعم ما تركبون` | Kural 14 'hayvan' yasağı gözetildi. | Akıcı. |
| **`43:13`** | `ذ-ك-ر`, `ر-ب-ب`, `س-ب-ح`, `س-خ-ر`, `س-و-ي`, `ظ-ه-ر`, `ق-ر-ن`, `ق-و-ل`, `ك-و-ن`, `ن-ع-م`<br>Rasm: `لتستوا على ظهوره ثم تذكروا نعمة ربكم إذا ٱستويتم عليه وتقولوا سبحن ٱلذى سخر لنا هذا وما كنا له مقرنين` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:14`** | `ر-ب-ب`, `ق-ل-ب`<br>Rasm: `وإنا إلى ربنا لمنقلبون` | 43:13 ile doğrudan bütünlük. | Duru. |
| **`43:15`** | `أ-ن-س`, `ب-ي-ن`, `ج-ز-أ`, `ج-ع-ل`, `ع-ب-د`, `ك-ف-ر`<br>Rasm: `وجعلوا له من عباده جزءا إن ٱلإنسن لكفور مبين` | Kural 14 'parça' ve 'nankör' yasakları gözetildi. | Keskin. |
| **`43:16`** | `أ-خ-ذ`, `ب-ن-ي`, `خ-ل-ق`, `ص-ف-و`<br>Rasm: `أم ٱتخذ مما يخلق بنات وأصفىكم بٱلبنين` | 53:21/52:39 ile paralel retorik. | Keskin. |
| **`43:17`** | `أ-ح-د`, `ب-ش-ر`, `ر-ح-م`, `س-و-د`, `ض-ر-ب`, `ظ-ل-ل`, `ك-ظ-م`, `م-ث-ل`, `و-ج-ه`<br>Rasm: `وإذا بشر أحدهم بما ضرب للرحمن مثلا ظل وجهه مسودا وهو كظيم` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:18`** | `ب-ي-ن`, `ح-ل-ي`, `خ-ص-م`, `غ-ي-ر`, `ن-ش-أ`<br>Rasm: `أومن ينشؤا فى ٱلحلية وهو فى ٱلخصام غير مبين` | Kök çekirdekleri eksiksiz. | Net. |
| **`43:19`** | `أ-ن-ث`, `ج-ع-ل`, `خ-ل-ق`, `ر-ح-م`, `س-أ-ل`, `ش-ه-د`, `ع-ب-د`, `ك-ت-ب`, `م-ل-ك`<br>Rasm: `وجعلوا ٱلملئكة ٱلذين هم عبد ٱلرحمن إنثا أشهدوا خلقهم ستكتب شهدتهم ويسـلون` | 53:27 ile paralel bağlam. | Keskin. |
| **`43:20`** | `خ-ر-ص`, `ر-ح-م`, `ش-ي-أ`, `ع-ب-د`, `ع-ل-م`, `ق-و-ل`<br>Rasm: `وقالوا لو شاء ٱلرحمن ما عبدنهم ما لهم بذلك من علم إن هم إلا يخرصون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:21`** | `أ-ت-ي`, `ق-ب-ل`, `ك-ت-ب`, `م-س-ك`<br>Rasm: `أم ءاتينهم كتبا من قبله فهم به مستمسكون` | Kök uyumu tam. | Akıcı. |
| **`43:22`** | `أ-ب-و`, `أ-ث-ر`, `أ-م-م`, `ق-و-ل`, `ه-د-ي`, `و-ج-د`<br>Rasm: `بل قالوا إنا وجدنا ءاباءنا على أمة وإنا على ءاثرهم مهتدون` | أُمَّةٍ bağlamı net verildi. | Duru. |
| **`43:23`** | `أ-ب-و`, `أ-ث-ر`, `أ-م-م`, `ت-ر-ف`, `ر-س-ل`, `ق-ب-ل`, `ق-د-و`, `ق-ر-ي`, `ق-و-ل`, `ن-ذ-ر`, `و-ج-د`<br>Rasm: `وكذلك ما أرسلنا من قبلك فى قرية من نذير إلا قال مترفوها إنا وجدنا ءاباءنا على أمة وإنا على ءاثرهم مقتدون` | ت-ر-ف çekirdeği korundu. | Güçlü. |
| **`43:24`** | `أ-ب-و`, `ج-ي-أ`, `ر-س-ل`, `ق-و-ل`, `ك-ف-ر`, `ه-د-ي`, `و-ج-د`<br>Rasm: `قل أولو جئتكم بأهدى مما وجدتم عليه ءاباءكم قالوا إنا بما أرسلتم به كفرون` | Canlı diyalog. | Duru Türkçe. |
| **`43:25`** | `ع-ق-ب`, `ك-ذ-ب`, `ك-و-ن`, `ك-ي-ف`, `ن-ظ-ر`, `ن-ق-م`<br>Rasm: `فٱنتقمنا منهم فٱنظر كيف كان عقبة ٱلمكذبين` | Kök uyumu tam. | Keskin. |
| **`43:26`** | `أ-ب-و`, `ب-ر-أ`, `ع-ب-د`, `ق-و-ل`, `ق-و-م`<br>Rasm: `وإذ قال إبرهيم لأبيه وقومه إننى براء مما تعبدون` | 60:4 ile tutarlılık korundu. | Net. |
| **`43:27`** | `ف-ط-ر`, `ه-د-ي`<br>Rasm: `إلا ٱلذى فطرنى فإنه سيهدين` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:28`** | `ب-ق-ي`, `ج-ع-ل`, `ر-ج-ع`, `ع-ق-ب`, `ك-ل-م`<br>Rasm: `وجعلها كلمة باقية فى عقبه لعلهم يرجعون` | Kök çekirdekleri eksiksiz. | Duru. |
| **`43:29`** | `أ-ب-و`, `ب-ي-ن`, `ج-ي-أ`, `ح-ق-ق`, `ر-س-ل`, `م-ت-ع`<br>Rasm: `بل متعت هؤلاء وءاباءهم حتى جاءهم ٱلحق ورسول مبين` | Kök uyumu tam. | Akıcı. |
| **`43:30`** | `ج-ي-أ`, `ح-ق-ق`, `س-ح-ر`, `ق-و-ل`, `ك-ف-ر`<br>Rasm: `ولما جاءهم ٱلحق قالوا هذا سحر وإنا به كفرون` | 46:7 ile tutarlı. | Keskin. |
| **`43:31`** | `ر-ج-ل`, `ع-ظ-م`, `ق-ر-أ`, `ق-ر-ي`, `ق-و-ل`, `ن-ز-ل`<br>Rasm: `وقالوا لولا نزل هذا ٱلقرءان على رجل من ٱلقريتين عظيم` | Kural 14 'adam' çapraz kökünden kaçınıldı. | Duru. |
| **`43:32`** | `أ-خ-ذ`, `ب-ع-ض`, `ب-ي-ن`, `ج-م-ع`, `ح-ي-ي`, `خ-ي-ر`, `د-ر-ج`, `د-ن-و`, `ر-ب-ب`, `ر-ح-م`, `ر-ف-ع`, `س-خ-ر`, `ع-ي-ش`, `ف-و-ق`, `ق-س-م`<br>Rasm: `أهم يقسمون رحمت ربك نحن قسمنا بينهم معيشتهم فى ٱلحيوة ٱلدنيا ورفعنا بعضهم فوق بعض درجت ليتخذ بعضهم بعضا سخريا ورحمت ربك خير مما يجمعون` | Kural 14 'derece' yasağı gözetildi. | Duru ve güçlü. |
| **`43:33`** | `أ-م-م`, `ب-ي-ت`, `ج-ع-ل`, `ر-ح-م`, `س-ق-ف`, `ظ-ه-ر`, `ع-ر-ج`, `ف-ض-ض`, `ك-ف-ر`, `ك-و-ن`, `ن-و-س`, `و-ح-د`<br>Rasm: `ولولا أن يكون ٱلناس أمة وحدة لجعلنا لمن يكفر بٱلرحمن لبيوتهم سقفا من فضة ومعارج عليها يظهرون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:34`** | `ب-و-ب`, `ب-ي-ت`, `س-ر-ر`, `و-ك-أ`<br>Rasm: `ولبيوتهم أبوبا وسررا عليها يتكـون` | Kural 14 'sedir' yasağı gözetildi. | Akıcı. |
| **`43:35`** | `أ-خ-ر`, `ح-ي-ي`, `د-ن-و`, `ر-ب-ب`, `ز-خ-ر-ف`, `ع-ن-د`, `ك-ل-ل`, `م-ت-ع`, `و-ق-ي`<br>Rasm: `وزخرفا وإن كل ذلك لما متع ٱلحيوة ٱلدنيا وٱلءاخرة عند ربك للمتقين` | ز-خ-ر-ف çekirdeği korundu. | Sarsıcı. |
| **`43:36`** | `ذ-ك-ر`, `ر-ح-م`, `ش-ط-ن`, `ع-ش-و`, `ق-ر-ن`, `ق-ي-ض`<br>Rasm: `ومن يعش عن ذكر ٱلرحمن نقيض له شيطنا فهو له قرين` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:37`** | `ح-س-ب`, `س-ب-ل`, `ص-د-د`, `ه-د-ي`<br>Rasm: `وإنهم ليصدونهم عن ٱلسبيل ويحسبون أنهم مهتدون` | Kök uyumu tam. | Keskin. |
| **`43:38`** | `ب-أ-س`, `ب-ع-د`, `ب-ي-ن`, `ج-ي-أ`, `ش-ر-ق`, `ق-ر-ن`, `ق-و-ل`<br>Rasm: `حتى إذا جاءنا قال يليت بينى وبينك بعد ٱلمشرقين فبئس ٱلقرين` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:39`** | `ش-ر-ك`, `ظ-ل-م`, `ع-ذ-ب`, `ن-ف-ع`, `ي-و-م`<br>Rasm: `ولن ينفعكم ٱليوم إذ ظلمتم أنكم فى ٱلعذاب مشتركون` | لَن vurgusu korundu. | Sarsıcı. |
| **`43:40`** | `ب-ي-ن`, `س-م-ع`, `ص-م-م`, `ض-ل-ل`, `ع-م-ي`, `ك-و-ن`, `ه-د-ي`<br>Rasm: `أفأنت تسمع ٱلصم أو تهدى ٱلعمى ومن كان فى ضلل مبين` | Kök çekirdekleri eksiksiz. | Net soru. |
| **`43:41`** | `ذ-ه-ب`, `ن-ق-م`<br>Rasm: `فإما نذهبن بك فإنا منهم منتقمون` | 43:25 ile ن-ق-م bağı korundu. | Güçlü. |
| **`43:42`** | `ر-أ-ي`, `ق-د-ر`, `و-ع-د`<br>Rasm: `أو نرينك ٱلذى وعدنهم فإنا عليهم مقتدرون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:43`** | `ص-ر-ط`, `ق-و-م`, `م-س-ك`, `و-ح-ي`<br>Rasm: `فٱستمسك بٱلذى أوحى إليك إنك على صرط مستقيم` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:44`** | `ذ-ك-ر`, `س-أ-ل`, `ق-و-م`<br>Rasm: `وإنه لذكر لك ولقومك وسوف تسـلون` | سَوْفَ vurgusu korundu. | Net. |
| **`43:45`** | `أ-ل-ه`, `ج-ع-ل`, `د-و-ن`, `ر-ح-م`, `ر-س-ل`, `س-أ-ل`, `ع-ب-د`, `ق-ب-ل`<br>Rasm: `وسـل من أرسلنا من قبلك من رسلنا أجعلنا من دون ٱلرحمن ءالهة يعبدون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:46`** | `أ-ي-ي`, `ر-ب-ب`, `ر-س-ل`, `ع-ل-م`, `ق-و-ل`, `م-ل-أ`<br>Rasm: `ولقد أرسلنا موسى بـايتنا إلى فرعون وملإيه فقال إنى رسول رب ٱلعلمين` | Kanonik karşılıklar tam. | Akıcı. |
| **`43:47`** | `أ-ي-ي`, `ج-ي-أ`, `ض-ح-ك`<br>Rasm: `فلما جاءهم بـايتنا إذا هم منها يضحكون` | Canlı anlatı. | Duru. |
| **`43:48`** | `أ-خ-ذ`, `أ-خ-و`, `أ-ي-ي`, `ر-أ-ي`, `ر-ج-ع`, `ع-ذ-ب`, `ك-ب-ر`<br>Rasm: `وما نريهم من ءاية إلا هى أكبر من أختها وأخذنهم بٱلعذاب لعلهم يرجعون` | أُخْتِهَا 'bir öncekinden' doğal aktarıldı. | Akıcı. |
| **`43:49`** | `د-ع-و`, `ر-ب-ب`, `س-ح-ر`, `ع-ن-د`, `ع-ه-د`, `ق-و-ل`, `ه-د-ي`<br>Rasm: `وقالوا يأيه ٱلساحر ٱدع لنا ربك بما عهد عندك إننا لمهتدون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:50`** | `ع-ذ-ب`, `ك-ش-ف`, `ن-ك-ث`<br>Rasm: `فلما كشفنا عنهم ٱلعذاب إذا هم ينكثون` | 44:15 ile paralel yapı. | Keskin. |
| **`43:51`** | `ب-ص-ر`, `ت-ح-ت`, `ج-ر-ي`, `ق-و-ل`, `ق-و-م`, `ل-ي-س`, `م-ص-ر`, `م-ل-ك`, `ن-د-و`, `ن-ه-ر`<br>Rasm: `ونادى فرعون فى قومه قال يقوم أليس لى ملك مصر وهذه ٱلأنهر تجرى من تحتى أفلا تبصرون` | Firavun hitabı net korundu. | Güçlü. |
| **`43:52`** | `ب-ي-ن`, `خ-ي-ر`, `ك-و-د`, `م-ه-ن`<br>Rasm: `أم أنا خير من هذا ٱلذى هو مهين ولا يكاد يبين` | Kural 14 'meram' Arapça ödüncünden kaçınıldı. | Canlı. |
| **`43:53`** | `ج-ي-أ`, `ذ-ه-ب`, `س-و-ر`, `ق-ر-ن`, `ل-ق-ي`, `م-ل-ك`<br>Rasm: `فلولا ألقى عليه أسورة من ذهب أو جاء معه ٱلملئكة مقترنين` | Kök çekirdekleri eksiksiz. | Canlı. |
| **`43:54`** | `خ-ف-ف`, `ط-و-ع`, `ف-س-ق`, `ق-و-م`, `ك-و-ن`<br>Rasm: `فٱستخف قومه فأطاعوه إنهم كانوا قوما فسقين` | Kural 14 'hafif' ödüncünden kaçınıldı. | Keskin. |
| **`43:55`** | `أ-س-ف`, `ج-م-ع`, `غ-ر-ق`, `ن-ق-م`<br>Rasm: `فلما ءاسفونا ٱنتقمنا منهم فأغرقنهم أجمعين` | أ-س-ف IV. bab çekirdeği korundu. | Sarsıcı. |
| **`43:56`** | `أ-خ-ر`, `ج-ع-ل`, `س-ل-ف`, `م-ث-ل`<br>Rasm: `فجعلنهم سلفا ومثلا للءاخرين` | س-ل-ف çekirdeği korundu. | Duru. |
| **`43:57`** | `ب-ن-ي`, `ص-د-د`, `ض-ر-ب`, `ق-و-م`, `م-ث-ل`<br>Rasm: `ولما ضرب ٱبن مريم مثلا إذا قومك منه يصدون` | يَصِدُّونَ bağlamı tam verildi. | Canlı. |
| **`43:58`** | `أ-ل-ه`, `ج-د-ل`, `خ-ص-م`, `خ-ي-ر`, `ض-ر-ب`, `ق-و-ل`, `ق-و-م`<br>Rasm: `وقالوا ءألهتنا خير أم هو ما ضربوه لك إلا جدلا بل هم قوم خصمون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:59`** | `ب-ن-ي`, `ج-ع-ل`, `ع-ب-د`, `م-ث-ل`, `ن-ع-م`<br>Rasm: `إن هو إلا عبد أنعمنا عليه وجعلنه مثلا لبنى إسرءيل` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:60`** | `أ-ر-ض`, `ج-ع-ل`, `خ-ل-ف`, `ش-ي-أ`, `م-ل-ك`<br>Rasm: `ولو نشاء لجعلنا منكم ملئكة فى ٱلأرض يخلفون` | خ-ل-ف çekirdeği korundu. | Duru. |
| **`43:61`** | `ت-ب-ع`, `س-و-ع`, `ص-ر-ط`, `ع-ل-م`, `ق-و-م`, `م-ر-ي`<br>Rasm: `وإنه لعلم للساعة فلا تمترن بها وٱتبعون هذا صرط مستقيم` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:62`** | `ب-ي-ن`, `ش-ط-ن`, `ص-د-د`, `ع-د-و`<br>Rasm: `ولا يصدنكم ٱلشيطن إنه لكم عدو مبين` | Kural 14 uyumu tam. | Net. |
| **`43:63`** | `أ-ل-ه`, `ب-ع-ض`, `ب-ي-ن`, `ج-ي-أ`, `ح-ك-م`, `خ-ل-ف`, `ط-و-ع`, `ق-و-ل`, `و-ق-ي`<br>Rasm: `ولما جاء عيسى بٱلبينت قال قد جئتكم بٱلحكمة ولأبين لكم بعض ٱلذى تختلفون فيه فٱتقوا ٱلله وأطيعون` | Kök çekirdekleri eksiksiz. | Duru. |
| **`43:64`** | `أ-ل-ه`, `ر-ب-ب`, `ص-ر-ط`, `ع-ب-د`, `ق-و-م`<br>Rasm: `إن ٱلله هو ربى وربكم فٱعبدوه هذا صرط مستقيم` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:65`** | `أ-ل-م`, `ب-ي-ن`, `ح-ز-ب`, `خ-ل-ف`, `ظ-ل-م`, `ع-ذ-ب`, `ي-و-م`<br>Rasm: `فٱختلف ٱلأحزاب من بينهم فويل للذين ظلموا من عذاب يوم أليم` | 58:19/22 ile ح-ز-ب tutarlı. | Sarsıcı. |
| **`43:66`** | `أ-ت-ي`, `ب-غ-ت`, `س-و-ع`, `ش-ع-ر`, `ن-ظ-ر`<br>Rasm: `هل ينظرون إلا ٱلساعة أن تأتيهم بغتة وهم لا يشعرون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:67`** | `ب-ع-ض`, `خ-ل-ل`, `ع-د-و`, `و-ق-ي`<br>Rasm: `ٱلأخلاء يومئذ بعضهم لبعض عدو إلا ٱلمتقين` | Kural 14 'dost' ve 'düşman' yasakları tam gözetildi. | Sarsıcı. |
| **`43:68`** | `ح-ز-ن`, `خ-و-ف`, `ع-ب-د`, `ي-و-م`<br>Rasm: `يعباد لا خوف عليكم ٱليوم ولا أنتم تحزنون` | 46:13 ile uyumlu. | Sıcak ve aydınlık. |
| **`43:69`** | `أ-م-ن`, `أ-ي-ي`, `س-ل-م`, `ك-و-ن`<br>Rasm: `ٱلذين ءامنوا بـايتنا وكانوا مسلمين` | Kanonik karşılıklar tam. | Duru. |
| **`43:70`** | `ج-ن-ن`, `ح-ب-ر`, `د-خ-ل`, `ز-و-ج`<br>Rasm: `ٱدخلوا ٱلجنة أنتم وأزوجكم تحبرون` | ح-ب-ر çekirdeği korundu. | Aydınlık. |
| **`43:71`** | `خ-ل-د`, `ذ-ه-ب`, `ش-ه-و`, `ص-ح-ف`, `ط-و-ف`, `ع-ي-ن`, `ك-و-ب`, `ل-ذ-ذ`, `ن-ف-س`<br>Rasm: `يطاف عليهم بصحاف من ذهب وأكواب وفيها ما تشتهيه ٱلأنفس وتلذ ٱلأعين وأنتم فيها خلدون` | Kural 14 arı Türkçe uyumu tam. | Canlı. |
| **`43:72`** | `ج-ن-ن`, `ع-م-ل`, `ك-و-ن`, `و-ر-ث`<br>Rasm: `وتلك ٱلجنة ٱلتى أورثتموها بما كنتم تعملون` | 44:28 ile و-ر-ث tutarlı. | Duru. |
| **`43:73`** | `أ-ك-ل`, `ف-ك-ه`, `ك-ث-ر`<br>Rasm: `لكم فيها فكهة كثيرة منها تأكلون` | Kök uyumu tam. | Yalın. |
| **`43:74`** | `ج-ر-م`, `خ-ل-د`, `ع-ذ-ب`<br>Rasm: `إن ٱلمجرمين فى عذاب جهنم خلدون` | 43:70-73 ile Mesânî karşıtlığı. | Sarsıcı. |
| **`43:75`** | `ب-ل-س`, `ف-ت-ر`<br>Rasm: `لا يفتر عنهم وهم فيه مبلسون` | ف-ت-ر ve ب-ل-س çekirdekleri korundu. | Ağır ve net. |
| **`43:76`** | `ظ-ل-م`, `ك-و-ن`<br>Rasm: `وما ظلمنهم ولكن كانوا هم ٱلظلمين` | Adalet vurgusu net. | Özlü. |
| **`43:77`** | `ر-ب-ب`, `ق-ض-ي`, `ق-و-ل`, `م-ك-ث`, `م-ل-ك`, `ن-د-و`<br>Rasm: `ونادوا يملك ليقض علينا ربك قال إنكم مكثون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:78`** | `ج-ي-أ`, `ح-ق-ق`, `ك-ث-ر`, `ك-ر-ه`<br>Rasm: `لقد جئنكم بٱلحق ولكن أكثركم للحق كرهون` | Kök uyumu tam. | Keskin. |
| **`43:79`** | `أ-م-ر`, `ب-ر-م`<br>Rasm: `أم أبرموا أمرا فإنا مبرمون` | Kural 14 'asıl' çapraz kökünden kaçınıldı. | Keskin. |
| **`43:80`** | `ح-س-ب`, `ر-س-ل`, `س-ر-ر`, `س-م-ع`, `ك-ت-ب`, `ن-ج-و`<br>Rasm: `أم يحسبون أنا لا نسمع سرهم ونجوىهم بلى ورسلنا لديهم يكتبون` | Kök çekirdekleri eksiksiz. | Sarsıcı. |
| **`43:81`** | `أ-و-ل`, `ر-ح-م`, `ع-ب-د`, `ق-و-ل`, `ك-و-ن`, `و-ل-د`<br>Rasm: `قل إن كان للرحمن ولد فأنا أول ٱلعبدين` | Keskin mantıksal yanıt. | Net. |
| **`43:82`** | `أ-ر-ض`, `ر-ب-ب`, `س-ب-ح`, `س-م-و`, `ع-ر-ش`, `و-ص-ف`<br>Rasm: `سبحن رب ٱلسموت وٱلأرض رب ٱلعرش عما يصفون` | Kanonik ع-ر-ش ve kozmik ر-ب-ب. | Görkemli. |
| **`43:83`** | `خ-و-ض`, `ل-ع-ب`, `ل-ق-ي`, `و-ذ-ر`, `و-ع-د`, `ي-و-م`<br>Rasm: `فذرهم يخوضوا ويلعبوا حتى يلقوا يومهم ٱلذى يوعدون` | 52:12/45 ile tutarlı. | Akıcı. |
| **`43:84`** | `أ-ر-ض`, `أ-ل-ه`, `ح-ك-م`, `س-م-و`, `ع-ل-م`<br>Rasm: `وهو ٱلذى فى ٱلسماء إله وفى ٱلأرض إله وهو ٱلحكيم ٱلعليم` | Allah vs ilâh politikası eksiksiz. | Görkemli. |
| **`43:85`** | `أ-ر-ض`, `ب-ر-ك`, `ب-ي-ن`, `ر-ج-ع`, `س-م-و`, `س-و-ع`, `ع-ل-م`, `ع-ن-د`, `م-ل-ك`<br>Rasm: `وتبارك ٱلذى له ملك ٱلسموت وٱلأرض وما بينهما وعنده علم ٱلساعة وإليه ترجعون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`43:86`** | `ح-ق-ق`, `د-ع-و`, `د-و-ن`, `ش-ف-ع`, `ش-ه-د`, `ع-ل-م`, `م-ل-ك`<br>Rasm: `ولا يملك ٱلذين يدعون من دونه ٱلشفعة إلا من شهد بٱلحق وهم يعلمون` | Kök çekirdekleri eksiksiz. | Net. |
| **`43:87`** | `أ-ف-ك`, `أ-ل-ه`, `أ-ن-ي`, `خ-ل-ق`, `س-أ-ل`, `ق-و-ل`<br>Rasm: `ولئن سألتهم من خلقهم ليقولن ٱلله فأنى يؤفكون` | 43:9 ile kapanış paralelliği. | Keskin. |
| **`43:88`** | `أ-م-ن`, `ر-ب-ب`, `ق-و-ل`, `ق-و-م`<br>Rasm: `وقيله يرب إن هؤلاء قوم لا يؤمنون` | قِيلِهِ vurgusu korundu. | Sıcak ve derin. |
| **`43:89`** | `س-ل-م`, `ص-ف-ح`, `ع-ل-م`, `ق-و-ل`<br>Rasm: `فٱصفح عنهم وقل سلم فسوف يعلمون` | 43:5 ile ص-ف-ح kapanış çerçevesi! | Bilge kapanış. |

---

## 44. Duhân Suresi (الدخان — `44:1`–`44:59`)
- **Kaynak:** `surahs/044_duhan.json` | **Ayet Sayısı:** `59` | **Benzersiz Kök:** `122` | **Sürüm:** `v1.1`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`44:1`** | *(köksüz)*<br>Rasm: `حم` | Rasm uyumu tam. | Yalın açılış. |
| **`44:2`** | `ب-ي-ن`, `ك-ت-ب`<br>Rasm: `وٱلكتب ٱلمبين` | Kök ve yazım uyumu tam. | Duru açılış. |
| **`44:3`** | `ب-ر-ك`, `ك-و-ن`, `ل-ي-ل`, `ن-ذ-ر`, `ن-ز-ل`<br>Rasm: `إنا أنزلنه فى ليلة مبركة إنا كنا منذرين` | Kök çekirdekleri eksiksiz. | Duru. |
| **`44:4`** | `أ-م-ر`, `ح-ك-م`, `ف-ر-ق`, `ك-ل-ل`<br>Rasm: `فيها يفرق كل أمر حكيم` | ف-ر-ق çekirdeği korundu. | Net. |
| **`44:5`** | `أ-م-ر`, `ر-س-ل`, `ع-ن-د`, `ك-و-ن`<br>Rasm: `أمرا من عندنا إنا كنا مرسلين` | Kök uyumu tam. | Akıcı. |
| **`44:6`** | `ر-ب-ب`, `ر-ح-م`, `س-م-ع`, `ع-ل-م`<br>Rasm: `رحمة من ربك إنه هو ٱلسميع ٱلعليم` | Kanonik karşılıklar tam. | Sıcak. |
| **`44:7`** | `أ-ر-ض`, `ب-ي-ن`, `ر-ب-ب`, `س-م-و`, `ك-و-ن`, `ي-ق-ن`<br>Rasm: `رب ٱلسموت وٱلأرض وما بينهما إن كنتم موقنين` | Kozmik ر-ب-ب politikasına uygun. | Duru. |
| **`44:8`** | `أ-ب-و`, `أ-ل-ه`, `أ-و-ل`, `ح-ي-ي`, `ر-ب-ب`, `م-و-ت`<br>Rasm: `لا إله إلا هو يحى ويميت ربكم ورب ءابائكم ٱلأولين` | Allah vs ilâh politikası tam. | Güçlü. |
| **`44:9`** | `ش-ك-ك`, `ل-ع-ب`<br>Rasm: `بل هم فى شك يلعبون` | 52:12 ile paralel ritim. | Keskin. |
| **`44:10`** | `أ-ت-ي`, `ب-ي-ن`, `د-خ-ن`, `ر-ق-ب`, `س-م-و`, `ي-و-م`<br>Rasm: `فٱرتقب يوم تأتى ٱلسماء بدخان مبين` | د-خ-ن çekirdeği korundu. | Sarsıcı. |
| **`44:11`** | `أ-ل-م`, `ع-ذ-ب`, `غ-ش-و`, `ن-و-س`<br>Rasm: `يغشى ٱلناس هذا عذاب أليم` | Kök uyumu tam. | Yalın. |
| **`44:12`** | `أ-م-ن`, `ر-ب-ب`, `ع-ذ-ب`, `ك-ش-ف`<br>Rasm: `ربنا ٱكشف عنا ٱلعذاب إنا مؤمنون` | Canlı yakarış. | Akıcı. |
| **`44:13`** | `أ-ن-ي`, `ب-ي-ن`, `ج-ي-أ`, `ذ-ك-ر`, `ر-س-ل`<br>Rasm: `أنى لهم ٱلذكرى وقد جاءهم رسول مبين` | Kök çekirdekleri eksiksiz. | Keskin. |
| **`44:14`** | `ج-ن-ن`, `ع-ل-م`, `ق-و-ل`, `و-ل-ي`<br>Rasm: `ثم تولوا عنه وقالوا معلم مجنون` | مُعَلَّمٌ çekirdeği tam verildi. | Duru. |
| **`44:15`** | `ع-ذ-ب`, `ع-و-د`, `ق-ل-ل`, `ك-ش-ف`<br>Rasm: `إنا كاشفوا ٱلعذاب قليلا إنكم عائدون` | Kök uyumu tam. | Net. |
| **`44:16`** | `ب-ط-ش`, `ك-ب-ر`, `ن-ق-م`, `ي-و-م`<br>Rasm: `يوم نبطش ٱلبطشة ٱلكبرى إنا منتقمون` | ب-ط-ش ve ن-ق-م gücü korundu. | Sarsıcı. |
| **`44:17`** | `ج-ي-أ`, `ر-س-ل`, `ف-ت-ن`, `ق-ب-ل`, `ق-و-م`, `ك-ر-م`<br>Rasm: `ولقد فتنا قبلهم قوم فرعون وجاءهم رسول كريم` | Kural 14 'onur' ödüncünden kaçınıldı. | Akıcı. |
| **`44:18`** | `أ-د-ي`, `أ-ل-ه`, `أ-م-ن`, `ر-س-ل`, `ع-ب-د`<br>Rasm: `أن أدوا إلى عباد ٱلله إنى لكم رسول أمين` | Kök uyumu tam. | Net hitap. |
| **`44:19`** | `أ-ت-ي`, `أ-ل-ه`, `ب-ي-ن`, `س-ل-ط`, `ع-ل-و`<br>Rasm: `وأن لا تعلوا على ٱلله إنى ءاتيكم بسلطن مبين` | Kanonik karşılıklar tam. | Güçlü. |
| **`44:20`** | `ر-ب-ب`, `ر-ج-م`, `ع-و-ذ`<br>Rasm: `وإنى عذت بربى وربكم أن ترجمون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`44:21`** | `أ-م-ن`, `ع-ز-ل`<br>Rasm: `وإن لم تؤمنوا لى فٱعتزلون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`44:22`** | `ج-ر-م`, `د-ع-و`, `ر-ب-ب`, `ق-و-م`<br>Rasm: `فدعا ربه أن هؤلاء قوم مجرمون` | Kök uyumu tam. | Net. |
| **`44:23`** | `ت-ب-ع`, `س-ر-ي`, `ع-ب-د`, `ل-ي-ل`<br>Rasm: `فأسر بعبادى ليلا إنكم متبعون` | س-ر-ي çekirdeği korundu. | Akıcı. |
| **`44:24`** | `ب-ح-ر`, `ت-ر-ك`, `ج-ن-د`, `ر-ه-و`, `غ-ر-ق`<br>Rasm: `وٱترك ٱلبحر رهوا إنهم جند مغرقون` | ر-ه-و hapax çekirdeği tam verildi. | Güçlü. |
| **`44:25`** | `ت-ر-ك`, `ج-ن-ن`, `ع-ي-ن`<br>Rasm: `كم تركوا من جنت وعيون` | Duygusal ritim korundu. | Yalın. |
| **`44:26`** | `ز-ر-ع`, `ق-و-م`, `ك-ر-م`<br>Rasm: `وزروع ومقام كريم` | 44:25 ile paralel ritim. | Duru. |
| **`44:27`** | `ف-ك-ه`, `ك-و-ن`, `ن-ع-م`<br>Rasm: `ونعمة كانوا فيها فكهين` | ف-ك-ه çekirdeği korundu. | Arı Türkçe. |
| **`44:28`** | `أ-خ-ر`, `ق-و-م`, `و-ر-ث`<br>Rasm: `كذلك وأورثنها قوما ءاخرين` | Kural 14 uyumu tam. | Keskin. |
| **`44:29`** | `أ-ر-ض`, `ب-ك-ي`, `س-م-و`, `ك-و-ن`, `ن-ظ-ر`<br>Rasm: `فما بكت عليهم ٱلسماء وٱلأرض وما كانوا منظرين` | İmge gücü korundu. | Sarsıcı. |
| **`44:30`** | `ب-ن-ي`, `ع-ذ-ب`, `ن-ج-و`, `ه-و-ن`<br>Rasm: `ولقد نجينا بنى إسرءيل من ٱلعذاب ٱلمهين` | Kök uyumu tam. | Duru. |
| **`44:31`** | `س-ر-ف`, `ع-ل-و`, `ك-و-ن`<br>Rasm: `من فرعون إنه كان عاليا من ٱلمسرفين` | 44:19 ile ع-ل-و bağı korundu. | Net. |
| **`44:32`** | `خ-ي-ر`, `ع-ل-م`<br>Rasm: `ولقد ٱخترنهم على علم على ٱلعلمين` | 45:16 ile bağlam birliği korundu. | Duru. |
| **`44:33`** | `أ-ت-ي`, `أ-ي-ي`, `ب-ل-و`, `ب-ي-ن`<br>Rasm: `وءاتينهم من ٱلءايت ما فيه بلؤا مبين` | ب-ل-و çekirdeği korundu. | Akıcı. |
| **`44:34`** | `ق-و-ل`<br>Rasm: `إن هؤلاء ليقولون` | Doğal geçiş. | Yalın. |
| **`44:35`** | `أ-و-ل`, `م-و-ت`, `ن-ش-ر`<br>Rasm: `إن هى إلا موتتنا ٱلأولى وما نحن بمنشرين` | ن-ش-ر çekirdeği korundu. | Net. |
| **`44:36`** | `أ-ب-و`, `أ-ت-ي`, `ص-د-ق`, `ك-و-ن`<br>Rasm: `فأتوا بـابائنا إن كنتم صدقين` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`44:37`** | `ج-ر-م`, `خ-ي-ر`, `ق-ب-ل`, `ق-و-م`, `ك-و-ن`, `ه-ل-ك`<br>Rasm: `أهم خير أم قوم تبع وٱلذين من قبلهم أهلكنهم إنهم كانوا مجرمين` | 50:14 ile Tübba bağlantısı korundu. | Güçlü. |
| **`44:38`** | `أ-ر-ض`, `ب-ي-ن`, `خ-ل-ق`, `س-م-و`, `ل-ع-ب`<br>Rasm: `وما خلقنا ٱلسموت وٱلأرض وما بينهما لعبين` | 44:9 ↔ 44:38 ل-ع-ب simetrisi korundu. | Sarsıcı. |
| **`44:39`** | `ح-ق-ق`, `خ-ل-ق`, `ع-ل-م`, `ك-ث-ر`<br>Rasm: `ما خلقنهما إلا بٱلحق ولكن أكثرهم لا يعلمون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`44:40`** | `ج-م-ع`, `ف-ص-ل`, `و-ق-ت`, `ي-و-م`<br>Rasm: `إن يوم ٱلفصل ميقتهم أجمعين` | Kural 14 arı Türkçe uyumu sağlandı. | Güçlü. |
| **`44:41`** | `ش-ي-أ`, `غ-ن-ي`, `ن-ص-ر`, `و-ل-ي`, `ي-و-م`<br>Rasm: `يوم لا يغنى مولى عن مولى شيـا ولا هم ينصرون` | Kök çekirdekleri eksiksiz. | Sarsıcı. |
| **`44:42`** | `أ-ل-ه`, `ر-ح-م`, `ع-ز-ز`<br>Rasm: `إلا من رحم ٱلله إنه هو ٱلعزيز ٱلرحيم` | Kanonik karşılıklar tam. | Duru. |
| **`44:43`** | `ز-ق-م`, `ش-ج-ر`<br>Rasm: `إن شجرت ٱلزقوم` | Kök uyumu tam. | Kısa ve gerilimli. |
| **`44:44`** | `أ-ث-م`, `ط-ع-م`<br>Rasm: `طعام ٱلأثيم` | 45:7 ile أ-ث-م bağı korundu. | Keskin. |
| **`44:45`** | `ب-ط-ن`, `غ-ل-ي`, `م-ه-ل`<br>Rasm: `كٱلمهل يغلى فى ٱلبطون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`44:46`** | `ح-م-م`, `غ-ل-ي`<br>Rasm: `كغلى ٱلحميم` | 44:45 ile ikili غ-ل-ي korundu. | Yalın. |
| **`44:47`** | `أ-خ-ذ`, `ج-ح-م`, `س-و-ي`, `ع-ت-ل`<br>Rasm: `خذوه فٱعتلوه إلى سواء ٱلجحيم` | Kural 14 'tam' çapraz kökünden kaçınıldı. | Sarsıcı. |
| **`44:48`** | `ح-م-م`, `ر-أ-س`, `ص-ب-ب`, `ع-ذ-ب`, `ف-و-ق`<br>Rasm: `ثم صبوا فوق رأسه من عذاب ٱلحميم` | Kök çekirdekleri eksiksiz. | Sarsıcı. |
| **`44:49`** | `ذ-و-ق`, `ع-ز-ز`, `ك-ر-م`<br>Rasm: `ذق إنك أنت ٱلعزيز ٱلكريم` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`44:50`** | `ك-و-ن`, `م-ر-ي`<br>Rasm: `إن هذا ما كنتم به تمترون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`44:51`** | `أ-م-ن`, `ق-و-م`, `و-ق-ي`<br>Rasm: `إن ٱلمتقين فى مقام أمين` | 44:26 ile مَقَامٍ bağı korundu. | Aydınlık. |
| **`44:52`** | `ج-ن-ن`, `ع-ي-ن`<br>Rasm: `فى جنت وعيون` | 44:25 ↔ 44:52 Mesânî simetrisi! | Duru. |
| **`44:53`** | `ق-ب-ل`, `ل-ب-س`<br>Rasm: `يلبسون من سندس وإستبرق متقبلين` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`44:54`** | `ح-و-ر`, `ز-و-ج`, `ع-ي-ن`<br>Rasm: `كذلك وزوجنهم بحور عين` | Tabula Rasa uyumu tam. | Duru. |
| **`44:55`** | `أ-م-ن`, `د-ع-و`, `ف-ك-ه`, `ك-ل-ل`<br>Rasm: `يدعون فيها بكل فكهة ءامنين` | Kök çekirdekleri eksiksiz. | Huzurlu. |
| **`44:56`** | `أ-و-ل`, `ج-ح-م`, `ذ-و-ق`, `ع-ذ-ب`, `م-و-ت`, `و-ق-ي`<br>Rasm: `لا يذوقون فيها ٱلموت إلا ٱلموتة ٱلأولى ووقىهم عذاب ٱلجحيم` | 44:35 ↔ 44:56 simetrisi korundu. | Güçlü. |
| **`44:57`** | `ر-ب-ب`, `ع-ظ-م`, `ف-ض-ل`, `ف-و-ز`<br>Rasm: `فضلا من ربك ذلك هو ٱلفوز ٱلعظيم` | Kanonik karşılıklar tam. | Aydınlık. |
| **`44:58`** | `ذ-ك-ر`, `ل-س-ن`, `ي-س-ر`<br>Rasm: `فإنما يسرنه بلسانك لعلهم يتذكرون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`44:59`** | `ر-ق-ب`<br>Rasm: `فٱرتقب إنهم مرتقبون` | 44:10 ↔ 44:59 ر-ق-ب çerçevesi tamamlandı. | Keskin kapanış. |

---

## 45. Câsiye Suresi (الجاثية — `45:1`–`45:37`)
- **Kaynak:** `surahs/045_casiye.json` | **Ayet Sayısı:** `37` | **Benzersiz Kök:** `132` | **Sürüm:** `v1.1`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`45:1`** | *(köksüz)*<br>Rasm: `حم` | Rasm uyumu tam. | Yalın açılış. |
| **`45:2`** | `أ-ل-ه`, `ح-ك-م`, `ع-ز-ز`, `ك-ت-ب`, `ن-ز-ل`<br>Rasm: `تنزيل ٱلكتب من ٱلله ٱلعزيز ٱلحكيم` | Kanonik karşılıklar tam. | Güçlü. |
| **`45:3`** | `أ-ر-ض`, `أ-م-ن`, `أ-ي-ي`, `س-م-و`<br>Rasm: `إن فى ٱلسموت وٱلأرض لءايت للمؤمنين` | Kök uyumu tam. | Duru. |
| **`45:4`** | `أ-ي-ي`, `ب-ث-ث`, `خ-ل-ق`, `د-ب-ب`, `ق-و-م`, `ي-ق-ن`<br>Rasm: `وفى خلقكم وما يبث من دابة ءايت لقوم يوقنون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`45:5`** | `أ-ر-ض`, `أ-ل-ه`, `أ-ي-ي`, `ب-ع-د`, `ح-ي-ي`, `خ-ل-ف`, `ر-ز-ق`, `ر-و-ح`, `س-م-و`, `ص-ر-ف`, `ع-ق-ل`, `ق-و-م`, `ل-ي-ل`, `م-و-ت`, `ن-ز-ل`, `ن-ه-ر`<br>Rasm: `وٱختلف ٱليل وٱلنهار وما أنزل ٱلله من ٱلسماء من رزق فأحيا به ٱلأرض بعد موتها وتصريف ٱلريح ءايت لقوم يعقلون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`45:6`** | `أ-ل-ه`, `أ-م-ن`, `أ-ي-ي`, `ب-ع-د`, `ت-ل-و`, `ح-د-ث`, `ح-ق-ق`<br>Rasm: `تلك ءايت ٱلله نتلوها عليك بٱلحق فبأى حديث بعد ٱلله وءايته يؤمنون` | Kök çekirdekleri eksiksiz. | Keskin soru. |
| **`45:7`** | `أ-ث-م`, `أ-ف-ك`, `ك-ل-ل`<br>Rasm: `ويل لكل أفاك أثيم` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`45:8`** | `أ-ل-م`, `أ-ل-ه`, `أ-ي-ي`, `ب-ش-ر`, `ت-ل-و`, `س-م-ع`, `ص-ر-ر`, `ع-ذ-ب`, `ك-ب-ر`<br>Rasm: `يسمع ءايت ٱلله تتلى عليه ثم يصر مستكبرا كأن لم يسمعها فبشره بعذاب أليم` | Kural 14 uyumlu. | Güçlü ironi. |
| **`45:9`** | `أ-خ-ذ`, `أ-ي-ي`, `ش-ي-أ`, `ع-ذ-ب`, `ع-ل-م`, `ه-ز-أ`, `ه-و-ن`<br>Rasm: `وإذا علم من ءايتنا شيـا ٱتخذها هزوا أولئك لهم عذاب مهين` | Kök çekirdekleri eksiksiz. | Net. |
| **`45:10`** | `أ-خ-ذ`, `أ-ل-ه`, `د-و-ن`, `ش-ي-أ`, `ع-ذ-ب`, `ع-ظ-م`, `غ-ن-ي`, `ك-س-ب`, `و-ر-ي`, `و-ل-ي`<br>Rasm: `من ورائهم جهنم ولا يغنى عنهم ما كسبوا شيـا ولا ما ٱتخذوا من دون ٱلله أولياء ولهم عذاب عظيم` | Kural 14 'hemen' yasağı gözetildi. | Keskin ve arı. |
| **`45:11`** | `أ-ل-م`, `أ-ي-ي`, `ر-ب-ب`, `ر-ج-ز`, `ع-ذ-ب`, `ك-ف-ر`, `ه-د-ي`<br>Rasm: `هذا هدى وٱلذين كفروا بـايت ربهم لهم عذاب من رجز أليم` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`45:12`** | `أ-ل-ه`, `أ-م-ر`, `ب-ح-ر`, `ب-غ-ي`, `ج-ر-ي`, `س-خ-ر`, `ش-ك-ر`, `ف-ض-ل`, `ف-ل-ك`<br>Rasm: `ٱلله ٱلذى سخر لكم ٱلبحر لتجرى ٱلفلك فيه بأمره ولتبتغوا من فضله ولعلكم تشكرون` | س-خ-ر çekirdeği tam verildi. | Akıcı. |
| **`45:13`** | `أ-ر-ض`, `أ-ي-ي`, `ج-م-ع`, `س-خ-ر`, `س-م-و`, `ف-ك-ر`, `ق-و-م`<br>Rasm: `وسخر لكم ما فى ٱلسموت وما فى ٱلأرض جميعا منه إن فى ذلك لءايت لقوم يتفكرون` | 45:12 ile س-خ-ر bağı korundu. | Duru Türkçe. |
| **`45:14`** | `أ-ل-ه`, `أ-م-ن`, `ج-ز-ي`, `ر-ج-و`, `غ-ف-ر`, `ق-و-ل`, `ق-و-م`, `ك-س-ب`, `ك-و-ن`, `ي-و-م`<br>Rasm: `قل للذين ءامنوا يغفروا للذين لا يرجون أيام ٱلله ليجزى قوما بما كانوا يكسبون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`45:15`** | `ر-ب-ب`, `ر-ج-ع`, `س-و-أ`, `ص-ل-ح`, `ع-م-ل`, `ن-ف-س`<br>Rasm: `من عمل صلحا فلنفسه ومن أساء فعليها ثم إلى ربكم ترجعون` | Bireysel sorumluluk net kuruldu. | Özlü ve güçlü. |
| **`45:16`** | `أ-ت-ي`, `ب-ن-ي`, `ح-ك-م`, `ر-ز-ق`, `ط-ي-ب`, `ع-ل-م`, `ف-ض-ل`, `ك-ت-ب`, `ن-ب-أ`<br>Rasm: `ولقد ءاتينا بنى إسرءيل ٱلكتب وٱلحكم وٱلنبوة ورزقنهم من ٱلطيبت وفضلنهم على ٱلعلمين` | Tabula Rasa uyumu tam. | Akıcı. |
| **`45:17`** | `أ-ت-ي`, `أ-م-ر`, `ب-ع-د`, `ب-غ-ي`, `ب-ي-ن`, `ج-ي-أ`, `خ-ل-ف`, `ر-ب-ب`, `ع-ل-م`, `ق-ض-ي`, `ق-و-م`, `ك-و-ن`, `ي-و-م`<br>Rasm: `وءاتينهم بينت من ٱلأمر فما ٱختلفوا إلا من بعد ما جاءهم ٱلعلم بغيا بينهم إن ربك يقضى بينهم يوم ٱلقيمة فيما كانوا فيه يختلفون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`45:18`** | `أ-م-ر`, `ت-ب-ع`, `ج-ع-ل`, `ش-ر-ع`, `ع-ل-م`, `ه-و-ي`<br>Rasm: `ثم جعلنك على شريعة من ٱلأمر فٱتبعها ولا تتبع أهواء ٱلذين لا يعلمون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`45:19`** | `أ-ل-ه`, `ب-ع-ض`, `ش-ي-أ`, `ظ-ل-م`, `غ-ن-ي`, `و-ق-ي`, `و-ل-ي`<br>Rasm: `إنهم لن يغنوا عنك من ٱلله شيـا وإن ٱلظلمين بعضهم أولياء بعض وٱلله ولى ٱلمتقين` | و-ل-ي Mesânî karşıtlığı korundu. | Net. |
| **`45:20`** | `ب-ص-ر`, `ر-ح-م`, `ق-و-م`, `ن-و-س`, `ه-د-ي`, `ي-ق-ن`<br>Rasm: `هذا بصئر للناس وهدى ورحمة لقوم يوقنون` | Kök uyumu tam. | Aydınlık. |
| **`45:21`** | `أ-م-ن`, `ج-ر-ح`, `ج-ع-ل`, `ح-س-ب`, `ح-ك-م`, `ح-ي-ي`, `س-و-أ`, `س-و-ي`, `ص-ل-ح`, `ع-م-ل`, `م-و-ت`<br>Rasm: `أم حسب ٱلذين ٱجترحوا ٱلسيـات أن نجعلهم كٱلذين ءامنوا وعملوا ٱلصلحت سواء محياهم ومماتهم ساء ما يحكمون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`45:22`** | `أ-ر-ض`, `أ-ل-ه`, `ج-ز-ي`, `ح-ق-ق`, `خ-ل-ق`, `س-م-و`, `ظ-ل-م`, `ك-س-ب`, `ك-ل-ل`, `ن-ف-س`<br>Rasm: `وخلق ٱلله ٱلسموت وٱلأرض بٱلحق ولتجزى كل نفس بما كسبت وهم لا يظلمون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`45:23`** | `أ-خ-ذ`, `أ-ل-ه`, `ب-ص-ر`, `ب-ع-د`, `ج-ع-ل`, `خ-ت-م`, `ذ-ك-ر`, `ر-أ-ي`, `س-م-ع`, `ض-ل-ل`, `ع-ل-م`, `غ-ش-و`, `ق-ل-ب`, `ه-د-ي`, `ه-و-ي`<br>Rasm: `أفرءيت من ٱتخذ إلهه هوىه وأضله ٱلله على علم وختم على سمعه وقلبه وجعل على بصره غشوة فمن يهديه من بعد ٱلله أفلا تذكرون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`45:24`** | `ح-ي-ي`, `د-ن-و`, `د-ه-ر`, `ظ-ن-ن`, `ع-ل-م`, `ق-و-ل`, `م-و-ت`, `ه-ل-ك`<br>Rasm: `وقالوا ما هى إلا حياتنا ٱلدنيا نموت ونحيا وما يهلكنا إلا ٱلدهر وما لهم بذلك من علم إن هم إلا يظنون` | Kural 14 uyumu tam. | Akıcı. |
| **`45:25`** | `أ-ب-و`, `أ-ت-ي`, `أ-ي-ي`, `ب-ي-ن`, `ت-ل-و`, `ح-ج-ج`, `ص-د-ق`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `وإذا تتلى عليهم ءايتنا بينت ما كان حجتهم إلا أن قالوا ٱئتوا بـابائنا إن كنتم صدقين` | ح-ج-ج çekirdeği korundu. | Canlı. |
| **`45:26`** | `أ-ل-ه`, `ج-م-ع`, `ح-ي-ي`, `ر-ي-ب`, `ع-ل-م`, `ق-و-ل`, `ق-و-م`, `ك-ث-ر`, `م-و-ت`, `ن-و-س`, `ي-و-م`<br>Rasm: `قل ٱلله يحييكم ثم يميتكم ثم يجمعكم إلى يوم ٱلقيمة لا ريب فيه ولكن أكثر ٱلناس لا يعلمون` | Kök çekirdekleri eksiksiz. | Net. |
| **`45:27`** | `أ-ر-ض`, `أ-ل-ه`, `ب-ط-ل`, `خ-س-ر`, `س-م-و`, `س-و-ع`, `ق-و-م`, `م-ل-ك`, `ي-و-م`<br>Rasm: `ولله ملك ٱلسموت وٱلأرض ويوم تقوم ٱلساعة يومئذ يخسر ٱلمبطلون` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`45:28`** | `أ-م-م`, `ج-ث-و`, `ج-ز-ي`, `د-ع-و`, `ر-أ-ي`, `ع-م-ل`, `ك-ت-ب`, `ك-ل-ل`, `ك-و-ن`, `ي-و-م`<br>Rasm: `وترى كل أمة جاثية كل أمة تدعى إلى كتبها ٱليوم تجزون ما كنتم تعملون` | ج-ث-و çekirdeği korundu. | Sarsıcı. |
| **`45:29`** | `ح-ق-ق`, `ع-م-ل`, `ك-ت-ب`, `ك-و-ن`, `ن-س-خ`, `ن-ط-ق`<br>Rasm: `هذا كتبنا ينطق عليكم بٱلحق إنا كنا نستنسخ ما كنتم تعملون` | Kural 14 Batı ödüncü 'kopya'dan kaçınıldı. | Duru ve güçlü. |
| **`45:30`** | `أ-م-ن`, `ب-ي-ن`, `د-خ-ل`, `ر-ب-ب`, `ر-ح-م`, `ص-ل-ح`, `ع-م-ل`, `ف-و-ز`<br>Rasm: `فأما ٱلذين ءامنوا وعملوا ٱلصلحت فيدخلهم ربهم فى رحمته ذلك هو ٱلفوز ٱلمبين` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`45:31`** | `أ-ي-ي`, `ت-ل-و`, `ج-ر-م`, `ق-و-م`, `ك-ب-ر`, `ك-ف-ر`, `ك-و-ن`<br>Rasm: `وأما ٱلذين كفروا أفلم تكن ءايتى تتلى عليكم فٱستكبرتم وكنتم قوما مجرمين` | 45:30 ↔ 45:31 Mesânî karşıtlığı. | Keskin. |
| **`45:32`** | `أ-ل-ه`, `ح-ق-ق`, `د-ر-ي`, `ر-ي-ب`, `س-و-ع`, `ظ-ن-ن`, `ق-و-ل`, `و-ع-د`, `ي-ق-ن`<br>Rasm: `وإذا قيل إن وعد ٱلله حق وٱلساعة لا ريب فيها قلتم ما ندرى ما ٱلساعة إن نظن إلا ظنا وما نحن بمستيقنين` | Bağımsız meal_auditor denetimi (v1.1): Kök, Furûk, harf-i cer vektörü ve Tabula Rasa doğrulandı. | Bağımsız meal_auditor denetimi (v1.1): Kural 13-15 arı Türkçe, akış ve anlam netliği onaylandı. |
| **`45:33`** | `ب-د-و`, `ح-ي-ق`, `س-و-أ`, `ع-م-ل`, `ك-و-ن`, `ه-ز-أ`<br>Rasm: `وبدا لهم سيـات ما عملوا وحاق بهم ما كانوا به يستهزءون` | 46:26 ile ح-ي-ق uyumu tam. | Sarsıcı. |
| **`45:34`** | `أ-و-ي`, `ق-و-ل`, `ل-ق-ي`, `ن-س-ي`, `ن-ص-ر`, `ن-و-ر`, `ي-و-م`<br>Rasm: `وقيل ٱليوم ننسىكم كما نسيتم لقاء يومكم هذا ومأوىكم ٱلنار وما لكم من نصرين` | ن-س-ي karşılıklılığı korundu. | Güçlü. |
| **`45:35`** | `أ-خ-ذ`, `أ-ل-ه`, `أ-ي-ي`, `ح-ي-ي`, `خ-ر-ج`, `د-ن-و`, `ع-ت-ب`, `غ-ر-ر`, `ه-ز-أ`, `ي-و-م`<br>Rasm: `ذلكم بأنكم ٱتخذتم ءايت ٱلله هزوا وغرتكم ٱلحيوة ٱلدنيا فٱليوم لا يخرجون منها ولا هم يستعتبون` | Kural 14 'özür' Arapça ödüncünden kaçınıldı. | Sarsıcı. |
| **`45:36`** | `أ-ر-ض`, `أ-ل-ه`, `ح-م-د`, `ر-ب-ب`, `س-م-و`, `ع-ل-م`<br>Rasm: `فلله ٱلحمد رب ٱلسموت ورب ٱلأرض رب ٱلعلمين` | Kozmik/canlı ر-ب-ب ayrımı tam. | Görkemli. |
| **`45:37`** | `أ-ر-ض`, `ح-ك-م`, `س-م-و`, `ع-ز-ز`, `ك-ب-ر`<br>Rasm: `وله ٱلكبرياء فى ٱلسموت وٱلأرض وهو ٱلعزيز ٱلحكيم` | Kanonik kapanış. | Güçlü. |

---

## 46. Ahkāf Suresi (الأحقاف — `46:1`–`46:35`)
- **Kaynak:** `surahs/046_ahkaf.json` | **Ayet Sayısı:** `35` | **Benzersiz Kök:** `177` | **Sürüm:** `v1.1`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`46:1`** | *(köksüz)*<br>Rasm: `حم` | Rasm ve harf uyumu tam. | Yalın açılış. |
| **`46:2`** | `أ-ل-ه`, `ح-ك-م`, `ع-ز-ز`, `ك-ت-ب`, `ن-ز-ل`<br>Rasm: `تنزيل ٱلكتب من ٱلله ٱلعزيز ٱلحكيم` | Kanonik karşılıklar tam. | Güçlü. |
| **`46:3`** | `أ-ج-ل`, `أ-ر-ض`, `ب-ي-ن`, `ح-ق-ق`, `خ-ل-ق`, `س-م-و`, `ع-ر-ض`, `ك-ف-ر`, `ن-ذ-ر`<br>Rasm: `ما خلقنا ٱلسموت وٱلأرض وما بينهما إلا بٱلحق وأجل مسمى وٱلذين كفروا عما أنذروا معرضون` | Kök çekirdekleri eksiksiz. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`46:4`** | `أ-ت-ي`, `أ-ث-ر`, `أ-ر-ض`, `أ-ل-ه`, `خ-ل-ق`, `د-ع-و`, `د-و-ن`, `ر-أ-ي`, `س-م-و`, `ش-ر-ك`, `ص-د-ق`, `ع-ل-م`, `ق-ب-ل`, `ق-و-ل`, `ك-ت-ب`, `ك-و-ن`<br>Rasm: `قل أرءيتم ما تدعون من دون ٱلله أرونى ماذا خلقوا من ٱلأرض أم لهم شرك فى ٱلسموت ٱئتونى بكتب من قبل هذا أو أثرة من علم إن كنتم صدقين` | أَثَٰرَةٍ مِّنْ عِلْمٍ çekirdeği tam verildi. | Güçlü kanıt sorusu. |
| **`46:5`** | `أ-ل-ه`, `ج-و-ب`, `د-ع-و`, `د-و-ن`, `ض-ل-ل`, `غ-ف-ل`, `ق-و-م`, `ي-و-م`<br>Rasm: `ومن أضل ممن يدعوا من دون ٱلله من لا يستجيب له إلى يوم ٱلقيمة وهم عن دعائهم غفلون` | Kök uyumu tam. | Akıcı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`46:6`** | `ح-ش-ر`, `ع-ب-د`, `ع-د-و`, `ك-ف-ر`, `ك-و-ن`, `ن-و-س`<br>Rasm: `وإذا حشر ٱلناس كانوا لهم أعداء وكانوا بعبادتهم كفرين` | Kural 14 ve kök tutarlılığı sağlandı. | Net. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`46:7`** | `أ-ي-ي`, `ب-ي-ن`, `ت-ل-و`, `ج-ي-أ`, `ح-ق-ق`, `س-ح-ر`, `ق-و-ل`, `ك-ف-ر`<br>Rasm: `وإذا تتلى عليهم ءايتنا بينت قال ٱلذين كفروا للحق لما جاءهم هذا سحر مبين` | Kanonik karşılıklar tam. | Duru. |
| **`46:8`** | `أ-ل-ه`, `ب-ي-ن`, `ر-ح-م`, `ش-ه-د`, `ش-ي-أ`, `ع-ل-م`, `غ-ف-ر`, `ف-ر-ي`, `ف-ي-ض`, `ق-و-ل`, `ك-ف-ي`, `م-ل-ك`<br>Rasm: `أم يقولون ٱفترىه قل إن ٱفتريته فلا تملكون لى من ٱلله شيـا هو أعلم بما تفيضون فيه كفى به شهيدا بينى وبينكم وهو ٱلغفور ٱلرحيم` | ف-ي-ض çekirdeği korundu. | Akıcı diyalog. |
| **`46:9`** | `ب-د-ع`, `ب-ي-ن`, `ت-ب-ع`, `د-ر-ي`, `ر-س-ل`, `ف-ع-ل`, `ق-و-ل`, `ك-و-ن`, `ن-ذ-ر`, `و-ح-ي`<br>Rasm: `قل ما كنت بدعا من ٱلرسل وما أدرى ما يفعل بى ولا بكم إن أتبع إلا ما يوحى إلى وما أنا إلا نذير مبين` | ب-د-ع çekirdeği tam verildi. | Alçakgönüllü ve güçlü. |
| **`46:10`** | `أ-ل-ه`, `أ-م-ن`, `ب-ن-ي`, `ر-أ-ي`, `ش-ه-د`, `ظ-ل-م`, `ع-ن-د`, `ق-و-ل`, `ق-و-م`, `ك-ب-ر`, `ك-ف-ر`, `ك-و-ن`, `م-ث-ل`, `ه-د-ي`<br>Rasm: `قل أرءيتم إن كان من عند ٱلله وكفرتم به وشهد شاهد من بنى إسرءيل على مثله فـامن وٱستكبرتم إن ٱلله لا يهدى ٱلقوم ٱلظلمين` | Koşul sorusu akıcı kuruldu. | Kural 15 uyumlu. |
| **`46:11`** | `أ-ف-ك`, `أ-م-ن`, `خ-ي-ر`, `س-ب-ق`, `ق-د-م`, `ق-و-ل`, `ك-ف-ر`, `ك-و-ن`, `ه-د-ي`<br>Rasm: `وقال ٱلذين كفروا للذين ءامنوا لو كان خيرا ما سبقونا إليه وإذ لم يهتدوا به فسيقولون هذا إفك قديم` | أ-ف-ك çekirdeği korundu. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`46:12`** | `أ-م-م`, `ب-ش-ر`, `ح-س-ن`, `ر-ح-م`, `ص-د-ق`, `ظ-ل-م`, `ع-ر-ب`, `ق-ب-ل`, `ك-ت-ب`, `ل-س-ن`, `ن-ذ-ر`<br>Rasm: `ومن قبله كتب موسى إماما ورحمة وهذا كتب مصدق لسانا عربيا لينذر ٱلذين ظلموا وبشرى للمحسنين` | ن-ذ-ر ↔ ب-ش-ر Mesânî çifti korundu. | Berrak. |
| **`46:13`** | `أ-ل-ه`, `ح-ز-ن`, `خ-و-ف`, `ر-ب-ب`, `ق-و-ل`, `ق-و-م`<br>Rasm: `إن ٱلذين قالوا ربنا ٱلله ثم ٱستقموا فلا خوف عليهم ولا هم يحزنون` | Kök çekirdekleri eksiksiz. | Aydınlık ve güçlü. |
| **`46:14`** | `ج-ز-ي`, `ج-ن-ن`, `خ-ل-د`, `ص-ح-ب`, `ع-م-ل`, `ك-و-ن`<br>Rasm: `أولئك أصحب ٱلجنة خلدين فيها جزاء بما كانوا يعملون` | 46:13 ile doğrudan bütünlük. | Duru. |
| **`46:15`** | `أ-م-م`, `أ-ن-س`, `ب-ل-غ`, `ت-و-ب`, `ث-ل-ث`, `ح-س-ن`, `ح-م-ل`, `ذ-ر-ر`, `ر-ب-ب`, `ر-ب-ع`, `ر-ض-و`, `س-ل-م`, `س-ن-و`, `ش-د-د`, `ش-ك-ر`, `ش-ه-ر`, `ص-ل-ح`, `ع-م-ل`, `ف-ص-ل`, `ق-و-ل`, `ك-ر-ه`, `ن-ع-م`, `و-ز-ع`, `و-ص-ي`, `و-ض-ع`, `و-ل-د`<br>Rasm: `ووصينا ٱلإنسن بولديه إحسنا حملته أمه كرها ووضعته كرها وحمله وفصله ثلثون شهرا حتى إذا بلغ أشده وبلغ أربعين سنة قال رب أوزعنى أن أشكر نعمتك ٱلتى أنعمت على وعلى ولدى وأن أعمل صلحا ترضىه وأصلح لى فى ذريتى إنى تبت إليك وإنى من ٱلمسلمين` | Kural 14 'tam' çapraz kök yasağı gözetildi. | Duru ve sıcak. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`46:16`** | `ج-ن-ن`, `ج-و-ز`, `ح-س-ن`, `س-و-أ`, `ص-ح-ب`, `ص-د-ق`, `ع-م-ل`, `ق-ب-ل`, `ك-و-ن`, `و-ع-د`<br>Rasm: `أولئك ٱلذين نتقبل عنهم أحسن ما عملوا ونتجاوز عن سيـاتهم فى أصحب ٱلجنة وعد ٱلصدق ٱلذى كانوا يوعدون` | 46:15'in ödül karşılığı. | Sıcak ve duru. |
| **`46:17`** | `أ-ف-ف`, `أ-ل-ه`, `أ-م-ن`, `أ-و-ل`, `ح-ق-ق`, `خ-ر-ج`, `خ-ل-و`, `س-ط-ر`, `غ-و-ث`, `ق-ب-ل`, `ق-ر-ن`, `ق-و-ل`, `و-ع-د`, `و-ل-د`<br>Rasm: `وٱلذى قال لولديه أف لكما أتعداننى أن أخرج وقد خلت ٱلقرون من قبلى وهما يستغيثان ٱلله ويلك ءامن إن وعد ٱلله حق فيقول ما هذا إلا أسطير ٱلأولين` | Kural 14 'masal' yasağı gözetildi. | Canlı diyalog. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`46:18`** | `أ-م-م`, `أ-ن-س`, `ج-ن-ن`, `ح-ق-ق`, `خ-س-ر`, `خ-ل-و`, `ق-ب-ل`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `أولئك ٱلذين حق عليهم ٱلقول فى أمم قد خلت من قبلهم من ٱلجن وٱلإنس إنهم كانوا خسرين` | 46:16 ↔ 46:18 Mesânî karşıtlığı kuruldu. | Net. |
| **`46:19`** | `د-ر-ج`, `ظ-ل-م`, `ع-م-ل`, `ك-ل-ل`, `و-ف-ي`<br>Rasm: `ولكل درجت مما عملوا وليوفيهم أعملهم وهم لا يظلمون` | Kural 14 'derece' yasağı gözetildi. | Duru Türkçe. |
| **`46:20`** | `أ-ر-ض`, `ج-ز-ي`, `ح-ق-ق`, `ح-ي-ي`, `د-ن-و`, `ذ-ه-ب`, `ط-ي-ب`, `ع-ذ-ب`, `ع-ر-ض`, `غ-ي-ر`, `ف-س-ق`, `ك-ب-ر`, `ك-ف-ر`, `ك-و-ن`, `م-ت-ع`, `ن-و-ر`, `ه-و-ن`, `ي-و-م`<br>Rasm: `ويوم يعرض ٱلذين كفروا على ٱلنار أذهبتم طيبتكم فى حياتكم ٱلدنيا وٱستمتعتم بها فٱليوم تجزون عذاب ٱلهون بما كنتم تستكبرون فى ٱلأرض بغير ٱلحق وبما كنتم تفسقون` | ح-ق-ق ayette bulunduğu için tam uyumlu. | Sarsıcı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`46:21`** | `أ-خ-و`, `أ-ل-ه`, `ب-ي-ن`, `ح-ق-ف`, `خ-ل-ف`, `خ-ل-و`, `خ-و-ف`, `ذ-ك-ر`, `ع-ب-د`, `ع-ذ-ب`, `ع-ظ-م`, `ع-و-د`, `ق-و-م`, `ن-ذ-ر`, `ي-د-ي`, `ي-و-م`<br>Rasm: `وٱذكر أخا عاد إذ أنذر قومه بٱلأحقاف وقد خلت ٱلنذر من بين يديه ومن خلفه ألا تعبدوا إلا ٱلله إنى أخاف عليكم عذاب يوم عظيم` | ح-ق-ف somut coğrafi çekirdeği korundu. | Akıcı anlatı. |
| **`46:22`** | `أ-ت-ي`, `أ-ف-ك`, `أ-ل-ه`, `ج-ي-أ`, `ص-د-ق`, `ق-و-ل`, `ك-و-ن`, `و-ع-د`<br>Rasm: `قالوا أجئتنا لتأفكنا عن ءالهتنا فأتنا بما تعدنا إن كنت من ٱلصدقين` | Allah vs ilâh politikası tam uygulandı. | Canlı diyalog. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`46:23`** | `أ-ل-ه`, `ب-ل-غ`, `ج-ه-ل`, `ر-أ-ي`, `ر-س-ل`, `ع-ل-م`, `ع-ن-د`, `ق-و-ل`, `ق-و-م`<br>Rasm: `قال إنما ٱلعلم عند ٱلله وأبلغكم ما أرسلت به ولكنى أرىكم قوما تجهلون` | Kök uyumu tam. | Net. |
| **`46:24`** | `أ-ل-م`, `ر-أ-ي`, `ر-و-ح`, `ع-ج-ل`, `ع-ذ-ب`, `ع-ر-ض`, `ق-ب-ل`, `ق-و-ل`, `م-ط-ر`, `و-د-ي`<br>Rasm: `فلما رأوه عارضا مستقبل أوديتهم قالوا هذا عارض ممطرنا بل هو ما ٱستعجلتم به ريح فيها عذاب أليم` | و-د-ي ve ع-ج-ل ayette doğrudan geçiyor. | Dramatik dönüm noktası. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`46:25`** | `أ-م-ر`, `ج-ر-م`, `ج-ز-ي`, `د-م-ر`, `ر-أ-ي`, `ر-ب-ب`, `س-ك-ن`, `ش-ي-أ`, `ص-ب-ح`, `ق-و-م`, `ك-ل-ل`<br>Rasm: `تدمر كل شىء بأمر ربها فأصبحوا لا يرى إلا مسكنهم كذلك نجزى ٱلقوم ٱلمجرمين` | Kozmik ر-ب-ب politikasına tam uygun. | Sarsıcı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`46:26`** | `أ-ل-ه`, `أ-ي-ي`, `ب-ص-ر`, `ج-ح-د`, `ج-ع-ل`, `ح-ي-ق`, `س-م-ع`, `ش-ي-أ`, `غ-ن-ي`, `ف-أ-د`, `ك-و-ن`, `م-ك-ن`, `ه-ز-أ`<br>Rasm: `ولقد مكنهم فيما إن مكنكم فيه وجعلنا لهم سمعا وأبصرا وأفـدة فما أغنى عنهم سمعهم ولا أبصرهم ولا أفـدتهم من شىء إذ كانوا يجحدون بـايت ٱلله وحاق بهم ما كانوا به يستهزءون` | ج-ح-د ve ح-ي-ق çekirdekleri eksiksiz. | Duru ve güçlü. |
| **`46:27`** | `أ-ي-ي`, `ح-و-ل`, `ر-ج-ع`, `ص-ر-ف`, `ق-ر-ي`, `ه-ل-ك`<br>Rasm: `ولقد أهلكنا ما حولكم من ٱلقرى وصرفنا ٱلءايت لعلهم يرجعون` | ص-ر-ف çekirdeği korundu. | Akıcı. |
| **`46:28`** | `أ-خ-ذ`, `أ-ف-ك`, `أ-ل-ه`, `د-و-ن`, `ض-ل-ل`, `ف-ر-ي`, `ق-ر-ب`, `ك-و-ن`, `ن-ص-ر`<br>Rasm: `فلولا نصرهم ٱلذين ٱتخذوا من دون ٱلله قربانا ءالهة بل ضلوا عنهم وذلك إفكهم وما كانوا يفترون` | Tabula Rasa ق-ر-ب ve ilâh politikası tam uygulandı. | Keskin. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`46:29`** | `ج-ن-ن`, `ح-ض-ر`, `س-م-ع`, `ص-ر-ف`, `ق-ر-أ`, `ق-ض-ي`, `ق-و-ل`, `ق-و-م`, `ن-ذ-ر`, `ن-ص-ت`, `ن-ف-ر`, `و-ل-ي`<br>Rasm: `وإذ صرفنا إليك نفرا من ٱلجن يستمعون ٱلقرءان فلما حضروه قالوا أنصتوا فلما قضى ولوا إلى قومهم منذرين` | ن-ص-ت çekirdeği korundu. | Canlı anlatı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`46:30`** | `ب-ع-د`, `ب-ي-ن`, `ح-ق-ق`, `س-م-ع`, `ص-د-ق`, `ط-ر-ق`, `ق-و-ل`, `ق-و-م`, `ك-ت-ب`, `ن-ز-ل`, `ه-د-ي`, `ي-د-ي`<br>Rasm: `قالوا يقومنا إنا سمعنا كتبا أنزل من بعد موسى مصدقا لما بين يديه يهدى إلى ٱلحق وإلى طريق مستقيم` | Kök çekirdekleri eksiksiz. | Aydınlık. |
| **`46:31`** | `أ-ل-م`, `أ-ل-ه`, `أ-م-ن`, `ج-و-ب`, `ج-و-ر`, `د-ع-و`, `ذ-ن-ب`, `ع-ذ-ب`, `غ-ف-ر`, `ق-و-م`<br>Rasm: `يقومنا أجيبوا داعى ٱلله وءامنوا به يغفر لكم من ذنوبكم ويجركم من عذاب أليم` | مِن ذُنُوبِكُمْ 'bir bölümünü' titizlikle korundu. | Akıcı. |
| **`46:32`** | `أ-ر-ض`, `أ-ل-ه`, `ب-ي-ن`, `ج-و-ب`, `د-ع-و`, `د-و-ن`, `ض-ل-ل`, `ع-ج-ز`, `ل-ي-س`, `و-ل-ي`<br>Rasm: `ومن لا يجب داعى ٱلله فليس بمعجز فى ٱلأرض وليس له من دونه أولياء أولئك فى ضلل مبين` | Kök uyumu tam. | Güçlü. |
| **`46:33`** | `أ-ر-ض`, `أ-ل-ه`, `ح-ي-ي`, `خ-ل-ق`, `ر-أ-ي`, `س-م-و`, `ش-ي-أ`, `ع-ي-ي`, `ق-د-ر`, `ك-ل-ل`, `م-و-ت`<br>Rasm: `أولم يروا أن ٱلله ٱلذى خلق ٱلسموت وٱلأرض ولم يعى بخلقهن بقدر على أن يحى ٱلموتى بلى إنه على كل شىء قدير` | 50:15/50:38 ile ع-ي-ي tutarlılığı sağlandı. | Duru Türkçe. |
| **`46:34`** | `ح-ق-ق`, `ذ-و-ق`, `ر-ب-ب`, `ع-ذ-ب`, `ع-ر-ض`, `ق-و-ل`, `ك-ف-ر`, `ك-و-ن`, `ل-ي-س`, `ن-و-ر`, `ي-و-م`<br>Rasm: `ويوم يعرض ٱلذين كفروا على ٱلنار أليس هذا بٱلحق قالوا بلى وربنا قال فذوقوا ٱلعذاب بما كنتم تكفرون` | 46:20 ile kapanış simetrisi korundu. | Sarsıcı. |
| **`46:35`** | `أ-و-ل`, `ب-ل-غ`, `ر-أ-ي`, `ر-س-ل`, `س-و-ع`, `ص-ب-ر`, `ع-ج-ل`, `ع-ز-م`, `ف-س-ق`, `ق-و-م`, `ل-ب-ث`, `ن-ه-ر`, `ه-ل-ك`, `و-ع-د`, `ي-و-م`<br>Rasm: `فٱصبر كما صبر أولوا ٱلعزم من ٱلرسل ولا تستعجل لهم كأنهم يوم يرون ما يوعدون لم يلبثوا إلا ساعة من نهار بلغ فهل يهلك إلا ٱلقوم ٱلفسقون` | Kural 14 'sanki' ödüncünden kaçınıldı. | Güçlü kapanış. [v1.1 bağımsız denetim revizyonu uygulandı.] |

---

## 47. Muhammed Suresi (محمد — `47:1`–`47:38`)
- **Kaynak:** `surahs/047_muhammed.json` | **Ayet Sayısı:** `38` | **Benzersiz Kök:** `164` | **Sürüm:** `v1.1`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`47:1`** | `أ-ل-ه`, `س-ب-ل`, `ص-د-د`, `ض-ل-ل`, `ع-م-ل`, `ك-ف-ر`<br>Rasm: `ٱلذين كفروا وصدوا عن سبيل ٱلله أضل أعملهم` | Kök ve Rasm uyumu tam. | Keskin açılış. |
| **`47:2`** | `أ-م-ن`, `ب-و-ل`, `ح-ق-ق`, `ر-ب-ب`, `س-و-أ`, `ص-ل-ح`, `ع-م-ل`, `ك-ف-ر`, `ن-ز-ل`<br>Rasm: `وٱلذين ءامنوا وعملوا ٱلصلحت وءامنوا بما نزل على محمد وهو ٱلحق من ربهم كفر عنهم سيـاتهم وأصلح بالهم` | 47:1 ile Mesânî karşıtlığı kuruldu. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:3`** | `أ-ل-ه`, `أ-م-ن`, `ب-ط-ل`, `ت-ب-ع`, `ح-ق-ق`, `ر-ب-ب`, `ض-ر-ب`, `ك-ف-ر`, `م-ث-ل`, `ن-و-س`<br>Rasm: `ذلك بأن ٱلذين كفروا ٱتبعوا ٱلبطل وأن ٱلذين ءامنوا ٱتبعوا ٱلحق من ربهم كذلك يضرب ٱلله للناس أمثلهم` | Kural 14 'temel' ödüncünden kaçınıldı. | Net ve arı. |
| **`47:4`** | `أ-ل-ه`, `ب-ع-د`, `ب-ع-ض`, `ب-ل-و`, `ث-خ-ن`, `ح-ر-ب`, `ر-ق-ب`, `س-ب-ل`, `ش-د-د`, `ش-ي-أ`, `ض-ر-ب`, `ض-ل-ل`, `ع-م-ل`, `ف-د-ي`, `ق-ت-ل`, `ك-ف-ر`, `ل-ق-ي`, `م-ن-ن`, `ن-ص-ر`, `و-ث-ق`, `و-ز-ر`, `و-ض-ع`<br>Rasm: `فإذا لقيتم ٱلذين كفروا فضرب ٱلرقاب حتى إذا أثخنتموهم فشدوا ٱلوثاق فإما منا بعد وإما فداء حتى تضع ٱلحرب أوزارها ذلك ولو يشاء ٱلله لٱنتصر منهم ولكن ليبلوا بعضكم ببعض وٱلذين قتلوا فى سبيل ٱلله فلن يضل أعملهم` | Kural 14 'hemen' ödüncünden kaçınıldı. | Güçlü ve arı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:5`** | `ب-و-ل`, `ص-ل-ح`, `ه-د-ي`<br>Rasm: `سيهديهم ويصلح بالهم` | Kök tutarlılığı sağlandı. | Yalın ve güçlü. |
| **`47:6`** | `ج-ن-ن`, `د-خ-ل`, `ع-ر-ف`<br>Rasm: `ويدخلهم ٱلجنة عرفها لهم` | عَرَّفَهَا çekirdeği korundu. | Aydınlık. |
| **`47:7`** | `أ-ل-ه`, `أ-م-ن`, `ث-ب-ت`, `ق-د-م`, `ن-ص-ر`<br>Rasm: `يأيها ٱلذين ءامنوا إن تنصروا ٱلله ينصركم ويثبت أقدامكم` | Koşul-sonuç simetrisi korundu. | Güçlü. |
| **`47:8`** | `ت-ع-س`, `ض-ل-ل`, `ع-م-ل`, `ك-ف-ر`<br>Rasm: `وٱلذين كفروا فتعسا لهم وأضل أعملهم` | ت-ع-س hapax çekirdeği tam verildi. | Keskin. |
| **`47:9`** | `أ-ل-ه`, `ح-ب-ط`, `ع-م-ل`, `ك-ر-ه`, `ن-ز-ل`<br>Rasm: `ذلك بأنهم كرهوا ما أنزل ٱلله فأحبط أعملهم` | 47:1 ض-ل-ل ↔ 47:9 ح-ب-ط ayrımı korundu. | Net. |
| **`47:10`** | `أ-ر-ض`, `أ-ل-ه`, `د-م-ر`, `س-ي-ر`, `ع-ق-ب`, `ق-ب-ل`, `ك-ف-ر`, `ك-و-ن`, `ك-ي-ف`, `م-ث-ل`, `ن-ظ-ر`<br>Rasm: `أفلم يسيروا فى ٱلأرض فينظروا كيف كان عقبة ٱلذين من قبلهم دمر ٱلله عليهم وللكفرين أمثلها` | Kök çekirdekleri eksiksiz. | Duru Türkçe. |
| **`47:11`** | `أ-ل-ه`, `أ-م-ن`, `ك-ف-ر`, `و-ل-ي`<br>Rasm: `ذلك بأن ٱلله مولى ٱلذين ءامنوا وأن ٱلكفرين لا مولى لهم` | Olumlu/olumsuz و-ل-ي simetrisi korundu. | Net. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:12`** | `أ-ك-ل`, `أ-ل-ه`, `أ-م-ن`, `ت-ح-ت`, `ث-و-ي`, `ج-ر-ي`, `ج-ن-ن`, `د-خ-ل`, `ص-ل-ح`, `ع-م-ل`, `ك-ف-ر`, `م-ت-ع`, `ن-ع-م`, `ن-ه-ر`, `ن-و-ر`<br>Rasm: `إن ٱلله يدخل ٱلذين ءامنوا وعملوا ٱلصلحت جنت تجرى من تحتها ٱلأنهر وٱلذين كفروا يتمتعون ويأكلون كما تأكل ٱلأنعم وٱلنار مثوى لهم` | Kural 14 'hayvan' çapraz kök yasağı gözetildi. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:13`** | `خ-ر-ج`, `ش-د-د`, `ق-ر-ي`, `ق-و-ي`, `ن-ص-ر`, `ه-ل-ك`<br>Rasm: `وكأين من قرية هى أشد قوة من قريتك ٱلتى أخرجتك أهلكنهم فلا ناصر لهم` | Kök uyumu tam. | Akıcı. |
| **`47:14`** | `ب-ي-ن`, `ت-ب-ع`, `ر-ب-ب`, `ز-ي-ن`, `س-و-أ`, `ع-م-ل`, `ك-و-ن`, `ه-و-ي`<br>Rasm: `أفمن كان على بينة من ربه كمن زين له سوء عمله وٱتبعوا أهواءهم` | Tekil/çoğul geçişi (كَمَن ... وَٱتَّبَعُوٓا۟) korundu. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:15`** | `أ-س-ن`, `ث-م-ر`, `ج-ن-ن`, `ح-م-م`, `خ-ل-د`, `خ-م-ر`, `ر-ب-ب`, `س-ق-ي`, `ش-ر-ب`, `ص-ف-و`, `ط-ع-م`, `ع-س-ل`, `غ-ف-ر`, `غ-ي-ر`, `ق-ط-ع`, `ك-ل-ل`, `ل-ب-ن`, `ل-ذ-ذ`, `م-ث-ل`, `م-ع-ي`, `م-و-ه`, `ن-ه-ر`, `ن-و-ر`, `و-ع-د`, `و-ق-ي`<br>Rasm: `مثل ٱلجنة ٱلتى وعد ٱلمتقون فيها أنهر من ماء غير ءاسن وأنهر من لبن لم يتغير طعمه وأنهر من خمر لذة للشربين وأنهر من عسل مصفى ولهم فيها من كل ٱلثمرت ومغفرة من ربهم كمن هو خلد فى ٱلنار وسقوا ماء حميما فقطع أمعاءهم` | Kural 14 'parça' ödüncünden kaçınıldı. | Canlı ve arı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:16`** | `أ-ت-ي`, `أ-ل-ه`, `أ-ن-ف`, `ت-ب-ع`, `خ-ر-ج`, `س-م-ع`, `ط-ب-ع`, `ع-ل-م`, `ع-ن-د`, `ق-ل-ب`, `ق-و-ل`, `ه-و-ي`<br>Rasm: `ومنهم من يستمع إليك حتى إذا خرجوا من عندك قالوا للذين أوتوا ٱلعلم ماذا قال ءانفا أولئك ٱلذين طبع ٱلله على قلوبهم وٱتبعوا أهواءهم` | أ-ن-ف çekirdeği korundu. | Canlı anlatım. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:17`** | `أ-ت-ي`, `ز-ي-د`, `ه-د-ي`, `و-ق-ي`<br>Rasm: `وٱلذين ٱهتدوا زادهم هدى وءاتىهم تقوىهم` | Kök çekirdekleri eksiksiz. | Aydınlık. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:18`** | `أ-ت-ي`, `أ-ن-ي`, `ب-غ-ت`, `ج-ي-أ`, `ذ-ك-ر`, `س-و-ع`, `ش-ر-ط`, `ن-ظ-ر`<br>Rasm: `فهل ينظرون إلا ٱلساعة أن تأتيهم بغتة فقد جاء أشراطها فأنى لهم إذا جاءتهم ذكرىهم` | ش-ر-ط çekirdeği tam verildi. | Güçlü soru. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:19`** | `أ-ل-ه`, `أ-م-ن`, `ث-و-ي`, `ذ-ن-ب`, `ع-ل-م`, `غ-ف-ر`, `ق-ل-ب`<br>Rasm: `فٱعلم أنه لا إله إلا ٱلله وٱستغفر لذنبك وللمؤمنين وٱلمؤمنت وٱلله يعلم متقلبكم ومثوىكم` | Kural 14 'hem' ödüncünden kaçınıldı. | Berrak ve güçlü. |
| **`47:20`** | `أ-م-ن`, `ح-ك-م`, `ذ-ك-ر`, `ر-أ-ي`, `س-و-ر`, `غ-ش-و`, `ق-ت-ل`, `ق-ل-ب`, `ق-و-ل`, `م-ر-ض`, `م-و-ت`, `ن-ز-ل`, `ن-ظ-ر`, `و-ل-ي`<br>Rasm: `ويقول ٱلذين ءامنوا لولا نزلت سورة فإذا أنزلت سورة محكمة وذكر فيها ٱلقتال رأيت ٱلذين فى قلوبهم مرض ينظرون إليك نظر ٱلمغشى عليه من ٱلموت فأولى لهم` | Canlı betimleme korundu. | Akıcı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:21`** | `أ-ل-ه`, `أ-م-ر`, `خ-ي-ر`, `ص-د-ق`, `ط-و-ع`, `ع-ر-ف`, `ع-ز-م`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `طاعة وقول معروف فإذا عزم ٱلأمر فلو صدقوا ٱلله لكان خيرا لهم` | Kök uyumu tam. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:22`** | `أ-ر-ض`, `ر-ح-م`, `ع-س-ي`, `ف-س-د`, `ق-ط-ع`, `و-ل-ي`<br>Rasm: `فهل عسيتم إن توليتم أن تفسدوا فى ٱلأرض وتقطعوا أرحامكم` | و-ل-ي ve ر-ح-م bağlamı korundu. | Keskin soru. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:23`** | `أ-ل-ه`, `ب-ص-ر`, `ص-م-م`, `ع-م-ي`, `ل-ع-ن`<br>Rasm: `أولئك ٱلذين لعنهم ٱلله فأصمهم وأعمى أبصرهم` | Kök çekirdekleri eksiksiz. | Yalın ve güçlü. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:24`** | `د-ب-ر`, `ق-ر-أ`, `ق-ف-ل`, `ق-ل-ب`<br>Rasm: `أفلا يتدبرون ٱلقرءان أم على قلوب أقفالها` | Kural 14 arı Türkçe uyumu tam. | Sarsıcı. |
| **`47:25`** | `ب-ع-د`, `ب-ي-ن`, `د-ب-ر`, `ر-د-د`, `س-و-ل`, `ش-ط-ن`, `م-ل-و`, `ه-د-ي`<br>Rasm: `إن ٱلذين ٱرتدوا على أدبرهم من بعد ما تبين لهم ٱلهدى ٱلشيطن سول لهم وأملى لهم` | س-و-ل ve م-ل-و çekirdekleri ayrıştırıldı. | Akıcı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:26`** | `أ-ل-ه`, `أ-م-ر`, `ب-ع-ض`, `س-ر-ر`, `ط-و-ع`, `ع-ل-م`, `ق-و-ل`, `ك-ر-ه`, `ن-ز-ل`<br>Rasm: `ذلك بأنهم قالوا للذين كرهوا ما نزل ٱلله سنطيعكم فى بعض ٱلأمر وٱلله يعلم إسرارهم` | Kök uyumu tam. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:27`** | `د-ب-ر`, `ض-ر-ب`, `ك-ي-ف`, `م-ل-ك`, `و-ج-ه`, `و-ف-ي`<br>Rasm: `فكيف إذا توفتهم ٱلملئكة يضربون وجوههم وأدبرهم` | Tabula Rasa kanonik karşılıkları tam. | Sarsıcı. |
| **`47:28`** | `أ-ل-ه`, `ت-ب-ع`, `ح-ب-ط`, `ر-ض-و`, `س-خ-ط`, `ع-م-ل`, `ك-ر-ه`<br>Rasm: `ذلك بأنهم ٱتبعوا ما أسخط ٱلله وكرهوا رضونه فأحبط أعملهم` | Mesânî karşıt çifti korundu. | Net. |
| **`47:29`** | `أ-ل-ه`, `ح-س-ب`, `خ-ر-ج`, `ض-غ-ن`, `ق-ل-ب`, `م-ر-ض`<br>Rasm: `أم حسب ٱلذين فى قلوبهم مرض أن لن يخرج ٱلله أضغنهم` | Kural 14 'kin' ödüncünden kaçınıldı. | Keskin ve arı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:30`** | `أ-ل-ه`, `ر-أ-ي`, `س-و-م`, `ش-ي-أ`, `ع-ر-ف`, `ع-ل-م`, `ع-م-ل`, `ق-و-ل`, `ل-ح-ن`<br>Rasm: `ولو نشاء لأرينكهم فلعرفتهم بسيمهم ولتعرفنهم فى لحن ٱلقول وٱلله يعلم أعملكم` | لَحْنِ ٱلْقَوْلِ çekirdeği tam verildi. | Canlı anlatım. |
| **`47:31`** | `ب-ل-و`, `ج-ه-د`, `خ-ب-ر`, `ص-ب-ر`, `ع-ل-م`<br>Rasm: `ولنبلونكم حتى نعلم ٱلمجهدين منكم وٱلصبرين ونبلوا أخباركم` | Kural 14 'haber' yasağı gözetildi. | Duru Türkçe. |
| **`47:32`** | `أ-ل-ه`, `ب-ع-د`, `ب-ي-ن`, `ح-ب-ط`, `ر-س-ل`, `س-ب-ل`, `ش-ق-ق`, `ش-ي-أ`, `ص-د-د`, `ض-ر-ر`, `ع-م-ل`, `ك-ف-ر`, `ه-د-ي`<br>Rasm: `إن ٱلذين كفروا وصدوا عن سبيل ٱلله وشاقوا ٱلرسول من بعد ما تبين لهم ٱلهدى لن يضروا ٱلله شيـا وسيحبط أعملهم` | Kanonik tutarlılık sağlandı. | Akıcı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:33`** | `أ-ل-ه`, `أ-م-ن`, `ب-ط-ل`, `ر-س-ل`, `ط-و-ع`, `ع-م-ل`<br>Rasm: `يأيها ٱلذين ءامنوا أطيعوا ٱلله وأطيعوا ٱلرسول ولا تبطلوا أعملكم` | Kök çekirdekleri eksiksiz. | Duru. |
| **`47:34`** | `أ-ل-ه`, `س-ب-ل`, `ص-د-د`, `غ-ف-ر`, `ك-ف-ر`, `م-و-ت`<br>Rasm: `إن ٱلذين كفروا وصدوا عن سبيل ٱلله ثم ماتوا وهم كفار فلن يغفر ٱلله لهم` | لَن kesinlik vurgusu korundu. | Güçlü. |
| **`47:35`** | `أ-ل-ه`, `د-ع-و`, `س-ل-م`, `ع-ل-و`, `ع-م-ل`, `و-ت-ر`, `و-ه-ن`<br>Rasm: `فلا تهنوا وتدعوا إلى ٱلسلم وأنتم ٱلأعلون وٱلله معكم ولن يتركم أعملكم` | و-ت-ر çekirdeği tam aktarıldı. | Duru ve güçlü. |
| **`47:36`** | `أ-ت-ي`, `أ-ج-ر`, `أ-م-ن`, `ح-ي-ي`, `د-ن-و`, `س-أ-ل`, `ل-ع-ب`, `ل-ه-و`, `م-و-ل`, `و-ق-ي`<br>Rasm: `إنما ٱلحيوة ٱلدنيا لعب ولهو وإن تؤمنوا وتتقوا يؤتكم أجوركم ولا يسـلكم أمولكم` | Kök uyumu tam. | Akıcı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:37`** | `ب-خ-ل`, `ح-ف-و`, `خ-ر-ج`, `س-أ-ل`, `ض-غ-ن`<br>Rasm: `إن يسـلكموها فيحفكم تبخلوا ويخرج أضغنكم` | 47:29 ile ض-غ-ن birliği sağlandı. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`47:38`** | `أ-ل-ه`, `ب-خ-ل`, `ب-د-ل`, `د-ع-و`, `س-ب-ل`, `غ-ن-ي`, `غ-ي-ر`, `ف-ق-ر`, `ق-و-م`, `ك-و-ن`, `م-ث-ل`, `ن-ف-س`, `ن-ف-ق`, `و-ل-ي`<br>Rasm: `هأنتم هؤلاء تدعون لتنفقوا فى سبيل ٱلله فمنكم من يبخل ومن يبخل فإنما يبخل عن نفسه وٱلله ٱلغنى وأنتم ٱلفقراء وإن تتولوا يستبدل قوما غيركم ثم لا يكونوا أمثلكم` | غ-ن-ي ↔ ف-ق-ر Mesânî karşıtlığı korundu. | Sarsıcı kapanış. |

---

## 48. Fetih Suresi (الفتح — `48:1`–`48:29`)
- **Kaynak:** `surahs/048_fetih.json` | **Ayet Sayısı:** `29` | **Benzersiz Kök:** `176` | **Sürüm:** `v1.1`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`48:1`** | `ب-ي-ن`, `ف-ت-ح`<br>Rasm: `إنا فتحنا لك فتحا مبينا` | Mef'ûl-i mutlak gücü korundu. | Aydınlık açılış. |
| **`48:2`** | `أ-خ-ر`, `أ-ل-ه`, `ت-م-م`, `ذ-ن-ب`, `ص-ر-ط`, `غ-ف-ر`, `ق-د-م`, `ق-و-م`, `ن-ع-م`, `ه-د-ي`<br>Rasm: `ليغفر لك ٱلله ما تقدم من ذنبك وما تأخر ويتم نعمته عليك ويهديك صرطا مستقيما` | Kök çekirdekleri eksiksiz. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`48:3`** | `أ-ل-ه`, `ع-ز-ز`, `ن-ص-ر`<br>Rasm: `وينصرك ٱلله نصرا عزيزا` | 48:2 ile sözdizimsel bağ korundu. | Güçlü. |
| **`48:4`** | `أ-ر-ض`, `أ-ل-ه`, `أ-م-ن`, `ج-ن-د`, `ح-ك-م`, `ز-ي-د`, `س-ك-ن`, `س-م-و`, `ع-ل-م`, `ق-ل-ب`, `ك-و-ن`, `ن-ز-ل`<br>Rasm: `هو ٱلذى أنزل ٱلسكينة فى قلوب ٱلمؤمنين ليزدادوا إيمنا مع إيمنهم ولله جنود ٱلسموت وٱلأرض وكان ٱلله عليما حكيما` | س-ك-ن çekirdeği korundu. | Akıcı Türkçe. |
| **`48:5`** | `أ-ل-ه`, `أ-م-ن`, `ت-ح-ت`, `ج-ر-ي`, `ج-ن-ن`, `خ-ل-د`, `د-خ-ل`, `س-و-أ`, `ع-ظ-م`, `ع-ن-د`, `ف-و-ز`, `ك-ف-ر`, `ك-و-ن`, `ن-ه-ر`<br>Rasm: `ليدخل ٱلمؤمنين وٱلمؤمنت جنت تجرى من تحتها ٱلأنهر خلدين فيها ويكفر عنهم سيـاتهم وكان ذلك عند ٱلله فوزا عظيما` | ك-ف-ر II. bab (silip örtmek) korundu. | Duru. |
| **`48:6`** | `أ-ل-ه`, `د-و-ر`, `س-و-أ`, `ش-ر-ك`, `ص-ي-ر`, `ظ-ن-ن`, `ع-د-د`, `ع-ذ-ب`, `غ-ض-ب`, `ل-ع-ن`, `ن-ف-ق`<br>Rasm: `ويعذب ٱلمنفقين وٱلمنفقت وٱلمشركين وٱلمشركت ٱلظانين بٱلله ظن ٱلسوء عليهم دائرة ٱلسوء وغضب ٱلله عليهم ولعنهم وأعد لهم جهنم وساءت مصيرا` | Kural 14 'hazır' çapraz kök yasağı gözetildi. | Güçlü ve arı. |
| **`48:7`** | `أ-ر-ض`, `أ-ل-ه`, `ج-ن-د`, `ح-ك-م`, `س-م-و`, `ع-ز-ز`, `ك-و-ن`<br>Rasm: `ولله جنود ٱلسموت وٱلأرض وكان ٱلله عزيزا حكيما` | 48:4 ile güçlü vurgu simetrisi. | Net. |
| **`48:8`** | `ب-ش-ر`, `ر-س-ل`, `ش-ه-د`, `ن-ذ-ر`<br>Rasm: `إنا أرسلنك شهدا ومبشرا ونذيرا` | Üçlü görev tanımı eksiksiz. | Duru Türkçe. |
| **`48:9`** | `أ-ص-ل`, `أ-ل-ه`, `أ-م-ن`, `ب-ك-ر`, `ر-س-ل`, `س-ب-ح`, `ع-ز-ر`, `و-ق-ر`<br>Rasm: `لتؤمنوا بٱلله ورسوله وتعزروه وتوقروه وتسبحوه بكرة وأصيلا` | Kural 14 'destek' ödüncünden kaçınıldı. | Duru ve akıcı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`48:10`** | `أ-ت-ي`, `أ-ج-ر`, `أ-ل-ه`, `ب-ي-ع`, `ع-ظ-م`, `ع-ه-د`, `ف-و-ق`, `ن-ف-س`, `ن-ك-ث`, `و-ف-ي`, `ي-د-ي`<br>Rasm: `إن ٱلذين يبايعونك إنما يبايعون ٱلله يد ٱلله فوق أيديهم فمن نكث فإنما ينكث على نفسه ومن أوفى بما عهد عليه ٱلله فسيؤتيه أجرا عظيما` | Kural 14 'zarar' çapraz kök yasağı gözetildi. | Güçlü ve net. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`48:11`** | `أ-ل-ه`, `أ-ه-ل`, `خ-ب-ر`, `خ-ل-ف`, `ر-و-د`, `ش-غ-ل`, `ش-ي-أ`, `ض-ر-ر`, `ع-ر-ب`, `ع-م-ل`, `غ-ف-ر`, `ق-ل-ب`, `ق-و-ل`, `ك-و-ن`, `ل-س-ن`, `ل-ي-س`, `م-ل-ك`, `م-و-ل`, `ن-ف-ع`<br>Rasm: `سيقول لك ٱلمخلفون من ٱلأعراب شغلتنا أمولنا وأهلونا فٱستغفر لنا يقولون بألسنتهم ما ليس فى قلوبهم قل فمن يملك لكم من ٱلله شيـا إن أراد بكم ضرا أو أراد بكم نفعا بل كان ٱلله بما تعملون خبيرا` | Kök çekirdekleri eksiksiz. | Akıcı diyalog. |
| **`48:12`** | `أ-ب-د`, `أ-م-ن`, `أ-ه-ل`, `ب-و-ر`, `ر-س-ل`, `ز-ي-ن`, `س-و-أ`, `ظ-ن-ن`, `ق-ل-ب`, `ق-و-م`, `ك-و-ن`<br>Rasm: `بل ظننتم أن لن ينقلب ٱلرسول وٱلمؤمنون إلى أهليهم أبدا وزين ذلك فى قلوبكم وظننتم ظن ٱلسوء وكنتم قوما بورا` | ب-و-ر çekirdeği korundu. | Güçlü. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`48:13`** | `أ-ل-ه`, `أ-م-ن`, `ر-س-ل`, `س-ع-ر`, `ع-ت-د`, `ك-ف-ر`<br>Rasm: `ومن لم يؤمن بٱلله ورسوله فإنا أعتدنا للكفرين سعيرا` | Kural 14 'harlı' çapraz kök yasağı gözetildi. | Sarsıcı. |
| **`48:14`** | `أ-ر-ض`, `أ-ل-ه`, `ر-ح-م`, `س-م-و`, `ش-ي-أ`, `ع-ذ-ب`, `غ-ف-ر`, `ك-و-ن`, `م-ل-ك`<br>Rasm: `ولله ملك ٱلسموت وٱلأرض يغفر لمن يشاء ويعذب من يشاء وكان ٱلله غفورا رحيما` | Kanonik karşılıklar tam. | Duru Türkçe. |
| **`48:15`** | `أ-خ-ذ`, `أ-ل-ه`, `ب-د-ل`, `ت-ب-ع`, `ح-س-د`, `خ-ل-ف`, `ر-و-د`, `ط-ل-ق`, `غ-ن-م`, `ف-ق-ه`, `ق-ب-ل`, `ق-ل-ل`, `ق-و-ل`, `ك-ل-م`, `ك-و-ن`, `و-ذ-ر`<br>Rasm: `سيقول ٱلمخلفون إذا ٱنطلقتم إلى مغانم لتأخذوها ذرونا نتبعكم يريدون أن يبدلوا كلم ٱلله قل لن تتبعونا كذلكم قال ٱلله من قبل فسيقولون بل تحسدوننا بل كانوا لا يفقهون إلا قليلا` | Kök çekirdekleri eksiksiz. | Canlı diyalog. |
| **`48:16`** | `أ-ت-ي`, `أ-ج-ر`, `أ-ل-م`, `أ-ل-ه`, `أ-و-ل`, `ب-أ-س`, `ح-س-ن`, `خ-ل-ف`, `د-ع-و`, `س-ل-م`, `ش-د-د`, `ط-و-ع`, `ع-ذ-ب`, `ع-ر-ب`, `ق-ب-ل`, `ق-ت-ل`, `ق-و-ل`, `ق-و-م`, `و-ل-ي`<br>Rasm: `قل للمخلفين من ٱلأعراب ستدعون إلى قوم أولى بأس شديد تقتلونهم أو يسلمون فإن تطيعوا يؤتكم ٱلله أجرا حسنا وإن تتولوا كما توليتم من قبل يعذبكم عذابا أليما` | 57:25 بَأْسٌ شَدِيدٌ tutarlılığı sağlandı. | Akıcı ve net. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`48:17`** | `أ-ل-م`, `أ-ل-ه`, `ت-ح-ت`, `ج-ر-ي`, `ج-ن-ن`, `ح-ر-ج`, `د-خ-ل`, `ر-س-ل`, `ط-و-ع`, `ع-ذ-ب`, `ع-ر-ج`, `ع-م-ي`, `ل-ي-س`, `م-ر-ض`, `ن-ه-ر`, `و-ل-ي`<br>Rasm: `ليس على ٱلأعمى حرج ولا على ٱلأعرج حرج ولا على ٱلمريض حرج ومن يطع ٱلله ورسوله يدخله جنت تجرى من تحتها ٱلأنهر ومن يتول يعذبه عذابا أليما` | ح-ر-ج çekirdeği korundu. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`48:18`** | `أ-ل-ه`, `أ-م-ن`, `ب-ي-ع`, `ت-ح-ت`, `ث-و-ب`, `ر-ض-و`, `س-ك-ن`, `ش-ج-ر`, `ع-ل-م`, `ف-ت-ح`, `ق-ر-ب`, `ق-ل-ب`, `ن-ز-ل`<br>Rasm: `لقد رضى ٱلله عن ٱلمؤمنين إذ يبايعونك تحت ٱلشجرة فعلم ما فى قلوبهم فأنزل ٱلسكينة عليهم وأثبهم فتحا قريبا` | 48:4 ve 48:10 ile bütünlük sağlandı. | Sıcak ve akıcı. |
| **`48:19`** | `أ-خ-ذ`, `أ-ل-ه`, `ح-ك-م`, `ع-ز-ز`, `غ-ن-م`, `ك-ث-ر`, `ك-و-ن`<br>Rasm: `ومغانم كثيرة يأخذونها وكان ٱلله عزيزا حكيما` | Kök uyumu tam. | Net. |
| **`48:20`** | `أ-خ-ذ`, `أ-ل-ه`, `أ-م-ن`, `أ-ي-ي`, `ص-ر-ط`, `ع-ج-ل`, `غ-ن-م`, `ق-و-م`, `ك-ث-ر`, `ك-ف-ف`, `ك-و-ن`, `ن-و-س`, `ه-د-ي`, `و-ع-د`, `ي-د-ي`<br>Rasm: `وعدكم ٱلله مغانم كثيرة تأخذونها فعجل لكم هذه وكف أيدى ٱلناس عنكم ولتكون ءاية للمؤمنين ويهديكم صرطا مستقيما` | Kök çekirdekleri eksiksiz. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`48:21`** | `أ-خ-ر`, `أ-ل-ه`, `ح-و-ط`, `ش-ي-أ`, `ق-د-ر`, `ك-ل-ل`, `ك-و-ن`<br>Rasm: `وأخرى لم تقدروا عليها قد أحاط ٱلله بها وكان ٱلله على كل شىء قديرا` | Kural 14 'henüz' ödüncünden kaçınıldı. | Duru Türkçe. |
| **`48:22`** | `د-ب-ر`, `ق-ت-ل`, `ك-ف-ر`, `ن-ص-ر`, `و-ج-د`, `و-ل-ي`<br>Rasm: `ولو قتلكم ٱلذين كفروا لولوا ٱلأدبر ثم لا يجدون وليا ولا نصيرا` | و-ل-ي ikili kullanımı ayrıştırıldı. | Akıcı. |
| **`48:23`** | `أ-ل-ه`, `ب-د-ل`, `خ-ل-و`, `س-ن-ن`, `ق-ب-ل`, `و-ج-د`<br>Rasm: `سنة ٱلله ٱلتى قد خلت من قبل ولن تجد لسنة ٱلله تبديلا` | سُنَّةَ ٱللَّهِ kanonik karşılığı korundu. | Güçlü. |
| **`48:24`** | `أ-ل-ه`, `ب-ص-ر`, `ب-ط-ن`, `ب-ع-د`, `ظ-ف-ر`, `ع-م-ل`, `ك-ف-ف`, `ك-و-ن`, `ي-د-ي`<br>Rasm: `وهو ٱلذى كف أيديهم عنكم وأيديكم عنهم ببطن مكة من بعد أن أظفركم عليهم وكان ٱلله بما تعملون بصيرا` | Kural 14 'vadi' yasağı gözetildi. | Doğal ve net. |
| **`48:25`** | `أ-ل-م`, `أ-ل-ه`, `أ-م-ن`, `ب-ل-غ`, `ح-ر-م`, `ح-ل-ل`, `د-خ-ل`, `ر-ج-ل`, `ر-ح-م`, `ز-ي-ل`, `س-ج-د`, `ش-ي-أ`, `ص-د-د`, `ص-و-ب`, `ع-ذ-ب`, `ع-ر-ر`, `ع-ك-ف`, `ع-ل-م`, `غ-ي-ر`, `ك-ف-ر`, `ن-س-و`, `ه-د-ي`, `و-ط-أ`<br>Rasm: `هم ٱلذين كفروا وصدوكم عن ٱلمسجد ٱلحرام وٱلهدى معكوفا أن يبلغ محله ولولا رجال مؤمنون ونساء مؤمنت لم تعلموهم أن تطـوهم فتصيبكم منهم معرة بغير علم ليدخل ٱلله فى رحمته من يشاء لو تزيلوا لعذبنا ٱلذين كفروا منهم عذابا أليما` | Tabula Rasa uyumu ve uzun koşul cümlesi berrak kuruldu. | Kural 15 uyumlu. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`48:26`** | `أ-ل-ه`, `أ-م-ن`, `أ-ه-ل`, `ج-ع-ل`, `ج-ه-ل`, `ح-ق-ق`, `ح-م-ي`, `ر-س-ل`, `س-ك-ن`, `ش-ي-أ`, `ع-ل-م`, `ق-ل-ب`, `ك-ف-ر`, `ك-ل-ل`, `ك-ل-م`, `ك-و-ن`, `ل-ز-م`, `ن-ز-ل`, `و-ق-ي`<br>Rasm: `إذ جعل ٱلذين كفروا فى قلوبهم ٱلحمية حمية ٱلجهلية فأنزل ٱلله سكينته على رسوله وعلى ٱلمؤمنين وألزمهم كلمة ٱلتقوى وكانوا أحق بها وأهلها وكان ٱلله بكل شىء عليما` | Kök çekirdekleri eksiksiz. | Duru ve akıcı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`48:27`** | `أ-ل-ه`, `أ-م-ن`, `ج-ع-ل`, `ح-ر-م`, `ح-ق-ق`, `ح-ل-ق`, `خ-و-ف`, `د-خ-ل`, `د-و-ن`, `ر-أ-س`, `ر-أ-ي`, `ر-س-ل`, `س-ج-د`, `ش-ي-أ`, `ص-د-ق`, `ع-ل-م`, `ف-ت-ح`, `ق-ر-ب`, `ق-ص-ر`<br>Rasm: `لقد صدق ٱلله رسوله ٱلرءيا بٱلحق لتدخلن ٱلمسجد ٱلحرام إن شاء ٱلله ءامنين محلقين رءوسكم ومقصرين لا تخافون فعلم ما لم تعلموا فجعل من دون ذلك فتحا قريبا` | 48:1 ve 48:18 ile ف-ت-ح bütünlüğü korundu. | Berrak ve güçlü. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`48:28`** | `أ-ل-ه`, `ح-ق-ق`, `د-ي-ن`, `ر-س-ل`, `ش-ه-د`, `ظ-ه-ر`, `ك-ف-ي`, `ك-ل-ل`, `ه-د-ي`<br>Rasm: `هو ٱلذى أرسل رسوله بٱلهدى ودين ٱلحق ليظهره على ٱلدين كله وكفى بٱلله شهيدا` | 61:9 v1.1 ile birebir kanonik tutarlılık sağlandı! | Güçlü. |
| **`48:29`** | `أ-ث-ر`, `أ-ج-ر`, `أ-ز-ر`, `أ-ل-ه`, `أ-م-ن`, `ب-غ-ي`, `ب-ي-ن`, `خ-ر-ج`, `ر-أ-ي`, `ر-ح-م`, `ر-س-ل`, `ر-ض-و`, `ر-ك-ع`, `ز-ر-ع`, `س-ج-د`, `س-و-ق`, `س-و-م`, `س-و-ي`, `ش-د-د`, `ش-ط-أ`, `ص-ل-ح`, `ع-ج-ب`, `ع-ظ-م`, `ع-م-ل`, `غ-ف-ر`, `غ-ل-ظ`, `غ-ي-ظ`, `ف-ض-ل`, `ك-ف-ر`, `م-ث-ل`, `و-ج-ه`, `و-ع-د`<br>Rasm: `محمد رسول ٱلله وٱلذين معه أشداء على ٱلكفار رحماء بينهم ترىهم ركعا سجدا يبتغون فضلا من ٱلله ورضونا سيماهم فى وجوههم من أثر ٱلسجود ذلك مثلهم فى ٱلتورىة ومثلهم فى ٱلإنجيل كزرع أخرج شطـه فـازره فٱستغلظ فٱستوى على سوقه يعجب ٱلزراع ليغيظ بهم ٱلكفار وعد ٱلله ٱلذين ءامنوا وعملوا ٱلصلحت منهم مغفرة وأجرا عظيما` | Tabula Rasa, Kural 14 ve 57:20 ekinciler tutarlılığı tam. | Görkemli ve duru kapanış. [v1.1 bağımsız denetim revizyonu uygulandı.] |

---

## 49. Hucurât Suresi (الحجرات — `49:1`–`49:18`)
- **Kaynak:** `surahs/049_hucurat.json` | **Ayet Sayısı:** `18` | **Benzersiz Kök:** `112` | **Sürüm:** `v1.1`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`49:1`** | `أ-ل-ه`, `أ-م-ن`, `ب-ي-ن`, `ر-س-ل`, `س-م-ع`, `ع-ل-م`, `ق-د-م`, `و-ق-ي`, `ي-د-ي`<br>Rasm: `يأيها ٱلذين ءامنوا لا تقدموا بين يدى ٱلله ورسوله وٱتقوا ٱلله إن ٱلله سميع عليم` | Kök çekirdekleri eksiksiz. | Duru ve güçlü açılış. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`49:2`** | `أ-م-ن`, `ب-ع-ض`, `ج-ه-ر`, `ح-ب-ط`, `ر-ف-ع`, `ش-ع-ر`, `ص-و-ت`, `ع-م-ل`, `ف-و-ق`, `ق-و-ل`, `ن-ب-أ`<br>Rasm: `يأيها ٱلذين ءامنوا لا ترفعوا أصوتكم فوق صوت ٱلنبى ولا تجهروا له بٱلقول كجهر بعضكم لبعض أن تحبط أعملكم وأنتم لا تشعرون` | Kural 14 'hiç' yasağı gözetildi. | Akıcı ve net. |
| **`49:3`** | `أ-ج-ر`, `أ-ل-ه`, `ر-س-ل`, `ص-و-ت`, `ع-ظ-م`, `ع-ن-د`, `غ-ض-ض`, `غ-ف-ر`, `ق-ل-ب`, `م-ح-ن`, `و-ق-ي`<br>Rasm: `إن ٱلذين يغضون أصوتهم عند رسول ٱلله أولئك ٱلذين ٱمتحن ٱلله قلوبهم للتقوى لهم مغفرة وأجر عظيم` | م-ح-ن çekirdeği korundu. | Akıcı Türkçe. |
| **`49:4`** | `ح-ج-ر`, `ع-ق-ل`, `ك-ث-ر`, `ن-د-و`, `و-ر-ي`<br>Rasm: `إن ٱلذين ينادونك من وراء ٱلحجرت أكثرهم لا يعقلون` | Arı Türkçe 'odalar' kullanıldı. | Duru anlatım. |
| **`49:5`** | `أ-ل-ه`, `خ-ر-ج`, `خ-ي-ر`, `ر-ح-م`, `ص-ب-ر`, `غ-ف-ر`, `ك-و-ن`<br>Rasm: `ولو أنهم صبروا حتى تخرج إليهم لكان خيرا لهم وٱلله غفور رحيم` | Kanonik karşılıklar tam. | Doğal Türkçe. |
| **`49:6`** | `أ-م-ن`, `ب-ي-ن`, `ج-ه-ل`, `ج-ي-أ`, `ص-ب-ح`, `ص-و-ب`, `ف-س-ق`, `ف-ع-ل`, `ق-و-م`, `ن-ب-أ`, `ن-د-م`<br>Rasm: `يأيها ٱلذين ءامنوا إن جاءكم فاسق بنبإ فتبينوا أن تصيبوا قوما بجهلة فتصبحوا على ما فعلتم ندمين` | Kural 14 'haber' yasağı gözetildi. | Kural 15 açık ve güçlü. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`49:7`** | `أ-ل-ه`, `أ-م-ر`, `أ-م-ن`, `ح-ب-ب`, `ر-س-ل`, `ر-ش-د`, `ز-ي-ن`, `ط-و-ع`, `ع-ص-ي`, `ع-ل-م`, `ع-ن-ت`, `ف-س-ق`, `ق-ل-ب`, `ك-ث-ر`, `ك-ر-ه`, `ك-ف-ر`<br>Rasm: `وٱعلموا أن فيكم رسول ٱلله لو يطيعكم فى كثير من ٱلأمر لعنتم ولكن ٱلله حبب إليكم ٱلإيمن وزينه فى قلوبكم وكره إليكم ٱلكفر وٱلفسوق وٱلعصيان أولئك هم ٱلرشدون` | Üçlü olumsuz kavram ve ر-ش-د ayrımı korundu. | Duru ve dengeli. |
| **`49:8`** | `أ-ل-ه`, `ح-ك-م`, `ع-ل-م`, `ف-ض-ل`, `ن-ع-م`<br>Rasm: `فضلا من ٱلله ونعمة وٱلله عليم حكيم` | Kanonik karşılıklar korundu. | Yalın. |
| **`49:9`** | `أ-ح-د`, `أ-خ-ر`, `أ-ل-ه`, `أ-م-ر`, `أ-م-ن`, `ب-غ-ي`, `ب-ي-ن`, `ح-ب-ب`, `ص-ل-ح`, `ط-و-ف`, `ع-د-ل`, `ف-ي-أ`, `ق-ت-ل`, `ق-س-ط`<br>Rasm: `وإن طائفتان من ٱلمؤمنين ٱقتتلوا فأصلحوا بينهما فإن بغت إحدىهما على ٱلأخرى فقتلوا ٱلتى تبغى حتى تفىء إلى أمر ٱلله فإن فاءت فأصلحوا بينهما بٱلعدل وأقسطوا إن ٱلله يحب ٱلمقسطين` | Kural 14 'hak' çapraz kök yasağı + ع-د-ل/ق-س-ط furûk ayrımı. | Duru ve dengeli. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`49:10`** | `أ-خ-و`, `أ-ل-ه`, `أ-م-ن`, `ب-ي-ن`, `ر-ح-م`, `ص-ل-ح`, `و-ق-ي`<br>Rasm: `إنما ٱلمؤمنون إخوة فأصلحوا بين أخويكم وٱتقوا ٱلله لعلكم ترحمون` | Kök uyumu tam. | Sıcak ve güçlü. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`49:11`** | `أ-م-ن`, `ب-أ-س`, `ب-ع-د`, `ت-و-ب`, `خ-ي-ر`, `س-خ-ر`, `س-م-و`, `ظ-ل-م`, `ع-س-ي`, `ف-س-ق`, `ق-و-م`, `ك-و-ن`, `ل-ق-ب`, `ل-م-ز`, `ن-ب-ز`, `ن-س-و`, `ن-ف-س`<br>Rasm: `يأيها ٱلذين ءامنوا لا يسخر قوم من قوم عسى أن يكونوا خيرا منهم ولا نساء من نساء عسى أن يكن خيرا منهن ولا تلمزوا أنفسكم ولا تنابزوا بٱلألقب بئس ٱلٱسم ٱلفسوق بعد ٱلإيمن ومن لم يتب فأولئك هم ٱلظلمون` | Kural 14 ve 15 tam uyumlu. | Akıcı ve net. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`49:12`** | `أ-ث-م`, `أ-ح-د`, `أ-خ-و`, `أ-ك-ل`, `أ-ل-ه`, `أ-م-ن`, `ب-ع-ض`, `ت-و-ب`, `ج-س-س`, `ج-ن-ب`, `ح-ب-ب`, `ر-ح-م`, `ظ-ن-ن`, `غ-ي-ب`, `ك-ث-ر`, `ك-ر-ه`, `ل-ح-م`, `م-و-ت`, `و-ق-ي`<br>Rasm: `يأيها ٱلذين ءامنوا ٱجتنبوا كثيرا من ٱلظن إن بعض ٱلظن إثم ولا تجسسوا ولا يغتب بعضكم بعضا أيحب أحدكم أن يأكل لحم أخيه ميتا فكرهتموه وٱتقوا ٱلله إن ٱلله تواب رحيم` | ج-س-س ve غ-ي-ب ayrımları net korundu. | Sarsıcı ve arı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`49:13`** | `أ-ل-ه`, `أ-ن-ث`, `ج-ع-ل`, `خ-ب-ر`, `خ-ل-ق`, `ذ-ك-ر`, `ش-ع-ب`, `ع-ر-ف`, `ع-ل-م`, `ع-ن-د`, `ق-ب-ل`, `ك-ر-م`, `ن-و-س`, `و-ق-ي`<br>Rasm: `يأيها ٱلناس إنا خلقنكم من ذكر وأنثى وجعلنكم شعوبا وقبائل لتعارفوا إن أكرمكم عند ٱلله أتقىكم إن ٱلله عليم خبير` | عَلِيمٌ خَبِيرٌ furûk ayrımı korundu. | Evrensel ve duru. |
| **`49:14`** | `أ-ل-ه`, `أ-م-ن`, `د-خ-ل`, `ر-ح-م`, `ر-س-ل`, `س-ل-م`, `ش-ي-أ`, `ط-و-ع`, `ع-ر-ب`, `ع-م-ل`, `غ-ف-ر`, `ق-ل-ب`, `ق-و-ل`, `ل-ي-ت`<br>Rasm: `قالت ٱلأعراب ءامنا قل لم تؤمنوا ولكن قولوا أسلمنا ولما يدخل ٱلإيمن فى قلوبكم وإن تطيعوا ٱلله ورسوله لا يلتكم من أعملكم شيـا إن ٱلله غفور رحيم` | Kur'an'ın en temel إِيمَان ↔ إِسْلَام ayrımı berrak aktarıldı. | Kural 15 tam uyumlu. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`49:15`** | `أ-ل-ه`, `أ-م-ن`, `ج-ه-د`, `ر-س-ل`, `ر-ي-ب`, `س-ب-ل`, `ص-د-ق`, `م-و-ل`, `ن-ف-س`<br>Rasm: `إنما ٱلمؤمنون ٱلذين ءامنوا بٱلله ورسوله ثم لم يرتابوا وجهدوا بأمولهم وأنفسهم فى سبيل ٱلله أولئك هم ٱلصدقون` | 49:14'ün tanım tamamlayıcısı. | Güçlü ve arı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`49:16`** | `أ-ر-ض`, `أ-ل-ه`, `د-ي-ن`, `س-م-و`, `ش-ي-أ`, `ع-ل-م`, `ق-و-ل`, `ك-ل-ل`<br>Rasm: `قل أتعلمون ٱلله بدينكم وٱلله يعلم ما فى ٱلسموت وما فى ٱلأرض وٱلله بكل شىء عليم` | Tabula Rasa kanonik د-ي-ن kullanımı. | Keskin soru. |
| **`49:17`** | `أ-ل-ه`, `أ-م-ن`, `س-ل-م`, `ص-د-ق`, `ق-و-ل`, `ك-و-ن`, `م-ن-ن`, `ه-د-ي`<br>Rasm: `يمنون عليك أن أسلموا قل لا تمنوا على إسلمكم بل ٱلله يمن عليكم أن هدىكم للإيمن إن كنتم صدقين` | Kural 14 'asıl' çapraz kök yasağı gözetildi. | Duru ve etkili. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`49:18`** | `أ-ر-ض`, `أ-ل-ه`, `ب-ص-ر`, `س-م-و`, `ع-ل-م`, `ع-م-ل`, `غ-ي-ب`<br>Rasm: `إن ٱلله يعلم غيب ٱلسموت وٱلأرض وٱلله بصير بما تعملون` | Kök uyumu tam. | Güçlü kapanış. [v1.1 bağımsız denetim revizyonu uygulandı.] |

---

## 50. Kāf Suresi (ق — `50:1`–`50:45`)
- **Kaynak:** `surahs/050_kaf.json` | **Ayet Sayısı:** `45` | **Benzersiz Kök:** `147` | **Sürüm:** `v1.1`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`50:1`** | `ق-ر-أ`, `م-ج-د`<br>Rasm: `ق وٱلقرءان ٱلمجيد` | Kök ve Rasm uyumu tam. | Arı Türkçe, güçlü açılış. |
| **`50:2`** | `ج-ي-أ`, `ش-ي-أ`, `ع-ج-ب`, `ق-و-ل`, `ك-ف-ر`, `ن-ذ-ر`<br>Rasm: `بل عجبوا أن جاءهم منذر منهم فقال ٱلكفرون هذا شىء عجيب` | İkili ع-ج-ب vurgusu korundu. | Akıcı Türkçe. |
| **`50:3`** | `ب-ع-د`, `ت-ر-ب`, `ر-ج-ع`, `ك-و-ن`, `م-و-ت`<br>Rasm: `أءذا متنا وكنا ترابا ذلك رجع بعيد` | Soru yapısı tam aktarıldı. | Duru anlatım. |
| **`50:4`** | `أ-ر-ض`, `ح-ف-ظ`, `ع-ل-م`, `ع-ن-د`, `ك-ت-ب`, `ن-ق-ص`<br>Rasm: `قد علمنا ما تنقص ٱلأرض منهم وعندنا كتب حفيظ` | Kök çekirdekleri eksiksiz. | Net ve dengeli. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:5`** | `أ-م-ر`, `ج-ي-أ`, `ح-ق-ق`, `ك-ذ-ب`, `م-ر-ج`<br>Rasm: `بل كذبوا بٱلحق لما جاءهم فهم فى أمر مريج` | م-ر-ج çekirdeği korundu. | Doğal Türkçe. |
| **`50:6`** | `ب-ن-ي`, `ز-ي-ن`, `س-م-و`, `ف-ر-ج`, `ف-و-ق`, `ك-ي-ف`, `ن-ظ-ر`<br>Rasm: `أفلم ينظروا إلى ٱلسماء فوقهم كيف بنينها وزينها وما لها من فروج` | Kök uyumu tam. | Canlı imge. |
| **`50:7`** | `أ-ر-ض`, `ب-ه-ج`, `ر-س-و`, `ز-و-ج`, `ك-ل-ل`, `ل-ق-ي`, `م-د-د`, `ن-ب-ت`<br>Rasm: `وٱلأرض مددنها وألقينا فيها روسى وأنبتنا فيها من كل زوج بهيج` | ب-ه-ج çekirdeği korundu. | Arı Türkçe. |
| **`50:8`** | `ب-ص-ر`, `ذ-ك-ر`, `ع-ب-د`, `ك-ل-ل`, `ن-و-ب`<br>Rasm: `تبصرة وذكرى لكل عبد منيب` | ن-و-ب çekirdeği korundu. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:9`** | `ب-ر-ك`, `ج-ن-ن`, `ح-ب-ب`, `ح-ص-د`, `س-م-و`, `م-و-ه`, `ن-ب-ت`, `ن-ز-ل`<br>Rasm: `ونزلنا من ٱلسماء ماء مبركا فأنبتنا به جنت وحب ٱلحصيد` | Kural 14 'tane' yasağı gözetildi. | Duru ve arı Türkçe. |
| **`50:10`** | `ب-س-ق`, `ط-ل-ع`, `ن-خ-ل`, `ن-ض-د`<br>Rasm: `وٱلنخل باسقت لها طلع نضيد` | Kök çekirdekleri eksiksiz. | Duru Türkçe. |
| **`50:11`** | `ب-ل-د`, `ح-ي-ي`, `خ-ر-ج`, `ر-ز-ق`, `ع-ب-د`, `م-و-ت`<br>Rasm: `رزقا للعباد وأحيينا به بلدة ميتا كذلك ٱلخروج` | 50:3-4 ile diriliş bağı korundu. | Akıcı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:12`** | `ر-س-س`, `ص-ح-ب`, `ق-ب-ل`, `ق-و-م`, `ك-ذ-ب`<br>Rasm: `كذبت قبلهم قوم نوح وأصحب ٱلرس وثمود` | ر-س-س çekirdeği korundu. | Net. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:13`** | `أ-خ-و`, `ع-و-د`<br>Rasm: `وعاد وفرعون وإخون لوط` | Akıcı sıralama. | Duru Türkçe. |
| **`50:14`** | `ح-ق-ق`, `ر-س-ل`, `ص-ح-ب`, `ق-و-م`, `ك-ذ-ب`, `ك-ل-ل`, `و-ع-د`<br>Rasm: `وأصحب ٱلأيكة وقوم تبع كل كذب ٱلرسل فحق وعيد` | وَعِيدِ çekirdeği korundu. | Güçlü ritim. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:15`** | `أ-و-ل`, `ج-د-د`, `خ-ل-ق`, `ع-ي-ي`, `ل-ب-س`<br>Rasm: `أفعيينا بٱلخلق ٱلأول بل هم فى لبس من خلق جديد` | ع-ي-ي ve ل-ب-س çekirdekleri tam. | Net anlatım. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:16`** | `أ-ن-س`, `ح-ب-ل`, `خ-ل-ق`, `ع-ل-م`, `ق-ر-ب`, `ن-ف-س`, `و-ر-د`, `و-س-و-س`<br>Rasm: `ولقد خلقنا ٱلإنسن ونعلم ما توسوس به نفسه ونحن أقرب إليه من حبل ٱلوريد` | Kural 14 'vesvese' ve 'şah' yasakları tam gözetildi. | Güçlü ve arı. |
| **`50:17`** | `ش-م-ل`, `ق-ع-د`, `ل-ق-ي`, `ي-م-ن`<br>Rasm: `إذ يتلقى ٱلمتلقيان عن ٱليمين وعن ٱلشمال قعيد` | Kural 14 'kayıt' yasağı gözetildi. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:18`** | `ر-ق-ب`, `ع-ت-د`, `ق-و-ل`, `ل-ف-ظ`<br>Rasm: `ما يلفظ من قول إلا لديه رقيب عتيد` | Kural 14 'hazır' çapraz kök yasağı gözetildi. | Keskin ve arı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:19`** | `ج-ي-أ`, `ح-ق-ق`, `ح-ي-د`, `س-ك-ر`, `ك-و-ن`, `م-و-ت`<br>Rasm: `وجاءت سكرة ٱلموت بٱلحق ذلك ما كنت منه تحيد` | Kural 14 'sarhoş' yasağı gözetildi. | Sarsıcı ve arı. |
| **`50:20`** | `ص-و-ر`, `ن-ف-خ`, `و-ع-د`, `ي-و-م`<br>Rasm: `ونفخ فى ٱلصور ذلك يوم ٱلوعيد` | 50:14 ile و-ع-د kök bağı korundu. | Sarsıcı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:21`** | `ج-ي-أ`, `س-و-ق`, `ش-ه-د`, `ك-ل-ل`, `ن-ف-س`<br>Rasm: `وجاءت كل نفس معها سائق وشهيد` | Kök uyumu tam. | Yalın ve güçlü. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:22`** | `ب-ص-ر`, `ح-د-د`, `غ-ط-و`, `غ-ف-ل`, `ك-ش-ف`, `ك-و-ن`, `ي-و-م`<br>Rasm: `لقد كنت فى غفلة من هذا فكشفنا عنك غطاءك فبصرك ٱليوم حديد` | ح-د-د çift anlamlı keskinlik çekirdeği korundu. | Sarsıcı. |
| **`50:23`** | `ع-ت-د`, `ق-ر-ن`, `ق-و-ل`<br>Rasm: `وقال قرينه هذا ما لدى عتيد` | 50:18 ile ع-ت-د kök tutarlılığı sağlandı. | Akıcı. |
| **`50:24`** | `ع-ن-د`, `ك-ف-ر`, `ك-ل-ل`, `ل-ق-ي`<br>Rasm: `ألقيا فى جهنم كل كفار عنيد` | Kural 14 'inat' yasağı gözetildi. | Güçlü hitap. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:25`** | `خ-ي-ر`, `ر-ي-ب`, `ع-د-و`, `م-ن-ع`<br>Rasm: `مناع للخير معتد مريب` | Kural 14 'sınır' yasağı gözetildi. | Akıcı ve keskin. |
| **`50:26`** | `أ-خ-ر`, `أ-ل-ه`, `ج-ع-ل`, `ش-د-د`, `ع-ذ-ب`, `ل-ق-ي`<br>Rasm: `ٱلذى جعل مع ٱلله إلها ءاخر فألقياه فى ٱلعذاب ٱلشديد` | Allah vs ilâh politikası tam uygulandı. | Güçlü. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:27`** | `ب-ع-د`, `ر-ب-ب`, `ض-ل-ل`, `ط-غ-ي`, `ق-ر-ن`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `قال قرينه ربنا ما أطغيته ولكن كان فى ضلل بعيد` | Diyalog canlılığı korundu. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:28`** | `خ-ص-م`, `ق-د-م`, `ق-و-ل`, `و-ع-د`<br>Rasm: `قال لا تختصموا لدى وقد قدمت إليكم بٱلوعيد` | Kök uyumu tam. | Keskin. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:29`** | `ب-د-ل`, `ظ-ل-م`, `ع-ب-د`, `ق-و-ل`<br>Rasm: `ما يبدل ٱلقول لدى وما أنا بظلم للعبيد` | ظَلَّام vurgusu net korundu. | Güçlü. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:30`** | `ز-ي-د`, `ق-و-ل`, `م-ل-أ`, `ي-و-م`<br>Rasm: `يوم نقول لجهنم هل ٱمتلأت وتقول هل من مزيد` | 50:35 مَزِيدٌ ile birebir kök birliği sağlandı. | Sarsıcı ve arı. |
| **`50:31`** | `ب-ع-د`, `ج-ن-ن`, `ز-ل-ف`, `غ-ي-ر`, `و-ق-ي`<br>Rasm: `وأزلفت ٱلجنة للمتقين غير بعيد` | غَيْرَ بَعِيدٍ vurgusu korundu. | Duru Türkçe. |
| **`50:32`** | `أ-و-ب`, `ح-ف-ظ`, `ك-ل-ل`, `و-ع-د`<br>Rasm: `هذا ما توعدون لكل أواب حفيظ` | Kural 14 arı Türkçe uyumu sağlandı. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:33`** | `ج-ي-أ`, `خ-ش-ي`, `ر-ح-م`, `غ-ي-ب`, `ق-ل-ب`, `ن-و-ب`<br>Rasm: `من خشى ٱلرحمن بٱلغيب وجاء بقلب منيب` | 50:8 ile ن-و-ب kök bağı korundu. | Sıcak ve duru. |
| **`50:34`** | `خ-ل-د`, `د-خ-ل`, `س-ل-م`, `ي-و-م`<br>Rasm: `ٱدخلوها بسلم ذلك يوم ٱلخلود` | Kök çekirdekleri eksiksiz. | Aydınlık kapanış. |
| **`50:35`** | `ز-ي-د`, `ش-ي-أ`<br>Rasm: `لهم ما يشاءون فيها ولدينا مزيد` | 50:30 مَزِيدٌ ↔ 50:35 مَزِيدٌ Mesânî köprüsü korundu. | Duru Türkçe. |
| **`50:36`** | `ب-ط-ش`, `ب-ل-د`, `ح-ي-ص`, `ش-د-د`, `ق-ب-ل`, `ق-ر-ن`, `ن-ق-ب`, `ه-ل-ك`<br>Rasm: `وكم أهلكنا قبلهم من قرن هم أشد منهم بطشا فنقبوا فى ٱلبلد هل من محيص` | ن-ق-ب ve ح-ي-ص çekirdekleri tam aktarıldı. | Güçlü. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:37`** | `ذ-ك-ر`, `س-م-ع`, `ش-ه-د`, `ق-ل-ب`, `ك-و-ن`, `ل-ق-ي`<br>Rasm: `إن فى ذلك لذكرى لمن كان له قلب أو ألقى ٱلسمع وهو شهيد` | أَلْقَى ٱلسَّمْعَ çekirdeği korundu. | Etkileyici. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:38`** | `أ-ر-ض`, `ب-ي-ن`, `خ-ل-ق`, `س-ت-ت`, `س-م-و`, `ل-غ-ب`, `م-س-س`, `ي-و-م`<br>Rasm: `ولقد خلقنا ٱلسموت وٱلأرض وما بينهما فى ستة أيام وما مسنا من لغوب` | 50:15 ile güç bütünlüğü korundu. | Arı Türkçe. |
| **`50:39`** | `ح-م-د`, `ر-ب-ب`, `س-ب-ح`, `ش-م-س`, `ص-ب-ر`, `ط-ل-ع`, `غ-ر-ب`, `ق-ب-ل`, `ق-و-ل`<br>Rasm: `فٱصبر على ما يقولون وسبح بحمد ربك قبل طلوع ٱلشمس وقبل ٱلغروب` | Kök çekirdekleri eksiksiz. | Duru. |
| **`50:40`** | `د-ب-ر`, `س-ب-ح`, `س-ج-د`, `ل-ي-ل`<br>Rasm: `ومن ٱليل فسبحه وأدبر ٱلسجود` | 52:49 ile paralel yapı korundu. | Akıcı. |
| **`50:41`** | `س-م-ع`, `ق-ر-ب`, `ك-و-ن`, `ن-د-و`, `ي-و-م`<br>Rasm: `وٱستمع يوم يناد ٱلمناد من مكان قريب` | Gerilimli çağrı ritmi korundu. | Yalın. |
| **`50:42`** | `ح-ق-ق`, `خ-ر-ج`, `س-م-ع`, `ص-ي-ح`, `ي-و-م`<br>Rasm: `يوم يسمعون ٱلصيحة بٱلحق ذلك يوم ٱلخروج` | 50:11 ile خ-ر-ج simetrisi korundu. | Güçlü. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`50:43`** | `ح-ي-ي`, `ص-ي-ر`, `م-و-ت`<br>Rasm: `إنا نحن نحى ونميت وإلينا ٱلمصير` | Mesânî çifti korundu. | Keskin. |
| **`50:44`** | `أ-ر-ض`, `ح-ش-ر`, `س-ر-ع`, `ش-ق-ق`, `ي-س-ر`, `ي-و-م`<br>Rasm: `يوم تشقق ٱلأرض عنهم سراعا ذلك حشر علينا يسير` | سِرَاعًا ve ح-ش-ر tam korundu. | Duru Türkçe. |
| **`50:45`** | `ج-ب-ر`, `خ-و-ف`, `ذ-ك-ر`, `ع-ل-م`, `ق-ر-أ`, `ق-و-ل`, `و-ع-د`<br>Rasm: `نحن أعلم بما يقولون وما أنت عليهم بجبار فذكر بٱلقرءان من يخاف وعيد` | Kural 14 'zor' yasağı gözetildi. | Güçlü kapanış. [v1.1 bağımsız denetim revizyonu uygulandı.] |

---

## 51. Zâriyât Suresi (الذاريات — `51:1`–`51:60`)
- **Kaynak:** `surahs/051_zariyat.json` | **Ayet Sayısı:** `60` | **Benzersiz Kök:** `141` | **Sürüm:** `v1.1`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`51:1`** | `ذ-ر-و`<br>Rasm: `وٱلذريت ذروا` | Mef'ûl-i mutlak ritmi korundu. | Güçlü açılış. |
| **`51:2`** | `ح-م-ل`, `و-ق-ر`<br>Rasm: `فٱلحملت وقرا` | فَ sıralı bağlacı 'Ardından' ile aktarıldı. | Akıcı. |
| **`51:3`** | `ج-ر-ي`, `ي-س-ر`<br>Rasm: `فٱلجريت يسرا` | Kök uyumu tam. | Yalın. |
| **`51:4`** | `أ-م-ر`, `ق-س-م`<br>Rasm: `فٱلمقسمت أمرا` | Dörtlü ant dizisi bütünlükle kuruldu. | Güçlü ritim. |
| **`51:5`** | `ص-د-ق`, `و-ع-د`<br>Rasm: `إنما توعدون لصادق` | Cevab-ı kasem vurgusu korundu. | Net. |
| **`51:6`** | `د-ي-ن`, `و-ق-ع`<br>Rasm: `وإن ٱلدين لوقع` | Tabula Rasa kanonik د-ي-ن karşılığı. | Güçlü. |
| **`51:7`** | `ح-ب-ك`, `س-م-و`<br>Rasm: `وٱلسماء ذات ٱلحبك` | ح-ب-ك hapax kökünün dokuma/örgü çekirdeği korundu. | Arı Türkçe. |
| **`51:8`** | `خ-ل-ف`, `ق-و-ل`<br>Rasm: `إنكم لفى قول مختلف` | Kök uyumu tam. | Net. |
| **`51:9`** | `أ-ف-ك`<br>Rasm: `يؤفك عنه من أفك` | İkili أ-ف-ك edilgen vurgusu korundu. | Keskin anlatım. |
| **`51:10`** | `خ-ر-ص`, `ق-ت-ل`<br>Rasm: `قتل ٱلخرصون` | خ-ر-ص çekirdeği korundu. | Canlı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`51:11`** | `س-ه-و`, `غ-م-ر`<br>Rasm: `ٱلذين هم فى غمرة ساهون` | Fiziksel غ-م-ر imgesi korundu. | Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`51:12`** | `د-ي-ن`, `س-أ-ل`, `ي-و-م`<br>Rasm: `يسـلون أيان يوم ٱلدين` | Kural 14 arı Türkçe uyumu sağlandı. | Keskin ve doğal. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`51:13`** | `ف-ت-ن`, `ن-و-ر`, `ي-و-م`<br>Rasm: `يوم هم على ٱلنار يفتنون` | ف-ت-ن altın potası çekirdeği birebir korundu. | Sarsıcı ve arı. |
| **`51:14`** | `ذ-و-ق`, `ع-ج-ل`, `ف-ت-ن`, `ك-و-ن`<br>Rasm: `ذوقوا فتنتكم هذا ٱلذى كنتم به تستعجلون` | ع-ج-ل ayette doğrudan bulunduğu için çapraz kök ihlali yok. | Keskin hitap. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`51:15`** | `ج-ن-ن`, `ع-ي-ن`, `و-ق-ي`<br>Rasm: `إن ٱلمتقين فى جنت وعيون` | Kanonik karşılıklar korundu. | Duru Türkçe. |
| **`51:16`** | `أ-ت-ي`, `أ-خ-ذ`, `ح-س-ن`, `ر-ب-ب`, `ق-ب-ل`, `ك-و-ن`<br>Rasm: `ءاخذين ما ءاتىهم ربهم إنهم كانوا قبل ذلك محسنين` | Kök çekirdekleri eksiksiz. | Akıcı. |
| **`51:17`** | `ق-ل-ل`, `ك-و-ن`, `ل-ي-ل`, `ه-ج-ع`<br>Rasm: `كانوا قليلا من ٱليل ما يهجعون` | ه-ج-ع çekirdeği korundu. | Yalın ve güçlü. |
| **`51:18`** | `س-ح-ر`, `غ-ف-ر`<br>Rasm: `وبٱلأسحار هم يستغفرون` | Kural 14 'sabah/vakit' ödünçleri temizlendi. | Arı ve şiirsel. |
| **`51:19`** | `ح-ر-م`, `ح-ق-ق`, `س-أ-ل`, `م-و-ل`<br>Rasm: `وفى أمولهم حق للسائل وٱلمحروم` | Kök çekirdekleri eksiksiz. | Duru Türkçe. |
| **`51:20`** | `أ-ر-ض`, `أ-ي-ي`, `ي-ق-ن`<br>Rasm: `وفى ٱلأرض ءايت للموقنين` | Kök uyumu tam. | Akıcı. |
| **`51:21`** | `ب-ص-ر`, `ن-ف-س`<br>Rasm: `وفى أنفسكم أفلا تبصرون` | Güçlü içe dönük soru. | Kural 15 uyumlu. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`51:22`** | `ر-ز-ق`, `س-م-و`, `و-ع-د`<br>Rasm: `وفى ٱلسماء رزقكم وما توعدون` | 51:5 ile و-ع-د kök bağı korundu. | Duru Türkçe. |
| **`51:23`** | `أ-ر-ض`, `ح-ق-ق`, `ر-ب-ب`, `س-م-و`, `م-ث-ل`, `ن-ط-ق`<br>Rasm: `فورب ٱلسماء وٱلأرض إنه لحق مثل ما أنكم تنطقون` | Kozmik ر-ب-ب ve somut benzetme korundu. | Güçlü anlatım. |
| **`51:24`** | `أ-ت-ي`, `ح-د-ث`, `ض-ي-ف`, `ك-ر-م`<br>Rasm: `هل أتىك حديث ضيف إبرهيم ٱلمكرمين` | Kök çekirdekleri tam. | Doğal soru. |
| **`51:25`** | `د-خ-ل`, `س-ل-م`, `ق-و-ل`, `ق-و-م`, `ن-ك-ر`<br>Rasm: `إذ دخلوا عليه فقالوا سلما قال سلم قوم منكرون` | س-ل-م çekirdeği korundu. | Canlı diyalog. |
| **`51:26`** | `أ-ه-ل`, `ج-ي-أ`, `ر-و-غ`, `س-م-ن`, `ع-ج-ل`<br>Rasm: `فراغ إلى أهله فجاء بعجل سمين` | ر-و-غ çekirdeği tam aktarıldı. | Akıcı anlatı. |
| **`51:27`** | `أ-ك-ل`, `ق-ر-ب`, `ق-و-ل`<br>Rasm: `فقربه إليهم قال ألا تأكلون` | Kısa, canlı diyalog. | Duru Türkçe. |
| **`51:28`** | `ب-ش-ر`, `خ-و-ف`, `ع-ل-م`, `غ-ل-م`, `ق-و-ل`, `و-ج-س`<br>Rasm: `فأوجس منهم خيفة قالوا لا تخف وبشروه بغلم عليم` | و-ج-س çekirdeği tam verildi. | Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`51:29`** | `ص-ر-ر`, `ص-ك-ك`, `ع-ج-ز`, `ع-ق-م`, `ق-ب-ل`, `ق-و-ل`, `م-ر-أ`, `و-ج-ه`<br>Rasm: `فأقبلت ٱمرأته فى صرة فصكت وجهها وقالت عجوز عقيم` | ص-ر-ر ve ص-ك-ك canlı fiziksel çekirdekler korundu. | Doğal anlatı. |
| **`51:30`** | `ح-ك-م`, `ر-ب-ب`, `ع-ل-م`, `ق-و-ل`<br>Rasm: `قالوا كذلك قال ربك إنه هو ٱلحكيم ٱلعليم` | Kanonik karşılıklar tam. | Duru Türkçe. |
| **`51:31`** | `خ-ط-ب`, `ر-س-ل`, `ق-و-ل`<br>Rasm: `قال فما خطبكم أيها ٱلمرسلون` | خ-ط-ب çekirdeği korundu. | Net diyalog. |
| **`51:32`** | `ج-ر-م`, `ر-س-ل`, `ق-و-ل`, `ق-و-م`<br>Rasm: `قالوا إنا أرسلنا إلى قوم مجرمين` | ج-ر-م kanonik karşılığı korundu. | Akıcı. |
| **`51:33`** | `ح-ج-ر`, `ر-س-ل`, `ط-ي-ن`<br>Rasm: `لنرسل عليهم حجارة من طين` | Kural 14 'kil' yasağı gözetildi. | Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`51:34`** | `ر-ب-ب`, `س-ر-ف`, `س-و-م`, `ع-ن-د`<br>Rasm: `مسومة عند ربك للمسرفين` | س-و-م ve س-ر-ف çekirdekleri tam. | Duru Türkçe. |
| **`51:35`** | `أ-م-ن`, `خ-ر-ج`, `ك-و-ن`<br>Rasm: `فأخرجنا من كان فيها من ٱلمؤمنين` | Kök uyumu tam. | Akıcı. |
| **`51:36`** | `ب-ي-ت`, `س-ل-م`, `غ-ي-ر`, `و-ج-د`<br>Rasm: `فما وجدنا فيها غير بيت من ٱلمسلمين` | Kanonik س-ل-م ve 51:35 أ-م-ن bağlantısı korundu. | Net ve sarsıcı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`51:37`** | `أ-ل-م`, `أ-ي-ي`, `ت-ر-ك`, `خ-و-ف`, `ع-ذ-ب`<br>Rasm: `وتركنا فيها ءاية للذين يخافون ٱلعذاب ٱلأليم` | Kök çekirdekleri eksiksiz. | Duru Türkçe. |
| **`51:38`** | `ب-ي-ن`, `ر-س-ل`, `س-ل-ط`<br>Rasm: `وفى موسى إذ أرسلنه إلى فرعون بسلطن مبين` | 51:37 ile bağlam bağlantısı kuruldu. | Akıcı. |
| **`51:39`** | `ج-ن-ن`, `ر-ك-ن`, `س-ح-ر`, `ق-و-ل`, `و-ل-ي`<br>Rasm: `فتولى بركنه وقال سحر أو مجنون` | Kural 14 'destek' ödüncünden kaçınıldı. | Arı Türkçe. |
| **`51:40`** | `أ-خ-ذ`, `ج-ن-د`, `ل-و-م`, `ن-ب-ذ`, `ي-م-م`<br>Rasm: `فأخذنه وجنوده فنبذنهم فى ٱليم وهو مليم` | مُلِيم (kınanmayı hak etmiş) tam verildi. | Güçlü anlatım. |
| **`51:41`** | `ر-س-ل`, `ر-و-ح`, `ع-ق-م`, `ع-و-د`<br>Rasm: `وفى عاد إذ أرسلنا عليهم ٱلريح ٱلعقيم` | 51:29 ile ع-ق-م kök bağı korundu. | Duru Türkçe. |
| **`51:42`** | `أ-ت-ي`, `ج-ع-ل`, `ر-م-م`, `ش-ي-أ`, `و-ذ-ر`<br>Rasm: `ما تذر من شىء أتت عليه إلا جعلته كٱلرميم` | ر-م-م fiziksel çekirdeği korundu. | Canlı imge. |
| **`51:43`** | `ح-ي-ن`, `ق-و-ل`, `م-ت-ع`<br>Rasm: `وفى ثمود إذ قيل لهم تمتعوا حتى حين` | Kök uyumu tam. | Akıcı. |
| **`51:44`** | `أ-خ-ذ`, `أ-م-ر`, `ر-ب-ب`, `ص-ع-ق`, `ع-ت-و`, `ن-ظ-ر`<br>Rasm: `فعتوا عن أمر ربهم فأخذتهم ٱلصعقة وهم ينظرون` | Kök çekirdekleri eksiksiz. | Sarsıcı anlatım. |
| **`51:45`** | `ط-و-ع`, `ق-و-م`, `ك-و-ن`, `ن-ص-ر`<br>Rasm: `فما ٱستطعوا من قيام وما كانوا منتصرين` | İki olumsuz yapı dengeli aktarıldı. | Duru Türkçe. |
| **`51:46`** | `ف-س-ق`, `ق-ب-ل`, `ق-و-م`, `ك-و-ن`<br>Rasm: `وقوم نوح من قبل إنهم كانوا قوما فسقين` | Kanonik ف-س-ق karşılığı korundu. | Akıcı. |
| **`51:47`** | `أ-ي-د`, `ب-ن-ي`, `س-م-و`, `و-س-ع`<br>Rasm: `وٱلسماء بنينها بأييد وإنا لموسعون` | مُوسِعُون sürekli genişletme çekirdeği tam korundu. | Güçlü ve arı. |
| **`51:48`** | `أ-ر-ض`, `ف-ر-ش`, `م-ه-د`, `ن-ع-م`<br>Rasm: `وٱلأرض فرشنها فنعم ٱلمهدون` | ف-ر-ش ve م-ه-د ayrımları korundu. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`51:49`** | `خ-ل-ق`, `ذ-ك-ر`, `ز-و-ج`, `ش-ي-أ`, `ك-ل-ل`<br>Rasm: `ومن كل شىء خلقنا زوجين لعلكم تذكرون` | لَعَلَّكُمْ Kural 14 'ki'siz akıcı kuruldu. | Duru ve güçlü. |
| **`51:50`** | `أ-ل-ه`, `ب-ي-ن`, `ف-ر-ر`, `ن-ذ-ر`<br>Rasm: `ففروا إلى ٱلله إنى لكم منه نذير مبين` | ف-ر-ر enerjisi korundu. | Sarsıcı çağrı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`51:51`** | `أ-خ-ر`, `أ-ل-ه`, `ب-ي-ن`, `ج-ع-ل`, `ن-ذ-ر`<br>Rasm: `ولا تجعلوا مع ٱلله إلها ءاخر إنى لكم منه نذير مبين` | Allah vs ilâh politikası birebir uygulandı. | Net ve tutarlı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`51:52`** | `أ-ت-ي`, `ج-ن-ن`, `ر-س-ل`, `س-ح-ر`, `ق-ب-ل`, `ق-و-ل`<br>Rasm: `كذلك ما أتى ٱلذين من قبلهم من رسول إلا قالوا ساحر أو مجنون` | 51:39 ile birebir tutarlılık korundu. | Akıcı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`51:53`** | `ط-غ-ي`, `ق-و-م`, `و-ص-ي`<br>Rasm: `أتواصوا به بل هم قوم طاغون` | Kural 14 'vasiyet' yerine arı Türkçe kullanıldı. | Duru ve etkili. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`51:54`** | `ل-و-م`, `و-ل-ي`<br>Rasm: `فتول عنهم فما أنت بملوم` | 51:40 ile ل-و-م Mesânî karşıtlığı korundu. | Kısa ve net. |
| **`51:55`** | `أ-م-ن`, `ذ-ك-ر`, `ن-ف-ع`<br>Rasm: `وذكر فإن ٱلذكرى تنفع ٱلمؤمنين` | Kök uyumu tam. | Özlü ve güçlü. |
| **`51:56`** | `أ-ن-س`, `ج-ن-ن`, `خ-ل-ق`, `ع-ب-د`<br>Rasm: `وما خلقت ٱلجن وٱلإنس إلا ليعبدون` | Tabula Rasa kanonik kök karşılıkları eksiksiz. | Berrak ve güçlü. |
| **`51:57`** | `ر-ز-ق`, `ر-و-د`, `ط-ع-م`<br>Rasm: `ما أريد منهم من رزق وما أريد أن يطعمون` | Kök çekirdekleri eksiksiz. | Duru Türkçe. |
| **`51:58`** | `أ-ل-ه`, `ر-ز-ق`, `ق-و-ي`, `م-ت-ن`<br>Rasm: `إن ٱلله هو ٱلرزاق ذو ٱلقوة ٱلمتين` | Kural 14 çapraz kök ('sahip' ص-ح-ب) temizlendi. | Güçlü ve arı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`51:59`** | `ذ-ن-ب`, `ص-ح-ب`, `ظ-ل-م`, `ع-ج-ل`, `م-ث-ل`<br>Rasm: `فإن للذين ظلموا ذنوبا مثل ذنوب أصحبهم فلا يستعجلون` | ذ-ن-ب kova/pay çekirdeği korundu. | Akıcı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`51:60`** | `ك-ف-ر`, `و-ع-د`, `ي-و-م`<br>Rasm: `فويل للذين كفروا من يومهم ٱلذى يوعدون` | 51:5 ile و-ع-د kapanış simetrisi korundu. | Güçlü kapanış. |

---

## 52. Tûr Suresi (الطور — `52:1`–`52:49`)
- **Kaynak:** `surahs/052_tur.json` | **Ayet Sayısı:** `49` | **Benzersiz Kök:** `133` | **Sürüm:** `v1.1`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`52:1`** | `ط-و-ر`<br>Rasm: `وٱلطور` | Kök ve ant yapısı korundu. | Duru açılış. |
| **`52:2`** | `س-ط-ر`, `ك-ت-ب`<br>Rasm: `وكتب مسطور` | Kural 14 arı Türkçe uyumu sağlandı. | Akıcı ritim. |
| **`52:3`** | `ر-ق-ق`, `ن-ش-ر`<br>Rasm: `فى رق منشور` | Somut maddi çekirdek korundu. | Arı Türkçe. |
| **`52:4`** | `ب-ي-ت`, `ع-م-ر`<br>Rasm: `وٱلبيت ٱلمعمور` | ع-م-ر çekirdek anlamı korundu. | Duru Türkçe. |
| **`52:5`** | `ر-ف-ع`, `س-ق-ف`<br>Rasm: `وٱلسقف ٱلمرفوع` | Kök uyumu tam. | Akıcı. |
| **`52:6`** | `ب-ح-ر`, `س-ج-ر`<br>Rasm: `وٱلبحر ٱلمسجور` | س-ج-ر ikili çekirdeği eksiksiz verildi. | Güçlü imge. |
| **`52:7`** | `ر-ب-ب`, `ع-ذ-ب`, `و-ق-ع`<br>Rasm: `إن عذاب ربك لوقع` | Antların yanıtı (cevab-ı kasem) net vurgulandı. | Kural 15 uyumlu. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`52:8`** | `د-ف-ع`<br>Rasm: `ما له من دافع` | Kök çekirdeği korundu. | Keskin ve yalın. |
| **`52:9`** | `س-م-و`, `م-و-ر`, `ي-و-م`<br>Rasm: `يوم تمور ٱلسماء مورا` | Mef'ûl-i mutlak vurgusu korundu. | Güçlü ritim. |
| **`52:10`** | `ج-ب-ل`, `س-ي-ر`<br>Rasm: `وتسير ٱلجبال سيرا` | س-ي-ر çekirdeği ve pekiştirme korundu. | Duru Türkçe. |
| **`52:11`** | `ك-ذ-ب`<br>Rasm: `فويل يومئذ للمكذبين` | Kök uyumu tam. | Doğal akış. |
| **`52:12`** | `خ-و-ض`, `ل-ع-ب`<br>Rasm: `ٱلذين هم فى خوض يلعبون` | İki kök ayrıştırıldı. | Arı Türkçe. |
| **`52:13`** | `د-ع-ع`, `ن-و-ر`, `ي-و-م`<br>Rasm: `يوم يدعون إلى نار جهنم دعا` | Tabula Rasa ve mef'ûl-i mutlak uyumu tam. | Güçlü anlatım. |
| **`52:14`** | `ك-ذ-ب`, `ك-و-ن`, `ن-و-ر`<br>Rasm: `هذه ٱلنار ٱلتى كنتم بها تكذبون` | Doğrudan hitap net. | Kural 15 uyumlu. |
| **`52:15`** | `ب-ص-ر`, `س-ح-ر`<br>Rasm: `أفسحر هذا أم أنتم لا تبصرون` | Soru yapısı tam korundu. | Duru Türkçe. |
| **`52:16`** | `ج-ز-ي`, `س-و-ي`, `ص-ب-ر`, `ص-ل-ي`, `ع-م-ل`, `ك-و-ن`<br>Rasm: `ٱصلوها فٱصبروا أو لا تصبروا سواء عليكم إنما تجزون ما كنتم تعملون` | Tabula Rasa kanonik kök karşılıkları. | Akıcı ve sarsıcı. |
| **`52:17`** | `ج-ن-ن`, `ن-ع-م`, `و-ق-ي`<br>Rasm: `إن ٱلمتقين فى جنت ونعيم` | Kök çekirdekleri eksiksiz. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`52:18`** | `أ-ت-ي`, `ج-ح-م`, `ر-ب-ب`, `ع-ذ-ب`, `ف-ك-ه`, `و-ق-ي`<br>Rasm: `فكهين بما ءاتىهم ربهم ووقىهم ربهم عذاب ٱلجحيم` | 52:17 ile و-ق-ي kök bağı korundu. | Arı Türkçe. |
| **`52:19`** | `أ-ك-ل`, `ش-ر-ب`, `ع-م-ل`, `ك-و-ن`, `ه-ن-أ`<br>Rasm: `كلوا وٱشربوا هنيـا بما كنتم تعملون` | Kural 14 arı Türkçe uyumu sağlandı. | Doğal ve sıcak. |
| **`52:20`** | `ح-و-ر`, `ز-و-ج`, `س-ر-ر`, `ص-ف-ف`, `ع-ي-ن`, `و-ك-أ`<br>Rasm: `متكـين على سرر مصفوفة وزوجنهم بحور عين` | Geleneksel 'huri' ödüncü yerine ح-و-ر + ع-ي-ن fiziksel çekirdeği korundu. | Arı Türkçe, duru. |
| **`52:21`** | `أ-ل-ت`, `أ-م-ن`, `ت-ب-ع`, `ذ-ر-ر`, `ر-ه-ن`, `ش-ي-أ`, `ع-م-ل`, `ك-س-ب`, `ك-ل-ل`, `ل-ح-ق`, `م-ر-أ`<br>Rasm: `وٱلذين ءامنوا وٱتبعتهم ذريتهم بإيمن ألحقنا بهم ذريتهم وما ألتنهم من عملهم من شىء كل ٱمرئ بما كسب رهين` | أ-ل-ت hapax kökü ve ر-ه-ن tam aktarıldı. | Kural 15 açık ve dengeli. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`52:22`** | `ش-ه-و`, `ف-ك-ه`, `ل-ح-م`, `م-د-د`<br>Rasm: `وأمددنهم بفكهة ولحم مما يشتهون` | Kural 14 arı Türkçe uyumu sağlandı. | Akıcı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`52:23`** | `أ-ث-م`, `ك-أ-س`, `ل-غ-و`, `ن-ز-ع`<br>Rasm: `يتنزعون فيها كأسا لا لغو فيها ولا تأثيم` | Kanonik ك-أ-س ve kök tutarlılığı sağlandı. | Kural 15 net. |
| **`52:24`** | `ط-و-ف`, `غ-ل-م`, `ك-ن-ن`, `ل-أ-ل-أ`<br>Rasm: `ويطوف عليهم غلمان لهم كأنهم لؤلؤ مكنون` | Kök çekirdekleri eksiksiz. | Duru ve akıcı. |
| **`52:25`** | `ب-ع-ض`, `س-أ-ل`, `ق-ب-ل`<br>Rasm: `وأقبل بعضهم على بعض يتساءلون` | İşteşlik (تفاعل) tam verildi. | Doğal Türkçe. |
| **`52:26`** | `أ-ه-ل`, `ش-ف-ق`, `ق-ب-ل`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `قالوا إنا كنا قبل فى أهلنا مشفقين` | ش-ف-ق çekirdeği korundu. | Duru anlatım. |
| **`52:27`** | `أ-ل-ه`, `س-م-م`, `ع-ذ-ب`, `م-ن-ن`, `و-ق-ي`<br>Rasm: `فمن ٱلله علينا ووقىنا عذاب ٱلسموم` | س-م-م fiziksel çekirdeği korundu. | Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`52:28`** | `ب-ر-ر`, `د-ع-و`, `ر-ح-م`, `ق-ب-ل`, `ك-و-ن`<br>Rasm: `إنا كنا من قبل ندعوه إنه هو ٱلبر ٱلرحيم` | ب-ر-ر ve ر-ح-م kanonik karşılıkları. | Sıcak ve duru. |
| **`52:29`** | `ج-ن-ن`, `ذ-ك-ر`, `ر-ب-ب`, `ك-ه-ن`, `ن-ع-م`<br>Rasm: `فذكر فما أنت بنعمت ربك بكاهن ولا مجنون` | Kural 14 çapraz kök ('akıl') ve ödünç ('kâhin') temizlendi. | Arı Türkçe, güçlü. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`52:30`** | `ر-ب-ص`, `ر-ي-ب`, `ش-ع-ر`, `ق-و-ل`, `م-ن-ن`<br>Rasm: `أم يقولون شاعر نتربص به ريب ٱلمنون` | Kural 14 'zaman/darbe' ödünçleri olmadan aktarıldı. | Doğal Türkçe. |
| **`52:31`** | `ر-ب-ص`, `ق-و-ل`<br>Rasm: `قل تربصوا فإنى معكم من ٱلمتربصين` | 52:30 ile ر-ب-ص kök uyumu tam. | Keskin ve özlü. |
| **`52:32`** | `أ-م-ر`, `ح-ل-م`, `ط-غ-ي`, `ق-و-م`<br>Rasm: `أم تأمرهم أحلمهم بهذا أم هم قوم طاغون` | ح-ل-م için 'akıl' çapraz kökünden kaçınıldı. | Duru Türkçe. |
| **`52:33`** | `أ-م-ن`, `ق-و-ل`<br>Rasm: `أم يقولون تقوله بل لا يؤمنون` | بَلْ 'Tersine' ile güçlü aktarıldı. | Akıcı. |
| **`52:34`** | `أ-ت-ي`, `ح-د-ث`, `ص-د-ق`, `ك-و-ن`, `م-ث-ل`<br>Rasm: `فليأتوا بحديث مثله إن كانوا صدقين` | Kök çekirdekleri eksiksiz. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`52:35`** | `خ-ل-ق`, `ش-ي-أ`, `غ-ي-ر`<br>Rasm: `أم خلقوا من غير شىء أم هم ٱلخلقون` | Felsefi-mantıksal soru gücü korundu. | Yalın ve sarsıcı. |
| **`52:36`** | `أ-ر-ض`, `خ-ل-ق`, `س-م-و`, `ي-ق-ن`<br>Rasm: `أم خلقوا ٱلسموت وٱلأرض بل لا يوقنون` | ي-ق-ن çekirdeği korundu. | Net anlatım. |
| **`52:37`** | `خ-ز-ن`, `ر-ب-ب`, `س-ط-ر`, `ع-ن-د`<br>Rasm: `أم عندهم خزائن ربك أم هم ٱلمصيطرون` | Kural 14 uyumu tam. | Duru Türkçe. |
| **`52:38`** | `أ-ت-ي`, `ب-ي-ن`, `س-ل-ط`, `س-ل-م`, `س-م-ع`<br>Rasm: `أم لهم سلم يستمعون فيه فليأت مستمعهم بسلطن مبين` | س-ل-م somut 'merdiven' anlamı korundu. | Akıcı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`52:39`** | `ب-ن-ي`<br>Rasm: `أم له ٱلبنت ولكم ٱلبنون` | 53:21 ile paralel retorik. | Kısa ve net. |
| **`52:40`** | `أ-ج-ر`, `ث-ق-ل`, `س-أ-ل`, `غ-ر-م`<br>Rasm: `أم تسـلهم أجرا فهم من مغرم مثقلون` | Kök çekirdekleri eksiksiz. | Doğal Türkçe. |
| **`52:41`** | `ع-ن-د`, `غ-ي-ب`, `ك-ت-ب`<br>Rasm: `أم عندهم ٱلغيب فهم يكتبون` | Kök uyumu tam. | Akıcı. |
| **`52:42`** | `ر-و-د`, `ك-ف-ر`, `ك-ي-د`<br>Rasm: `أم يريدون كيدا فٱلذين كفروا هم ٱلمكيدون` | ك-ي-د aktif/edilgen simetrisi korundu. | Keskin anlatım. |
| **`52:43`** | `أ-ل-ه`, `س-ب-ح`, `ش-ر-ك`, `غ-ي-ر`<br>Rasm: `أم لهم إله غير ٱلله سبحن ٱلله عما يشركون` | Allah vs ilâh politikası tam uygulandı. | Kural 15 uyumlu. |
| **`52:44`** | `ر-أ-ي`, `ر-ك-م`, `س-ح-ب`, `س-ق-ط`, `س-م-و`, `ق-و-ل`, `ك-س-ف`<br>Rasm: `وإن يروا كسفا من ٱلسماء ساقطا يقولوا سحاب مركوم` | Kural 14 'parça' yasağı gözetildi. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`52:45`** | `ص-ع-ق`, `ل-ق-ي`, `و-ذ-ر`, `ي-و-م`<br>Rasm: `فذرهم حتى يلقوا يومهم ٱلذى فيه يصعقون` | ص-ع-ق fiziksel çekirdeği korundu. | Akıcı. |
| **`52:46`** | `ش-ي-أ`, `غ-ن-ي`, `ك-ي-د`, `ن-ص-ر`, `ي-و-م`<br>Rasm: `يوم لا يغنى عنهم كيدهم شيـا ولا هم ينصرون` | Kök çekirdekleri eksiksiz. | Net ve dengeli. |
| **`52:47`** | `د-و-ن`, `ظ-ل-م`, `ع-ذ-ب`, `ع-ل-م`, `ك-ث-ر`<br>Rasm: `وإن للذين ظلموا عذابا دون ذلك ولكن أكثرهم لا يعلمون` | د-و-ن çekirdeği korundu. | Duru Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`52:48`** | `ح-ك-م`, `ح-م-د`, `ح-ي-ن`, `ر-ب-ب`, `س-ب-ح`, `ص-ب-ر`, `ع-ي-ن`, `ق-و-م`<br>Rasm: `وٱصبر لحكم ربك فإنك بأعيننا وسبح بحمد ربك حين تقوم` | Kök ve Tabula Rasa uyumu eksiksiz. | Sıcak ve güçlü. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`52:49`** | `د-ب-ر`, `س-ب-ح`, `ل-ي-ل`, `ن-ج-م`<br>Rasm: `ومن ٱليل فسبحه وإدبر ٱلنجوم` | 53:1 ile ن-ج-م / sureler arası Mesânî köprüsü korundu. | Şiirsel ve arı Türkçe. |

---

## 53. Necm Suresi (النجم — `53:1`–`53:62`)
- **Kaynak:** `surahs/053_necm.json` | **Ayet Sayısı:** `62` | **Benzersiz Kök:** `120` | **Sürüm:** `v1.1`

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`53:1`** | `ن-ج-م`, `ه-و-ي`<br>Rasm: `وٱلنجم إذا هوى` | Kök ve Rasm uyumu tam. | Kural 13-15 arı Türkçe ve akış denetimi geçti. |
| **`53:2`** | `ص-ح-ب`, `ض-ل-ل`, `غ-و-ي`<br>Rasm: `ما ضل صاحبكم وما غوى` | Kök ve furûk ayrımı korundu. | Kural 14-15 uyumlu. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`53:3`** | `ن-ط-ق`, `ه-و-ي`<br>Rasm: `وما ينطق عن ٱلهوى` | 53:1 ile ه-و-ي kök simetrisi korundu. | Arı Türkçe, parantezsiz. |
| **`53:4`** | `و-ح-ي`<br>Rasm: `إن هو إلا وحى يوحى` | Tabula Rasa uyumu tam. | Duru ve güçlü anlatım. |
| **`53:5`** | `ش-د-د`, `ع-ل-م`, `ق-و-ي`<br>Rasm: `علمه شديد ٱلقوى` | Kök çekirdekleri eksiksiz. | Kural 15 özne-nesne uyumu açık. |
| **`53:6`** | `س-و-ي`, `م-ر-ر`<br>Rasm: `ذو مرة فٱستوى` | م-ر-ر çekirdek anlamı korundu. | Doğal Türkçe. |
| **`53:7`** | `أ-ف-ق`, `ع-ل-و`<br>Rasm: `وهو بٱلأفق ٱلأعلى` | أ-ف-ق ayette mevcut olduğundan çapraz kök kilidine tam uygun. | Akıcı bağlam. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`53:8`** | `د-ل-و`, `د-ن-و`<br>Rasm: `ثم دنا فتدلى` | İki fiziksel hareket kökü ayrıştırıldı. | Duru anlatım. |
| **`53:9`** | `د-ن-و`, `ق-و-ب`, `ق-و-س`, `ك-و-ن`<br>Rasm: `فكان قاب قوسين أو أدنى` | Somut ölçüm imgesi korundu. | Parantezsiz, net. |
| **`53:10`** | `ع-ب-د`, `و-ح-ي`<br>Rasm: `فأوحى إلى عبده ما أوحى` | Kök tutarlılığı sağlandı. | Kural 14-15 uyumlu. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`53:11`** | `ر-أ-ي`, `ف-أ-د`, `ك-ذ-ب`<br>Rasm: `ما كذب ٱلفؤاد ما رأى` | ف-أ-د çekirdeği korundu. | Net ve sade. |
| **`53:12`** | `ر-أ-ي`, `م-ر-ي`<br>Rasm: `أفتمرونه على ما يرى` | Soru vurgusu ve kök uyumu tam. | Kural 15 uyumlu. |
| **`53:13`** | `أ-خ-ر`, `ر-أ-ي`, `ن-ز-ل`<br>Rasm: `ولقد رءاه نزلة أخرى` | ن-ز-ل kök çekirdeği korundu. | Duru Türkçe. |
| **`53:14`** | `س-د-ر`, `ع-ن-د`, `ن-ه-ي`<br>Rasm: `عند سدرة ٱلمنتهى` | Kural 14 arı Türkçe uyumu sağlandı. | Doğal ve akıcı. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`53:15`** | `أ-و-ي`, `ج-ن-ن`, `ع-ن-د`<br>Rasm: `عندها جنة ٱلمأوى` | Tabula Rasa kanonik ج-ن-ن kullanımı. | Net tamlama. |
| **`53:16`** | `س-د-ر`, `غ-ش-و`<br>Rasm: `إذ يغشى ٱلسدرة ما يغشى` | İki kez geçen غ-ش-و vurgusu korundu. | Güçlü ritim. |
| **`53:17`** | `ب-ص-ر`, `ز-ي-غ`, `ط-غ-ي`<br>Rasm: `ما زاغ ٱلبصر وما طغى` | İki olumsuz eylem kökü net ayrıştırıldı. | Kural 15 uyumlu. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`53:18`** | `أ-ي-ي`, `ر-أ-ي`, `ر-ب-ب`, `ك-ب-ر`<br>Rasm: `لقد رأى من ءايت ربه ٱلكبرى` | مِنْ bağlamı 'bir bölümünü' ile doğru aktarıldı. | Arı Türkçe. |
| **`53:19`** | `ر-أ-ي`<br>Rasm: `أفرءيتم ٱللت وٱلعزى` | Özel ad bütünlüğü korundu. | Net soru. |
| **`53:20`** | `أ-خ-ر`, `ث-ل-ث`<br>Rasm: `ومنوة ٱلثالثة ٱلأخرى` | 53:19 ile sözdizimsel bağ korundu. | Duru anlatım. |
| **`53:21`** | `أ-ن-ث`, `ذ-ك-ر`<br>Rasm: `ألكم ٱلذكر وله ٱلأنثى` | Karşıt çift Mesânî vurgusu korundu. | Kısa ve keskin. |
| **`53:22`** | `ض-ي-ز`, `ق-س-م`<br>Rasm: `تلك إذا قسمة ضيزى` | ض-ي-ز hapax kök anlamı tam verildi. | Arı Türkçe. |
| **`53:23`** | `أ-ب-و`, `أ-ل-ه`, `ت-ب-ع`, `ج-ي-أ`, `ر-ب-ب`, `س-ل-ط`, `س-م-و`, `ظ-ن-ن`, `ن-ز-ل`, `ن-ف-س`, `ه-د-ي`, `ه-و-ي`<br>Rasm: `إن هى إلا أسماء سميتموها أنتم وءاباؤكم ما أنزل ٱلله بها من سلطن إن يتبعون إلا ٱلظن وما تهوى ٱلأنفس ولقد جاءهم من ربهم ٱلهدى` | Kök ve Tabula Rasa uyumu eksiksiz. | Kural 14-15 uyumlu. |
| **`53:24`** | `أ-ن-س`, `م-ن-ي`<br>Rasm: `أم للإنسن ما تمنى` | Soru yapısı ve م-ن-ي çekirdeği korundu. | Duru Türkçe. |
| **`53:25`** | `أ-خ-ر`, `أ-ل-ه`, `أ-و-ل`<br>Rasm: `فلله ٱلءاخرة وٱلأولى` | أ-خ-ر / أ-و-ل Mesânî çifti korundu. | Net ve özlü. |
| **`53:26`** | `أ-ذ-ن`, `أ-ل-ه`, `ب-ع-د`, `ر-ض-و`, `س-م-و`, `ش-ف-ع`, `ش-ي-أ`, `غ-ن-ي`, `م-ل-ك`<br>Rasm: `وكم من ملك فى ٱلسموت لا تغنى شفعتهم شيـا إلا من بعد أن يأذن ٱلله لمن يشاء ويرضى` | Tabula Rasa kanonik م-ل-ك ve ش-ف-ع karşılıkları kullanıldı. | Kural 14 'ki' olmadan akıcı yapı. |
| **`53:27`** | `أ-خ-ر`, `أ-م-ن`, `أ-ن-ث`, `س-م-و`, `م-ل-ك`<br>Rasm: `إن ٱلذين لا يؤمنون بٱلءاخرة ليسمون ٱلملئكة تسمية ٱلأنثى` | Kök ve Tabula Rasa uyumu tam. | Kural 15 açık anlatım. |
| **`53:28`** | `ت-ب-ع`, `ح-ق-ق`, `ش-ي-أ`, `ظ-ن-ن`, `ع-ل-م`, `غ-ن-ي`<br>Rasm: `وما لهم به من علم إن يتبعون إلا ٱلظن وإن ٱلظن لا يغنى من ٱلحق شيـا` | ظ-ن-ن ↔ ح-ق-ق Mesânî karşıtlığı korundu. | Duru Türkçe. |
| **`53:29`** | `ح-ي-ي`, `د-ن-و`, `ذ-ك-ر`, `ر-و-د`, `ع-ر-ض`, `و-ل-ي`<br>Rasm: `فأعرض عن من تولى عن ذكرنا ولم يرد إلا ٱلحيوة ٱلدنيا` | Kök çekirdekleri eksiksiz. | Kural 15 uyumlu. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`53:30`** | `ب-ل-غ`, `ر-ب-ب`, `س-ب-ل`, `ض-ل-ل`, `ع-ل-م`, `ه-د-ي`<br>Rasm: `ذلك مبلغهم من ٱلعلم إن ربك هو أعلم بمن ضل عن سبيله وهو أعلم بمن ٱهتدى` | ض-ل-ل ↔ ه-د-ي Mesânî simetrisi korundu. | Net ve dengeli. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`53:31`** | `أ-ر-ض`, `أ-ل-ه`, `ج-ز-ي`, `ح-س-ن`, `س-م-و`, `س-و-أ`, `ع-م-ل`<br>Rasm: `ولله ما فى ٱلسموت وما فى ٱلأرض ليجزى ٱلذين أسـوا بما عملوا ويجزى ٱلذين أحسنوا بٱلحسنى` | İki karşıt kök net aktarıldı. | Akıcı Türkçe. |
| **`53:32`** | `أ-ث-م`, `أ-ر-ض`, `أ-م-م`, `ب-ط-ن`, `ج-ن-ب`, `ج-ن-ن`, `ر-ب-ب`, `ز-ك-و`, `ع-ل-م`, `غ-ف-ر`, `ف-ح-ش`, `ك-ب-ر`, `ل-م-م`, `ن-ش-أ`, `ن-ف-س`, `و-س-ع`, `و-ق-ي`<br>Rasm: `ٱلذين يجتنبون كبئر ٱلإثم وٱلفوحش إلا ٱللمم إن ربك وسع ٱلمغفرة هو أعلم بكم إذ أنشأكم من ٱلأرض وإذ أنتم أجنة فى بطون أمهتكم فلا تزكوا أنفسكم هو أعلم بمن ٱتقى` | Tabula Rasa ve Kural 14 tam uyumlu. | Uzun ayet berrak biçimde kuruldu. |
| **`53:33`** | `ر-أ-ي`, `و-ل-ي`<br>Rasm: `أفرءيت ٱلذى تولى` | Kök uyumu tam. | Doğal geçiş. |
| **`53:34`** | `ع-ط-و`, `ق-ل-ل`, `ك-د-ي`<br>Rasm: `وأعطى قليلا وأكدى` | ك-د-ي fiziksel çekirdeği korundu. | Canlı arı Türkçe. |
| **`53:35`** | `ر-أ-ي`, `ع-ل-م`, `ع-ن-د`, `غ-ي-ب`<br>Rasm: `أعنده علم ٱلغيب فهو يرى` | Kural 14 'ki' olmadan soru yapısı kuruldu. | Arı Türkçe, net. |
| **`53:36`** | `ص-ح-ف`, `ن-ب-أ`<br>Rasm: `أم لم ينبأ بما فى صحف موسى` | ص-ح-ف için 'sayfa' ödüncünden kaçınıldı. | Arı Türkçe. |
| **`53:37`** | `و-ف-ي`<br>Rasm: `وإبرهيم ٱلذى وفى` | و-ف-ي çekirdeği korundu. | Net ve uyumlu. |
| **`53:38`** | `أ-خ-ر`, `و-ز-ر`<br>Rasm: `ألا تزر وازرة وزر أخرى` | Kural 14 arı Türkçe uyumu sağlandı. | Net ve sarsıcı. |
| **`53:39`** | `أ-ن-س`, `س-ع-ي`, `ل-ي-س`<br>Rasm: `وأن ليس للإنسن إلا ما سعى` | س-ع-ي çekirdeği korundu. | Özlü ve güçlü. |
| **`53:40`** | `ر-أ-ي`, `س-ع-ي`<br>Rasm: `وأن سعيه سوف يرى` | سَوْفَ gelecek zaman vurgusu korundu. | Duru Türkçe. |
| **`53:41`** | `ج-ز-ي`, `و-ف-ي`<br>Rasm: `ثم يجزىه ٱلجزاء ٱلأوفى` | 53:37 ile و-ف-ي kök bağı korundu. | Akıcı Türkçe. |
| **`53:42`** | `ر-ب-ب`, `ن-ه-ي`<br>Rasm: `وأن إلى ربك ٱلمنتهى` | 53:14 ile ن-ه-ي kök bağı korundu. | Duru anlatım. |
| **`53:43`** | `ب-ك-ي`, `ض-ح-ك`<br>Rasm: `وأنه هو أضحك وأبكى` | Mesânî karşıt çifti korundu. | Yalın ve güçlü. |
| **`53:44`** | `ح-ي-ي`, `م-و-ت`<br>Rasm: `وأنه هو أمات وأحيا` | Mesânî karşıt çifti korundu. | Yalın ve güçlü. |
| **`53:45`** | `أ-ن-ث`, `خ-ل-ق`, `ذ-ك-ر`, `ز-و-ج`<br>Rasm: `وأنه خلق ٱلزوجين ٱلذكر وٱلأنثى` | Kök çekirdekleri eksiksiz. | Duru Türkçe. |
| **`53:46`** | `م-ن-ي`, `ن-ط-ف`<br>Rasm: `من نطفة إذا تمنى` | Fiziksel çekirdek tam korundu. | Arı Türkçe. |
| **`53:47`** | `أ-خ-ر`, `ن-ش-أ`<br>Rasm: `وأن عليه ٱلنشأة ٱلأخرى` | ن-ش-أ çekirdeği korundu. | Akıcı. |
| **`53:48`** | `غ-ن-ي`, `ق-ن-ي`<br>Rasm: `وأنه هو أغنى وأقنى` | İki kök arasındaki ince furûk korundu. | Arı Türkçe. |
| **`53:49`** | `ر-ب-ب`, `ش-ع-ر`<br>Rasm: `وأنه هو رب ٱلشعرى` | Kozmik ر-ب-ب politikasına tam uygun. | Net anlatım. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`53:50`** | `أ-و-ل`, `ع-و-د`, `ه-ل-ك`<br>Rasm: `وأنه أهلك عادا ٱلأولى` | Kök uyumu tam. | Duru Türkçe. |
| **`53:51`** | `ب-ق-ي`<br>Rasm: `وثمودا فما أبقى` | Olumsuz vurgu korundu. | Akıcı. |
| **`53:52`** | `ط-غ-ي`, `ظ-ل-م`, `ق-ب-ل`, `ق-و-م`, `ك-و-ن`<br>Rasm: `وقوم نوح من قبل إنهم كانوا هم أظلم وأطغى` | Üstünlük derecesi (أَظْلَم / أَطْغَى) korundu. | Net anlatım. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`53:53`** | `أ-ف-ك`, `ه-و-ي`<br>Rasm: `وٱلمؤتفكة أهوى` | 53:1 ile ه-و-ي kök bağı korundu. | Güçlü imge. |
| **`53:54`** | `غ-ش-و`<br>Rasm: `فغشىها ما غشى` | 53:16 ile غ-ش-و kök simetrisi korundu. | Özlü ve etkili. |
| **`53:55`** | `أ-ل-و`, `ر-ب-ب`, `م-ر-ي`<br>Rasm: `فبأى ءالاء ربك تتمارى` | 55. sure ile أ-ل-و tutarlılığı korundu. | Kural 14 uyumlu. |
| **`53:56`** | `أ-و-ل`, `ن-ذ-ر`<br>Rasm: `هذا نذير من ٱلنذر ٱلأولى` | Kök uyumu tam. | Yalın ve güçlü. |
| **`53:57`** | `أ-ز-ف`<br>Rasm: `أزفت ٱلءازفة` | İkili أ-ز-ف vurgusu korundu. | Sarsıcı ritim. |
| **`53:58`** | `أ-ل-ه`, `د-و-ن`, `ك-ش-ف`, `ل-ي-س`<br>Rasm: `ليس لها من دون ٱلله كاشفة` | Kök çekirdekleri eksiksiz. | Duru Türkçe. |
| **`53:59`** | `ح-د-ث`, `ع-ج-ب`<br>Rasm: `أفمن هذا ٱلحديث تعجبون` | Kök uyumu tam. | Akıcı soru. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`53:60`** | `ب-ك-ي`, `ض-ح-ك`<br>Rasm: `وتضحكون ولا تبكون` | 53:43 ile Mesânî kök bağı korundu. | Yalın. |
| **`53:61`** | `س-م-د`<br>Rasm: `وأنتم سمدون` | س-م-د hapax kökü tam karşılandı. | Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`53:62`** | `أ-ل-ه`, `س-ج-د`, `ع-ب-د`<br>Rasm: `فٱسجدوا لله وٱعبدوا` | Tabula Rasa kanonik kök karşılıkları. | Güçlü kapanış. |

---

## 54. Kamer Suresi (القمر — `54:1`–`54:55`)
- **Kaynak:** `surahs/054_kamer.json` | **Ayet Sayısı:** `55` | **Benzersiz Kök:** `140` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`54:1-8`:** Belirlenmiş son çağın yaklaşması, ayın yarılması, yüz çevirenlerin tutumu ve gömütlerden çekirge sürüsü gibi çıkış
- **`54:9-42`:** Nûh, Âd, Semûd, Lût ve Firavun topluluklarının yalanlayışı ve 'okuma derlemesini kolaylaştırdık, yok mu anımsayan?' çağrısı
- **`54:43-55`:** Topluluğun bozguna uğrayacağı uyarısı, her varlığın kesin ölçüyle yaratılışı ve sakınanların doğruluk durağındaki esenliği

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`54:1`** | `س-و-ع`, `ش-ق-ق`, `ق-ر-ب`, `ق-م-ر`<br>Rasm: `ٱقتربت ٱلساعة وٱنشق ٱلقمر` | 79:42 ile %100 birlik. | Çarpıcı açılış. |
| **`54:2`** | `أ-ي-ي`, `ر-أ-ي`, `س-ح-ر`, `ع-ر-ض`, `ق-و-ل`, `م-ر-ر`<br>Rasm: `وإن يروا ءاية يعرضوا ويقولوا سحر مستمر` | س-ح-ر birliği korundu. | Duru Arı Türkçe. |
| **`54:3`** | `أ-م-ر`, `ت-ب-ع`, `ق-ر-ر`, `ك-ذ-ب`, `ك-ل-ل`, `ه-و-ي`<br>Rasm: `وكذبوا وٱتبعوا أهواءهم وكل أمر مستقر` | 79:40 ile birlik korundu. | Duru Arı Türkçe. |
| **`54:4`** | `ج-ي-أ`, `ز-ج-ر`, `ن-ب-أ`<br>Rasm: `ولقد جاءهم من ٱلأنباء ما فيه مزدجر` | 78:2 ve 79:13 ile birlik korundu. | Duru Arı Türkçe. |
| **`54:5`** | `ب-ل-غ`, `ح-ك-م`, `غ-ن-ي`, `ن-ذ-ر`<br>Rasm: `حكمة بلغة فما تغن ٱلنذر` | Kural 14 tam uyumlu. | Keskin Arı Türkçe. |
| **`54:6`** | `د-ع-و`, `ش-ي-أ`, `ن-ك-ر`, `و-ل-ي`, `ي-و-م`<br>Rasm: `فتول عنهم يوم يدع ٱلداع إلى شىء نكر` | 54:7-8 sahnesine akıcı giriş. | Duru Arı Türkçe. |
| **`54:7`** | `ب-ص-ر`, `ج-د-ث`, `ج-ر-د`, `خ-ر-ج`, `خ-ش-ع`, `ن-ش-ر`<br>Rasm: `خشعا أبصرهم يخرجون من ٱلأجداث كأنهم جراد منتشر` | 70:43-44 ile birlik korundu. | Canlı Arı Türkçe. |
| **`54:8`** | `د-ع-و`, `ع-س-ر`, `ق-و-ل`, `ك-ف-ر`, `ه-ط-ع`, `ي-و-م`<br>Rasm: `مهطعين إلى ٱلداع يقول ٱلكفرون هذا يوم عسر` | 70:36 ve 74:9 ile %100 birlik. | Güçlü Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:9`** | `ج-ن-ن`, `ز-ج-ر`, `ع-ب-د`, `ق-ب-ل`, `ق-و-ل`, `ق-و-م`, `ك-ذ-ب`<br>Rasm: `كذبت قبلهم قوم نوح فكذبوا عبدنا وقالوا مجنون وٱزدجر` | 68:2 ile birlik korundu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:10`** | `د-ع-و`, `ر-ب-ب`, `غ-ل-ب`, `ن-ص-ر`<br>Rasm: `فدعا ربه أنى مغلوب فٱنتصر` | İçten ve yalın yakarış. | %100 Arı Türkçe. |
| **`54:11`** | `ب-و-ب`, `س-م-و`, `ف-ت-ح`, `م-و-ه`, `ه-م-ر`<br>Rasm: `ففتحنا أبوب ٱلسماء بماء منهمر` | ه-م-ر somut çekirdeği eksiksiz. | Canlı Arı Türkçe. |
| **`54:12`** | `أ-ر-ض`, `أ-م-ر`, `ع-ي-ن`, `ف-ج-ر`, `ق-د-ر`, `ل-ق-ي`, `م-و-ه`<br>Rasm: `وفجرنا ٱلأرض عيونا فٱلتقى ٱلماء على أمر قد قدر` | 76:6 ف-ج-ر birliği korundu. | Güçlü Arı Türkçe. |
| **`54:13`** | `ح-م-ل`, `د-س-ر`, `ل-و-ح`<br>Rasm: `وحملنه على ذات ألوح ودسر` | ل-و-ح ve د-س-ر somut çekirdekleri eksiksiz. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:14`** | `ج-ر-ي`, `ج-ز-ي`, `ع-ي-ن`, `ك-ف-ر`, `ك-و-ن`<br>Rasm: `تجرى بأعيننا جزاء لمن كان كفر` | 69:11 ile birlik korundu. | Akıcı Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:15`** | `أ-ي-ي`, `ت-ر-ك`, `ذ-ك-ر`<br>Rasm: `ولقد تركنها ءاية فهل من مدكر` | 54:17 nakaratına ilk çağrı. | Duru Arı Türkçe. |
| **`54:16`** | `ع-ذ-ب`, `ك-و-ن`, `ك-ي-ف`, `ن-ذ-ر`<br>Rasm: `فكيف كان عذابى ونذر` | 4 kez yinelenen uyarı vurgusu korundu. | Keskin Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:17`** | `ذ-ك-ر`, `ق-ر-أ`, `ي-س-ر`<br>Rasm: `ولقد يسرنا ٱلقرءان للذكر فهل من مدكر` | 4 kez yinelenen sure eksen cümlesi %100 birlikle korundu. | Duru ve güçlü Arı Türkçe. |
| **`54:18`** | `ع-ذ-ب`, `ع-و-د`, `ك-ذ-ب`, `ك-و-ن`, `ك-ي-ف`, `ن-ذ-ر`<br>Rasm: `كذبت عاد فكيف كان عذابى ونذر` | Sıkı ritim korundu. | Keskin Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:19`** | `ر-س-ل`, `ر-و-ح`, `ص-ر-ص-ر`, `م-ر-ر`, `ن-ح-س`, `ي-و-م`<br>Rasm: `إنا أرسلنا عليهم ريحا صرصرا فى يوم نحس مستمر` | 69:6 ile %100 birlik. | Güçlü Arı Türkçe. |
| **`54:20`** | `ع-ج-ز`, `ق-ع-ر`, `ن-خ-ل`, `ن-ز-ع`, `ن-و-س`<br>Rasm: `تنزع ٱلناس كأنهم أعجاز نخل منقعر` | 69:7 ile birlik korundu. | Canlı Arı Türkçe. |
| **`54:21`** | `ع-ذ-ب`, `ك-و-ن`, `ك-ي-ف`, `ن-ذ-ر`<br>Rasm: `فكيف كان عذابى ونذر` | 4 kez yinelenen uyarı vurgusu korundu. | Keskin Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:22`** | `ذ-ك-ر`, `ق-ر-أ`, `ي-س-ر`<br>Rasm: `ولقد يسرنا ٱلقرءان للذكر فهل من مدكر` | 4 kez yinelenen sure eksen cümlesi %100 birlikle korundu. | Duru ve güçlü Arı Türkçe. |
| **`54:23`** | `ك-ذ-ب`, `ن-ذ-ر`<br>Rasm: `كذبت ثمود بٱلنذر` | Yalın. | %100 Arı Türkçe. |
| **`54:24`** | `ب-ش-ر`, `ت-ب-ع`, `س-ع-ر`, `ض-ل-ل`, `ق-و-ل`, `و-ح-د`<br>Rasm: `فقالوا أبشرا منا وحدا نتبعه إنا إذا لفى ضلل وسعر` | 54:47 ile sure içi yankı kuruldu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:25`** | `أ-ش-ر`, `ب-ي-ن`, `ذ-ك-ر`, `ك-ذ-ب`, `ل-ق-ي`<br>Rasm: `أءلقى ٱلذكر عليه من بيننا بل هو كذاب أشر` | أ-ش-ر çekirdeği eksiksiz. | Keskin Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:26`** | `أ-ش-ر`, `ع-ل-م`, `غ-د-و`, `ك-ذ-ب`<br>Rasm: `سيعلمون غدا من ٱلكذاب ٱلأشر` | 54:25 ↔ 54:26 simetrisi. | Vurucu Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:27`** | `ر-س-ل`, `ر-ق-ب`, `ص-ب-ر`, `ف-ت-ن`, `ن-و-ق`<br>Rasm: `إنا مرسلوا ٱلناقة فتنة لهم فٱرتقبهم وٱصطبر` | Tabula Rasa tam uyumlu. | Duru Arı Türkçe. |
| **`54:28`** | `ب-ي-ن`, `ح-ض-ر`, `ش-ر-ب`, `ق-س-م`, `ك-ل-ل`, `م-و-ه`, `ن-ب-أ`<br>Rasm: `ونبئهم أن ٱلماء قسمة بينهم كل شرب محتضر` | 91:13 ile birlik korundu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:29`** | `ص-ح-ب`, `ع-ط-و`, `ع-ق-ر`, `ن-د-و`<br>Rasm: `فنادوا صاحبهم فتعاطى فعقر` | 91:14 ile %100 birlik. | Canlı Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:30`** | `ع-ذ-ب`, `ك-و-ن`, `ك-ي-ف`, `ن-ذ-ر`<br>Rasm: `فكيف كان عذابى ونذر` | 4 kez yinelenen uyarı vurgusu korundu. | Keskin Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:31`** | `ح-ظ-ر`, `ر-س-ل`, `ص-ي-ح`, `ك-و-ن`, `ه-ش-م`, `و-ح-د`<br>Rasm: `إنا أرسلنا عليهم صيحة وحدة فكانوا كهشيم ٱلمحتظر` | ه-ش-م ve ح-ظ-ر somut çekirdekleri eksiksiz. | Sarsıcı Arı Türkçe. |
| **`54:32`** | `ذ-ك-ر`, `ق-ر-أ`, `ي-س-ر`<br>Rasm: `ولقد يسرنا ٱلقرءان للذكر فهل من مدكر` | 4 kez yinelenen sure eksen cümlesi %100 birlikle korundu. | Duru ve güçlü Arı Türkçe. |
| **`54:33`** | `ق-و-م`, `ك-ذ-ب`, `ن-ذ-ر`<br>Rasm: `كذبت قوم لوط بٱلنذر` | Yalın. | %100 Arı Türkçe. |
| **`54:34`** | `أ-و-ل`, `ح-ص-ب`, `ر-س-ل`, `س-ح-ر`, `ن-ج-و`<br>Rasm: `إنا أرسلنا عليهم حاصبا إلا ءال لوط نجينهم بسحر` | 67:17 ile birlik korundu. | Kural 14 tam uyumlu. |
| **`54:35`** | `ج-ز-ي`, `ش-ك-ر`, `ع-ن-د`, `ن-ع-م`<br>Rasm: `نعمة من عندنا كذلك نجزى من شكر` | Glossary birliği eksiksiz. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:36`** | `ب-ط-ش`, `م-ر-ي`, `ن-ذ-ر`<br>Rasm: `ولقد أنذرهم بطشتنا فتماروا بٱلنذر` | 85:12 ile birlik korundu. | Duru Arı Türkçe. |
| **`54:37`** | `ذ-و-ق`, `ر-و-د`, `ض-ي-ف`, `ط-م-س`, `ع-ذ-ب`, `ع-ي-ن`, `ن-ذ-ر`<br>Rasm: `ولقد رودوه عن ضيفه فطمسنا أعينهم فذوقوا عذابى ونذر` | 77:8 ط-م-س birliği korundu. | Sarsıcı Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:38`** | `ب-ك-ر`, `ص-ب-ح`, `ع-ذ-ب`, `ق-ر-ر`<br>Rasm: `ولقد صبحهم بكرة عذاب مستقر` | Kural 14: 'sabah' dışlandı. | Güçlü Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:39`** | `ذ-و-ق`, `ع-ذ-ب`, `ن-ذ-ر`<br>Rasm: `فذوقوا عذابى ونذر` | Keskin. | %100 Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:40`** | `ذ-ك-ر`, `ق-ر-أ`, `ي-س-ر`<br>Rasm: `ولقد يسرنا ٱلقرءان للذكر فهل من مدكر` | 4 kez yinelenen sure eksen cümlesi %100 birlikle korundu. | Duru ve güçlü Arı Türkçe. |
| **`54:41`** | `أ-و-ل`, `ج-ي-أ`, `ن-ذ-ر`<br>Rasm: `ولقد جاء ءال فرعون ٱلنذر` | Yalın. | %100 Arı Türkçe. |
| **`54:42`** | `أ-خ-ذ`, `أ-ي-ي`, `ع-ز-ز`, `ق-د-ر`, `ك-ذ-ب`, `ك-ل-ل`<br>Rasm: `كذبوا بـايتنا كلها فأخذنهم أخذ عزيز مقتدر` | Kural 14: 'her' dışlandı. | Güçlü Arı Türkçe. |
| **`54:43`** | `ب-ر-أ`, `خ-ي-ر`, `ز-ب-ر`, `ك-ف-ر`<br>Rasm: `أكفاركم خير من أولئكم أم لكم براءة فى ٱلزبر` | Keskin soru. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:44`** | `ج-م-ع`, `ق-و-ل`, `ن-ص-ر`<br>Rasm: `أم يقولون نحن جميع منتصر` | 54:45 ile karşıtlık kuruldu. | Duru Arı Türkçe. |
| **`54:45`** | `ج-م-ع`, `د-ب-ر`, `ه-ز-م`, `و-ل-ي`<br>Rasm: `سيهزم ٱلجمع ويولون ٱلدبر` | 59:12 ile birlik korundu. | Vurucu Arı Türkçe. |
| **`54:46`** | `د-ه-ي`, `س-و-ع`, `م-ر-ر`, `و-ع-د`<br>Rasm: `بل ٱلساعة موعدهم وٱلساعة أدهى وأمر` | 54:1 ile sure içi yankı kuruldu. | Keskin Arı Türkçe. |
| **`54:47`** | `ج-ر-م`, `س-ع-ر`, `ض-ل-ل`<br>Rasm: `إن ٱلمجرمين فى ضلل وسعر` | 54:24 ↔ 54:47 simetrisi korundu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:48`** | `ذ-و-ق`, `س-ح-ب`, `م-س-س`, `ن-و-ر`, `و-ج-ه`, `ي-و-م`<br>Rasm: `يوم يسحبون فى ٱلنار على وجوههم ذوقوا مس سقر` | 74:26 ile birlik korundu. | Sarsıcı Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:49`** | `خ-ل-ق`, `ش-ي-أ`, `ق-د-ر`, `ك-ل-ل`<br>Rasm: `إنا كل شىء خلقنه بقدر` | Kozmik yasa vurgusu eksiksiz. | Görkemli ve yalın Arı Türkçe. |
| **`54:50`** | `أ-م-ر`, `ب-ص-ر`, `ل-م-ح`, `و-ح-د`<br>Rasm: `وما أمرنا إلا وحدة كلمح بٱلبصر` | Kural 14: 'an' dışlandı. | Duru Arı Türkçe. |
| **`54:51`** | `ذ-ك-ر`, `ش-ي-ع`, `ه-ل-ك`<br>Rasm: `ولقد أهلكنا أشياعكم فهل من مدكر` | 54:15 ile yankı korundu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:52`** | `ز-ب-ر`, `ش-ي-أ`, `ف-ع-ل`, `ك-ل-ل`<br>Rasm: `وكل شىء فعلوه فى ٱلزبر` | 54:43 ile birlik korundu. | Yalın Arı Türkçe. |
| **`54:53`** | `س-ط-ر`, `ص-غ-ر`, `ك-ب-ر`, `ك-ل-ل`<br>Rasm: `وكل صغير وكبير مستطر` | 68:1 v1.1 ile %100 birlik. | Kural 14 tam uyumlu. |
| **`54:54`** | `ج-ن-ن`, `ن-ه-ر`, `و-ق-ي`<br>Rasm: `إن ٱلمتقين فى جنت ونهر` | 54:47 ↔ 54:54 Mesânî karşıtlığı. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`54:55`** | `ص-د-ق`, `ع-ن-د`, `ق-د-ر`, `ق-ع-د`, `م-ل-ك`<br>Rasm: `فى مقعد صدق عند مليك مقتدر` | 54:42 ile kapanış bağı korundu. | Görkemli ve huzurlu final. |

---

## 55. Rahmân Suresi (الرحمن — `55:1`–`55:78`)
- **Kaynak:** `surahs/055_rahman.json` | **Ayet Sayısı:** `78` | **Benzersiz Kök:** `105` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`55:1-25`:** Koşulsuz sarıp yaşatanın okuma derlemesini öğretişi, kozmik tartı dengesi, insan ve gizli varlığın yaratılışı, kavuşan iki deniz
- **`55:26-45`:** Yeryüzündeki her varlığın geçiciliği, iki topluluğa meydan okuma ve suçluların belirgin izleriyle yakıcı karşılık çukuruna girişi
- **`55:46-78`:** Rabbinin önünde duruştan korkanlara ikişer esenlik korusu, iyiliğin denk karşılığı ve ulu görkemli adın yüceltilişi

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`55:1`** | `ر-ح-م`<br>Rasm: `ٱلرحمن` | 1:1 sabit kalıbı %100 korundu. | Görkemli açılış. |
| **`55:2`** | `ع-ل-م`, `ق-ر-أ`<br>Rasm: `علم ٱلقرءان` | Glossary birliği eksiksiz. | Yalın Arı Türkçe. |
| **`55:3`** | `أ-ن-س`, `خ-ل-ق`<br>Rasm: `خلق ٱلإنسن` | Glossary birliği eksiksiz. | Yalın Arı Türkçe. |
| **`55:4`** | `ب-ي-ن`, `ع-ل-م`<br>Rasm: `علمه ٱلبيان` | ب-ي-ن çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`55:5`** | `ح-س-ب`, `ش-م-س`, `ق-م-ر`<br>Rasm: `ٱلشمس وٱلقمر بحسبان` | Kural 14 tam uyumlu. | Akıcı Arı Türkçe. |
| **`55:6`** | `س-ج-د`, `ش-ج-ر`, `ن-ج-م`<br>Rasm: `وٱلنجم وٱلشجر يسجدان` | ن-ج-م botanik çekirdeği korundu. | Duru Arı Türkçe. |
| **`55:7`** | `ر-ف-ع`, `س-م-و`, `و-ز-ن`, `و-ض-ع`<br>Rasm: `وٱلسماء رفعها ووضع ٱلميزان` | 57:25 ile birlik korundu. | Duru Arı Türkçe. |
| **`55:8`** | `ط-غ-ي`, `و-ز-ن`<br>Rasm: `ألا تطغوا فى ٱلميزان` | ط-غ-ي birliği korundu. | Keskin Arı Türkçe. |
| **`55:9`** | `خ-س-ر`, `ق-س-ط`, `ق-و-م`, `و-ز-ن`<br>Rasm: `وأقيموا ٱلوزن بٱلقسط ولا تخسروا ٱلميزان` | 57:25 ile %100 birlik. | Duru Arı Türkçe. |
| **`55:10`** | `أ-ر-ض`, `أ-ن-م`, `و-ض-ع`<br>Rasm: `وٱلأرض وضعها للأنام` | 55:7 ر-ف-ع ↔ 55:10 و-ض-ع dikey simetrisi. | Duru Arı Türkçe. |
| **`55:11`** | `ف-ك-ه`, `ك-م-م`, `ن-خ-ل`<br>Rasm: `فيها فكهة وٱلنخل ذات ٱلأكمام` | Kural 14 ('meyve' dışlandı) tam uyumlu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`55:12`** | `ح-ب-ب`, `ر-و-ح`, `ع-ص-ف`<br>Rasm: `وٱلحب ذو ٱلعصف وٱلريحان` | 78:15 ve 56:89 ile birlik korundu. | Duru Arı Türkçe. |
| **`55:13`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:14`** | `أ-ن-س`, `خ-ل-ق`, `ص-ل-ص-ل`, `ف-خ-ر`<br>Rasm: `خلق ٱلإنسن من صلصل كٱلفخار` | Kural 14: 'kil' dışlandı. | Somut ve duru Arı Türkçe. |
| **`55:15`** | `ج-ن-ن`, `خ-ل-ق`, `م-ر-ج`, `ن-و-ر`<br>Rasm: `وخلق ٱلجان من مارج من نار` | Tabula Rasa tam uyumlu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`55:16`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:17`** | `ر-ب-ب`, `ش-ر-ق`, `غ-ر-ب`<br>Rasm: `رب ٱلمشرقين ورب ٱلمغربين` | 70:40 ile birlik korundu. | Duru Arı Türkçe. |
| **`55:18`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:19`** | `ب-ح-ر`, `ل-ق-ي`, `م-ر-ج`<br>Rasm: `مرج ٱلبحرين يلتقيان` | Somut ve yalın. | %100 Arı Türkçe. |
| **`55:20`** | `ب-غ-ي`, `ب-ي-ن`<br>Rasm: `بينهما برزخ لا يبغيان` | بَرْزَخ çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`55:21`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:22`** | `خ-ر-ج`, `ل-أ-ل-أ`, `م-ر-ج`<br>Rasm: `يخرج منهما ٱللؤلؤ وٱلمرجان` | Somut ve duru. | %100 Arı Türkçe. |
| **`55:23`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:24`** | `ب-ح-ر`, `ج-ر-ي`, `ع-ل-م`, `ن-ش-أ`<br>Rasm: `وله ٱلجوار ٱلمنشـات فى ٱلبحر كٱلأعلم` | 69:11 ج-ر-ي birliği korundu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`55:25`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:26`** | `ف-ن-ي`, `ك-ل-ل`<br>Rasm: `كل من عليها فان` | 55:26 ↔ 55:27 Mesânî karşıtlığı. | Derin Arı Türkçe. |
| **`55:27`** | `ب-ق-ي`, `ج-ل-ل`, `ر-ب-ب`, `ك-ر-م`, `و-ج-ه`<br>Rasm: `ويبقى وجه ربك ذو ٱلجلل وٱلإكرام` | 55:78 ile sure çerçevesi kuruldu. | Görkemli Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`55:28`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:29`** | `أ-ر-ض`, `س-أ-ل`, `س-م-و`, `ش-أ-ن`, `ك-ل-ل`, `ي-و-م`<br>Rasm: `يسـله من فى ٱلسموت وٱلأرض كل يوم هو فى شأن` | Kural 14: 'her' dışlandı. | Derin Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`55:30`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:31`** | `ث-ق-ل`, `ف-ر-غ`<br>Rasm: `سنفرغ لكم أيه ٱلثقلان` | سَـ yakın gelecek ('Yakında') korundu. | Keskin Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`55:32`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:33`** | `أ-ر-ض`, `أ-ن-س`, `ج-ن-ن`, `س-ل-ط`, `س-م-و`, `ط-و-ع`, `ع-ش-ر`, `ق-ط-ر`, `ن-ف-ذ`<br>Rasm: `يمعشر ٱلجن وٱلإنس إن ٱستطعتم أن تنفذوا من أقطار ٱلسموت وٱلأرض فٱنفذوا لا تنفذون إلا بسلطن` | ن-ف-ذ ve س-ل-ط çekirdekleri eksiksiz. | Görkemli meydan okuma. |
| **`55:34`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:35`** | `ر-س-ل`, `ش-و-ظ`, `ن-ح-س`, `ن-ص-ر`, `ن-و-ر`<br>Rasm: `يرسل عليكما شواظ من نار ونحاس فلا تنتصران` | ش-و-ظ ve ن-ح-س çekirdekleri eksiksiz. | Sarsıcı Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`55:36`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:37`** | `د-ه-ن`, `س-م-و`, `ش-ق-ق`, `ك-و-ن`, `و-ر-د`<br>Rasm: `فإذا ٱنشقت ٱلسماء فكانت وردة كٱلدهان` | Kural 14: 'renk' dışlandı. | Canlı Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`55:38`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:39`** | `أ-ن-س`, `ج-ن-ن`, `ذ-ن-ب`, `س-أ-ل`<br>Rasm: `فيومئذ لا يسـل عن ذنبه إنس ولا جان` | Tabula Rasa tam uyumlu. | Yalın Arı Türkçe. |
| **`55:40`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:41`** | `أ-خ-ذ`, `ج-ر-م`, `س-و-م`, `ع-ر-ف`, `ق-د-م`, `ن-ص-ي`<br>Rasm: `يعرف ٱلمجرمون بسيمهم فيؤخذ بٱلنوصى وٱلأقدام` | 96:15 ile %100 ifade birliği. | Keskin Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`55:42`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:43`** | `ج-ر-م`, `ك-ذ-ب`<br>Rasm: `هذه جهنم ٱلتى يكذب بها ٱلمجرمون` | Glossary birliği korundu. | Vurucu Arı Türkçe. |
| **`55:44`** | `أ-ن-ي`, `ب-ي-ن`, `ح-م-م`, `ط-و-ف`<br>Rasm: `يطوفون بينها وبين حميم ءان` | 88:5 ile birlik korundu. | Duru Arı Türkçe. |
| **`55:45`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:46`** | `ج-ن-ن`, `خ-و-ف`, `ر-ب-ب`, `ق-و-م`<br>Rasm: `ولمن خاف مقام ربه جنتان` | 79:40 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`55:47`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:48`** | `ف-ن-ن`<br>Rasm: `ذواتا أفنان` | ف-ن-ن çekirdeği eksiksiz. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`55:49`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:50`** | `ج-ر-ي`, `ع-ي-ن`<br>Rasm: `فيهما عينان تجريان` | Yalın ve duru. | %100 Arı Türkçe. |
| **`55:51`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:52`** | `ز-و-ج`, `ف-ك-ه`, `ك-ل-ل`<br>Rasm: `فيهما من كل فكهة زوجان` | Kural 14 tam uyumlu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`55:53`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:54`** | `ب-ط-ن`, `ج-ن-ن`, `ج-ن-ي`, `د-ن-و`, `ف-ر-ش`, `و-ك-أ`<br>Rasm: `متكـين على فرش بطائنها من إستبرق وجنى ٱلجنتين دان` | 76:21 ve 69:23 ile %100 birlik. | Duru Arı Türkçe. |
| **`55:55`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:56`** | `أ-ن-س`, `ج-ن-ن`, `ط-ر-ف`, `ط-م-ث`, `ق-ب-ل`, `ق-ص-ر`<br>Rasm: `فيهن قصرت ٱلطرف لم يطمثهن إنس قبلهم ولا جان` | Saygın, saf çekirdek. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`55:57`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:58`** | `م-ر-ج`<br>Rasm: `كأنهن ٱلياقوت وٱلمرجان` | Kural 14 tam uyumlu. | Yalın Arı Türkçe. |
| **`55:59`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:60`** | `ج-ز-ي`, `ح-س-ن`<br>Rasm: `هل جزاء ٱلإحسن إلا ٱلإحسن` | Unutulmaz Mesânî sorusu. | Duru ve güçlü Arı Türkçe. |
| **`55:61`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:62`** | `ج-ن-ن`, `د-و-ن`<br>Rasm: `ومن دونهما جنتان` | Yalın geçiş. | %100 Arı Türkçe. |
| **`55:63`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:64`** | `د-ه-م`<br>Rasm: `مدهامتان` | د-ه-م çekirdeği eksiksiz. | Canlı Arı Türkçe. |
| **`55:65`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:66`** | `ع-ي-ن`, `ن-ض-خ`<br>Rasm: `فيهما عينان نضاختان` | 55:50 ile ayrım korundu. | Duru Arı Türkçe. |
| **`55:67`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:68`** | `ر-م-ن`, `ف-ك-ه`, `ن-خ-ل`<br>Rasm: `فيهما فكهة ونخل ورمان` | Somut ve yalın. | %100 Arı Türkçe. |
| **`55:69`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:70`** | `ح-س-ن`, `خ-ي-ر`<br>Rasm: `فيهن خيرت حسان` | Duru ve saygın. | %100 Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`55:71`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:72`** | `ح-و-ر`, `خ-ي-م`, `ق-ص-ر`<br>Rasm: `حور مقصورت فى ٱلخيام` | 56:22 ile birlik korundu. | Duru Arı Türkçe. |
| **`55:73`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:74`** | `أ-ن-س`, `ج-ن-ن`, `ط-م-ث`, `ق-ب-ل`<br>Rasm: `لم يطمثهن إنس قبلهم ولا جان` | 55:56 simetrisi. | Duru Arı Türkçe. |
| **`55:75`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:76`** | `ح-س-ن`, `خ-ض-ر`, `ر-ف-ر-ف`, `ع-ب-ق-ر`, `و-ك-أ`<br>Rasm: `متكـين على رفرف خضر وعبقرى حسان` | 88:15-16 ile uyumlu. | Duru Arı Türkçe. |
| **`55:77`** | `أ-ل-و`, `ر-ب-ب`, `ك-ذ-ب`<br>Rasm: `فبأى ءالاء ربكما تكذبان` | Surenin 31 kez yinelenen eksen sorusu %100 birlikle korundu. | Ritmik ve duru Arı Türkçe. |
| **`55:78`** | `ب-ر-ك`, `ج-ل-ل`, `ر-ب-ب`, `س-م-و`, `ك-ر-م`<br>Rasm: `تبرك ٱسم ربك ذى ٱلجلل وٱلإكرام` | 55:27 ve 67:1 v1.1 ile %100 birlik. | Görkemli kapanış. [v1.1 bağımsız denetim revizyonu uygulandı.] |

---

## 56. Vâkıa Suresi (الواقعة — `56:1`–`56:96`)
- **Kaynak:** `surahs/056_vakia.json` | **Ayet Sayısı:** `96` | **Benzersiz Kök:** `141` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`56:1-26`:** Gerçekleşecek büyük olayın gelişi, üç küme ayrımı ve yarışıp öne geçen yakınlaştırılmışların iyilik ve dirlik koruları
- **`56:27-40`:** Sağ yön yoldaşlarının dikensiz sedir ağaçları, uzanan gölgeler, çağlayan sular ve yaşıt eşler içindeki esenliği
- **`56:41-56`:** Sol yön yoldaşlarının şımarık varlıkçılığı, dirilişi yalanlayışları, kavurucu yel, zakkum ağacı ve kaynar su
- **`56:57-74`:** Dörtlü varoluş sorusu: döl suyu, ekilen tohum, buluttan inen tatlı su ve ağaçtan çakılan ateş
- **`56:75-96`:** Yıldız yerleri üzerine tanıklıkla korunan belgedeki değerli okuma derlemesi, canın boğaza dayandığı an ve üç kümenin son tablosu

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`56:1`** | `و-ق-ع`<br>Rasm: `إذا وقعت ٱلواقعة` | 69:15 ile birlik korundu. | Güçlü açılış. |
| **`56:2`** | `ك-ذ-ب`, `ل-ي-س`, `و-ق-ع`<br>Rasm: `ليس لوقعتها كاذبة` | Yalın ve kesin. | %100 Arı Türkçe. |
| **`56:3`** | `خ-ف-ض`, `ر-ف-ع`<br>Rasm: `خافضة رافعة` | Keskin Mesânî ikilisi. | %100 Arı Türkçe. |
| **`56:4`** | `أ-ر-ض`, `ر-ج-ج`<br>Rasm: `إذا رجت ٱلأرض رجا` | رَجًّا vurgusu korundu. | Güçlü Arı Türkçe. |
| **`56:5`** | `ب-س-س`, `ج-ب-ل`<br>Rasm: `وبست ٱلجبال بسا` | بَسًّا vurgusu korundu. | Somut Arı Türkçe. |
| **`56:6`** | `ب-ث-ث`, `ك-و-ن`, `ه-ب-و`<br>Rasm: `فكانت هباء منبثا` | هَبَآءً مُّنۢبَثًّا somut imgesi eksiksiz. | Canlı Arı Türkçe. |
| **`56:7`** | `ث-ل-ث`, `ز-و-ج`, `ك-و-ن`<br>Rasm: `وكنتم أزوجا ثلثة` | Üçlü yapıya temiz geçiş. | Duru Arı Türkçe. |
| **`56:8`** | `ص-ح-ب`, `ي-م-ن`<br>Rasm: `فأصحب ٱلميمنة ما أصحب ٱلميمنة` | 90:18 ile birlik korundu. | Canlı Arı Türkçe. |
| **`56:9`** | `ش-أ-م`, `ص-ح-ب`<br>Rasm: `وأصحب ٱلمشـمة ما أصحب ٱلمشـمة` | 90:19 ile birlik korundu. | Keskin karşıtlık. |
| **`56:10`** | `س-ب-ق`<br>Rasm: `وٱلسبقون ٱلسبقون` | Vurgulu yineleme korundu. | Güçlü Arı Türkçe. |
| **`56:11`** | `ق-ر-ب`<br>Rasm: `أولئك ٱلمقربون` | 83:21 ile birlik korundu. | Duru Arı Türkçe. |
| **`56:12`** | `ج-ن-ن`, `ن-ع-م`<br>Rasm: `فى جنت ٱلنعيم` | 68:34 ile %100 ifade birliği. | Yalın Arı Türkçe. |
| **`56:13`** | `أ-و-ل`, `ث-ل-ل`<br>Rasm: `ثلة من ٱلأولين` | 56:14 ile karşıt. | Duru Arı Türkçe. |
| **`56:14`** | `أ-خ-ر`, `ق-ل-ل`<br>Rasm: `وقليل من ٱلءاخرين` | 56:13 ↔ 56:14 dengesi. | Yalın Arı Türkçe. |
| **`56:15`** | `س-ر-ر`, `و-ض-ن`<br>Rasm: `على سرر موضونة` | 88:13 ile birlik korundu. | Duru Arı Türkçe. |
| **`56:16`** | `ق-ب-ل`, `و-ك-أ`<br>Rasm: `متكـين عليها متقبلين` | 76:13 ile uyumlu. | Yalın Arı Türkçe. |
| **`56:17`** | `خ-ل-د`, `ط-و-ف`, `و-ل-د`<br>Rasm: `يطوف عليهم ولدن مخلدون` | 76:19 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`56:18`** | `ع-ي-ن`, `ك-أ-س`, `ك-و-ب`<br>Rasm: `بأكواب وأباريق وكأس من معين` | 88:14, 76:15 ve 67:30 ile %100 birlik. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`56:19`** | `ص-د-ع`, `ن-ز-ف`<br>Rasm: `لا يصدعون عنها ولا ينزفون` | ص-د-ع ve ن-ز-ف çekirdekleri eksiksiz. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`56:20`** | `خ-ي-ر`, `ف-ك-ه`<br>Rasm: `وفكهة مما يتخيرون` | Kural 14: 'meyve' dışlandı. | Yalın Arı Türkçe. |
| **`56:21`** | `ش-ه-و`, `ط-ي-ر`, `ل-ح-م`<br>Rasm: `ولحم طير مما يشتهون` | 77:42 ile birlik korundu. | Duru Arı Türkçe. |
| **`56:22`** | `ح-و-ر`, `ع-ي-ن`<br>Rasm: `وحور عين` | Geleneksel erotik klişeden arınmış saf çekirdek. | Duru ve saygın Arı Türkçe. |
| **`56:23`** | `ك-ن-ن`, `ل-أ-ل-أ`, `م-ث-ل`<br>Rasm: `كأمثل ٱللؤلؤ ٱلمكنون` | ك-ن-ن 56:78 ile kök bağı kuruldu. | Şiirsel Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`56:24`** | `ج-ز-ي`, `ع-م-ل`, `ك-و-ن`<br>Rasm: `جزاء بما كانوا يعملون` | Glossary birliği eksiksiz. | Yalın Arı Türkçe. |
| **`56:25`** | `أ-ث-م`, `س-م-ع`, `ل-غ-و`<br>Rasm: `لا يسمعون فيها لغوا ولا تأثيما` | 78:35 ile birlik korundu. | Duru Arı Türkçe. |
| **`56:26`** | `س-ل-م`, `ق-و-ل`<br>Rasm: `إلا قيلا سلما سلما` | Kural 14 tam uyumlu. | Duru, huzurlu Arı Türkçe. |
| **`56:27`** | `ص-ح-ب`, `ي-م-ن`<br>Rasm: `وأصحب ٱليمين ما أصحب ٱليمين` | İkinci küme açılışı. | Canlı Arı Türkçe. |
| **`56:28`** | `خ-ض-د`, `س-د-ر`<br>Rasm: `فى سدر مخضود` | Somut çekirdek eksiksiz. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`56:29`** | `ط-ل-ح`, `ن-ض-د`<br>Rasm: `وطلح منضود` | Somut çekirdek eksiksiz. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`56:30`** | `ظ-ل-ل`, `م-د-د`<br>Rasm: `وظل ممدود` | م-د-د birliği korundu. | Duru Arı Türkçe. |
| **`56:31`** | `س-ك-ب`, `م-و-ه`<br>Rasm: `وماء مسكوب` | Somut ve canlı. | Duru Arı Türkçe. |
| **`56:32`** | `ف-ك-ه`, `ك-ث-ر`<br>Rasm: `وفكهة كثيرة` | Kural 14 tam uyumlu. | Yalın Arı Türkçe. |
| **`56:33`** | `ق-ط-ع`, `م-ن-ع`<br>Rasm: `لا مقطوعة ولا ممنوعة` | Keskin ikili olumsuzlama. | %100 Arı Türkçe. |
| **`56:34`** | `ر-ف-ع`, `ف-ر-ش`<br>Rasm: `وفرش مرفوعة` | 88:13 ile uyumlu. | Yalın Arı Türkçe. |
| **`56:35`** | `ن-ش-أ`<br>Rasm: `إنا أنشأنهن إنشاء` | ن-ش-أ mef'ul-i mutlak vurgusu korundu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`56:36`** | `ب-ك-ر`, `ج-ع-ل`<br>Rasm: `فجعلنهن أبكارا` | Yalın ve saygın. | Duru Arı Türkçe. |
| **`56:37`** | `ت-ر-ب`, `ع-ر-ب`<br>Rasm: `عربا أترابا` | 78:33 ile birlik korundu. | Duru Arı Türkçe. |
| **`56:38`** | `ص-ح-ب`, `ي-م-ن`<br>Rasm: `لأصحب ٱليمين` | Yalın. | %100 Arı Türkçe. |
| **`56:39`** | `أ-و-ل`, `ث-ل-ل`<br>Rasm: `ثلة من ٱلأولين` | 56:13 simetrisi. | Duru Arı Türkçe. |
| **`56:40`** | `أ-خ-ر`, `ث-ل-ل`<br>Rasm: `وثلة من ٱلءاخرين` | 56:14 ↔ 56:40 ince farkı korundu. | Duru Arı Türkçe. |
| **`56:41`** | `ش-م-ل`, `ص-ح-ب`<br>Rasm: `وأصحب ٱلشمال ما أصحب ٱلشمال` | 56:9 ve 56:27 simetrisi. | Keskin Arı Türkçe. |
| **`56:42`** | `ح-م-م`, `س-م-م`<br>Rasm: `فى سموم وحميم` | س-م-م fiziksel çekirdeği eksiksiz. | Sarsıcı Arı Türkçe. |
| **`56:43`** | `ح-م-م`, `ظ-ل-ل`<br>Rasm: `وظل من يحموم` | 56:30 ↔ 56:43 ظ-ل-ل Mesânî karşıtlığı. | Güçlü Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`56:44`** | `ب-ر-د`, `ك-ر-م`<br>Rasm: `لا بارد ولا كريم` | 78:24 ile uyumlu. | Yalın Arı Türkçe. |
| **`56:45`** | `ت-ر-ف`, `ق-ب-ل`, `ك-و-ن`<br>Rasm: `إنهم كانوا قبل ذلك مترفين` | ت-ر-ف çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`56:46`** | `ح-ن-ث`, `ص-ر-ر`, `ع-ظ-م`, `ك-و-ن`<br>Rasm: `وكانوا يصرون على ٱلحنث ٱلعظيم` | ح-ن-ث çekirdeği eksiksiz. | Güçlü Arı Türkçe. |
| **`56:47`** | `ب-ع-ث`, `ت-ر-ب`, `ع-ظ-م`, `ق-و-ل`, `ك-و-ن`, `م-و-ت`<br>Rasm: `وكانوا يقولون أئذا متنا وكنا ترابا وعظما أءنا لمبعوثون` | 79:10-11 ile paralel. | Akıcı Arı Türkçe. |
| **`56:48`** | `أ-ب-و`, `أ-و-ل`<br>Rasm: `أوءاباؤنا ٱلأولون` | Yalın soru. | %100 Arı Türkçe. |
| **`56:49`** | `أ-خ-ر`, `أ-و-ل`, `ق-و-ل`<br>Rasm: `قل إن ٱلأولين وٱلءاخرين` | Yalın ve kesin. | %100 Arı Türkçe. |
| **`56:50`** | `ج-م-ع`, `ع-ل-م`, `و-ق-ت`, `ي-و-م`<br>Rasm: `لمجموعون إلى ميقت يوم معلوم` | 78:17 ve 77:11 ile %100 birlik. | Duru Arı Türkçe. |
| **`56:51`** | `ض-ل-ل`, `ك-ذ-ب`<br>Rasm: `ثم إنكم أيها ٱلضالون ٱلمكذبون` | Keskin sesleniş. | Duru Arı Türkçe. |
| **`56:52`** | `أ-ك-ل`, `ز-ق-م`, `ش-ج-ر`<br>Rasm: `لءاكلون من شجر من زقوم` | لَـ vurgusu korundu. | Yalın Arı Türkçe. |
| **`56:53`** | `ب-ط-ن`, `م-ل-أ`<br>Rasm: `فمالـون منها ٱلبطون` | Somut ve sarsıcı. | %100 Arı Türkçe. |
| **`56:54`** | `ح-م-م`, `ش-ر-ب`<br>Rasm: `فشربون عليه من ٱلحميم` | 56:42 ile birlik. | Yalın Arı Türkçe. |
| **`56:55`** | `ش-ر-ب`, `ه-ي-م`<br>Rasm: `فشربون شرب ٱلهيم` | ه-ي-م kilitli çekirdeği eksiksiz. | Canlı Arı Türkçe. |
| **`56:56`** | `د-ي-ن`, `ن-ز-ل`, `ي-و-م`<br>Rasm: `هذا نزلهم يوم ٱلدين` | 1:4 ile %100 birlik. | İronik ve vurucu kapanış. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`56:57`** | `خ-ل-ق`, `ص-د-ق`<br>Rasm: `نحن خلقنكم فلولا تصدقون` | Dörtlü kanıt zincirinin açılışı. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`56:58`** | `ر-أ-ي`, `م-ن-ي`<br>Rasm: `أفرءيتم ما تمنون` | 75:37 ile birlik korundu. | Kural 14 tam uyumlu. |
| **`56:59`** | `خ-ل-ق`<br>Rasm: `ءأنتم تخلقونه أم نحن ٱلخلقون` | Keskin Mesânî sorusu. | %100 Arı Türkçe. |
| **`56:60`** | `ب-ي-ن`, `س-ب-ق`, `ق-د-ر`, `م-و-ت`<br>Rasm: `نحن قدرنا بينكم ٱلموت وما نحن بمسبوقين` | 70:41 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`56:61`** | `ب-د-ل`, `ع-ل-م`, `م-ث-ل`, `ن-ش-أ`<br>Rasm: `على أن نبدل أمثلكم وننشئكم فى ما لا تعلمون` | 76:28 ile birlik korundu. | Duru Arı Türkçe. |
| **`56:62`** | `أ-و-ل`, `ذ-ك-ر`, `ع-ل-م`, `ن-ش-أ`<br>Rasm: `ولقد علمتم ٱلنشأة ٱلأولى فلولا تذكرون` | 56:61 ile kök yankısı korundu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`56:63`** | `ح-ر-ث`, `ر-أ-ي`<br>Rasm: `أفرءيتم ما تحرثون` | İkinci kanıt halkası. | Yalın Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`56:64`** | `ز-ر-ع`<br>Rasm: `ءأنتم تزرعونه أم نحن ٱلزرعون` | 56:59 ile paralel ritim. | %100 Arı Türkçe. |
| **`56:65`** | `ج-ع-ل`, `ح-ط-م`, `ش-ي-أ`, `ظ-ل-ل`, `ف-ك-ه`<br>Rasm: `لو نشاء لجعلنه حطما فظلتم تفكهون` | 57:20 ile birlik korundu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`56:66`** | `غ-ر-م`<br>Rasm: `إنا لمغرمون` | 68:46 ile birlik korundu. | Keskin Arı Türkçe. |
| **`56:67`** | `ح-ر-م`<br>Rasm: `بل نحن محرومون` | 68:27 ile %100 ifade birliği. | Yalın Arı Türkçe. |
| **`56:68`** | `ر-أ-ي`, `ش-ر-ب`, `م-و-ه`<br>Rasm: `أفرءيتم ٱلماء ٱلذى تشربون` | 56:58 ve 56:63 ritmi. | %100 Arı Türkçe. |
| **`56:69`** | `م-ز-ن`, `ن-ز-ل`<br>Rasm: `ءأنتم أنزلتموه من ٱلمزن أم نحن ٱلمنزلون` | م-ز-ن çekirdeği korundu. | Duru Arı Türkçe. |
| **`56:70`** | `أ-ج-ج`, `ج-ع-ل`, `ش-ك-ر`, `ش-ي-أ`<br>Rasm: `لو نشاء جعلنه أجاجا فلولا تشكرون` | أ-ج-ج çekirdeği eksiksiz. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`56:71`** | `ر-أ-ي`, `ن-و-ر`, `و-ر-ي`<br>Rasm: `أفرءيتم ٱلنار ٱلتى تورون` | و-ر-ي fiziksel çekirdeği korundu. | Yalın Arı Türkçe. |
| **`56:72`** | `ش-ج-ر`, `ن-ش-أ`<br>Rasm: `ءأنتم أنشأتم شجرتها أم نحن ٱلمنشـون` | ن-ش-أ birliği korundu. | Duru Arı Türkçe. |
| **`56:73`** | `ج-ع-ل`, `ذ-ك-ر`, `ق-و-ي`, `م-ت-ع`<br>Rasm: `نحن جعلنها تذكرة ومتعا للمقوين` | مُقْوِينَ çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`56:74`** | `ر-ب-ب`, `س-ب-ح`, `س-م-و`, `ع-ظ-م`<br>Rasm: `فسبح بٱسم ربك ٱلعظيم` | 69:52 ile %100 ifade birliği. | Görkemli ara kapanış. |
| **`56:75`** | `ق-س-م`, `ن-ج-م`, `و-ق-ع`<br>Rasm: `فلا أقسم بموقع ٱلنجوم` | 84:16/81:15 uyumu korundu. | Görkemli Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`56:76`** | `ع-ظ-م`, `ع-ل-م`, `ق-س-م`<br>Rasm: `وإنه لقسم لو تعلمون عظيم` | Vurgulu ara cümle eksiksiz. | Duru Arı Türkçe. |
| **`56:77`** | `ق-ر-أ`, `ك-ر-م`<br>Rasm: `إنه لقرءان كريم` | Glossary v1.5 ile %100 birlik. | Duru Arı Türkçe. |
| **`56:78`** | `ك-ت-ب`, `ك-ن-ن`<br>Rasm: `فى كتب مكنون` | 56:23 ile kök birliği korundu. | Yalın Arı Türkçe. |
| **`56:79`** | `ط-ه-ر`, `م-س-س`<br>Rasm: `لا يمسه إلا ٱلمطهرون` | ط-ه-ر edilgen çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`56:80`** | `ر-ب-ب`, `ع-ل-م`, `ن-ز-ل`<br>Rasm: `تنزيل من رب ٱلعلمين` | 69:43 ile %100 ifade birliği. | Güçlü Arı Türkçe. |
| **`56:81`** | `ح-د-ث`, `د-ه-ن`<br>Rasm: `أفبهذا ٱلحديث أنتم مدهنون` | 68:9 ve 68:44 ile birlik korundu. | Keskin soru. |
| **`56:82`** | `ج-ع-ل`, `ر-ز-ق`, `ك-ذ-ب`<br>Rasm: `وتجعلون رزقكم أنكم تكذبون` | Yalın ve sarsıcı soru. | Duru Arı Türkçe. |
| **`56:83`** | `ب-ل-غ`, `ح-ل-ق`<br>Rasm: `فلولا إذا بلغت ٱلحلقوم` | 75:26 ile paralel kurgu. | Sarsıcı Arı Türkçe. |
| **`56:84`** | `ح-ي-ن`, `ن-ظ-ر`<br>Rasm: `وأنتم حينئذ تنظرون` | Kural 14 tam uyumlu. | Yalın Arı Türkçe. |
| **`56:85`** | `ب-ص-ر`, `ق-ر-ب`<br>Rasm: `ونحن أقرب إليه منكم ولكن لا تبصرون` | Kural 13 & 14 tam uyumlu. | Duru Arı Türkçe. |
| **`56:86`** | `د-ي-ن`, `غ-ي-ر`, `ك-و-ن`<br>Rasm: `فلولا إن كنتم غير مدينين` | د-ي-ن çekirdeği eksiksiz. | Kural 14 tam uyumlu. |
| **`56:87`** | `ر-ج-ع`, `ص-د-ق`, `ك-و-ن`<br>Rasm: `ترجعونها إن كنتم صدقين` | Meydan okuyan keskin sonuç. | Güçlü Arı Türkçe. |
| **`56:88`** | `ق-ر-ب`, `ك-و-ن`<br>Rasm: `فأما إن كان من ٱلمقربين` | Üç küme kapanış özeti. | Duru Arı Türkçe. |
| **`56:89`** | `ج-ن-ن`, `ر-و-ح`, `ن-ع-م`<br>Rasm: `فروح وريحان وجنت نعيم` | ر-و-ح fiziksel esinti/ferahlık çekirdeği korundu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`56:90`** | `ص-ح-ب`, `ك-و-ن`, `ي-م-ن`<br>Rasm: `وأما إن كان من أصحب ٱليمين` | Yalın. | %100 Arı Türkçe. |
| **`56:91`** | `س-ل-م`, `ص-ح-ب`, `ي-م-ن`<br>Rasm: `فسلم لك من أصحب ٱليمين` | 56:26 ile birlik. | Duru Arı Türkçe. |
| **`56:92`** | `ض-ل-ل`, `ك-ذ-ب`, `ك-و-ن`<br>Rasm: `وأما إن كان من ٱلمكذبين ٱلضالين` | 56:51 ile %100 birlik. | Keskin Arı Türkçe. |
| **`56:93`** | `ح-م-م`, `ن-ز-ل`<br>Rasm: `فنزل من حميم` | 56:56 yankısı korundu. | Yalın Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`56:94`** | `ج-ح-م`, `ص-ل-ي`<br>Rasm: `وتصلية جحيم` | Vurucu Arı Türkçe. | %100 Arı Türkçe. |
| **`56:95`** | `ح-ق-ق`, `ي-ق-ن`<br>Rasm: `إن هذا لهو حق ٱليقين` | 69:51 v1.1 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`56:96`** | `ر-ب-ب`, `س-ب-ح`, `س-م-و`, `ع-ظ-م`<br>Rasm: `فسبح بٱسم ربك ٱلعظيم` | 56:74 ile kapanış simetrisi. | Görkemli final. |

---

## 57. Hadîd Suresi (الحديد — `57:1`–`57:29`)
- **Kaynak:** `surahs/057_hadid.json` | **Ayet Sayısı:** `29` | **Benzersiz Kök:** `175` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`57:1-6`:** Göklerde ve yerdekilerin Allah'ı arındırması; İlk-Son, Açık-Gizli, altı evrede yaratılış ve yüksek yönetim katına yerleşiş
- **`57:7-15`:** Yetkili bırakılan varlıklardan paylaşım çağrısı, aydınlıkları önlerinden akan güven sahipleri ile ikiyüzlüler arasına çekilen kapılı sur
- **`57:16-24`:** Gönüllerin yumuşama eşiği, en yakın yaşamın oyun ve aldanış oluşu, genişliği gök ile yer gibi olan koru ve üzülüp şımarmama ölçüsü
- **`57:25-29`:** Ölçülü denge için indirilen yazılı yasa, terazi ve demir; Nûh, İbrâhîm ve Îsâ çizgisi ile artıran bolluğun yalnızca Allah'ın elinde oluşu

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`57:1`** | `أ-ر-ض`, `أ-ل-ه`, `ح-ك-م`, `س-ب-ح`, `س-م-و`, `ع-ز-ز`<br>Rasm: `سبح لله ما فى ٱلسموت وٱلأرض وهو ٱلعزيز ٱلحكيم` | 61:1 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`57:2`** | `أ-ر-ض`, `ح-ي-ي`, `س-م-و`, `ش-ي-أ`, `ق-د-ر`, `ك-ل-ل`, `م-ل-ك`, `م-و-ت`<br>Rasm: `له ملك ٱلسموت وٱلأرض يحى ويميت وهو على كل شىء قدير` | 64:1 ile uyumlu. | Yalın ve görkemli Arı Türkçe. |
| **`57:3`** | `أ-خ-ر`, `أ-و-ل`, `ب-ط-ن`, `ش-ي-أ`, `ظ-ه-ر`, `ع-ل-م`, `ك-ل-ل`<br>Rasm: `هو ٱلأول وٱلءاخر وٱلظهر وٱلباطن وهو بكل شىء عليم` | Dörtlü karşıt eksiksiz kuruldu. | Duru, derin Arı Türkçe. |
| **`57:4`** | `أ-ر-ض`, `أ-ل-ه`, `ب-ص-ر`, `خ-ر-ج`, `خ-ل-ق`, `س-ت-ت`, `س-م-و`, `س-و-ي`, `ع-ر-ج`, `ع-ر-ش`, `ع-ل-م`, `ع-م-ل`, `ك-و-ن`, `ن-ز-ل`, `و-ل-ج`, `ي-و-م`<br>Rasm: `هو ٱلذى خلق ٱلسموت وٱلأرض فى ستة أيام ثم ٱستوى على ٱلعرش يعلم ما يلج فى ٱلأرض وما يخرج منها وما ينزل من ٱلسماء وما يعرج فيها وهو معكم أين ما كنتم وٱلله بما تعملون بصير` | Dörtlü hareket akışı eksiksiz. | Kural 14 tam uyumlu. |
| **`57:5`** | `أ-ر-ض`, `أ-ل-ه`, `أ-م-ر`, `ر-ج-ع`, `س-م-و`, `م-ل-ك`<br>Rasm: `له ملك ٱلسموت وٱلأرض وإلى ٱلله ترجع ٱلأمور` | 57:2 ile simetrik. | Yalın Arı Türkçe. |
| **`57:6`** | `ص-د-ر`, `ع-ل-م`, `ل-ي-ل`, `ن-ه-ر`, `و-ل-ج`<br>Rasm: `يولج ٱليل فى ٱلنهار ويولج ٱلنهار فى ٱليل وهو عليم بذات ٱلصدور` | 67:13 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`57:7`** | `أ-ج-ر`, `أ-ل-ه`, `أ-م-ن`, `ج-ع-ل`, `خ-ل-ف`, `ر-س-ل`, `ك-ب-ر`, `ن-ف-ق`<br>Rasm: `ءامنوا بٱلله ورسوله وأنفقوا مما جعلكم مستخلفين فيه فٱلذين ءامنوا منكم وأنفقوا لهم أجر كبير` | ن-ف-ق ve خ-ل-ف çekirdekleri eksiksiz. | Duru Arı Türkçe. |
| **`57:8`** | `أ-خ-ذ`, `أ-ل-ه`, `أ-م-ن`, `د-ع-و`, `ر-ب-ب`, `ر-س-ل`, `ك-و-ن`, `و-ث-ق`<br>Rasm: `وما لكم لا تؤمنون بٱلله وٱلرسول يدعوكم لتؤمنوا بربكم وقد أخذ ميثقكم إن كنتم مؤمنين` | و-ث-ق çekirdeği eksiksiz. | Güçlü soru. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`57:9`** | `أ-ل-ه`, `أ-ي-ي`, `ب-ي-ن`, `خ-ر-ج`, `ر-أ-ف`, `ر-ح-م`, `ظ-ل-م`, `ع-ب-د`, `ن-ز-ل`, `ن-و-ر`<br>Rasm: `هو ٱلذى ينزل على عبده ءايت بينت ليخرجكم من ٱلظلمت إلى ٱلنور وإن ٱلله بكم لرءوف رحيم` | 65:11 ile birlik korundu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`57:10`** | `أ-ر-ض`, `أ-ل-ه`, `ب-ع-د`, `ح-س-ن`, `خ-ب-ر`, `د-ر-ج`, `س-ب-ل`, `س-م-و`, `س-و-ي`, `ع-ظ-م`, `ع-م-ل`, `ف-ت-ح`, `ق-ب-ل`, `ق-ت-ل`, `ك-ل-ل`, `ن-ف-ق`, `و-ر-ث`, `و-ع-د`<br>Rasm: `وما لكم ألا تنفقوا فى سبيل ٱلله ولله ميرث ٱلسموت وٱلأرض لا يستوى منكم من أنفق من قبل ٱلفتح وقتل أولئك أعظم درجة من ٱلذين أنفقوا من بعد وقتلوا وكلا وعد ٱلله ٱلحسنى وٱلله بما تعملون خبير` | 89:19 ve Glossary birliği korundu. | Akıcı Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`57:11`** | `أ-ج-ر`, `أ-ل-ه`, `ح-س-ن`, `ض-ع-ف`, `ق-ر-ض`, `ك-ر-م`<br>Rasm: `من ذا ٱلذى يقرض ٱلله قرضا حسنا فيضعفه له وله أجر كريم` | 64:17 ile birlik korundu. | Kural 14 tam uyumlu. |
| **`57:12`** | `أ-م-ن`, `ب-ش-ر`, `ب-ي-ن`, `ت-ح-ت`, `ج-ر-ي`, `ج-ن-ن`, `خ-ل-د`, `ر-أ-ي`, `س-ع-ي`, `ع-ظ-م`, `ف-و-ز`, `ن-ه-ر`, `ن-و-ر`, `ي-د-ي`, `ي-م-ن`, `ي-و-م`<br>Rasm: `يوم ترى ٱلمؤمنين وٱلمؤمنت يسعى نورهم بين أيديهم وبأيمنهم بشرىكم ٱليوم جنت تجرى من تحتها ٱلأنهر خلدين فيها ذلك هو ٱلفوز ٱلعظيم` | 66:8 ile %100 birlik. | Canlı ve duru Arı Türkçe. |
| **`57:13`** | `أ-م-ن`, `ب-ط-ن`, `ب-و-ب`, `ب-ي-ن`, `ر-ج-ع`, `ر-ح-م`, `س-و-ر`, `ض-ر-ب`, `ظ-ه-ر`, `ع-ذ-ب`, `ق-ب-س`, `ق-ب-ل`, `ق-و-ل`, `ل-م-س`, `ن-ظ-ر`, `ن-ف-ق`, `ن-و-ر`, `و-ر-ي`, `ي-و-م`<br>Rasm: `يوم يقول ٱلمنفقون وٱلمنفقت للذين ءامنوا ٱنظرونا نقتبس من نوركم قيل ٱرجعوا وراءكم فٱلتمسوا نورا فضرب بينهم بسور له باب باطنه فيه ٱلرحمة وظهره من قبله ٱلعذاب` | 57:3 ظ-ه-ر ↔ ب-ط-ن ile sure içi yankı kuruldu. | Güçlü ve dramatik sahne. Kural 14: Farsça 'duvar'/'düşman' -> öz Türkçe 'bölme'/'karşıt'. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`57:14`** | `أ-ل-ه`, `أ-م-ر`, `ج-ي-أ`, `ر-ب-ص`, `ر-ي-ب`, `غ-ر-ر`, `ف-ت-ن`, `ق-و-ل`, `ك-و-ن`, `م-ن-ي`, `ن-د-و`, `ن-ف-س`<br>Rasm: `ينادونهم ألم نكن معكم قالوا بلى ولكنكم فتنتم أنفسكم وتربصتم وٱرتبتم وغرتكم ٱلأمانى حتى جاء أمر ٱلله وغركم بٱلله ٱلغرور` | غ-ر-ر 82:6/67:20 uyumu eksiksiz. | Duru, keskin Arı Türkçe. |
| **`57:15`** | `أ-خ-ذ`, `أ-و-ي`, `ب-أ-س`, `ص-ي-ر`, `ف-د-ي`, `ك-ف-ر`, `ن-و-ر`, `و-ل-ي`, `ي-و-م`<br>Rasm: `فٱليوم لا يؤخذ منكم فدية ولا من ٱلذين كفروا مأوىكم ٱلنار هى مولىكم وبئس ٱلمصير` | 70:11 ve 67:6 birliği korundu. | Keskin Arı Türkçe. |
| **`57:16`** | `أ-ت-ي`, `أ-ل-ه`, `أ-م-د`, `أ-م-ن`, `أ-ن-ي`, `ح-ق-ق`, `خ-ش-ع`, `ذ-ك-ر`, `ط-و-ل`, `ف-س-ق`, `ق-ب-ل`, `ق-س-و`, `ق-ل-ب`, `ك-ت-ب`, `ك-ث-ر`, `ك-و-ن`, `ن-ز-ل`<br>Rasm: `ألم يأن للذين ءامنوا أن تخشع قلوبهم لذكر ٱلله وما نزل من ٱلحق ولا يكونوا كٱلذين أوتوا ٱلكتب من قبل فطال عليهم ٱلأمد فقست قلوبهم وكثير منهم فسقون` | Kural 14: 'vakit' dışlandı. | Derin ve akıcı Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`57:17`** | `أ-ر-ض`, `أ-ل-ه`, `أ-ي-ي`, `ب-ع-د`, `ب-ي-ن`, `ح-ي-ي`, `ع-ق-ل`, `ع-ل-م`, `م-و-ت`<br>Rasm: `ٱعلموا أن ٱلله يحى ٱلأرض بعد موتها قد بينا لكم ٱلءايت لعلكم تعقلون` | 57:16 gönül katılığına karşı canlı doğa kanıtı. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`57:18`** | `أ-ج-ر`, `أ-ل-ه`, `ح-س-ن`, `ص-د-ق`, `ض-ع-ف`, `ق-ر-ض`, `ك-ر-م`<br>Rasm: `إن ٱلمصدقين وٱلمصدقت وأقرضوا ٱلله قرضا حسنا يضعف لهم ولهم أجر كريم` | 57:11 ile %100 birlik. | Duru Arı Türkçe. |
| **`57:19`** | `أ-ج-ر`, `أ-ل-ه`, `أ-م-ن`, `أ-ي-ي`, `ج-ح-م`, `ر-ب-ب`, `ر-س-ل`, `ش-ه-د`, `ص-ح-ب`, `ص-د-ق`, `ع-ن-د`, `ك-ذ-ب`, `ك-ف-ر`, `ن-و-ر`<br>Rasm: `وٱلذين ءامنوا بٱلله ورسله أولئك هم ٱلصديقون وٱلشهداء عند ربهم لهم أجرهم ونورهم وٱلذين كفروا وكذبوا بـايتنا أولئك أصحب ٱلجحيم` | 57:19 Mesânî karşıtlığı eksiksiz. | Duru Arı Türkçe. |
| **`57:20`** | `أ-خ-ر`, `أ-ل-ه`, `ب-ي-ن`, `ح-ط-م`, `ح-ي-ي`, `د-ن-و`, `ر-أ-ي`, `ر-ض-و`, `ز-ي-ن`, `ش-د-د`, `ص-ف-ر`, `ع-ج-ب`, `ع-ذ-ب`, `ع-ل-م`, `غ-ر-ر`, `غ-ف-ر`, `غ-ي-ث`, `ف-خ-ر`, `ك-ث-ر`, `ك-ف-ر`, `ك-و-ن`, `ل-ع-ب`, `ل-ه-و`, `م-ت-ع`, `م-ث-ل`, `م-و-ل`, `ن-ب-ت`, `ه-ي-ج`, `و-ل-د`<br>Rasm: `ٱعلموا أنما ٱلحيوة ٱلدنيا لعب ولهو وزينة وتفاخر بينكم وتكاثر فى ٱلأمول وٱلأولد كمثل غيث أعجب ٱلكفار نباته ثم يهيج فترىه مصفرا ثم يكون حطما وفى ٱلءاخرة عذاب شديد ومغفرة من ٱلله ورضون وما ٱلحيوة ٱلدنيا إلا متع ٱلغرور` | كُفَّار burada tarımsal 'ekinci' çekirdeğiyle 102:1 ve 87:5'e bağlandı. | Zengin, duru Arı Türkçe. |
| **`57:21`** | `أ-ت-ي`, `أ-ر-ض`, `أ-ل-ه`, `أ-م-ن`, `ج-ن-ن`, `ر-ب-ب`, `ر-س-ل`, `س-ب-ق`, `س-م-و`, `ش-ي-أ`, `ع-د-د`, `ع-ر-ض`, `ع-ظ-م`, `غ-ف-ر`, `ف-ض-ل`<br>Rasm: `سابقوا إلى مغفرة من ربكم وجنة عرضها كعرض ٱلسماء وٱلأرض أعدت للذين ءامنوا بٱلله ورسله ذلك فضل ٱلله يؤتيه من يشاء وٱلله ذو ٱلفضل ٱلعظيم` | 62:4 ile %100 kapanış birliği. | Duru Arı Türkçe. |
| **`57:22`** | `أ-ر-ض`, `أ-ل-ه`, `ب-ر-أ`, `ص-و-ب`, `ق-ب-ل`, `ك-ت-ب`, `ن-ف-س`, `ي-س-ر`<br>Rasm: `ما أصاب من مصيبة فى ٱلأرض ولا فى أنفسكم إلا فى كتب من قبل أن نبرأها إن ذلك على ٱلله يسير` | Kural 14: 'ki' dışlandı. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`57:23`** | `أ-ت-ي`, `أ-س-و`, `أ-ل-ه`, `ح-ب-ب`, `خ-ي-ل`, `ف-خ-ر`, `ف-ر-ح`, `ف-و-ت`, `ك-ل-ل`<br>Rasm: `لكيلا تأسوا على ما فاتكم ولا تفرحوا بما ءاتىكم وٱلله لا يحب كل مختال فخور` | 57:22-23 içsel denge yasası eksiksiz. | Duru Arı Türkçe. |
| **`57:24`** | `أ-ل-ه`, `أ-م-ر`, `ب-خ-ل`, `ح-م-د`, `غ-ن-ي`, `ن-و-س`, `و-ل-ي`<br>Rasm: `ٱلذين يبخلون ويأمرون ٱلناس بٱلبخل ومن يتول فإن ٱلله هو ٱلغنى ٱلحميد` | 92:8 ve 64:6 ile birlik korundu. | Yalın Arı Türkçe. |
| **`57:25`** | `أ-ل-ه`, `ب-أ-س`, `ب-ي-ن`, `ح-د-د`, `ر-س-ل`, `ش-د-د`, `ع-ز-ز`, `ع-ل-م`, `غ-ي-ب`, `ق-س-ط`, `ق-و-م`, `ق-و-ي`, `ك-ت-ب`, `ن-ز-ل`, `ن-ص-ر`, `ن-ف-ع`, `ن-و-س`, `و-ز-ن`<br>Rasm: `لقد أرسلنا رسلنا بٱلبينت وأنزلنا معهم ٱلكتب وٱلميزان ليقوم ٱلناس بٱلقسط وأنزلنا ٱلحديد فيه بأس شديد ومنفع للناس وليعلم ٱلله من ينصره ورسله بٱلغيب إن ٱلله قوى عزيز` | Surenin merkez ayeti %100 Arı Türkçe kuruldu. | Görkemli ve duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`57:26`** | `ج-ع-ل`, `ذ-ر-ر`, `ر-س-ل`, `ف-س-ق`, `ك-ت-ب`, `ك-ث-ر`, `ن-ب-أ`, `ه-د-ي`<br>Rasm: `ولقد أرسلنا نوحا وإبرهيم وجعلنا فى ذريتهما ٱلنبوة وٱلكتب فمنهم مهتد وكثير منهم فسقون` | Tabula Rasa tam uyumlu. | Duru Arı Türkçe. |
| **`57:27`** | `أ-ت-ي`, `أ-ث-ر`, `أ-ج-ر`, `أ-ل-ه`, `أ-م-ن`, `ب-د-ع`, `ب-غ-ي`, `ب-ن-ي`, `ت-ب-ع`, `ج-ع-ل`, `ح-ق-ق`, `ر-أ-ف`, `ر-ح-م`, `ر-س-ل`, `ر-ض-و`, `ر-ع-ي`, `ر-ه-ب`, `ف-س-ق`, `ق-ف-و`, `ق-ل-ب`, `ك-ت-ب`, `ك-ث-ر`<br>Rasm: `ثم قفينا على ءاثرهم برسلنا وقفينا بعيسى ٱبن مريم وءاتينه ٱلإنجيل وجعلنا فى قلوب ٱلذين ٱتبعوه رأفة ورحمة ورهبانية ٱبتدعوها ما كتبنها عليهم إلا ٱبتغاء رضون ٱلله فما رعوها حق رعايتها فـاتينا ٱلذين ءامنوا منهم أجرهم وكثير منهم فسقون` | Tüm nüanslar parantezsiz ve Arı Türkçeyle kuruldu. | Kural 13, 14 ve 15 tam uyumlu. |
| **`57:28`** | `أ-ت-ي`, `أ-ل-ه`, `أ-م-ن`, `ج-ع-ل`, `ر-ح-م`, `ر-س-ل`, `غ-ف-ر`, `ك-ف-ل`, `م-ش-ي`, `ن-و-ر`, `و-ق-ي`<br>Rasm: `يأيها ٱلذين ءامنوا ٱتقوا ٱلله وءامنوا برسوله يؤتكم كفلين من رحمته ويجعل لكم نورا تمشون به ويغفر لكم وٱلله غفور رحيم` | Glossary birliği korundu. | Duru Arı Türkçe. |
| **`57:29`** | `أ-ت-ي`, `أ-ل-ه`, `أ-ه-ل`, `ش-ي-أ`, `ع-ظ-م`, `ع-ل-م`, `ف-ض-ل`, `ق-د-ر`, `ك-ت-ب`, `ي-د-ي`<br>Rasm: `لئلا يعلم أهل ٱلكتب ألا يقدرون على شىء من فضل ٱلله وأن ٱلفضل بيد ٱلله يؤتيه من يشاء وٱلله ذو ٱلفضل ٱلعظيم` | 57:21 ile kapanış simetrisi korundu. | Görkemli kapanış. |

---

## 58. Mücâdele Suresi (المجادلة — `58:1`–`58:22`)
- **Kaynak:** `surahs/058_mucadele.json` | **Ayet Sayısı:** `22` | **Benzersiz Kök:** `143` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`58:1-6`:** Eşi konusunda yakarıp tartışan kadının sesinin işitilmesi, zıhâr geleneğinin kaldırılması, boyun özgürleştirme ya da iki ay kendini tutma yükümlülüğü
- **`58:7-13`:** Üçlü-beşli gizli fısıldaşmaları bilen Allah, suç ve düşmanlık yerine erdemli konuşma buyruğu, meclislerde yer açma ve bilgi sahiplerinin yükseltilişi
- **`58:14-22`:** Yalan yere ant içenlerin ve ayartıcı topluluğunun yitimi; Allah'a ve elçisine diretenlere karşı sevgi sınırı ve Allah yanlısı topluluğun esenliği

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`58:1`** | `أ-ل-ه`, `ب-ص-ر`, `ج-د-ل`, `ح-و-ر`, `ز-و-ج`, `س-م-ع`, `ش-ك-و`, `ق-و-ل`<br>Rasm: `قد سمع ٱلله قول ٱلتى تجدلك فى زوجها وتشتكى إلى ٱلله وٱلله يسمع تحاوركما إن ٱلله سميع بصير` | ح-و-ر diyalog dalı eksiksiz. | Duru ve canlı Arı Türkçe. |
| **`58:2`** | `أ-ل-ه`, `أ-م-م`, `ز-و-ر`, `ظ-ه-ر`, `ع-ف-و`, `غ-ف-ر`, `ق-و-ل`, `ن-س-و`, `ن-ك-ر`, `و-ل-د`<br>Rasm: `ٱلذين يظهرون منكم من نسائهم ما هن أمهتهم إن أمهتهم إلا ٱلـى ولدنهم وإنهم ليقولون منكرا من ٱلقول وزورا وإن ٱلله لعفو غفور` | ظ-ه-ر tarihsel örfü parantezsiz ve berrak kuruldu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`58:3`** | `أ-ل-ه`, `ح-ر-ر`, `خ-ب-ر`, `ر-ق-ب`, `ظ-ه-ر`, `ع-م-ل`, `ع-و-د`, `ق-ب-ل`, `ق-و-ل`, `م-س-س`, `ن-س-و`, `و-ع-ظ`<br>Rasm: `وٱلذين يظهرون من نسائهم ثم يعودون لما قالوا فتحرير رقبة من قبل أن يتماسا ذلكم توعظون به وٱلله بما تعملون خبير` | 90:13 ile birlik korundu. | Akıcı Arı Türkçe. |
| **`58:4`** | `أ-ل-م`, `أ-ل-ه`, `أ-م-ن`, `ت-ب-ع`, `ح-د-د`, `ر-س-ل`, `س-ت-ت`, `س-ك-ن`, `ش-ه-ر`, `ص-و-م`, `ط-ع-م`, `ط-و-ع`, `ع-ذ-ب`, `ق-ب-ل`, `ك-ف-ر`, `م-س-س`, `و-ج-د`<br>Rasm: `فمن لم يجد فصيام شهرين متتابعين من قبل أن يتماسا فمن لم يستطع فإطعام ستين مسكينا ذلك لتؤمنوا بٱلله ورسوله وتلك حدود ٱلله وللكفرين عذاب أليم` | Tabula Rasa ('oruç' dışlandı) tam uyumlu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`58:5`** | `أ-ل-ه`, `أ-ي-ي`, `ب-ي-ن`, `ح-د-د`, `ر-س-ل`, `ع-ذ-ب`, `ق-ب-ل`, `ك-ب-ت`, `ك-ف-ر`, `ن-ز-ل`, `ه-و-ن`<br>Rasm: `إن ٱلذين يحادون ٱلله ورسوله كبتوا كما كبت ٱلذين من قبلهم وقد أنزلنا ءايت بينت وللكفرين عذاب مهين` | ك-ب-ت çekirdeği eksiksiz. | Güçlü Arı Türkçe. |
| **`58:6`** | `أ-ل-ه`, `ب-ع-ث`, `ج-م-ع`, `ح-ص-ي`, `ش-ه-د`, `ش-ي-أ`, `ع-م-ل`, `ك-ل-ل`, `ن-ب-أ`, `ن-س-ي`, `ي-و-م`<br>Rasm: `يوم يبعثهم ٱلله جميعا فينبئهم بما عملوا أحصىه ٱلله ونسوه وٱلله على كل شىء شهيد` | 85:9 ve 75:13 ile birlik korundu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`58:7`** | `أ-ر-ض`, `أ-ل-ه`, `ث-ل-ث`, `خ-م-س`, `د-ن-و`, `ر-أ-ي`, `ر-ب-ع`, `س-د-س`, `س-م-و`, `ش-ي-أ`, `ع-ل-م`, `ع-م-ل`, `ق-و-م`, `ك-ث-ر`, `ك-ل-ل`, `ك-و-ن`, `ن-ب-أ`, `ن-ج-و`, `ي-و-م`<br>Rasm: `ألم تر أن ٱلله يعلم ما فى ٱلسموت وما فى ٱلأرض ما يكون من نجوى ثلثة إلا هو رابعهم ولا خمسة إلا هو سادسهم ولا أدنى من ذلك ولا أكثر إلا هو معهم أين ما كانوا ثم ينبئهم بما عملوا يوم ٱلقيمة إن ٱلله بكل شىء عليم` | Kural 14: 'ki' dışlandı; akıcı ve vurucu sözdizimi. | Kural 14 tam uyumlu. |
| **`58:8`** | `أ-ث-م`, `أ-ل-ه`, `ب-أ-س`, `ج-ي-أ`, `ح-س-ب`, `ح-ي-ي`, `ر-أ-ي`, `ر-س-ل`, `ص-ل-ي`, `ص-ي-ر`, `ع-د-و`, `ع-ذ-ب`, `ع-ص-ي`, `ع-و-د`, `ق-و-ل`, `ن-ج-و`, `ن-ف-س`, `ن-ه-ي`<br>Rasm: `ألم تر إلى ٱلذين نهوا عن ٱلنجوى ثم يعودون لما نهوا عنه ويتنجون بٱلإثم وٱلعدون ومعصيت ٱلرسول وإذا جاءوك حيوك بما لم يحيك به ٱلله ويقولون فى أنفسهم لولا يعذبنا ٱلله بما نقول حسبهم جهنم يصلونها فبئس ٱلمصير` | Kural 14: 'ki' ve 'selam' dışlandı. | Keskin Arı Türkçe. Kural 14: Farsça 'duvar'/'düşman' -> öz Türkçe 'bölme'/'karşıt'. |
| **`58:9`** | `أ-ث-م`, `أ-ل-ه`, `أ-م-ن`, `ب-ر-ر`, `ح-ش-ر`, `ر-س-ل`, `ع-د-و`, `ع-ص-ي`, `ن-ج-و`, `و-ق-ي`<br>Rasm: `يأيها ٱلذين ءامنوا إذا تنجيتم فلا تتنجوا بٱلإثم وٱلعدون ومعصيت ٱلرسول وتنجوا بٱلبر وٱلتقوى وٱتقوا ٱلله ٱلذى إليه تحشرون` | Çapraz ح-ض-ر 'huzur' dışlandı. | Kural 14 tam uyumlu. Kural 14: Farsça 'duvar'/'düşman' -> öz Türkçe 'bölme'/'karşıt'. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`58:10`** | `أ-ذ-ن`, `أ-ل-ه`, `أ-م-ن`, `ح-ز-ن`, `ش-ط-ن`, `ش-ي-أ`, `ض-ر-ر`, `ل-ي-س`, `ن-ج-و`, `و-ك-ل`<br>Rasm: `إنما ٱلنجوى من ٱلشيطن ليحزن ٱلذين ءامنوا وليس بضارهم شيـا إلا بإذن ٱلله وعلى ٱلله فليتوكل ٱلمؤمنون` | 72:21 ve 64:13 ile birlik korundu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`58:11`** | `أ-ت-ي`, `أ-ل-ه`, `أ-م-ن`, `ج-ل-س`, `خ-ب-ر`, `د-ر-ج`, `ر-ف-ع`, `ع-ل-م`, `ع-م-ل`, `ف-س-ح`, `ق-و-ل`, `ن-ش-ز`<br>Rasm: `يأيها ٱلذين ءامنوا إذا قيل لكم تفسحوا فى ٱلمجلس فٱفسحوا يفسح ٱلله لكم وإذا قيل ٱنشزوا فٱنشزوا يرفع ٱلله ٱلذين ءامنوا منكم وٱلذين أوتوا ٱلعلم درجت وٱلله بما تعملون خبير` | Kural 14: 'ki' dışlandı. | Akıcı ve duru Arı Türkçe. |
| **`58:12`** | `أ-ل-ه`, `أ-م-ن`, `ب-ي-ن`, `خ-ي-ر`, `ر-ح-م`, `ر-س-ل`, `ص-د-ق`, `ط-ه-ر`, `غ-ف-ر`, `ق-د-م`, `ن-ج-و`, `و-ج-د`, `ي-د-ي`<br>Rasm: `يأيها ٱلذين ءامنوا إذا نجيتم ٱلرسول فقدموا بين يدى نجوىكم صدقة ذلك خير لكم وأطهر فإن لم تجدوا فإن ٱلله غفور رحيم` | Kural 14: 'vakit' dışlandı. | Duru Arı Türkçe. |
| **`58:13`** | `أ-ت-ي`, `أ-ل-ه`, `ب-ي-ن`, `ت-و-ب`, `خ-ب-ر`, `ر-س-ل`, `ز-ك-و`, `ش-ف-ق`, `ص-د-ق`, `ص-ل-و`, `ط-و-ع`, `ع-م-ل`, `ف-ع-ل`, `ق-د-م`, `ق-و-م`, `ن-ج-و`, `ي-د-ي`<br>Rasm: `ءأشفقتم أن تقدموا بين يدى نجوىكم صدقت فإذ لم تفعلوا وتاب ٱلله عليكم فأقيموا ٱلصلوة وءاتوا ٱلزكوة وأطيعوا ٱلله ورسوله وٱلله خبير بما تعملون` | Glossary kalıpları %100 korundu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`58:14`** | `أ-ل-ه`, `ح-ل-ف`, `ر-أ-ي`, `ع-ل-م`, `غ-ض-ب`, `ق-و-م`, `ك-ذ-ب`, `و-ل-ي`<br>Rasm: `ألم تر إلى ٱلذين تولوا قوما غضب ٱلله عليهم ما هم منكم ولا منهم ويحلفون على ٱلكذب وهم يعلمون` | 60:13 ile birlik korundu. | Yalın Arı Türkçe. Kural 14: Farsça 'dost' -> öz Türkçe 'koruyucu yakın / gönüldaş / dayanak'. |
| **`58:15`** | `أ-ل-ه`, `س-و-أ`, `ش-د-د`, `ع-د-د`, `ع-ذ-ب`, `ع-م-ل`, `ك-و-ن`<br>Rasm: `أعد ٱلله لهم عذابا شديدا إنهم ساء ما كانوا يعملون` | 65:10 ve 63:2 ile %100 ifade birliği. | Keskin Arı Türkçe. |
| **`58:16`** | `أ-خ-ذ`, `أ-ل-ه`, `ج-ن-ن`, `س-ب-ل`, `ص-د-د`, `ع-ذ-ب`, `ه-و-ن`, `ي-م-ن`<br>Rasm: `ٱتخذوا أيمنهم جنة فصدوا عن سبيل ٱلله فلهم عذاب مهين` | 63:2 ile %100 birlik. | Duru Arı Türkçe. |
| **`58:17`** | `أ-ل-ه`, `خ-ل-د`, `ش-ي-أ`, `ص-ح-ب`, `غ-ن-ي`, `م-و-ل`, `ن-و-ر`, `و-ل-د`<br>Rasm: `لن تغنى عنهم أمولهم ولا أولدهم من ٱلله شيـا أولئك أصحب ٱلنار هم فيها خلدون` | 66:10 ile birlik korundu. | Duru Arı Türkçe. |
| **`58:18`** | `أ-ل-ه`, `ب-ع-ث`, `ج-م-ع`, `ح-س-ب`, `ح-ل-ف`, `ش-ي-أ`, `ك-ذ-ب`, `ي-و-م`<br>Rasm: `يوم يبعثهم ٱلله جميعا فيحلفون له كما يحلفون لكم ويحسبون أنهم على شىء ألا إنهم هم ٱلكذبون` | Kural 13 & 14 tam uyumlu. | Keskin Arı Türkçe. |
| **`58:19`** | `أ-ل-ه`, `ح-ز-ب`, `ح-و-ذ`, `خ-س-ر`, `ذ-ك-ر`, `ش-ط-ن`, `ن-س-ي`<br>Rasm: `ٱستحوذ عليهم ٱلشيطن فأنسىهم ذكر ٱلله أولئك حزب ٱلشيطن ألا إن حزب ٱلشيطن هم ٱلخسرون` | 59:19 ن-س-ي ile kök bağı korundu. | Güçlü Arı Türkçe. |
| **`58:20`** | `أ-ل-ه`, `ح-د-د`, `ذ-ل-ل`, `ر-س-ل`<br>Rasm: `إن ٱلذين يحادون ٱلله ورسوله أولئك فى ٱلأذلين` | 58:5 ile birlik korundu. | Yalın Arı Türkçe. |
| **`58:21`** | `أ-ل-ه`, `ر-س-ل`, `ع-ز-ز`, `غ-ل-ب`, `ق-و-ي`, `ك-ت-ب`<br>Rasm: `كتب ٱلله لأغلبن أنا ورسلى إن ٱلله قوى عزيز` | Kararlı ve güçlü Arı Türkçe. | %100 Arı Türkçe. |
| **`58:22`** | `أ-ب-و`, `أ-خ-ر`, `أ-خ-و`, `أ-ل-ه`, `أ-م-ن`, `أ-ي-د`, `ب-ن-ي`, `ت-ح-ت`, `ج-ر-ي`, `ج-ن-ن`, `ح-د-د`, `ح-ز-ب`, `خ-ل-د`, `د-خ-ل`, `ر-س-ل`, `ر-ض-و`, `ر-و-ح`, `ع-ش-ر`, `ف-ل-ح`, `ق-ل-ب`, `ق-و-م`, `ك-ت-ب`, `ك-و-ن`, `ن-ه-ر`, `و-ج-د`, `و-د-د`, `ي-و-م`<br>Rasm: `لا تجد قوما يؤمنون بٱلله وٱليوم ٱلءاخر يوادون من حاد ٱلله ورسوله ولو كانوا ءاباءهم أو أبناءهم أو إخونهم أو عشيرتهم أولئك كتب فى قلوبهم ٱلإيمن وأيدهم بروح منه ويدخلهم جنت تجرى من تحتها ٱلأنهر خلدين فيها رضى ٱلله عنهم ورضوا عنه أولئك حزب ٱلله ألا إن حزب ٱلله هم ٱلمفلحون` | 58:19 ↔ 58:22 حِزْبُ ٱلشَّيْطَٰنِ ↔ حِزْبُ ٱللَّهِ kapanış simetrisi ve 98:8 birliği eksiksiz. | Görkemli ve kusursuz kapanış. [v1.1 bağımsız denetim revizyonu uygulandı.] |

---

## 59. Haşr Suresi (الحشر — `59:1`–`59:24`)
- **Kaynak:** `surahs/059_hasr.json` | **Ayet Sayısı:** `24` | **Benzersiz Kök:** `157` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`59:1-10`:** Yurtlarından sürülen yazılı yasa topluluğu, elde edilen varlığın yoksullara ve göç edenlere paylaşımı, yerli destekçilerin özverisi ve kin taşımama yakarışı
- **`59:11-17`:** İçi dışı ayrı ikiyüzlülerin boşa çıkan yardım sözleri, dağınık gönülleri ve insanı ortada bırakan ayartıcı örneği
- **`59:18-24`:** Yarın için öne gönderilene bakış, Allah'ı unutanların kendilerini unutması, dağa inen okuma derlemesi ve Allah'ın en güzel adları

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`59:1`** | `أ-ر-ض`, `أ-ل-ه`, `ح-ك-م`, `س-ب-ح`, `س-م-و`, `ع-ز-ز`<br>Rasm: `سبح لله ما فى ٱلسموت وما فى ٱلأرض وهو ٱلعزيز ٱلحكيم` | 61:1 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`59:2`** | `أ-ت-ي`, `أ-ل-ه`, `أ-م-ن`, `أ-ه-ل`, `أ-و-ل`, `ب-ص-ر`, `ب-ي-ت`, `ح-س-ب`, `ح-ش-ر`, `ح-ص-ن`, `ح-ي-ث`, `خ-ر-ب`, `خ-ر-ج`, `د-و-ر`, `ر-ع-ب`, `ظ-ن-ن`, `ع-ب-ر`, `ق-ذ-ف`, `ق-ل-ب`, `ك-ت-ب`, `ك-ف-ر`, `م-ن-ع`, `ي-د-ي`<br>Rasm: `هو ٱلذى أخرج ٱلذين كفروا من أهل ٱلكتب من ديرهم لأول ٱلحشر ما ظننتم أن يخرجوا وظنوا أنهم مانعتهم حصونهم من ٱلله فأتىهم ٱلله من حيث لم يحتسبوا وقذف فى قلوبهم ٱلرعب يخربون بيوتهم بأيديهم وأيدى ٱلمؤمنين فٱعتبروا يأولى ٱلأبصر` | 79:26 ع-ب-ر birliği korundu. | Güçlü anlatım. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`59:3`** | `أ-خ-ر`, `أ-ل-ه`, `ج-ل-و`, `د-ن-و`, `ع-ذ-ب`, `ك-ت-ب`, `ن-و-ر`<br>Rasm: `ولولا أن كتب ٱلله عليهم ٱلجلاء لعذبهم فى ٱلدنيا ولهم فى ٱلءاخرة عذاب ٱلنار` | 87:16 ile birlik korundu. | Duru Arı Türkçe. |
| **`59:4`** | `أ-ل-ه`, `ر-س-ل`, `ش-د-د`, `ش-ق-ق`, `ع-ق-ب`<br>Rasm: `ذلك بأنهم شاقوا ٱلله ورسوله ومن يشاق ٱلله فإن ٱلله شديد ٱلعقاب` | ش-ق-ق ve ع-ق-ب çekirdekleri eksiksiz. | Keskin Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`59:5`** | `أ-ذ-ن`, `أ-ص-ل`, `أ-ل-ه`, `ت-ر-ك`, `خ-ز-ي`, `ف-س-ق`, `ق-ط-ع`, `ق-و-م`, `ل-ي-ن`<br>Rasm: `ما قطعتم من لينة أو تركتموها قائمة على أصولها فبإذن ٱلله وليخزى ٱلفسقين` | أ-ص-ل burada gerçek kök anlamıyla ('kökleri') işlendi. | Duru Arı Türkçe. |
| **`59:6`** | `أ-ل-ه`, `خ-ي-ل`, `ر-س-ل`, `ر-ك-ب`, `س-ل-ط`, `ش-ي-أ`, `ف-ي-أ`, `ق-د-ر`, `ك-ل-ل`, `و-ج-ف`<br>Rasm: `وما أفاء ٱلله على رسوله منهم فما أوجفتم عليه من خيل ولا ركاب ولكن ٱلله يسلط رسله على من يشاء وٱلله على كل شىء قدير` | ف-ي-أ ve س-ل-ط çekirdekleri eksiksiz. | Akıcı Arı Türkçe. |
| **`59:7`** | `أ-ت-ي`, `أ-خ-ذ`, `أ-ل-ه`, `أ-ه-ل`, `ب-ن-ي`, `ب-ي-ن`, `د-و-ل`, `ر-س-ل`, `س-ب-ل`, `س-ك-ن`, `ش-د-د`, `ع-ق-ب`, `غ-ن-ي`, `ف-ي-أ`, `ق-ر-ب`, `ق-ر-ي`, `ك-و-ن`, `ن-ه-ي`, `و-ق-ي`, `ي-ت-م`<br>Rasm: `ما أفاء ٱلله على رسوله من أهل ٱلقرى فلله وللرسول ولذى ٱلقربى وٱليتمى وٱلمسكين وٱبن ٱلسبيل كى لا يكون دولة بين ٱلأغنياء منكم وما ءاتىكم ٱلرسول فخذوه وما نهىكم عنه فٱنتهوا وٱتقوا ٱلله إن ٱلله شديد ٱلعقاب` | Toplumsal paylaşım yasası berrak kuruldu. | Kural 13, 14 ve 15 tam uyumlu. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`59:8`** | `أ-ل-ه`, `ب-غ-ي`, `خ-ر-ج`, `د-و-ر`, `ر-س-ل`, `ر-ض-و`, `ص-د-ق`, `ف-ض-ل`, `ف-ق-ر`, `م-و-ل`, `ن-ص-ر`, `ه-ج-ر`<br>Rasm: `للفقراء ٱلمهجرين ٱلذين أخرجوا من ديرهم وأمولهم يبتغون فضلا من ٱلله ورضونا وينصرون ٱلله ورسوله أولئك هم ٱلصدقون` | Glossary v1.5 kalıpları eksiksiz. | Duru Arı Türkçe. |
| **`59:9`** | `أ-ت-ي`, `أ-ث-ر`, `أ-م-ن`, `ب-و-أ`, `ح-ب-ب`, `ح-و-ج`, `خ-ص-ص`, `د-و-ر`, `ش-ح-ح`, `ص-د-ر`, `ف-ل-ح`, `ق-ب-ل`, `ك-و-ن`, `ن-ف-س`, `ه-ج-ر`, `و-ج-د`, `و-ق-ي`<br>Rasm: `وٱلذين تبوءو ٱلدار وٱلإيمن من قبلهم يحبون من هاجر إليهم ولا يجدون فى صدورهم حاجة مما أوتوا ويؤثرون على أنفسهم ولو كان بهم خصاصة ومن يوق شح نفسه فأولئك هم ٱلمفلحون` | 64:16 ile %100 kapanış birliği. | Etkileyici ve duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`59:10`** | `أ-خ-و`, `أ-م-ن`, `ب-ع-د`, `ج-ع-ل`, `ج-ي-أ`, `ر-أ-ف`, `ر-ب-ب`, `ر-ح-م`, `س-ب-ق`, `غ-ف-ر`, `غ-ل-ل`, `ق-ل-ب`, `ق-و-ل`<br>Rasm: `وٱلذين جاءو من بعدهم يقولون ربنا ٱغفر لنا ولإخوننا ٱلذين سبقونا بٱلإيمن ولا تجعل فى قلوبنا غلا للذين ءامنوا ربنا إنك رءوف رحيم` | Kural 14: 'kin' dışlandı. | Duru, içten yakarış. Kural 14: Farsça 'duvar'/'düşman' -> öz Türkçe 'bölme'/'karşıt'. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`59:11`** | `أ-ب-د`, `أ-ح-د`, `أ-خ-و`, `أ-ل-ه`, `أ-ه-ل`, `خ-ر-ج`, `ر-أ-ي`, `ش-ه-د`, `ط-و-ع`, `ق-ت-ل`, `ق-و-ل`, `ك-ت-ب`, `ك-ذ-ب`, `ك-ف-ر`, `ن-ص-ر`, `ن-ف-ق`<br>Rasm: `ألم تر إلى ٱلذين نافقوا يقولون لإخونهم ٱلذين كفروا من أهل ٱلكتب لئن أخرجتم لنخرجن معكم ولا نطيع فيكم أحدا أبدا وإن قوتلتم لننصرنكم وٱلله يشهد إنهم لكذبون` | 63:1 ile birlik korundu. | Keskin Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`59:12`** | `خ-ر-ج`, `د-ب-ر`, `ق-ت-ل`, `ن-ص-ر`, `و-ل-ي`<br>Rasm: `لئن أخرجوا لا يخرجون معهم ولئن قوتلوا لا ينصرونهم ولئن نصروهم ليولن ٱلأدبر ثم لا ينصرون` | Üçlü şart-cevap akışı eksiksiz. | Canlı Arı Türkçe. |
| **`59:13`** | `أ-ل-ه`, `ر-ه-ب`, `ش-د-د`, `ص-د-ر`, `ف-ق-ه`, `ق-و-م`<br>Rasm: `لأنتم أشد رهبة فى صدورهم من ٱلله ذلك بأنهم قوم لا يفقهون` | 63:3 ile birlik korundu. | Duru Arı Türkçe. |
| **`59:14`** | `ب-أ-س`, `ب-ي-ن`, `ج-د-ر`, `ج-م-ع`, `ح-س-ب`, `ح-ص-ن`, `ش-ت-ت`, `ش-د-د`, `ع-ق-ل`, `ق-ت-ل`, `ق-ر-ي`, `ق-ل-ب`, `ق-و-م`, `و-ر-ي`<br>Rasm: `لا يقتلونكم جميعا إلا فى قرى محصنة أو من وراء جدر بأسهم بينهم شديد تحسبهم جميعا وقلوبهم شتى ذلك بأنهم قوم لا يعقلون` | Farsça 'parça' dışlandı -> 'darmadağınıktır'. | Kural 14 tam uyumlu. Kural 14: Farsça 'duvar'/'düşman' -> öz Türkçe 'bölme'/'karşıt'. |
| **`59:15`** | `أ-ل-م`, `أ-م-ر`, `ذ-و-ق`, `ع-ذ-ب`, `ق-ب-ل`, `ق-ر-ب`, `م-ث-ل`, `و-ب-ل`<br>Rasm: `كمثل ٱلذين من قبلهم قريبا ذاقوا وبال أمرهم ولهم عذاب أليم` | 64:5 ile birlik korundu. | Yalın Arı Türkçe. |
| **`59:16`** | `أ-ل-ه`, `أ-ن-س`, `ب-ر-أ`, `خ-و-ف`, `ر-ب-ب`, `ش-ط-ن`, `ع-ل-م`, `ق-و-ل`, `ك-ف-ر`, `م-ث-ل`<br>Rasm: `كمثل ٱلشيطن إذ قال للإنسن ٱكفر فلما كفر قال إنى برىء منك إنى أخاف ٱلله رب ٱلعلمين` | 1:2 ve Tabula Rasa tam uyumlu. | Duru Arı Türkçe. |
| **`59:17`** | `ج-ز-ي`, `خ-ل-د`, `ظ-ل-م`, `ع-ق-ب`, `ك-و-ن`, `ن-و-ر`<br>Rasm: `فكان عقبتهما أنهما فى ٱلنار خلدين فيها وذلك جزؤا ٱلظلمين` | Glossary v1.5 birliği korundu. | Keskin Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`59:18`** | `أ-ل-ه`, `أ-م-ن`, `خ-ب-ر`, `ع-م-ل`, `غ-د-و`, `ق-د-م`, `ن-ظ-ر`, `ن-ف-س`, `و-ق-ي`<br>Rasm: `يأيها ٱلذين ءامنوا ٱتقوا ٱلله ولتنظر نفس ما قدمت لغد وٱتقوا ٱلله إن ٱلله خبير بما تعملون` | Derin ve yalın çağrı. | Kural 14 tam uyumlu. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`59:19`** | `أ-ل-ه`, `ف-س-ق`, `ك-و-ن`, `ن-س-ي`, `ن-ف-س`<br>Rasm: `ولا تكونوا كٱلذين نسوا ٱلله فأنسىهم أنفسهم أولئك هم ٱلفسقون` | ن-س-ي karşılıklı yankısı korundu. | Güçlü Arı Türkçe. |
| **`59:20`** | `ج-ن-ن`, `س-و-ي`, `ص-ح-ب`, `ف-و-ز`, `ن-و-ر`<br>Rasm: `لا يستوى أصحب ٱلنار وأصحب ٱلجنة أصحب ٱلجنة هم ٱلفائزون` | Keskin Mesânî karşıtlığı eksiksiz. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`59:21`** | `أ-ل-ه`, `ج-ب-ل`, `خ-ش-ع`, `خ-ش-ي`, `ر-أ-ي`, `ص-د-ع`, `ض-ر-ب`, `ف-ك-ر`, `ق-ر-أ`, `م-ث-ل`, `ن-ز-ل`, `ن-و-س`<br>Rasm: `لو أنزلنا هذا ٱلقرءان على جبل لرأيته خشعا متصدعا من خشية ٱلله وتلك ٱلأمثل نضربها للناس لعلهم يتفكرون` | 86:12 ve Glossary birliği eksiksiz. | Görkemli ve duru Arı Türkçe. |
| **`59:22`** | `أ-ل-ه`, `ر-ح-م`, `ش-ه-د`, `ع-ل-م`, `غ-ي-ب`<br>Rasm: `هو ٱلله ٱلذى لا إله إلا هو علم ٱلغيب وٱلشهدة هو ٱلرحمن ٱلرحيم` | Glossary v1.5 sabit kalıpları %100 korundu. | Görkemli Arı Türkçe. |
| **`59:23`** | `أ-ل-ه`, `أ-م-ن`, `ج-ب-ر`, `س-ب-ح`, `س-ل-م`, `ش-ر-ك`, `ع-ز-ز`, `ق-د-س`, `ك-ب-ر`, `م-ل-ك`, `ه-م-ن`<br>Rasm: `هو ٱلله ٱلذى لا إله إلا هو ٱلملك ٱلقدوس ٱلسلم ٱلمؤمن ٱلمهيمن ٱلعزيز ٱلجبار ٱلمتكبر سبحن ٱلله عما يشركون` | Tüm sekiz ad Tabula Rasa ve Tek Çekirdek ile eksiksiz kuruldu. | Görkemli, duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`59:24`** | `أ-ر-ض`, `أ-ل-ه`, `ب-ر-أ`, `ح-س-ن`, `ح-ك-م`, `خ-ل-ق`, `س-ب-ح`, `س-م-و`, `ص-و-ر`, `ع-ز-ز`<br>Rasm: `هو ٱلله ٱلخلق ٱلبارئ ٱلمصور له ٱلأسماء ٱلحسنى يسبح له ما فى ٱلسموت وٱلأرض وهو ٱلعزيز ٱلحكيم` | خ-ل-ق ↔ ب-ر-أ ↔ ص-و-ر Furûk üçlüsü eksiksiz. | Görkemli ve kusursuz kapanış. [v1.1 bağımsız denetim revizyonu uygulandı.] |

---

## 60. Mümtehine Suresi (الممتحنة — `60:1`–`60:13`)
- **Kaynak:** `surahs/060_mumtehine.json` | **Ayet Sayısı:** `13` | **Benzersiz Kök:** `107` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`60:1-6`:** Düşmanlık edip yurtlarından çıkaranlarla gizli dostluk kurmama uyarısı ve İbrâhîm ile yanındakilerin güzel örnek duruşu
- **`60:7-9`:** Toplumsal ilişkide ölçülü denge ilkesi: savaşmayanlara iyilik ve dengeyle davranma, savaşanlarla dostluk kurmama
- **`60:10-13`:** Göç eden güven sahibi kadınların sınanması, karşılıklı harcama dengesi ve kadınların altı ilkeli bağlılık sözü

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`60:1`** | `أ-خ-ذ`, `أ-ل-ه`, `أ-م-ن`, `ب-غ-ي`, `ج-ه-د`, `ج-ي-أ`, `ح-ق-ق`, `خ-ر-ج`, `خ-ف-ي`, `ر-ب-ب`, `ر-س-ل`, `ر-ض-و`, `س-ب-ل`, `س-ر-ر`, `س-و-ي`, `ض-ل-ل`, `ع-د-و`, `ع-ل-م`, `ع-ل-ن`, `ف-ع-ل`, `ك-ف-ر`, `ك-و-ن`, `ل-ق-ي`, `و-د-د`, `و-ل-ي`<br>Rasm: `يأيها ٱلذين ءامنوا لا تتخذوا عدوى وعدوكم أولياء تلقون إليهم بٱلمودة وقد كفروا بما جاءكم من ٱلحق يخرجون ٱلرسول وإياكم أن تؤمنوا بٱلله ربكم إن كنتم خرجتم جهدا فى سبيلى وٱبتغاء مرضاتى تسرون إليهم بٱلمودة وأنا أعلم بما أخفيتم وما أعلنتم ومن يفعله منكم فقد ضل سواء ٱلسبيل` | Uzun açılış ayetinin tüm şart ve kök bağları eksiksiz. | Duru, akıcı Arı Türkçe. Kural 14: Farsça 'dost' -> öz Türkçe 'koruyucu yakın / gönüldaş / dayanak'. Kural 14: Farsça 'duvar'/'düşman' -> öz Türkçe 'bölme'/'karşıt'. |
| **`60:2`** | `ب-س-ط`, `ث-ق-ف`, `س-و-أ`, `ع-د-و`, `ك-ف-ر`, `ك-و-ن`, `ل-س-ن`, `و-د-د`, `ي-د-ي`<br>Rasm: `إن يثقفوكم يكونوا لكم أعداء ويبسطوا إليكم أيديهم وألسنتهم بٱلسوء وودوا لو تكفرون` | ث-ق-ف çekirdeği eksiksiz. | Keskin Arı Türkçe. Kural 14: Farsça 'duvar'/'düşman' -> öz Türkçe 'bölme'/'karşıt'. |
| **`60:3`** | `أ-ل-ه`, `ب-ص-ر`, `ب-ي-ن`, `ر-ح-م`, `ع-م-ل`, `ف-ص-ل`, `ق-و-م`, `ن-ف-ع`, `و-ل-د`, `ي-و-م`<br>Rasm: `لن تنفعكم أرحامكم ولا أولدكم يوم ٱلقيمة يفصل بينكم وٱلله بما تعملون بصير` | ر-ح-م akrabalık dalı korundu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`60:4`** | `أ-ب-د`, `أ-ب-و`, `أ-س-و`, `أ-ل-ه`, `أ-م-ن`, `ب-د-و`, `ب-ر-أ`, `ب-غ-ض`, `ب-ي-ن`, `ح-س-ن`, `د-و-ن`, `ر-ب-ب`, `ش-ي-أ`, `ص-ي-ر`, `ع-ب-د`, `ع-د-و`, `غ-ف-ر`, `ق-و-ل`, `ق-و-م`, `ك-ف-ر`, `ك-و-ن`, `م-ل-ك`, `ن-و-ب`, `و-ح-د`, `و-ك-ل`<br>Rasm: `قد كانت لكم أسوة حسنة فى إبرهيم وٱلذين معه إذ قالوا لقومهم إنا برءؤا منكم ومما تعبدون من دون ٱلله كفرنا بكم وبدا بيننا وبينكم ٱلعدوة وٱلبغضاء أبدا حتى تؤمنوا بٱلله وحده إلا قول إبرهيم لأبيه لأستغفرن لك وما أملك لك من ٱلله من شىء ربنا عليك توكلنا وإليك أنبنا وإليك ٱلمصير` | İstisna ve yakarış bölümleri parantezsiz tireyle berrak kuruldu. | Kural 13, 14 ve 15 tam uyumlu. Kural 14: Farsça 'duvar'/'düşman' -> öz Türkçe 'bölme'/'karşıt'. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`60:5`** | `ج-ع-ل`, `ح-ك-م`, `ر-ب-ب`, `ع-ز-ز`, `غ-ف-ر`, `ف-ت-ن`, `ك-ف-ر`<br>Rasm: `ربنا لا تجعلنا فتنة للذين كفروا وٱغفر لنا ربنا إنك أنت ٱلعزيز ٱلحكيم` | Tabula Rasa ('fitne' dışlandı) tam uyumlu. | İçten ve duru yakarış. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`60:6`** | `أ-خ-ر`, `أ-س-و`, `أ-ل-ه`, `ح-س-ن`, `ح-م-د`, `ر-ج-و`, `غ-ن-ي`, `ك-و-ن`, `و-ل-ي`, `ي-و-م`<br>Rasm: `لقد كان لكم فيهم أسوة حسنة لمن كان يرجوا ٱلله وٱليوم ٱلءاخر ومن يتول فإن ٱلله هو ٱلغنى ٱلحميد` | 64:6 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`60:7`** | `أ-ل-ه`, `ب-ي-ن`, `ج-ع-ل`, `ر-ح-م`, `ع-د-و`, `ع-س-ي`, `غ-ف-ر`, `ق-د-ر`, `و-د-د`<br>Rasm: `عسى ٱلله أن يجعل بينكم وبين ٱلذين عاديتم منهم مودة وٱلله قدير وٱلله غفور رحيم` | 60:1 و-د-د ile kök yankısı kuruldu. | Umutlu ve duru Arı Türkçe. Kural 14: Farsça 'duvar'/'düşman' -> öz Türkçe 'bölme'/'karşıt'. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`60:8`** | `أ-ل-ه`, `ب-ر-ر`, `ح-ب-ب`, `خ-ر-ج`, `د-و-ر`, `د-ي-ن`, `ق-ت-ل`, `ق-س-ط`, `ن-ه-ي`<br>Rasm: `لا ينهىكم ٱلله عن ٱلذين لم يقتلوكم فى ٱلدين ولم يخرجوكم من ديركم أن تبروهم وتقسطوا إليهم إن ٱلله يحب ٱلمقسطين` | Evrensel barış ve denge ayeti %100 Arı Türkçe kuruldu. | Kural 14 tam uyumlu. |
| **`60:9`** | `أ-ل-ه`, `خ-ر-ج`, `د-و-ر`, `د-ي-ن`, `ظ-ل-م`, `ظ-ه-ر`, `ق-ت-ل`, `ن-ه-ي`, `و-ل-ي`<br>Rasm: `إنما ينهىكم ٱلله عن ٱلذين قتلوكم فى ٱلدين وأخرجوكم من ديركم وظهروا على إخراجكم أن تولوهم ومن يتولهم فأولئك هم ٱلظلمون` | 60:8 ile birebir hukuki denge korundu. | Keskin Arı Türkçe. Kural 14: Farsça 'dost' -> öz Türkçe 'koruyucu yakın / gönüldaş / dayanak'. |
| **`60:10`** | `أ-ت-ي`, `أ-ج-ر`, `أ-ل-ه`, `أ-م-ن`, `ب-ي-ن`, `ج-ن-ح`, `ج-ي-أ`, `ح-ك-م`, `ح-ل-ل`, `ر-ج-ع`, `س-أ-ل`, `ع-ص-م`, `ع-ل-م`, `ك-ف-ر`, `م-ح-ن`, `م-س-ك`, `ن-ف-ق`, `ن-ك-ح`, `ه-ج-ر`<br>Rasm: `يأيها ٱلذين ءامنوا إذا جاءكم ٱلمؤمنت مهجرت فٱمتحنوهن ٱلله أعلم بإيمنهن فإن علمتموهن مؤمنت فلا ترجعوهن إلى ٱلكفار لا هن حل لهم ولا هم يحلون لهن وءاتوهم ما أنفقوا ولا جناح عليكم أن تنكحوهن إذا ءاتيتموهن أجورهن ولا تمسكوا بعصم ٱلكوافر وسـلوا ما أنفقتم وليسـلوا ما أنفقوا ذلكم حكم ٱلله يحكم بينكم وٱلله عليم حكيم` | Tüm hukuki denge kuralları Tabula Rasa ile eksiksiz işlendi. | Kural 13, 14 ve 15 tam uyumlu. |
| **`60:11`** | `أ-ت-ي`, `أ-ل-ه`, `أ-م-ن`, `ذ-ه-ب`, `ز-و-ج`, `ش-ي-أ`, `ع-ق-ب`, `ف-و-ت`, `ك-ف-ر`, `م-ث-ل`, `ن-ف-ق`, `و-ق-ي`<br>Rasm: `وإن فاتكم شىء من أزوجكم إلى ٱلكفار فعاقبتم فـاتوا ٱلذين ذهبت أزوجهم مثل ما أنفقوا وٱتقوا ٱلله ٱلذى أنتم به مؤمنون` | 60:10 devamı eksiksiz. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`60:12`** | `أ-ت-ي`, `أ-ل-ه`, `أ-م-ن`, `ب-ه-ت`, `ب-ي-ع`, `ب-ي-ن`, `ج-ي-أ`, `ر-ج-ل`, `ر-ح-م`, `ز-ن-ي`, `س-ر-ق`, `ش-ر-ك`, `ش-ي-أ`, `ع-ر-ف`, `ع-ص-ي`, `غ-ف-ر`, `ف-ر-ي`, `ق-ت-ل`, `ن-ب-أ`, `و-ل-د`, `ي-د-ي`<br>Rasm: `يأيها ٱلنبى إذا جاءك ٱلمؤمنت يبايعنك على أن لا يشركن بٱلله شيـا ولا يسرقن ولا يزنين ولا يقتلن أولدهن ولا يأتين ببهتن يفترينه بين أيديهن وأرجلهن ولا يعصينك فى معروف فبايعهن وٱستغفر لهن ٱلله إن ٱلله غفور رحيم` | Altı ilkeli sözleşme berrak ve Arı Türkçeyle kuruldu. | Kural 13, 14 ve 15 tam uyumlu. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`60:13`** | `أ-خ-ر`, `أ-ل-ه`, `أ-م-ن`, `ص-ح-ب`, `غ-ض-ب`, `ق-ب-ر`, `ق-و-م`, `ك-ف-ر`, `و-ل-ي`, `ي-أ-س`<br>Rasm: `يأيها ٱلذين ءامنوا لا تتولوا قوما غضب ٱلله عليهم قد يئسوا من ٱلءاخرة كما يئس ٱلكفار من أصحب ٱلقبور` | 1:7 ile birlik korundu. | Vurucu kapanış. Kural 14: Farsça 'dost' -> öz Türkçe 'koruyucu yakın / gönüldaş / dayanak'. |

---

## 61. Saf Suresi (الصف — `61:1`–`61:14`)
- **Kaynak:** `surahs/061_saf.json` | **Ayet Sayısı:** `14` | **Benzersiz Kök:** `81` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`61:1-4`:** Göklerde ve yerdeki her varlığın Allah'ı arındırması, söz-eylem tutarsızlığına büyük öfke ve kenetlenmiş yapı gibi saf tutuş
- **`61:5-9`:** Mûsâ ve Meryem oğlu Îsâ'nın çağrıları, Ahmed duyurusu ve Allah'ın berrak aydınlığını bütünleme sözü
- **`61:10-14`:** Acı sıkıntıdan kurtaran kazançlı alışveriş, varlık ve canla uğraş ve Îsâ'nın arınmış dostları gibi Allah'ın yardımcıları olma çağrısı

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`61:1`** | `أ-ر-ض`, `أ-ل-ه`, `ح-ك-م`, `س-ب-ح`, `س-م-و`, `ع-ز-ز`<br>Rasm: `سبح لله ما فى ٱلسموت وما فى ٱلأرض وهو ٱلعزيز ٱلحكيم` | 62:1/64:1 ile uyumlu açılış. | Duru Arı Türkçe. |
| **`61:2`** | `أ-م-ن`, `ف-ع-ل`, `ق-و-ل`<br>Rasm: `يأيها ٱلذين ءامنوا لم تقولون ما لا تفعلون` | Yalın ve doğrudan uyarı. | %100 Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`61:3`** | `أ-ل-ه`, `ع-ن-د`, `ف-ع-ل`, `ق-و-ل`, `ك-ب-ر`, `م-ق-ت`<br>Rasm: `كبر مقتا عند ٱلله أن تقولوا ما لا تفعلون` | م-ق-ت çekirdeği eksiksiz. | Keskin Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`61:4`** | `أ-ل-ه`, `ب-ن-ي`, `ح-ب-ب`, `ر-ص-ص`, `س-ب-ل`, `ص-ف-ف`, `ق-ت-ل`<br>Rasm: `إن ٱلله يحب ٱلذين يقتلون فى سبيله صفا كأنهم بنين مرصوص` | ر-ص-ص somut çekirdeği eksiksiz. | Kural 14 tam uyumlu. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`61:5`** | `أ-ذ-ي`, `أ-ل-ه`, `ر-س-ل`, `ز-ي-غ`, `ع-ل-م`, `ف-س-ق`, `ق-ل-ب`, `ق-و-ل`, `ق-و-م`, `ه-د-ي`<br>Rasm: `وإذ قال موسى لقومه يقوم لم تؤذوننى وقد تعلمون أنى رسول ٱلله إليكم فلما زاغوا أزاغ ٱلله قلوبهم وٱلله لا يهدى ٱلقوم ٱلفسقين` | ز-ي-غ çift yankısı ('kaydırdı') korundu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`61:6`** | `أ-ت-ي`, `أ-ل-ه`, `ب-ش-ر`, `ب-ع-د`, `ب-ن-ي`, `ب-ي-ن`, `ج-ي-أ`, `ر-س-ل`, `س-ح-ر`, `س-م-و`, `ص-د-ق`, `ق-و-ل`, `ي-د-ي`<br>Rasm: `وإذ قال عيسى ٱبن مريم يبنى إسرءيل إنى رسول ٱلله إليكم مصدقا لما بين يدى من ٱلتورىة ومبشرا برسول يأتى من بعدى ٱسمه أحمد فلما جاءهم بٱلبينت قالوا هذا سحر مبين` | ب-ش-ر ve س-ح-ر birliği korundu. | Duru Arı Türkçe. |
| **`61:7`** | `أ-ل-ه`, `د-ع-و`, `س-ل-م`, `ظ-ل-م`, `ف-ر-ي`, `ق-و-م`, `ك-ذ-ب`, `ه-د-ي`<br>Rasm: `ومن أظلم ممن ٱفترى على ٱلله ٱلكذب وهو يدعى إلى ٱلإسلم وٱلله لا يهدى ٱلقوم ٱلظلمين` | 72:14 v1.1 ile %100 ifade birliği. | Kural 14 tam uyumlu. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`61:8`** | `أ-ل-ه`, `ت-م-م`, `ر-و-د`, `ط-ف-أ`, `ف-و-ه`, `ك-ر-ه`, `ك-ف-ر`, `ن-و-ر`<br>Rasm: `يريدون ليطفـوا نور ٱلله بأفوههم وٱلله متم نوره ولو كره ٱلكفرون` | 66:8 ile birlik korundu. | Güçlü Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`61:9`** | `ح-ق-ق`, `د-ي-ن`, `ر-س-ل`, `ش-ر-ك`, `ظ-ه-ر`, `ك-ر-ه`, `ك-ل-ل`, `ه-د-ي`<br>Rasm: `هو ٱلذى أرسل رسوله بٱلهدى ودين ٱلحق ليظهره على ٱلدين كله ولو كره ٱلمشركون` | Tabula Rasa ('din' dışlandı) tam uyumlu. | Duru Arı Türkçe. [v1.1 bağımsız denetim revizyonu uygulandı.] |
| **`61:10`** | `أ-ل-م`, `أ-م-ن`, `ت-ج-ر`, `د-ل-ل`, `ع-ذ-ب`, `ن-ج-و`<br>Rasm: `يأيها ٱلذين ءامنوا هل أدلكم على تجرة تنجيكم من عذاب أليم` | 62:11 ile birlik korundu. | Akıcı soru. |
| **`61:11`** | `أ-ل-ه`, `أ-م-ن`, `ج-ه-د`, `خ-ي-ر`, `ر-س-ل`, `س-ب-ل`, `ع-ل-م`, `ك-و-ن`, `م-و-ل`, `ن-ف-س`<br>Rasm: `تؤمنون بٱلله ورسوله وتجهدون فى سبيل ٱلله بأمولكم وأنفسكم ذلكم خير لكم إن كنتم تعلمون` | 66:9 ve 62:9 ile birlik korundu. | Duru Arı Türkçe. |
| **`61:12`** | `ت-ح-ت`, `ج-ر-ي`, `ج-ن-ن`, `د-خ-ل`, `ذ-ن-ب`, `س-ك-ن`, `ط-ي-ب`, `ع-ظ-م`, `غ-ف-ر`, `ف-و-ز`, `ن-ه-ر`<br>Rasm: `يغفر لكم ذنوبكم ويدخلكم جنت تجرى من تحتها ٱلأنهر ومسكن طيبة فى جنت عدن ذلك ٱلفوز ٱلعظيم` | 98:8 ve 64:9 ile %100 birlik. | Duru Arı Türkçe. |
| **`61:13`** | `أ-خ-ر`, `أ-ل-ه`, `أ-م-ن`, `ب-ش-ر`, `ح-ب-ب`, `ف-ت-ح`, `ق-ر-ب`, `ن-ص-ر`<br>Rasm: `وأخرى تحبونها نصر من ٱلله وفتح قريب وبشر ٱلمؤمنين` | 110:1 ile kök birliği korundu. | Canlı Arı Türkçe. |
| **`61:14`** | `أ-ل-ه`, `أ-م-ن`, `أ-ي-د`, `ب-ن-ي`, `ح-و-ر`, `ص-ب-ح`, `ط-و-ف`, `ظ-ه-ر`, `ع-د-و`, `ق-و-ل`, `ك-ف-ر`, `ك-و-ن`, `ن-ص-ر`<br>Rasm: `يأيها ٱلذين ءامنوا كونوا أنصار ٱلله كما قال عيسى ٱبن مريم للحوارين من أنصارى إلى ٱلله قال ٱلحواريون نحن أنصار ٱلله فـامنت طائفة من بنى إسرءيل وكفرت طائفة فأيدنا ٱلذين ءامنوا على عدوهم فأصبحوا ظهرين` | Kural 14 tam uyumlu. | Güçlü kapanış. Kural 14: Farsça 'dost' -> öz Türkçe 'koruyucu yakın / gönüldaş / dayanak'. Kural 14: Farsça 'duvar'/'düşman' -> öz Türkçe 'bölme'/'karşıt'. [v1.1 bağımsız denetim revizyonu uygulandı.] |

---

## 62. Cum'a Suresi (الجمعة — `62:1`–`62:11`)
- **Kaynak:** `surahs/062_cuma.json` | **Ayet Sayısı:** `11` | **Benzersiz Kök:** `76` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`62:1-4`:** Göklerde ve yerdeki her şeyin Allah'ı arındırması ve ana topluluk içinden arındırıp yasa öğreten elçinin gönderilişi
- **`62:5-8`:** Tevrat'ı yüklenip taşımayanların kitap yüklü eşek benzetmesi, Yahudilere ölüm meydan okuması ve kaçınılmaz ölüm
- **`62:9-11`:** Toplanma gününde yöneliş bağına çağrı, alışverişi bırakıp Allah'ı anış, ardından yeryüzüne yayılış ve Allah katındakinin oyun ile alım satımdan üstünlüğü

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`62:1`** | `أ-ر-ض`, `أ-ل-ه`, `ح-ك-م`, `س-ب-ح`, `س-م-و`, `ع-ز-ز`, `ق-د-س`, `م-ل-ك`<br>Rasm: `يسبح لله ما فى ٱلسموت وما فى ٱلأرض ٱلملك ٱلقدوس ٱلعزيز ٱلحكيم` | 64:1 ile uyumlu görkemli açılış. | Duru Arı Türkçe. v1.1: س-ب-ح ↔ ق-د-س Furûk ayrımı ve belirtme adlacı ('güçlü olanı') düzeltildi. |
| **`62:2`** | `أ-م-م`, `أ-ي-ي`, `ب-ع-ث`, `ب-ي-ن`, `ت-ل-و`, `ح-ك-م`, `ر-س-ل`, `ز-ك-و`, `ض-ل-ل`, `ع-ل-م`, `ق-ب-ل`, `ك-ت-ب`, `ك-و-ن`<br>Rasm: `هو ٱلذى بعث فى ٱلأمين رسولا منهم يتلوا عليهم ءايته ويزكيهم ويعلمهم ٱلكتب وٱلحكمة وإن كانوا من قبل لفى ضلل مبين` | Kural 14: 'hikmet' dışlandı; dörtlü elçi işlevi eksiksiz. | Duru Arı Türkçe. v1.1: ٱلْأُمِّيِّۦنَ tefsir genişlemesi sadeleştirildi. |
| **`62:3`** | `أ-خ-ر`, `ح-ك-م`, `ع-ز-ز`, `ل-ح-ق`<br>Rasm: `وءاخرين منهم لما يلحقوا بهم وهو ٱلعزيز ٱلحكيم` | Kural 14 tam uyumlu. | Yalın Arı Türkçe. v1.1: Zamir öbek açıklığı düzeltildi. |
| **`62:4`** | `أ-ت-ي`, `أ-ل-ه`, `ش-ي-أ`, `ع-ظ-م`, `ف-ض-ل`<br>Rasm: `ذلك فضل ٱلله يؤتيه من يشاء وٱلله ذو ٱلفضل ٱلعظيم` | Kural 14 tam uyumlu. | Duru Arı Türkçe. |
| **`62:5`** | `أ-ل-ه`, `أ-ي-ي`, `ب-أ-س`, `ح-م-ر`, `ح-م-ل`, `س-ف-ر`, `ظ-ل-م`, `ق-و-م`, `ك-ذ-ب`, `م-ث-ل`, `ه-د-ي`<br>Rasm: `مثل ٱلذين حملوا ٱلتورىة ثم لم يحملوها كمثل ٱلحمار يحمل أسفارا بئس مثل ٱلقوم ٱلذين كذبوا بـايت ٱلله وٱلله لا يهدى ٱلقوم ٱلظلمين` | ح-م-ل, س-ف-ر ve ظ-ل-م eksiksiz. | Kural 14: Arapça 'cilt' dışlandı -> 'yazılı tomarlar'. Kural 14: Çapraz 'hâl' (ح-و-ل) dışlandı. v1.1: Yunanca 'tomar' -> 'yazılı belge'; ثُمَّ ('sonra') geri kazandırıldı ve ek 'için' kaldırıldı. |
| **`62:6`** | `أ-ل-ه`, `د-و-ن`, `ز-ع-م`, `ص-د-ق`, `ق-و-ل`, `ك-و-ن`, `م-ن-ي`, `م-و-ت`, `ن-و-س`, `ه-و-د`, `و-ل-ي`<br>Rasm: `قل يأيها ٱلذين هادوا إن زعمتم أنكم أولياء لله من دون ٱلناس فتمنوا ٱلموت إن كنتم صدقين` | ز-ع-م ve و-ل-ي eksiksiz. | Keskin Arı Türkçe. Kural 14: Farsça 'dost' -> öz Türkçe 'koruyucu yakın / gönüldaş / dayanak'. v1.1: Farsça 'dost' -> 'yoldaş'; ek 'haydi' -> 'öyleyse'. |
| **`62:7`** | `أ-ب-د`, `أ-ل-ه`, `ظ-ل-م`, `ع-ل-م`, `ق-د-م`, `م-ن-ي`, `ي-د-ي`<br>Rasm: `ولا يتمنونه أبدا بما قدمت أيديهم وٱلله عليم بٱلظلمين` | 78:40 ile birlik korundu. | Yalın Arı Türkçe. v1.1: عَلِيم ('kesin ve eksiksiz bilen') خَبِير ('derinlemesine bilen') alanından ayrıldı. |
| **`62:8`** | `ر-د-د`, `ش-ه-د`, `ع-ل-م`, `ع-م-ل`, `غ-ي-ب`, `ف-ر-ر`, `ق-و-ل`, `ك-و-ن`, `ل-ق-ي`, `م-و-ت`, `ن-ب-أ`<br>Rasm: `قل إن ٱلموت ٱلذى تفرون منه فإنه ملقيكم ثم تردون إلى علم ٱلغيب وٱلشهدة فينبئكم بما كنتم تعملون` | 64:18 ve 75:13 ile %100 birlik. | Duru Arı Türkçe. |
| **`62:9`** | `أ-ل-ه`, `أ-م-ن`, `ب-ي-ع`, `ج-م-ع`, `خ-ي-ر`, `ذ-ك-ر`, `س-ع-ي`, `ص-ل-و`, `ع-ل-م`, `ك-و-ن`, `ن-د-و`, `و-ذ-ر`, `ي-و-م`<br>Rasm: `يأيها ٱلذين ءامنوا إذا نودى للصلوة من يوم ٱلجمعة فٱسعوا إلى ذكر ٱلله وذروا ٱلبيع ذلكم خير لكم إن كنتم تعلمون` | Tabula Rasa ('namaz' dışlandı) ve Arı Türkçe tam uyumlu. | Duru Arı Türkçe. |
| **`62:10`** | `أ-ر-ض`, `أ-ل-ه`, `ب-غ-ي`, `ذ-ك-ر`, `ص-ل-و`, `ف-ض-ل`, `ف-ل-ح`, `ق-ض-ي`, `ك-ث-ر`, `ن-ش-ر`<br>Rasm: `فإذا قضيت ٱلصلوة فٱنتشروا فى ٱلأرض وٱبتغوا من فضل ٱلله وٱذكروا ٱلله كثيرا لعلكم تفلحون` | ق-ض-ي ve ف-ل-ح çekirdekleri eksiksiz. | Kural 14: 'tamam' dışlandı; %100 Arı Türkçe. |
| **`62:11`** | `أ-ل-ه`, `ت-ج-ر`, `ت-ر-ك`, `خ-ي-ر`, `ر-أ-ي`, `ر-ز-ق`, `ع-ن-د`, `ف-ض-ض`, `ق-و-ل`, `ق-و-م`, `ل-ه-و`<br>Rasm: `وإذا رأوا تجرة أو لهوا ٱنفضوا إليها وتركوك قائما قل ما عند ٱلله خير من ٱللهو ومن ٱلتجرة وٱلله خير ٱلرزقين` | Kural 14: 'ticaret' dışlandı. | Duru ve güçlü kapanış. |

---

## 63. Münâfikûn Suresi (المنافقون — `63:1`–`63:11`)
- **Kaynak:** `surahs/063_munafikun.json` | **Ayet Sayısı:** `11` | **Benzersiz Kök:** `73` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`63:1-8`:** İçi dışı ayrı ikiyüzlülerin yalancı tanıklığı, antlarını kalkan edinişleri, yaslanmış kütükler gibi içi boş duruşları ve Medine'ye dönünce üstünlük kuruntuları
- **`63:9-11`:** Sağlam güvene erenlere varlık ve çocuklarla oyalanmama, ölüm gelmeden önce paylaşım yapma ve belirlenen sürenin ertelenmeyeceği uyarısı

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`63:1`** | `أ-ل-ه`, `ج-ي-أ`, `ر-س-ل`, `ش-ه-د`, `ع-ل-م`, `ق-و-ل`, `ك-ذ-ب`, `ن-ف-ق`<br>Rasm: `إذا جاءك ٱلمنفقون قالوا نشهد إنك لرسول ٱلله وٱلله يعلم إنك لرسوله وٱلله يشهد إن ٱلمنفقين لكذبون` | Tabula Rasa ('münafık' dışlandı) tam uyumlu. | Keskin ve duru Arı Türkçe. |
| **`63:2`** | `أ-خ-ذ`, `أ-ل-ه`, `ج-ن-ن`, `س-ب-ل`, `س-و-أ`, `ص-د-د`, `ع-م-ل`, `ك-و-ن`, `ي-م-ن`<br>Rasm: `ٱتخذوا أيمنهم جنة فصدوا عن سبيل ٱلله إنهم ساء ما كانوا يعملون` | جُنَّةً kalkan çekirdeği eksiksiz. | Kural 14: 'kadar' ve 'yemin' dışlandı; %100 Arı Türkçe. |
| **`63:3`** | `أ-م-ن`, `ط-ب-ع`, `ف-ق-ه`, `ق-ل-ب`, `ك-ف-ر`<br>Rasm: `ذلك بأنهم ءامنوا ثم كفروا فطبع على قلوبهم فهم لا يفقهون` | ط-ب-ع ve ف-ق-ه çekirdekleri eksiksiz. | Duru Arı Türkçe. |
| **`63:4`** | `أ-ف-ك`, `أ-ل-ه`, `أ-ن-ي`, `ج-س-م`, `ح-ذ-ر`, `ح-س-ب`, `خ-ش-ب`, `ر-أ-ي`, `س-م-ع`, `س-ن-د`, `ص-ي-ح`, `ع-ج-ب`, `ع-د-و`, `ق-ت-ل`, `ق-و-ل`, `ك-ل-ل`<br>Rasm: `وإذا رأيتهم تعجبك أجسامهم وإن يقولوا تسمع لقولهم كأنهم خشب مسندة يحسبون كل صيحة عليهم هم ٱلعدو فٱحذرهم قتلهم ٱلله أنى يؤفكون` | Tüm imgeler ve 63:4 uyarısı eksiksiz. | Kural 14: 'hoş', 'aleyh', 'asıl' dışlandı; %100 Arı Türkçe. v1.1: Farsça 'duvar' ve 'düşman' dışlandı -> 'yaslandırılmış kütükler', 'baş karşıt'; 'onlara karşı' düzeltildi. |
| **`63:5`** | `أ-ل-ه`, `ر-أ-س`, `ر-أ-ي`, `ر-س-ل`, `ص-د-د`, `ع-ل-و`, `غ-ف-ر`, `ق-و-ل`, `ك-ب-ر`, `ل-و-ي`<br>Rasm: `وإذا قيل لهم تعالوا يستغفر لكم رسول ٱلله لووا رءوسهم ورأيتهم يصدون وهم مستكبرون` | ل-و-ي somut çekirdeği eksiksiz. | Canlı Arı Türkçe. v1.1: Geçişsiz يَصُدُّونَ ('geri dururken') düzeltildi. |
| **`63:6`** | `أ-ل-ه`, `س-و-ي`, `غ-ف-ر`, `ف-س-ق`, `ق-و-م`, `ه-د-ي`<br>Rasm: `سواء عليهم أستغفرت لهم أم لم تستغفر لهم لن يغفر ٱلله لهم إن ٱلله لا يهدى ٱلقوم ٱلفسقين` | ف-س-ق fiziksel çekirdeği korundu. | Güçlü Arı Türkçe. |
| **`63:7`** | `أ-ر-ض`, `أ-ل-ه`, `خ-ز-ن`, `ر-س-ل`, `س-م-و`, `ع-ن-د`, `ف-ض-ض`, `ف-ق-ه`, `ق-و-ل`, `ن-ف-ق`<br>Rasm: `هم ٱلذين يقولون لا تنفقوا على من عند رسول ٱلله حتى ينفضوا ولله خزائن ٱلسموت وٱلأرض ولكن ٱلمنفقين لا يفقهون` | خ-ز-ن ve ف-ق-ه çekirdekleri eksiksiz. | Kural 14: 'hazine' ve 'depo' dışlandı; %100 Arı Türkçe. v1.1: Fazladan 'bütün' kaldırıldı. |
| **`63:8`** | `أ-ل-ه`, `أ-م-ن`, `خ-ر-ج`, `ذ-ل-ل`, `ر-ج-ع`, `ر-س-ل`, `ع-ز-ز`, `ع-ل-م`, `ق-و-ل`, `م-د-ن`, `ن-ف-ق`<br>Rasm: `يقولون لئن رجعنا إلى ٱلمدينة ليخرجن ٱلأعز منها ٱلأذل ولله ٱلعزة ولرسوله وللمؤمنين ولكن ٱلمنفقين لا يعلمون` | ع-ز-ز ↔ ذ-ل-ل Mesânî karşıtlığı eksiksiz. | Kural 14 tam uyumlu. v1.1: ٱلْأَعَزُّ / ٱلْأَذَلَّ karşılaştırma derecesi ve üçlü aidiyet akışı düzeltildi. |
| **`63:9`** | `أ-ل-ه`, `أ-م-ن`, `خ-س-ر`, `ذ-ك-ر`, `ف-ع-ل`, `ل-ه-و`, `م-و-ل`, `و-ل-د`<br>Rasm: `يأيها ٱلذين ءامنوا لا تلهكم أمولكم ولا أولدكم عن ذكر ٱلله ومن يفعل ذلك فأولئك هم ٱلخسرون` | 80:10 ve 64:15 ile %100 birlik. | Duru Arı Türkçe. |
| **`63:10`** | `أ-ت-ي`, `أ-ج-ل`, `أ-ح-د`, `أ-خ-ر`, `ر-ب-ب`, `ر-ز-ق`, `ص-د-ق`, `ص-ل-ح`, `ق-ب-ل`, `ق-ر-ب`, `ق-و-ل`, `ك-و-ن`, `م-و-ت`, `ن-ف-ق`<br>Rasm: `وأنفقوا من ما رزقنكم من قبل أن يأتى أحدكم ٱلموت فيقول رب لولا أخرتنى إلى أجل قريب فأصدق وأكن من ٱلصلحين` | ن-ف-ق ve ص-د-ق V. bab Furûku korundu. | Akıcı ve etkileyici Arı Türkçe. |
| **`63:11`** | `أ-ج-ل`, `أ-خ-ر`, `أ-ل-ه`, `ج-ي-أ`, `خ-ب-ر`, `ع-م-ل`, `ن-ف-س`<br>Rasm: `ولن يؤخر ٱلله نفسا إذا جاء أجلها وٱلله خبير بما تعملون` | 71:4 ve 64:8 ile %100 ifade birliği. | Duru, keskin kapanış. |

---

## 64. Teğâbun Suresi (التغابن — `64:1`–`64:18`)
- **Kaynak:** `surahs/064_tegabun.json` | **Ayet Sayısı:** `18` | **Benzersiz Kök:** `96` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`64:1-4`:** Göklerde ve yeryüzünde bulunanların Allah'ı eksiklikten arındırması, ölçülü yaratılış, biçimlendiriş ve gizli-açık tüm bilgisi
- **`64:5-10`:** Önceki üstünü örtücülerin duyurusu, diriliş yemini ve aldanıp eksilmenin açığa çıkacağı toplanma günü
- **`64:11-18`:** Başa gelen olaylarda Allah'ın onayıyla gönül kılavuzluğu, varlık ve çocukların sınama oluşu, bağışlama ve Allah'a güzel ödünç

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`64:1`** | `أ-ر-ض`, `أ-ل-ه`, `ح-م-د`, `س-ب-ح`, `س-م-و`, `ش-ي-أ`, `ق-د-ر`, `ك-ل-ل`, `م-ل-ك`<br>Rasm: `يسبح لله ما فى ٱلسموت وما فى ٱلأرض له ٱلملك وله ٱلحمد وهو على كل شىء قدير` | Glossary dörtlüsü %100 korundu. | Görkemli ve duru Arı Türkçe. |
| **`64:2`** | `أ-ل-ه`, `أ-م-ن`, `ب-ص-ر`, `خ-ل-ق`, `ع-م-ل`, `ك-ف-ر`<br>Rasm: `هو ٱلذى خلقكم فمنكم كافر ومنكم مؤمن وٱلله بما تعملون بصير` | Tabula Rasa tam uyumlu. | Yalın Arı Türkçe. |
| **`64:3`** | `أ-ر-ض`, `ح-س-ن`, `ح-ق-ق`, `خ-ل-ق`, `س-م-و`, `ص-و-ر`, `ص-ي-ر`<br>Rasm: `خلق ٱلسموت وٱلأرض بٱلحق وصوركم فأحسن صوركم وإليه ٱلمصير` | 82:8 ve 67:6 ile birlik korundu. | Duru Arı Türkçe. |
| **`64:4`** | `أ-ر-ض`, `أ-ل-ه`, `س-ر-ر`, `س-م-و`, `ص-د-ر`, `ع-ل-م`, `ع-ل-ن`<br>Rasm: `يعلم ما فى ٱلسموت وٱلأرض ويعلم ما تسرون وما تعلنون وٱلله عليم بذات ٱلصدور` | 67:13 ile %100 ifade birliği. | Duru Arı Türkçe. v1.1: عَلِيم ('kesin ve eksiksiz bilen') Furûku. |
| **`64:5`** | `أ-ت-ي`, `أ-ل-م`, `أ-م-ر`, `ذ-و-ق`, `ع-ذ-ب`, `ق-ب-ل`, `ك-ف-ر`, `ن-ب-أ`, `و-ب-ل`<br>Rasm: `ألم يأتكم نبؤا ٱلذين كفروا من قبل فذاقوا وبال أمرهم ولهم عذاب أليم` | 65:9 ve 78:2 ile %100 birlik. | Duru Arı Türkçe. |
| **`64:6`** | `أ-ت-ي`, `أ-ل-ه`, `ب-ش-ر`, `ب-ي-ن`, `ح-م-د`, `ر-س-ل`, `غ-ن-ي`, `ق-و-ل`, `ك-ف-ر`, `ك-و-ن`, `ه-د-ي`, `و-ل-ي`<br>Rasm: `ذلك بأنه كانت تأتيهم رسلهم بٱلبينت فقالوا أبشر يهدوننا فكفروا وتولوا وٱستغنى ٱلله وٱلله غنى حميد` | غ-ن-ي ve ح-م-د çekirdekleri eksiksiz. | Kural 14: 'hiçbir' dışlandı; %100 Arı Türkçe. v1.1: Çoğul يَهْدُونَنَا uyumu ('ölümlü insanlar'). |
| **`64:7`** | `أ-ل-ه`, `ب-ع-ث`, `ر-ب-ب`, `ز-ع-م`, `ع-م-ل`, `ق-و-ل`, `ك-ف-ر`, `ن-ب-أ`, `ي-س-ر`<br>Rasm: `زعم ٱلذين كفروا أن لن يبعثوا قل بلى وربى لتبعثن ثم لتنبؤن بما عملتم وذلك على ٱلله يسير` | بَلَىٰ ve yemin cevabı vurgusu eksiksiz. | Keskin ve duru Arı Türkçe. |
| **`64:8`** | `أ-ل-ه`, `أ-م-ن`, `خ-ب-ر`, `ر-س-ل`, `ع-م-ل`, `ن-ز-ل`, `ن-و-ر`<br>Rasm: `فـامنوا بٱلله ورسوله وٱلنور ٱلذى أنزلنا وٱلله بما تعملون خبير` | Glossary birliği eksiksiz. | Duru Arı Türkçe. |
| **`64:9`** | `أ-ب-د`, `أ-ل-ه`, `أ-م-ن`, `ت-ح-ت`, `ج-ر-ي`, `ج-م-ع`, `ج-ن-ن`, `خ-ل-د`, `د-خ-ل`, `س-و-أ`, `ص-ل-ح`, `ع-ظ-م`, `ع-م-ل`, `غ-ب-ن`, `ف-و-ز`, `ك-ف-ر`, `ن-ه-ر`, `ي-و-م`<br>Rasm: `يوم يجمعكم ليوم ٱلجمع ذلك يوم ٱلتغابن ومن يؤمن بٱلله ويعمل صلحا يكفر عنه سيـاته ويدخله جنت تجرى من تحتها ٱلأنهر خلدين فيها أبدا ذلك ٱلفوز ٱلعظيم` | غ-ب-ن kilitli çekirdeği ve 65:11 birliği eksiksiz. | Güçlü ve duru Arı Türkçe. v1.1: ٱلتَّغَابُنِ VI. bab işteşlik yönü ('karşılıklı') geri kazandırıldı. |
| **`64:10`** | `أ-ي-ي`, `ب-أ-س`, `خ-ل-د`, `ص-ح-ب`, `ص-ي-ر`, `ك-ذ-ب`, `ك-ف-ر`, `ن-و-ر`<br>Rasm: `وٱلذين كفروا وكذبوا بـايتنا أولئك أصحب ٱلنار خلدين فيها وبئس ٱلمصير` | 64:9 ↔ 64:10 Mesânî karşıtlığı eksiksiz. | Yalın Arı Türkçe. |
| **`64:11`** | `أ-ذ-ن`, `أ-ل-ه`, `أ-م-ن`, `ش-ي-أ`, `ص-و-ب`, `ع-ل-م`, `ق-ل-ب`, `ك-ل-ل`, `ه-د-ي`<br>Rasm: `ما أصاب من مصيبة إلا بإذن ٱلله ومن يؤمن بٱلله يهد قلبه وٱلله بكل شىء عليم` | ص-و-ب çekirdeği eksiksiz. | Duru Arı Türkçe. v1.1: Fazladan 'sarsıcı' ve yineleme temizlendi; عَلِيم Furûku. |
| **`64:12`** | `أ-ل-ه`, `ب-ل-غ`, `ب-ي-ن`, `ر-س-ل`, `ط-و-ع`, `و-ل-ي`<br>Rasm: `وأطيعوا ٱلله وأطيعوا ٱلرسول فإن توليتم فإنما على رسولنا ٱلبلغ ٱلمبين` | 72:23 ب-ل-غ ile birlik korundu. | Yalın Arı Türkçe. |
| **`64:13`** | `أ-ل-ه`, `أ-م-ن`, `و-ك-ل`<br>Rasm: `ٱلله لا إله إلا هو وعلى ٱلله فليتوكل ٱلمؤمنون` | Allah/İlah politikası %100 uygulandı. | Duru ve güçlü Arı Türkçe. |
| **`64:14`** | `أ-ل-ه`, `أ-م-ن`, `ح-ذ-ر`, `ر-ح-م`, `ز-و-ج`, `ص-ف-ح`, `ع-د-و`, `ع-ف-و`, `غ-ف-ر`, `و-ل-د`<br>Rasm: `يأيها ٱلذين ءامنوا إن من أزوجكم وأولدكم عدوا لكم فٱحذروهم وإن تعفوا وتصفحوا وتغفروا فإن ٱلله غفور رحيم` | ع-ف-و, ص-ف-ح ve غ-ف-ر üçlü bağışlama basamağı eksiksiz. | Kural 14: 'Ama' dışlandı; %100 Arı Türkçe. v1.1: Farsça 'düşman' -> 'karşıt kesilenler'; 'üzerini geçer' -> 'görmezden gelip geçer'. |
| **`64:15`** | `أ-ج-ر`, `أ-ل-ه`, `ع-ظ-م`, `ع-ن-د`, `ف-ت-ن`, `م-و-ل`, `و-ل-د`<br>Rasm: `إنما أمولكم وأولدكم فتنة وٱلله عنده أجر عظيم` | Tabula Rasa tam uyumlu. | Yalın Arı Türkçe. |
| **`64:16`** | `أ-ل-ه`, `خ-ي-ر`, `س-م-ع`, `ش-ح-ح`, `ط-و-ع`, `ف-ل-ح`, `ن-ف-س`, `ن-ف-ق`, `و-ق-ي`<br>Rasm: `فٱتقوا ٱلله ما ٱستطعتم وٱسمعوا وأطيعوا وأنفقوا خيرا لأنفسكم ومن يوق شح نفسه فأولئك هم ٱلمفلحون` | ش-ح-ح ve ف-ل-ح birliği eksiksiz. | Duru Arı Türkçe. v1.1: ش-ح-ح ('açgözlü esirgeyicilik') ح-س-د ('kıskançlık') alanından ayrıldı. |
| **`64:17`** | `أ-ل-ه`, `ح-س-ن`, `ح-ل-م`, `ش-ك-ر`, `ض-ع-ف`, `غ-ف-ر`, `ق-ر-ض`<br>Rasm: `إن تقرضوا ٱلله قرضا حسنا يضعفه لكم ويغفر لكم وٱلله شكور حليم` | 73:20 ile birlik korundu. | Akıcı Arı Türkçe. |
| **`64:18`** | `ح-ك-م`, `ش-ه-د`, `ع-ز-ز`, `ع-ل-م`, `غ-ي-ب`<br>Rasm: `علم ٱلغيب وٱلشهدة ٱلعزيز ٱلحكيم` | 64:1 ile kapanış bütünlüğü kuruldu. | Duru ve görkemli kapanış. |

---

## 65. Talâk Suresi (الطلاق — `65:1`–`65:12`)
- **Kaynak:** `surahs/065_talak.json` | **Ayet Sayısı:** `12` | **Benzersiz Kök:** `97` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`65:1-7`:** Evlilik bağını çözmede sayılı bekleme süresi, evden çıkarmama, tanıklıkla güzelce tutma ya da ayrılma, barınma-geçim-emzirme ölçütleri ve çetinliğin ardından kolaylık
- **`65:8-12`:** Rabbinin buyruğuna baş kaldıran yerleşimlerin ağır sayımı, berrak aydınlığa çıkaran elçi ve yedi gök ile benzeri yeryüzü üzerinde işleyen İlâhî buyruk

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`65:1`** | `أ-ت-ي`, `أ-ل-ه`, `أ-م-ر`, `ب-ع-د`, `ب-ي-ت`, `ب-ي-ن`, `ح-د-ث`, `ح-د-د`, `ح-ص-ي`, `خ-ر-ج`, `د-ر-ي`, `ر-ب-ب`, `ط-ل-ق`, `ظ-ل-م`, `ع-د-د`, `ع-د-و`, `ف-ح-ش`, `ن-ب-أ`, `ن-س-و`, `ن-ف-س`, `و-ق-ي`<br>Rasm: `يأيها ٱلنبى إذا طلقتم ٱلنساء فطلقوهن لعدتهن وأحصوا ٱلعدة وٱتقوا ٱلله ربكم لا تخرجوهن من بيوتهن ولا يخرجن إلا أن يأتين بفحشة مبينة وتلك حدود ٱلله ومن يتعد حدود ٱلله فقد ظلم نفسه لا تدرى لعل ٱلله يحدث بعد ذلك أمرا` | Tüm hukuki/ahlaki kökler Tabula Rasa ve Kural 14'e tam uyumlu. | Duru, berrak Arı Türkçe. v1.1: حُدُود ('kesin çizgiler') 65:3 قَدْر ('ölçü') alanından ayrıldı. |
| **`65:2`** | `أ-ج-ل`, `أ-خ-ر`, `أ-ل-ه`, `أ-م-ن`, `ب-ل-غ`, `ج-ع-ل`, `خ-ر-ج`, `ش-ه-د`, `ع-د-ل`, `ع-ر-ف`, `ف-ر-ق`, `ق-و-م`, `ك-و-ن`, `م-س-ك`, `و-ع-ظ`, `و-ق-ي`, `ي-و-م`<br>Rasm: `فإذا بلغن أجلهن فأمسكوهن بمعروف أو فارقوهن بمعروف وأشهدوا ذوى عدل منكم وأقيموا ٱلشهدة لله ذلكم يوعظ به من كان يؤمن بٱلله وٱليوم ٱلءاخر ومن يتق ٱلله يجعل له مخرجا` | و-ع-ظ kendi gerçek kök yerinde ('öğüt vermek') kullanıldı. | Kural 14 tam uyumlu. v1.1: Farsça 'dürüst' -> Arı Türkçe 'dosdoğru'. |
| **`65:3`** | `أ-ل-ه`, `أ-م-ر`, `ب-ل-غ`, `ج-ع-ل`, `ح-س-ب`, `ح-ي-ث`, `ر-ز-ق`, `ش-ي-أ`, `ق-د-ر`, `ك-ل-ل`, `و-ك-ل`<br>Rasm: `ويرزقه من حيث لا يحتسب ومن يتوكل على ٱلله فهو حسبه إن ٱلله بلغ أمره قد جعل ٱلله لكل شىء قدرا` | ح-س-ب çift kullanımı ('beklemediği / yeter') ve ق-د-ر çekirdeği eksiksiz. | Kural 14: 'hiç' dışlandı; %100 Arı Türkçe. |
| **`65:4`** | `أ-ج-ل`, `أ-ل-ه`, `أ-م-ر`, `أ-و-ل`, `ث-ل-ث`, `ج-ع-ل`, `ح-م-ل`, `ح-ي-ض`, `ر-ي-ب`, `ش-ه-ر`, `ع-د-د`, `ن-س-و`, `و-ض-ع`, `و-ق-ي`, `ي-أ-س`, `ي-س-ر`<br>Rasm: `وٱلـى يئسن من ٱلمحيض من نسائكم إن ٱرتبتم فعدتهن ثلثة أشهر وٱلـى لم يحضن وأولت ٱلأحمال أجلهن أن يضعن حملهن ومن يتق ٱلله يجعل له من أمره يسرا` | Tüm bekleme süresi hükümleri açık ve yalın işlendi. | Kural 14: 'henüz' dışlandı; %100 Arı Türkçe. v1.1: لَمْ ('aybaşı görmemiş') için ek 'daha' kaldırıldı; عِدَّة ↔ أَجَل Furûku ayrıldı. |
| **`65:5`** | `أ-ج-ر`, `أ-ل-ه`, `أ-م-ر`, `س-و-أ`, `ع-ظ-م`, `ك-ف-ر`, `ن-ز-ل`, `و-ق-ي`<br>Rasm: `ذلك أمر ٱلله أنزله إليكم ومن يتق ٱلله يكفر عنه سيـاته ويعظم له أجرا` | 66:8 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`65:6`** | `أ-ت-ي`, `أ-ج-ر`, `أ-خ-ر`, `أ-م-ر`, `أ-و-ل`, `ب-ي-ن`, `ح-م-ل`, `ح-ي-ث`, `ر-ض-ع`, `س-ك-ن`, `ض-ر-ر`, `ض-ي-ق`, `ع-ر-ف`, `ع-س-ر`, `ك-و-ن`, `ن-ف-ق`, `و-ج-د`, `و-ض-ع`<br>Rasm: `أسكنوهن من حيث سكنتم من وجدكم ولا تضاروهن لتضيقوا عليهن وإن كن أولت حمل فأنفقوا عليهن حتى يضعن حملهن فإن أرضعن لكم فـاتوهن أجورهن وأتمروا بينكم بمعروف وإن تعاسرتم فسترضع له أخرى` | Tüm aile hukuku ilkeleri duru ve saygın Arı Türkçeyle kuruldu. | Kural 14 & 15 tam uyumlu. v1.1: Ek 'çocuk' kaldırıldı ve سَـ gelecek kipi ('emzirecektir') korundu. |
| **`65:7`** | `أ-ت-ي`, `أ-ل-ه`, `ب-ع-د`, `ج-ع-ل`, `ر-ز-ق`, `ع-س-ر`, `ق-د-ر`, `ك-ل-ف`, `ن-ف-س`, `ن-ف-ق`, `و-س-ع`, `ي-س-ر`<br>Rasm: `لينفق ذو سعة من سعته ومن قدر عليه رزقه فلينفق مما ءاتىه ٱلله لا يكلف ٱلله نفسا إلا ما ءاتىها سيجعل ٱلله بعد عسر يسرا` | 94:5-6 ve 89:16 ile %100 birlik. | Duru Arı Türkçe. v1.1: Çapraz 'fazlasını' (ف-ض-ل) -> 'ötesini'; edilgen 'ölçülüp kısılmış' düzeltildi. |
| **`65:8`** | `أ-م-ر`, `ح-س-ب`, `ر-ب-ب`, `ر-س-ل`, `ش-د-د`, `ع-ت-و`, `ع-ذ-ب`, `ق-ر-ي`, `ن-ك-ر`<br>Rasm: `وكأين من قرية عتت عن أمر ربها ورسله فحاسبنها حسابا شديدا وعذبنها عذابا نكرا` | ح-س-ب ve ع-ت-و birliği korundu. | Güçlü Arı Türkçe. |
| **`65:9`** | `أ-م-ر`, `خ-س-ر`, `ذ-و-ق`, `ع-ق-ب`, `ك-و-ن`, `و-ب-ل`<br>Rasm: `فذاقت وبال أمرها وكان عقبة أمرها خسرا` | خ-س-ر ve و-ب-ل birliği korundu. | Yalın Arı Türkçe. |
| **`65:10`** | `أ-ل-ه`, `أ-م-ن`, `أ-و-ل`, `ذ-ك-ر`, `ش-د-د`, `ع-د-د`, `ع-ذ-ب`, `ل-ب-ب`, `ن-ز-ل`, `و-ق-ي`<br>Rasm: `أعد ٱلله لهم عذابا شديدا فٱتقوا ٱلله يأولى ٱلألبب ٱلذين ءامنوا قد أنزل ٱلله إليكم ذكرا` | ل-ب-ب öz/çekirdek anlamı korundu. | Kural 14 tam uyumlu. v1.1: Öbek çakışması virgülsüzlükten kurtarıldı. |
| **`65:11`** | `أ-ب-د`, `أ-ل-ه`, `أ-م-ن`, `أ-ي-ي`, `ب-ي-ن`, `ت-ح-ت`, `ت-ل-و`, `ج-ر-ي`, `ج-ن-ن`, `ح-س-ن`, `خ-ر-ج`, `خ-ل-د`, `د-خ-ل`, `ر-ز-ق`, `ر-س-ل`, `ص-ل-ح`, `ظ-ل-م`, `ع-م-ل`, `ن-ه-ر`, `ن-و-ر`<br>Rasm: `رسولا يتلوا عليكم ءايت ٱلله مبينت ليخرج ٱلذين ءامنوا وعملوا ٱلصلحت من ٱلظلمت إلى ٱلنور ومن يؤمن بٱلله ويعمل صلحا يدخله جنت تجرى من تحتها ٱلأنهر خلدين فيها أبدا قد أحسن ٱلله له رزقا` | Glossary v1.5 kalıpları eksiksiz. | Duru ve akıcı Arı Türkçe. v1.1: 'apaçık açıklayan' ve fazladan 'koyu' temizlendi. |
| **`65:12`** | `أ-ر-ض`, `أ-ل-ه`, `أ-م-ر`, `ب-ي-ن`, `ح-و-ط`, `خ-ل-ق`, `س-ب-ع`, `س-م-و`, `ش-ي-أ`, `ع-ل-م`, `ق-د-ر`, `ك-ل-ل`, `م-ث-ل`, `ن-ز-ل`<br>Rasm: `ٱلله ٱلذى خلق سبع سموت ومن ٱلأرض مثلهن يتنزل ٱلأمر بينهن لتعلموا أن ٱلله على كل شىء قدير وأن ٱلله قد أحاط بكل شىء علما` | Kozmik kapanış 67:1 ve 72:28 ile %100 uyumlu. | Görkemli ve duru Arı Türkçe. v1.1: بَيْنَهُنَّ ('arasında') harf-i cer sadakati. |

---

## 66. Tahrîm Suresi (التحريم — `66:1`–`66:12`)
- **Kaynak:** `surahs/066_tahrim.json` | **Ayet Sayısı:** `12` | **Benzersiz Kök:** `96` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`66:1-5`:** Allah'ın açık kıldığını yasaklamama uyarısı, antların çözülüşü, gizli sözün yayılışı ve gönülden dönüş çağrısı
- **`66:6-9`:** Kendini ve yakınlarını yakıtı insanlar ve taşlar olan ateşten koruma, katkısız içten dönüş ve kararlı uğraş
- **`66:10-12`:** İki zıt kadın örneği: Nûh ile Lût'un eşlerinin ihaneti karşısında Firavun'un eşi ile İmrân kızı Meryem'in sağlam duruşu

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`66:1`** | `أ-ل-ه`, `ب-غ-ي`, `ح-ر-م`, `ح-ل-ل`, `ر-ح-م`, `ر-ض-و`, `ز-و-ج`, `غ-ف-ر`, `ن-ب-أ`<br>Rasm: `يأيها ٱلنبى لم تحرم ما أحل ٱلله لك تبتغى مرضات أزوجك وٱلله غفور رحيم` | Tabula Rasa ve Kural 14 tam uyumlu. | Duru, yalın Arı Türkçe. |
| **`66:2`** | `أ-ل-ه`, `ح-ك-م`, `ح-ل-ل`, `ع-ل-م`, `ف-ر-ض`, `و-ل-ي`, `ي-م-ن`<br>Rasm: `قد فرض ٱلله لكم تحلة أيمنكم وٱلله مولىكم وهو ٱلعليم ٱلحكيم` | Tabula Rasa tam uyumlu. | Duru Arı Türkçe. Kural 14: Farsça 'dost' -> öz Türkçe 'koruyucu yakın / gönüldaş / dayanak'. v1.1: Farsça 'dost' -> 'koruyup gözeteniniz'; عَلِيم Furûku. |
| **`66:3`** | `أ-ل-ه`, `ب-ع-ض`, `ح-د-ث`, `خ-ب-ر`, `ز-و-ج`, `س-ر-ر`, `ظ-ه-ر`, `ع-ر-ض`, `ع-ر-ف`, `ع-ل-م`, `ق-و-ل`, `ن-ب-أ`<br>Rasm: `وإذ أسر ٱلنبى إلى بعض أزوجه حديثا فلما نبأت به وأظهره ٱلله عليه عرف بعضه وأعرض عن بعض فلما نبأها به قالت من أنبأك هذا قال نبأنى ٱلعليم ٱلخبير` | ن-ب-أ ve خ-ب-ر Furûk birliği korundu. | Akıcı ve canlı anlatım. v1.1: س-ر-ر ('gizlice bir söz açmıştı') و-س-و-س alanından ayrıldı; عَلِيم ↔ خَبِير Furûku. |
| **`66:4`** | `أ-ل-ه`, `أ-م-ن`, `ب-ع-د`, `ت-و-ب`, `ص-غ-و`, `ص-ل-ح`, `ظ-ه-ر`, `ق-ل-ب`, `م-ل-ك`, `و-ل-ي`<br>Rasm: `إن تتوبا إلى ٱلله فقد صغت قلوبكما وإن تظهرا عليه فإن ٱلله هو مولىه وجبريل وصلح ٱلمؤمنين وٱلملئكة بعد ذلك ظهير` | Farsça 'çünkü' ve 'destek' dışlandı. | Kural 14 tam uyumlu. Kural 14: Farsça 'dost' -> öz Türkçe 'koruyucu yakın / gönüldaş / dayanak'. v1.1: Farsça 'dost' -> 'koruyup gözeteni'. |
| **`66:5`** | `أ-م-ن`, `ب-د-ل`, `ب-ك-ر`, `ت-و-ب`, `ث-ي-ب`, `خ-ي-ر`, `ر-ب-ب`, `ز-و-ج`, `س-ل-م`, `س-ي-ح`, `ط-ل-ق`, `ع-ب-د`, `ع-س-ي`, `ق-ن-ت`<br>Rasm: `عسى ربه إن طلقكن أن يبدله أزوجا خيرا منكن مسلمت مؤمنت قنتت تئبت عبدت سئحت ثيبت وأبكارا` | Tüm 8 sıfat Tabula Rasa çekirdekleriyle kuruldu. | Kural 14: 'ki' ve 'hayır' dışlandı; %100 Arı Türkçe. Kural 14: Arapça 'teslim' -> 'esenlik içinde kendini bütünüyle veren' (72:14 v1.1 uyumu). v1.1: أَبْكَارًا ('daha önce evlenmemiş') ثَيِّبَٰتٍ Mesânî karşıtlığı netleştirildi. |
| **`66:6`** | `أ-ل-ه`, `أ-م-ر`, `أ-م-ن`, `أ-ه-ل`, `ح-ج-ر`, `ش-د-د`, `ع-ص-ي`, `غ-ل-ظ`, `ف-ع-ل`, `م-ل-ك`, `ن-ف-س`, `ن-و-ر`, `ن-و-س`, `و-ق-د`, `و-ق-ي`<br>Rasm: `يأيها ٱلذين ءامنوا قوا أنفسكم وأهليكم نارا وقودها ٱلناس وٱلحجارة عليها ملئكة غلاظ شداد لا يعصون ٱلله ما أمرهم ويفعلون ما يؤمرون` | 85:5 و-ق-د ve Tabula Rasa tam uyumlu. | Güçlü ve duru Arı Türkçe. |
| **`66:7`** | `ج-ز-ي`, `ع-ذ-ر`, `ع-م-ل`, `ك-ف-ر`, `ك-و-ن`, `ي-و-م`<br>Rasm: `يأيها ٱلذين كفروا لا تعتذروا ٱليوم إنما تجزون ما كنتم تعملون` | 77:36 ve Glossary birliği korundu. | Keskin Arı Türkçe. |
| **`66:8`** | `أ-ل-ه`, `أ-م-ن`, `ب-ي-ن`, `ت-ح-ت`, `ت-م-م`, `ت-و-ب`, `ج-ر-ي`, `ج-ن-ن`, `خ-ز-ي`, `د-خ-ل`, `ر-ب-ب`, `س-ع-ي`, `س-و-أ`, `ش-ي-أ`, `ع-س-ي`, `غ-ف-ر`, `ق-د-ر`, `ق-و-ل`, `ك-ف-ر`, `ك-ل-ل`, `ن-ب-أ`, `ن-ص-ح`, `ن-ه-ر`, `ن-و-ر`, `ي-د-ي`, `ي-م-ن`, `ي-و-م`<br>Rasm: `يأيها ٱلذين ءامنوا توبوا إلى ٱلله توبة نصوحا عسى ربكم أن يكفر عنكم سيـاتكم ويدخلكم جنت تجرى من تحتها ٱلأنهر يوم لا يخزى ٱلله ٱلنبى وٱلذين ءامنوا معه نورهم يسعى بين أيديهم وبأيمنهم يقولون ربنا أتمم لنا نورنا وٱغفر لنا إنك على كل شىء قدير` | عَسَىٰ umut kipi ('silebilir / sokabilir') ve tüm kökler eksiksiz. | Kural 13, 14 ve 15 tam uyumlu. v1.1: Özne sonrası virgül eklenerek sıfat çakışması yanılsaması giderildi. |
| **`66:9`** | `أ-و-ي`, `ب-أ-س`, `ج-ه-د`, `ص-ي-ر`, `غ-ل-ظ`, `ك-ف-ر`, `ن-ب-أ`, `ن-ف-ق`<br>Rasm: `يأيها ٱلنبى جهد ٱلكفار وٱلمنفقين وٱغلظ عليهم ومأوىهم جهنم وبئس ٱلمصير` | Tabula Rasa ('münafık' dışlandı) tam uyumlu. | Keskin Arı Türkçe. |
| **`66:10`** | `أ-ل-ه`, `ت-ح-ت`, `خ-و-ن`, `د-خ-ل`, `ش-ي-أ`, `ص-ل-ح`, `ض-ر-ب`, `ع-ب-د`, `غ-ن-ي`, `ق-و-ل`, `ك-ف-ر`, `ك-و-ن`, `م-ث-ل`, `م-ر-أ`, `ن-و-ر`<br>Rasm: `ضرب ٱلله مثلا للذين كفروا ٱمرأت نوح وٱمرأت لوط كانتا تحت عبدين من عبادنا صلحين فخانتاهما فلم يغنيا عنهما من ٱلله شيـا وقيل ٱدخلا ٱلنار مع ٱلدخلين` | Duru ve keskin örnek kurgusu. | Kural 14 tam uyumlu. v1.1: Arapça 'hainlik', 'şey' ve tümleç çakışması ('koruyup yetemedi') düzeltildi. |
| **`66:11`** | `أ-ل-ه`, `أ-م-ن`, `ب-ن-ي`, `ب-ي-ت`, `ج-ن-ن`, `ر-ب-ب`, `ض-ر-ب`, `ظ-ل-م`, `ع-م-ل`, `ع-ن-د`, `ق-و-ل`, `ق-و-م`, `م-ث-ل`, `م-ر-أ`, `ن-ج-و`<br>Rasm: `وضرب ٱلله مثلا للذين ءامنوا ٱمرأت فرعون إذ قالت رب ٱبن لى عندك بيتا فى ٱلجنة ونجنى من فرعون وعمله ونجنى من ٱلقوم ٱلظلمين` | 66:10 ↔ 66:11 Mesânî karşıtlığı eksiksiz. | Duru ve güçlü Arı Türkçe. |
| **`66:12`** | `ب-ن-ي`, `ح-ص-ن`, `ر-ب-ب`, `ر-و-ح`, `ص-د-ق`, `ف-ر-ج`, `ق-ن-ت`, `ك-ت-ب`, `ك-ل-م`, `ك-و-ن`, `ن-ف-خ`<br>Rasm: `ومريم ٱبنت عمرن ٱلتى أحصنت فرجها فنفخنا فيه من روحنا وصدقت بكلمت ربها وكتبه وكانت من ٱلقنتين` | Tabula Rasa ('ruh' dışlandı) tam uyumlu. | Duru, saygın kapanış. |

---

## 67. Mülk Suresi (الملك — `67:1`–`67:30`)
- **Kaynak:** `surahs/067_mulk.json` | **Ayet Sayısı:** `30` | **Benzersiz Kök:** `127` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`67:1-5`:** Egemen yönetimi elinde tutanın yüceliği, ölüm-yaşam sınaması, yedi uyumlu gök katmanında gediksiz kusursuzluk ve ışıldaklarla süslenen en yakın gök
- **`67:6-14`:** Öfkesinden bölünüp dağılacak gibi fokurdayan yakıcı karşılık çukuru, sağduyusunu kullanmayanların açık itirafı ve göğüslerin içindekini bilen Yaratıcı
- **`67:15-30`:** Yeryüzünün uysal omuzlarında yürüyüş, gökteki kuşları tutan Rahman, yüzüstü sürünmekle dosdoğru yürümek karşıtlığı ve yerin dibine batan su sorusu

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`67:1`** | `ب-ر-ك`, `ش-ي-أ`, `ق-د-ر`, `ك-ل-ل`, `م-ل-ك`, `ي-د-ي`<br>Rasm: `تبرك ٱلذى بيده ٱلملك وهو على كل شىء قدير` | م-ل-ك ve ب-ر-ك çekirdekleri eksiksiz. | Görkemli ve duru Arı Türkçe. v1.1: تَبَٰرَكَ (ب-ر-ك) 'esenlik' (س-ل-م) alanından ayrıldı -> 'verimliliği'. |
| **`67:2`** | `ب-ل-و`, `ح-س-ن`, `ح-ي-ي`, `خ-ل-ق`, `ع-ز-ز`, `ع-م-ل`, `غ-ف-ر`, `م-و-ت`<br>Rasm: `ٱلذى خلق ٱلموت وٱلحيوة ليبلوكم أيكم أحسن عملا وهو ٱلعزيز ٱلغفور` | Glossary ve 85:8 birliği korundu. | Akıcı Arı Türkçe. |
| **`67:3`** | `ب-ص-ر`, `خ-ل-ق`, `ر-أ-ي`, `ر-ج-ع`, `ر-ح-م`, `س-ب-ع`, `س-م-و`, `ط-ب-ق`, `ف-ط-ر`, `ف-و-ت`<br>Rasm: `ٱلذى خلق سبع سموت طباقا ما ترى فى خلق ٱلرحمن من تفوت فٱرجع ٱلبصر هل ترى من فطور` | ف-و-ت ve ف-ط-ر çekirdekleri eksiksiz. | Canlı ve duru Arı Türkçe. v1.1: خ-ل-ق kök birliği ('ölçüyle var edişinde') ve فَٱرْجِعِ ('geri çevir'). |
| **`67:4`** | `ب-ص-ر`, `ح-س-ر`, `خ-س-أ`, `ر-ج-ع`, `ق-ل-ب`, `ك-ر-ر`<br>Rasm: `ثم ٱرجع ٱلبصر كرتين ينقلب إليك ٱلبصر خاسئا وهو حسير` | خ-س-أ ve ح-س-ر çekirdekleri eksiksiz. | Güçlü Arı Türkçe. |
| **`67:5`** | `ج-ع-ل`, `د-ن-و`, `ر-ج-م`, `ز-ي-ن`, `س-ع-ر`, `س-م-و`, `ش-ط-ن`, `ص-ب-ح`, `ع-ت-د`, `ع-ذ-ب`<br>Rasm: `ولقد زينا ٱلسماء ٱلدنيا بمصبيح وجعلنها رجوما للشيطين وأعتدنا لهم عذاب ٱلسعير` | 81:25 ve 76:4 v1.1 ile %100 birlik. | Kural 14 & Tabula Rasa tam uyumlu. |
| **`67:6`** | `ب-أ-س`, `ر-ب-ب`, `ص-ي-ر`, `ع-ذ-ب`, `ك-ف-ر`<br>Rasm: `وللذين كفروا بربهم عذاب جهنم وبئس ٱلمصير` | بِئْسَ ٱلْمَصِيرُ vurgusu korundu. | Yalın Arı Türkçe. |
| **`67:7`** | `س-م-ع`, `ش-ه-ق`, `ف-و-ر`, `ل-ق-ي`<br>Rasm: `إذا ألقوا فيها سمعوا لها شهيقا وهى تفور` | ش-ه-ق ve ف-و-ر kilitli çekirdekleri eksiksiz. | Sarsıcı Arı Türkçe. |
| **`67:8`** | `أ-ت-ي`, `خ-ز-ن`, `س-أ-ل`, `غ-ي-ظ`, `ف-و-ج`, `ك-ل-ل`, `ك-و-د`, `ل-ق-ي`, `م-ي-ز`, `ن-ذ-ر`<br>Rasm: `تكاد تميز من ٱلغيظ كلما ألقى فيها فوج سألهم خزنتها ألم يأتكم نذير` | كُلَّمَا Arı Türkçe ('atıldıkça') kuruldu. | Kural 14 tam uyumlu. v1.1: Kırma 'darmadağın' -> 'dağılıp bölünecek'. |
| **`67:9`** | `أ-ل-ه`, `ج-ي-أ`, `ش-ي-أ`, `ض-ل-ل`, `ق-و-ل`, `ك-ب-ر`, `ك-ذ-ب`, `ن-ذ-ر`, `ن-ز-ل`<br>Rasm: `قالوا بلى قد جاءنا نذير فكذبنا وقلنا ما نزل ٱلله من شىء إن أنتم إلا فى ضلل كبير` | Doğrudan alıntı akışı eksiksiz. | Duru Arı Türkçe. v1.1: قَدْ ('gerçekten') ve 'şey' -> 'bildirim'. |
| **`67:10`** | `س-ع-ر`, `س-م-ع`, `ص-ح-ب`, `ع-ق-ل`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `وقالوا لو كنا نسمع أو نعقل ما كنا فى أصحب ٱلسعير` | ع-ق-ل çekirdeği duru Arı Türkçeyle işlendi. | Akıcı Arı Türkçe. |
| **`67:11`** | `ذ-ن-ب`, `س-ح-ق`, `س-ع-ر`, `ص-ح-ب`, `ع-ر-ف`<br>Rasm: `فٱعترفوا بذنبهم فسحقا لأصحب ٱلسعير` | ع-ر-ف ve س-ح-ق çekirdekleri eksiksiz. | Kural 14 tam uyumlu. |
| **`67:12`** | `أ-ج-ر`, `خ-ش-ي`, `ر-ب-ب`, `غ-ف-ر`, `غ-ي-ب`, `ك-ب-ر`<br>Rasm: `إن ٱلذين يخشون ربهم بٱلغيب لهم مغفرة وأجر كبير` | Glossary birliği eksiksiz. | Duru Arı Türkçe. |
| **`67:13`** | `ج-ه-ر`, `س-ر-ر`, `ص-د-ر`, `ع-ل-م`, `ق-و-ل`<br>Rasm: `وأسروا قولكم أو ٱجهروا به إنه عليم بذات ٱلصدور` | 114:5 ve 71:8-9 ile %100 birlik. | Duru Arı Türkçe. v1.1: 67:13 عَلِيمٌ ('kesin bilen') ↔ 67:14 خَبِيرٌ ('iç yüzünü derinlemesine bilen') Furûku. |
| **`67:14`** | `خ-ب-ر`, `خ-ل-ق`, `ع-ل-م`, `ل-ط-ف`<br>Rasm: `ألا يعلم من خلق وهو ٱللطيف ٱلخبير` | ل-ط-ف ve خ-ب-ر çekirdekleri eksiksiz. | Kural 14 tam uyumlu. v1.1: Askıda kalan iyelik ('varlığın iç yüzünü') tamamlandı. |
| **`67:15`** | `أ-ر-ض`, `أ-ك-ل`, `ج-ع-ل`, `ذ-ل-ل`, `ر-ز-ق`, `م-ش-ي`, `ن-ش-ر`, `ن-ك-ب`<br>Rasm: `هو ٱلذى جعل لكم ٱلأرض ذلولا فٱمشوا فى مناكبها وكلوا من رزقه وإليه ٱلنشور` | ن-ك-ب ve ن-ش-ر çekirdekleri eksiksiz. | Duru ve zengin Arı Türkçe. |
| **`67:16`** | `أ-ر-ض`, `أ-م-ن`, `خ-س-ف`, `س-م-و`, `م-و-ر`<br>Rasm: `ءأمنتم من فى ٱلسماء أن يخسف بكم ٱلأرض فإذا هى تمور` | خ-س-ف ve م-و-ر çekirdekleri eksiksiz. | Güçlü soru. v1.1: Arapça 'bir anda' -> 'birdenbire'; geçişsiz تَمُورُ öznesi korundu. |
| **`67:17`** | `أ-م-ن`, `ح-ص-ب`, `ر-س-ل`, `س-م-و`, `ع-ل-م`, `ك-ي-ف`, `ن-ذ-ر`<br>Rasm: `أم أمنتم من فى ٱلسماء أن يرسل عليكم حاصبا فستعلمون كيف نذير` | ح-ص-ب kilitli çekirdeği eksiksiz. | Kural 14 tam uyumlu. |
| **`67:18`** | `ق-ب-ل`, `ك-ذ-ب`, `ك-و-ن`, `ك-ي-ف`, `ن-ك-ر`<br>Rasm: `ولقد كذب ٱلذين من قبلهم فكيف كان نكير` | ن-ك-ر çekirdeği eksiksiz. | Keskin Arı Türkçe. |
| **`67:19`** | `ب-ص-ر`, `ر-أ-ي`, `ر-ح-م`, `ش-ي-أ`, `ص-ف-ف`, `ط-ي-ر`, `ف-و-ق`, `ق-ب-ض`, `ك-ل-ل`, `م-س-ك`<br>Rasm: `أولم يروا إلى ٱلطير فوقهم صفت ويقبضن ما يمسكهن إلا ٱلرحمن إنه بكل شىء بصير` | م-س-ك 67:21 ile kök yankısı kuruldu. | Kural 14 tam uyumlu. v1.1: Yunanca 'sıra', fazladan 'gök boşluğunda' kaldırıldı; صَٰٓفَّٰتٍ 'dümdüz açıp gererek'. |
| **`67:20`** | `ج-ن-د`, `د-و-ن`, `ر-ح-م`, `غ-ر-ر`, `ك-ف-ر`, `ن-ص-ر`<br>Rasm: `أمن هذا ٱلذى هو جند لكم ينصركم من دون ٱلرحمن إن ٱلكفرون إلا فى غرور` | 82:6 ve 74:31 ile birlik korundu. | Keskin Arı Türkçe. |
| **`67:21`** | `ر-ز-ق`, `ع-ت-و`, `ل-ج-ج`, `م-س-ك`, `ن-ف-ر`<br>Rasm: `أمن هذا ٱلذى يرزقكم إن أمسك رزقه بل لجوا فى عتو ونفور` | ل-ج-ج, ع-ت-و ve ن-ف-ر çekirdekleri eksiksiz. | Güçlü Arı Türkçe. |
| **`67:22`** | `س-و-ي`, `ص-ر-ط`, `ق-و-م`, `ك-ب-ب`, `م-ش-ي`, `ه-د-ي`, `و-ج-ه`<br>Rasm: `أفمن يمشى مكبا على وجهه أهدى أمن يمشى سويا على صرط مستقيم` | 1:6 sabit kalıbı ve ك-ب-ب çekirdeği eksiksiz. | Duru, dengeli Mesânî sorusu. v1.1: أَهْدَىٰٓ için 'doğru/yakın' kaldırıldı -> 'kılavuz yola daha çok erişmiştir'. |
| **`67:23`** | `ب-ص-ر`, `ج-ع-ل`, `س-م-ع`, `ش-ك-ر`, `ف-أ-د`, `ق-ل-ل`, `ق-و-ل`, `ن-ش-أ`<br>Rasm: `قل هو ٱلذى أنشأكم وجعل لكم ٱلسمع وٱلأبصر وٱلأفـدة قليلا ما تشكرون` | ن-ش-أ, ف-أ-د ve ش-ك-ر çekirdekleri eksiksiz. | Kural 14 tam uyumlu. |
| **`67:24`** | `أ-ر-ض`, `ح-ش-ر`, `ذ-ر-أ`, `ق-و-ل`<br>Rasm: `قل هو ٱلذى ذرأكم فى ٱلأرض وإليه تحشرون` | ذ-ر-أ çekirdeği eksiksiz. | Yalın Arı Türkçe. v1.1: إِلَيْهِ yönelim vektörü ('katına') düzeltildi. |
| **`67:25`** | `ص-د-ق`, `ق-و-ل`, `ك-و-ن`, `و-ع-د`<br>Rasm: `ويقولون متى هذا ٱلوعد إن كنتم صدقين` | 79:42/75:6 ile uyumlu zaman sorusu. | Kural 14 tam uyumlu. |
| **`67:26`** | `أ-ل-ه`, `ب-ي-ن`, `ع-ل-م`, `ع-ن-د`, `ق-و-ل`, `ن-ذ-ر`<br>Rasm: `قل إنما ٱلعلم عند ٱلله وإنما أنا نذير مبين` | إِنَّمَا ikili sınırlandırması korundu. | Duru Arı Türkçe. |
| **`67:27`** | `د-ع-و`, `ر-أ-ي`, `ز-ل-ف`, `س-و-أ`, `ق-و-ل`, `ك-ف-ر`, `ك-و-ن`, `و-ج-ه`<br>Rasm: `فلما رأوه زلفة سيـت وجوه ٱلذين كفروا وقيل هذا ٱلذى كنتم به تدعون` | ز-ل-ف ve س-و-أ çekirdekleri eksiksiz. | Keskin Arı Türkçe. v1.1: سِيٓـَٔتْ (س-و-أ) س-و-د ('kararır') alanından ayrıldı -> 'kasılarak bozulur'. |
| **`67:28`** | `أ-ل-م`, `أ-ل-ه`, `ج-و-ر`, `ر-أ-ي`, `ر-ح-م`, `ع-ذ-ب`, `ق-و-ل`, `ك-ف-ر`, `ه-ل-ك`<br>Rasm: `قل أرءيتم إن أهلكنى ٱلله ومن معى أو رحمنا فمن يجير ٱلكفرين من عذاب أليم` | 72:22 ile birlik korundu. | Duru Arı Türkçe. |
| **`67:29`** | `أ-م-ن`, `ب-ي-ن`, `ر-ح-م`, `ض-ل-ل`, `ع-ل-م`, `ق-و-ل`, `و-ك-ل`<br>Rasm: `قل هو ٱلرحمن ءامنا به وعليه توكلنا فستعلمون من هو فى ضلل مبين` | 1:1 ve سَـ uyumu korundu. | Güçlü Arı Türkçe. v1.1: أ-م-ن ↔ و-ك-ل 'güven' tekrarı giderildi -> 'yaslanıp dayandık'. |
| **`67:30`** | `أ-ت-ي`, `ر-أ-ي`, `ص-ب-ح`, `ع-ي-ن`, `غ-و-ر`, `ق-و-ل`, `م-و-ه`<br>Rasm: `قل أرءيتم إن أصبح ماؤكم غورا فمن يأتيكم بماء معين` | غ-و-ر ve ع-ي-ن çekirdekleri eksiksiz. | Duru ve sarsıcı kapanış sorusu. |

---

## 68. Kalem Suresi (القلم — `68:1`–`68:52`)
- **Kaynak:** `surahs/068_kalem.json` | **Ayet Sayısı:** `52` | **Benzersiz Kök:** `123` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`68:1-16`:** Nûn ve yazı kamışı üzerine tanıklık, elçinin yüce yaratılış dokusu ve dedikoducu, kaba, yalanlayıcı kimsenin damgalanışı
- **`68:17-33`:** Yoksulların payını kesmeye ant içen koruluk yoldaşlarının sınanması, tan ağarımında kapkara kesilen koruluk ve geç gelen pişmanlık
- **`68:34-52`:** Teslim olanlarla suçluların eşit tutulamayacağı, büyük günün çağrısı, büyük balığın yoldaşı (Yûnus) örneği ve tüm varlık katmanlarına anımsatma

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`68:1`** | `س-ط-ر`, `ق-ل-م`<br>Rasm: `ن وٱلقلم وما يسطرون` | 96:4 ile %100 ifade birliği. | Kural 14 tam uyumlu. v1.1: Arapça 'satır' -> Arı Türkçe 'dizi dizi'. |
| **`68:2`** | `ج-ن-ن`, `ر-ب-ب`, `ن-ع-م`<br>Rasm: `ما أنت بنعمة ربك بمجنون` | 81:22 ile %100 ifade birliği. | Duru Arı Türkçe. v1.1: Farsça 'sayesinde' -> '-iyle'. |
| **`68:3`** | `أ-ج-ر`, `غ-ي-ر`, `م-ن-ن`<br>Rasm: `وإن لك لأجرا غير ممنون` | 95:6 ve 84:25 ile %100 ifade birliği. | Yalın Arı Türkçe. |
| **`68:4`** | `خ-ل-ق`, `ع-ظ-م`<br>Rasm: `وإنك لعلى خلق عظيم` | خ-ل-ق tek çekirdeği korundu. | Duru Arı Türkçe. |
| **`68:5`** | `ب-ص-ر`<br>Rasm: `فستبصر ويبصرون` | سَـ uyumu korundu. | Yalın Arı Türkçe. |
| **`68:6`** | `ف-ت-ن`<br>Rasm: `بأييكم ٱلمفتون` | ف-ت-ن çekirdeği eksiksiz. | Keskin Arı Türkçe. |
| **`68:7`** | `ر-ب-ب`, `س-ب-ل`, `ض-ل-ل`, `ع-ل-م`, `ه-د-ي`<br>Rasm: `إن ربك هو أعلم بمن ضل عن سبيله وهو أعلم بٱلمهتدين` | ض-ل-ل ↔ ه-د-ي Mesânî simetrisi korundu. | Duru Arı Türkçe. |
| **`68:8`** | `ط-و-ع`, `ك-ذ-ب`<br>Rasm: `فلا تطع ٱلمكذبين` | Yalın ve doğrudan. | %100 Arı Türkçe. |
| **`68:9`** | `د-ه-ن`, `و-د-د`<br>Rasm: `ودوا لو تدهن فيدهنون` | د-ه-ن kilitli çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`68:10`** | `ح-ل-ف`, `ط-و-ع`, `ك-ل-ل`, `م-ه-ن`<br>Rasm: `ولا تطع كل حلاف مهين` | Kural 14 & Tabula Rasa tam uyumlu. | Yalın Arı Türkçe. v1.1: 68:11-13 tekil zinciriyle uyum sağlandı. |
| **`68:11`** | `م-ش-ي`, `ن-م-م`, `ه-م-ز`<br>Rasm: `هماز مشاء بنميم` | 104:1 ile birlik korundu. | Duru Arı Türkçe. |
| **`68:12`** | `أ-ث-م`, `خ-ي-ر`, `ع-د-و`, `م-ن-ع`<br>Rasm: `مناع للخير معتد أثيم` | 83:12 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`68:13`** | `ب-ع-د`, `ز-ن-م`, `ع-ت-ل`<br>Rasm: `عتل بعد ذلك زنيم` | ع-ت-ل ve ز-ن-م çekirdekleri eksiksiz. | Kural 14 tam uyumlu. Kural 14: Farsça 'yabancı' -> öz Türkçe 'sığıntı'. |
| **`68:14`** | `ب-ن-ي`, `ك-و-ن`, `م-و-ل`<br>Rasm: `أن كان ذا مال وبنين` | ذَا ('edinmiş olduğu'; 'sahip' dışlandı). | Yalın Arı Türkçe. |
| **`68:15`** | `أ-و-ل`, `أ-ي-ي`, `ت-ل-و`, `س-ط-ر`, `ق-و-ل`<br>Rasm: `إذا تتلى عليه ءايتنا قال أسطير ٱلأولين` | 83:13 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`68:16`** | `خ-ر-ط-م`, `و-س-م`<br>Rasm: `سنسمه على ٱلخرطوم` | خ-ر-ط-م kilitli çekirdeği eksiksiz. | Sarsıcı Arı Türkçe. v1.1: Çapraz 'kibir' (ك-ب-ر) kaldırıldı. |
| **`68:17`** | `ب-ل-و`, `ج-ن-ن`, `ص-ب-ح`, `ص-ح-ب`, `ص-ر-م`, `ق-س-م`<br>Rasm: `إنا بلونهم كما بلونا أصحب ٱلجنة إذ أقسموا ليصرمنها مصبحين` | Kural 14: 'bahçe', 'sabah', 'yemin' dışlandı. | Akıcı Arı Türkçe. |
| **`68:18`** | `ث-ن-ي`<br>Rasm: `ولا يستثنون` | يَسْتَثْنُونَ çekirdeği eksiksiz. | Kural 14 tam uyumlu. |
| **`68:19`** | `ر-ب-ب`, `ط-و-ف`, `ن-و-م`<br>Rasm: `فطاف عليها طائف من ربك وهم نائمون` | ط-و-ف çekirdeği korundu. | Duru Arı Türkçe. |
| **`68:20`** | `ص-ب-ح`, `ص-ر-م`<br>Rasm: `فأصبحت كٱلصريم` | ص-ر-م ironik yankısı korundu. | Canlı Arı Türkçe. v1.1: Düşen كَـ benzetme edatı ('gibi') geri kazandırıldı. |
| **`68:21`** | `ص-ب-ح`, `ن-د-و`<br>Rasm: `فتنادوا مصبحين` | 68:17 ile birlik korundu. | Yalın Arı Türkçe. |
| **`68:22`** | `ح-ر-ث`, `ص-ر-م`, `غ-د-و`, `ك-و-ن`<br>Rasm: `أن ٱغدوا على حرثكم إن كنتم صرمين` | ح-ر-ث ve ص-ر-م eksiksiz. | Duru Arı Türkçe. |
| **`68:23`** | `خ-ف-ت`, `ط-ل-ق`<br>Rasm: `فٱنطلقوا وهم يتخفتون` | خ-ف-ت çekirdeği korundu. | Akıcı Arı Türkçe. |
| **`68:24`** | `د-خ-ل`, `س-ك-ن`, `ي-و-م`<br>Rasm: `أن لا يدخلنها ٱليوم عليكم مسكين` | Doğrudan, keskin Arı Türkçe. | %100 Arı Türkçe. |
| **`68:25`** | `ح-ر-د`, `غ-د-و`, `ق-د-ر`<br>Rasm: `وغدوا على حرد قدرين` | ح-ر-د kilitli çekirdeği eksiksiz. | Duru Arı Türkçe. v1.1: Arapça 'niyet' ve çapraz 'emin' (أ-م-ن) dışlandı. |
| **`68:26`** | `ر-أ-ي`, `ض-ل-ل`, `ق-و-ل`<br>Rasm: `فلما رأوها قالوا إنا لضالون` | ض-ل-ل çekirdeği eksiksiz. | Kural 14 tam uyumlu. |
| **`68:27`** | `ح-ر-م`<br>Rasm: `بل نحن محرومون` | بَلْ dönüşü eksiksiz. | Yalın Arı Türkçe. |
| **`68:28`** | `س-ب-ح`, `ق-و-ل`, `و-س-ط`<br>Rasm: `قال أوسطهم ألم أقل لكم لولا تسبحون` | و-س-ط ve س-ب-ح eksiksiz. | Duru Arı Türkçe. v1.1: Ayette olmayan yasaklı 'Rabbinizi' kaldırıldı. |
| **`68:29`** | `ر-ب-ب`, `س-ب-ح`, `ظ-ل-م`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `قالوا سبحن ربنا إنا كنا ظلمين` | ظ-ل-م birliği korundu. | Duru Arı Türkçe. |
| **`68:30`** | `ب-ع-ض`, `ق-ب-ل`, `ل-و-م`<br>Rasm: `فأقبل بعضهم على بعض يتلومون` | ل-و-م VI. bab karşılıklılığı korundu. | Akıcı Arı Türkçe. |
| **`68:31`** | `ط-غ-ي`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `قالوا يويلنا إنا كنا طغين` | ط-غ-ي birliği korundu. | Duru Arı Türkçe. |
| **`68:32`** | `ب-د-ل`, `خ-ي-ر`, `ر-ب-ب`, `ر-غ-ب`, `ع-س-ي`<br>Rasm: `عسى ربنا أن يبدلنا خيرا منها إنا إلى ربنا رغبون` | 94:8 ر-غ-ب birliği korundu. | Kural 14 tam uyumlu. v1.1: 'biz bizi' ses yığılması giderildi. |
| **`68:33`** | `أ-خ-ر`, `ع-ذ-ب`, `ع-ل-م`, `ك-ب-ر`, `ك-و-ن`<br>Rasm: `كذلك ٱلعذاب ولعذاب ٱلءاخرة أكبر لو كانوا يعلمون` | 71:4 ile uyumlu kesik şart. | Duru Arı Türkçe. |
| **`68:34`** | `ج-ن-ن`, `ر-ب-ب`, `ع-ن-د`, `ن-ع-م`, `و-ق-ي`<br>Rasm: `إن للمتقين عند ربهم جنت ٱلنعيم` | 70:38 ile %100 ifade birliği. | Yalın Arı Türkçe. |
| **`68:35`** | `ج-ر-م`, `ج-ع-ل`, `س-ل-م`<br>Rasm: `أفنجعل ٱلمسلمين كٱلمجرمين` | س-ل-م ↔ ج-ر-م keskin soru. | Duru Arı Türkçe. Kural 14: Arapça 'teslim' -> 'esenlik içinde kendini bütünüyle verenler' (72:14 v1.1 uyumu). |
| **`68:36`** | `ح-ك-م`, `ك-ي-ف`<br>Rasm: `ما لكم كيف تحكمون` | Yalın ve sarsıcı soru. | %100 Arı Türkçe. |
| **`68:37`** | `د-ر-س`, `ك-ت-ب`<br>Rasm: `أم لكم كتب فيه تدرسون` | Kural 14: 'ders' dışlandı. | Duru Arı Türkçe. |
| **`68:38`** | `خ-ي-ر`<br>Rasm: `إن لكم فيه لما تخيرون` | Akıcı bağlantı. | %100 Arı Türkçe. |
| **`68:39`** | `ب-ل-غ`, `ح-ك-م`, `ق-و-م`, `ي-م-ن`, `ي-و-م`<br>Rasm: `أم لكم أيمن علينا بلغة إلى يوم ٱلقيمة إن لكم لما تحكمون` | Tabula Rasa ('yemin' dışlandı) tam uyumlu. | Duru Arı Türkçe. |
| **`68:40`** | `ز-ع-م`, `س-أ-ل`<br>Rasm: `سلهم أيهم بذلك زعيم` | ز-ع-م çekirdeği eksiksiz. | Kural 14 tam uyumlu. |
| **`68:41`** | `أ-ت-ي`, `ش-ر-ك`, `ص-د-ق`, `ك-و-ن`<br>Rasm: `أم لهم شركاء فليأتوا بشركائهم إن كانوا صدقين` | Yalın ve keskin. | %100 Arı Türkçe. |
| **`68:42`** | `د-ع-و`, `س-ج-د`, `س-و-ق`, `ط-و-ع`, `ك-ش-ف`, `ي-و-م`<br>Rasm: `يوم يكشف عن ساق ويدعون إلى ٱلسجود فلا يستطيعون` | Deyim doğallığı ve Glossary س-ج-د uyumu eksiksiz. | Canlı Arı Türkçe. v1.1: Farsça 'paça' -> öz Türkçe 'baldır' (75:29 uyumu). |
| **`68:43`** | `ب-ص-ر`, `خ-ش-ع`, `د-ع-و`, `ذ-ل-ل`, `ر-ه-ق`, `س-ج-د`, `س-ل-م`, `ك-و-ن`<br>Rasm: `خشعة أبصرهم ترهقهم ذلة وقد كانوا يدعون إلى ٱلسجود وهم سلمون` | 70:44 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`68:44`** | `ح-د-ث`, `ح-ي-ث`, `د-ر-ج`, `ع-ل-م`, `ك-ذ-ب`, `و-ذ-ر`<br>Rasm: `فذرنى ومن يكذب بهذا ٱلحديث سنستدرجهم من حيث لا يعلمون` | د-ر-ج çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`68:45`** | `ك-ي-د`, `م-ت-ن`, `م-ل-و`<br>Rasm: `وأملى لهم إن كيدى متين` | 86:15-16 ك-ي-د birliği korundu. | Güçlü Arı Türkçe. |
| **`68:46`** | `أ-ج-ر`, `ث-ق-ل`, `س-أ-ل`, `غ-ر-م`<br>Rasm: `أم تسـلهم أجرا فهم من مغرم مثقلون` | غ-ر-م ve ث-ق-ل çekirdekleri eksiksiz. | Duru Arı Türkçe. |
| **`68:47`** | `ع-ن-د`, `غ-ي-ب`, `ك-ت-ب`<br>Rasm: `أم عندهم ٱلغيب فهم يكتبون` | غ-ي-ب birliği korundu. | Yalın soru. |
| **`68:48`** | `ح-ك-م`, `ح-و-ت`, `ر-ب-ب`, `ص-ب-ر`, `ص-ح-ب`, `ك-ظ-م`, `ك-و-ن`, `ن-د-و`<br>Rasm: `فٱصبر لحكم ربك ولا تكن كصاحب ٱلحوت إذ نادى وهو مكظوم` | 76:24 ve ك-ظ-م kilitli çekirdeği eksiksiz. | Duru ve güçlü Arı Türkçe. v1.1: Çapraz 'keder' (ك-د-ر) -> öz Türkçe 'üzüntü'. |
| **`68:49`** | `د-ر-ك`, `ذ-م-م`, `ر-ب-ب`, `ع-ر-ي`, `ن-ب-ذ`, `ن-ع-م`<br>Rasm: `لولا أن تدركه نعمة من ربه لنبذ بٱلعراء وهو مذموم` | ع-ر-ي kilitli çekirdeği eksiksiz. | Akıcı Arı Türkçe. |
| **`68:50`** | `ج-ب-ي`, `ج-ع-ل`, `ر-ب-ب`, `ص-ل-ح`<br>Rasm: `فٱجتبه ربه فجعله من ٱلصلحين` | ج-ب-ي çekirdeği korundu. | Duru Arı Türkçe. |
| **`68:51`** | `ب-ص-ر`, `ج-ن-ن`, `ذ-ك-ر`, `ز-ل-ق`, `س-م-ع`, `ق-و-ل`, `ك-ف-ر`, `ك-و-د`<br>Rasm: `وإن يكاد ٱلذين كفروا ليزلقونك بأبصرهم لما سمعوا ٱلذكر ويقولون إنه لمجنون` | 68:2 ile kapanış simetrisi kuruldu. | Canlı Arı Türkçe. |
| **`68:52`** | `ذ-ك-ر`, `ع-ل-م`<br>Rasm: `وما هو إلا ذكر للعلمين` | 81:27 ile %100 ifade birliği. | Duru, görkemli kapanış. |

---

## 69. Hâkka Suresi (الحاقة — `69:1`–`69:52`)
- **Kaynak:** `surahs/069_hakka.json` | **Ayet Sayısı:** `52` | **Benzersiz Kök:** `113` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`69:1-12`:** Sarsılmaz gerçekliğiyle gerçekleşecek olan gün; Semûd, Âd, Firavun ve taşkın sulara karşı gemide taşınış anımsatması
- **`69:13-37`:** Tek boru üfleyişiyle yeryüzü ve dağların dümdüz ezilişi; yazılı belgesi sağından verilenle solundan verilenin Mesânî tablosu
- **`69:38-52`:** Görülen ve görülmeyenler üzerine tanıklıkla sözün değerli bir elçinin taşıdığı indirim oluşu, kesinlik gerçeği ve Rabbin adını arındırma

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`69:1`** | `ح-ق-ق`<br>Rasm: `ٱلحاقة` | 101:1 ile paralel çarpıcı açılış. | Güçlü Arı Türkçe. |
| **`69:2`** | `ح-ق-ق`<br>Rasm: `ما ٱلحاقة` | 101:2 uyumu eksiksiz. | Yalın Arı Türkçe. |
| **`69:3`** | `ح-ق-ق`, `د-ر-ي`<br>Rasm: `وما أدرىك ما ٱلحاقة` | 101:3 ile %100 ifade birliği. | Kural 14 tam uyumlu. |
| **`69:4`** | `ع-و-د`, `ق-ر-ع`, `ك-ذ-ب`<br>Rasm: `كذبت ثمود وعاد بٱلقارعة` | 101:1 ile %100 kök birliği. | Duru Arı Türkçe. |
| **`69:5`** | `ط-غ-ي`, `ه-ل-ك`<br>Rasm: `فأما ثمود فأهلكوا بٱلطاغية` | ط-غ-ي ve ه-ل-ك eksiksiz. | Yalın Arı Türkçe. |
| **`69:6`** | `ر-و-ح`, `ص-ر-ص-ر`, `ع-ت-و`, `ع-و-د`, `ه-ل-ك`<br>Rasm: `وأما عاد فأهلكوا بريح صرصر عاتية` | ص-ر-ص-ر kilitli çekirdeği eksiksiz. | Güçlü Arı Türkçe. |
| **`69:7`** | `ث-م-ن`, `ح-س-م`, `خ-و-ي`, `ر-أ-ي`, `س-ب-ع`, `س-خ-ر`, `ص-ر-ع`, `ع-ج-ز`, `ق-و-م`, `ل-ي-ل`, `ن-خ-ل`, `ي-و-م`<br>Rasm: `سخرها عليهم سبع ليال وثمنية أيام حسوما فترى ٱلقوم فيها صرعى كأنهم أعجاز نخل خاوية` | ح-س-م, ص-ر-ع ve خ-و-ي çekirdekleri eksiksiz. | Kural 14 tam uyumlu. |
| **`69:8`** | `ب-ق-ي`, `ر-أ-ي`<br>Rasm: `فهل ترى لهم من باقية` | Yalın ve sarsıcı soru. | %100 Arı Türkçe. |
| **`69:9`** | `أ-ف-ك`, `ج-ي-أ`, `خ-ط-أ`, `ق-ب-ل`<br>Rasm: `وجاء فرعون ومن قبله وٱلمؤتفكت بٱلخاطئة` | أ-ف-ك ve خ-ط-أ çekirdekleri eksiksiz. | Duru Arı Türkçe. |
| **`69:10`** | `أ-خ-ذ`, `ر-ب-ب`, `ر-ب-و`, `ر-س-ل`, `ع-ص-ي`<br>Rasm: `فعصوا رسول ربهم فأخذهم أخذة رابية` | 73:16 ile paralel kurgu korundu. | Akıcı Arı Türkçe. |
| **`69:11`** | `ج-ر-ي`, `ح-م-ل`, `ط-غ-ي`, `م-و-ه`<br>Rasm: `إنا لما طغا ٱلماء حملنكم فى ٱلجارية` | ط-غ-ي kozmik kullanımı eksiksiz. | Duru Arı Türkçe. |
| **`69:12`** | `أ-ذ-ن`, `ج-ع-ل`, `ذ-ك-ر`, `و-ع-ي`<br>Rasm: `لنجعلها لكم تذكرة وتعيها أذن وعية` | و-ع-ي 70:18/84:23 ile kök birliği korundu. | Akıcı Arı Türkçe. v1.1: Tekil أُذُنٌ وَٰعِيَةٌ uyumu sağlandı. |
| **`69:13`** | `ص-و-ر`, `ن-ف-خ`, `و-ح-د`<br>Rasm: `فإذا نفخ فى ٱلصور نفخة وحدة` | 78:18 ile birlik korundu. | Yalın Arı Türkçe. |
| **`69:14`** | `أ-ر-ض`, `ج-ب-ل`, `ح-م-ل`, `د-ك-ك`, `و-ح-د`<br>Rasm: `وحملت ٱلأرض وٱلجبال فدكتا دكة وحدة` | 89:21 د-ك-ك birliği korundu. | Güçlü Arı Türkçe. |
| **`69:15`** | `و-ق-ع`<br>Rasm: `فيومئذ وقعت ٱلواقعة` | و-ق-ع ikilemesi korundu. | Duru Arı Türkçe. |
| **`69:16`** | `س-م-و`, `ش-ق-ق`, `و-ه-ي`<br>Rasm: `وٱنشقت ٱلسماء فهى يومئذ واهية` | و-ه-ي kilitli çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`69:17`** | `ث-م-ن`, `ح-م-ل`, `ر-ب-ب`, `ر-ج-و`, `ع-ر-ش`, `ف-و-ق`, `م-ل-ك`<br>Rasm: `وٱلملك على أرجائها ويحمل عرش ربك فوقهم يومئذ ثمنية` | Kural 14: 'taht' ve 'melek' dışlandı. | Duru Arı Türkçe. v1.1: Farsça 'kenar' -> Arı Türkçe 'uç kıyı'. |
| **`69:18`** | `خ-ف-ي`, `ع-ر-ض`<br>Rasm: `يومئذ تعرضون لا تخفى منكم خافية` | خ-ف-ي kök yankısı korundu. | Yalın ve güçlü Arı Türkçe. |
| **`69:19`** | `أ-ت-ي`, `ق-ر-أ`, `ق-و-ل`, `ك-ت-ب`, `ي-م-ن`<br>Rasm: `فأما من أوتى كتبه بيمينه فيقول هاؤم ٱقرءوا كتبيه` | 84:7 ve Glossary v1.5 ile %100 birlik. | Canlı Arı Türkçe. |
| **`69:20`** | `ح-س-ب`, `ظ-ن-ن`, `ل-ق-ي`<br>Rasm: `إنى ظننت أنى ملق حسابيه` | ح-س-ب birliği korundu. | Duru Arı Türkçe. v1.1: ظ-ن-ن (ع-ل-م'den ayrı olarak) 'kesin kanı içindeydim'. |
| **`69:21`** | `ر-ض-و`, `ع-ي-ش`<br>Rasm: `فهو فى عيشة راضية` | 101:7 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`69:22`** | `ج-ن-ن`, `ع-ل-و`<br>Rasm: `فى جنة عالية` | 88:10 ile %100 ifade birliği. | Yalın Arı Türkçe. |
| **`69:23`** | `د-ن-و`, `ق-ط-ف`<br>Rasm: `قطوفها دانية` | 76:14 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`69:24`** | `أ-ك-ل`, `خ-ل-و`, `س-ل-ف`, `ش-ر-ب`, `ه-ن-أ`, `ي-و-م`<br>Rasm: `كلوا وٱشربوا هنيـا بما أسلفتم فى ٱلأيام ٱلخالية` | 77:43 v1.1 ile %100 ifade birliği. | Akıcı Arı Türkçe. |
| **`69:25`** | `أ-ت-ي`, `ش-م-ل`, `ق-و-ل`, `ك-ت-ب`<br>Rasm: `وأما من أوتى كتبه بشماله فيقول يليتنى لم أوت كتبيه` | 69:19 ↔ 69:25 Mesânî karşıtlığı kuruldu. | Kural 14 tam uyumlu. v1.1: 'Ah' ünlemi çıkarıldı (69:27 uyumu). |
| **`69:26`** | `ح-س-ب`, `د-ر-ي`<br>Rasm: `ولم أدر ما حسابيه` | 69:20 ↔ 69:26 simetrisi korundu. | Yalın Arı Türkçe. |
| **`69:27`** | `ق-ض-ي`, `ك-و-ن`<br>Rasm: `يليتها كانت ٱلقاضية` | ٱلْقَاضِيَةَ sonlandırıcı ölüm vurgusu korundu. | Kural 14 tam uyumlu. |
| **`69:28`** | `غ-ن-ي`, `م-و-ل`<br>Rasm: `ما أغنى عنى ماليه` | 111:2 ve 92:11 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`69:29`** | `س-ل-ط`, `ه-ل-ك`<br>Rasm: `هلك عنى سلطنيه` | س-ل-ط çekirdeği eksiksiz. | Güçlü Arı Türkçe. |
| **`69:30`** | `أ-خ-ذ`, `غ-ل-ل`<br>Rasm: `خذوه فغلوه` | 76:4 غ-ل-ل birliği korundu. | Keskin Arı Türkçe. |
| **`69:31`** | `ج-ح-م`, `ص-ل-ي`<br>Rasm: `ثم ٱلجحيم صلوه` | ج-ح-م birliği korundu. | Yalın Arı Türkçe. |
| **`69:32`** | `ذ-ر-ع`, `س-ب-ع`, `س-ل-س-ل`, `س-ل-ك`<br>Rasm: `ثم فى سلسلة ذرعها سبعون ذراعا فٱسلكوه` | 76:4 v1.1 ile %100 birlik. | Kural 14 tam uyumlu. v1.1: Farsça 'arşın' -> öz Türkçe 'kol boyu'. |
| **`69:33`** | `أ-ل-ه`, `أ-م-ن`, `ع-ظ-م`, `ك-و-ن`<br>Rasm: `إنه كان لا يؤمن بٱلله ٱلعظيم` | Glossary birliği korundu. | Duru Arı Türkçe. |
| **`69:34`** | `ح-ض-ض`, `س-ك-ن`, `ط-ع-م`<br>Rasm: `ولا يحض على طعام ٱلمسكين` | 107:3 ve 89:18 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`69:35`** | `ح-م-م`, `ل-ي-س`, `ي-و-م`<br>Rasm: `فليس له ٱليوم ههنا حميم` | 70:10 ile birlik korundu. | Yalın Arı Türkçe. v1.1: Farsça 'dost' -> öz Türkçe 'gönüldaş'. |
| **`69:36`** | `ط-ع-م`, `غ-س-ل`<br>Rasm: `ولا طعام إلا من غسلين` | غ-س-ل somut çekirdeği korundu. | Duru Arı Türkçe. |
| **`69:37`** | `أ-ك-ل`, `خ-ط-أ`<br>Rasm: `لا يأكله إلا ٱلخطـون` | 96:16 ile %100 ifade birliği. | Keskin Arı Türkçe. |
| **`69:38`** | `ب-ص-ر`, `ق-س-م`<br>Rasm: `فلا أقسم بما تبصرون` | 84:16/81:15 uyumu korundu. | Yalın Arı Türkçe. |
| **`69:39`** | `ب-ص-ر`<br>Rasm: `وما لا تبصرون` | Mesânî ikilisi yalın korundu. | %100 Arı Türkçe. |
| **`69:40`** | `ر-س-ل`, `ق-و-ل`, `ك-ر-م`<br>Rasm: `إنه لقول رسول كريم` | 81:19 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`69:41`** | `أ-م-ن`, `ش-ع-ر`, `ق-ل-ل`, `ق-و-ل`<br>Rasm: `وما هو بقول شاعر قليلا ما تؤمنون` | Kural 14: 'şair' dışlandı. | Yalın Arı Türkçe. |
| **`69:42`** | `ذ-ك-ر`, `ق-ل-ل`, `ق-و-ل`, `ك-ه-ن`<br>Rasm: `ولا بقول كاهن قليلا ما تذكرون` | Kural 14: 'kâhin' dışlandı. | Duru Arı Türkçe. |
| **`69:43`** | `ر-ب-ب`, `ع-ل-م`, `ن-ز-ل`<br>Rasm: `تنزيل من رب ٱلعلمين` | 1:2 ve 76:23 v1.1 sabit kalıpları %100 korundu. | Kural 14 tam uyumlu. |
| **`69:44`** | `ب-ع-ض`, `ق-و-ل`<br>Rasm: `ولو تقول علينا بعض ٱلأقاويل` | تَقَوَّلَ çekirdeği eksiksiz. | Kural 14 tam uyumlu. |
| **`69:45`** | `أ-خ-ذ`, `ي-م-ن`<br>Rasm: `لأخذنا منه بٱليمين` | لَـ vurgusu korundu. | Yalın Arı Türkçe. |
| **`69:46`** | `ق-ط-ع`, `و-ت-ن`<br>Rasm: `ثم لقطعنا منه ٱلوتين` | و-ت-ن kilitli çekirdeği eksiksiz. | Sarsıcı Arı Türkçe. v1.1: Farsça 'şah' -> öz Türkçe 'ana atardamar'. |
| **`69:47`** | `أ-ح-د`, `ح-ج-ز`<br>Rasm: `فما منكم من أحد عنه حجزين` | ح-ج-ز çekirdeği korundu. | Duru Arı Türkçe. |
| **`69:48`** | `ذ-ك-ر`, `و-ق-ي`<br>Rasm: `وإنه لتذكرة للمتقين` | Glossary birliği korundu. | Yalın Arı Türkçe. |
| **`69:49`** | `ع-ل-م`, `ك-ذ-ب`<br>Rasm: `وإنا لنعلم أن منكم مكذبين` | Yalın ve doğrudan. | %100 Arı Türkçe. |
| **`69:50`** | `ح-س-ر`, `ك-ف-ر`<br>Rasm: `وإنه لحسرة على ٱلكفرين` | ح-س-ر çekirdeği korundu. | Duru Arı Türkçe. |
| **`69:51`** | `ح-ق-ق`, `ي-ق-ن`<br>Rasm: `وإنه لحق ٱليقين` | حَقُّ ٱلْيَقِينِ doruk vurgusu korundu. | Güçlü Arı Türkçe. v1.1: 'kesinkes kesinliğin' ses çakışması giderildi. |
| **`69:52`** | `ر-ب-ب`, `س-ب-ح`, `س-م-و`, `ع-ظ-م`<br>Rasm: `فسبح بٱسم ربك ٱلعظيم` | 87:1 ile paralel kapanış. | Duru, görkemli final. |

---

## 70. Meâric Suresi (المعارج — `70:1`–`70:44`)
- **Kaynak:** `surahs/070_mearic.json` | **Ayet Sayısı:** `44` | **Benzersiz Kök:** `105` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`70:1-18`:** Gerçekleşecek sıkıntının yükseliş basamaklarını elinde tutan Allah'tan gelişi, elli bin yıllık gün, suçlunun kurtulmalık arayışı ve yalazlanan ateş
- **`70:19-35`:** İnsanın darlıkta sızlanıp bollukta esirgeyen savrulgan yapısı karşısında yöneliş bağını sürdüren, paylaşan ve tanıklığında dimdik duranların esenlik koruları
- **`70:36-44`:** Öbek öbek çevrede koşuşan üstünü örtücülerin uyarılışı, doğularla batıların Rabbi üzerine tanıklık ve gömütlerden baş eğik çıkış günü

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`70:1`** | `س-أ-ل`, `ع-ذ-ب`, `و-ق-ع`<br>Rasm: `سأل سائل بعذاب واقع` | Yalın açılış eksiksiz. | Duru Arı Türkçe. |
| **`70:2`** | `د-ف-ع`, `ك-ف-ر`, `ل-ي-س`<br>Rasm: `للكفرين ليس له دافع` | دَافِعٌ çekirdeği korundu. | Yalın Arı Türkçe. |
| **`70:3`** | `أ-ل-ه`, `ع-ر-ج`<br>Rasm: `من ٱلله ذى ٱلمعارج` | ع-ر-ج çekirdeği eksiksiz; 'sahip' dışlandı. | Kural 14 tam uyumlu. |
| **`70:4`** | `أ-ل-ف`, `خ-م-س`, `ر-و-ح`, `س-ن-و`, `ع-ر-ج`, `ق-د-ر`, `ك-و-ن`, `م-ل-ك`, `ي-و-م`<br>Rasm: `تعرج ٱلملئكة وٱلروح إليه فى يوم كان مقداره خمسين ألف سنة` | 97:4 ve 78:38 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`70:5`** | `ج-م-ل`, `ص-ب-ر`<br>Rasm: `فٱصبر صبرا جميلا` | صَبْرًا جَمِيلًا vurgusu korundu. | Yalın ve güçlü Arı Türkçe. |
| **`70:6`** | `ب-ع-د`, `ر-أ-ي`<br>Rasm: `إنهم يرونه بعيدا` | 70:7 ile Mesânî karşıtlığı kuruldu. | Duru Arı Türkçe. |
| **`70:7`** | `ر-أ-ي`, `ق-ر-ب`<br>Rasm: `ونرىه قريبا` | 70:6 ↔ 70:7 keskin simetri. | %100 Arı Türkçe. |
| **`70:8`** | `س-م-و`, `ك-و-ن`, `م-ه-ل`, `ي-و-م`<br>Rasm: `يوم تكون ٱلسماء كٱلمهل` | م-ه-ل somut çekirdeği korundu; 'tortu' dışlandı. | Duru Arı Türkçe. |
| **`70:9`** | `ج-ب-ل`, `ع-ه-ن`, `ك-و-ن`<br>Rasm: `وتكون ٱلجبال كٱلعهن` | 101:5 ile %100 ifade birliği. | Kural 14 tam uyumlu. |
| **`70:10`** | `ح-م-م`, `س-أ-ل`<br>Rasm: `ولا يسـل حميم حميما` | ح-م-م yakınlık dalı korundu. | Duru Arı Türkçe. v1.1: Farsça 'dost' -> öz Türkçe 'gönüldaş' (69:35 uyumu). |
| **`70:11`** | `ب-ص-ر`, `ب-ن-ي`, `ج-ر-م`, `ع-ذ-ب`, `ف-د-ي`, `و-د-د`<br>Rasm: `يبصرونهم يود ٱلمجرم لو يفتدى من عذاب يومئذ ببنيه` | ف-د-ي ('kurtulmalık') Arı Türkçe kuruldu. | Duru Arı Türkçe. v1.1: Öbek kayması yanılsaması düzeltildi. |
| **`70:12`** | `أ-خ-و`, `ص-ح-ب`<br>Rasm: `وصحبته وأخيه` | 80:34-36 ile %100 ifade birliği. | Yalın Arı Türkçe. |
| **`70:13`** | `أ-و-ي`, `ف-ص-ل`<br>Rasm: `وفصيلته ٱلتى تـويه` | ف-ص-ل topluluk çekirdeği korundu. | Duru Arı Türkçe. |
| **`70:14`** | `أ-ر-ض`, `ج-م-ع`, `ن-ج-و`<br>Rasm: `ومن فى ٱلأرض جميعا ثم ينجيه` | ن-ج-و ve ثُمَّ sıralaması eksiksiz. | Kural 14 tam uyumlu. |
| **`70:15`** | *(köksüz)*<br>Rasm: `كلا إنها لظى` | 92:14 ile %100 birlik. | Keskin Arı Türkçe. |
| **`70:16`** | `ش-و-ي`, `ن-ز-ع`<br>Rasm: `نزاعة للشوى` | ش-و-ي kilitli çekirdeği eksiksiz. | Sarsıcı Arı Türkçe. v1.1: Arapça 'uzuv' -> Arı Türkçe 'el ayak uçları'. |
| **`70:17`** | `د-ب-ر`, `د-ع-و`, `و-ل-ي`<br>Rasm: `تدعوا من أدبر وتولى` | د-ب-ر ve و-ل-ي eksiksiz. | Duru Arı Türkçe. |
| **`70:18`** | `ج-م-ع`, `و-ع-ي`<br>Rasm: `وجمع فأوعى` | 84:23 و-ع-ي birliği korundu. | Yalın Arı Türkçe. v1.1: Çift '-ıp' yığılması ve fazladan 'esirgeyen' giderildi. |
| **`70:19`** | `أ-ن-س`, `خ-ل-ق`, `ه-ل-ع`<br>Rasm: `إن ٱلإنسن خلق هلوعا` | ه-ل-ع çekirdeği 70:20-21 ile bütüncül kuruldu. | Kural 14 tam uyumlu. v1.1: Farsça 'çabuk' ve 'savrulup... savrulan' tekrarı giderildi. |
| **`70:20`** | `ج-ز-ع`, `ش-ر-ر`, `م-س-س`<br>Rasm: `إذا مسه ٱلشر جزوعا` | ج-ز-ع kilitli çekirdeği eksiksiz. | Akıcı Arı Türkçe. |
| **`70:21`** | `خ-ي-ر`, `م-س-س`, `م-ن-ع`<br>Rasm: `وإذا مسه ٱلخير منوعا` | 70:20 ↔ 70:21 Mesânî karşıtlığı korundu. | Kural 14 tam uyumlu. |
| **`70:22`** | `ص-ل-و`<br>Rasm: `إلا ٱلمصلين` | 74:43 ile birebir uyum. | Duru Arı Türkçe. |
| **`70:23`** | `د-و-م`, `ص-ل-و`<br>Rasm: `ٱلذين هم على صلاتهم دائمون` | Kural 14 tam uyumlu. | Yalın Arı Türkçe. |
| **`70:24`** | `ح-ق-ق`, `ع-ل-م`, `م-و-ل`<br>Rasm: `وٱلذين فى أمولهم حق معلوم` | 51:19 ile paralel yapı korundu. | Duru Arı Türkçe. |
| **`70:25`** | `ح-ر-م`, `س-أ-ل`<br>Rasm: `للسائل وٱلمحروم` | 93:10 ile %100 ifade birliği. | Yalın Arı Türkçe. |
| **`70:26`** | `د-ي-ن`, `ص-د-ق`, `ي-و-م`<br>Rasm: `وٱلذين يصدقون بيوم ٱلدين` | 1:4 ve Glossary birliği korundu. | Duru Arı Türkçe. |
| **`70:27`** | `ر-ب-ب`, `ش-ف-ق`, `ع-ذ-ب`<br>Rasm: `وٱلذين هم من عذاب ربهم مشفقون` | ش-ف-ق kilitli çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`70:28`** | `أ-م-ن`, `ر-ب-ب`, `ع-ذ-ب`, `غ-ي-ر`<br>Rasm: `إن عذاب ربهم غير مأمون` | Ara açıklama tireyle parantezsiz (Kural 13) kuruldu. | Kural 13 tam uyumlu. |
| **`70:29`** | `ح-ف-ظ`, `ف-ر-ج`<br>Rasm: `وٱلذين هم لفروجهم حفظون` | Duru ve saygın Arı Türkçe. | %100 Arı Türkçe. |
| **`70:30`** | `ز-و-ج`, `غ-ي-ر`, `ل-و-م`, `م-ل-ك`, `ي-م-ن`<br>Rasm: `إلا على أزوجهم أو ما ملكت أيمنهم فإنهم غير ملومين` | Yasaklı 'yemin' dışlandı. | Duru Arı Türkçe. |
| **`70:31`** | `ب-غ-ي`, `ع-د-و`, `و-ر-ي`<br>Rasm: `فمن ٱبتغى وراء ذلك فأولئك هم ٱلعادون` | 83:12 ile birlik korundu. | Keskin Arı Türkçe. |
| **`70:32`** | `أ-م-ن`, `ر-ع-ي`, `ع-ه-د`<br>Rasm: `وٱلذين هم لأمنتهم وعهدهم رعون` | أ-م-ن, ع-ه-د ve ر-ع-ي çekirdekleri eksiksiz. | Kural 14 tam uyumlu. |
| **`70:33`** | `ش-ه-د`, `ق-و-م`<br>Rasm: `وٱلذين هم بشهدتهم قائمون` | ش-ه-د ve ق-و-م birliği eksiksiz. | Duru Arı Türkçe. |
| **`70:34`** | `ح-ف-ظ`, `ص-ل-و`<br>Rasm: `وٱلذين هم على صلاتهم يحافظون` | 70:22-23 ile kapsayıcı çerçeve kapandı. | Yalın Arı Türkçe. |
| **`70:35`** | `ج-ن-ن`, `ك-ر-م`<br>Rasm: `أولئك فى جنت مكرمون` | Glossary v1.5 ile %100 birlik. | Duru Arı Türkçe. |
| **`70:36`** | `ق-ب-ل`, `ك-ف-ر`, `ه-ط-ع`<br>Rasm: `فمال ٱلذين كفروا قبلك مهطعين` | ه-ط-ع kilitli çekirdeği eksiksiz. | Canlı Arı Türkçe. |
| **`70:37`** | `ش-م-ل`, `ع-ز-و`, `ي-م-ن`<br>Rasm: `عن ٱليمين وعن ٱلشمال عزين` | ع-ز-و çekirdeği korundu. | Yalın Arı Türkçe. |
| **`70:38`** | `ج-ن-ن`, `د-خ-ل`, `ط-م-ع`, `ك-ل-ل`, `م-ر-أ`, `ن-ع-م`<br>Rasm: `أيطمع كل ٱمرئ منهم أن يدخل جنة نعيم` | Kural 14 tam uyumlu. | Duru Arı Türkçe. |
| **`70:39`** | `خ-ل-ق`, `ع-ل-م`<br>Rasm: `كلا إنا خلقنهم مما يعلمون` | مِمَّا يَعْلَمُونَ kinayeli öz vurgusu korundu. | Kural 14 tam uyumlu. |
| **`70:40`** | `ر-ب-ب`, `ش-ر-ق`, `غ-ر-ب`, `ق-د-ر`, `ق-س-م`<br>Rasm: `فلا أقسم برب ٱلمشرق وٱلمغرب إنا لقدرون` | 73:9 ile %100 ifade birliği. | Güçlü Arı Türkçe. |
| **`70:41`** | `ب-د-ل`, `خ-ي-ر`, `س-ب-ق`<br>Rasm: `على أن نبدل خيرا منهم وما نحن بمسبوقين` | مَسْبُوقِينَ çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`70:42`** | `خ-و-ض`, `ل-ع-ب`, `ل-ق-ي`, `و-ذ-ر`, `و-ع-د`, `ي-و-م`<br>Rasm: `فذرهم يخوضوا ويلعبوا حتى يلقوا يومهم ٱلذى يوعدون` | 74:45 ile kök birliği korundu. | Akıcı Arı Türkçe. |
| **`70:43`** | `ج-د-ث`, `خ-ر-ج`, `س-ر-ع`, `ن-ص-ب`, `و-ف-ض`, `ي-و-م`<br>Rasm: `يوم يخرجون من ٱلأجداث سراعا كأنهم إلى نصب يوفضون` | و-ف-ض kilitli çekirdeği eksiksiz. | Canlı Arı Türkçe. v1.1: Arapça 'hedef' -> 'dikili taş', 'hızla' -> 'ivedilikle'. |
| **`70:44`** | `ب-ص-ر`, `خ-ش-ع`, `ذ-ل-ل`, `ر-ه-ق`, `ك-و-ن`, `و-ع-د`, `ي-و-م`<br>Rasm: `خشعة أبصرهم ترهقهم ذلة ذلك ٱليوم ٱلذى كانوا يوعدون` | 80:41 ر-ه-ق ve 79:9 خ-ش-ع birliği korundu. | Vurucu ve duru kapanış. |

---

## 71. Nûh Suresi (نوح — `71:1`–`71:28`)
- **Kaynak:** `surahs/071_nuh.json` | **Ayet Sayısı:** `28` | **Benzersiz Kök:** `87` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`71:1-4`:** Nûh'un kendi topluluğunu acı sıkıntı gelmeden önce uyarması ve Allah'a gönülden boyun eğip sakınmaya çağrısı
- **`71:5-20`:** Nûh'un gece gündüz, açık ve gizli çağrısı; yanlışları örten koruma dilemenin yağmur ve bolluk getirişi; katmanlı gökler ve yeryüzü geçitleri
- **`71:21-28`:** Topluluğun baş kaldırıp Vedd, Suvâ, Yeğûs, Yeûk ve Nesr'e sarılışı, suya boğuluşları ve Nûh'un sağlam güvene erenler için koruma dileği

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`71:1`** | `أ-ت-ي`, `أ-ل-م`, `ر-س-ل`, `ع-ذ-ب`, `ق-ب-ل`, `ق-و-م`, `ن-ذ-ر`<br>Rasm: `إنا أرسلنا نوحا إلى قومه أن أنذر قومك من قبل أن يأتيهم عذاب أليم` | Yalın giriş cümlesi eksiksiz. | Duru Arı Türkçe. |
| **`71:2`** | `ب-ي-ن`, `ق-و-ل`, `ق-و-م`, `ن-ذ-ر`<br>Rasm: `قال يقوم إنى لكم نذير مبين` | Yalın ve doğrudan. | %100 Arı Türkçe. |
| **`71:3`** | `أ-ل-ه`, `ط-و-ع`, `ع-ب-د`, `و-ق-ي`<br>Rasm: `أن ٱعبدوا ٱلله وٱتقوه وأطيعون` | Glossary üçlüsü %100 korundu. | Duru Arı Türkçe. |
| **`71:4`** | `أ-ج-ل`, `أ-خ-ر`, `أ-ل-ه`, `ج-ي-أ`, `ذ-ن-ب`, `س-م-و`, `ع-ل-م`, `غ-ف-ر`, `ك-و-ن`<br>Rasm: `يغفر لكم من ذنوبكم ويؤخركم إلى أجل مسمى إن أجل ٱلله إذا جاء لا يؤخر لو كنتم تعلمون` | مِن ذُنُوبِكُمْ ve أَجَلٍ مُّسَمًّى inceliği eksiksiz. | Akıcı Arı Türkçe. |
| **`71:5`** | `د-ع-و`, `ر-ب-ب`, `ق-و-ل`, `ق-و-م`, `ل-ي-ل`, `ن-ه-ر`<br>Rasm: `قال رب إنى دعوت قومى ليلا ونهارا` | Yalın ve içten yakarış. | %100 Arı Türkçe. |
| **`71:6`** | `د-ع-و`, `ز-ي-د`, `ف-ر-ر`<br>Rasm: `فلم يزدهم دعاءى إلا فرارا` | دُعَآءِى ↔ فِرَارًا Mesânî karşıtlığı korundu. | Kural 14 tam uyumlu. |
| **`71:7`** | `أ-ذ-ن`, `ث-و-ب`, `ج-ع-ل`, `د-ع-و`, `ص-ب-ع`, `ص-ر-ر`, `غ-ش-و`, `غ-ف-ر`, `ك-ب-ر`, `ك-ل-ل`<br>Rasm: `وإنى كلما دعوتهم لتغفر لهم جعلوا أصبعهم فى ءاذانهم وٱستغشوا ثيابهم وأصروا وٱستكبروا ٱستكبارا` | كُلَّمَا ('ne kez') Farsça 'her' kullanılmadan kuruldu. | Kural 14 tam uyumlu. v1.1: 'ne kez' -> akıcı 'kaç kez'. |
| **`71:8`** | `ج-ه-ر`, `د-ع-و`<br>Rasm: `ثم إنى دعوتهم جهارا` | ج-ه-ر çekirdeği eksiksiz. | Yalın Arı Türkçe. |
| **`71:9`** | `س-ر-ر`, `ع-ل-ن`<br>Rasm: `ثم إنى أعلنت لهم وأسررت لهم إسرارا` | ع-ل-ن ↔ س-ر-ر Mesânî karşıtlığı korundu. | Duru Arı Türkçe. v1.1: Farsça 'hem' ve و-س-و-س alanından 'fısıldayarak' kaldırıldı. |
| **`71:10`** | `ر-ب-ب`, `غ-ف-ر`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `فقلت ٱستغفروا ربكم إنه كان غفارا` | Glossary birliği korundu. | Duru Arı Türkçe. |
| **`71:11`** | `د-ر-ر`, `ر-س-ل`, `س-م-و`<br>Rasm: `يرسل ٱلسماء عليكم مدرارا` | د-ر-ر kilitli çekirdeği eksiksiz. | Canlı Arı Türkçe. |
| **`71:12`** | `ب-ن-ي`, `ج-ع-ل`, `ج-ن-ن`, `م-د-د`, `م-و-ل`, `ن-ه-ر`<br>Rasm: `ويمددكم بأمول وبنين ويجعل لكم جنت ويجعل لكم أنهرا` | Kural 14: 'bahçe' dışlandı. | Duru Arı Türkçe. v1.1: Dünyevî yağmur bağlamı ('gür korular oluştursun'). |
| **`71:13`** | `أ-ل-ه`, `ر-ج-و`, `و-ق-ر`<br>Rasm: `ما لكم لا ترجون لله وقارا` | و-ق-ر kilitli çekirdeği eksiksiz. | Güçlü soru. |
| **`71:14`** | `خ-ل-ق`, `ط-و-ر`<br>Rasm: `وقد خلقكم أطوارا` | ط-و-ر çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`71:15`** | `أ-ل-ه`, `خ-ل-ق`, `ر-أ-ي`, `س-ب-ع`, `س-م-و`, `ط-ب-ق`, `ك-ي-ف`<br>Rasm: `ألم تروا كيف خلق ٱلله سبع سموت طباقا` | ط-ب-ق çekirdeği eksiksiz. | Akıcı Arı Türkçe. |
| **`71:16`** | `ج-ع-ل`, `س-ر-ج`, `ش-م-س`, `ق-م-ر`, `ن-و-ر`<br>Rasm: `وجعل ٱلقمر فيهن نورا وجعل ٱلشمس سراجا` | 78:13 ile %100 uyum. | Kural 14 tam uyumlu. v1.1: Fazladan 'parlak' sıfatı kaldırıldı. |
| **`71:17`** | `أ-ر-ض`, `أ-ل-ه`, `ن-ب-ت`<br>Rasm: `وٱلله أنبتكم من ٱلأرض نباتا` | ن-ب-ت mef'ul-i mutlak vurgusu korundu. | Duru Arı Türkçe. |
| **`71:18`** | `خ-ر-ج`, `ع-و-د`<br>Rasm: `ثم يعيدكم فيها ويخرجكم إخراجا` | إِخْرَاجًا vurgusu korundu. | Yalın Arı Türkçe. |
| **`71:19`** | `أ-ر-ض`, `أ-ل-ه`, `ب-س-ط`, `ج-ع-ل`<br>Rasm: `وٱلله جعل لكم ٱلأرض بساطا` | ب-س-ط somut çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`71:20`** | `س-ب-ل`, `س-ل-ك`, `ف-ج-ج`<br>Rasm: `لتسلكوا منها سبلا فجاجا` | ف-ج-ج kilitli çekirdeği eksiksiz. | Akıcı Arı Türkçe. |
| **`71:21`** | `ت-ب-ع`, `خ-س-ر`, `ر-ب-ب`, `ز-ي-د`, `ع-ص-ي`, `ق-و-ل`, `م-و-ل`, `و-ل-د`<br>Rasm: `قال نوح رب إنهم عصونى وٱتبعوا من لم يزده ماله وولده إلا خسارا` | خ-س-ر birliği korundu. | Duru Arı Türkçe. v1.1: Tekil/çoğul uyumu ('kendisinin ... kimsenin') sağlandı. |
| **`71:22`** | `ك-ب-ر`, `م-ك-ر`<br>Rasm: `ومكروا مكرا كبارا` | كُبَّارًا mübalâğası korundu. | Güçlü Arı Türkçe. v1.1: Farsça 'dev' dışlandı; م-ك-ر 'gizli düzen' tamamlandı. |
| **`71:23`** | `أ-ل-ه`, `س-و-ع`, `ق-و-ل`, `ن-س-ر`, `و-د-د`, `و-ذ-ر`<br>Rasm: `وقالوا لا تذرن ءالهتكم ولا تذرن ودا ولا سواعا ولا يغوث ويعوق ونسرا` | Allah/İlah politikası %100 uygulandı. | Duru ve keskin Arı Türkçe. v1.1: Farsça ve bağlam-dışı ek 'sahte' kaldırıldı; Glossary إِلَٰه uyumu. |
| **`71:24`** | `ز-ي-د`, `ض-ل-ل`, `ظ-ل-م`, `ك-ث-ر`<br>Rasm: `وقد أضلوا كثيرا ولا تزد ٱلظلمين إلا ضللا` | 76:31 ظ-ل-م birliği korundu. | Duru Arı Türkçe. |
| **`71:25`** | `أ-ل-ه`, `خ-ط-أ`, `د-خ-ل`, `د-و-ن`, `غ-ر-ق`, `ن-ص-ر`, `ن-و-ر`, `و-ج-د`<br>Rasm: `مما خطيـتهم أغرقوا فأدخلوا نارا فلم يجدوا لهم من دون ٱلله أنصارا` | مِّمَّا خَطِيٓـَٰٔتِهِمْ vurgusu eksiksiz. | Yalın ve güçlü Arı Türkçe. |
| **`71:26`** | `أ-ر-ض`, `د-و-ر`, `ر-ب-ب`, `ق-و-ل`, `ك-ف-ر`, `و-ذ-ر`<br>Rasm: `وقال نوح رب لا تذر على ٱلأرض من ٱلكفرين ديارا` | دَيَّارًا somut çekirdeği eksiksiz. | Güçlü Arı Türkçe. |
| **`71:27`** | `ض-ل-ل`, `ع-ب-د`, `ف-ج-ر`, `ك-ف-ر`, `و-ذ-ر`, `و-ل-د`<br>Rasm: `إنك إن تذرهم يضلوا عبادك ولا يلدوا إلا فاجرا كفارا` | Glossary ve ف-ج-ر birliği korundu. | Akıcı Arı Türkçe. |
| **`71:28`** | `أ-م-ن`, `ب-ي-ت`, `ت-ب-ر`, `د-خ-ل`, `ر-ب-ب`, `ز-ي-د`, `ظ-ل-م`, `غ-ف-ر`, `و-ل-د`<br>Rasm: `رب ٱغفر لى ولولدى ولمن دخل بيتى مؤمنا وللمؤمنين وٱلمؤمنت ولا تزد ٱلظلمين إلا تبارا` | ت-ب-ر kilitli çekirdeği ve Glossary kalıpları eksiksiz. | Duru, görkemli kapanış. v1.1: 'örten... ört' yinelemesi giderildi. |

---

## 72. Cin Suresi (الجن — `72:1`–`72:28`)
- **Kaynak:** `surahs/072_cin.json` | **Ayet Sayısı:** `28` | **Benzersiz Kök:** `100` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`72:1-15`:** Gözden gizli olanlardan bir topluluğun okuma derlemesini dinleyişi, yanlış sözleri reddedişleri, gök nöbetçileri ve esenlik içinde kendini verenlerle ölçüden sapanların ayrımı
- **`72:16-28`:** Yol üzerinde dimdik duranlara gür su bolluğu, saygıyla kapanılan yerlerin yalnızca Allah'a özgülüğü ve duyulardan örtülü bilginin yalnız seçilen elçiye açılışı

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`72:1`** | `ج-ن-ن`, `س-م-ع`, `ع-ج-ب`, `ق-ر-أ`, `ق-و-ل`, `ن-ف-ر`, `و-ح-ي`<br>Rasm: `قل أوحى إلى أنه ٱستمع نفر من ٱلجن فقالوا إنا سمعنا قرءانا عجبا` | 114:6, 99:5 ve Glossary v1.5 ile %100 birlik. | Kural 14 & Tabula Rasa tam uyumlu. v1.1: Fazladan 'eşsiz' kaldırıldı. |
| **`72:2`** | `أ-ح-د`, `أ-م-ن`, `ر-ب-ب`, `ر-ش-د`, `ش-ر-ك`, `ه-د-ي`<br>Rasm: `يهدى إلى ٱلرشد فـامنا به ولن نشرك بربنا أحدا` | لَن gelecek kesin olumsuzlama korundu. | Duru Arı Türkçe. |
| **`72:3`** | `أ-خ-ذ`, `ج-د-د`, `ر-ب-ب`, `ص-ح-ب`, `ع-ل-و`, `و-ل-د`<br>Rasm: `وأنه تعلى جد ربنا ما ٱتخذ صحبة ولا ولدا` | ج-د-د ululuk çekirdeği korundu. | Yalın ve güçlü Arı Türkçe. |
| **`72:4`** | `أ-ل-ه`, `س-ف-ه`, `ش-ط-ط`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `وأنه كان يقول سفيهنا على ٱلله شططا` | ش-ط-ط kilitli çekirdeği eksiksiz. | Canlı ve duru Arı Türkçe. v1.1: Farsça 'Meğer' -> 'Doğrusu'. |
| **`72:5`** | `أ-ل-ه`, `أ-ن-س`, `ج-ن-ن`, `ظ-ن-ن`, `ق-و-ل`, `ك-ذ-ب`<br>Rasm: `وأنا ظننا أن لن تقول ٱلإنس وٱلجن على ٱلله كذبا` | ج-ن-ن birliği korundu. | Duru Arı Türkçe. |
| **`72:6`** | `أ-ن-س`, `ج-ن-ن`, `ر-ج-ل`, `ر-ه-ق`, `ز-ي-د`, `ع-و-ذ`, `ك-و-ن`<br>Rasm: `وأنه كان رجال من ٱلإنس يعوذون برجال من ٱلجن فزادوهم رهقا` | ر-ه-ق 74:17 ile kök birliği korundu. | Duru Arı Türkçe. v1.1: Farsça 'Meğer' -> 'Doğrusu'. |
| **`72:7`** | `أ-ح-د`, `أ-ل-ه`, `ب-ع-ث`, `ظ-ن-ن`<br>Rasm: `وأنهم ظنوا كما ظننتم أن لن يبعث ٱلله أحدا` | ب-ع-ث ve ظ-ن-ن çekirdekleri eksiksiz. | Kural 14 tam uyumlu. |
| **`72:8`** | `ح-ر-س`, `س-م-و`, `ش-د-د`, `ش-ه-ب`, `ل-م-س`, `م-ل-أ`, `و-ج-د`<br>Rasm: `وأنا لمسنا ٱلسماء فوجدنها ملئت حرسا شديدا وشهبا` | ح-ر-س ve ش-ه-ب çekirdekleri eksiksiz. | Duru Arı Türkçe. |
| **`72:9`** | `ر-ص-د`, `س-م-ع`, `ش-ه-ب`, `ق-ع-د`, `ك-و-ن`, `و-ج-د`<br>Rasm: `وأنا كنا نقعد منها مقعد للسمع فمن يستمع ٱلءان يجد له شهابا رصدا` | ر-ص-د birliği eksiksiz. | Canlı Arı Türkçe. |
| **`72:10`** | `أ-ر-ض`, `د-ر-ي`, `ر-ب-ب`, `ر-ش-د`, `ر-و-د`, `ش-ر-ر`<br>Rasm: `وأنا لا ندرى أشر أريد بمن فى ٱلأرض أم أراد بهم ربهم رشدا` | ش-ر-ر ↔ ر-ش-د karşıtlığı korundu. | Akıcı Arı Türkçe. |
| **`72:11`** | `د-و-ن`, `ص-ل-ح`, `ط-ر-ق`, `ق-د-د`, `ك-و-ن`<br>Rasm: `وأنا منا ٱلصلحون ومنا دون ذلك كنا طرائق قددا` | ق-د-د kilitli çekirdeği eksiksiz. | Duru Arı Türkçe. v1.1: Çapraz 'şerit' (ش-ر-ط) -> öz Türkçe 'dilimlere'. |
| **`72:12`** | `أ-ر-ض`, `أ-ل-ه`, `ظ-ن-ن`, `ع-ج-ز`, `ه-ر-ب`<br>Rasm: `وأنا ظننا أن لن نعجز ٱلله فى ٱلأرض ولن نعجزه هربا` | ع-ج-ز ve ه-ر-ب eksiksiz. | Güçlü Arı Türkçe. v1.1: ظ-ن-ن 'kesin kanıya vardık'. |
| **`72:13`** | `أ-م-ن`, `ب-خ-س`, `خ-و-ف`, `ر-ب-ب`, `ر-ه-ق`, `س-م-ع`, `ه-د-ي`<br>Rasm: `وأنا لما سمعنا ٱلهدى ءامنا به فمن يؤمن بربه فلا يخاف بخسا ولا رهقا` | ب-خ-س ve ر-ه-ق birliği eksiksiz. | Duru Arı Türkçe. |
| **`72:14`** | `ح-ر-ي`, `ر-ش-د`, `س-ل-م`, `ق-س-ط`<br>Rasm: `وأنا منا ٱلمسلمون ومنا ٱلقسطون فمن أسلم فأولئك تحروا رشدا` | س-ل-م ↔ ق-س-ط ve ح-ر-ي kilitli çekirdekleri eksiksiz. | Duru ve berrak Arı Türkçe. v1.1: Arapça 'teslim' -> Arı Türkçe 'esenlik içinde kendini bütünüyle veren'. |
| **`72:15`** | `ح-ط-ب`, `ق-س-ط`, `ك-و-ن`<br>Rasm: `وأما ٱلقسطون فكانوا لجهنم حطبا` | 111:4 ح-ط-ب ve 72:14 ق-س-ط birliği korundu. | Yalın Arı Türkçe. |
| **`72:16`** | `س-ق-ي`, `ط-ر-ق`, `غ-د-ق`, `ق-و-م`, `م-و-ه`<br>Rasm: `وألو ٱستقموا على ٱلطريقة لأسقينهم ماء غدقا` | غ-د-ق kilitli çekirdeği eksiksiz. | Duru Arı Türkçe. v1.1: Ayette olmayan 'doğru' sıfatı kaldırıldı. |
| **`72:17`** | `ذ-ك-ر`, `ر-ب-ب`, `س-ل-ك`, `ص-ع-د`, `ع-ذ-ب`, `ع-ر-ض`, `ف-ت-ن`<br>Rasm: `لنفتنهم فيه ومن يعرض عن ذكر ربه يسلكه عذابا صعدا` | 74:17 ve 74:42 ile kök birliği korundu. | Akıcı Arı Türkçe. v1.1: فِيهِ ('bu bolluk içinde') harf-i cer sadakati. |
| **`72:18`** | `أ-ح-د`, `أ-ل-ه`, `د-ع-و`, `س-ج-د`<br>Rasm: `وأن ٱلمسجد لله فلا تدعوا مع ٱلله أحدا` | Döngüsel 'mescid' dışlandı; Glossary v1.5 س-ج-د uyumu. | Kural 14 & Tabula Rasa tam uyumlu. |
| **`72:19`** | `أ-ل-ه`, `د-ع-و`, `ع-ب-د`, `ق-و-م`, `ك-و-د`, `ك-و-ن`, `ل-ب-د`<br>Rasm: `وأنه لما قام عبد ٱلله يدعوه كادوا يكونون عليه لبدا` | ل-ب-د kilitli çekirdeği eksiksiz. | Canlı Arı Türkçe. |
| **`72:20`** | `أ-ح-د`, `د-ع-و`, `ر-ب-ب`, `ش-ر-ك`, `ق-و-ل`<br>Rasm: `قل إنما أدعوا ربى ولا أشرك به أحدا` | 72:2 ve 72:18 ile %100 birlik. | Duru Arı Türkçe. |
| **`72:21`** | `ر-ش-د`, `ض-ر-ر`, `ق-و-ل`, `م-ل-ك`<br>Rasm: `قل إنى لا أملك لكم ضرا ولا رشدا` | Kural 14: 'zarar' dışlandı. | Yalın Arı Türkçe. v1.1: ض-ر-ر ('dokunca') 72:10 ش-ر-ر ('kötülük') alanından ayrıldı. |
| **`72:22`** | `أ-ح-د`, `أ-ل-ه`, `ج-و-ر`, `د-و-ن`, `ق-و-ل`, `ل-ح-د`, `و-ج-د`<br>Rasm: `قل إنى لن يجيرنى من ٱلله أحد ولن أجد من دونه ملتحدا` | ل-ح-د kilitli çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`72:23`** | `أ-ب-د`, `أ-ل-ه`, `ب-ل-غ`, `خ-ل-د`, `ر-س-ل`, `ع-ص-ي`, `ن-و-ر`<br>Rasm: `إلا بلغا من ٱلله ورسلته ومن يعص ٱلله ورسوله فإن له نار جهنم خلدين فيها أبدا` | Kural 14: 'ebedî' dışlandı. | Akıcı ve güçlü Arı Türkçe. v1.1: Çifte sınırlama ('Yalnızca ... dışında') ve 'için içinde' pürüzü giderildi. |
| **`72:24`** | `ر-أ-ي`, `ض-ع-ف`, `ع-د-د`, `ع-ل-م`, `ق-ل-ل`, `ن-ص-ر`, `و-ع-د`<br>Rasm: `حتى إذا رأوا ما يوعدون فسيعلمون من أضعف ناصرا وأقل عددا` | سَـ yakın gelecek uyumu korundu. | Duru Arı Türkçe. v1.1: Tamlayan kayması giderildi. |
| **`72:25`** | `أ-م-د`, `ج-ع-ل`, `د-ر-ي`, `ر-ب-ب`, `ق-ر-ب`, `ق-و-ل`, `و-ع-د`<br>Rasm: `قل إن أدرى أقريب ما توعدون أم يجعل له ربى أمدا` | أ-م-د ve د-ر-ي çekirdekleri eksiksiz. | Kural 14 tam uyumlu. |
| **`72:26`** | `أ-ح-د`, `ظ-ه-ر`, `ع-ل-م`, `غ-ي-ب`<br>Rasm: `علم ٱلغيب فلا يظهر على غيبه أحدا` | 81:24 غ-ي-ب birliği korundu. | Duru Arı Türkçe. |
| **`72:27`** | `ب-ي-ن`, `خ-ل-ف`, `ر-س-ل`, `ر-ص-د`, `ر-ض-و`, `س-ل-ك`, `ي-د-ي`<br>Rasm: `إلا من ٱرتضى من رسول فإنه يسلك من بين يديه ومن خلفه رصدا` | ر-ض-و ve ر-ص-د birliği eksiksiz. | Akıcı Arı Türkçe. |
| **`72:28`** | `ب-ل-غ`, `ح-ص-ي`, `ح-و-ط`, `ر-ب-ب`, `ر-س-ل`, `ش-ي-أ`, `ع-د-د`, `ع-ل-م`, `ك-ل-ل`<br>Rasm: `ليعلم أن قد أبلغوا رسلت ربهم وأحاط بما لديهم وأحصى كل شىء عددا` | 85:20 ve 78:29 ile %100 birlik. | Duru ve görkemli kapanış. v1.1: لِّيَعْلَمَ (ع-ل-م) çekirdeği netleştirildi. |

---

## 73. Müzzemmil Suresi (المزمل — `73:1`–`73:20`)
- **Kaynak:** `surahs/073_muzzemmil.json` | **Ayet Sayısı:** `20` | **Benzersiz Kök:** `91` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`73:1-10`:** Örtüsüne sarınan elçiye gece kalkışı, okuma derlemesini sindire sindire okuma, ağır söze hazırlanış ve bütün bağımlılıkları kesip Rabbe yönelme buyruğu
- **`73:11-19`:** Bolluk içindeki yalanlayıcıları Rabbe bırakış, ağır bağlar, Firavun örneği ve anımsatmanın yol açıcılığı
- **`73:20`:** Gece kalkışında kolaylaştırıcı ölçüm; hastalar, yeryüzünde geçim arayanlar ve Allah yolunda çarpışanlar için esneklik, yöneliş bağı ve arındırıcı paylaşım

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`73:1`** | `ز-م-ل`<br>Rasm: `يأيها ٱلمزمل` | ز-م-ل kilitli çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`73:2`** | `ق-ل-ل`, `ق-و-م`, `ل-ي-ل`<br>Rasm: `قم ٱليل إلا قليلا` | Yalın ve doğrudan. | %100 Arı Türkçe. |
| **`73:3`** | `ق-ل-ل`, `ن-ص-ف`, `ن-ق-ص`<br>Rasm: `نصفه أو ٱنقص منه قليلا` | Ölçülü ve duru. | %100 Arı Türkçe. |
| **`73:4`** | `ر-ت-ل`, `ز-ي-د`, `ق-ر-أ`<br>Rasm: `أو زد عليه ورتل ٱلقرءان ترتيلا` | ر-ت-ل kilitli çekirdeği eksiksiz; Farsça 'tane' dışlandı. | Kural 14 tam uyumlu. |
| **`73:5`** | `ث-ق-ل`, `ق-و-ل`, `ل-ق-ي`<br>Rasm: `إنا سنلقى عليك قولا ثقيلا` | سَـ ve ل-ق-ي eksiksiz. | Güçlü ve yalın Arı Türkçe. |
| **`73:6`** | `ش-د-د`, `ق-و-ل`, `ق-و-م`, `ل-ي-ل`, `ن-ش-أ`, `و-ط-أ`<br>Rasm: `إن ناشئة ٱليل هى أشد وطـا وأقوم قيلا` | ن-ش-أ ve و-ط-أ kilitli çekirdekleri eksiksiz. | Duru Arı Türkçe. |
| **`73:7`** | `س-ب-ح`, `ط-و-ل`, `ن-ه-ر`<br>Rasm: `إن لك فى ٱلنهار سبحا طويلا` | س-ب-ح hareket çekirdeği korundu. | Akıcı Arı Türkçe. v1.1: Robotik 'koşuşturup yüzüş akışı' -> akıcı 'akış ve uğraş'. |
| **`73:8`** | `ب-ت-ل`, `ذ-ك-ر`, `ر-ب-ب`, `س-م-و`<br>Rasm: `وٱذكر ٱسم ربك وتبتل إليه تبتيلا` | ب-ت-ل kilitli çekirdeği eksiksiz. | Duru, derin Arı Türkçe. |
| **`73:9`** | `أ-خ-ذ`, `أ-ل-ه`, `ر-ب-ب`, `ش-ر-ق`, `غ-ر-ب`, `و-ك-ل`<br>Rasm: `رب ٱلمشرق وٱلمغرب لا إله إلا هو فٱتخذه وكيلا` | Allah/İlah politikası ve و-ك-ل çekirdeği eksiksiz. | Kural 14 & Glossary tam uyumlu. |
| **`73:10`** | `ج-م-ل`, `ص-ب-ر`, `ق-و-ل`, `ه-ج-ر`<br>Rasm: `وٱصبر على ما يقولون وٱهجرهم هجرا جميلا` | ص-ب-ر ve ه-ج-ر birliği korundu. | Duru Arı Türkçe. |
| **`73:11`** | `أ-و-ل`, `ق-ل-ل`, `ك-ذ-ب`, `م-ه-ل`, `ن-ع-م`, `و-ذ-ر`<br>Rasm: `وذرنى وٱلمكذبين أولى ٱلنعمة ومهلهم قليلا` | 86:17 م-ه-ل birliği korundu. | Yalın Arı Türkçe. |
| **`73:12`** | `ج-ح-م`, `ن-ك-ل`<br>Rasm: `إن لدينا أنكالا وجحيما` | ن-ك-ل ve ج-ح-م birliği eksiksiz. | Güçlü Arı Türkçe. |
| **`73:13`** | `أ-ل-م`, `ط-ع-م`, `ع-ذ-ب`, `غ-ص-ص`<br>Rasm: `وطعاما ذا غصة وعذابا أليما` | غ-ص-ص kilitli çekirdeği eksiksiz. | Somut ve sarsıcı Arı Türkçe. |
| **`73:14`** | `أ-ر-ض`, `ج-ب-ل`, `ر-ج-ف`, `ك-ث-ب`, `ك-و-ن`, `ه-ي-ل`, `ي-و-م`<br>Rasm: `يوم ترجف ٱلأرض وٱلجبال وكانت ٱلجبال كثيبا مهيلا` | ك-ث-ب ve ه-ي-ل çekirdekleri eksiksiz. | Canlı ve duru Arı Türkçe. |
| **`73:15`** | `ر-س-ل`, `ش-ه-د`<br>Rasm: `إنا أرسلنا إليكم رسولا شهدا عليكم كما أرسلنا إلى فرعون رسولا` | 79:15-25 ile paralel kurgu korundu. | Duru Arı Türkçe. |
| **`73:16`** | `أ-خ-ذ`, `ر-س-ل`, `ع-ص-ي`, `و-ب-ل`<br>Rasm: `فعصى فرعون ٱلرسول فأخذنه أخذا وبيلا` | ع-ص-ي ve و-ب-ل çekirdekleri eksiksiz. | Kural 14: Arapça 'Ama' dışlandı; %100 Arı Türkçe. |
| **`73:17`** | `ج-ع-ل`, `ش-ي-ب`, `ك-ف-ر`, `ك-ي-ف`, `و-ق-ي`, `و-ل-د`, `ي-و-م`<br>Rasm: `فكيف تتقون إن كفرتم يوما يجعل ٱلولدن شيبا` | ش-ي-ب somut çekirdeği eksiksiz. | Güçlü soru sözdizimi. |
| **`73:18`** | `س-م-و`, `ف-ط-ر`, `ف-ع-ل`, `ك-و-ن`, `و-ع-د`<br>Rasm: `ٱلسماء منفطر به كان وعده مفعولا` | 82:1 ف-ط-ر birliği korundu. | Duru Arı Türkçe. |
| **`73:19`** | `أ-خ-ذ`, `ذ-ك-ر`, `ر-ب-ب`, `س-ب-ل`, `ش-ي-أ`<br>Rasm: `إن هذه تذكرة فمن شاء ٱتخذ إلى ربه سبيلا` | 76:29 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`73:20`** | `أ-ت-ي`, `أ-ج-ر`, `أ-خ-ر`, `أ-ر-ض`, `أ-ل-ه`, `ب-غ-ي`, `ت-و-ب`, `ث-ل-ث`, `ح-س-ن`, `ح-ص-ي`, `خ-ي-ر`, `د-ن-و`, `ر-ب-ب`, `ر-ح-م`, `ز-ك-و`, `س-ب-ل`, `ص-ل-و`, `ض-ر-ب`, `ط-و-ف`, `ع-ظ-م`, `ع-ل-م`, `ع-ن-د`, `غ-ف-ر`, `ف-ض-ل`, `ق-ت-ل`, `ق-د-ر`, `ق-د-م`, `ق-ر-أ`, `ق-ر-ض`, `ق-و-م`, `ك-و-ن`, `ل-ي-ل`, `م-ر-ض`, `ن-ص-ف`, `ن-ف-س`, `ن-ه-ر`, `و-ج-د`, `ي-س-ر`<br>Rasm: `إن ربك يعلم أنك تقوم أدنى من ثلثى ٱليل ونصفه وثلثه وطائفة من ٱلذين معك وٱلله يقدر ٱليل وٱلنهار علم أن لن تحصوه فتاب عليكم فٱقرءوا ما تيسر من ٱلقرءان علم أن سيكون منكم مرضى وءاخرون يضربون فى ٱلأرض يبتغون من فضل ٱلله وءاخرون يقتلون فى سبيل ٱلله فٱقرءوا ما تيسر منه وأقيموا ٱلصلوة وءاتوا ٱلزكوة وأقرضوا ٱلله قرضا حسنا وما تقدموا لأنفسكم من خير تجدوه عند ٱلله هو خيرا وأعظم أجرا وٱستغفروا ٱلله إن ٱلله غفور رحيم` | Tüm uzun cümleler, şart-cevap yapıları ve kök çekirdekleri eksiksiz. | Kural 13, 14 ve 15 tam uyumlu. v1.1: Farsça 'hastalar' -> öz Türkçe 'sayrılar'; سَيَكُونُ yakın gelecek ('yakında') geri kazandırıldı. |

---

## 74. Müddessir Suresi (المدثر — `74:1`–`74:56`)
- **Kaynak:** `surahs/074_muddessir.json` | **Ayet Sayısı:** `56` | **Benzersiz Kök:** `109` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`74:1-10`:** Örtüsüne bürünen elçiye kalkıp uyarma, kendisini besleyip olgunlaştıranı ululama, arınma ve çetin gün için dirençle dayanma buyruğu
- **`74:11-31`:** Bol varlık verilmesine karşın ölçüp biçerek gerçeğe direten böbürlenicinin duruşu, yakıcı ateşin niteliği ve on dokuz sayısının sınama amacı
- **`74:32-56`:** Ay, gece ve tan ağarımı üzerine tanıklık; kendi kazancına bağlı tutulan benlik, sağ yön yoldaşlarının suçlulara sorusu ve anımsatmadan kaçış

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`74:1`** | `د-ث-ر`<br>Rasm: `يأيها ٱلمدثر` | د-ث-ر kilitli çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`74:2`** | `ق-و-م`, `ن-ذ-ر`<br>Rasm: `قم فأنذر` | Keskin ve yalın. | %100 Arı Türkçe. |
| **`74:3`** | `ر-ب-ب`, `ك-ب-ر`<br>Rasm: `وربك فكبر` | Takdîm-Te'hîr tahsisi korundu. | Güçlü Arı Türkçe. |
| **`74:4`** | `ث-و-ب`, `ط-ه-ر`<br>Rasm: `وثيابك فطهر` | Öne alınmış nesne vurgusu korundu. | Yalın Arı Türkçe. |
| **`74:5`** | `ر-ج-ز`, `ه-ج-ر`<br>Rasm: `وٱلرجز فٱهجر` | ر-ج-ز ve ه-ج-ر çekirdekleri eksiksiz. | Kural 14: Çapraz 'akıl' (ع-ق-ل) dışlandı; %100 Arı Türkçe. v1.1: Farsça 'pislik' -> öz Türkçe 'kir'. |
| **`74:6`** | `ك-ث-ر`, `م-ن-ن`<br>Rasm: `ولا تمنن تستكثر` | م-ن-ن ve ك-ث-ر çekirdekleri eksiksiz. | Duru Arı Türkçe. v1.1: İç çelişkili ek 'karşılıksız' kaldırıldı. |
| **`74:7`** | `ر-ب-ب`, `ص-ب-ر`<br>Rasm: `ولربك فٱصبر` | Takdîm-Te'hîr ve ص-ب-ر birliği korundu. | Yalın ve güçlü Arı Türkçe. |
| **`74:8`** | `ن-ق-ر`<br>Rasm: `فإذا نقر فى ٱلناقور` | ن-ق-ر kilitli çekirdeği korundu. | Duru Arı Türkçe. |
| **`74:9`** | `ع-س-ر`, `ي-و-م`<br>Rasm: `فذلك يومئذ يوم عسير` | ع-س-ر birliği korundu; 'zor' dışlandı. | Kural 14 tam uyumlu. |
| **`74:10`** | `غ-ي-ر`, `ك-ف-ر`, `ي-س-ر`<br>Rasm: `على ٱلكفرين غير يسير` | 74:9 ع-س-ر ↔ 74:10 ي-س-ر Mesânî karşıtlığı korundu. | Kural 14: 'hiç' dışlandı; %100 Arı Türkçe. |
| **`74:11`** | `خ-ل-ق`, `و-ح-د`, `و-ذ-ر`<br>Rasm: `ذرنى ومن خلقت وحيدا` | وَحِيدًا vurgusu korundu. | Keskin Arı Türkçe. |
| **`74:12`** | `ج-ع-ل`, `م-د-د`, `م-و-ل`<br>Rasm: `وجعلت له مالا ممدودا` | ج-ع-ل ve م-د-د çekirdekleri eksiksiz. | Duru Arı Türkçe. v1.1: 'varlık kıldım' -> akıcı 'varlık oluşturdum'. |
| **`74:13`** | `ب-ن-ي`, `ش-ه-د`<br>Rasm: `وبنين شهودا` | ش-ه-د çekirdeği eksiksiz. | Kural 14: 'hazır' dışlandı; %100 Arı Türkçe. |
| **`74:14`** | `م-ه-د`<br>Rasm: `ومهدت له تمهيدا` | م-ه-د mef'ul-i mutlak vurgusu korundu. | Duru Arı Türkçe. |
| **`74:15`** | `ز-ي-د`, `ط-م-ع`<br>Rasm: `ثم يطمع أن أزيد` | ط-م-ع çekirdeği eksiksiz. | Canlı Arı Türkçe. |
| **`74:16`** | `أ-ي-ي`, `ع-ن-د`, `ك-و-ن`<br>Rasm: `كلا إنه كان لءايتنا عنيدا` | ع-ن-د çekirdeği eksiksiz. | Keskin Arı Türkçe. v1.1: Arapça 'inatla' -> Arı Türkçe 'dik başlılıkla'. |
| **`74:17`** | `ر-ه-ق`, `ص-ع-د`<br>Rasm: `سأرهقه صعودا` | سَـ, ر-ه-ق ve ص-ع-د çekirdekleri eksiksiz. | Güçlü Arı Türkçe. v1.1: Akıcılık iyileştirmesi ('tırmanma yüküyle bunaltacağım'). |
| **`74:18`** | `ف-ك-ر`, `ق-د-ر`<br>Rasm: `إنه فكر وقدر` | ق-د-ر 74:19-20 ile kök zinciri kuruldu. | Duru Arı Türkçe. v1.1: Arapça ve fazladan 'kafasında' kaldırıldı. |
| **`74:19`** | `ق-ت-ل`, `ق-د-ر`, `ك-ي-ف`<br>Rasm: `فقتل كيف قدر` | 80:17 ile %100 ifade birliği. | Keskin Arı Türkçe. |
| **`74:20`** | `ق-ت-ل`, `ق-د-ر`, `ك-ي-ف`<br>Rasm: `ثم قتل كيف قدر` | ثُمَّ vurgusu korundu. | Yalın Arı Türkçe. |
| **`74:21`** | `ن-ظ-ر`<br>Rasm: `ثم نظر` | Kısa dramatik tempo korundu. | %100 Arı Türkçe. |
| **`74:22`** | `ب-س-ر`, `ع-ب-س`<br>Rasm: `ثم عبس وبسر` | 80:1 ve 75:24 ile %100 kök birliği. | Canlı ve duru Arı Türkçe. |
| **`74:23`** | `د-ب-ر`, `ك-ب-ر`<br>Rasm: `ثم أدبر وٱستكبر` | د-ب-ر ve ك-ب-ر çekirdekleri eksiksiz. | Duru Arı Türkçe. |
| **`74:24`** | `أ-ث-ر`, `س-ح-ر`, `ق-و-ل`<br>Rasm: `فقال إن هذا إلا سحر يؤثر` | س-ح-ر ve أ-ث-ر çekirdekleri eksiksiz. | Kural 14: 'şey' dışlandı; %100 Arı Türkçe. |
| **`74:25`** | `ب-ش-ر`, `ق-و-ل`<br>Rasm: `إن هذا إلا قول ٱلبشر` | ب-ش-ر Furûku korundu. | Yalın ve keskin Arı Türkçe. |
| **`74:26`** | `ص-ل-ي`<br>Rasm: `سأصليه سقر` | ص-ل-ي ve سَقَر çekirdeği korundu. | Güçlü Arı Türkçe. v1.1: 'kavuran ... kavuracağım' yinelemesi giderildi. |
| **`74:27`** | `د-ر-ي`<br>Rasm: `وما أدرىك ما سقر` | 101:3 kalıbı birebir korundu. | Kural 14 tam uyumlu. |
| **`74:28`** | `ب-ق-ي`, `و-ذ-ر`<br>Rasm: `لا تبقى ولا تذر` | Yalın ve sarsıcı. | %100 Arı Türkçe. Kural 14: Farsça 'parça' -> öz Türkçe 'kırıntı'. |
| **`74:29`** | `ب-ش-ر`, `ل-و-ح`<br>Rasm: `لواحة للبشر` | ل-و-ح ve ب-ش-ر çekirdekleri eksiksiz. | Duru Arı Türkçe. |
| **`74:30`** | `ت-س-ع`, `ع-ش-ر`<br>Rasm: `عليها تسعة عشر` | Sayı birebir korundu. | Yalın Arı Türkçe. v1.1: Ayette olmayan 'görevli' eklemesi kaldırıldı. |
| **`74:31`** | `أ-ت-ي`, `أ-ل-ه`, `أ-م-ن`, `ب-ش-ر`, `ج-ع-ل`, `ج-ن-د`, `ذ-ك-ر`, `ر-ب-ب`, `ر-و-د`, `ر-ي-ب`, `ز-ي-د`, `ش-ي-أ`, `ص-ح-ب`, `ض-ل-ل`, `ع-د-د`, `ع-ل-م`, `ف-ت-ن`, `ق-ل-ب`, `ق-و-ل`, `ك-ت-ب`, `ك-ف-ر`, `م-ث-ل`, `م-ر-ض`, `م-ل-ك`, `ن-و-ر`, `ه-د-ي`, `ي-ق-ن`<br>Rasm: `وما جعلنا أصحب ٱلنار إلا ملئكة وما جعلنا عدتهم إلا فتنة للذين كفروا ليستيقن ٱلذين أوتوا ٱلكتب ويزداد ٱلذين ءامنوا إيمنا ولا يرتاب ٱلذين أوتوا ٱلكتب وٱلمؤمنون وليقول ٱلذين فى قلوبهم مرض وٱلكفرون ماذا أراد ٱلله بهذا مثلا كذلك يضل ٱلله من يشاء ويهدى من يشاء وما يعلم جنود ربك إلا هو وما هى إلا ذكرى للبشر` | Uzun ayetin tüm bağlaç, amaç (لِـ) ve Tabula Rasa kuralları eksiksiz işlendi. | Kural 13, 14 ve 15 tam uyumlu. v1.1: Farsça 'hastalık' -> 'bozukluk'; yorumlu 'O ateş' -> yalın 'O'. |
| **`74:32`** | `ق-م-ر`<br>Rasm: `كلا وٱلقمر` | Yalın ve akıcı. | %100 Arı Türkçe. |
| **`74:33`** | `د-ب-ر`, `ل-ي-ل`<br>Rasm: `وٱليل إذ أدبر` | د-ب-ر kozmik çekirdeği korundu. | Duru Arı Türkçe. |
| **`74:34`** | `س-ف-ر`, `ص-ب-ح`<br>Rasm: `وٱلصبح إذا أسفر` | 80:38 س-ف-ر birliği korundu. | Kural 14 tam uyumlu. |
| **`74:35`** | `أ-ح-د`, `ك-ب-ر`<br>Rasm: `إنها لإحدى ٱلكبر` | لَإِحْدَى vurgusu korundu. | Duru Arı Türkçe. v1.1: Yorumlu 'O ateş' ve fazladan 'sarsıcı' kaldırıldı. |
| **`74:36`** | `ب-ش-ر`, `ن-ذ-ر`<br>Rasm: `نذيرا للبشر` | ب-ش-ر birliği korundu. | Yalın Arı Türkçe. |
| **`74:37`** | `أ-خ-ر`, `ش-ي-أ`, `ق-د-م`<br>Rasm: `لمن شاء منكم أن يتقدم أو يتأخر` | ق-د-م ↔ أ-خ-ر Mesânî karşıtlığı korundu. | Akıcı Arı Türkçe. |
| **`74:38`** | `ر-ه-ن`, `ك-س-ب`, `ك-ل-ل`, `ن-ف-س`<br>Rasm: `كل نفس بما كسبت رهينة` | ر-ه-ن kilitli çekirdeği eksiksiz. | Kural 14 tam uyumlu. |
| **`74:39`** | `ص-ح-ب`, `ي-م-ن`<br>Rasm: `إلا أصحب ٱليمين` | 90:18 ile birebir uyum. | Duru Arı Türkçe. v1.1: Çifte sınırlama ('yalnızca ... dışında') giderildi. |
| **`74:40`** | `ج-ن-ن`, `س-أ-ل`<br>Rasm: `فى جنت يتساءلون` | Glossary birliği eksiksiz. | Yalın Arı Türkçe. |
| **`74:41`** | `ج-ر-م`<br>Rasm: `عن ٱلمجرمين` | 83:29 ve 78:1-2 uyumu. | Duru Arı Türkçe. |
| **`74:42`** | `س-ل-ك`<br>Rasm: `ما سلككم فى سقر` | س-ل-ك çekirdeği korundu. | Yalın soru. |
| **`74:43`** | `ص-ل-و`, `ق-و-ل`, `ك-و-ن`<br>Rasm: `قالوا لم نك من ٱلمصلين` | Glossary birliği korundu. | Duru Arı Türkçe. |
| **`74:44`** | `س-ك-ن`, `ط-ع-م`, `ك-و-ن`<br>Rasm: `ولم نك نطعم ٱلمسكين` | 107:3 ve 89:18 ile uyum. | Yalın Arı Türkçe. |
| **`74:45`** | `خ-و-ض`, `ك-و-ن`<br>Rasm: `وكنا نخوض مع ٱلخائضين` | خ-و-ض kilitli çekirdeği eksiksiz. | Akıcı Arı Türkçe. |
| **`74:46`** | `د-ي-ن`, `ك-ذ-ب`, `ك-و-ن`, `ي-و-م`<br>Rasm: `وكنا نكذب بيوم ٱلدين` | 1:4 ve 83:11 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`74:47`** | `أ-ت-ي`, `ي-ق-ن`<br>Rasm: `حتى أتىنا ٱليقين` | 74:31 ي-ق-ن yankısı korundu. | Güçlü Arı Türkçe. v1.1: Fazladan 'kaçınılmaz' kaldırıldı. |
| **`74:48`** | `ش-ف-ع`, `ن-ف-ع`<br>Rasm: `فما تنفعهم شفعة ٱلشفعين` | ش-ف-ع kilitli çekirdeği eksiksiz. | Duru Arı Türkçe. v1.1: İyelik hatası ('aracılarının' -> ٱلشَّٰفِعِينَ 'aracıların') düzeltildi. |
| **`74:49`** | `ذ-ك-ر`, `ع-ر-ض`<br>Rasm: `فما لهم عن ٱلتذكرة معرضين` | Yalın soru. | %100 Arı Türkçe. |
| **`74:50`** | `ح-م-ر`, `ن-ف-ر`<br>Rasm: `كأنهم حمر مستنفرة` | Farsça 'yaban' dışlandı -> 'kır eşekleri'. | Kural 14 tam uyumlu. |
| **`74:51`** | `ف-ر-ر`, `ق-س-ر`<br>Rasm: `فرت من قسورة` | ق-س-ر kilitli çekirdeği korundu. | Canlı Arı Türkçe. |
| **`74:52`** | `أ-ت-ي`, `ر-و-د`, `ص-ح-ف`, `ك-ل-ل`, `م-ر-أ`, `ن-ش-ر`<br>Rasm: `بل يريد كل ٱمرئ منهم أن يؤتى صحفا منشرة` | 80:37 ve 81:10 ile %100 uyum. | Kural 14 tam uyumlu. v1.1: 'açılmış açık' yinelemesi -> 'serilip yayılmış açık yapraklar'. |
| **`74:53`** | `أ-خ-ر`, `خ-و-ف`<br>Rasm: `كلا بل لا يخافون ٱلءاخرة` | Duru Arı Türkçe. | %100 Arı Türkçe. |
| **`74:54`** | `ذ-ك-ر`<br>Rasm: `كلا إنه تذكرة` | 80:11 birliği korundu. | Yalın Arı Türkçe. |
| **`74:55`** | `ذ-ك-ر`, `ش-ي-أ`<br>Rasm: `فمن شاء ذكره` | 80:12 birliği korundu. | Duru Arı Türkçe. |
| **`74:56`** | `أ-ل-ه`, `أ-ه-ل`, `ذ-ك-ر`, `ش-ي-أ`, `غ-ف-ر`, `و-ق-ي`<br>Rasm: `وما يذكرون إلا أن يشاء ٱلله هو أهل ٱلتقوى وأهل ٱلمغفرة` | Glossary v1.5 ve 81:29 birliği korundu. | Güçlü ve duru kapanış. |

---

## 75. Kıyâme Suresi (القيامة — `75:1`–`75:40`)
- **Kaynak:** `surahs/075_kiyame.json` | **Ayet Sayısı:** `40` | **Benzersiz Kök:** `73` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`75:1-15`:** Ayağa Kalkış Günü ve kendini durmadan kınayan benlik tanıklığı; parmak uçlarına dek yeniden dengeleme ve insanın kendi benliği üzerindeki keskin görüşü
- **`75:16-19`:** Okuma derlemesini aceleyle dile getirmeme uyarısı; onun toplanması, okunması ve açıklanmasının Rabbe aitliği
- **`75:20-35`:** Çabucak geçeni sevmenin sonu, parlayan ve solup ekşiyen yüzler, canın köprücük kemiklerine dayanışı ve yüz çevirenin sonu
- **`75:36-40`:** İnsanın başıboş bırakılmayışı, bir damlacıktan eşli yaratılışı ve ölüleri diriltmeye güç yetiren Rabbin son sorusu

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`75:1`** | `ق-س-م`, `ق-و-م`, `ي-و-م`<br>Rasm: `لا أقسم بيوم ٱلقيمة` | ق-و-م fiziksel ayağa kalkış çekirdeği korundu. | Duru Arı Türkçe. |
| **`75:2`** | `ق-س-م`, `ل-و-م`, `ن-ف-س`<br>Rasm: `ولا أقسم بٱلنفس ٱللوامة` | ل-و-م ve ن-ف-س çekirdekleri eksiksiz. | Yalın ve güçlü Arı Türkçe. |
| **`75:3`** | `أ-ن-س`, `ج-م-ع`, `ح-س-ب`, `ع-ظ-م`<br>Rasm: `أيحسب ٱلإنسن ألن نجمع عظامه` | أَيَحْسَبُ soru vurgusu korundu. | Duru Arı Türkçe. |
| **`75:4`** | `ب-ن-ن`, `س-و-ي`, `ق-د-ر`<br>Rasm: `بلى قدرين على أن نسوى بنانه` | ب-ن-ن kilitli çekirdeği eksiksiz. | Keskin ve duru Arı Türkçe. |
| **`75:5`** | `أ-م-م`, `أ-ن-س`, `ر-و-د`, `ف-ج-ر`<br>Rasm: `بل يريد ٱلإنسن ليفجر أمامه` | ف-ج-ر ve أَمَامَهُ çekirdekleri eksiksiz. | Kural 14: Yunanca 'sınır' dışlandı; %100 Arı Türkçe. |
| **`75:6`** | `س-أ-ل`, `ق-و-م`, `ي-و-م`<br>Rasm: `يسـل أيان يوم ٱلقيمة` | 75:1 ile %100 ifade birliği. | Yalın Arı Türkçe. Kural 14: Arapça 'zaman' -> أَيَّانَ 'hangi gündür?' (79:42 uyumu). |
| **`75:7`** | `ب-ر-ق`, `ب-ص-ر`<br>Rasm: `فإذا برق ٱلبصر` | ب-ر-ق fiziksel çekirdeği eksiksiz. | Canlı Arı Türkçe. |
| **`75:8`** | `خ-س-ف`, `ق-م-ر`<br>Rasm: `وخسف ٱلقمر` | خ-س-ف kilitli çekirdeği korundu. | Duru Arı Türkçe. |
| **`75:9`** | `ج-م-ع`, `ش-م-س`, `ق-م-ر`<br>Rasm: `وجمع ٱلشمس وٱلقمر` | 75:3 ج-م-ع yankısı korundu. | Yalın Arı Türkçe. |
| **`75:10`** | `أ-ن-س`, `ف-ر-ر`, `ق-و-ل`<br>Rasm: `يقول ٱلإنسن يومئذ أين ٱلمفر` | 80:34 ف-ر-ر ile kök birliği. | Keskin Arı Türkçe. |
| **`75:11`** | `و-ز-ر`<br>Rasm: `كلا لا وزر` | و-ز-ر somut sığınak çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`75:12`** | `ر-ب-ب`, `ق-ر-ر`<br>Rasm: `إلى ربك يومئذ ٱلمستقر` | Takdîm-Te'hîr tahsisi korundu. | Vurucu Arı Türkçe. |
| **`75:13`** | `أ-خ-ر`, `أ-ن-س`, `ق-د-م`, `ن-ب-أ`<br>Rasm: `ينبؤا ٱلإنسن يومئذ بما قدم وأخر` | 82:5 ile %100 ifade birliği. | Duru Arı Türkçe. v1.1: ن-ب-أ 78:2 uyumu ('duyurulur'); fazladan 'tüm açıklığıyla' kaldırıldı. |
| **`75:14`** | `أ-ن-س`, `ب-ص-ر`, `ن-ف-س`<br>Rasm: `بل ٱلإنسن على نفسه بصيرة` | عَلَىٰ نَفْسِهِۦ yönü korundu. | Güçlü Arı Türkçe. |
| **`75:15`** | `ع-ذ-ر`, `ل-ق-ي`<br>Rasm: `ولو ألقى معاذيره` | 77:6/36 ع-ذ-ر birliği korundu. | Duru Arı Türkçe. |
| **`75:16`** | `ح-ر-ك`, `ع-ج-ل`, `ل-س-ن`<br>Rasm: `لا تحرك به لسانك لتعجل به` | لِتَعْجَلَ amaç bağı korundu. | Akıcı Arı Türkçe. v1.1: Arapça 'acele' -> 75:20 ع-ج-ل uyumu ('çabuklaştırmak'); fazladan 'yakalamak' kaldırıldı. |
| **`75:17`** | `ج-م-ع`, `ق-ر-أ`<br>Rasm: `إن علينا جمعه وقرءانه` | 92:12 عَلَيْنَا vurgusuyla uyumlu. | Duru Arı Türkçe. v1.1: إِنَّ عَلَيْنَا öne alınmış tahsis (92:12/88:26 uyumu). |
| **`75:18`** | `ت-ب-ع`, `ق-ر-أ`<br>Rasm: `فإذا قرأنه فٱتبع قرءانه` | ق-ر-أ kök birliği eksiksiz. | Yalın Arı Türkçe. |
| **`75:19`** | `ب-ي-ن`<br>Rasm: `ثم إن علينا بيانه` | 75:17 ile paralel sözdizimi korundu. | Duru Arı Türkçe. v1.1: 75:17 ile Takdîm-Te'hîr simetrisi. |
| **`75:20`** | `ح-ب-ب`, `ع-ج-ل`<br>Rasm: `كلا بل تحبون ٱلعاجلة` | 76:27 ile %100 ifade birliği. | Yalın Arı Türkçe. |
| **`75:21`** | `أ-خ-ر`, `و-ذ-ر`<br>Rasm: `وتذرون ٱلءاخرة` | 75:20 ↔ 75:21 Mesânî karşıtlığı korundu. | Duru Arı Türkçe. v1.1: Fazladan 'yaşamı' kaldırıldı (92:13 uyumu). |
| **`75:22`** | `ن-ض-ر`, `و-ج-ه`<br>Rasm: `وجوه يومئذ ناضرة` | ن-ض-ر birliği eksiksiz. | Duru Arı Türkçe. Kural 14 ön temizliği: Farsça 'taze' -> 'diri' (83:24 uyumu). |
| **`75:23`** | `ر-ب-ب`, `ن-ظ-ر`<br>Rasm: `إلى ربها ناظرة` | Takdîm-Te'hîr tahsisi korundu. | Yalın, duru Arı Türkçe. v1.1: 75:22-25 çoğul özne-zamir uyumu sağlandı. |
| **`75:24`** | `ب-س-ر`, `و-ج-ه`<br>Rasm: `ووجوه يومئذ باسرة` | 75:22 ↔ 75:24 Mesânî karşıtlığı korundu. | Somut ve duru Arı Türkçe. |
| **`75:25`** | `ظ-ن-ن`, `ف-ع-ل`, `ف-ق-ر`<br>Rasm: `تظن أن يفعل بها فاقرة` | ف-ق-ر kilitli fiziksel çekirdeği eksiksiz. | Güçlü Arı Türkçe. v1.1: Çapraz 'darbe' (ض-ر-ب) ve 'indirileceğini' -> ف-ع-ل 'yıkım uygulanacağını'. |
| **`75:26`** | `ب-ل-غ`, `ت-ر-ق`<br>Rasm: `كلا إذا بلغت ٱلتراقى` | ت-ر-ق anatomik çekirdeği korundu. | Sarsıcı ve yalın Arı Türkçe. |
| **`75:27`** | `ر-ق-ي`, `ق-و-ل`<br>Rasm: `وقيل من راق` | ر-ق-ي kilitli çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`75:28`** | `ظ-ن-ن`, `ف-ر-ق`<br>Rasm: `وظن أنه ٱلفراق` | ف-ر-ق çekirdeği korundu. | Yalın Arı Türkçe. |
| **`75:29`** | `س-و-ق`, `ل-ف-ف`<br>Rasm: `وٱلتفت ٱلساق بٱلساق` | ل-ف-ف ve س-و-ق bağı korundu. | Duru Arı Türkçe. |
| **`75:30`** | `ر-ب-ب`, `س-و-ق`<br>Rasm: `إلى ربك يومئذ ٱلمساق` | 75:12 ↔ 75:30 simetrisi korundu. | Vurucu Arı Türkçe. |
| **`75:31`** | `ص-د-ق`, `ص-ل-و`<br>Rasm: `فلا صدق ولا صلى` | Glossary birliği eksiksiz. | Yalın Arı Türkçe. |
| **`75:32`** | `ك-ذ-ب`, `و-ل-ي`<br>Rasm: `ولكن كذب وتولى` | Kural 14: 'lakin' dışlandı. | Duru Arı Türkçe. |
| **`75:33`** | `أ-ه-ل`, `ذ-ه-ب`, `م-ط-و`<br>Rasm: `ثم ذهب إلى أهله يتمطى` | م-ط-و kilitli çekirdeği eksiksiz. | Canlı Arı Türkçe. |
| **`75:34`** | `و-ل-ي`<br>Rasm: `أولى لك فأولى` | Ayetin ritmik tehdit gücü korundu. | Vurucu Arı Türkçe. |
| **`75:35`** | `و-ل-ي`<br>Rasm: `ثم أولى لك فأولى` | ثُمَّ katmanlı vurgusu korundu. | Güçlü Arı Türkçe. |
| **`75:36`** | `أ-ن-س`, `ت-ر-ك`, `ح-س-ب`, `س-د-ي`<br>Rasm: `أيحسب ٱلإنسن أن يترك سدى` | س-د-ي kilitli çekirdeği eksiksiz; 'terk' dışlandı. | Kural 14 tam uyumlu. |
| **`75:37`** | `ك-و-ن`, `م-ن-ي`, `ن-ط-ف`<br>Rasm: `ألم يك نطفة من منى يمنى` | ن-ط-ف ve م-ن-ي çekirdekleri eksiksiz. | Kural 14: Arapça 'meni' dışlandı; %100 Arı Türkçe. |
| **`75:38`** | `خ-ل-ق`, `س-و-ي`, `ع-ل-ق`, `ك-و-ن`<br>Rasm: `ثم كان علقة فخلق فسوى` | 96:2 ve 87:2 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`75:39`** | `أ-ن-ث`, `ج-ع-ل`, `ذ-ك-ر`, `ز-و-ج`<br>Rasm: `فجعل منه ٱلزوجين ٱلذكر وٱلأنثى` | 92:3 ile uyumlu. | Yalın Arı Türkçe. |
| **`75:40`** | `ح-ي-ي`, `ق-د-ر`, `ل-ي-س`, `م-و-ت`<br>Rasm: `أليس ذلك بقدر على أن يحى ٱلموتى` | 75:3-4 ile sureyi kapatan güçlü soru. | Duru, vurucu final. v1.1: Tekil ذَٰلِكَ ve fazladan 'yeniden' sadeleştirildi. |

---

## 76. İnsân Suresi (الإنسان — `76:1`–`76:31`)
- **Kaynak:** `surahs/076_insan.json` | **Ayet Sayısı:** `31` | **Benzersiz Kök:** `112` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`76:1-4`:** İnsanın anılmayan başlangıçtan karışımlı bir damla özden işitir-görür varlığa çıkışı, iyilik bilme ile üstünü örtme yol ayrımı
- **`76:5-22`:** Erdeme yönelenlerin adaklarını yerine getirip yoksulu, yetimi ve tutsağı yalnızca Allah'ın yüzü uğruna doyuruşları; karşılığında esenlik korusu ve duru içecekler
- **`76:23-31`:** Okuma derlemesinin parça parça indirilişi, Rabbin yargısına dirençle dayanma, gece-gündüz anış ve Allah'ın dilemesiyle koruyucu kapsayıcılığa giriş

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`76:1`** | `أ-ت-ي`, `أ-ن-س`, `ح-ي-ن`, `د-ه-ر`, `ذ-ك-ر`, `ش-ي-أ`, `ك-و-ن`<br>Rasm: `هل أتى على ٱلإنسن حين من ٱلدهر لم يكن شيـا مذكورا` | د-ه-ر ve ح-ي-ن çekirdekleri eksiksiz. | Duru ve derin Arı Türkçe. Kural 14: Arapça 'zaman' -> Arı Türkçe 'çağ'. |
| **`76:2`** | `أ-ن-س`, `ب-ص-ر`, `ب-ل-و`, `ج-ع-ل`, `خ-ل-ق`, `س-م-ع`, `م-ش-ج`, `ن-ط-ف`<br>Rasm: `إنا خلقنا ٱلإنسن من نطفة أمشاج نبتليه فجعلنه سميعا بصيرا` | م-ش-ج kilitli çekirdeği eksiksiz. | Akıcı Arı Türkçe. |
| **`76:3`** | `س-ب-ل`, `ش-ك-ر`, `ك-ف-ر`, `ه-د-ي`<br>Rasm: `إنا هدينه ٱلسبيل إما شاكرا وإما كفورا` | ش-ك-ر ↔ ك-ف-ر Mesânî ekseni Kural 14'e tam uygun kuruldu. | Kural 14 tam uyumlu. |
| **`76:4`** | `س-ع-ر`, `س-ل-س-ل`, `ع-ت-د`, `غ-ل-ل`, `ك-ف-ر`<br>Rasm: `إنا أعتدنا للكفرين سلسلا وأغللا وسعيرا` | Farsça 'zincir' ve çapraz 'harlanan' dışlandı. | Kural 14 tam uyumlu. Kural 14 ön temizliği: Çapraz 'hazırladık' (ح-ض-ر) -> ع-ت-د 'donatıp beklettik'. v1.1: Çapraz 'halka' (ح-ل-ق) ve fazladan 'demir' -> öz Türkçe 'bukağılar'; 81:12/84:12 س-ع-ر birliği ('körüklenip tutuşmuş'). |
| **`76:5`** | `ب-ر-ر`, `ش-ر-ب`, `ك-أ-س`, `ك-ف-ر`, `ك-و-ن`, `م-ز-ج`<br>Rasm: `إن ٱلأبرار يشربون من كأس كان مزاجها كافورا` | 83:27 ve 78:34 ile %100 ifade birliği. | Duru Arı Türkçe. Kural 14 ön temizliği: Farsça 'harman' -> 'karışımı' (83:27 uyumu); ب-ر-ر birliği. |
| **`76:6`** | `أ-ل-ه`, `ش-ر-ب`, `ع-ب-د`, `ع-ي-ن`, `ف-ج-ر`<br>Rasm: `عينا يشرب بها عباد ٱلله يفجرونها تفجيرا` | ع-ب-د ve ف-ج-ر çekirdekleri eksiksiz. | Akıcı Arı Türkçe. v1.1: Ayette olmayan 'dilediklerince' -> تَفْجِيرًا 'gürül gürül'. |
| **`76:7`** | `خ-و-ف`, `ش-ر-ر`, `ط-ي-ر`, `ك-و-ن`, `ن-ذ-ر`, `و-ف-ي`, `ي-و-م`<br>Rasm: `يوفون بٱلنذر ويخافون يوما كان شره مستطيرا` | ش-ر-ر ve ط-ي-ر çekirdekleri eksiksiz. | Duru Arı Türkçe. v1.1: ن-ذ-ر öz Türkçe 'adaklarını' (و-ع-د ayrımı). |
| **`76:8`** | `أ-س-ر`, `ح-ب-ب`, `س-ك-ن`, `ط-ع-م`, `ي-ت-م`<br>Rasm: `ويطعمون ٱلطعام على حبه مسكينا ويتيما وأسيرا` | عَلَىٰ حُبِّهِۦ ('ona duydukları sevgiye karşın') inceliği korundu. | Akıcı ve etkileyici Arı Türkçe. |
| **`76:9`** | `أ-ل-ه`, `ج-ز-ي`, `ر-و-د`, `ش-ك-ر`, `ط-ع-م`, `و-ج-ه`<br>Rasm: `إنما نطعمكم لوجه ٱلله لا نريد منكم جزاء ولا شكورا` | 92:20 ve Glossary v1.4 ile birebir uyum. | Kural 14 tam uyumlu. v1.1: ر-و-د ('istiyoruz') ve ش-ك-ر ('iyilik bilişi') netleştirildi. |
| **`76:10`** | `خ-و-ف`, `ر-ب-ب`, `ع-ب-س`, `ق-م-ط-ر`, `ي-و-م`<br>Rasm: `إنا نخاف من ربنا يوما عبوسا قمطريرا` | ع-ب-س ve ق-م-ط-ر çekirdekleri eksiksiz. | Güçlü Arı Türkçe. v1.1: Çift '-dan/-den' pürüzü giderildi. |
| **`76:11`** | `أ-ل-ه`, `س-ر-ر`, `ش-ر-ر`, `ل-ق-ي`, `ن-ض-ر`, `و-ق-ي`, `ي-و-م`<br>Rasm: `فوقىهم ٱلله شر ذلك ٱليوم ولقىهم نضرة وسرورا` | 83:24 ve 84:9 ile %100 kök birliği. | Duru Arı Türkçe. Kural 14 ön temizliği: Farsça 'taze' -> 'diri'. |
| **`76:12`** | `ج-ز-ي`, `ج-ن-ن`, `ح-ر-ر`, `ص-ب-ر`<br>Rasm: `وجزىهم بما صبروا جنة وحريرا` | Glossary v1.4 kalıpları eksiksiz. | Yalın, duru Arı Türkçe. v1.1: Ayette olmayan 'giysiler' kaldırıldı (76:21'de karşılandı). |
| **`76:13`** | `أ-ر-ك`, `ر-أ-ي`, `ز-م-ه-ر`, `ش-م-س`, `و-ك-أ`<br>Rasm: `متكـين فيها على ٱلأرائك لا يرون فيها شمسا ولا زمهريرا` | ز-م-ه-ر kilitli çekirdeği eksiksiz. | Canlı ve duru Arı Türkçe. v1.1: Fazladan 'kavurucu' ve 'iliklere işleyen' kaldırıldı. |
| **`76:14`** | `د-ن-و`, `ذ-ل-ل`, `ظ-ل-ل`, `ق-ط-ف`<br>Rasm: `ودانية عليهم ظللها وذللت قطوفها تذليلا` | ق-ط-ف kilitli çekirdeği eksiksiz; Farsça 'meyve' dışlandı. | Kural 14 tam uyumlu. v1.1: ذُلِّلَتْ (ذ-ل-ل) د-ن-و alanından ayrıldı. |
| **`76:15`** | `أ-ن-ي`, `ط-و-ف`, `ف-ض-ض`, `ق-ر-ر`, `ك-و-ب`, `ك-و-ن`<br>Rasm: `ويطاف عليهم بـانية من فضة وأكواب كانت قواريرا` | 88:14 ile ك-و-ب birliği korundu; çapraz 'kulp' dışlandı. | Kural 14 tam uyumlu. v1.1: Arapça/Yunanca 'billur' -> Arı Türkçe 'saydam'. |
| **`76:16`** | `ف-ض-ض`, `ق-د-ر`, `ق-ر-ر`<br>Rasm: `قواريرا من فضة قدروها تقديرا` | ق-د-ر mef'ul-i mutlak vurgusu eksiksiz. | Kural 14: 'tam' dışlandı; %100 Arı Türkçe. v1.1: 'billur' -> 'saydam'; fazladan 'ince' kaldırıldı. |
| **`76:17`** | `س-ق-ي`, `ك-أ-س`, `ك-و-ن`, `م-ز-ج`<br>Rasm: `ويسقون فيها كأسا كان مزاجها زنجبيلا` | 76:5 ile paralel kurgu korundu. | Duru Arı Türkçe. Kural 14 ön temizliği: Farsça 'harman' -> 'karışımı'. |
| **`76:18`** | `س-م-و`, `ع-ي-ن`<br>Rasm: `عينا فيها تسمى سلسبيلا` | Özgün pınar adı korundu. | Yalın Arı Türkçe. |
| **`76:19`** | `ح-س-ب`, `خ-ل-د`, `ر-أ-ي`, `ط-و-ف`, `ل-أ-ل-أ`, `ن-ث-ر`, `و-ل-د`<br>Rasm: `ويطوف عليهم ولدن مخلدون إذا رأيتهم حسبتهم لؤلؤا منثورا` | 82:2 ن-ث-ر ve ل-أ-ل-أ çekirdeği korundu. | Duru, durgun görsellik. |
| **`76:20`** | `ر-أ-ي`, `ك-ب-ر`, `م-ل-ك`, `ن-ع-م`<br>Rasm: `وإذا رأيت ثم رأيت نعيما وملكا كبيرا` | م-ل-ك ve ن-ع-م birliği korundu. | Akıcı Arı Türkçe. |
| **`76:21`** | `ث-و-ب`, `ح-ل-ي`, `خ-ض-ر`, `ر-ب-ب`, `س-ق-ي`, `س-و-ر`, `ش-ر-ب`, `ط-ه-ر`, `ع-ل-و`, `ف-ض-ض`<br>Rasm: `عليهم ثياب سندس خضر وإستبرق وحلوا أساور من فضة وسقىهم ربهم شرابا طهورا` | Arapça 'kumaş' ve Farsça 'atlas' dışlandı -> 'ipek/dokuma'. | Kural 14 tam uyumlu. v1.1: Düşen ثِيَابُ ('giysiler') geri kazandırıldı. |
| **`76:22`** | `ج-ز-ي`, `س-ع-ي`, `ش-ك-ر`, `ك-و-ن`<br>Rasm: `إن هذا كان لكم جزاء وكان سعيكم مشكورا` | ش-ك-ر (76:3/9 kök bağı) eksiksiz. | Duru Arı Türkçe. |
| **`76:23`** | `ق-ر-أ`, `ن-ز-ل`<br>Rasm: `إنا نحن نزلنا عليك ٱلقرءان تنزيلا` | ن-ز-ل II. bab ve çift özne vurgusu eksiksiz. | Kural 14: 'bizzat' ve 'metin' dışlandı; %100 Arı Türkçe. v1.1: Farsça 'parça parça' -> Arı Türkçe 'bölüm bölüm'. |
| **`76:24`** | `أ-ث-م`, `ح-ك-م`, `ر-ب-ب`, `ص-ب-ر`, `ط-و-ع`, `ك-ف-ر`<br>Rasm: `فٱصبر لحكم ربك ولا تطع منهم ءاثما أو كفورا` | 95:8 ve 83:12 ile %100 ifade birliği. | Duru, güçlü Arı Türkçe. v1.1: 83:12 أ-ث-م birliği ('yozlaştırıcı suça gömülmüş'). |
| **`76:25`** | `أ-ص-ل`, `ب-ك-ر`, `ذ-ك-ر`, `ر-ب-ب`, `س-م-و`<br>Rasm: `وٱذكر ٱسم ربك بكرة وأصيلا` | Kural 14: 'sabah' dışlandı; ب-ك-ر ve أ-ص-ل eksiksiz. | Duru Arı Türkçe. |
| **`76:26`** | `س-ب-ح`, `س-ج-د`, `ط-و-ل`, `ل-ي-ل`<br>Rasm: `ومن ٱليل فٱسجد له وسبحه ليلا طويلا` | 96:19 ve Glossary birliği korundu. | Yalın ve akıcı Arı Türkçe. |
| **`76:27`** | `ث-ق-ل`, `ح-ب-ب`, `ع-ج-ل`, `و-ذ-ر`, `و-ر-ي`, `ي-و-م`<br>Rasm: `إن هؤلاء يحبون ٱلعاجلة ويذرون وراءهم يوما ثقيلا` | ع-ج-ل çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`76:28`** | `أ-س-ر`, `ب-د-ل`, `خ-ل-ق`, `ش-د-د`, `ش-ي-أ`, `م-ث-ل`<br>Rasm: `نحن خلقنهم وشددنا أسرهم وإذا شئنا بدلنا أمثلهم تبديلا` | أ-س-ر anatomik bağ çekirdeği korundu. | Güçlü Arı Türkçe. |
| **`76:29`** | `أ-خ-ذ`, `ذ-ك-ر`, `ر-ب-ب`, `س-ب-ل`, `ش-ي-أ`<br>Rasm: `إن هذه تذكرة فمن شاء ٱتخذ إلى ربه سبيلا` | 80:11 ve 78:39 birliği korundu. | Duru Arı Türkçe. |
| **`76:30`** | `أ-ل-ه`, `ح-ك-م`, `ش-ي-أ`, `ع-ل-م`, `ك-و-ن`<br>Rasm: `وما تشاءون إلا أن يشاء ٱلله إن ٱلله كان عليما حكيما` | 81:29 ve Kural 14 tam uyumlu. | Duru Arı Türkçe. |
| **`76:31`** | `أ-ل-م`, `د-خ-ل`, `ر-ح-م`, `ش-ي-أ`, `ظ-ل-م`, `ع-د-د`, `ع-ذ-ب`<br>Rasm: `يدخل من يشاء فى رحمته وٱلظلمين أعد لهم عذابا أليما` | ر-ح-م ve ظ-ل-م çekirdekleri çapraz kökler dışlanarak kuruldu. | Kural 14: 'rahmet', 'zulüm' ve 'hak' dışlandı; %100 Arı Türkçe. Kural 14 ön temizliği: Çapraz 'hazırlamıştır' (ح-ض-ر) -> ع-د-د 'kurup bekletmiştir'. |

---

## 77. Mürselât Suresi (المرسلات — `77:1`–`77:50`)
- **Kaynak:** `surahs/077_murselat.json` | **Ayet Sayısı:** `50` | **Benzersiz Kök:** `79` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`77:1-15`:** Ardışık gönderilen, savuran, yayan, ayıran ve anımsatma bırakan güçlerin tanıklığıyla Kesin Ayrım Gününün gelişi
- **`77:16-28`:** Önceki suçluların sonu, bir damla sudan insanın ölçülü var edilişi ve yeryüzünün kucaklayıcı barınak oluşu
- **`77:29-40`:** Yalanlayıcıların üç kollu gölgeye sürülüşü, konuşamadıkları Kesin Ayrım Günü ve meydan okuma
- **`77:41-50`:** Kendini koruyup sakınanların gölgelikler ve pınarlar içindeki ödülü ile eğilmekten kaçınan suçluların son uyarısı

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`77:1`** | `ر-س-ل`, `ع-ر-ف`<br>Rasm: `وٱلمرسلت عرفا` | عُرْفًا fiziksel ardışıklık çekirdeği korundu. | Duru Arı Türkçe. v1.1: 'art arda ardışık' totolojisi giderildi. |
| **`77:2`** | `ع-ص-ف`<br>Rasm: `فٱلعصفت عصفا` | ع-ص-ف mef'ul-i mutlak vurgusu eksiksiz. | Yalın Arı Türkçe. |
| **`77:3`** | `ن-ش-ر`<br>Rasm: `وٱلنشرت نشرا` | ن-ش-ر birliği korundu. | Duru Arı Türkçe. |
| **`77:4`** | `ف-ر-ق`<br>Rasm: `فٱلفرقت فرقا` | ف-ر-ق mef'ul-i mutlak vurgusu eksiksiz. | Akıcı Arı Türkçe. |
| **`77:5`** | `ذ-ك-ر`, `ل-ق-ي`<br>Rasm: `فٱلملقيت ذكرا` | ل-ق-ي ve ذ-ك-ر çekirdekleri korundu. | Duru Arı Türkçe. |
| **`77:6`** | `ع-ذ-ر`, `ن-ذ-ر`<br>Rasm: `عذرا أو نذرا` | عُذْرًا أَوْ نُذْرًا ikiliği korundu. | Yalın Arı Türkçe. |
| **`77:7`** | `و-ع-د`, `و-ق-ع`<br>Rasm: `إنما توعدون لوقع` | إِنَّمَا vurgusu eksiksiz. | Keskin Arı Türkçe. v1.1: Çapraz 'şey' (ش-ي-أ) kaldırıldı. |
| **`77:8`** | `ط-م-س`, `ن-ج-م`<br>Rasm: `فإذا ٱلنجوم طمست` | ط-م-س kilitli çekirdeği korundu. | Duru Arı Türkçe. |
| **`77:9`** | `س-م-و`, `ف-ر-ج`<br>Rasm: `وإذا ٱلسماء فرجت` | ف-ر-ج çekirdeği korundu. | Yalın Arı Türkçe. |
| **`77:10`** | `ج-ب-ل`, `ن-س-ف`<br>Rasm: `وإذا ٱلجبال نسفت` | ن-س-ف kilitli çekirdeği eksiksiz. | Güçlü Arı Türkçe. v1.1: Yunanca 'temel' -> Arı Türkçe 'kökünden'. |
| **`77:11`** | `ر-س-ل`, `و-ق-ت`<br>Rasm: `وإذا ٱلرسل أقتت` | و-ق-ت Arı Türkçe kuruldu. | Kural 14 tam uyumlu. v1.1: Arapça 'an' kaldırıldı; 78:17 و-ق-ت birliği ('buluşma eşiği'). |
| **`77:12`** | `أ-ج-ل`, `ي-و-م`<br>Rasm: `لأى يوم أجلت` | أُجِّلَتْ edilgen yapısı korundu. | Yalın soru sözdizimi. |
| **`77:13`** | `ف-ص-ل`, `ي-و-م`<br>Rasm: `ليوم ٱلفصل` | 78:17 ile %100 ifade birliği. | Duru Arı Türkçe. |
| **`77:14`** | `د-ر-ي`, `ف-ص-ل`, `ي-و-م`<br>Rasm: `وما أدرىك ما يوم ٱلفصل` | 101:3 ve 78:17 kalıpları birebir korundu. | Kural 14 tam uyumlu. |
| **`77:15`** | `ك-ذ-ب`<br>Rasm: `ويل يومئذ للمكذبين` | 10 kez yinelenen Mesânî kapanış nakaratı birebir korundu. | Yalın, vurucu Arı Türkçe. |
| **`77:16`** | `أ-و-ل`, `ه-ل-ك`<br>Rasm: `ألم نهلك ٱلأولين` | ه-ل-ك çekirdeği eksiksiz. | Yalın Arı Türkçe. |
| **`77:17`** | `أ-خ-ر`, `ت-ب-ع`<br>Rasm: `ثم نتبعهم ٱلءاخرين` | أ-و-ل ↔ أ-خ-ر simetrisi korundu. | Duru Arı Türkçe. |
| **`77:18`** | `ج-ر-م`, `ف-ع-ل`<br>Rasm: `كذلك نفعل بٱلمجرمين` | 83:29 birliği korundu. | Yalın Arı Türkçe. |
| **`77:19`** | `ك-ذ-ب`<br>Rasm: `ويل يومئذ للمكذبين` | 10 kez yinelenen Mesânî kapanış nakaratı birebir korundu. | Yalın, vurucu Arı Türkçe. |
| **`77:20`** | `خ-ل-ق`, `م-ه-ن`, `م-و-ه`<br>Rasm: `ألم نخلقكم من ماء مهين` | م-ه-ن çekirdeği korundu. | Duru Arı Türkçe. |
| **`77:21`** | `ج-ع-ل`, `ق-ر-ر`, `م-ك-ن`<br>Rasm: `فجعلنه فى قرار مكين` | م-ك-ن birliği korundu. | Akıcı Arı Türkçe. |
| **`77:22`** | `ع-ل-م`, `ق-د-ر`<br>Rasm: `إلى قدر معلوم` | ق-د-ر ve ع-ل-م çekirdekleri eksiksiz. | Yalın Arı Türkçe. v1.1: Fazladan 'belirli' kaldırıldı. |
| **`77:23`** | `ق-د-ر`, `ن-ع-م`<br>Rasm: `فقدرنا فنعم ٱلقدرون` | ق-د-ر kök tekrarı korundu. | Duru ve güçlü Arı Türkçe. |
| **`77:24`** | `ك-ذ-ب`<br>Rasm: `ويل يومئذ للمكذبين` | 10 kez yinelenen Mesânî kapanış nakaratı birebir korundu. | Yalın, vurucu Arı Türkçe. |
| **`77:25`** | `أ-ر-ض`, `ج-ع-ل`, `ك-ف-ت`<br>Rasm: `ألم نجعل ٱلأرض كفاتا` | ك-ف-ت kilitli çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`77:26`** | `ح-ي-ي`, `م-و-ت`<br>Rasm: `أحياء وأموتا` | Mesânî ikilisi yalın korundu. | %100 Arı Türkçe. |
| **`77:27`** | `ج-ع-ل`, `ر-س-و`, `س-ق-ي`, `ش-م-خ`, `ف-ر-ت`, `م-و-ه`<br>Rasm: `وجعلنا فيها روسى شمخت وأسقينكم ماء فراتا` | ش-م-خ ve ف-ر-ت çekirdekleri eksiksiz. | Akıcı Arı Türkçe. v1.1: Olumlu mazi kip (وَجَعَلْنَا ... وَأَسْقَيْنَٰكُم) düzeltildi. |
| **`77:28`** | `ك-ذ-ب`<br>Rasm: `ويل يومئذ للمكذبين` | 10 kez yinelenen Mesânî kapanış nakaratı birebir korundu. | Yalın, vurucu Arı Türkçe. |
| **`77:29`** | `ط-ل-ق`, `ك-ذ-ب`, `ك-و-ن`<br>Rasm: `ٱنطلقوا إلى ما كنتم به تكذبون` | 83:17 ile paralel sözdizimi korundu. | Keskin Arı Türkçe. v1.1: Çapraz 'şey' ve fazladan 'Haydi' kaldırıldı. |
| **`77:30`** | `ث-ل-ث`, `ش-ع-ب`, `ط-ل-ق`, `ظ-ل-ل`<br>Rasm: `ٱنطلقوا إلى ظل ذى ثلث شعب` | ش-ع-ب kilitli çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`77:31`** | `ظ-ل-ل`, `غ-ن-ي`, `ل-ه-ب`<br>Rasm: `لا ظليل ولا يغنى من ٱللهب` | 111:3 ل-ه-ب ve 92:11 غ-ن-ي birliği korundu. | Akıcı Arı Türkçe. |
| **`77:32`** | `ر-م-ي`, `ش-ر-ر`, `ق-ص-ر`<br>Rasm: `إنها ترمى بشرر كٱلقصر` | ش-ر-ر ve ق-ص-ر somut imgeleri korundu. | Duru Arı Türkçe. |
| **`77:33`** | `ج-م-ل`, `ص-ف-ر`<br>Rasm: `كأنه جملت صفر` | ج-م-ل kilitli çekirdeği eksiksiz. | Canlı Arı Türkçe. Kural 14: Farsça '-ki'li 'sanki' kaldırıldı. |
| **`77:34`** | `ك-ذ-ب`<br>Rasm: `ويل يومئذ للمكذبين` | 10 kez yinelenen Mesânî kapanış nakaratı birebir korundu. | Yalın, vurucu Arı Türkçe. |
| **`77:35`** | `ن-ط-ق`, `ي-و-م`<br>Rasm: `هذا يوم لا ينطقون` | Yalın ve keskin. | %100 Arı Türkçe. |
| **`77:36`** | `أ-ذ-ن`, `ع-ذ-ر`<br>Rasm: `ولا يؤذن لهم فيعتذرون` | أ-ذ-ن ve ع-ذ-ر çekirdekleri eksiksiz. | Kural 14: 'ki' dışlandı; %100 Arı Türkçe. |
| **`77:37`** | `ك-ذ-ب`<br>Rasm: `ويل يومئذ للمكذبين` | 10 kez yinelenen Mesânî kapanış nakaratı birebir korundu. | Yalın, vurucu Arı Türkçe. |
| **`77:38`** | `أ-و-ل`, `ج-م-ع`, `ف-ص-ل`, `ي-و-م`<br>Rasm: `هذا يوم ٱلفصل جمعنكم وٱلأولين` | Kesin Ayrım Günü birliği korundu. | Güçlü Arı Türkçe. |
| **`77:39`** | `ك-و-ن`, `ك-ي-د`<br>Rasm: `فإن كان لكم كيد فكيدون` | ك-ي-د birliği korundu; 'Eğer' dışlandı. | Kural 14 tam uyumlu. v1.1: Fazladan 'Kuracağınız' ve 'haydi' kaldırıldı. |
| **`77:40`** | `ك-ذ-ب`<br>Rasm: `ويل يومئذ للمكذبين` | 10 kez yinelenen Mesânî kapanış nakaratı birebir korundu. | Yalın, vurucu Arı Türkçe. |
| **`77:41`** | `ظ-ل-ل`, `ع-ي-ن`, `و-ق-ي`<br>Rasm: `إن ٱلمتقين فى ظلل وعيون` | 77:30-31 ↔ 77:41 ظ-ل-ل karşıtlığı birebir kuruldu. | Duru Arı Türkçe. |
| **`77:42`** | `ش-ه-و`, `ف-ك-ه`<br>Rasm: `وفوكه مما يشتهون` | Kural 14: 'meyve' dışlandı. | Akıcı Arı Türkçe. |
| **`77:43`** | `أ-ك-ل`, `ش-ر-ب`, `ع-م-ل`, `ك-و-ن`, `ه-ن-أ`<br>Rasm: `كلوا وٱشربوا هنيـا بما كنتم تعملون` | ه-ن-أ kilitli çekirdeği eksiksiz işlendi. | Kural 14: Arapça 'afiyet' dışlandı; %100 Arı Türkçe. v1.1: 'sinerek' eşseslilik yanılsaması -> 'içinize sine sine'. |
| **`77:44`** | `ج-ز-ي`, `ح-س-ن`<br>Rasm: `إنا كذلك نجزى ٱلمحسنين` | ج-ز-ي ve ح-س-ن birliği korundu. | Duru Arı Türkçe. |
| **`77:45`** | `ك-ذ-ب`<br>Rasm: `ويل يومئذ للمكذبين` | 10 kez yinelenen Mesânî kapanış nakaratı birebir korundu. | Yalın, vurucu Arı Türkçe. |
| **`77:46`** | `أ-ك-ل`, `ج-ر-م`, `ق-ل-ل`, `م-ت-ع`<br>Rasm: `كلوا وتمتعوا قليلا إنكم مجرمون` | 77:43 ↔ 77:46 ironik Mesânî karşıtlığı korundu. | Vurucu Arı Türkçe. |
| **`77:47`** | `ك-ذ-ب`<br>Rasm: `ويل يومئذ للمكذبين` | 10 kez yinelenen Mesânî kapanış nakaratı birebir korundu. | Yalın, vurucu Arı Türkçe. |
| **`77:48`** | `ر-ك-ع`, `ق-و-ل`<br>Rasm: `وإذا قيل لهم ٱركعوا لا يركعون` | Döngüsel 'rükû' dışlandı. | Kural 14 & Tabula Rasa tam uyumlu. |
| **`77:49`** | `ك-ذ-ب`<br>Rasm: `ويل يومئذ للمكذبين` | 10 kez yinelenen Mesânî kapanış nakaratı birebir korundu. | Yalın, vurucu Arı Türkçe. |
| **`77:50`** | `أ-م-ن`, `ب-ع-د`, `ح-د-ث`<br>Rasm: `فبأى حديث بعده يؤمنون` | ح-د-ث ve أ-م-ن birliği korundu. | Keskin kapanış sorusu. |

---

## 78. Nebe Suresi (النبأ — `78:1`–`78:40`)
- **Kaynak:** `surahs/078_nebe.json` | **Ayet Sayısı:** `40` | **Benzersiz Kök:** `100` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`78:1-5`:** Üzerinde ayrılığa düştükleri o pek büyük bildirim üzerine birbirlerine soruşları ve yakında kesinlikle bilecekleri uyarısı
- **`78:6-16`:** Yeryüzü döşeği, dağ kazıkları, eşli yaratılış, uyku-gece-gündüz döngüsü, yedi sağlam gök, harlı ışık kaynağı ve yağmurla yeşeren koruluklar
- **`78:17-30`:** Kesin Ayrım Gününün belirlenmiş eşiği, göğün kapı kapı açılışı ve ölçüyü aşanların gözetim hattındaki denk karşılığı
- **`78:31-40`:** Kendini koruyup sakınanların kurtuluş erişi, koruluklar, yüce duruş günü ve gerçeğin üstünü örtenin 'keşke toprak olsaydım' pişmanlığı

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`78:1`** | `س-أ-ل`<br>Rasm: `عم يتساءلون` | عَمَّ yoğun merak sorusu korundu. | Yalın ve canlı Arı Türkçe. v1.1: عَمَّ vektörü ('ne üzerine') korundu. |
| **`78:2`** | `ع-ظ-م`, `ن-ب-أ`<br>Rasm: `عن ٱلنبإ ٱلعظيم` | Kural 14: 'haber' dışlandı; ن-ب-أ çekirdeği korundu. | Duru Arı Türkçe. v1.1: ن-ب-أ ('duyuru') ile خ-ب-ر ('bildirim') Furûku netleştirildi. |
| **`78:3`** | `خ-ل-ف`<br>Rasm: `ٱلذى هم فيه مختلفون` | Sıfat cümlesi akıcı biçimde bağlandı. | Yalın Arı Türkçe. v1.1: 78:2 ن-ب-أ ('duyuru') birliği. |
| **`78:4`** | `ع-ل-م`<br>Rasm: `كلا سيعلمون` | 102:3 ile %100 ifade birliği. | Keskin Arı Türkçe. v1.1: سَـ yakın gelecek ('Yakında') 102:3 سَوْفَ ('İleride') ile ayrıştırıldı. |
| **`78:5`** | `ع-ل-م`<br>Rasm: `ثم كلا سيعلمون` | 102:4 ile %100 ifade birliği. | Duru Arı Türkçe. v1.1: سَـ yakın gelecek birliği. |
| **`78:6`** | `أ-ر-ض`, `ج-ع-ل`, `م-ه-د`<br>Rasm: `ألم نجعل ٱلأرض مهدا` | م-ه-د kilitli çekirdeği eksiksiz. | Akıcı Arı Türkçe. v1.1: Fazladan 'yaşam' kaldırıldı. |
| **`78:7`** | `ج-ب-ل`, `و-ت-د`<br>Rasm: `وٱلجبال أوتادا` | و-ت-د somut çekirdeği korundu. | Yalın Arı Türkçe. |
| **`78:8`** | `خ-ل-ق`, `ز-و-ج`<br>Rasm: `وخلقنكم أزوجا` | ز-و-ج birliği korundu. | Duru Arı Türkçe. |
| **`78:9`** | `ج-ع-ل`, `س-ب-ت`, `ن-و-م`<br>Rasm: `وجعلنا نومكم سباتا` | س-ب-ت kilitli çekirdeği eksiksiz. | Duru ve somut Arı Türkçe. v1.1: İtalyanca 'mola' ve fazladan 'yorgunluğu' kaldırıldı -> 'dinlenme durağı'. |
| **`78:10`** | `ج-ع-ل`, `ل-ب-س`, `ل-ي-ل`<br>Rasm: `وجعلنا ٱليل لباسا` | Somut imge birebir korundu. | Yalın Arı Türkçe. |
| **`78:11`** | `ج-ع-ل`, `ع-ي-ش`, `ن-ه-ر`<br>Rasm: `وجعلنا ٱلنهار معاشا` | ع-ي-ش çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`78:12`** | `ب-ن-ي`, `س-ب-ع`, `ش-د-د`, `ف-و-ق`<br>Rasm: `وبنينا فوقكم سبعا شدادا` | ش-د-د çekirdeği (Arapça 'şiddetli' yerine Arı Türkçe 'sağlam, pek güçlü') korundu. | Kural 14 tam uyumlu. v1.1: Ayette olmayan 'gök' kaldırıldı. |
| **`78:13`** | `ج-ع-ل`, `س-ر-ج`, `و-ه-ج`<br>Rasm: `وجعلنا سراجا وهاجا` | و-ه-ج mübalâğa çekirdeği eksiksiz. | Canlı ve duru Arı Türkçe. v1.1: Latince/Arapça 'kandil' kaldırıldı; ج-ع-ل 78:9-11 ('kıldık') birliği sağlandı. |
| **`78:14`** | `ث-ج-ج`, `ع-ص-ر`, `م-و-ه`, `ن-ز-ل`<br>Rasm: `وأنزلنا من ٱلمعصرت ماء ثجاجا` | ع-ص-ر ve ث-ج-ج kilitli çekirdekleri eksiksiz. | Akıcı Arı Türkçe. |
| **`78:15`** | `ح-ب-ب`, `خ-ر-ج`, `ن-ب-ت`<br>Rasm: `لنخرج به حبا ونباتا` | 80:27 ile kök birliği korundu. | Yalın Arı Türkçe. v1.1: Farsça 'taneler' -> Arı Türkçe 'ekin çekirdekleri'. |
| **`78:16`** | `ج-ن-ن`, `ل-ف-ف`<br>Rasm: `وجنت ألفافا` | ل-ف-ف ve ج-ن-ن çekirdekleri eksiksiz. | Kural 14 tam uyumlu. |
| **`78:17`** | `ف-ص-ل`, `ك-و-ن`, `و-ق-ت`, `ي-و-م`<br>Rasm: `إن يوم ٱلفصل كان ميقتا` | ف-ص-ل ve و-ق-ت Arı Türkçe işlendi. | Kural 14 tam uyumlu. |
| **`78:18`** | `أ-ت-ي`, `ص-و-ر`, `ف-و-ج`, `ن-ف-خ`, `ي-و-م`<br>Rasm: `يوم ينفخ فى ٱلصور فتأتون أفواجا` | 110:2 ف-و-ج birliği korundu. | Duru Arı Türkçe. |
| **`78:19`** | `ب-و-ب`, `س-م-و`, `ف-ت-ح`, `ك-و-ن`<br>Rasm: `وفتحت ٱلسماء فكانت أبوبا` | Somut imge eksiksiz. | Yalın Arı Türkçe. v1.1: Fazladan 'boydan boya' kaldırıldı. |
| **`78:20`** | `ج-ب-ل`, `س-ر-ب`, `س-ي-ر`, `ك-و-ن`<br>Rasm: `وسيرت ٱلجبال فكانت سرابا` | 81:3 ile birebir uyum. | Duru Arı Türkçe. v1.1: Arapça 'serap' -> öz Türkçe 'ılgım'. |
| **`78:21`** | `ر-ص-د`, `ك-و-ن`<br>Rasm: `إن جهنم كانت مرصادا` | 89:14 ر-ص-د ve جَهَنَّم birliği %100 korundu. | Kural 14 & Tabula Rasa tam uyumlu. Kural 14: Çapraz 'hat' (خ-ط-ط) -> 'geçit' (89:14 uyumu). |
| **`78:22`** | `أ-و-ب`, `ط-غ-ي`<br>Rasm: `للطغين مـابا` | ط-غ-ي ve أ-و-ب çekirdekleri eksiksiz. | Duru Arı Türkçe. |
| **`78:23`** | `ح-ق-ب`, `ل-ب-ث`<br>Rasm: `لبثين فيها أحقابا` | ح-ق-ب çekirdeği eksiksiz. | Yalın Arı Türkçe. |
| **`78:24`** | `ب-ر-د`, `ذ-و-ق`, `ش-ر-ب`<br>Rasm: `لا يذوقون فيها بردا ولا شرابا` | Yalın ve doğrudan. | Sıfır ödünç. |
| **`78:25`** | `ح-م-م`, `غ-س-ق`<br>Rasm: `إلا حميما وغساقا` | ح-م-م ve غ-س-ق kilitli çekirdekleri eksiksiz. | Somut ve duru Arı Türkçe. v1.1: Çift istisna ('yalnızca ... dışında') temizlendi. |
| **`78:26`** | `ج-ز-ي`, `و-ف-ق`<br>Rasm: `جزاء وفاقا` | ج-ز-ي ve و-ف-ق birliği eksiksiz. | Duru Arı Türkçe. v1.1: Fazladan 'yaptıklarına' kaldırıldı. |
| **`78:27`** | `ح-س-ب`, `ر-ج-و`, `ك-و-ن`<br>Rasm: `إنهم كانوا لا يرجون حسابا` | ح-س-ب birliği korundu. | Kural 14 tam uyumlu. |
| **`78:28`** | `أ-ي-ي`, `ك-ذ-ب`<br>Rasm: `وكذبوا بـايتنا كذابا` | كِذَابًا vurgusu ('katıca') korundu. | Duru Arı Türkçe. |
| **`78:29`** | `ح-ص-ي`, `ش-ي-أ`, `ك-ت-ب`, `ك-ل-ل`<br>Rasm: `وكل شىء أحصينه كتبا` | Kural 14: 'her' dışlandı; ح-ص-ي ve ك-ت-ب eksiksiz. | Akıcı Arı Türkçe. v1.1: Arapça 'kayıt' -> 'yazıya geçirmişizdir'. |
| **`78:30`** | `ذ-و-ق`, `ز-ي-د`, `ع-ذ-ب`<br>Rasm: `فذوقوا فلن نزيدكم إلا عذابا` | 78:24 ذ-و-ق ile kök bağı korundu. | Vurucu Arı Türkçe. v1.1: Çapraz 'şey' (ش-ي-أ) kaldırıldı. |
| **`78:31`** | `ف-و-ز`, `و-ق-ي`<br>Rasm: `إن للمتقين مفازا` | 78:21-30 ↔ 78:31-36 Mesânî karşıtlığı kuruldu. | Duru Arı Türkçe. |
| **`78:32`** | `ح-د-ق`, `ع-ن-ب`<br>Rasm: `حدائق وأعنبا` | 80:30 ile %100 uyum. | Kural 14 tam uyumlu. v1.1: Farsça 'bağları' -> 'üzüm asmaları'. |
| **`78:33`** | `ت-ر-ب`, `ك-ع-ب`<br>Rasm: `وكواعب أترابا` | ك-ع-ب ve ت-ر-ب kilitli çekirdekleri eksiksiz. | Duru, saygın Arı Türkçe. |
| **`78:34`** | `د-ه-ق`, `ك-أ-س`<br>Rasm: `وكأسا دهاقا` | د-ه-ق çekirdeği eksiksiz. | Somut ve yalın Arı Türkçe. |
| **`78:35`** | `س-م-ع`, `ك-ذ-ب`, `ل-غ-و`<br>Rasm: `لا يسمعون فيها لغوا ولا كذبا` | 88:11 ve 78:28 ile tam uyum. | Yalın Arı Türkçe. |
| **`78:36`** | `ج-ز-ي`, `ح-س-ب`, `ر-ب-ب`, `ع-ط-و`<br>Rasm: `جزاء من ربك عطاء حسابا` | ج-ز-ي, ع-ط-و ve ح-س-ب bağlam çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`78:37`** | `أ-ر-ض`, `ب-ي-ن`, `خ-ط-ب`, `ر-ب-ب`, `ر-ح-م`, `س-م-و`, `م-ل-ك`<br>Rasm: `رب ٱلسموت وٱلأرض وما بينهما ٱلرحمن لا يملكون منه خطابا` | 1:1-2 sabit kalıpları ve م-ل-ك birliği korundu. | Akıcı ve görkemli Arı Türkçe. |
| **`78:38`** | `أ-ذ-ن`, `ر-ح-م`, `ر-و-ح`, `ص-ف-ف`, `ص-و-ب`, `ق-و-ل`, `ق-و-م`, `ك-ل-م`, `م-ل-ك`, `ي-و-م`<br>Rasm: `يوم يقوم ٱلروح وٱلملئكة صفا لا يتكلمون إلا من أذن له ٱلرحمن وقال صوابا` | 97:4, 89:22 ve 1:1 kalıpları %100 korundu. | Duru, dengeli ve kusursuz Arı Türkçe. v1.1: Özne kayması ('kendisine onay verdiği, kendisi de...') giderildi. |
| **`78:39`** | `أ-خ-ذ`, `أ-و-ب`, `ح-ق-ق`, `ر-ب-ب`, `ش-ي-أ`, `ي-و-م`<br>Rasm: `ذلك ٱليوم ٱلحق فمن شاء ٱتخذ إلى ربه مـابا` | 78:22 ↔ 78:39 أ-و-ب kapanış simetrisi korundu. | Yalın ve güçlü Arı Türkçe. v1.1: 78:22 مَـَٔابًا ('dönüp varış yeri') ile tek çekirdek birliği sağlandı. |
| **`78:40`** | `ت-ر-ب`, `ع-ذ-ب`, `ق-د-م`, `ق-ر-ب`, `ق-و-ل`, `ك-ف-ر`, `ك-و-ن`, `م-ر-أ`, `ن-ذ-ر`, `ن-ظ-ر`, `ي-د-ي`, `ي-و-م`<br>Rasm: `إنا أنذرنكم عذابا قريبا يوم ينظر ٱلمرء ما قدمت يداه ويقول ٱلكافر يليتنى كنت تربا` | 30. Cüzün kapanış ayetinde 82:5 ve Glossary kökleri eksiksiz bütünleştirildi. | Sarsıcı, duru ve %100 Arı Türkçe. Kural 14: Farsça 'keşke' -> 'ne olurdu'. v1.1: 89:24 ile birebir 'Ne olurdu' uyumu. |

---

## 79. Nâziât Suresi (النازعات — `79:1`–`79:46`)
- **Kaynak:** `surahs/079_naziat.json` | **Ayet Sayısı:** `46` | **Benzersiz Kök:** `93` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`79:1-14`:** Söküp çıkaran ve buyruğu çekip çeviren kuvvetlerin tanıklığı, art arda sarsıntılar ve tek bir uyarı haykırışıyla dümdüz uyanış meydanına çıkış
- **`79:15-26`:** Mûsâ ile ölçüyü aşan Firavun'un kıssası, Firavun'un sahte 'en üst besleyip yöneten efendi' iddiası (Allah özel adından kesin ayrım) ve caydırıcı yakalanış
- **`79:27-33`:** Göğün yüksek tavanı, gece-kuşluk döngüsü ve yeryüzünün su-otlak-dağ düzeniyle insana yeniden diriliş kanıtı
- **`79:34-46`:** Bütün küçük kaygıları bastıran en büyük taşkın olay, ölçüyü aşanla nefsini dizginleyenin Mesânî barınağı ve o belirlenmiş anın bilgisinin yalnızca Rabbe ait oluşu

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`79:1`** | `غ-ر-ق`, `ن-ز-ع`<br>Rasm: `وٱلنزعت غرقا` | ن-ز-ع ve غ-ر-ق fiziksel çekirdeği korundu. | Güçlü ve yalın Arı Türkçe. |
| **`79:2`** | `ن-ش-ط`<br>Rasm: `وٱلنشطت نشطا` | ن-ش-ط mef'ul-i mutlak vurgusu eksiksiz. | Akıcı Arı Türkçe. |
| **`79:3`** | `س-ب-ح`<br>Rasm: `وٱلسبحت سبحا` | س-ب-ح hareket çekirdeği korundu. | Yalın Arı Türkçe. |
| **`79:4`** | `س-ب-ق`<br>Rasm: `فٱلسبقت سبقا` | س-ب-ق mef'ul-i mutlak çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`79:5`** | `أ-م-ر`, `د-ب-ر`<br>Rasm: `فٱلمدبرت أمرا` | د-ب-ر gerçek kök yerinde ('çekip çevirmek') kullanıldı. | Akıcı ve kusursuz Arı Türkçe. |
| **`79:6`** | `ر-ج-ف`, `ي-و-م`<br>Rasm: `يوم ترجف ٱلراجفة` | ر-ج-ف ikilemesi korundu. | Duru Arı Türkçe. |
| **`79:7`** | `ت-ب-ع`, `ر-د-ف`<br>Rasm: `تتبعها ٱلرادفة` | ر-د-ف kilitli çekirdeği eksiksiz. | Akıcı Arı Türkçe. v1.1: Farsça 'hemen' kaldırıldı. |
| **`79:8`** | `ق-ل-ب`, `و-ج-ف`<br>Rasm: `قلوب يومئذ واجفة` | و-ج-ف çekirdeği eksiksiz; Kural 14 tam uyumlu. | Duru Arı Türkçe. v1.1: Farsça kökenli 'hızla' -> Arı Türkçe 'küt küt'. |
| **`79:9`** | `ب-ص-ر`, `خ-ش-ع`<br>Rasm: `أبصرها خشعة` | 88:2 خ-ش-ع birliği korundu. | Yalın Arı Türkçe. v1.1: Karma imge ('bakışları boynu bükük') ve 79:8 geniş zaman uyumu düzeltildi. |
| **`79:10`** | `ح-ف-ر`, `ر-د-د`, `ق-و-ل`<br>Rasm: `يقولون أءنا لمردودون فى ٱلحافرة` | ح-ف-ر kilitli fiziksel çekirdeği ('ilk ayak izimize') eksiksiz işlendi. | Kural 14: Farsça 'ki' dışlandı; %100 Arı Türkçe. |
| **`79:11`** | `ع-ظ-م`, `ك-و-ن`, `ن-خ-ر`<br>Rasm: `أءذا كنا عظما نخرة` | ن-خ-ر kilitli çekirdeği eksiksiz. | Somut ve duru Arı Türkçe. |
| **`79:12`** | `خ-س-ر`, `ق-و-ل`, `ك-ر-ر`<br>Rasm: `قالوا تلك إذا كرة خاسرة` | خ-س-ر 103:2 uyumu ('yitim') korundu. | Kural 14 tam uyumlu. |
| **`79:13`** | `ز-ج-ر`, `و-ح-د`<br>Rasm: `فإنما هى زجرة وحدة` | ز-ج-ر çekirdeği eksiksiz. | Keskin Arı Türkçe. |
| **`79:14`** | `س-ه-ر`<br>Rasm: `فإذا هم بٱلساهرة` | س-ه-ر kilitli çekirdeği eksiksiz. | Canlı ve duru Arı Türkçe. |
| **`79:15`** | `أ-ت-ي`, `ح-د-ث`<br>Rasm: `هل أتىك حديث موسى` | 85:17 ve 88:1 ile %100 ifade birliği. | Kural 14 tam uyumlu. |
| **`79:16`** | `ر-ب-ب`, `ط-و-ي`, `ق-د-س`, `ن-د-و`, `و-د-ي`<br>Rasm: `إذ نادىه ربه بٱلواد ٱلمقدس طوى` | ق-د-س arınma çekirdeği korundu. | Duru Arı Türkçe. Kural 14 birliği: Arapça 'vadi' -> 'koyak' (89:9 uyumu). v1.1: Arapça 'vadi' -> 'koyak' (89:9 uyumu) ve fazladan 'kutlu' kaldırıldı. |
| **`79:17`** | `ذ-ه-ب`, `ط-غ-ي`<br>Rasm: `ٱذهب إلى فرعون إنه طغى` | ط-غ-ي birliği korundu. | Yalın Arı Türkçe. |
| **`79:18`** | `ز-ك-و`, `ق-و-ل`<br>Rasm: `فقل هل لك إلى أن تزكى` | 80:3 ile ز-ك-و birliği korundu. | Duru, nazik davet tonu. |
| **`79:19`** | `خ-ش-ي`, `ر-ب-ب`, `ه-د-ي`<br>Rasm: `وأهديك إلى ربك فتخشى` | ه-د-ي ve خ-ش-ي birliği korundu. | Akıcı Arı Türkçe. v1.1: 'seni...sana' sadeleşmesi ve 87:3 ه-د-ي ('yol göstermek') birliği. |
| **`79:20`** | `أ-ي-ي`, `ر-أ-ي`, `ك-ب-ر`<br>Rasm: `فأرىه ٱلءاية ٱلكبرى` | Yasaklı 'mucize' dışlandı; أ-ي-ي birliği korundu. | Duru Arı Türkçe. |
| **`79:21`** | `ع-ص-ي`, `ك-ذ-ب`<br>Rasm: `فكذب وعصى` | ع-ص-ي çekirdeği eksiksiz. | Yalın Arı Türkçe. Kural 14: Arapça 'Ama' -> فَـ 'Bunun üzerine'. |
| **`79:22`** | `د-ب-ر`, `س-ع-ي`<br>Rasm: `ثم أدبر يسعى` | د-ب-ر ve س-ع-ي çekirdekleri eksiksiz. | Akıcı Arı Türkçe. v1.1: Fazladan 'hızla' kaldırıldı. |
| **`79:23`** | `ح-ش-ر`, `ن-د-و`<br>Rasm: `فحشر فنادى` | 79:16 ن-د-و ile karşıt paralellik kuruldu. | Duru Arı Türkçe. v1.1: Çapraz 'adam' (أ-د-م) ve 'sesle seslendi' tekrarı giderildi. |
| **`79:24`** | `ر-ب-ب`, `ع-ل-و`, `ق-و-ل`<br>Rasm: `فقال أنا ربكم ٱلأعلى` | Firavun Kalkanı (79:24) %100 uygulandı; 79:25'teki ٱللَّهُ özel adıyla keskin karşıtlık kuruldu. | Kural 14 & Kullanıcı Onaylı Allah/İlah Politikası %100 uyumlu. v1.1: Firavun Kalkanı korundu; Yunanca 'efendi' -> Arı Türkçe 'büyüğünüz' (Glossary v1.5 ile tam uyumlu). |
| **`79:25`** | `أ-خ-ذ`, `أ-خ-ر`, `أ-ل-ه`, `أ-و-ل`, `ن-ك-ل`<br>Rasm: `فأخذه ٱلله نكال ٱلءاخرة وٱلأولى` | 79:24 sahte iddiasına karşı 79:25 gerçek ٱللَّهُ müdahalesi ve ن-ك-ل çekirdeği eksiksiz. | Vurucu ve duru Arı Türkçe. |
| **`79:26`** | `خ-ش-ي`, `ع-ب-ر`<br>Rasm: `إن فى ذلك لعبرة لمن يخشى` | ع-ب-ر fiziksel geçiş dersi çekirdeği korundu. | Duru Arı Türkçe. v1.1: Çapraz 'ders' (د-ر-س) -> Arı Türkçe 'kavrayış'. |
| **`79:27`** | `ب-ن-ي`, `خ-ل-ق`, `س-م-و`, `ش-د-د`<br>Rasm: `ءأنتم أشد خلقا أم ٱلسماء بنىها` | 91:5 ب-ن-ي birliği korundu. | Akıcı ve güçlü soru. |
| **`79:28`** | `ر-ف-ع`, `س-م-ك`, `س-و-ي`<br>Rasm: `رفع سمكها فسوىها` | س-م-ك ve س-و-ي çekirdekleri eksiksiz. | Duru Arı Türkçe. |
| **`79:29`** | `خ-ر-ج`, `ض-ح-و`, `غ-ط-ش`, `ل-ي-ل`<br>Rasm: `وأغطش ليلها وأخرج ضحىها` | غ-ط-ش ve ض-ح-و birliği korundu. | Duru ve şiirsel Arı Türkçe. |
| **`79:30`** | `أ-ر-ض`, `ب-ع-د`, `د-ح-و`<br>Rasm: `وٱلأرض بعد ذلك دحىها` | د-ح-و kilitli çekirdeği eksiksiz. | Akıcı Arı Türkçe. |
| **`79:31`** | `خ-ر-ج`, `ر-ع-ي`, `م-و-ه`<br>Rasm: `أخرج منها ماءها ومرعىها` | 87:4 ر-ع-ي birliği korundu. | Yalın Arı Türkçe. v1.1: Ayette olmayan 'yeşil' kaldırıldı (87:4 uyumu). |
| **`79:32`** | `ج-ب-ل`, `ر-س-و`<br>Rasm: `وٱلجبال أرسىها` | ر-س-و fiziksel demirleme çekirdeği korundu. | Güçlü Arı Türkçe. |
| **`79:33`** | `م-ت-ع`, `ن-ع-م`<br>Rasm: `متعا لكم ولأنعمكم` | 80:32 ile %100 ifade birliği. | Duru Arı Türkçe. v1.1: Çapraz 'hayvan' (ح-ي-ي) -> Arı Türkçe 'besi sürüleriniz'. |
| **`79:34`** | `ج-ي-أ`, `ط-م-م`, `ك-ب-ر`<br>Rasm: `فإذا جاءت ٱلطامة ٱلكبرى` | ط-م-م kilitli çekirdeği eksiksiz. | Güçlü ve duru Arı Türkçe. v1.1: Ayette olmayan 'küçük kaygıları' kaldırıldı. |
| **`79:35`** | `أ-ن-س`, `ذ-ك-ر`, `س-ع-ي`, `ي-و-م`<br>Rasm: `يوم يتذكر ٱلإنسن ما سعى` | س-ع-ي ve ذ-ك-ر birliği korundu. | Akıcı Arı Türkçe. |
| **`79:36`** | `ب-ر-ز`, `ج-ح-م`, `ر-أ-ي`<br>Rasm: `وبرزت ٱلجحيم لمن يرى` | ب-ر-ز ve ج-ح-م çekirdekleri eksiksiz. | Duru Arı Türkçe. |
| **`79:37`** | `ط-غ-ي`<br>Rasm: `فأما من طغى` | 79:17 ↔ 79:37 kök bağı korundu. | Yalın Arı Türkçe. |
| **`79:38`** | `أ-ث-ر`, `ح-ي-ي`, `د-ن-و`<br>Rasm: `وءاثر ٱلحيوة ٱلدنيا` | 87:16 ile %100 ifade birliği. | Kural 14 tam uyumlu. v1.1: Fazladan 'geçici' kaldırıldı (87:16 uyumu). |
| **`79:39`** | `أ-و-ي`, `ج-ح-م`<br>Rasm: `فإن ٱلجحيم هى ٱلمأوى` | هِىَ devrik tahsis vurgusu korundu. | Vurucu Arı Türkçe. |
| **`79:40`** | `خ-و-ف`, `ر-ب-ب`, `ق-و-م`, `ن-ف-س`, `ن-ه-ي`, `ه-و-ي`<br>Rasm: `وأما من خاف مقام ربه ونهى ٱلنفس عن ٱلهوى` | 79:37-39 ↔ 79:40-41 Mesânî simetrisi ve ه-و-ي çekirdeği eksiksiz. | Duru, dengeli Arı Türkçe. |
| **`79:41`** | `أ-و-ي`, `ج-ن-ن`<br>Rasm: `فإن ٱلجنة هى ٱلمأوى` | 79:39 ↔ 79:41 eksiksiz simetri. | Vurucu ve duru Arı Türkçe. |
| **`79:42`** | `ر-س-و`, `س-أ-ل`, `س-و-ع`<br>Rasm: `يسـلونك عن ٱلساعة أيان مرسىها` | 79:32 ر-س-و ile kök bağı korundu. | Akıcı Arı Türkçe. v1.1: Arapça 'an' ve 'zaman' temizlendi -> 'son çağ / hangi gündür?'. |
| **`79:43`** | `ذ-ك-ر`<br>Rasm: `فيم أنت من ذكرىها` | Ayetin retorik gücü korundu. | Duru Arı Türkçe. |
| **`79:44`** | `ر-ب-ب`, `ن-ه-ي`<br>Rasm: `إلى ربك منتهىها` | Takdîm-Te'hîr tahsis vurgusu korundu. | Yalın, güçlü Arı Türkçe. v1.1: Yunanca 'sınır' -> 'son durağı'; devrik tahsis vurgusu korundu. |
| **`79:45`** | `خ-ش-ي`, `ن-ذ-ر`<br>Rasm: `إنما أنت منذر من يخشىها` | إِنَّمَا sınırlandırması eksiksiz. | Duru Arı Türkçe. |
| **`79:46`** | `ر-أ-ي`, `ض-ح-و`, `ع-ش-و`, `ل-ب-ث`, `ي-و-م`<br>Rasm: `كأنهم يوم يرونها لم يلبثوا إلا عشية أو ضحىها` | 79:29 ض-ح-و ile son kapanış bağı korundu. | Duru, şiirsel kapanış. v1.1: Çapraz 'kadar' (ق-د-ر) -> 'denli'; 'sanki ... gibidirler' anlatım bozukluğu giderildi. |

---

## 80. Abese Suresi (عبس — `80:1`–`80:42`)
- **Kaynak:** `surahs/080_abese.json` | **Ayet Sayısı:** `42` | **Benzersiz Kök:** `70` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`80:1-16`:** Görme engelli arayışçıya karşı kaş çatma uyarısı, kendini yeterli görenle içten arınmak isteyenin Mesânî ölçütü ve tertemiz açık yapraklardaki anımsatma
- **`80:17-32`:** İnsanın iyilik bilmezliğine karşı ilk özden doğuş, ölüm-diriliş ve yiyeceğindeki yağmur-toprak-ürün zinciri
- **`80:33-42`:** Kulakları sağır eden keskin çağrı, yakınlardan kaçış ve ışıldayan yüzlerle toz-is bürümüş yüzlerin Mesânî ayrımı

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`80:1`** | `ع-ب-س`, `و-ل-ي`<br>Rasm: `عبس وتولى` | ع-ب-س fiziksel yüz asma çekirdeği eksiksiz. | Yalın, duru Arı Türkçe. |
| **`80:2`** | `ج-ي-أ`, `ع-م-ي`<br>Rasm: `أن جاءه ٱلأعمى` | Duru ve saygılı Arı Türkçe. | Sıfır parantez. v1.1: Modern kalıp 'görme engelli' -> yalın 'gözleri görmeyen kimse'. |
| **`80:3`** | `د-ر-ي`, `ز-ك-و`<br>Rasm: `وما يدريك لعله يزكى` | Glossary د-ر-ي ve ز-ك-و birliği korundu. | Akıcı Arı Türkçe. v1.1: Ödünç 'belki' -> Arı Türkçe 'bakarsın'. |
| **`80:4`** | `ذ-ك-ر`, `ن-ف-ع`<br>Rasm: `أو يذكر فتنفعه ٱلذكرى` | ذ-ك-ر çift kullanımı ('düşünüp anımsayacak / anımsatma') korundu. | Duru Arı Türkçe; 'yahut' dışlandı. v1.1: Çift 'da' sadeleştirildi. |
| **`80:5`** | `غ-ن-ي`<br>Rasm: `أما من ٱستغنى` | 96:7 ve 92:8 ile %100 ifade birliği. | Yalın Arı Türkçe. |
| **`80:6`** | `ص-د-ي`<br>Rasm: `فأنت له تصدى` | ص-د-ي kilitli çekirdeği eksiksiz işlendi. | Duru ve vurucu Arı Türkçe. |
| **`80:7`** | `ز-ك-و`<br>Rasm: `وما عليك ألا يزكى` | 80:3 ز-ك-و ile kök birliği korundu. | Yalın Arı Türkçe. |
| **`80:8`** | `ج-ي-أ`, `س-ع-ي`<br>Rasm: `وأما من جاءك يسعى` | 80:5-6 ile Mesânî karşıtlığı kuruldu. | Akıcı Arı Türkçe. v1.1: 79:22/35 س-ع-ي birliği ('Çabalayıp koşarak'). |
| **`80:9`** | `خ-ش-ي`<br>Rasm: `وهو يخشى` | خ-ش-ي birliği korundu. | Duru Arı Türkçe. |
| **`80:10`** | `ل-ه-و`<br>Rasm: `فأنت عنه تلهى` | ل-ه-و çekirdeği ve عَن edatı eksiksiz. | Keskin ve akıcı Arı Türkçe. v1.1: Çapraz 'şey' (ش-ي-أ) kaldırıldı. |
| **`80:11`** | `ذ-ك-ر`<br>Rasm: `كلا إنها تذكرة` | كَلَّا ve ذ-ك-ر birliği korundu. | Yalın Arı Türkçe. |
| **`80:12`** | `ذ-ك-ر`, `ش-ي-أ`<br>Rasm: `فمن شاء ذكره` | ذ-ك-ر çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`80:13`** | `ص-ح-ف`, `ك-ر-م`<br>Rasm: `فى صحف مكرمة` | Arapça 'sayfa' ve Fransızca 'onur' dışlandı. | Kural 14 tam uyumlu. |
| **`80:14`** | `ر-ف-ع`, `ط-ه-ر`<br>Rasm: `مرفوعة مطهرة` | 98:2 ile uyum korundu. | Duru Arı Türkçe. |
| **`80:15`** | `س-ف-ر`, `ي-د-ي`<br>Rasm: `بأيدى سفرة` | س-ف-ر kilitli çekirdeği eksiksiz. | Akıcı Arı Türkçe. v1.1: 80:15-16 tek grup (سَفَرَة) birleştirildi; fazladan 'elçilerin' kaldırıldı. |
| **`80:16`** | `ب-ر-ر`, `ك-ر-م`<br>Rasm: `كرام بررة` | 82:11 ve 83:18 ile %100 kök birliği. | Duru Arı Türkçe. v1.1: Fazladan 'yazıcıların' kaldırıldı; 83:18 ب-ر-ر birliği kuruldu. |
| **`80:17`** | `أ-ن-س`, `ق-ت-ل`, `ك-ف-ر`<br>Rasm: `قتل ٱلإنسن ما أكفره` | ك-ف-ر örtme ve iyilik bilmezlik vurgusu korundu; Farsça 'nankör' dışlandı. | Güçlü ve yalın Arı Türkçe. v1.1: Çapraz 'Kahrolası' (ق-ه-ر) -> 85:4 ق-ت-ل uyumu ('Öldürülesi'). |
| **`80:18`** | `خ-ل-ق`, `ش-ي-أ`<br>Rasm: `من أى شىء خلقه` | Yalın, doğrudan soru. | Sıfır parantez. v1.1: Arapça 'şey' -> Arı Türkçe 'varlıktan'. |
| **`80:19`** | `خ-ل-ق`, `ق-د-ر`, `ن-ط-ف`<br>Rasm: `من نطفة خلقه فقدره` | ق-د-ر birliği korundu. | Duru Arı Türkçe. v1.1: Aynı ayette خ-ل-ق ('ölçüyle var etti') ↔ ق-د-ر ('oranını biçip belirledi') Furûk ayrımı. |
| **`80:20`** | `س-ب-ل`, `ي-س-ر`<br>Rasm: `ثم ٱلسبيل يسره` | س-ب-ل (ص-ر-ط'tan ayrı) ve ي-س-ر eksiksiz. | Akıcı Arı Türkçe. |
| **`80:21`** | `ق-ب-ر`, `م-و-ت`<br>Rasm: `ثم أماته فأقبره` | ق-ب-ر 102:2/100:9 uyumu ('gömüt'). | Duru Arı Türkçe. |
| **`80:22`** | `ش-ي-أ`, `ن-ش-ر`<br>Rasm: `ثم إذا شاء أنشره` | ن-ش-ر çekirdeği korundu. | Yalın Arı Türkçe. |
| **`80:23`** | `أ-م-ر`, `ق-ض-ي`<br>Rasm: `كلا لما يقض ما أمره` | لَمَّا zamansal inceliği eksiksiz. | Duru Arı Türkçe. v1.1: Farsça 'henüz' -> Arı Türkçe 'daha'. |
| **`80:24`** | `أ-ن-س`, `ط-ع-م`, `ن-ظ-ر`<br>Rasm: `فلينظر ٱلإنسن إلى طعامه` | Yalın giriş cümlesi. | Sıfır ödünç. v1.1: Fazladan 'yediği' kaldırıldı. |
| **`80:25`** | `ص-ب-ب`, `م-و-ه`<br>Rasm: `أنا صببنا ٱلماء صبا` | صَبًّا pekiştirmesi ('şarıl şarıl') korundu. | Canlı Arı Türkçe. v1.1: Ayette olmayan 'indirdik' (ن-ز-ل) -> ص-ب-ب 'döküp akıttık'. |
| **`80:26`** | `أ-ر-ض`, `ش-ق-ق`<br>Rasm: `ثم شققنا ٱلأرض شقا` | شَقًّا vurgusu korundu. | Duru Arı Türkçe. v1.1: أ-ر-ض ↔ ت-ر-ب Furûku için 'toprağı' -> 'yeri'. |
| **`80:27`** | `ح-ب-ب`, `ن-ب-ت`<br>Rasm: `فأنبتنا فيها حبا` | Yalın ve somut Arı Türkçe. | Sıfır ödünç. v1.1: Farsça 'taneler' -> 'ekin çekirdekleri' (78:15 uyumu). |
| **`80:28`** | `ع-ن-ب`, `ق-ض-ب`<br>Rasm: `وعنبا وقضبا` | ق-ض-ب kilitli çekirdeği eksiksiz. | Duru Arı Türkçe. |
| **`80:29`** | `ز-ي-ت`, `ن-خ-ل`<br>Rasm: `وزيتونا ونخلا` | Somut ve yalın. | %100 Arı Türkçe. |
| **`80:30`** | `ح-د-ق`, `غ-ل-ب`<br>Rasm: `وحدائق غلبا` | ح-د-ق ve غ-ل-ب çekirdekleri eksiksiz. | Kural 14 tam uyumlu. |
| **`80:31`** | `أ-ب-ب`, `ف-ك-ه`<br>Rasm: `وفكهة وأبا` | Farsça 'meyve' dışlandı; أ-ب-ب kilitli çekirdeği korundu. | Kural 14 tam uyumlu. v1.1: Farsça ve fazladan 'taze' -> 'çayır otlakları'. |
| **`80:32`** | `م-ت-ع`, `ن-ع-م`<br>Rasm: `متعا لكم ولأنعمكم` | ن-ع-م somut besi hayvanı dalı eksiksiz. | Duru Arı Türkçe. v1.1: Çapraz 'hayvan' -> 'besi sürüleriniz' (79:33 uyumu). |
| **`80:33`** | `ج-ي-أ`, `ص-خ-خ`<br>Rasm: `فإذا جاءت ٱلصاخة` | ص-خ-خ kilitli çekirdeği korundu. | Güçlü Arı Türkçe. |
| **`80:34`** | `أ-خ-و`, `ف-ر-ر`, `م-ر-أ`, `ي-و-م`<br>Rasm: `يوم يفر ٱلمرء من أخيه` | Yalın ve akıcı. | Sıfır parantez. |
| **`80:35`** | `أ-ب-و`, `أ-م-م`<br>Rasm: `وأمه وأبيه` | Duru Arı Türkçe. | %100 Arı Türkçe. |
| **`80:36`** | `ب-ن-ي`, `ص-ح-ب`<br>Rasm: `وصحبته وبنيه` | ص-ح-ب çekirdeği korundu. | Duru Arı Türkçe. |
| **`80:37`** | `ش-أ-ن`, `غ-ن-ي`, `ك-ل-ل`, `م-ر-أ`<br>Rasm: `لكل ٱمرئ منهم يومئذ شأن يغنيه` | Kural 14: 'her' dışlandı; ش-أ-ن ve غ-ن-ي eksiksiz. | Akıcı Arı Türkçe. v1.1: Çoğul/tekil zamir uyumsuzluğu giderildi. |
| **`80:38`** | `س-ف-ر`, `و-ج-ه`<br>Rasm: `وجوه يومئذ مسفرة` | 80:15 س-ف-ر ile ortak çekirdek korundu. | Duru ve canlı Arı Türkçe. |
| **`80:39`** | `ب-ش-ر`, `ض-ح-ك`<br>Rasm: `ضاحكة مستبشرة` | ب-ش-ر yüz parıltısı çekirdeği eksiksiz. | Akıcı Arı Türkçe. v1.1: 'kimi yüzler ... yüzü parlar' özne kayması giderildi. |
| **`80:40`** | `غ-ب-ر`, `و-ج-ه`<br>Rasm: `ووجوه يومئذ عليها غبرة` | 80:38 ↔ 80:40 Mesânî karşıtlığı korundu. | Duru Arı Türkçe. v1.1: Çapraz 'tabaka' (ط-ب-ق) -> 'örtüsü'. |
| **`80:41`** | `ر-ه-ق`, `ق-ت-ر`<br>Rasm: `ترهقها قترة` | ر-ه-ق ve ق-ت-ر çekirdekleri eksiksiz. | Güçlü Arı Türkçe. |
| **`80:42`** | `ف-ج-ر`, `ك-ف-ر`<br>Rasm: `أولئك هم ٱلكفرة ٱلفجرة` | 83:7/82:14 ف-ج-ر ve Glossary ك-ف-ر birliği korundu. | Keskin ve duru final. v1.1: Yunanca 'sınır' -> 'ölçüleri' ve çift '-ip' yığılması giderildi. |

---

## 81. Tekvîr Suresi (التكوير — `81:1`–`81:29`)
- **Kaynak:** `surahs/081_tekvir.json` | **Ayet Sayısı:** `29` | **Benzersiz Kök:** `58` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`81:1-14`:** Kozmik düzenin ve toplumsal yapının baştan aşağı dürülüp dönüşmesi, diri diri gömülen kız çocuğunun sorgulanışı ve benliğin hazırladığını bilmesi
- **`81:15-29`:** Gece-gündüz ve gök cisimlerinin tanıklığıyla elçinin taşıdığı güvenilir sözün kaynağı ve tüm varlık katmanlarına anımsatma oluşu

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`81:1`** | `ش-م-س`, `ك-و-ر`<br>Rasm: `إذا ٱلشمس كورت` | ك-و-ر fiziksel dürülme çekirdeği korundu. | Duru Arı Türkçe. v1.1: Çapraz 'dairesel' (د-و-ر) -> 'çepeçevre'. |
| **`81:2`** | `ك-د-ر`, `ن-ج-م`<br>Rasm: `وإذا ٱلنجوم ٱنكدرت` | ك-د-ر kilitli çekirdeği eksiksiz işlendi. | Akıcı ve yalın Arı Türkçe. |
| **`81:3`** | `ج-ب-ل`, `س-ي-ر`<br>Rasm: `وإذا ٱلجبال سيرت` | س-ي-ر yol alma/yürütülme çekirdeği korundu. | Yalın Arı Türkçe. |
| **`81:4`** | `ع-ش-ر`, `ع-ط-ل`<br>Rasm: `وإذا ٱلعشار عطلت` | ع-ش-ر ve ع-ط-ل çekirdekleri eksiksiz. | Duru, somut Arı Türkçe. |
| **`81:5`** | `ح-ش-ر`, `و-ح-ش`<br>Rasm: `وإذا ٱلوحوش حشرت` | و-ح-ش ve ح-ش-ر çekirdekleri korundu. | Yalın Arı Türkçe. v1.1: Çapraz 'hayvan' (ح-ي-ي) ve Farsça 'yabanıl' -> Arı Türkçe 'ıssız kırların ürkek varlıkları'. |
| **`81:6`** | `ب-ح-ر`, `س-ج-ر`<br>Rasm: `وإذا ٱلبحار سجرت` | س-ج-ر Furûku eksiksiz korundu. | Güçlü ve duru Arı Türkçe. |
| **`81:7`** | `ز-و-ج`, `ن-ف-س`<br>Rasm: `وإذا ٱلنفوس زوجت` | ز-و-ج tamamlayıcı eşleşme çekirdeği korundu. | Yalın Arı Türkçe. v1.1: Fazladan 'kendi' kaldırıldı. |
| **`81:8`** | `س-أ-ل`, `و-أ-د`<br>Rasm: `وإذا ٱلموءدة سئلت` | و-أ-د kilitli çekirdeği eksiksiz işlendi. | Duru ve sarsıcı Arı Türkçe. |
| **`81:9`** | `ذ-ن-ب`, `ق-ت-ل`<br>Rasm: `بأى ذنب قتلت` | ذ-ن-ب ve edilgen قُتِلَتْ eksiksiz korundu. | Yalın Arı Türkçe; sıfır parantez. |
| **`81:10`** | `ص-ح-ف`, `ن-ش-ر`<br>Rasm: `وإذا ٱلصحف نشرت` | ص-ح-ف Glossary v1.4 ile birebir; Arapça 'sayfa' dışlandı. | Kural 14 tam uyumlu. v1.1: 'açık... açılıp' tekrarı giderildi -> 'serilip yayıldığında'. |
| **`81:11`** | `س-م-و`, `ك-ش-ط`<br>Rasm: `وإذا ٱلسماء كشطت` | ك-ش-ط fiziksel sıyırma çekirdeği korundu. | Duru Arı Türkçe. v1.1: Fazladan benzetme ('örtü gibi') ve özne kayması giderildi. |
| **`81:12`** | `ج-ح-م`, `س-ع-ر`<br>Rasm: `وإذا ٱلجحيم سعرت` | ج-ح-م ve س-ع-ر birliği eksiksiz. | Yalın Arı Türkçe. Kural 14: Çapraz 'harlandırıldığında' (ح-ر-ر) -> 'tutuşturulduğunda'. v1.1: س-ع-ر kök birliği ('körüklenip alevlendirildiğinde'). |
| **`81:13`** | `ج-ن-ن`, `ز-ل-ف`<br>Rasm: `وإذا ٱلجنة أزلفت` | ج-ن-ن Glossary v1.4 ile birebir; 'bahçe' ve 'cennet' dışlandı. | Kural 14 tam uyumlu. |
| **`81:14`** | `ح-ض-ر`, `ع-ل-م`, `ن-ف-س`<br>Rasm: `علمت نفس ما أحضرت` | 82:5 ile tutarlı yapı; ح-ض-ر çekirdeği eksiksiz. | Duru ve vurucu Arı Türkçe. v1.1: Arapça 'o an' ve 'hazır' dışlandı -> 'ortaya koyup getirdiğini'. |
| **`81:15`** | `خ-ن-س`, `ق-س-م`<br>Rasm: `فلا أقسم بٱلخنس` | خ-ن-س 114:4 ile kök birliği korundu. | Yalın Arı Türkçe. |
| **`81:16`** | `ج-ر-ي`, `ك-ن-س`<br>Rasm: `ٱلجوار ٱلكنس` | ك-ن-س kilitli çekirdeği eksiksiz. | Akıcı Arı Türkçe. v1.1: Fazladan 'yörüngesinde' kaldırıldı. |
| **`81:17`** | `ع-س-ع-س`, `ل-ي-ل`<br>Rasm: `وٱليل إذا عسعس` | ع-س-ع-س çift yönlü eşik çekirdeği korundu. | Duru ve şiirsel Arı Türkçe. |
| **`81:18`** | `ص-ب-ح`, `ن-ف-س`<br>Rasm: `وٱلصبح إذا تنفس` | ص-ب-ح ve ن-ف-س Kural 14'e tam sadakatle Arı Türkçeye aktarıldı. | Kural 14 tam uyumlu; %100 Arı Türkçe. |
| **`81:19`** | `ر-س-ل`, `ق-و-ل`, `ك-ر-م`<br>Rasm: `إنه لقول رسول كريم` | ك-ر-م birliği korundu. | Duru Arı Türkçe. |
| **`81:20`** | `ع-ر-ش`, `ع-ن-د`, `ق-و-ي`, `م-ك-ن`<br>Rasm: `ذى قوة عند ذى ٱلعرش مكين` | م-ك-ن ve ع-ر-ش çekirdekleri eksiksiz; 'sahip' dışlandı. | Kural 14 & 15 tam uyumlu. Kural 14: Farsça 'taht' ve م-ل-ك 'egemen' temizlendi (85:15 uyumu). v1.1: Farsça 'taht' ve م-ل-ك 'egemen' temizlendi (85:15 uyumu). |
| **`81:21`** | `أ-م-ن`, `ط-و-ع`<br>Rasm: `مطاع ثم أمين` | ثَمَّ mekân vurgusu ve أ-م-ن çekirdeği korundu. | Yalın ve güçlü Arı Türkçe. |
| **`81:22`** | `ج-ن-ن`, `ص-ح-ب`<br>Rasm: `وما صاحبكم بمجنون` | ج-ن-ن 114:6 ile kök birliği korundu. | Duru, yalın Arı Türkçe. Kural 14: Çapraz 'akıl' (ع-ق-ل) -> Arı Türkçe 'bilinç'. |
| **`81:23`** | `أ-ف-ق`, `ب-ي-ن`, `ر-أ-ي`<br>Rasm: `ولقد رءاه بٱلأفق ٱلمبين` | لَقَدْ vurgusu ve ب-ي-ن çekirdeği eksiksiz. | Akıcı Arı Türkçe. v1.1: Arapça 'ufuk' -> 'gök çizgisi'; رَءَاهُ zamiri 81:19 elçisine döndürüldü ('onu'). |
| **`81:24`** | `ض-ن-ن`, `غ-ي-ب`<br>Rasm: `وما هو على ٱلغيب بضنين` | ض-ن-ن kilitli çekirdeği ve عَلَى vektörü eksiksiz. | Duru Arı Türkçe; sıfır ödünç. v1.1: Ödünç 'cimri' -> 'eli sıkı'. |
| **`81:25`** | `ر-ج-م`, `ش-ط-ن`, `ق-و-ل`<br>Rasm: `وما هو بقول شيطن رجيم` | ش-ط-ن ve ر-ج-م kilitli çekirdekleri eksiksiz. | Kural 14 & Tabula Rasa tam uyumlu. v1.1: Çapraz 'merkez' (ر-ك-ز) ve fazladan 'doğru' -> 'odaktan'. |
| **`81:26`** | `ذ-ه-ب`<br>Rasm: `فأين تذهبون` | Yalın ve doğrudan sarsıcı soru. | %100 Arı Türkçe. |
| **`81:27`** | `ذ-ك-ر`, `ع-ل-م`<br>Rasm: `إن هو إلا ذكر للعلمين` | ذ-ك-ر ve ع-ل-م Glossary birliği korundu. | Duru Arı Türkçe. |
| **`81:28`** | `ش-ي-أ`, `ق-و-م`<br>Rasm: `لمن شاء منكم أن يستقيم` | 1:6 ق-و-م birliği korundu. | Yalın Arı Türkçe. |
| **`81:29`** | `أ-ل-ه`, `ر-ب-ب`, `ش-ي-أ`, `ع-ل-م`<br>Rasm: `وما تشاءون إلا أن يشاء ٱلله رب ٱلعلمين` | 1:2 sabit kalıbı ve إِلَّا istisna sözdizimi eksiksiz. | Duru, akıcı ve kusursuz Arı Türkçe. |

---

## 82. İnfitâr Suresi (الانفطار — `82:1`–`82:19`)
- **Kaynak:** `surahs/082_infitar.json` | **Ayet Sayısı:** `19` | **Benzersiz Kök:** `37` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`82:1-5`:** Kozmik düzenin yarılıp çözülmesiyle her benliğin öne gönderdiğini ve geriye bıraktığını kesinlikle bilmesi
- **`82:6-12`:** İnsanı yüce Rabbine karşı aldatan kuruntu, ölçülü ve orantılı yaratılış ve yazıcı gözetmenler
- **`82:13-19`:** Geniş iyilikle erdeme yönelenler ile sınırları yırtıp taşanların Mesânî ayrımı ve Eksiksiz Karşılık Gününde tüm buyruğun Allah'a özgü oluşu

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`82:1`** | `س-م-و`, `ف-ط-ر`<br>Rasm: `إذا ٱلسماء ٱنفطرت` | ف-ط-ر fiziksel uzunlamasına yarılma çekirdeği korundu. | Yalın Arı Türkçe. |
| **`82:2`** | `ك-و-ك-ب`, `ن-ث-ر`<br>Rasm: `وإذا ٱلكواكب ٱنتثرت` | ن-ث-ر dağılıp saçılma çekirdeği eksiksiz. | Duru Arı Türkçe; 'etrafa' (ط-ر-ف) dışlandı. v1.1: 81:2 ن-ج-م ↔ 82:2 ك-و-ك-ب Furûku ('parlak yıldızlar'). |
| **`82:3`** | `ب-ح-ر`, `ف-ج-ر`<br>Rasm: `وإذا ٱلبحار فجرت` | ف-ج-ر kozmik yarılma çekirdeği (82:14 ٱلْفُجَّار ile kök bağı) korundu. | Güçlü ve yalın Arı Türkçe. v1.1: Çapraz 'set' (س-د-د) -> 'yataklarından yarılıp taşırıldığında' (82:14 ف-ج-ر yankısı). |
| **`82:4`** | `ب-ع-ث-ر`, `ق-ب-ر`<br>Rasm: `وإذا ٱلقبور بعثرت` | 100:9 ile %100 ifade birliği sağlandı. | Duru Arı Türkçe. |
| **`82:5`** | `أ-خ-ر`, `ع-ل-م`, `ق-د-م`, `ن-ف-س`<br>Rasm: `علمت نفس ما قدمت وأخرت` | Kural 14: Farsça 'her' dışlandı; ق-د-م ↔ أ-خ-ر Mesânî zıtlığı korundu. | Akıcı ve keskin Arı Türkçe. v1.1: Arapça 'o an' kaldırıldı. |
| **`82:6`** | `أ-ن-س`, `ر-ب-ب`, `غ-ر-ر`, `ك-ر-م`<br>Rasm: `يأيها ٱلإنسن ما غرك بربك ٱلكريم` | ك-ر-م ('değeri ve eli açıklığı yüce') Glossary v1.4 ile birebir. | Duru, etkileyici soru sözdizimi. v1.1: Niteleyen virgül akışı düzeltildi. |
| **`82:7`** | `خ-ل-ق`, `س-و-ي`, `ع-د-ل`<br>Rasm: `ٱلذى خلقك فسوىك فعدلك` | ع-د-ل fiziksel oran-denge çekirdeği eksiksiz. | Akıcı sıfat-fiil zinciri; sıfır 'ki'. |
| **`82:8`** | `ر-ك-ب`, `ش-ي-أ`, `ص-و-ر`<br>Rasm: `فى أى صورة ما شاء ركبك` | ص-و-ر ve ر-ك-ب çekirdekleri 82:7 sıfat-fiil zincirine bağlandı. | Kural 14: 'herhangi' yerine yalın Arı Türkçe 'dilediği bir biçimde'. |
| **`82:9`** | `د-ي-ن`, `ك-ذ-ب`<br>Rasm: `كلا بل تكذبون بٱلدين` | د-ي-ن ve كَلَّا Glossary birliği korundu. | Yalın Arı Türkçe. |
| **`82:10`** | `ح-ف-ظ`<br>Rasm: `وإن عليكم لحفظين` | عَلَيْكُمْ yönü ve لَـ vurgusu eksiksiz. | Duru Arı Türkçe. v1.1: '-ip + koruyucular' kırılması -> 'gözetip koruyanlar'. |
| **`82:11`** | `ك-ت-ب`, `ك-ر-م`<br>Rasm: `كراما كتبين` | 82:6 ك-ر-م ile kök birliği korundu. | Yalın ve duru Arı Türkçe. |
| **`82:12`** | `ع-ل-م`, `ف-ع-ل`<br>Rasm: `يعلمون ما تفعلون` | Yalın ve doğrudan aktarım. | Sıfır ekleme; %100 Arı Türkçe. |
| **`82:13`** | `ب-ر-ر`, `ن-ع-م`<br>Rasm: `إن ٱلأبرار لفى نعيم` | 83:22 ile %100 ifade birliği sağlandı. | Duru Arı Türkçe. v1.1: ب-ر-ر vs ن-ع-م çift 'iyilik' tekrarı giderildi ('geniş yürekle erdeme yönelenler'). |
| **`82:14`** | `ج-ح-م`, `ف-ج-ر`<br>Rasm: `وإن ٱلفجار لفى جحيم` | 82:3 ف-ج-ر ile kök bağı ve 82:13 ↔ 14 Mesânî karşıtlığı korundu. | Yalın, güçlü Arı Türkçe. v1.1: جَحِيمٍ nekresi ('kavurucu bir ateş ocağı') korundu; Yunanca 'sınır' -> 'ölçü'. |
| **`82:15`** | `د-ي-ن`, `ص-ل-ي`, `ي-و-م`<br>Rasm: `يصلونها يوم ٱلدين` | 1:4 sabit kalıbı eksiksiz. | Duru Arı Türkçe. |
| **`82:16`** | `غ-ي-ب`<br>Rasm: `وما هم عنها بغائبين` | غ-ي-ب çekirdeği eksiksiz işlendi. | Akıcı Arı Türkçe. v1.1: غَآئِبِينَ için daraltıcı 'gözden uzak' -> 'uzak kalacak'. |
| **`82:17`** | `د-ر-ي`, `د-ي-ن`, `ي-و-م`<br>Rasm: `وما أدرىك ما يوم ٱلدين` | 101:3 ve 1:4 kalıpları birebir korundu. | Duru Arı Türkçe; 'ki' dışlandı. |
| **`82:18`** | `د-ر-ي`, `د-ي-ن`, `ي-و-م`<br>Rasm: `ثم ما أدرىك ما يوم ٱلدين` | ثُمَّ katmanlı vurgusu korundu. | Yalın Arı Türkçe. |
| **`82:19`** | `أ-ل-ه`, `أ-م-ر`, `ش-ي-أ`, `م-ل-ك`, `ن-ف-س`, `ي-و-م`<br>Rasm: `يوم لا تملك نفس لنفس شيـا وٱلأمر يومئذ لله` | م-ل-ك ('yetki kuramayacağı') ve لِلَّهِ tahsisi ('yalnızca Allah'ındır') eksiksiz işlendi. | Kural 14: Farsça 'hiçbir' dışlandı; 'tek bir şeye bile' Arı Türkçe kuruldu. |

---

## 83. Mutaffifîn Suresi (المطففين — `83:1`–`83:36`)
- **Kaynak:** `surahs/083_mutaffifin.json` | **Ayet Sayısı:** `36` | **Benzersiz Kök:** `68` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`83:1-6`:** Ölçü ve tartıda çifte standartla kırpıp eksiltenlere ağır yıkım uyarısı ve tüm varlık katmanlarını besleyip olgunlaştıranın önünde ayağa kalkış günü
- **`83:7-17`:** Sınırları yırtıp taşanların sıkıca kapatılmış kalıcı kaydı (Siccîn), yürekleri kaplayan pas ve kavurucu ateşe giriş
- **`83:18-28`:** Geniş iyilikle erdeme yönelenlerin en yüksek katmandaki kalıcı kaydı (İlliyyûn), yüzlerdeki dirlik parıltısı ve doruk kaynağından damgalanmış duru içecek
- **`83:29-36`:** Suç işleyenlerin alaycı gülüşleriyle sağlam güvene erenlerin karşılık günündeki konum tersine dönüşü

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`83:1`** | `ط-ف-ف`<br>Rasm: `ويل للمطففين` | ط-ف-ف kilitli çekirdeği eksiksiz işlendi. | Duru, güçlü Arı Türkçe; sıfır parantez. |
| **`83:2`** | `ك-ي-ل`, `ن-و-س`, `و-ف-ي`<br>Rasm: `ٱلذين إذا ٱكتالوا على ٱلناس يستوفون` | ك-ي-ل ve و-ف-ي eksiksiz işlendi; 83:3 ile çifte standart karşıtlığı kuruldu. | Kural 14: 'tam' (ت-م-م) dışlandı; %100 Arı Türkçe. v1.1: 'ölçekle... ölçüp' kök tekrarı giderildi. |
| **`83:3`** | `خ-س-ر`, `ك-ي-ل`, `و-ز-ن`<br>Rasm: `وإذا كالوهم أو وزنوهم يخسرون` | 83:2 ile چifte standart Mesânî karşıtlığı korundu. | Akıcı Arı Türkçe; sıfır ödünç. |
| **`83:4`** | `ب-ع-ث`, `ظ-ن-ن`<br>Rasm: `ألا يظن أولئك أنهم مبعوثون` | أَلَا uyandırıcı soru vurgusu ve edilgen مَّبْعُوثُونَ korundu. | Yalın ve akıcı Arı Türkçe. v1.1: أُو۟لَٰٓئِكَ uzak işaret zamiri ('Onlar') 83:32 هَٰٓؤُلَآءِ'den ayrıldı. |
| **`83:5`** | `ع-ظ-م`, `ي-و-م`<br>Rasm: `ليوم عظيم` | لِـ yönelim edatı eksiksiz. | Duru Arı Türkçe. v1.1: لِيَوْمٍ عَظِيمٍ nekresi korundu. |
| **`83:6`** | `ر-ب-ب`, `ع-ل-م`, `ق-و-م`, `ن-و-س`, `ي-و-م`<br>Rasm: `يوم يقوم ٱلناس لرب ٱلعلمين` | 1:2 sabit kalıbı %100 korundu. | Yalın, duru Arı Türkçe; sıfır tamlama çakışması. |
| **`83:7`** | `س-ج-ن`, `ف-ج-ر`, `ك-ت-ب`<br>Rasm: `كلا إن كتب ٱلفجار لفى سجين` | ف-ج-ر ve س-ج-ن çekirdekleri geleneksel tefsir efsanelerine düşmeden işlendi. | Kural 14: 'Hayır!' ve 'elbette' dışlandı. v1.1: Arapça 'kayıt' -> 'yazılı belge'; Farsça 'zindan' -> 'dip tutsaklık kuyusu'; Yunanca 'sınır' -> 'ölçü'. |
| **`83:8`** | `د-ر-ي`, `س-ج-ن`<br>Rasm: `وما أدرىك ما سجين` | Glossary kalıbı %100 korundu. | Duru Arı Türkçe; 'ki' dışlandı. v1.1: Farsça 'zindan' -> 'dip tutsaklık kuyusu'. |
| **`83:9`** | `ر-ق-م`, `ك-ت-ب`<br>Rasm: `كتب مرقوم` | ر-ق-م kilitli çekirdeği eksiksiz. | Yalın ve keskin Arı Türkçe. v1.1: Arapça 'kayıt' -> 'yazılı bir belge'. |
| **`83:10`** | `ك-ذ-ب`<br>Rasm: `ويل يومئذ للمكذبين` | 83:1 ile aynı وَيْلٌ ritmi korundu. | Duru Arı Türkçe. |
| **`83:11`** | `د-ي-ن`, `ك-ذ-ب`, `ي-و-م`<br>Rasm: `ٱلذين يكذبون بيوم ٱلدين` | 1:4 sabit kalıbı %100 korundu. | Sıfır parantez; %100 Arı Türkçe. |
| **`83:12`** | `أ-ث-م`, `ع-د-و`, `ك-ذ-ب`, `ك-ل-ل`<br>Rasm: `وما يكذب به إلا كل معتد أثيم` | كُلُّ için 'her' kullanılmadan genelleme ('kimseler') kuruldu; yasaklı 'günah' dışlandı. | Kural 14 & 15 tam uyumlu. v1.1: 83:29 ج-ر-م ↔ 83:12 أ-ث-م Furûk ayrımı; Yunanca 'sınır' -> 'ölçü'. |
| **`83:13`** | `أ-و-ل`, `أ-ي-ي`, `ت-ل-و`, `س-ط-ر`, `ق-و-ل`<br>Rasm: `إذا تتلى عليه ءايتنا قال أسطير ٱلأولين` | س-ط-ر yazılı anlatı çekirdeği korundu. | Akıcı ve doğal Türkçe. v1.1: Çapraz 'masal' (م-ث-ل) -> Arı Türkçe 'söylence'. |
| **`83:14`** | `ر-ي-ن`, `ق-ل-ب`, `ك-س-ب`, `ك-و-ن`<br>Rasm: `كلا بل ران على قلوبهم ما كانوا يكسبون` | ر-ي-ن fiziksel pas/örtü çekirdeği eksiksiz; ق-ل-ب -> 'gönüller'. | Kural 14 tam uyumlu; duru Arı Türkçe. v1.1: Ayette olmayan 'işler' ve 'gibi' kaldırıldı. |
| **`83:15`** | `ح-ج-ب`, `ر-ب-ب`<br>Rasm: `كلا إنهم عن ربهم يومئذ لمحجوبون` | ح-ج-ب perde çekirdeği ve عَن ayrılma vektörü eksiksiz. | Yalın, duru Arı Türkçe. v1.1: Farsça 'perde' -> Arı Türkçe 'örtü'. |
| **`83:16`** | `ج-ح-م`, `ص-ل-ي`<br>Rasm: `ثم إنهم لصالوا ٱلجحيم` | 102:6 ile ج-ح-م birliği korundu. | Akıcı Arı Türkçe. |
| **`83:17`** | `ق-و-ل`, `ك-ذ-ب`, `ك-و-ن`<br>Rasm: `ثم يقال هذا ٱلذى كنتم به تكذبون` | Edilgen çatı ve süreklilik kipi eksiksiz. | Duru, keskin Arı Türkçe. v1.1: Gereksiz çapraz 'şey' (ش-ي-أ) kaldırıldı. |
| **`83:18`** | `ب-ر-ر`, `ع-ل-و`, `ك-ت-ب`<br>Rasm: `كلا إن كتب ٱلأبرار لفى عليين` | 83:7 ف-ج-ر ↔ ب-ر-ر ve سِجِّين ↔ عِلِّيِّين Mesânî simetrisi birebir kuruldu. | Kural 14 tam uyumlu. v1.1: Arapça 'kayıt' -> 'yazılı belge'; 82:13 ب-ر-ر birliği. |
| **`83:19`** | `د-ر-ي`, `ع-ل-و`<br>Rasm: `وما أدرىك ما عليون` | Glossary kalıbı %100 korundu. | Duru Arı Türkçe; 'ki' dışlandı. |
| **`83:20`** | `ر-ق-م`, `ك-ت-ب`<br>Rasm: `كتب مرقوم` | 83:9 simetrisi korundu. | Yalın Arı Türkçe. v1.1: Arapça 'kayıt' -> 'yazılı bir belge'. |
| **`83:21`** | `ش-ه-د`, `ق-ر-ب`<br>Rasm: `يشهده ٱلمقربون` | ق-ر-ب pasif-ortaç yapısı eksiksiz. | Akıcı Arı Türkçe; sıfır ödünç. |
| **`83:22`** | `ب-ر-ر`, `ن-ع-م`<br>Rasm: `إن ٱلأبرار لفى نعيم` | Yasaklı 'nimet' dışlandı; ن-ع-م birliği korundu. | Duru Arı Türkçe. v1.1: 82:13 ب-ر-ر birliği. |
| **`83:23`** | `أ-ر-ك`, `ن-ظ-ر`<br>Rasm: `على ٱلأرائك ينظرون` | أ-ر-ك ve ن-ظ-ر fiziksel çekirdeği korundu. | Akıcı, duru Arı Türkçe. v1.1: Çapraz 'seyrederler' (س-ي-ر) -> 'bakıp gözlerler'. |
| **`83:24`** | `ع-ر-ف`, `ن-ض-ر`, `ن-ع-م`, `و-ج-ه`<br>Rasm: `تعرف فى وجوههم نضرة ٱلنعيم` | ن-ض-ر yüzdeki canlı parlaklık çekirdeği eksiksiz. | Duru Arı Türkçe; sıfır tamlama çakışması. v1.1: Farsça 'taze' ve 'hemen' kaldırıldı -> 'diri parlaklığını'. |
| **`83:25`** | `خ-ت-م`, `ر-ح-ق`, `س-ق-ي`<br>Rasm: `يسقون من رحيق مختوم` | ر-ح-ق ve خ-ت-م çekirdekleri eksiksiz. | Yalın, duru Arı Türkçe. v1.1: Batı ödüncü 'tortusuz' -> 'katkısız, arı duru'. |
| **`83:26`** | `خ-ت-م`, `م-س-ك`, `ن-ف-س`<br>Rasm: `ختمه مسك وفى ذلك فليتنافس ٱلمتنفسون` | ن-ف-س VI. bab yarışma çekirdeği eksiksiz. | Akıcı, canlı Arı Türkçe. |
| **`83:27`** | `س-ن-م`, `م-ز-ج`<br>Rasm: `ومزاجه من تسنيم` | م-ز-ج ve س-ن-م kilitli çekirdekleri korundu. | Duru Arı Türkçe. v1.1: Farsça 'harman' -> Arı Türkçe 'karışım'. |
| **`83:28`** | `ش-ر-ب`, `ع-ي-ن`, `ق-ر-ب`<br>Rasm: `عينا يشرب بها ٱلمقربون` | 83:27 bağlam devamı ve بِهَا vektörü korundu. | Yalın Arı Türkçe. |
| **`83:29`** | `أ-م-ن`, `ج-ر-م`, `ض-ح-ك`, `ك-و-ن`<br>Rasm: `إن ٱلذين أجرموا كانوا من ٱلذين ءامنوا يضحكون` | كَانُوا۟ يَضْحَكُونَ geçmiş süreklilik korundu. | Duru, yalın Arı Türkçe. v1.1: 83:12 أ-ث-م ayrımı için ج-ر-م netleştirildi. |
| **`83:30`** | `غ-م-ز`, `م-ر-ر`<br>Rasm: `وإذا مروا بهم يتغامزون` | غ-م-ز VI. bab çekirdeği eksiksiz. | Doğal ve akıcı Türkçe. v1.1: Çapraz 'işaret' (ش-و-ر) -> Arı Türkçe 'kaş göz ederlerdi'. |
| **`83:31`** | `أ-ه-ل`, `ف-ك-ه`, `ق-ل-ب`<br>Rasm: `وإذا ٱنقلبوا إلى أهلهم ٱنقلبوا فكهين` | ق-ل-ب ve ف-ك-ه çekirdekleri 83:29-32 alay bağlamıyla uyumlu işlendi. | Kural 14: Arapça 'keyif' ve 'neşe' dışlandı; %100 Arı Türkçe. |
| **`83:32`** | `ر-أ-ي`, `ض-ل-ل`, `ق-و-ل`<br>Rasm: `وإذا رأوهم قالوا إن هؤلاء لضالون` | 1:7 ض-ل-ل birliği korundu. | Duru Arı Türkçe. |
| **`83:33`** | `ح-ف-ظ`, `ر-س-ل`<br>Rasm: `وما أرسلوا عليهم حفظين` | عَلَيْهِمْ yönü ve edilgen çatı eksiksiz. | Yalın, duru Arı Türkçe. v1.1: 82:10 ile birlik ('gözetip koruyanlar olarak'). |
| **`83:34`** | `أ-م-ن`, `ض-ح-ك`, `ك-ف-ر`, `ي-و-م`<br>Rasm: `فٱليوم ٱلذين ءامنوا من ٱلكفار يضحكون` | 83:29 ↔ 83:34 eksiksiz simetri. | Canlı ve vurucu Arı Türkçe. |
| **`83:35`** | `أ-ر-ك`, `ن-ظ-ر`<br>Rasm: `على ٱلأرائك ينظرون` | 83:23 simetrisi korundu. | Yalın Arı Türkçe. v1.1: Çapraz 'seyrederek' -> 'bakıp gözleyerek'. |
| **`83:36`** | `ث-و-ب`, `ف-ع-ل`, `ك-ف-ر`, `ك-و-ن`<br>Rasm: `هل ثوب ٱلكفار ما كانوا يفعلون` | ث-و-ب fiziksel geri dönüş çekirdeği eksiksiz. | Duru, vurucu final sorusu. v1.1: د-ي-ن alanından 'eksiksiz' kaldırıldı; ث-و-ب yalın korundu. |

---

## 84. İnşikâk Suresi (الانشقاق — `84:1`–`84:25`)
- **Kaynak:** `surahs/084_insikak.json` | **Ayet Sayısı:** `25` | **Benzersiz Kök:** `52` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`84:1-5`:** Göğün yarılıp yeryüzünün düzlenerek içindekini boşaltması ve her ikisinin kendilerini geliştirip olgunlaştırana kulak vermesi
- **`84:6-15`:** İnsanın Rabbine doğru yorucu emek yürüyüşü ile kayıtları sağdan ve sırt arkasından verilen iki zıt kümenin Mesânî karşıtlığı
- **`84:16-25`:** Kozmik geçiş evrelerinin tanıklığı, insanın katman katman geçişi, yüz çevirenlerin uyarılışı ve sağlam güvene erenlerin kesintisiz karşılığı

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`84:1`** | `س-م-و`, `ش-ق-ق`<br>Rasm: `إذا ٱلسماء ٱنشقت` | ش-ق-ق fiziksel yarılma çekirdeği korundu. | Yalın, duru Arı Türkçe; sıfır parantez. |
| **`84:2`** | `أ-ذ-ن`, `ح-ق-ق`, `ر-ب-ب`<br>Rasm: `وأذنت لربها وحقت` | Cansız gök için ر-ب-ب Glossary uyumu ('geliştirip olgunlaştıran'), أ-ذ-ن ve ح-ق-ق eksiksiz işlendi. | Kural 14: Farsça 'ki' dışlandı; 84:5 ile birebir simetri sağlandı. v1.1: أ-ذ-ن için ع-ب-د alanındaki 'boyun eğmek' -> 'söz dinlemek'. |
| **`84:3`** | `أ-ر-ض`, `م-د-د`<br>Rasm: `وإذا ٱلأرض مدت` | م-د-د fiziksel uzatma çekirdeği eksiksiz. | Duru Arı Türkçe; sıfır ödünç. |
| **`84:4`** | `خ-ل-و`, `ل-ق-ي`<br>Rasm: `وألقت ما فيها وتخلت` | ل-ق-ي ve خ-ل-و çift hareketi korundu. | Akıcı, yalın Arı Türkçe. |
| **`84:5`** | `أ-ذ-ن`, `ح-ق-ق`, `ر-ب-ب`<br>Rasm: `وأذنت لربها وحقت` | أ-ذ-ن ve ح-ق-ق ikilisi 84:2 ile birebir örtüştürüldü. | Kural 14: Farsça 'ki' dışlandı; %100 Arı Türkçe. v1.1: 84:2 ile simetrik 'söz dinlediğinde'. |
| **`84:6`** | `أ-ن-س`, `ر-ب-ب`, `ك-د-ح`, `ل-ق-ي`<br>Rasm: `يأيها ٱلإنسن إنك كادح إلى ربك كدحا فملقيه` | ك-د-ح mef'ul-i mutlak vurgusu ('yorucu bir emekle didinip durmaktasın') eksiksiz. | Duru, etkileyici Arı Türkçe; sıfır parantez. |
| **`84:7`** | `أ-ت-ي`, `ك-ت-ب`, `ي-م-ن`<br>Rasm: `فأما من أوتى كتبه بيمينه` | أُوتِىَ edilgen çatı ve بِـ aracı korundu. | Yalın Arı Türkçe; sıfır tamlama çakışması. v1.1: Arapça 'kayıt' -> 'yazılı belgesi'. |
| **`84:8`** | `ح-س-ب`, `ي-س-ر`<br>Rasm: `فسوف يحاسب حسابا يسيرا` | ح-س-ب için Arapça 'hesap' yerine Arı Türkçe 'sayım' (88:26 uyumu). | Kural 14 & 15 tam uyumlu. |
| **`84:9`** | `أ-ه-ل`, `س-ر-ر`, `ق-ل-ب`<br>Rasm: `وينقلب إلى أهله مسرورا` | مَسْرُورًا içsel sevinç çekirdeği korundu. | Akıcı ve yalın Arı Türkçe. |
| **`84:10`** | `أ-ت-ي`, `ظ-ه-ر`, `ك-ت-ب`, `و-ر-ي`<br>Rasm: `وأما من أوتى كتبه وراء ظهره` | 84:7 ile Mesânî karşıtlığı birebir kuruldu. | Duru Arı Türkçe; sıfır parantez. v1.1: Arapça 'kayıt' -> 'yazılı belgesi'. |
| **`84:11`** | `ث-ب-ر`, `د-ع-و`<br>Rasm: `فسوف يدعوا ثبورا` | ث-ب-ر kilitli çekirdeği eksiksiz işlendi. | Yalın ve güçlü Arı Türkçe. |
| **`84:12`** | `س-ع-ر`, `ص-ل-ي`<br>Rasm: `ويصلى سعيرا` | س-ع-ر Furûku (ج-ح-م'den ayrı olarak harlanma) korundu. | Akıcı, duru Arı Türkçe. Kural 14: Çapraz 'harlanıp' (ح-ر-ر) -> Arı Türkçe 'yalazlanıp' (92:14 uyumu). v1.1: 81:12 س-ع-ر birliği ('körüklenip tutuşmuş'). |
| **`84:13`** | `أ-ه-ل`, `س-ر-ر`, `ك-و-ن`<br>Rasm: `إنه كان فى أهله مسرورا` | 84:9 ile aynı س-ر-ر kökünün ironik Mesânî karşıtlığı korundu. | Duru Arı Türkçe; sıfır parantez. v1.1: Ayette olmayan 'şımarıp' kaldırıldı; 84:9 ↔ 84:13 ironik simetri korundu. |
| **`84:14`** | `ح-و-ر`, `ظ-ن-ن`<br>Rasm: `إنه ظن أن لن يحور` | لَن يَحُورَ kesin olumsuzluk ve ح-و-ر dönüş çekirdeği eksiksiz. | Yalın Arı Türkçe. |
| **`84:15`** | `ب-ص-ر`, `ر-ب-ب`, `ك-و-ن`<br>Rasm: `بلى إن ربه كان به بصيرا` | بَلَىٰ reddi, ر-ب-ب ve ب-ص-ر (كَانَ sürekliliğiyle 'kesintisiz biçimde görerek gözetmekteydi') eksiksiz. | Kural 14: Farsça 'her' dışlandı; duru ve akıcı Arı Türkçe. v1.1: ر-ق-ب çağrışımlı 'gözetmekteydi' -> ب-ص-ر 'iç yüzüyle görmekteydi'. |
| **`84:16`** | `ش-ف-ق`, `ق-س-م`<br>Rasm: `فلا أقسم بٱلشفق` | ش-ف-ق kozmik çekirdeği doğru konumlandırıldı; Arapça 'şafak' dışlandı. | Kural 14 tam uyumlu; %100 Arı Türkçe. v1.1: Çapraz 'ufuk' (أ-ف-ق) kaldırıldı. |
| **`84:17`** | `ل-ي-ل`, `و-س-ق`<br>Rasm: `وٱليل وما وسق` | و-س-ق kilitli fiziksel çekirdeği korundu. | Duru ve şiirsel Arı Türkçe. |
| **`84:18`** | `ق-م-ر`, `و-س-ق`<br>Rasm: `وٱلقمر إذا ٱتسق` | 84:17 و-س-ق ile kök bağı ('derleyip toplamak / dolup bütünleşmek') korundu. | Akıcı Arı Türkçe; sıfır parantez. |
| **`84:19`** | `ر-ك-ب`, `ط-ب-ق`<br>Rasm: `لتركبن طبقا عن طبق` | لَتَرْكَبُنَّ yemin cevabı vurgusu ('kesinkes') ve ط-ب-ق katman çekirdeği eksiksiz. | Kural 14 ('elbette' dışlandı) tam uyumlu. v1.1: Yönlü 'yükseleceksiniz' kayması düzeltildi -> yalın 'geçeceksiniz!'. |
| **`84:20`** | `أ-م-ن`<br>Rasm: `فما لهم لا يؤمنون` | Glossary أ-م-ن sabit karşılığı korundu. | Yalın ve akıcı soru sözdizimi. |
| **`84:21`** | `س-ج-د`, `ق-ر-أ`<br>Rasm: `وإذا قرئ عليهم ٱلقرءان لا يسجدون` | Yasaklı 'secde' dışlandı; 96:19 ile birebir uyum. | Duru Arı Türkçe; sıfır parantez. Kural 14: Çapraz 'metni' (م-ت-ن) -> 'okuma derlemesi' (85:21 uyumu). |
| **`84:22`** | `ك-ذ-ب`, `ك-ف-ر`<br>Rasm: `بل ٱلذين كفروا يكذبون` | 85:19 ile paralel Mesânî kurgu korundu. | Akıcı Arı Türkçe. v1.1: 'durmadan ... duruyorlar' tekrarı giderildi. |
| **`84:23`** | `أ-ل-ه`, `ع-ل-م`, `و-ع-ي`<br>Rasm: `وٱلله أعلم بما يوعون` | و-ع-ي kapta toplama çekirdeği eksiksiz işlendi. | Duru, yalın Arı Türkçe. |
| **`84:24`** | `أ-ل-م`, `ب-ش-ر`, `ع-ذ-ب`<br>Rasm: `فبشرهم بعذاب أليم` | Yasaklı 'azap' ve Farsça 'müjde' dışlandı; ب-ش-ر fiziksel çekirdeği korundu. | Kural 14 & 15 tam uyumlu. |
| **`84:25`** | `أ-ج-ر`, `أ-م-ن`, `ص-ل-ح`, `ع-م-ل`, `غ-ي-ر`, `م-ن-ن`<br>Rasm: `إلا ٱلذين ءامنوا وعملوا ٱلصلحت لهم أجر غير ممنون` | 95:6 ile %100 ifade birliği sağlandı. | Kural 13, 14 ve 15 tam uyumlu. |

---

## 85. Bürûc Suresi (البروج — `85:1`–`85:22`)
- **Kaynak:** `surahs/085_buruc.json` | **Ayet Sayısı:** `22` | **Benzersiz Kök:** `53` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`85:1-11`:** Yüksek yıldız kümelerini taşıyan gök tanıklığı, derin yarık yoldaşlarının zulmü ve sağlam güvene erenlerin esenlik koruları
- **`85:12-22`:** Rabbin çetin yakalayışı, Firavun ile Semûd anlatısı ve özenle korunmuş yazıt yüzeyindeki ulu okuma derlemesi

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`85:1`** | `س-م-و`, `ب-ر-ج`<br>Rasm: `وٱلسماء ذات ٱلبروج` | س-م-و ve ب-ر-ج ('yüksek yıldız kümelerini taşıyan') somut çekirdeğiyle kuruldu. | Görkemli ve duru Arı Türkçe açılış. |
| **`85:2`** | `ي-و-م`, `و-ع-د`<br>Rasm: `وٱليوم ٱلموعود` | ي-و-م ve و-ع-د edilgen ('söz verilen') eksiksiz işlendi. | Kısa ve net tanıklık. |
| **`85:3`** | `ش-ه-د`<br>Rasm: `وشاهد ومشهود` | ش-ه-د etken-edilgen çifti Arapça 'şahit' olmadan kuruldu. | 85:1-3 üçlemesini dengeli kapatır. |
| **`85:4`** | `ق-ت-ل`, `ص-ح-ب`, `خ-د-د`<br>Rasm: `قتل أصحب ٱلأخدود` | ق-ت-ل edilgen, ص-ح-ب ve خ-د-د ('derin hendek') tam çekirdekleriyle kuruldu. | Sert ve vurucu anlatım. v1.1: Farsça/Arapça 'hendek' -> Arı Türkçe 'derin yarık'. |
| **`85:5`** | `ن-و-ر`, `و-ق-د`<br>Rasm: `ٱلنار ذات ٱلوقود` | ن-و-ر ve و-ق-د 104:6 ile kök uyumu korunarak işlendi. | 85:4'ü somutlaştıran keskin niteleme. v1.1: Fazladan 'dolu' kaldırıldı. |
| **`85:6`** | `ق-ع-د`<br>Rasm: `إذ هم عليها قعود` | عَلَى ve ق-ع-د eksiksiz kuruldu. | Canlı sahneleme; sıfır parantez. |
| **`85:7`** | `ف-ع-ل`, `أ-م-ن`, `ش-ه-د`<br>Rasm: `وهم على ما يفعلون بٱلمؤمنين شهود` | ف-ع-ل, أ-م-ن ve ش-ه-د ('tanıklarıydılar') eksiksiz işlendi. | 85:3 ش-ه-د ile sure içi kök yankısı korundu. |
| **`85:8`** | `ن-ق-م`, `أ-م-ن`, `أ-ل-ه`, `ع-ز-ز`, `ح-م-د`<br>Rasm: `وما نقموا منهم إلا أن يؤمنوا بٱلله ٱلعزيز ٱلحميد` | ن-ق-م, أ-م-ن بِـ, ع-ز-ز ve ح-م-د tam çekirdekleriyle kuruldu. | İlk okuyuşta sıfır yanılsama; %100 Arı Türkçe. v1.1: Çapraz 'şey' (ش-ي-أ) kaldırıldı; نَقَمُوا۟ mazi kipi ('aldıkları') korundu. |
| **`85:9`** | `م-ل-ك`, `س-م-و`, `أ-ر-ض`, `أ-ل-ه`, `ك-ل-ل`, `ش-ي-أ`, `ش-ه-د`<br>Rasm: `ٱلذى له ملك ٱلسموت وٱلأرض وٱلله على كل شىء شهيد` | م-ل-ك, س-م-و, أ-ر-ض ve ش-ه-د eksiksiz işlendi. | 85:8'e akıcı bağlanan yüce tanımlama. v1.1: Akıcılık, peş peşe 'Allah' pürüzü ve شَىْءٍ genişliği ('bütün var olanlar') düzeltildi. |
| **`85:10`** | `ف-ت-ن`, `أ-م-ن`, `ت-و-ب`, `ع-ذ-ب`, `ح-ر-ق`<br>Rasm: `إن ٱلذين فتنوا ٱلمؤمنين وٱلمؤمنت ثم لم يتوبوا فلهم عذاب جهنم ولهم عذاب ٱلحريق` | ف-ت-ن, أ-م-ن, ت-و-ب, جَهَنَّمَ, ع-ذ-ب ve ح-ر-ق tümü Tabula Rasa çekirdekleriyle kuruldu. | 85:11 ile tam Mesânî zıtlığına zemin kurar. v1.1: Konuşma dili tınlayan 'var ya' -> 'gelince'. |
| **`85:11`** | `أ-م-ن`, `ع-م-ل`, `ص-ل-ح`, `ج-ن-ن`, `ج-ر-ي`, `ت-ح-ت`, `ن-ه-ر`, `ف-و-ز`, `ك-ب-ر`<br>Rasm: `إن ٱلذين ءامنوا وعملوا ٱلصلحت لهم جنت تجرى من تحتها ٱلأنهر ذلك ٱلفوز ٱلكبير` | أ-م-ن, ع-م-ل, ص-ل-ح, ج-ن-ن ve ف-و-ز ('büyük kurtuluş ve eriş') eksiksiz kuruldu. | 85:10 ile tam Mesânî dengesi; %100 Arı Türkçe. Kural 14 ön temizliği: 'bahçeleri' -> 'koruları'. |
| **`85:12`** | `ب-ط-ش`, `ر-ب-ب`, `ش-د-د`<br>Rasm: `إن بطش ربك لشديد` | ب-ط-ش, ر-ب-ب ve ش-د-د somut çekirdekleriyle kuruldu. | Kısa ve sarsıcı uyarı. |
| **`85:13`** | `ب-د-أ`, `ع-و-د`<br>Rasm: `إنه هو يبدئ ويعيد` | ب-د-أ IV. bab ↔ ع-و-د IV. bab döngü çifti eksiksiz korundu. | Vurucu tahsis ritmi. |
| **`85:14`** | `غ-ف-ر`, `و-د-د`<br>Rasm: `وهو ٱلغفور ٱلودود` | غ-ف-ر ve و-د-د ('sıcak sevgi bağı kuran') eksiksiz işlendi. | Dengeli ve sıcak Arı Türkçe. v1.1: Fazladan 'yüce varlıktır' kaldırıldı. |
| **`85:15`** | `ع-ر-ش`, `م-ج-د`<br>Rasm: `ذو ٱلعرش ٱلمجيد` | ع-ر-ش ve م-ج-د ('ulu ve tükenmez') tam çekirdekleriyle kuruldu. | 85:14'e akıcı bağlanan niteleme. v1.1: Farsça 'taht' ve çapraz م-ل-ك 'egemen'/ع-ل-و 'yüce' temizlendi. |
| **`85:16`** | `ف-ع-ل`, `ر-و-د`<br>Rasm: `فعال لما يريد` | ف-ع-ل mübalâğa ve ر-و-د IV. bab eksiksiz kuruldu. | Kısa, kararlı ve yalın Arı Türkçe. |
| **`85:17`** | `أ-ت-ي`, `ح-د-ث`, `ج-ن-د`<br>Rasm: `هل أتىك حديث ٱلجنود` | أ-ت-ي, ح-د-ث ve ج-ن-د eksiksiz işlendi. | 85:18'e geçiş yapan soru. Kural 14 ön temizliği: 'haberi' -> حَدِيث 'anlatısı'. |
| **`85:18`** | *(köksüz)*<br>Rasm: `فرعون وثمود` | Tarihî özel adlar birebir korundu. | İki adla çarpıcı tarihî çıpa. |
| **`85:19`** | `ك-ف-ر`, `ك-ذ-ب`<br>Rasm: `بل ٱلذين كفروا فى تكذيب` | بَلْ, ك-ف-ر ve ك-ذ-ب II. bab tam çekirdekleriyle kuruldu. | Net ve duru Arı Türkçe. |
| **`85:20`** | `أ-ل-ه`, `و-ر-ي`, `ح-و-ط`<br>Rasm: `وٱلله من ورائهم محيط` | و-ر-ي ve ح-و-ط IV. bab ('çepeçevre kuşatmıştır') fiziksel çekirdeğiyle kuruldu. | Kaçışsız kuşatma duygusunu veren yalın Türkçe. |
| **`85:21`** | `ق-ر-أ`, `م-ج-د`<br>Rasm: `بل هو قرءان مجيد` | بَلْ, ق-ر-أ ve م-ج-د 85:15 ile tutarlı işlendi. | 85:22'ye pürüzsüz bağlanır. v1.1: Çapraz 'metin' (م-ت-ن) -> 'okuma derlemesi'; 85:15 م-ج-د birliği ('ulu ve tükenmez'). |
| **`85:22`** | `ل-و-ح`, `ح-ف-ظ`<br>Rasm: `فى لوح محفوظ` | ل-و-ح ('açık bir yazıt yüzeyinde') ve ح-ف-ظ edilgen ('özenle korunmuş') eksiksiz kuruldu. | Sureyi sarsılmaz güvenle kapatan %100 Arı Türkçe. |

---

## 86. Târık Suresi (الطارق — `86:1`–`86:17`)
- **Kaynak:** `surahs/086_tarik.json` | **Ayet Sayısı:** `17` | **Benzersiz Kök:** `33` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`86:1-10`:** Gece gelen ve karanlığı delip geçen yıldız tanıklığında her canın gözetilmesi, insanın fışkıran sudan yaratılışı ve gizlilerin sınandığı gün
- **`86:11-17`:** Döngülü gök ve yarılan yeryüzü tanıklığında bu sözün ayırıcı kesinliği ve gerçeği örtenlere kısa bir süre tanıma buyruğu

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`86:1`** | `س-م-و`, `ط-ر-ق`<br>Rasm: `وٱلسماء وٱلطارق` | س-م-و ve ط-ر-ق ('geceleyin ansızın gelip vuran') fiziksel çekirdeğiyle kuruldu. | Güçlü ve merak uyandıran açılış. |
| **`86:2`** | `د-ر-ي`, `ط-ر-ق`<br>Rasm: `وما أدرىك ما ٱلطارق` | د-ر-ي IV. bab ve ط-ر-ق 86:1 ile birebir kuruldu. | Retorik soru ritmi korundu. Kural 14 ön temizliği: 'bildirebilir ki?' -> 'kavratabilir?'. |
| **`86:3`** | `ن-ج-م`, `ث-ق-ب`<br>Rasm: `ٱلنجم ٱلثاقب` | ن-ج-م ve ث-ق-ب ('karanlığı delip geçen parıltılı') somut çekirdeğiyle kuruldu. | Keskin ve aydınlık Arı Türkçe. |
| **`86:4`** | `ك-ل-ل`, `ن-ف-س`, `ح-ف-ظ`<br>Rasm: `إن كل نفس لما عليها حافظ` | ن-ف-س, عَلَى ve ح-ف-ظ ('gözetip koruyucu') Farsça 'hiç' olmadan kuruldu. | Açık, yalın ve %100 Arı Türkçe. |
| **`86:5`** | `ن-ظ-ر`, `أ-ن-س`, `خ-ل-ق`<br>Rasm: `فلينظر ٱلإنسن مم خلق` | ن-ظ-ر, أ-ن-س ve خ-ل-ق edilgen tam çekirdekleriyle işlendi. | Düşünmeye çağıran akıcı buyruk. v1.1: 'neden' (niçin) yanılsaması -> مِمَّ 'neyden'. |
| **`86:6`** | `خ-ل-ق`, `م-و-ه`, `د-ف-ق`<br>Rasm: `خلق من ماء دافق` | خ-ل-ق edilgen, م-و-ه ve د-ف-ق ('fışkırıp atılan') somut çekirdeğiyle kuruldu. | 86:7'ye pürüzsüz bağlanır. |
| **`86:7`** | `خ-ر-ج`, `ب-ي-ن`, `ص-ل-ب`, `ت-ر-ب`<br>Rasm: `يخرج من بين ٱلصلب وٱلترائب` | خ-ر-ج, ب-ي-ن, ص-ل-ب ve ت-ر-ب anatomik çifti eksiksiz kuruldu. | Yalın ve berrak ortaç akışı. v1.1: Arapça 'kafes' kaldırıldı. |
| **`86:8`** | `ر-ج-ع`, `ق-د-ر`<br>Rasm: `إنه على رجعه لقادر` | ر-ج-ع ve ق-د-ر ('güç yetirendir') 85:13 ile uyumlu kuruldu. | Kararlı ve yalın Türkçe. v1.1: 86:11 ر-ج-ع ile kök birliği ('geri döndürmek'; 85:13 ع-و-د ayrımı). |
| **`86:9`** | `ي-و-م`, `ب-ل-و`, `س-ر-ر`<br>Rasm: `يوم تبلى ٱلسرائر` | ي-و-م, ب-ل-و edilgen ve س-ر-ر ('içte saklanan bütün gizlerin') eksiksiz işlendi. | Sıfır Arapça ödünç; duru Arı Türkçe. |
| **`86:10`** | `ق-و-ي`, `ن-ص-ر`<br>Rasm: `فما له من قوة ولا ناصر` | ق-و-ي ve ن-ص-ر tam çekirdekleriyle kuruldu. | Dengeli ve net kapanış. |
| **`86:11`** | `س-م-و`, `ر-ج-ع`<br>Rasm: `وٱلسماء ذات ٱلرجع` | س-م-و ve ر-ج-ع 86:8 ile kök yankısı korunarak işlendi. | 86:12 ile kozmik ikili kurar. |
| **`86:12`** | `أ-ر-ض`, `ص-د-ع`<br>Rasm: `وٱلأرض ذات ٱلصدع` | أ-ر-ض ve ص-د-ع ('yarılıp çatlayarak filiz veren') somut çekirdeğiyle kuruldu. | 86:13 yargısına güçlü geçiş. v1.1: Yunanca 'filiz' ve daraltıcı tefsir kaldırıldı. |
| **`86:13`** | `ق-و-ل`, `ف-ص-ل`<br>Rasm: `إنه لقول فصل` | ق-و-ل ve ف-ص-ل ('kesin sınırla ayıran') 86:14 ه-ز-ل zıddıyla kuruldu. | Keskin ve duru Arı Türkçe. v1.1: Fazladan 'doğruyu yanlıştan' ve Yunanca 'sınır' kaldırıldı. |
| **`86:14`** | `ه-ز-ل`<br>Rasm: `وما هو بٱلهزل` | ه-ز-ل ↔ 86:13 ف-ص-ل Mesânî zıtlığı eksiksiz korundu. | Vurucu devrik kapanış. v1.1: Yapay devrik yapı ve 'sözü' tekrarı giderildi. |
| **`86:15`** | `ك-ي-د`<br>Rasm: `إنهم يكيدون كيدا` | ك-ي-د fiil+masdar pekiştirmesi 86:16 ile birebir kuruldu. | 86:16'ya gerilimle bağlanır. v1.1: 86:16 ile ك-ي-د simetrisi kuruldu. |
| **`86:16`** | `ك-ي-د`<br>Rasm: `وأكيد كيدا` | 86:15 ↔ 86:16 karşılıklı ك-ي-د dengesi eksiksiz korundu. | Kısa ve kararlı yanıt. v1.1: 86:15 ile birebir ك-ي-د Tek Çekirdek birliği sağlandı. |
| **`86:17`** | `م-ه-ل`, `ك-ف-ر`, `ر-و-د`<br>Rasm: `فمهل ٱلكفرين أمهلهم رويدا` | م-ه-ل ikili tekrarı, ك-ف-ر ve ر-و-د ('birazcık') tam çekirdekleriyle kuruldu. | Sureyi sakin ve kendinden emin buyrukla kapatır. Kural 14 ön temizliği: 'hâllerinde' (ح-و-ل) -> 'kendi başlarına'. v1.1: Çift 'biraz' tekrarı giderildi; م-ه-ل süre çekirdeği korundu. |

---

## 87. A'lâ Suresi (الأعلى — `87:1`–`87:19`)
- **Kaynak:** `surahs/087_ala.json` | **Ayet Sayısı:** `19` | **Benzersiz Kök:** `41` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`87:1-13`:** Ölçüyle var edip yol gösteren yüce Rabbin adının arındırılışı, unutulmayacak okuma ve anımsatmadan yararlananla uzak duranın Mesânî ayrımı
- **`87:14-19`:** Özünü arındırıp yöneliş bağı kuranın esenliği, en yakın yaşam ile sonraki yaşam karşıtlığı ve İbrâhîm ile Mûsâ'nın ilk açık yaprakları

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`87:1`** | `س-ب-ح`, `س-م-و`, `ر-ب-ب`, `ع-ل-و`<br>Rasm: `سبح ٱسم ربك ٱلأعلى` | س-ب-ح, س-م-و, ر-ب-ب ve ع-ل-و eksiksiz kuruldu. | 87:2-5 zincirini başlatan yüce buyruk. |
| **`87:2`** | `خ-ل-ق`, `س-و-ي`<br>Rasm: `ٱلذى خلق فسوى` | خ-ل-ق ve س-و-ي II. bab 91:7 ile tutarlı işlendi. | Kısa ve dengeli Arı Türkçe. Kural 14 ön temizliği: 'O ki' kaldırıldı, Arı Türkçe sıfat-fiil bağlantısı kuruldu. |
| **`87:3`** | `ق-د-ر`, `ه-د-ي`<br>Rasm: `وٱلذى قدر فهدى` | ق-د-ر II. bab ve ه-د-ي sıfır ek nesneyle tam çekirdeklerinde kuruldu. | 87:2 ile birebir paralel ritim; %100 Arı Türkçe. Kural 14 ön temizliği: 'O ki' kaldırıldı. v1.1: Askıda kalan iyelik ('yolunu') -> 'yol gösterenin'. |
| **`87:4`** | `خ-ر-ج`, `ر-ع-ي`<br>Rasm: `وٱلذى أخرج ٱلمرعى` | خ-ر-ج IV. bab ve ر-ع-ي ('yeşil otlağı') somut çekirdeğiyle kuruldu. | 87:5 ile yaşam-kuruma döngüsü kurar. Kural 14 ön temizliği: 'O ki' kaldırıldı. v1.1: Ayette olmayan 'yeşil' ve 'topraktan' kaldırıldı. |
| **`87:5`** | `ج-ع-ل`, `غ-ث-و`, `ح-و-ي`<br>Rasm: `فجعله غثاء أحوى` | ج-ع-ل, غ-ث-و ve ح-و-ي ('kararmış kuru çerçöp yığınına') fiziksel çekirdekleriyle kuruldu. | Çarpıcı doğa gözlemi; %100 Arı Türkçe. Kural 14 ön temizliği: 87:1-5 sıfat-fiil zinciri bütünleştirildi. v1.1: فَـ ('ardından') 87:13 ثُمَّ ('sonra') bağlacından ayrıldı. |
| **`87:6`** | `ق-ر-أ`, `ن-س-ي`<br>Rasm: `سنقرئك فلا تنسى` | ق-ر-أ IV. bab ve ن-س-ي eksiksiz kuruldu. | Güven verici vaat cümlesi. |
| **`87:7`** | `ش-ي-أ`, `أ-ل-ه`, `ع-ل-م`, `ج-ه-ر`, `خ-ف-ي`<br>Rasm: `إلا ما شاء ٱلله إنه يعلم ٱلجهر وما يخفى` | ج-ه-ر ↔ خ-ف-ي Mesânî çifti ve ع-ل-م eksiksiz işlendi. | Berrak ve dengeli Arı Türkçe. |
| **`87:8`** | `ي-س-ر`<br>Rasm: `ونيسرك لليسرى` | ي-س-ر II. bab 92:7 ile %100 tutarlı kuruldu. | Kısa ve ferahlatıcı vaat. |
| **`87:9`** | `ذ-ك-ر`, `ن-ف-ع`<br>Rasm: `فذكر إن نفعت ٱلذكرى` | ذ-ك-ر II. bab ve ن-ف-ع tam çekirdekleriyle kuruldu. | 87:10-11'e doğrudan köprü kurar. v1.1: إِنْ şart edatı sadakati ('sağlarsa') korundu. |
| **`87:10`** | `ذ-ك-ر`, `خ-ش-ي`<br>Rasm: `سيذكر من يخشى` | ذ-ك-ر V. bab ve خ-ش-ي 98:8 ile tutarlı işlendi. | 87:11 ile tam Mesânî karşıtlığı kurar. Furûk ön temizliği: يَذَّكَّرُ (ذ-ك-ر) -> 'düşünüp anımsayacaktır'. |
| **`87:11`** | `ج-ن-ب`, `ش-ق-و`<br>Rasm: `ويتجنبها ٱلأشقى` | ج-ن-ب V. bab ve ش-ق-و 92:15 ile tutarlı kuruldu. | 87:10 ile simetrik akış. v1.1: Farsça 'bahtsız' kaldırıldı; 91:12/92:15 ش-ق-و birliği sağlandı. |
| **`87:12`** | `ص-ل-ي`, `ن-و-ر`, `ك-ب-ر`<br>Rasm: `ٱلذى يصلى ٱلنار ٱلكبرى` | ص-ل-ي, ن-و-ر ve ك-ب-ر eksiksiz işlendi. | 87:13'e gerilimle bağlanır. |
| **`87:13`** | `م-و-ت`, `ح-ي-ي`<br>Rasm: `ثم لا يموت فيها ولا يحيى` | م-و-ت ↔ ح-ي-ي tam karşıtlığı yalın biçimde kuruldu. | Ağır ve yalın Arı Türkçe. |
| **`87:14`** | `ف-ل-ح`, `ز-ك-و`<br>Rasm: `قد أفلح من تزكى` | ف-ل-ح IV. bab ve ز-ك-و V. bab 91:9 ile %100 tutarlı kuruldu. | 87:15'e akıcı bağlanan müjde. v1.1: Çift 'Kuşkusuz... kesinlikle' sadeleştirildi; 91:9 ف-ل-ح birliği kuruldu. |
| **`87:15`** | `ذ-ك-ر`, `س-م-و`, `ر-ب-ب`, `ص-ل-و`<br>Rasm: `وذكر ٱسم ربه فصلى` | ذ-ك-ر, س-م-و, ر-ب-ب ve ص-ل-و Tabula Rasa çekirdekleriyle kuruldu. | Yalın ve bütünlüklü Arı Türkçe. |
| **`87:16`** | `أ-ث-ر`, `ح-ي-ي`, `د-ن-و`<br>Rasm: `بل تؤثرون ٱلحيوة ٱلدنيا` | بَلْ, أ-ث-ر IV. bab, ح-ي-ي ve د-ن-و ('en yakın geçici') fiziksel çekirdeğiyle kuruldu. | 87:17 ile net karşılaştırma kurar. v1.1: Fazladan 'geçici' kaldırıldı; 87:17 'sonraki yaşam' ile saf Mesânî. |
| **`87:17`** | `أ-خ-ر`, `خ-ي-ر`, `ب-ق-ي`<br>Rasm: `وٱلءاخرة خير وأبقى` | أ-خ-ر, خ-ي-ر ve ب-ق-ي ('kalıcıdır') eksiksiz kuruldu. | Sade ve sarsıcı denge cümlesi. |
| **`87:18`** | `ص-ح-ف`, `أ-و-ل`<br>Rasm: `إن هذا لفى ٱلصحف ٱلأولى` | ص-ح-ف ve أ-و-ل 98:2 ile tutarlı işlendi. | 87:19 ile tarihsel çıpa kurar. Kural 14 ön temizliği: 'sayfalarda' -> 'yapraklarda'. v1.1: ح-ق-ق alanından 'gerçekler' -> 'anlatılanlar'. |
| **`87:19`** | `ص-ح-ف`<br>Rasm: `صحف إبرهيم وموسى` | ص-ح-ف ve özel adlar eksiksiz korundu. | Sureyi tarihsel süreklilikle kapatır. Kural 14 ön temizliği: 'sayfalarında' -> 'yapraklarında'. |

---

## 88. Gāşiye Suresi (الغاشية — `88:1`–`88:26`)
- **Kaynak:** `surahs/088_gasiye.json` | **Ayet Sayısı:** `26` | **Benzersiz Kök:** `50` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`88:1-16`:** Ortalığı bürüyüp kaplayacak günün anlatısı; yere eğilmiş bitkin yüzler ile gönül doygunluğundaki yüzlerin esenlik korusundaki Mesânî karşıtlığı
- **`88:17-26`:** Deve, gök, dağlar ve yeryüzüne bakış çağrısı; elçinin yalnızca anımsatıcı oluşu ve dönüş ile sayımın Allah'a aitliği

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`88:1`** | `أ-ت-ي`, `ح-د-ث`, `غ-ش-و`<br>Rasm: `هل أتىك حديث ٱلغشية` | أ-ت-ي, ح-د-ث ve غ-ش-و tam çekirdekleriyle kuruldu. | Farsça 'her' olmadan merak uyandıran açılış sorusu. Kural 14 ön temizliği: 'haberi' -> حَدِيث 'anlatısı'. |
| **`88:2`** | `و-ج-ه`, `خ-ش-ع`<br>Rasm: `وجوه يومئذ خشعة` | و-ج-ه ve خ-ش-ع ('ezilip boynu bükük yere eğilmiştir') somut çekirdeğiyle kuruldu. | 88:8 ile tam Mesânî zıtlığına zemin kurar. v1.1: 88:4-9 ile geniş zaman kip birliği kuruldu. |
| **`88:3`** | `ع-م-ل`, `ن-ص-ب`<br>Rasm: `عاملة ناصبة` | ع-م-ل ve ن-ص-ب eksiksiz işlendi. | Kısa ve çarpıcı iki sıfat. v1.1: Ayette olmayan 'boşuna' daraltması kaldırıldı; geniş zaman uyumu sağlandı. |
| **`88:4`** | `ص-ل-ي`, `ن-و-ر`, `ح-م-ي`<br>Rasm: `تصلى نارا حامية` | ص-ل-ي, ن-و-ر ve ح-م-ي 101:11 ile %100 birebir kuruldu. | Sert ve yalın Arı Türkçe. |
| **`88:5`** | `س-ق-ي`, `ع-ي-ن`, `أ-ن-ي`<br>Rasm: `تسقى من عين ءانية` | س-ق-ي edilgen, ع-ي-ن ve أ-ن-ي ('kaynama sınırına varmış') tam çekirdekleriyle kuruldu. | 88:12 serin akan pınar ile tam Mesânî zıddı. v1.1: Yunanca 'sınır' -> Arı Türkçe 'eşik'. |
| **`88:6`** | `ل-ي-س`, `ط-ع-م`, `ض-ر-ع`<br>Rasm: `ليس لهم طعام إلا من ضريع` | ط-ع-م ve ض-ر-ع eksiksiz kuruldu. | Somut ve yalın Türkçe. v1.1: Farsça 'zehirlenmiş' -> Arı Türkçe 'acılaşmış'. |
| **`88:7`** | `س-م-ن`, `غ-ن-ي`, `ج-و-ع`<br>Rasm: `لا يسمن ولا يغنى من جوع` | س-م-ن IV. bab, غ-ن-ي IV. bab ve ج-و-ع eksiksiz işlendi. | Net ve dengeli olumsuzlama. |
| **`88:8`** | `و-ج-ه`, `ن-ع-م`<br>Rasm: `وجوه يومئذ ناعمة` | و-ج-ه ve ن-ع-م 88:2 Mesânî karşıtıyla dengelendi. | 88:2 ile birebir paralel açılış. v1.1: Ayette olmayan 'ışıldar' kaldırıldı. |
| **`88:9`** | `س-ع-ي`, `ر-ض-و`<br>Rasm: `لسعيها راضية` | س-ع-ي ve ر-ض-و önceki surelerle %100 tutarlı kuruldu. | Duru ve dingin Arı Türkçe. Kural 14 ön temizliği: 'hoşnutluğu' -> 'doygunluğu'. |
| **`88:10`** | `ج-ن-ن`, `ع-ل-و`<br>Rasm: `فى جنة عالية` | ج-ن-ن ve ع-ل-و eksiksiz kuruldu. | Sade ve aydınlık niteleme. Kural 14 ön temizliği: 'bahçesindedir' -> 'korusundadır'. |
| **`88:11`** | `س-م-ع`, `ل-غ-و`<br>Rasm: `لا تسمع فيها لغية` | س-م-ع ve ل-غ-و ('boş ve anlamsız tek bir söz') tam çekirdekleriyle kuruldu. | Huzur atmosferini yalın biçimde kurar. |
| **`88:12`** | `ع-ي-ن`, `ج-ر-ي`<br>Rasm: `فيها عين جارية` | ع-ي-ن ve ج-ر-ي 88:5 Mesânî karşıtıyla dengelendi. | Kısa ve ferah Arı Türkçe. |
| **`88:13`** | `س-ر-ر`, `ر-ف-ع`<br>Rasm: `فيها سرر مرفوعة` | س-ر-ر ve ر-ف-ع edilgen eksiksiz kuruldu. | 88:14-16 ile uyumlu görsel dizi. v1.1: 'yükseltilmiş yüksek' tekrarı giderildi. |
| **`88:14`** | `ك-و-ب`, `و-ض-ع`<br>Rasm: `وأكواب موضوعة` | ك-و-ب ve و-ض-ع edilgen somut çekirdekleriyle kuruldu. | Somut ve %100 Arı Türkçe. v1.1: Çapraz 'kulp' (ق-ل-ب) -> Arı Türkçe 'sapsız'. |
| **`88:15`** | `ص-ف-ف`<br>Rasm: `ونمارق مصفوفة` | نَمَارِقُ ve ص-ف-ف edilgen 88:16 زَرَابِىُّ Furûku korunarak işlendi. | Duru ve somut Arı Türkçe. |
| **`88:16`** | `ب-ث-ث`<br>Rasm: `وزرابى مبثوثة` | زَرَابِىُّ ve ب-ث-ث edilgen 88:15 Furûkuyla eksiksiz kuruldu. | 88:13-16 konak betimlemesini dingin biçimde kapatır. |
| **`88:17`** | `ن-ظ-ر`, `أ-ب-ل`, `ك-ي-ف`, `خ-ل-ق`<br>Rasm: `أفلا ينظرون إلى ٱلإبل كيف خلقت` | ن-ظ-ر, أ-ب-ل, ك-ي-ف ve خ-ل-ق edilgen eksiksiz işlendi. | 88:17-20 dörtlü doğa gözlemini açar. v1.1: أَفَلَا bağı ('Peki') korundu, fazladan 'şu' kaldırıldı. |
| **`88:18`** | `س-م-و`, `ك-ي-ف`, `ر-ف-ع`<br>Rasm: `وإلى ٱلسماء كيف رفعت` | س-م-و ve ر-ف-ع edilgen eksiksiz kuruldu. | Kısa ve etkileyici gözlem sorusu. |
| **`88:19`** | `ج-ب-ل`, `ك-ي-ف`, `ن-ص-ب`<br>Rasm: `وإلى ٱلجبال كيف نصبت` | ج-ب-ل ve ن-ص-ب edilgen somut çekirdeğiyle kuruldu. | Ritmik ve duru Arı Türkçe. |
| **`88:20`** | `أ-ر-ض`, `ك-ي-ف`, `س-ط-ح`<br>Rasm: `وإلى ٱلأرض كيف سطحت` | أ-ر-ض ve س-ط-ح edilgen eksiksiz işlendi. | Dörtlü doğa gözlemini dengeli kapatır. |
| **`88:21`** | `ذ-ك-ر`<br>Rasm: `فذكر إنما أنت مذكر` | إِنَّمَا sınırlaması ve ذ-ك-ر II. bab 88:22 Mesânî karşıtıyla kuruldu. | Elçilik sınırını kristal netliğinde çizer. Kural 14 ön temizliği: 'çünkü' kaldırıldı. v1.1: İlk fiildeki fazladan 'yalnızca' kaldırıldı. |
| **`88:22`** | `ل-ي-س`, `س-ط-ر`<br>Rasm: `لست عليهم بمصيطر` | ل-ي-س, عَلَى ve س-ط-ر ('baskı kuran bir zorba') eksiksiz işlendi. | Özgür iradeyi mühürleyen keskin Arı Türkçe. v1.1: Farsça 'zorba' -> Arı Türkçe 'baskı kurup buyruk yürüten'. |
| **`88:23`** | `و-ل-ي`, `ك-ف-ر`<br>Rasm: `إلا من تولى وكفر` | و-ل-ي V. bab ve ك-ف-ر önceki surelerle %100 tutarlı kuruldu. | 88:24'e akıcı geçiş. |
| **`88:24`** | `ع-ذ-ب`, `أ-ل-ه`, `ك-ب-ر`<br>Rasm: `فيعذبه ٱلله ٱلعذاب ٱلأكبر` | ع-ذ-ب II. bab, أ-ل-ه ve ك-ب-ر eksiksiz işlendi. | Net ve vakur hüküm. |
| **`88:25`** | `أ-و-ب`<br>Rasm: `إن إلينا إيابهم` | إِلَىٰ yön vektörü ve أ-و-ب ('kesin dönüşü') tam çekirdeğiyle kuruldu. | Kural 13 uyarınca orijinal devrik tahsis yapısı ('bizedir onların kesin dönüşü') korundu. |
| **`88:26`** | `ح-س-ب`<br>Rasm: `ثم إن علينا حسابهم` | ثُمَّ, عَلَى vektörü ve ح-س-ب ('eksiksiz sayımı') eksiksiz kuruldu. | 88:25 ile tam paralel devrik kapanış; %100 Arı Türkçe. |

---

## 89. Fecr Suresi (الفجر — `89:1`–`89:30`)
- **Kaynak:** `surahs/089_fecr.json` | **Ayet Sayısı:** `30` | **Benzersiz Kök:** `64` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`89:1-5`:** Tan ağarımı, on gece, çift-tek ve akıp giden gece üzerine kurulan kozmik tanıklık
- **`89:6-14`:** Âd, İrem, Semûd ve Firavun'un taşkınlığına karşı gözetim geçidinden inen sıkıntı kamçısı
- **`89:15-20`:** İnsanın varlık-darlık sınamasındaki yanılgısı, dayanaksız çocuğa değer vermeme ve mal tutkusu
- **`89:21-30`:** Yeryüzünün ufalanması, pişmanlık anı ve dinginliğe ermiş benliğin esenlik koruluğuna çağrılışı

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`89:1`** | `ف-ج-ر`<br>Rasm: `وٱلفجر` | وَـ ve ف-ج-ر ('karanlığı yarıp ağaran tan') somut çekirdeğiyle kuruldu. | Duru ve güçlü Arı Türkçe açılış. |
| **`89:2`** | `ل-ي-ل`, `ع-ش-ر`<br>Rasm: `وليال عشر` | ل-ي-ل ve ع-ش-ر yalın biçimde kuruldu. | Kısa ve ritmik tanıklık. |
| **`89:3`** | `ش-ف-ع`, `و-ت-ر`<br>Rasm: `وٱلشفع وٱلوتر` | ش-ف-ع ↔ و-ت-ر tam karşıtlığıyla işlendi. | İki sözcüklü berrak simetri. |
| **`89:4`** | `ل-ي-ل`, `س-ر-ي`<br>Rasm: `وٱليل إذا يسر` | ل-ي-ل ve س-ر-ي ('yol alıp akıp gittiğinde') somut çekirdeğiyle kuruldu. | 89:1-4 tanıklık dörtlüsünü akıcı biçimde kapatır. v1.1: 'alıp akıp' yığılması ve ج-ر-ي çağrışımı giderildi. |
| **`89:5`** | `ق-س-م`, `ح-ج-ر`<br>Rasm: `هل فى ذلك قسم لذى حجر` | ق-س-م ('tanıklık', yasaklı 'yemin' dışlandı) ve ح-ج-ر ('taşkınlıktan alıkoyan akıl') tam çekirdekleriyle kuruldu. | İlk okuyuşta anlaşılır duru soru cümlesi. v1.1: Çapraz 'akıl' (ع-ق-ل) -> 'sağduyu'; لِّذِى حِجْرٍ 'taşıyan bir kimse' geri kazandırıldı; fazladan 'İnsanı/yetecek' kaldırıldı. |
| **`89:6`** | `ر-أ-ي`, `ك-ي-ف`, `ف-ع-ل`, `ر-ب-ب`, `ع-و-د`<br>Rasm: `ألم تر كيف فعل ربك بعاد` | 105:1 kalıbı ve عَاد özel adı eksiksiz korundu. | Doğal ve akıcı soru düzeni. Kural 15 uyumu (105:1): كَيْفَ فَعَلَ -> 'nasıl davrandığını'. v1.1: 89:6-12 tek soru zinciri olarak bağlandı. |
| **`89:7`** | `ع-م-د`<br>Rasm: `إرم ذات ٱلعماد` | إِرَمَ ve ع-م-د ('yüksek sütunlarla donanmış') 104:9 ile kök uyumu korunarak işlendi. | 89:6'ya pürüzsüz bağlanan niteleme. v1.1: Farsça 'sütun' -> 'direk' (104:9 uyumu); fazladan 'Yüksek/kentine' kaldırıldı. |
| **`89:8`** | `خ-ل-ق`, `م-ث-ل`, `ب-ل-د`<br>Rasm: `ٱلتى لم يخلق مثلها فى ٱلبلد` | خ-ل-ق edilgen, م-ث-ل ve ب-ل-د eksiksiz kuruldu. | Ölçülü parantezsiz Arı Türkçe. Kural 14 ön temizliği: 'ki' kaldırıldı. v1.1: ب-ل-د -> 'yurtlarda' (90:1/95:3 uyumu). |
| **`89:9`** | `ج-و-ب`, `ص-خ-ر`, `و-د-ي`<br>Rasm: `وثمود ٱلذين جابوا ٱلصخر بٱلواد` | ثَمُودَ, ج-و-ب, ص-خ-ر ve و-د-ي fiziksel çekirdekleriyle kuruldu. | Somut ve canlı Türkçe. v1.1: Arapça 'vadi' -> Arı Türkçe 'koyak'. |
| **`89:10`** | `و-ت-د`<br>Rasm: `وفرعون ذى ٱلأوتاد` | فِرْعَوْنَ ve و-ت-د ('kazıklar kurup sabitleyen') tam çekirdekleriyle işlendi. | 89:6-10 tarihî dizi akışını net biçimde bağlar. v1.1: Çapraz 'sabitleyen' (ث-ب-ت) -> 'yere çakılı'; 89:6-12 soru zinciri korundu. |
| **`89:11`** | `ط-غ-ي`, `ب-ل-د`<br>Rasm: `ٱلذين طغوا فى ٱلبلد` | ط-غ-ي ve ب-ل-د eksiksiz işlendi. | 89:12'ye kesintisiz bağlanan ortaç. v1.1: 89:6-12 zinciri küçük harfle devam etti; ب-ل-د -> 'yerleşim yurtlarında'. |
| **`89:12`** | `ك-ث-ر`, `ف-س-د`<br>Rasm: `فأكثروا فيها ٱلفساد` | ك-ث-ر IV. bab ve ف-س-د ('bozgunculuğu') tam çekirdekleriyle kuruldu. | Yalın ve güçlü niteleme. v1.1: فَـ edatı ('ardından') eklendi; fazladan 'durmadan' kaldırıldı. |
| **`89:13`** | `ص-ب-ب`, `ر-ب-ب`, `س-و-ط`, `ع-ذ-ب`<br>Rasm: `فصب عليهم ربك سوط عذاب` | ص-ب-ب, ر-ب-ب, س-و-ط ve ع-ذ-ب ('sıkıntı kamçısını') fiziksel çekirdekleriyle kuruldu. | Vurucu ve somut Arı Türkçe. v1.1: Çift 'üzerine' tekrarı giderildi; سَوْطَ عَذَابٍ nekresi korundu. |
| **`89:14`** | `ر-ب-ب`, `ر-ص-د`<br>Rasm: `إن ربك لبٱلمرصاد` | ر-ب-ب ve ر-ص-د ('tetikte bir gözetim hattındadır') eksiksiz işlendi. | Keskin uyarı kapanışı. v1.1: Çapraz 'hat' (خ-ط-ط) -> 'geçit'. |
| **`89:15`** | `أ-ن-س`, `ب-ل-و`, `ر-ب-ب`, `ك-ر-م`, `ن-ع-م`, `ق-و-ل`<br>Rasm: `فأما ٱلإنسن إذا ما ٱبتلىه ربه فأكرمه ونعمه فيقول ربى أكرمن` | ب-ل-و VIII. bab, ك-ر-م IV. bab ve ن-ع-م II. bab 89:16 Mesânî karşıtıyla birebir kuruldu. | Doğal konuşma akışıyla %100 Arı Türkçe. Kural 14 ön temizliği: Fransızca 'onurlandırdığında/onurlandırdı' -> 'değer verdiğinde/değer verdi'. v1.1: Glossary v1.4 ك-ر-م ('değer verip ağırlamak') 89:17 ile birebir yankılandı. |
| **`89:16`** | `ب-ل-و`, `ق-د-ر`, `ر-ز-ق`, `ق-و-ل`, `ر-ب-ب`, `ه-و-ن`<br>Rasm: `وأما إذا ما ٱبتلىه فقدر عليه رزقه فيقول ربى أهنن` | ب-ل-و VIII. bab, ق-د-ر, ر-ز-ق ve ه-و-ن IV. bab ↔ 89:15 ك-ر-م IV. bab Çift Yönlü Mesânî simetrisiyle kuruldu. | 89:15 ile tam simetrik akış. v1.1: Arapça 'Ama' kaldırıldı; عَلَيْهِ ('ona daraltıp') vektörü belirginleştirildi. |
| **`89:17`** | `ك-ر-م`, `ي-ت-م`<br>Rasm: `كلا بل لا تكرمون ٱليتيم` | كَلَّا, بَلْ, ك-ر-م IV. bab ve ي-ت-م eksiksiz işlendi. | 89:15'teki 'onurlandırma'yı ahlakî sorumluluğa çeviren keskin yüzleşme. Kural 14 ön temizliği: 'Hayır!' ve 'onurla' kaldırıldı. v1.1: Tümleç-nesne uyumu ('çocuğa değer verip onu ağırlamıyorsunuz') düzeltildi. |
| **`89:18`** | `ح-ض-ض`, `ط-ع-م`, `س-ك-ن`<br>Rasm: `ولا تحضون على طعام ٱلمسكين` | ح-ض-ض VI. bab ('birbirinizi isteklendirmiyorsunuz'), ط-ع-م ve س-ك-ن 107:3 ile uyumlu kuruldu. | Akıcı ve tutarlı Arı Türkçe. |
| **`89:19`** | `أ-ك-ل`, `و-ر-ث`, `ل-م-م`<br>Rasm: `وتأكلون ٱلتراث أكلا لما` | أ-ك-ل, و-ر-ث ('geride kalan kalıtı') ve ل-م-م ('toparlayıp oburca') %100 Arı Türkçeyle kuruldu. | Somut ve çarpıcı Arı Türkçe. |
| **`89:20`** | `ح-ب-ب`, `م-و-ل`, `ج-م-م`<br>Rasm: `وتحبون ٱلمال حبا جما` | ح-ب-ب, م-و-ل ve ج-م-م ('taşkın bir tutkuyla') tam çekirdekleriyle işlendi. | 89:17-20 dörtlü eleştirisini vurucu biçimde tamamlar. v1.1: 89:11 ط-غ-ي 'taşkın' çakışması giderildi -> ج-م-م 'yoğun, doyulmaz'. |
| **`89:21`** | `د-ك-ك`, `أ-ر-ض`<br>Rasm: `كلا إذا دكت ٱلأرض دكا دكا` | كَلَّا, د-ك-ك edilgen ve أ-ر-ض somut darbe çekirdeğiyle kuruldu. | 89:22-23'e gerilimle bağlanan koşul. Kural 14 ön temizliği: 'Hayır!' -> 'Yok, öyle değil!'. |
| **`89:22`** | `ج-ي-أ`, `ر-ب-ب`, `م-ل-ك`, `ص-ف-ف`<br>Rasm: `وجاء ربك وٱلملك صفا صفا` | ج-ي-أ, ر-ب-ب, *l-ʾ-k ('görevli elçiler') ve ص-ف-ف ('sıra sıra dizilmiş') eksiksiz işlendi. | Tekil cins isim ٱلْمَلَكُ topluluk anlamıyla duru Türkçede kuruldu. v1.1: Ayette olmayan kelâmî 'buyruğu' te'vili kaldırıldı (Kural 15 & Tabula Rasa). |
| **`89:23`** | `ج-ي-أ`, `ذ-ك-ر`, `أ-ن-س`, `أ-ن-ي`<br>Rasm: `وجاىء يومئذ بجهنم يومئذ يتذكر ٱلإنسن وأنى له ٱلذكرى` | جَهَنَّمَ, ذ-ك-ر V. bab ('anımsayıp kavrar') ve ذِكْرَىٰ ('anımsama') tam çekirdekleriyle kuruldu. | Sarsıcı yüzleşme sorusu; sıfır parantez. Kural 14 ön temizliği: 'ne var ki' -> 'ancak'. v1.1: Fazladan 'gerçeği' ve ikinci 'o' kaldırıldı; أَنَّىٰ ('nereden') korundu. |
| **`89:24`** | `ق-و-ل`, `ق-د-م`, `ح-ي-ي`<br>Rasm: `يقول يليتنى قدمت لحياتى` | لَيْتَ yakarışı, ق-د-م II. bab ve ح-ي-ي ('yaşamım') eksiksiz kuruldu. | Canlı ve içten pişmanlık sözü. v1.1: Farsça 'Keşke' -> 'Ne olurdu'; fazladan 'şu/iyilik' kaldırıldı. Kural 14: Çapraz 'hazırlık' (ح-ض-ر) -> 'önceden yapıp ileri gönderseydim' (daha yalın: aşağıda 'önceden ileri gönderseydim' yapalım). Kural 14/15: Çapraz 'hazırlık' (ح-ض-ر) kaldırıldı; قَدَّمْتُ لِحَيَاتِى yalın korundu. |
| **`89:25`** | `ع-ذ-ب`, `أ-ح-د`<br>Rasm: `فيومئذ لا يعذب عذابه أحد` | ع-ذ-ب II. bab ve أ-ح-د 112:4 ile tutarlı Arı Türkçeyle kuruldu. | 89:26 ile paralel kesinlik vurgusu. v1.1: ع-ذ-ب için 'karşılık' (د-ي-ن/ج-ز-ي) yerine 'keskin sıkıntı'; Rasm-ı Osmânî يُعَذِّبُ/يُعَذَّبُ etken/edilgen okuma zenginliği not edildi. |
| **`89:26`** | `و-ث-ق`, `أ-ح-د`<br>Rasm: `ولا يوثق وثاقه أحد` | و-ث-ق ('vuracağı sımsıkı bağı') ve أ-ح-د 89:25 ile birebir paralel kuruldu. | Sert ve net kapanış. |
| **`89:27`** | `ن-ف-س`, `ط-م-ن`<br>Rasm: `يأيتها ٱلنفس ٱلمطمئنة` | ن-ف-س ('benlik') ve ط-م-ن ('çalkantıdan arınıp dinginliğe ermiş') eksiksiz işlendi. | Sıcak, dingin ve yüce sesleniş. |
| **`89:28`** | `ر-ج-ع`, `ر-ب-ب`, `ر-ض-و`<br>Rasm: `ٱرجعى إلى ربك راضية مرضية` | ر-ج-ع, ر-ب-ب ve ر-ض-و etken-edilgen çifti eksiksiz korundu. | Yumuşak ve akıcı buyruk. Kural 14 ön temizliği: 'hoşnut' -> 'gönül doygunluğu'. |
| **`89:29`** | `د-خ-ل`, `ع-ب-د`<br>Rasm: `فٱدخلى فى عبدى` | د-خ-ل فِي ve ع-ب-د Tabula Rasa çekirdeğiyle kuruldu. | 89:30'a pürüzsüz bağlanır. |
| **`89:30`** | `د-خ-ل`, `ج-ن-ن`<br>Rasm: `وٱدخلى جنتى` | د-خ-ل ve ج-ن-ن ('esenlik bahçeme') yasaklı terim olmadan kuruldu. | Sureyi dingin ve aydınlık bir çağrıyla kapatır. Kural 14 ön temizliği: 'bahçeme' -> 'koruma'. v1.1: 'koruma' eşseslilik yanılsaması ('korumak' fiiliyle karışma) -> 'esenlik koruluğuma'. |

---

## 90. Beled Suresi (البلد — `90:1`–`90:20`)
- **Kaynak:** `surahs/090_beled.json` | **Ayet Sayısı:** `20` | **Benzersiz Kök:** `45` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`90:1-10`:** Yerleşim yurdu ile kuşaklar üzerine tanıklık, insanın ağır uğraş içinde var edilişi ve kendisine sunulan iki yüksek yol
- **`90:11-20`:** Sarp yokuşa atılmanın özü: boynu çözmek, açlıkta doyurmak, dirençle dayanmayı ve koruyucu esirgemeyi sıkıca salık vermek; sağ ve sol yönün yoldaşları

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`90:1`** | `ق-س-م`, `ب-ل-د`<br>Rasm: `لا أقسم بهذا ٱلبلد` | ق-س-م IV. bab ve ب-ل-د eksiksiz işlendi. | Kararlı açılış cümlesi. Kural 14 ön temizliği: 'Hayır' (خ-ي-ر) -> 'Yok, öyle değil!'. |
| **`90:2`** | `ح-ل-ل`, `ب-ل-د`<br>Rasm: `وأنت حل بهذا ٱلبلد` | ح-ل-ل ('özgürce oturmaktasın') ve ب-ل-د tam çekirdekleriyle kuruldu. | 90:1'e bağlanan duru açıklama. Kural 14 ön temizliği: 'ki' kaldırıldı. v1.1: ح-ل-ل için ق-ع-د çağrışımlı 'oturmaktayken' -> 'yerleşik iken'. |
| **`90:3`** | `و-ل-د`<br>Rasm: `ووالد وما ولد` | و-ل-د etken ↔ sonuç çifti 112:3 ile tutarlı işlendi. | 90:4 yargısına net geçiş sağlar. v1.1: Fazladan 'onun' zamiri kaldırıldı. |
| **`90:4`** | `خ-ل-ق`, `أ-ن-س`, `ك-ب-د`<br>Rasm: `لقد خلقنا ٱلإنسن فى كبد` | خ-ل-ق, أ-ن-س ve ك-ب-د ('zorlu bir uğraş ve direnç içinde') eksiksiz kuruldu. | Duru ve güçlü Arı Türkçe. v1.1: 90:17 ص-ب-ر 'direnç' Furûk çakışması giderildi; ك-ب-د -> 'ağır, çetin bir uğraş'. |
| **`90:5`** | `ح-س-ب`, `ق-د-ر`, `أ-ح-د`<br>Rasm: `أيحسب أن لن يقدر عليه أحد` | ح-س-ب, ق-د-ر عَلَى ve أ-ح-د eksiksiz işlendi. | Keskin sorgulama ritmi. v1.1: لَنْ gelecek kesin olumsuzlama vurgusu 90:7 لَمْ ile ayrıştırıldı. |
| **`90:6`** | `ق-و-ل`, `ه-ل-ك`, `م-و-ل`, `ل-ب-د`<br>Rasm: `يقول أهلكت مالا لبدا` | ه-ل-ك IV. bab, م-و-ل ve ل-ب-د ('yığın yığın') somut çekirdekleriyle kuruldu. | Canlı böbürlenme aktarımı. v1.1: Çapraz 'harcadım' (خ-ر-ج) -> ه-ل-ك IV. bab 'tüketip bitirdim'. |
| **`90:7`** | `ح-س-ب`, `ر-أ-ي`, `أ-ح-د`<br>Rasm: `أيحسب أن لم يره أحد` | ح-س-ب, ر-أ-ي ve أ-ح-د 90:5 ile paralel kuruldu. | Kısa ve sarsıcı soru. |
| **`90:8`** | `ج-ع-ل`, `ع-ي-ن`<br>Rasm: `ألم نجعل له عينين` | ج-ع-ل ve ع-ي-ن ikili ('iki göz') yalın biçimde işlendi. | 90:9-10 ile akıcı dizi kurar. v1.1: ج-ع-ل için أ-ع-ط-ي 'vermek' yerine 'oluşturup kılmak'. |
| **`90:9`** | `ل-س-ن`, `ش-ف-ه`<br>Rasm: `ولسانا وشفتين` | ل-س-ن ve ش-ف-ه eksiksiz kuruldu. | Kısa, somut donanım sayımı. |
| **`90:10`** | `ه-د-ي`, `ن-ج-د`<br>Rasm: `وهدينه ٱلنجدين` | ه-د-ي ve ن-ج-د ikili ('apaçık seçilen iki yüksek yolu') tam çekirdekleriyle kuruldu. | Özgür iradeyi berraklaştıran Arı Türkçe. v1.1: ه-د-ي için ر-أ-ي 'göstermek' yerine 'kılavuzlayıp yöneltmek'. |
| **`90:11`** | `ق-ح-م`, `ع-ق-ب`<br>Rasm: `فلا ٱقتحم ٱلعقبة` | ق-ح-م VIII. bab ('atılmaya girişmedi') ve ع-ق-ب ('sarp yokuşa') somut çekirdekleriyle kuruldu. | 90:12 sorusuna gerilimle bağlanır. Kural 14 ön temizliği: 'Ne var ki' -> 'Oysa'. v1.1: ٱقْتَحَمَ VIII. bab doğrudan hamle gücü 'göğüs gerip atılmadı'. |
| **`90:12`** | `د-ر-ي`, `ع-ق-ب`<br>Rasm: `وما أدرىك ما ٱلعقبة` | د-ر-ي IV. bab ve ع-ق-ب 90:11 ile birebir ifade birliğinde kuruldu. | Retorik ağırlığı koruyan soru. Kural 14 ön temizliği: 'bildirebilir ki?' -> 'kavratabilir?'. |
| **`90:13`** | `ف-ك-ك`, `ر-ق-ب`<br>Rasm: `فك رقبة` | ف-ك-ك ('çözmektir') ve ر-ق-ب ('bağ altındaki bir boynu') somut özgürleştirme çekirdeğiyle kuruldu. | Açık, somut ve %100 Arı Türkçe. v1.1: Bozuk 'özgürlüğüne çözmek' -> 'çözüp özgürleştirmek'. |
| **`90:14`** | `ط-ع-م`, `ي-و-م`, `س-غ-ب`<br>Rasm: `أو إطعم فى يوم ذى مسغبة` | ط-ع-م IV. bab, ي-و-م ve س-غ-ب ('şiddetli açlık gününde') tam çekirdekleriyle kuruldu. | 90:15-16 nesnelerine akıcı geçiş. Kural 14 ön temizliği: 'yahut' -> 'ya da', 'şiddetli' (ش-د-د) -> 'kıran'. v1.1: س-غ-ب çekirdeğiyle akıcı 'bitkin düşüren bir açlık gününde'. |
| **`90:15`** | `ي-ت-م`, `ق-ر-ب`<br>Rasm: `يتيما ذا مقربة` | ي-ت-م ve ق-ر-ب eksiksiz işlendi. | Sıfır ödünç ve sıfır tamlama çakışması. v1.1: İki ortaç arasına virgül eklenerek okuma netleştirildi. |
| **`90:16`** | `س-ك-ن`, `ت-ر-ب`<br>Rasm: `أو مسكينا ذا متربة` | س-ك-ن ve ت-ر-ب ('yoksulluktan toprağa düşmüş') somut çekirdeğiyle kuruldu. | Güçlü toplumsal sorumluluk imgesi. Kural 14 ön temizliği: 'yahut' -> 'ya da'. v1.1: Çift 'yoksul' tekrarı giderildi; مَتْرَبَة 'toza toprağa düşmüş'. |
| **`90:17`** | `ك-و-ن`, `أ-م-ن`, `و-ص-ي`, `ص-ب-ر`, `ر-ح-م`<br>Rasm: `ثم كان من ٱلذين ءامنوا وتواصوا بٱلصبر وتواصوا بٱلمرحمة` | أ-م-ن, و-ص-ي VI. bab, ص-ب-ر ve ر-ح-م ('koruyucu esirgemeyi' — 'merhamet/şefkat' dışlandı) 103:3 ile %100 tutarlı kuruldu. | Kural 14 tam uyumlu, akıcı ve duru Arı Türkçe. Furûk uyumu (103:3): و-ص-ي 'sıkıca salık verenlerden'. |
| **`90:18`** | `ص-ح-ب`, `ي-م-ن`<br>Rasm: `أولئك أصحب ٱلميمنة` | ص-ح-ب ve ي-م-ن 90:19 Mesânî karşıtıyla dengelendi. | Kısa ve net onay cümlesi. |
| **`90:19`** | `ك-ف-ر`, `أ-ي-ي`, `ص-ح-ب`, `ش-أ-م`<br>Rasm: `وٱلذين كفروا بـايتنا هم أصحب ٱلمشـمة` | ك-ف-ر, أ-ي-ي, ص-ح-ب ve ش-أ-م ↔ 90:18 ي-م-ن Çift Yönlü Mesânî simetrisiyle kuruldu. | 90:18 ile birebir paralel ritim. v1.1: هُمْ tahsis zamiri ('işte onlar') korundu. |
| **`90:20`** | `ن-و-ر`, `و-ص-د`<br>Rasm: `عليهم نار مؤصدة` | عَلَى yönü, ن-و-ر ve و-ص-د 104:8 ile %100 ifade birliğinde kuruldu. | Sureyi keskin uyarı kapanışıyla tamamlar. v1.1: عَلَيْهِمْ öne alınma vurgusu ('Üzerlerine') korundu. |

---

## 91. Şems Suresi (الشمس — `91:1`–`91:15`)
- **Kaynak:** `surahs/091_sems.json` | **Ayet Sayısı:** `15` | **Benzersiz Kök:** `36` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`91:1-10`:** Güneş, ay, gündüz, gece, gök, yeryüzü ve dengeli kurulan benlik tanıklığında arındıranın verime erişi ile bastırıp köreltenin eli boş kalışı
- **`91:11-15`:** Semûd topluluğunun taşkınlıkla yalanlayışı, dişi deveyi kesip devirmesi ve suçlarının kat kat yıkımla üzerlerine çöküşü

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`91:1`** | `ش-م-س`, `ض-ح-و`<br>Rasm: `وٱلشمس وضحىها` | وَـ, ش-م-س ('güneş') ve ض-ح-و ('apaydın kuşluk ışığı') tam çekirdekleriyle kuruldu. | Ritmik ve %100 Arı Türkçe tanıklık açılışı. |
| **`91:2`** | `ق-م-ر`, `ت-ل-و`<br>Rasm: `وٱلقمر إذا تلىها` | ق-م-ر ('ay') ve ت-ل-و ('onun izini sürdüğünde') 98:2 ile kök uyumu korunarak kuruldu. | Kısa ve akıcı tanıklık. v1.1: ت-ل-و ardınca kesintisiz gelme çekirdeği netleştirildi. |
| **`91:3`** | `ن-ه-ر`, `ج-ل-و`<br>Rasm: `وٱلنهار إذا جلىها` | ن-ه-ر ('gündüz') ve ج-ل-و II. bab ('örtüsüz açığa çıkardığında') somut çekirdeğiyle kuruldu. | 91:4 ile tam Mesânî ışık-karanlık simetrisi. |
| **`91:4`** | `ل-ي-ل`, `غ-ش-و`<br>Rasm: `وٱليل إذا يغشىها` | ل-ي-ل ve غ-ش-و ('bürüyüp örttüğünde') 91:3 zıddıyla dengelendi. | Duru ve simetrik Arı Türkçe. |
| **`91:5`** | `س-م-و`, `ب-ن-ي`<br>Rasm: `وٱلسماء وما بنىها` | س-م-و ('gök') ve ب-ن-ي ('sağlamca kurup yükselten') 91:6 ط-ح-و ile dikey-yatay Mesânî kurdu. | Sıfır parantez ve sıfır ödünç sözcük. |
| **`91:6`** | `أ-ر-ض`, `ط-ح-و`<br>Rasm: `وٱلأرض وما طحىها` | أ-ر-ض ve ط-ح-و ('dört bir yana genişletip seren') 91:5 ile kozmik denge kurdu. | 91:5 ile birebir paralel ritim. |
| **`91:7`** | `ن-ف-س`, `س-و-ي`<br>Rasm: `ونفس وما سوىها` | ن-ف-س ('benlik') ve س-و-ي II. bab ('eksiksiz dengeye oturtan') Tabula Rasa çekirdeğiyle kuruldu. | Sıfır yasaklı terim; duru Arı Türkçe. |
| **`91:8`** | `ل-ه-م`, `ف-ج-ر`, `و-ق-ي`<br>Rasm: `فألهمها فجورها وتقوىها` | ل-ه-م IV. bab, ف-ج-ر ↔ و-ق-ي çift yönlü Mesânî zıtlığı eksiksiz işlendi. | 91:9-10 yargısına güçlü köprü kuran Arı Türkçe. v1.1: ف-ج-ر (sınırı yarıp yırtmak) 91:11 ط-غ-ي (taşkınlık) alanından ayrıldı; fazladan 'eğilimini/bilincini' kaldırıldı. Kural 14: Yunanca 'sınır' -> 'ölçü' (82:14/83:7/80:42 uyumu). |
| **`91:9`** | `ف-ل-ح`, `ز-ك-و`<br>Rasm: `قد أفلح من زكىها` | ف-ل-ح IV. bab ('kurtuluşa ermiştir') ve ز-ك-و II. bab ('arındırıp geliştiren') 91:10 Mesânî zıddıyla kuruldu. | Açık, vurucu ve %100 Arı Türkçe. v1.1: ف-ل-ح (verime ermek, 91:10 خ-ي-ب zıddı) ve 91:10 simetrisi güçlendirildi. |
| **`91:10`** | `خ-ي-ب`, `د-س-و`<br>Rasm: `وقد خاب من دسىها` | خ-ي-ب ↔ ف-ل-ح ve د-س-و ↔ ز-ك-و ikili Mesânî simetrisi eksiksiz işlendi. | 91:9 ile birebir ritmik kapanış. |
| **`91:11`** | `ك-ذ-ب`, `ط-غ-ي`<br>Rasm: `كذبت ثمود بطغوىها` | ك-ذ-ب, ثَمُود ve ط-غ-ي ('azgın taşkınlığı yüzünden') tam çekirdekleriyle kuruldu. | Duru anlatım girişi; sıfır parantez. v1.1: Fazladan 'topluluğu' ve 'gerçeği' kaldırıldı. |
| **`91:12`** | `ب-ع-ث`, `ش-ق-و`<br>Rasm: `إذ ٱنبعث أشقىها` | ب-ع-ث VII. bab ('yerinden fırladığında') ve ش-ق-و ('en zorba ve yıkıcı olanı') tam çekirdekleriyle işlendi. | 91:11'e kesintisiz bağlanan zaman cümlesi. v1.1: Farsça 'zorba' dışlandı; ش-ق-و 92:15 ile birebir birleştirildi. |
| **`91:13`** | `ق-و-ل`, `ر-س-ل`, `أ-ل-ه`, `ن-و-ق`, `س-ق-ي`<br>Rasm: `فقال لهم رسول ٱلله ناقة ٱلله وسقيها` | ق-و-ل, ر-س-ل, أ-ل-ه, ن-و-ق ('dişi devesine') ve س-ق-ي ('su içme payına') tahzîr uyarısıyla eksiksiz işlendi. | Çapraz kök 'hak' olmadan canlı uyarı cümlesi. v1.1: فَـ anlık sonuç edatı ('Bunun üzerine') geri kazandırıldı. |
| **`91:14`** | `ك-ذ-ب`, `ع-ق-ر`, `د-م-د-م`, `ر-ب-ب`, `ذ-ن-ب`, `س-و-ي`<br>Rasm: `فكذبوه فعقروها فدمدم عليهم ربهم بذنبهم فسوىها` | ك-ذ-ب, ع-ق-ر, د-م-د-م, ر-ب-ب, ذ-ن-ب ve س-و-ي II. bab tam fiziksel çekirdekleriyle kuruldu. | Uzun olayı duru ve akıcı Türkçe ile aktaran temiz cümle. v1.1: Fazladan 'yurtlarını' kaldırıldı; 91:7 س-و-ي kök yankısı ('dümdüz edip') korundu. |
| **`91:15`** | `خ-و-ف`, `ع-ق-ب`<br>Rasm: `ولا يخاف عقبها` | خ-و-ف ('çekinip korkmaz') ve ع-ق-ب ('bunun ardındaki sonuçtan') eksiksiz kuruldu. | Sureyi vakur ve kesin bir cümleyle kapatır. |

---

## 92. Leyl Suresi (الليل — `92:1`–`92:21`)
- **Kaynak:** `surahs/092_leyl.json` | **Ayet Sayısı:** `21` | **Benzersiz Kök:** `41` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`92:1-11`:** Gece-gündüz ve eşli yaratılış üzerine tanıklık; paylaşarak arınanla cimrilik edip kendini yeterli sayanın Mesânî yolu
- **`92:12-21`:** Kılavuz yolun Rabbe aitliği, yalazlanan ateş uyarısı ve yalnızca en yücenin yüzünü arayarak veren sakınanın gönül doygunluğu

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`92:1`** | `ل-ي-ل`, `غ-ش-و`<br>Rasm: `وٱليل إذا يغشى` | ل-ي-ل ve غ-ش-و 91:4 ile %100 tutarlı kuruldu. | Akıcı tanıklık girişi. |
| **`92:2`** | `ن-ه-ر`, `ج-ل-و`<br>Rasm: `وٱلنهار إذا تجلى` | ن-ه-ر ve ج-ل-و V. bab 92:1 Mesânî karşıtıyla kuruldu. | 92:1 ile tam simetrik ritim. |
| **`92:3`** | `خ-ل-ق`, `ذ-ك-ر`, `أ-ن-ث`<br>Rasm: `وما خلق ٱلذكر وٱلأنثى` | خ-ل-ق, ذ-ك-ر ve أ-ن-ث tam çekirdekleriyle kuruldu. | Duru ve yalın Arı Türkçe. |
| **`92:4`** | `س-ع-ي`, `ش-ت-ت`<br>Rasm: `إن سعيكم لشتى` | س-ع-ي ('koşuşturup harcadığınız çabalar') ve ش-ت-ت ('ayrı ayrıdır') 99:6 ile uyumlu kuruldu. | 92:5-10 ikili ayrımına net zemin hazırlar. Kural 14: Çapraz 'harcadığınız' (خ-ر-ج) -> 'verdiğiniz'. v1.1: Çapraz 'harcadığınız' (خ-ر-ج) ve düşen iyelik eki düzeltildi. |
| **`92:5`** | `ع-ط-و`, `و-ق-ي`<br>Rasm: `فأما من أعطى وٱتقى` | ع-ط-و IV. bab ve و-ق-ي VIII. bab 92:8 Mesânî çiftiyle dengelendi. | 92:6-7'ye akıcı bağlanan koşul. |
| **`92:6`** | `ص-د-ق`, `ح-س-ن`<br>Rasm: `وصدق بٱلحسنى` | ص-د-ق II. bab ve ح-س-ن 92:9 Mesânî zıddıyla birebir kuruldu. | Kısa ve duru Arı Türkçe. |
| **`92:7`** | `ي-س-ر`<br>Rasm: `فسنيسره لليسرى` | ي-س-ر ikilemesi ('en kolay olana açıp kolaylaştıracağız') 92:10 ile tam Mesânî kurdu. | Akıcı ve yalın kapanış. v1.1: Türkçe nesne akıcılığı ('onun yolunu') ve 92:10 ironik simetrisi kuruldu. |
| **`92:8`** | `ب-خ-ل`, `غ-ن-ي`<br>Rasm: `وأما من بخل وٱستغنى` | ب-خ-ل ve غ-ن-ي X. bab 92:5 ve 96:7 ile %100 tutarlı kuruldu. | 92:5 ile birebir paralel ritim. Akıcılık uyumu (96:7): 'kendini kendi kendine' -> 'kendini tek başına yeterli'. Kural 14: Ödünç 'cimrilik' -> Arı Türkçe 'eli sıkılık' (81:24 uyumu). |
| **`92:9`** | `ك-ذ-ب`, `ح-س-ن`<br>Rasm: `وكذب بٱلحسنى` | ك-ذ-ب II. bab ↔ 92:6 ص-د-ق II. bab tam zıtlığı korundu. | Kısa ve keskin Arı Türkçe. |
| **`92:10`** | `ي-س-ر`, `ع-س-ر`<br>Rasm: `فسنيسره للعسرى` | ي-س-ر II. bab + ع-س-ر ('en çetin olana') 92:7 ile birebir ironik Mesânî kurdu. | 92:7 ile simetrik ritim. v1.1: 92:7 ile birebir ironik paralellik kuruldu; fazladan 'doğru/sürükleyeceğiz' kaldırıldı. |
| **`92:11`** | `غ-ن-ي`, `م-و-ل`, `ر-د-ي`<br>Rasm: `وما يغنى عنه ماله إذا تردى` | غ-ن-ي IV. bab, م-و-ل ve ر-د-ي V. bab ('uçuruma tepeüstü yuvarlandığında') tam çekirdekleriyle kuruldu. | 111:2 ile %100 ifade birliği; sıfır Farsça 'hiç'. v1.1: Bozuk 'ona bir işe' -> 111:2 غ-ن-ي عَنْ uyumu ('yıkımı ondan savuşturmaya yetmeyecektir'). |
| **`92:12`** | `ه-د-ي`<br>Rasm: `إن علينا للهدى` | عَلَى vektörü ve ه-د-ي ('kılavuz yolu göstermek') döngüsel 'hidayet' olmadan kuruldu. | Duru ve kararlı Arı Türkçe. Kural 15 uyumu (96:11): هُدَى -> 'kılavuz yol'. v1.1: ٱلْهُدَىٰ belirliliği ve öne alınmış عَلَيْنَا vurgusu korundu. |
| **`92:13`** | `أ-خ-ر`, `أ-و-ل`<br>Rasm: `وإن لنا للءاخرة وٱلأولى` | لِـ tahsisi ve أ-خ-ر ↔ أ-و-ل ('sonraki yaşam da ilk yaşam da') döngüsel terim olmadan kuruldu. | Net ve dengeli simetri. v1.1: Fazladan 'yaşam' kaldırıldı; 93:4 ile birebir birlik. |
| **`92:14`** | `ن-ذ-ر`, `ن-و-ر`, `ل-ظ-ي`<br>Rasm: `فأنذرتكم نارا تلظى` | ن-ذ-ر IV. bab, ن-و-ر ve ل-ظ-ي V. bab ('harlanıp yükselen') fiziksel çekirdeğiyle kuruldu. | Sarsıcı uyarı cümlesi; %100 Arı Türkçe. v1.1: Çapraz 'harlanıp' (ح-ر-ر) -> Arı Türkçe 'yalazlanıp'. |
| **`92:15`** | `ص-ل-ي`, `ش-ق-و`<br>Rasm: `لا يصلىها إلا ٱلأشقى` | ص-ل-ي ve ش-ق-و üstünlüğü 92:17 Mesânî karşıtıyla kuruldu. | 92:16'ya akıcı bağlanan hüküm. v1.1: Farsça 'bahtsız' ve ط-غ-ي 'azgın' temizlendi; 91:12 ش-ق-و birliği kuruldu. |
| **`92:16`** | `ك-ذ-ب`, `و-ل-ي`<br>Rasm: `ٱلذى كذب وتولى` | ك-ذ-ب II. bab ve و-ل-ي V. bab 96:13 ile %100 birebir kuruldu. | Yalın ve net tanım. |
| **`92:17`** | `ج-ن-ب`, `و-ق-ي`<br>Rasm: `وسيجنبها ٱلأتقى` | ج-ن-ب II. bab edilgen ve و-ق-ي üstünlüğü 92:15 ile tam Mesânî zıtlığında kuruldu. | 92:18-21'e akıcı bağlanan duru Türkçe. |
| **`92:18`** | `أ-ت-ي`, `م-و-ل`, `ز-ك-و`<br>Rasm: `ٱلذى يؤتى ماله يتزكى` | أ-ت-ي IV. bab, م-و-ل ve ز-ك-و V. bab ('arınmak için') tam çekirdekleriyle kuruldu. | Kısa ve berrak niteleme. v1.1: ز-ك-و ('arınıp gelişmek') tamamlandı; مَالَهُۥ ('varlığını') düz nesne korundu. |
| **`92:19`** | `أ-ح-د`, `ع-ن-د`, `ن-ع-م`, `ج-ز-ي`<br>Rasm: `وما لأحد عنده من نعمة تجزى` | أ-ح-د, ن-ع-م ve ج-ز-ي edilgen tam çekirdekleriyle kuruldu; Farsça 'hiç' dışlandı. | İlk okuyuşta sıfır yanılsama; %100 Arı Türkçe. v1.1: عِندَهُۥ ('katında'), ج-ز-ي ('denk karşılığı') ve fazladan 'bile' temizliği. |
| **`92:20`** | `ب-غ-ي`, `و-ج-ه`, `ر-ب-ب`, `ع-ل-و`<br>Rasm: `إلا ٱبتغاء وجه ربه ٱلأعلى` | ب-غ-ي VIII. bab, و-ج-ه, ر-ب-ب ve ع-ل-و eksiksiz işlendi. | İçtenlik amacını berrak biçimde kurar. v1.1: Fazladan 'varlığın' kaldırıldı; وَجْهِ ('yüzünü') korundu. |
| **`92:21`** | `ر-ض-و`<br>Rasm: `ولسوف يرضى` | سَوْفَ ve ر-ض-و ('gönül gönül doygunluğuluğuna erecektir') 101:7 ve 98:8 ile uyumlu kuruldu. | Sureyi dingin ve güçlü müjdeyle kapatır. Kural 14 ön temizliği: 'Elbette' -> 'Kesinkes', 'hoşnutluğuna' -> 'doygunluğuna'. v1.1: وَلَسَوْفَ akışı 93:5 ile uyumlu kılındı. |

---

## 93. Duhâ Suresi (الضحى — `93:1`–`93:11`)
- **Kaynak:** `surahs/093_duha.json` | **Ayet Sayısı:** `11` | **Benzersiz Kök:** `23` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`93:1-5`:** Kuşluk aydınlığı ve dingin gece üzerine tanıklık; Rabbin bırakmadığı müjdesi ve gönül doygunluğu
- **`93:6-11`:** Üçlü koruma-yöneltme-yeterlik anımsatması ve karşılığında dayanaksızı koruyup iyiliği anlatma buyruğu

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`93:1`** | `ض-ح-و`<br>Rasm: `وٱلضحى` | وَـ ve ض-ح-و 91:1 ile tutarlı kuruldu. | Aydınlık ve yalın açılış. |
| **`93:2`** | `ل-ي-ل`, `س-ج-و`<br>Rasm: `وٱليل إذا سجى` | ل-ي-ل ve س-ج-و ('durgunlaşıp örtündüğünde') 93:1 hareketli aydınlık karşıtıyla kuruldu. | Dingin ve dengeli Arı Türkçe. v1.1: سَجَىٰ etken çatısı ('örttüğünde') korundu. |
| **`93:3`** | `و-د-ع`, `ر-ب-ب`, `ق-ل-ي`<br>Rasm: `ما ودعك ربك وما قلى` | و-د-ع II. bab, ر-ب-ب ve ق-ل-ي ('darılıp sırt da çevirmedi') tam çekirdekleriyle kuruldu. | Sıcak, güven verici ve %100 Arı Türkçe. v1.1: Çapraz 'terk' (ت-ر-ك) ve و-ل-ي 'sırt çevirmek' dışlandı -> و-د-ع / ق-ل-ي. |
| **`93:4`** | `أ-خ-ر`, `خ-ي-ر`, `أ-و-ل`<br>Rasm: `وللءاخرة خير لك من ٱلأولى` | أ-خ-ر ↔ أ-و-ل ve خ-ي-ر önceki surelerle %100 tutarlı kuruldu. | Duru karşılaştırma; sıfır parantez. v1.1: Fazladan 'dönem' kaldırıldı; 92:13 ile birebir birlik. |
| **`93:5`** | `ع-ط-و`, `ر-ب-ب`, `ر-ض-و`<br>Rasm: `ولسوف يعطيك ربك فترضى` | ع-ط-و IV. bab, ر-ب-ب ve ر-ض-و eksiksiz işlendi. | Akıcı ve umut dolu Arı Türkçe. Kural 14 ön temizliği: 'hoşnutluğuna' -> 'doygunluğuna'. v1.1: لَسَوْفَ kesinliği ('kesinkes') korundu; fazladan 'bolca' kaldırıldı. |
| **`93:6`** | `و-ج-د`, `ي-ت-م`, `أ-و-ي`<br>Rasm: `ألم يجدك يتيما فـاوى` | و-ج-د, ي-ت-م ve أ-و-ي IV. bab 93:9 ile yapısal çift oluşturacak biçimde kuruldu. | Duru soru ritmi; %100 Arı Türkçe. v1.1: 93:7-8 ile birebir üçlü ritim için ek 'O' kaldırıldı. |
| **`93:7`** | `و-ج-د`, `ض-ل-ل`, `ه-د-ي`<br>Rasm: `ووجدك ضالا فهدى` | ض-ل-ل ↔ ه-د-ي Çift Yönlü Mesânî simetrisi eksiksiz korundu. | 93:6 ile tam paralel ritim. Kural 15 uyumu (96:11): هَدَى -> 'kılavuz yola yöneltmedi mi'. v1.1: Ayette olmayan 'bir arayış içinde' tefsir eklentisi kaldırıldı. |
| **`93:8`** | `و-ج-د`, `ع-ي-ل`, `غ-ن-ي`<br>Rasm: `ووجدك عائلا فأغنى` | ع-ي-ل ↔ غ-ن-ي IV. bab Mesânî çifti ve 93:10-11 bağlantısı eksiksiz kuruldu. | Üçlü hatırlatmayı dengeli tamamlar. v1.1: أَغْنَىٰ olumlu yeterliği 92:8 ٱسْتَغْنَىٰ kibrinden ayrıldı. |
| **`93:9`** | `ي-ت-م`, `ق-ه-ر`<br>Rasm: `فأما ٱليتيم فلا تقهر` | ي-ت-م 93:6 ile birebir; ق-ه-ر ('ezerek boyun eğdirme') tam çekirdeğiyle kuruldu. | Orijinal öne alış vurgusu korundu; %100 Arı Türkçe. v1.1: 'çocuğu ... boyun eğdirme' hal eki çakışması ve ع-ب-د karışması giderildi -> ق-ه-ر 'ezip sindirme'. |
| **`93:10`** | `س-أ-ل`, `ن-ه-ر`<br>Rasm: `وأما ٱلسائل فلا تنهر` | س-أ-ل ('yardım ya da bilgi isteyeni') ve ن-ه-ر ('azarlayıp kovma') eksiksiz işlendi. | 93:9 ile birebir paralel buyruk. v1.1: Farsça 'azarlayıp' ve fazladan 'yardım ya da bilgi' tefsiri kaldırıldı. |
| **`93:11`** | `ن-ع-م`, `ر-ب-ب`, `ح-د-ث`<br>Rasm: `وأما بنعمة ربك فحدث` | ن-ع-م, ر-ب-ب ve ح-د-ث II. bab ('anlatıp dur') tam çekirdekleriyle kuruldu. | Sureyi paylaşımcı bir sorumlulukla kapatan Arı Türkçe. |

---

## 94. İnşirâh Suresi (الشرح — `94:1`–`94:8`)
- **Kaynak:** `surahs/094_insirah.json` | **Ayet Sayısı:** `8` | **Benzersiz Kök:** `14` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`94:1-4`:** Göğsün genişletilip ferahlatılması, sırtı büken ağır yükün indirilmesi ve anılışın yükseltilmesi
- **`94:5-8`:** Her zorlukla birlikte kolaylığın ikili kesin yasası ve bir işten boşalındığında yeni emeğe dikilip yalnız Rabbe yönelme buyruğu

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`94:1`** | `ش-ر-ح`, `ص-د-ر`<br>Rasm: `ألم نشرح لك صدرك` | ش-ر-ح ve ص-د-ر fiziksel çekirdekleriyle kuruldu. | Sıcak ve açık soru ritmi; %100 Arı Türkçe. |
| **`94:2`** | `و-ض-ع`, `و-ز-ر`<br>Rasm: `ووضعنا عنك وزرك` | و-ض-ع, عَنْ ve و-ز-ر ('ağır yükünü') eksiksiz işlendi. | 94:3'e akıcı bağlanan soru. v1.1: و-ض-ع (indirip bırakmak) 94:4 ر-ف-ع (yükseltmek) dikey karşıtlığına oturtuldu. |
| **`94:3`** | `ن-ق-ض`, `ظ-ه-ر`<br>Rasm: `ٱلذى أنقض ظهرك` | ن-ق-ض IV. bab ('büküp çatırdadan') ve ظ-ه-ر ('sırtını') somut çekirdeğiyle kuruldu. | Güçlü ve somut Arı Türkçe. v1.1: Yazım hatası ('çatırdadan' -> 'çatırdatan') düzeltildi. |
| **`94:4`** | `ر-ف-ع`, `ذ-ك-ر`<br>Rasm: `ورفعنا لك ذكرك` | ر-ف-ع ('yüceltip yükseltmedik mi') ve ذ-ك-ر ('anılışını') eksiksiz kuruldu. | 94:1-4 dörtlü soru dizisini dengeli tamamlar. v1.1: ع-ل-و alanından eklenen 'yüceltip' kaldırıldı; ر-ف-ع yalın korundu. |
| **`94:5`** | `ع-س-ر`, `ي-س-ر`<br>Rasm: `فإن مع ٱلعسر يسرا` | مَعَ birliktelik vektörü ve ع-س-ر (marife) ↔ ي-س-ر (nekre) inceliği eksiksiz işlendi. | Ayetin meşhur ritmini koruyan yalın Arı Türkçe. v1.1: Farsça 'zorluk' -> 92:10 ع-س-ر uyumu ('çetinlik'). |
| **`94:6`** | `ع-س-ر`, `ي-س-ر`<br>Rasm: `إن مع ٱلعسر يسرا` | 94:5 ile birebir ifade ve anlam tutarlılığı korundu. | Sarsılmaz güven veren duru yineleme. v1.1: Farsça 'zorluk' -> 'çetinlik'. |
| **`94:7`** | `ف-ر-غ`, `ن-ص-ب`<br>Rasm: `فإذا فرغت فٱنصب` | ف-ر-غ ('bir işi bitirip boşaldığında') ve ن-ص-ب ('dimdik kalkıp yeni emeğe koyul') tam çekirdekleriyle kuruldu. | 94:8'e dinç biçimde bağlanan buyruk. v1.1: Fazladan 'yeni' kaldırıldı; ن-ص-ب yorucu emek çekirdeği güçlendirildi. |
| **`94:8`** | `ر-ب-ب`, `ر-غ-ب`<br>Rasm: `وإلى ربك فٱرغب` | إِلَىٰ yön vektörü, ر-ب-ب ve ر-غ-ب ('gönülden yönel') tam çekirdekleriyle kuruldu. | Kural 13 uyarınca orijinal devrik tahsis yapısı korundu; %100 Arı Türkçe. v1.1: ر-غ-ب إِلَىٰ istek vurgusu ('gönülden istekle yönel') tamamlandı. |

---

## 95. Tîn Suresi (التين — `95:1`–`95:8`)
- **Kaynak:** `surahs/095_tin.json` | **Ayet Sayısı:** `8` | **Benzersiz Kök:** `22` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`95:1-6`:** İncir, zeytin, Sînîn dağı ve güvenli yurdun tanıklığında insanın en güzel kıvamda var edilişi, düşüşü ve güvene erip onarıcı işler yapanların kurtuluşu
- **`95:7-8`:** Eksiksiz karşılık yasasını yalanlamanın temelsizliği ve Allah'ın en yetkin yargı verici oluşu

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`95:1`** | `ت-ي-ن`, `ز-ي-ت`<br>Rasm: `وٱلتين وٱلزيتون` | وَـ ant vektörü, ت-ي-ن ('incir') ve ز-ي-ت ('zeytin') yalın somut adlarıyla kuruldu. | Duru, canlı ve %100 Arı Türkçe açılış. |
| **`95:2`** | `ط-و-ر`<br>Rasm: `وطور سينين` | ط-و-ر ('dağı') ve سِينِينَ coğrafî çıpası eksiksiz işlendi. | Kısa ve net tanıklık akışı. |
| **`95:3`** | `ب-ل-د`, `أ-م-ن`<br>Rasm: `وهذا ٱلبلد ٱلأمين` | ب-ل-د ('yerleşim yurdu') ve أ-م-ن ('güvenli') tam çekirdekleriyle kuruldu. | 95:1-3 tanıklık üçlemesini dengeli kapatan Arı Türkçe. |
| **`95:4`** | `خ-ل-ق`, `أ-ن-س`, `ح-س-ن`, `ق-و-م`<br>Rasm: `لقد خلقنا ٱلإنسن فى أحسن تقويم` | خ-ل-ق ('ölçüyle var ettik'), أ-ن-س ('insanı'), ح-س-ن ('en güzel') ve ق-و-م II. bab ('düzgün biçimde') eksiksiz kuruldu. | Sıfır ödünç sözcük ve sıfır tamlama çakışması. Akıcılık revizyonu (v1.1): 'en güzel ve düzgün' -> 'en güzel, düzgün'. |
| **`95:5`** | `ر-د-د`, `س-ف-ل`<br>Rasm: `ثم رددنه أسفل سفلين` | ثُمَّ, ر-د-د ('döndürdük') ve س-ف-ل ikilemesi ('en alt tabana düşenlerin en aşağısına') 95:4 Mesânî karşıtıyla dengelendi. | 95:6 istisnasına akıcı bağlanan duru Türkçe. Kural 15 revizyonu (v1.1): Çift üstünlük yığılması ('en alt... en aşağısına') kaldırıldı. |
| **`95:6`** | `أ-م-ن`, `ع-م-ل`, `ص-ل-ح`, `أ-ج-ر`, `غ-ي-ر`, `م-ن-ن`<br>Rasm: `إلا ٱلذين ءامنوا وعملوا ٱلصلحت فلهم أجر غير ممنون` | أ-م-ن + ع-م-ل + ص-ل-ح 103:3 ile birebir kuruldu; أ-ج-ر ('emek karşılığı') ve غ-ي-ر + م-ن-ن ('kesintiye uğramayan') tam işlendi. | Yasaklı 'mümin/sevap' olmadan akıcı Arı Türkçe. |
| **`95:7`** | `ك-ذ-ب`, `ب-ع-د`, `د-ي-ن`<br>Rasm: `فما يكذبك بعد بٱلدين` | ك-ذ-ب II. bab ve د-ي-ن ('eksiksiz karşılık yasasını') önceki surelerle tam tutarlı işlendi. | Güçlü ve açık soru düzeni; %100 Arı Türkçe. |
| **`95:8`** | `ل-ي-س`, `أ-ل-ه`, `ح-ك-م`<br>Rasm: `أليس ٱلله بأحكم ٱلحكمين` | ح-ك-م üstünlük yapısı ('ölçülü yargı verenlerin en yetkini') Arapça 'hâkim' olmadan kuruldu. | Sureyi güçlü onay sorusuyla kapatan duru Arı Türkçe. |

---

## 96. Alak Suresi (العلق — `96:1`–`96:19`)
- **Kaynak:** `surahs/096_alak.json` | **Ayet Sayısı:** `19` | **Benzersiz Kök:** `32` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`96:1-5`:** Ölçüyle var eden ve kalemle öğretenin adıyla okuma buyruğu
- **`96:6-14`:** Kendini yeterli görüp taşkınlaşan insanın yöneliş bağı kuranı engellemesi ve dönüşün kesinliği
- **`96:15-19`:** Yalancı zorbanın alın perçeminden yakalanma uyarısı ile ona uymayıp saygıyla eğilerek yaklaşma buyruğu

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`96:1`** | `ق-ر-أ`, `س-م-و`, `ر-ب-ب`, `خ-ل-ق`<br>Rasm: `ٱقرأ بٱسم ربك ٱلذى خلق` | ق-ر-أ, س-م-و, ر-ب-ب ve خ-ل-ق tam çekirdekleriyle kuruldu. | Vurucu buyruk tonu; sıfır parantez. Kural 15 revizyonu (v1.1): 'olgunlaştıranın, var edenin' çift tamlayan ayrışması tek özneye bağlandı. |
| **`96:2`** | `خ-ل-ق`, `أ-ن-س`, `ع-ل-ق`<br>Rasm: `خلق ٱلإنسن من علق` | خ-ل-ق, أ-ن-س ve ع-ل-ق ('sıkıca tutunup asılan bir özden') somut biyolojik çekirdekle kuruldu. | Duru ve somut Arı Türkçe. |
| **`96:3`** | `ق-ر-أ`, `ر-ب-ب`, `ك-ر-م`<br>Rasm: `ٱقرأ وربك ٱلأكرم` | ك-ر-م üstünlük kalıbı ('onur ve cömertliği en yüce olandır') Arapça 'kerim' olmadan işlendi. | 96:4-5'e akıcı bağlanan duru Türkçe. Kural 14 revizyonu (v1.1): Fransızca 'onur' ve Farsça 'cömert' -> 'değeri ve eli açıklığı'. |
| **`96:4`** | `ع-ل-م`, `ق-ل-م`<br>Rasm: `ٱلذى علم بٱلقلم` | ع-ل-م II. bab ('öğreten') ve ق-ل-م ('yazı kalemiyle') eksiksiz kuruldu. | Yalın ve doğrudan ortaç akışı. Kural 14 revizyonu (v1.1): Arapça 'kalem' -> Arı Türkçe 'yazı kamışı'. |
| **`96:5`** | `ع-ل-م`, `أ-ن-س`<br>Rasm: `علم ٱلإنسن ما لم يعلم` | ع-ل-م II. bab ↔ I. bab ayrımı birebir korundu. | Kısa ve etkili kapanış. |
| **`96:6`** | `أ-ن-س`, `ط-غ-ي`<br>Rasm: `كلا إن ٱلإنسن ليطغى` | كَلَّا ve ط-غ-ي ('ölçüyü aşıp taşkınlık eder') tam çekirdekleriyle işlendi. | Sert kırılma vurgusu korundu; %100 Arı Türkçe. Kural 14 revizyonu (v1.1): 'Hayır!' -> 'Yok, öyle değil!'. |
| **`96:7`** | `ر-أ-ي`, `غ-ن-ي`<br>Rasm: `أن رءاه ٱستغنى` | ر-أ-ي ve غ-ن-ي X. bab ('kendi kendine yetiyor') %100 Arı Türkçeyle kuruldu. | 96:6'ya doğal bağlanan gerekçe cümlesi. Kural 15 revizyonu (v1.1): Üçlü 'kendi' tekrarı temizlendi. |
| **`96:8`** | `ر-ب-ب`, `ر-ج-ع`<br>Rasm: `إن إلى ربك ٱلرجعى` | إِلَىٰ yön vektörü, ر-ب-ب ve ر-ج-ع ('kesin dönüş') tam çekirdekleriyle kuruldu. | Kural 13 uyarınca orijinal devrik tahsis yapısı ('... olgunlaştıranadır kesin dönüş.') korundu. |
| **`96:9`** | `ر-أ-ي`, `ن-ه-ي`<br>Rasm: `أرءيت ٱلذى ينهى` | ر-أ-ي ve ن-ه-ي ('engel olanı') eksiksiz işlendi. | 96:10'a akıcı bağlanan soru. Sözdizimi revizyonu (v1.1): 96:9-10 yüklem bağı akıcılaştırıldı. |
| **`96:10`** | `ع-ب-د`, `ص-ل-و`<br>Rasm: `عبدا إذا صلى` | ع-ب-د ve ص-ل-و Tabula Rasa çekirdekleriyle kuruldu; 96:13 تَوَلَّىٰ ile Mesânî karşıtlığı gözetildi. | Doğal soru akışı; sıfır parantez. Sözdizimi/Glossary revizyonu (v1.1): عَبْدًا için 'gönülden' ve صَلَّىٰ için 'yüzünü dönüp yöneliş bağı' sabitlendi. |
| **`96:11`** | `ر-أ-ي`, `ك-و-ن`, `ه-د-ي`<br>Rasm: `أرءيت إن كان على ٱلهدى` | ه-د-ي ('doğru yöneliş') ve عَلَى vektörü döngüsel terim olmadan kuruldu. | 96:12'ye bağlanan akıcı varsayım sorusu. Kural 15 revizyonu (v1.1): Fazladan 'doğru' sıfatı kaldırıldı; هُدًى -> 'kılavuz yol'. |
| **`96:12`** | `أ-م-ر`, `و-ق-ي`<br>Rasm: `أو أمر بٱلتقوى` | أ-م-ر ('buyuruyorsa') ve و-ق-ي ('kendini koruyup sakınmayı') Tabula Rasa çekirdeğiyle kuruldu. | Duru ve yalın Arı Türkçe. Kural 14 revizyonu (v1.1): Farsça 'yahut' -> 'ya da'. |
| **`96:13`** | `ر-أ-ي`, `ك-ذ-ب`, `و-ل-ي`<br>Rasm: `أرءيت إن كذب وتولى` | ك-ذ-ب II. bab ve و-ل-ي V. bab ('sırt çevirmişse' ↔ 96:10 'yönelip bağ kurduğu') Çift Yönlü Mesânî simetrisiyle kuruldu. | Soru üçlemesini netleştiren akıcı Türkçe. Kural 15 revizyonu (v1.1): Fazladan açıklayıcı 'o engelleyen' -> yalın 'öteki'. |
| **`96:14`** | `ع-ل-م`, `أ-ل-ه`, `ر-أ-ي`<br>Rasm: `ألم يعلم بأن ٱلله يرى` | ع-ل-م, أ-ل-ه ve ر-أ-ي Kural 15 uyarınca sıfır ek sıfatla kuruldu. | Keskin ve kısa kapanış sorusu. |
| **`96:15`** | `ن-ه-ي`, `س-ف-ع`, `ن-ص-ي`<br>Rasm: `كلا لئن لم ينته لنسفعا بٱلناصية` | ن-ه-ي VIII. bab, س-ف-ع pekiştirmeli ('yakalayıp sertçe sürükleyeceğiz') ve ن-ص-ي ('alın perçeminden') fiziksel çekirdekleriyle kuruldu. | Yüksek gerilimli vurucu Arı Türkçe. Kural 14 revizyonu (v1.1): 'Hayır!', 'Eğer' ve Farsça 'perçem' kaldırıldı -> 'alın tutamından'. |
| **`96:16`** | `ن-ص-ي`, `ك-ذ-ب`, `خ-ط-أ`<br>Rasm: `ناصية كذبة خاطئة` | ن-ص-ي, ك-ذ-ب ve خ-ط-أ ('bile bile yanılgıya sapan') eksiksiz işlendi. | 96:15'i pekiştiren keskin niteleme. Kural 14/Furûk revizyonu (v1.1): 'perçem' -> 'alın tutamı'; ض-ل-ل çağrışımlı 'sapan' -> خ-ط-أ 'yanlışa düşen'. |
| **`96:17`** | `د-ع-و`, `ن-د-و`<br>Rasm: `فليدع ناديه` | د-ع-و ve ن-د-و ('kendi topluluğunu') somut çekirdekle kuruldu. | Meydan okuyan kararlı ton. |
| **`96:18`** | `د-ع-و`, `ز-ب-ن`<br>Rasm: `سندع ٱلزبانية` | د-ع-و ve ز-ب-ن ('şiddetle itip süren görevlileri') mitolojiye düşmeden kuruldu. | 96:17 ile birebir karşılıklı ritim. Kural 14 revizyonu (v1.1): 'şiddetle' (ش-د-د çapraz kökü) -> 'sertçe'. |
| **`96:19`** | `ط-و-ع`, `س-ج-د`, `ق-ر-ب`<br>Rasm: `كلا لا تطعه وٱسجد وٱقترب` | ط-و-ع IV. bab, س-ج-د ('saygıyla eğilip baş koy') ve ق-ر-ب VIII. bab ('yaklaş') tam çekirdekleriyle kuruldu. | Sureyi kararlı üç buyrukla kapatan duru Arı Türkçe. Kural 14/15 revizyonu (v1.1): 'Hayır!' temizlendi; س-ج-د için 'saygıyla baş eğip yere kapan'. |

---

## 97. Kadir Suresi (القدر — `97:1`–`97:5`)
- **Kaynak:** `surahs/097_kadir.json` | **Ayet Sayısı:** `5` | **Benzersiz Kök:** `16` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`97:1-5`:** Ölçü ve değer gecesinin indiriliş anlamı, bin aydan üstünlüğü, görevli elçiler ile vahiy soluğunun inişi ve tan ağarana dek süren esenlik

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`97:1`** | `ن-ز-ل`, `ل-ي-ل`, `ق-د-ر`<br>Rasm: `إنا أنزلنه فى ليلة ٱلقدر` | ن-ز-ل IV. bab, ل-ي-ل ve ق-د-ر ('ölçü ve değer gecesinde') tam çekirdekleriyle kuruldu. | Duru ve akıcı Arı Türkçe; sıfır parantez. |
| **`97:2`** | `د-ر-ي`, `ل-ي-ل`, `ق-د-ر`<br>Rasm: `وما أدرىك ما ليلة ٱلقدر` | د-ر-ي IV. bab ve ق-د-ر 97:1 ile birebir ifade birliğinde kuruldu. | Retorik ağırlığı koruyan soru ritmi. Kural 14 revizyonu (v1.1): 'ki' kaldırıldı, 'kavratabilir' ile birlik sağlandı. |
| **`97:3`** | `ل-ي-ل`, `ق-د-ر`, `خ-ي-ر`, `أ-ل-ف`, `ش-ه-ر`<br>Rasm: `ليلة ٱلقدر خير من ألف شهر` | خ-ي-ر ('yararlı ve üstün'), أ-ل-ف ('bin') ve ش-ه-ر ('aydan') eksiksiz işlendi. | Açık karşılaştırma; %100 Arı Türkçe. |
| **`97:4`** | `ن-ز-ل`, `م-ل-ك`, `ر-و-ح`, `أ-ذ-ن`, `ر-ب-ب`, `ك-ل-ل`, `أ-م-ر`<br>Rasm: `تنزل ٱلملئكة وٱلروح فيها بإذن ربهم من كل أمر` | ن-ز-ل V. bab, *l-ʾ-k ('görevli elçiler'), ر-و-ح ('diriltici vahiy soluğu'), أ-ذ-ن ('onayıyla') ve أ-م-ر ('buyruklar') yasaklı terimler olmadan kuruldu. | Akıcı ve görkemli Arı Türkçe; sıfır parantez ve sıfır tamlama çakışması. Kural 14 revizyonu (v1.1): 'vahiy' (و-ح-ي çapraz kökü) -> 'bildirim'. |
| **`97:5`** | `س-ل-م`, `ط-ل-ع`, `ف-ج-ر`<br>Rasm: `سلم هى حتى مطلع ٱلفجر` | س-ل-م ('esenliktir'), حَتَّى eşiği ve ط-ل-ع + ف-ج-ر ('tan yerinin ağarmasına') tam çekirdekleriyle kuruldu. | Orijinal devrik yüklem vurgusu ('esenliktir o gece') korundu; %100 Arı Türkçe. |

---

## 98. Beyyine Suresi (البينة — `98:1`–`98:8`)
- **Kaynak:** `surahs/098_beyyine.json` | **Ayet Sayısı:** `8` | **Benzersiz Kök:** `42` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`98:1-5`:** Apaçık kanıtın (tertemiz sayfaları okuyan elçinin) gelişi ve tüm yazılı yasa topluluklarına buyrulan tek katkısız bağlılık ilkesi
- **`98:6-8`:** Yaratılmışların en kötüsü (gerçeği örtenler ve ortak koşanlar) ile en iyisi (sağlam güvene erip onarıcı işler yapanlar) arasındaki kesin Mesânî ayrımı

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`98:1`** | `ك-و-ن`, `ك-ف-ر`, `أ-ه-ل`, `ك-ت-ب`, `ش-ر-ك`, `ف-ك-ك`, `أ-ت-ي`, `ب-ي-ن`<br>Rasm: `لم يكن ٱلذين كفروا من أهل ٱلكتب وٱلمشركين منفكين حتى تأتيهم ٱلبينة` | ك-ف-ر, أ-ه-ل, ك-ت-ب, ش-ر-ك, ف-ك-ك VII. bab ve ب-ي-ن tümü Tabula Rasa çekirdekleriyle kuruldu. | Karmaşık cümle yapısı ilk okuyuşta anlaşılır duru Türkçeyle kuruldu; sıfır tamlama çakışması. |
| **`98:2`** | `ر-س-ل`, `أ-ل-ه`, `ت-ل-و`, `ص-ح-ف`, `ط-ه-ر`<br>Rasm: `رسول من ٱلله يتلوا صحفا مطهرة` | ر-س-ل, ت-ل-و ('ardı ardına okuyan'), ص-ح-ف ('açık sayfaları') ve ط-ه-ر II. bab edilgen ('tertemiz kılınmış') eksiksiz işlendi. | 98:1'deki 'apaçık kanıt'ı doğrudan açıklayan akıcı Türkçe. Kural 14 revizyonu (v1.1): Arapça 'sayfaları' -> Arı Türkçe 'yaprakları'. |
| **`98:3`** | `ك-ت-ب`, `ق-و-م`<br>Rasm: `فيها كتب قيمة` | ك-ت-ب çoğul ('yazılı yasalar') ve ق-و-م ('dimdik ayakta duran') tam çekirdekleriyle kuruldu. | 98:2'ye kesintisiz bağlanan kısa niteleme. |
| **`98:4`** | `ف-ر-ق`, `أ-ت-ي`, `ك-ت-ب`, `ب-ع-د`, `ج-ي-أ`, `ب-ي-ن`<br>Rasm: `وما تفرق ٱلذين أوتوا ٱلكتب إلا من بعد ما جاءتهم ٱلبينة` | ف-ر-ق V. bab, أ-ت-ي edilgen ve ب-ي-ن eksiksiz işlendi. | Net istisna vurgulu akıcı Arı Türkçe. Akıcılık revizyonu (v1.1): Çift 'kendilerine' tekrarı giderildi. |
| **`98:5`** | `أ-م-ر`, `ع-ب-د`, `أ-ل-ه`, `خ-ل-ص`, `د-ي-ن`, `ح-ن-ف`, `ق-و-م`, `ص-ل-و`, `أ-ت-ي`, `ز-ك-و`<br>Rasm: `وما أمروا إلا ليعبدوا ٱلله مخلصين له ٱلدين حنفاء ويقيموا ٱلصلوة ويؤتوا ٱلزكوة وذلك دين ٱلقيمة` | ع-ب-د, خ-ل-ص IV. bab, د-ي-ن, ح-ن-ف, ق-و-م IV. bab + ص-ل-و ve أ-ت-ي IV. bab + ز-ك-و tümü Tabula Rasa ve 1:5/107:4/109:6 tutarlılığıyla kuruldu. | Kur'an'ın en temel özet ayetlerinden biri sıfır geleneksel klişe ve sıfır tamlama yanılsamasıyla kuruldu. Kural 15/Glossary revizyonu (v1.1): Çift 'yalnız' tekrarı giderildi; زَكَوٰة 'arındırıp geliştiren paylaşım' ile güçlendirildi. |
| **`98:6`** | `ك-ف-ر`, `أ-ه-ل`, `ك-ت-ب`, `ش-ر-ك`, `ن-و-ر`, `خ-ل-د`, `ش-ر-ر`, `ب-ر-أ`<br>Rasm: `إن ٱلذين كفروا من أهل ٱلكتب وٱلمشركين فى نار جهنم خلدين فيها أولئك هم شر ٱلبرية` | جَهَنَّمَ, ن-و-ر, خ-ل-د, ش-ر-ر ve ب-ر-أ 98:7 ile tam Mesânî simetrisinde kuruldu. | Açık öbek sınırlarıyla ilk okuyuşta sıfır yanılsama. Furûk revizyonu (v1.1): ب-ر-أ 'varlığa çıkarılmışlar' (خ-ل-ق ayrımı); خَٰلِدِينَ 'kalıcı olmak üzere'. |
| **`98:7`** | `أ-م-ن`, `ع-م-ل`, `ص-ل-ح`, `خ-ي-ر`, `ب-ر-أ`<br>Rasm: `إن ٱلذين ءامنوا وعملوا ٱلصلحت أولئك هم خير ٱلبرية` | أ-م-ن + ع-م-ل + ص-ل-ح önceki surelerle %100 birebir; خ-ي-ر ↔ 98:6 ش-ر-ر simetrisi korundu. | 98:6 ile tam paralel kapanış. Furûk revizyonu (v1.1): ب-ر-أ 'varlığa çıkarılmışlar' birliği. |
| **`98:8`** | `ج-ز-ي`, `ع-ن-د`, `ر-ب-ب`, `ج-ن-ن`, `ج-ر-ي`, `ت-ح-ت`, `ن-ه-ر`, `خ-ل-د`, `أ-ب-د`, `ر-ض-و`, `أ-ل-ه`, `خ-ش-ي`<br>Rasm: `جزاؤهم عند ربهم جنت عدن تجرى من تحتها ٱلأنهر خلدين فيها أبدا رضى ٱلله عنهم ورضوا عنه ذلك لمن خشى ربه` | ج-ز-ي, ج-ن-ن + عَدْن, ج-ر-ي, ن-ه-ر, خ-ل-د, أ-ب-د, ر-ض-و ve خ-ش-ي eksiksiz işlendi. | Dengeli noktalı virgül duraklarıyla akıcı Arı Türkçe; sıfır parantez. Kural 14/Furûk revizyonu (v1.1): 'bahçeleridir' -> 'korularıdır', 'hoşnut' -> 'gönül doygunluğu', ج-ز-ي 'denk karşılık' (د-ي-ن ayrımı), 'kalacakları kalıcı' tekrarı giderildi. |

---

## 99. Zilzâl Suresi (الزلزلة — `99:1`–`99:8`)
- **Kaynak:** `surahs/099_zilzal.json` | **Ayet Sayısı:** `8` | **Benzersiz Kök:** `18` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`99:1-5`:** Yeryüzünün kendine özgü büyük sarsıntısıyla ağırlıklarını dışarı atması ve aldığı buyrukla tüm haberlerini anlatması
- **`99:6-8`:** İnsanların bölük bölük çıkıp eylemlerini görmesi ve zerre ağırlığınca iyilik ile yıkıcı kötülüğün şaşmaz dengesi

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`99:1`** | `ز-ل-ز-ل`, `أ-ر-ض`<br>Rasm: `إذا زلزلت ٱلأرض زلزالها` | ز-ل-ز-ل edilgen ve mef'ûl-i mutlak vurgusu tam korundu. | 99:2-4'e gerilimle bağlanan akıcı Türkçe. Kural 14 revizyonu (v1.1): 'şiddetli' (ش-د-د çapraz kökü) kaldırıldı; زِلْزَالَهَا iyelik eki korundu. |
| **`99:2`** | `خ-ر-ج`, `أ-ر-ض`, `ث-ق-ل`<br>Rasm: `وأخرجت ٱلأرض أثقالها` | خ-ر-ج IV. bab ('dışarı attığında') ve ث-ق-ل ('ağırlıkları') somut çekirdekleriyle kuruldu. | Kısa ve somut Arı Türkçe. |
| **`99:3`** | `ق-و-ل`, `أ-ن-س`<br>Rasm: `وقال ٱلإنسن ما لها` | ق-و-ل ve أ-ن-س canlı şaşkınlık sorusuyla eksiksiz kuruldu. | Doğal diyalog ritmi; sıfır parantez. |
| **`99:4`** | `ح-د-ث`, `خ-ب-ر`<br>Rasm: `يومئذ تحدث أخبارها` | ح-د-ث II. bab ('anlatacaktır') ve خ-ب-ر ('haberlerini') tam çekirdekleriyle kuruldu. | 99:5'e akıcı bağlanan sonuç cümlesi. Kural 14/15 revizyonu (v1.1): Fazladan 'bütün' ve Arapça 'haberlerini' -> 'bildirimlerini'. |
| **`99:5`** | `ر-ب-ب`, `و-ح-ي`<br>Rasm: `بأن ربك أوحى لها` | ر-ب-ب ve و-ح-ي IV. bab لَـ ('ona gizlice buyurmuştur') tam çekirdekleriyle kuruldu. | Yalın ve net gerekçe cümlesi. Kural 14/Furûk revizyonu (v1.1): Farsça 'çünkü' ve أ-م-ر alanından 'buyurmuştur' kaldırıldı -> أَوْحَىٰ 'gizlice bildirmesinden ötürü'. |
| **`99:6`** | `ص-د-ر`, `ن-و-س`, `ش-ت-ت`, `ر-أ-ي`, `ع-م-ل`<br>Rasm: `يومئذ يصدر ٱلناس أشتاتا ليروا أعملهم` | ص-د-ر fiil kolu ('çıkıp dağılırlar'), ش-ت-ت ('ayrı ayrı öbekler hâlinde'), ر-أ-ي edilgen ve ع-م-ل eksiksiz işlendi. | İlk okuyuşta sıfır yanılsama; %100 Arı Türkçe. Kural 14 revizyonu (v1.1): 'hâlinde' (ح-و-ل çapraz kökü) -> 'olarak'. |
| **`99:7`** | `ع-م-ل`, `ث-ق-ل`, `ذ-ر-ر`, `خ-ي-ر`, `ر-أ-ي`<br>Rasm: `فمن يعمل مثقال ذرة خيرا يره` | ع-م-ل, ث-ق-ل, ذ-ر-ر ('en küçük toz taneciği'), خ-ي-ر ve ر-أ-ي 99:8 ile tam Mesânî simetrisinde kuruldu. | Keskin ve unutulmaz Arı Türkçe. Kural 14: Farsça 'taneciği' -> Arı Türkçe 'parçacığı'. Kural 14: Farsça 'parça' -> öz Türkçe 'kırıntı'. |
| **`99:8`** | `ع-م-ل`, `ث-ق-ل`, `ذ-ر-ر`, `ش-ر-ر`, `ر-أ-ي`<br>Rasm: `ومن يعمل مثقال ذرة شرا يره` | 99:7 خ-ي-ر ↔ 99:8 ش-ر-ر birebir çift yönlü Mesânî simetrisi korundu. | Sureyi şaşmaz dengeyle kapatan %100 Arı Türkçe. Kural 14: Farsça 'taneciği' -> Arı Türkçe 'parçacığı'. Kural 14: Farsça 'parça' -> öz Türkçe 'kırıntı'. |

---

## 100. Âdiyât Suresi (العاديات — `100:1`–`100:11`)
- **Kaynak:** `surahs/100_adiyat.json` | **Ayet Sayısı:** `11` | **Benzersiz Kök:** `23` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`100:1-5`:** Soluk soluğa koşan, toynaklarından kıvılcım çakan, sabah baskınıyla toz bulutu savurup topluluğun ortasına dalanların tanıklığı
- **`100:6-11`:** İnsanın kendini besleyip olgunlaştırana karşı nankörlüğü, varlık tutkusunun katılığı ve gömütler altüst edilip göğüslerdekiler ayrıştırıldığında her şeyin bilinmesi

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`100:1`** | `ع-د-و`, `ض-ب-ح`<br>Rasm: `وٱلعديت ضبحا` | ع-د-و ('hızla koşanlar') ve ض-ب-ح ('soluk soluğa') somut fiziksel çekirdekleriyle kuruldu. | Yüksek tempolu canlı Türkçe açılış. |
| **`100:2`** | `و-ر-ي`, `ق-د-ح`<br>Rasm: `فٱلموريت قدحا` | و-ر-ي IV. bab ve ق-د-ح ('çarpıp kıvılcım çakanlar') somut darbe çekirdeğiyle kuruldu. | Kısa ve ritmik Arı Türkçe. |
| **`100:3`** | `غ-ي-ر`, `ص-ب-ح`<br>Rasm: `فٱلمغيرت صبحا` | غ-ي-ر IV. bab ('akın edenler') ve ص-ب-ح ('sabah vakti') eksiksiz işlendi. | 100:1-5 temposunu sürdüren akıcı Türkçe. Kural 14/15 revizyonu (v1.1): 'sabah', 'vakti' (و-ق-ت) ve fazladan 'ansızın' kaldırıldı -> 'tan ağarırken'. |
| **`100:4`** | `ث-و-ر`, `ن-ق-ع`<br>Rasm: `فأثرن به نقعا` | ث-و-ر IV. bab ('havaya savuranlar') ve ن-ق-ع ('yoğun toz bulutunu') fiziksel çekirdekleriyle kuruldu. | Somut ve duru Arı Türkçe. Kural 14 revizyonu (v1.1): 'havaya' (ه-و-ي çapraz kökü) -> 'yukarı'. |
| **`100:5`** | `و-س-ط`, `ج-م-ع`<br>Rasm: `فوسطن به جمعا` | و-س-ط ('tam ortasına dalanlar') ve ج-م-ع ('bir topluluğun') eksiksiz kuruldu. | Beşli tanıklık çıkışını sarsıcı biçimde tamamlar. Kural 14 revizyonu (v1.1): 'tam' (ت-م-م çapraz kökü) -> 'orta yerine'. |
| **`100:6`** | `أ-ن-س`, `ر-ب-ب`, `ك-ن-د`<br>Rasm: `إن ٱلإنسن لربه لكنود` | أ-ن-س, ر-ب-ب ve ك-ن-د ('pek nankördür') tam çekirdekleriyle kuruldu. | Net ve sarsıcı teşhis cümlesi. Kural 14 revizyonu (v1.1): Farsça 'nankördür' -> Arı Türkçe 'iyilik bilmezdir'. |
| **`100:7`** | `ش-ه-د`<br>Rasm: `وإنه على ذلك لشهيد` | ش-ه-د ('doğrudan tanıktır' — Arapça 'şahit' dışlandı) tam çekirdeğiyle kuruldu. | Yalın ve %100 Arı Türkçe. |
| **`100:8`** | `ح-ب-ب`, `خ-ي-ر`, `ش-د-د`<br>Rasm: `وإنه لحب ٱلخير لشديد` | ح-ب-ب, خ-ي-ر ('elde edilen varlık') ve ش-د-د ('pek katı ve tutkuludur') tam bağlam çekirdeğiyle kuruldu. | İlk okuyuşta sıfır yanılsama; %100 Arı Türkçe. Kural 15 revizyonu (v1.1): Fazladan 'elde edilen' kaldırıldı. |
| **`100:9`** | `ع-ل-م`, `ب-ع-ث-ر`, `ق-ب-ر`<br>Rasm: `أفلا يعلم إذا بعثر ما فى ٱلقبور` | ع-ل-م, ب-ع-ث-ر edilgen ve ق-ب-ر ('gömütlerde' — 'kabir/mezar' dışlandı) eksiksiz işlendi. | 100:10-11'e gerilimle bağlanan soru akışı. Kural 14 revizyonu (v1.1): Farsça 'ki' kaldırıldı. |
| **`100:10`** | `ح-ص-ل`, `ص-د-ر`<br>Rasm: `وحصل ما فى ٱلصدور` | ح-ص-ل II. bab edilgen ('cevher gibi ayrıştırılıp ortaya çıkarıldığında') ve ص-د-ر ('göğüslerin içindekiler') tam çekirdekleriyle kuruldu. | 100:9 ile simetrik edilgen akış; %100 Arı Türkçe. Kural 14/15 revizyonu (v1.1): Arapça 'cevher' ve fazladan 'gibi' kaldırıldı. |
| **`100:11`** | `ر-ب-ب`, `خ-ب-ر`<br>Rasm: `إن ربهم بهم يومئذ لخبير` | ر-ب-ب, يَوْمَئِذٍ ve خ-ب-ر ('iç yüzünden bütünüyle haberdardır') eksiksiz kuruldu. | Sureyi sarsıcı farkındalıkla kapatan duru Türkçe. Kural 14 revizyonu (v1.1): Arapça 'haberdardır' -> Arı Türkçe 'iç yüzünü derinlemesine bilendir'. |

---

## 101. Kāria Suresi (القارعة — `101:1`–`101:11`)
- **Kaynak:** `surahs/101_karia.json` | **Ayet Sayısı:** `11` | **Benzersiz Kök:** `19` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`101:1-5`:** Evreni gümleterek sarsan çarpma anının (ٱلْقَارِعَةُ) dehşeti: saçılmış pervaneler gibi dağılan insanlar ve gevşeyip atılmış renkli yüne dönen dağlar
- **`101:6-11`:** İki yönlü tartı sonucu: tartıları ağır basanların gönül hoşnutluğu içindeki yaşayışı ile tartıları hafif gelenlerin kavurucu düşüş çukuru

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`101:1`** | `ق-ر-ع`<br>Rasm: `ٱلقارعة` | ق-ر-ع ('gümleterek çarpan sarsıntı') fiziksel çarpma çekirdeğiyle kuruldu; geleneksel klişe ('kıyamet' vb.) dışlandı. | Tek öbekli güçlü açılış ritmi korundu; %100 Arı Türkçe, sıfır parantez. |
| **`101:2`** | `ق-ر-ع`<br>Rasm: `ما ٱلقارعة` | 101:1 ile birebir ق-ر-ع tutarlılığı ve مَا soru vurgusu eksiksiz korundu. | Orijinal devrik soru sırası ('Nedir o...') aynen yansıtıldı; %100 Arı Türkçe. |
| **`101:3`** | `د-ر-ي`, `ق-ر-ع`<br>Rasm: `وما أدرىك ما ٱلقارعة` | د-ر-ي IV. bab ('iç yüzünü sana ne bildirebilir') ve ق-ر-ع tutarlılığı eksiksiz işlendi. | Arapçadaki retorik ağırlığı taşıyan akıcı soru cümlesi; sıfır parantez. Kural 14/15 revizyonu (v1.1): 'ki' kaldırıldı, أَدْرَىٰ (د-ر-ي) için 'kavratabilir' seçildi. |
| **`101:4`** | `ي-و-م`, `ك-و-ن`, `ن-و-س`, `ف-ر-ش`, `ب-ث-ث`<br>Rasm: `يوم يكون ٱلناس كٱلفراش ٱلمبثوث` | ي-و-م, ك-و-ن, ن-و-س, ف-ر-ش ('kelebekler') ve ب-ث-ث edilgen ortaç ('etrafa saçılmış') tam çekirdekleriyle kuruldu. | 101:5'e kesintisiz bağlanan somut Türkçe; sıfır ödünç sözcük ve sıfır tamlama çakışması. Kural 14 revizyonu (v1.1): 'etrafa' (ط-ر-ف çapraz kökü) -> 'dört bir yana'. |
| **`101:5`** | `ك-و-ن`, `ج-ب-ل`, `ع-ه-ن`, `ن-ف-ش`<br>Rasm: `وتكون ٱلجبال كٱلعهن ٱلمنفوش` | ج-ب-ل ('dağların'), ع-ه-ن ('renkli yün') ve ن-ف-ش edilgen ortaç ('gevşeyip atılmış') somut fiziksel çekirdekleriyle kuruldu. | 101:4 ile tam simetrik benzetme akışı; %100 Arı Türkçe ve sıfır parantez. Kural 14 revizyonu (v1.1): Farsça 'renkli' -> 'boyalı'; عِهْنٍ مَنفُوشٍ 'didilip kabartılmış boyalı yün'. |
| **`101:6`** | `ث-ق-ل`, `و-ز-ن`<br>Rasm: `فأما من ثقلت موزينه` | أَمَّا grup ayrımı, ث-ق-ل ('ağır basarsa') ve و-ز-ن çoğul ('tartıları') 101:8 Mesânî karşıtıyla dengelendi. | 101:7'ye pürüzsüz bağlanan yalın koşul cümlesi; %100 Arı Türkçe. |
| **`101:7`** | `ع-ي-ش`, `ر-ض-و`<br>Rasm: `فهو فى عيشة راضية` | ع-ي-ش ('yaşayış') ve ر-ض-و ('gönül hoşnutluğu veren') fiziksel/kavramsal çekirdekleriyle kuruldu. | Duru ve akıcı Türkçe; sıfır parantez ve sıfır tamlama yanılsaması. Kural 14 revizyonu (v1.1): Farsça 'hoşnutluk' -> Arı Türkçe 'gönlü doyuran'. |
| **`101:8`** | `خ-ف-ف`, `و-ز-ن`<br>Rasm: `وأما من خفت موزينه` | خ-ف-ف ('hafif gelirse') ↔ 101:6 ث-ق-ل ('ağır basarsa') çift yönlü Mesânî simetrisi birebir kuruldu. | 101:6 ile birebir paralel ritim; %100 Arı Türkçe. Kural 14 revizyonu (v1.1): Arapça 'hafif' -> Arı Türkçe 'yeğni'. |
| **`101:9`** | `أ-م-م`, `ه-و-ي`<br>Rasm: `فأمه هاوية` | أ-م-م ('varıp sığınacağı kucak') ve ه-و-ي ('dipsiz bir uçurumdur') fiziksel çekirdekleriyle sarsıcı ironiyi koruyarak kuruldu. | Okuyucuda ilk okuyuşta sıfır yanılsama; %100 Arı Türkçe, sıfır parantez. Kural 15 revizyonu (v1.1): أُمُّهُ için özgün 'ana kucağı' imgesi korundu. |
| **`101:10`** | `د-ر-ي`<br>Rasm: `وما أدرىك ما هيه` | د-ر-ي IV. bab ('sana ne bildirebilir') 101:3 ile birebir ifade tutarlılığında kuruldu. | Kısa, çarpıcı soru ritmi; sıfır parantez. Kural 14 revizyonu (v1.1): 'ki' kaldırıldı, 'kavratabilir' ile 101:3 birliği sağlandı. |
| **`101:11`** | `ن-و-ر`, `ح-م-ي`<br>Rasm: `نار حامية` | ن-و-ر ('ateştir') ve ح-م-ي ('kızışıp kavuran') somut ısı çekirdeğiyle kuruldu. | Sureyi sarsıcı iki sözcükle kapatan vurucu Arı Türkçe. |

---

## 102. Tekâsür Suresi (التكاثر — `102:1`–`102:8`)
- **Kaynak:** `surahs/102_tekasur.json` | **Ayet Sayısı:** `8` | **Benzersiz Kök:** `11` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`102:1-4`:** Çoğaltma yarışının (ٱلتَّكَاثُرُ) gömütlere dek insanı oyalaması ve bu yanılsamayı kesip atan ikili kesin gelecek uyarısı
- **`102:5-8`:** Kuşkusuz kesin bilgiye (عِلْمَ ٱلْيَقِينِ) karşı kavurucu ocağı bizzat gözle görme (عَيْنَ ٱلْيَقِينِ) ve o gün verilen iyiliklerin sorulması

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`102:1`** | `ل-ه-و`, `ك-ث-ر`<br>Rasm: `ألهىكم ٱلتكاثر` | ل-ه-و IV. bab ('oyalayıp durdu') ve ك-ث-ر VI. bab işteşlik ('Çoğaltma yarışı') tam çekirdekleriyle kuruldu. | 102:2'ye kesintisiz akan yalın Arı Türkçe; sıfır parantez. |
| **`102:2`** | `ز-و-ر`, `ق-ب-ر`<br>Rasm: `حتى زرتم ٱلمقابر` | حَتَّى eşik vektörü, ز-و-ر ('varıncaya') ve ق-ب-ر ('gömütlere') tam çekirdekleriyle işlendi; 'kabir/mezar' kullanılmadı. | Kısa ve sarsıcı Arı Türkçe; sıfır ödünç sözcük. Semantik revizyon (v1.1): زُرْتُمُ (ز-و-ر) geçişli uğrama/ziyaret çekirdeği 'uğrayıncaya' ile korundu. |
| **`102:3`** | `ع-ل-م`<br>Rasm: `كلا سوف تعلمون` | كَلَّا ret kilidi, سَوْفَ geniş vade edatı (سَـ ile Furûk) ve ع-ل-م ('bileceksiniz') eksiksiz kuruldu. | Sert ve kararlı uyarı tonu; %100 Arı Türkçe. Kural 14 revizyonu (v1.1): 'Hayır!' (خ-ي-ر çapraz kökü) -> 'Yok, öyle değil!'. |
| **`102:4`** | `ع-ل-م`<br>Rasm: `ثم كلا سوف تعلمون` | ثُمَّ aşama edatı ve 102:3 ile birebir ifade tutarlılığı korundu. | Tekrarın sarsıcı vurgusu duru Türkçeyle verildi. Kural 14 revizyonu (v1.1): 'hayır' -> 'yine öyle değil'. |
| **`102:5`** | `ع-ل-م`, `ي-ق-ن`<br>Rasm: `كلا لو تعلمون علم ٱليقين` | لَوْ varsayım edatı, ع-ل-م iç nesnesi ('bilgisiyle bilmiş') ve ي-ق-ن ('kuşkusuz bir kesinlik') 102:7 عَيْنَ ٱلْيَقِينِ Furûkuna zemin kurdu. | 102:6'ya doğal bağlanan akıcı varsayım cümlesi; %100 Arı Türkçe. Sözdizimi/Kural 14 revizyonu (v1.1): 'Hayır!' temizlendi; لَوْ şartının cevapsız kesik yapısı 102:6 yemin cümlesinden ayrıldı. Kural 14: Farsça 'Keşke' kaldırıldı; لَوْ kesik şart cümlesi yalın Arı Türkçeyle korundu. |
| **`102:6`** | `ر-أ-ي`, `ج-ح-م`<br>Rasm: `لترون ٱلجحيم` | ر-أ-ي pekiştirmeli gelecek ('elbette göreceksiniz') ve ج-ح-م ('kavurucu ateş ocağını') yasaklı 'cehennem' kullanılmadan kuruldu. | Vurucu ve yalın Türkçe; sıfır parantez. Sözdizimi/Kural 14 revizyonu (v1.1): Bağımsız yemin cevabı (لَتَرَوُنَّ) ayrıldı; 'elbette' -> 'kesinkes'. |
| **`102:7`** | `ر-أ-ي`, `ع-ي-ن`, `ي-ق-ن`<br>Rasm: `ثم لترونها عين ٱليقين` | 102:5 ('bilgi kesinliği') ↔ 102:7 ('gözün kesinliği') ikili ي-ق-ن Furûku eksiksiz ayrıştırıldı. | İlk okuyuşta sıfır yanılsama; %100 Arı Türkçe. Kural 14 revizyonu (v1.1): 'bizzat' ve 'elbette' kaldırıldı -> 'doğrudan', 'kesinkes'. |
| **`102:8`** | `س-أ-ل`, `ن-ع-م`<br>Rasm: `ثم لتسـلن يومئذ عن ٱلنعيم` | س-أ-ل edilgen çatı, عَنْ vektörü ve ن-ع-م ('dirlik sağlayan iyiliklerden' — 1:7 tutarlılığı, Arapça 'nimet' dışlandı) tam işlendi. | Sureyi hesap bilinciyle kapatan duru Arı Türkçe; sıfır parantez. Kural 14/15 revizyonu (v1.1): 'elbette' -> 'kesinkes'; لَتُسْـَٔلُنَّ عَنِ ٱلنَّعِيمِ 'ötürü sorgulanacaksınız'. |

---

## 103. Asr Suresi (العصر — `103:1`–`103:3`)
- **Kaynak:** `surahs/103_asr.json` | **Ayet Sayısı:** `3` | **Benzersiz Kök:** `9` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`103:1-3`:** Akıp giden çağın tanıklığında insanın tükeniş içinde oluşu ve bundan kurtulan dörtlü yaşam ilkesi

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`103:1`** | `ع-ص-ر`<br>Rasm: `وٱلعصر` | وَـ tanıklık vektörü ve ع-ص-ر ('akıp giden çağ') somut zaman tanıklığıyla kuruldu. | Öne alınmış yüklemli güçlü tanıklık vurgusu; %100 Arı Türkçe. |
| **`103:2`** | `أ-ن-س`, `خ-س-ر`<br>Rasm: `إن ٱلإنسن لفى خسر` | إِنَّ + لَـ vurgusu, أ-ن-س ('insan'), فِي içerme vektörü ve خ-س-ر ('kayıp') eksiksiz kuruldu; Arapça 'hüsran' dışlandı. | Vurucu ve yalın Türkçe; sıfır parantez. Kural 14 revizyonu (v1.1): 'tam' (ت-م-م) ve 'kayıp' (غ-ي-ب) çapraz kökleri -> 'gerçekten bir yitim'. |
| **`103:3`** | `أ-م-ن`, `ع-م-ل`, `ص-ل-ح`, `و-ص-ي`, `ح-ق-ق`, `ص-ب-ر`<br>Rasm: `إلا ٱلذين ءامنوا وعملوا ٱلصلحت وتواصوا بٱلحق وتواصوا بٱلصبر` | أ-م-ن ('sağlam güvene erip'), ع-م-ل + ص-ل-ح ('onarıcı işler yapanlar'), و-ص-ي VI. bab işteşliği ('birbirine ... öğütleyenler'), ح-ق-ق ('sarsılmaz gerçeği') ve ص-ب-ر ('dirençle dayanmayı') tümüyle Tabula Rasa çekirdekleriyle kuruldu. | Dörtlü kurtuluş şartı sıfır ödünç dinî terimle, akıcı ve dengeli Arı Türkçeyle kuruldu; sıfır tamlama çakışması. Furûk revizyonu (v1.1): و-ص-ي 'sıkıca salık vermek' ile و-ع-ظ ('öğütlemek') alanından ayrıldı. |

---

## 104. Hümeze Suresi (الهمزة — `104:1`–`104:9`)
- **Kaynak:** `surahs/104_humeze.json` | **Ayet Sayısı:** `9` | **Benzersiz Kök:** `19` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`104:1-3`:** İnsanları arkadan çekiştirip kaş-gözle ayıplayan, varlık yığıp sayarak ölümsüzlük sanan zorbanın portresi
- **`104:4-9`:** Yığılmış varlık sanısının sert reddi: gönüllere dek tırmanan, uzatılmış sütunlar arasında üzerine sımsıkı kapatılmış ezici ateş karşılığı

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`104:1`** | `ك-ل-ل`, `ه-م-ز`, `ل-م-ز`<br>Rasm: `ويل لكل همزة لمزة` | وَيْل ('Ağır yıkım'), ه-م-ز ('arkadan çekiştirip') ↔ ل-م-ز ('yüzüne karşı ayıplayana') aynı ayet içi Furûku eksiksiz ayrıştırıldı. | Duru ve keskin açılış; sıfır parantez ve sıfır ödünç terim. Kural 14 revizyonu (v1.1): 'her' (Farsça) ve 'ayıplayana' (ع-ي-ب çapraz kökü) kaldırıldı -> 'kınayanların tümüne'. |
| **`104:2`** | `ج-م-ع`, `م-و-ل`, `ع-د-د`<br>Rasm: `ٱلذى جمع مالا وعدده` | ج-م-ع ('yığıp'), م-و-ل ('varlık') ve ع-د-د II. bab ('durmadan sayıp durana') tam çekirdekleriyle kuruldu. | 104:1'e doğal bağlanan akıcı Türkçe; %100 Arı Türkçe. Kural 15 revizyonu (v1.1): 104:1 çoğul uyumu sağlandı; 'durmadan sayıp durana' tekrarı 'dönüp dönüp sayanlara' oldu. |
| **`104:3`** | `ح-س-ب`, `م-و-ل`, `خ-ل-د`<br>Rasm: `يحسب أن ماله أخلده` | ح-س-ب ('sanır'), م-و-ل ('biriktirdiği varlığının') ve خ-ل-د IV. bab ('ölümsüz kılacağını') tam işlendi. | Yalın, duru ve ilk okuyuşta sıfır yanılsamalı Arı Türkçe. Zaman uyumu revizyonu (v1.1): أَخْلَدَهُ mazi kipine sadakatle 'kılacağını' -> 'kıldığını'. |
| **`104:4`** | `ن-ب-ذ`, `ح-ط-م`<br>Rasm: `كلا لينبذن فى ٱلحطمة` | كَلَّا, ن-ب-ذ edilgen pekiştirme ('elbette fırlatılıp atılacaktır'), فِي ve ح-ط-م ('o ezip ufalayanın') fiziksel çekirdekleriyle kuruldu. | Sert kırılma tonu korundu; %100 Arı Türkçe, sıfır parantez. Kural 14/15 revizyonu (v1.1): 'Hayır!', 'elbette' ve 'O, o' yığılması temizlendi. |
| **`104:5`** | `د-ر-ي`, `ح-ط-م`<br>Rasm: `وما أدرىك ما ٱلحطمة` | د-ر-ي IV. bab ve ح-ط-م 101:3 ve 104:4 ile %100 tutarlı kuruldu. | Sarsıcı soru ritmi aynen korundu; %100 Arı Türkçe. Kural 14 revizyonu (v1.1): 'ki' kaldırıldı, 'kavratabilir' ile birlik sağlandı. |
| **`104:6`** | `ن-و-ر`, `أ-ل-ه`, `و-ق-د`<br>Rasm: `نار ٱلله ٱلموقدة` | ن-و-ر ('ateşidir'), أ-ل-ه ('Allah'ın') ve و-ق-د IV. bab edilgen ('tutuşturulmuş') eksiksiz işlendi. | Kısa, ağır ve vurucu tanımlama; sıfır parantez. |
| **`104:7`** | `ط-ل-ع`, `ف-أ-د`<br>Rasm: `ٱلتى تطلع على ٱلأفـدة` | ط-ل-ع VIII. bab ('tırmanıp ulaşan'), عَلَى yönü ('üzerine') ve ف-أ-د ('gönüllerin' — ص-د-ر/ق-ل-ب Furûku) tam işlendi. | 104:6'ya akıcı ortaçla bağlanan duru Arı Türkçe. Kural 14 revizyonu (v1.1): Farsça 'ta' kaldırıldı. |
| **`104:8`** | `و-ص-د`<br>Rasm: `إنها عليهم مؤصدة` | عَلَى yön vektörü ('onların üzerine') ve و-ص-د IV. bab edilgen ('sımsıkı kapatılmıştır') somut çekirdeğiyle kuruldu. | Edilgen çatı ve yön açıklığı (Kural 15) tam sağlandı; %100 Arı Türkçe. Kural 15 revizyonu (v1.1): إِنَّهَا zamirine fazladan eklenen 'ateş' sözcüğü kaldırıldı. |
| **`104:9`** | `ع-م-د`, `م-د-د`<br>Rasm: `فى عمد ممددة` | فِي vektörü, ع-م-د ('direkler') ve م-د-د II. bab edilgen ('uzatılmış') fiziksel çekirdekleriyle kuruldu. | Sureyi kapatıcı görsel ağırlıkla bitiren öz Türkçe; sıfır parantez. |

---

## 105. Fîl Suresi (الفيل — `105:1`–`105:5`)
- **Kaynak:** `surahs/105_fil.json` | **Ayet Sayısı:** `5` | **Benzersiz Kök:** `17` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`105:1-5`:** Fil ordusunun kurduğu tuzağın boşa çıkarılışı ve art arda sürüler hâlinde gelen kuşların fırlattığı işaretli kil-taşlarıyla yenmiş ekin artığına çevrilişi

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`105:1`** | `ر-أ-ي`, `ك-ي-ف`, `ف-ع-ل`, `ر-ب-ب`, `ص-ح-ب`, `ف-ي-ل`<br>Rasm: `ألم تر كيف فعل ربك بأصحب ٱلفيل` | ر-أ-ي, ف-ع-ل, ر-ب-ب ('seni besleyip olgunlaştıranın'), ص-ح-ب ('yoldaşlarına' — 'sahip' dışlandı) ve ف-ي-ل eksiksiz işlendi. | Doğal soru düzeni; sıfır ödünç ve sıfır tamlama çakışması. Kural 15 revizyonu (v1.1): كَيْفَ فَعَلَ (nasıl) karşılığı 'ne yaptığını' yerine 'nasıl davrandığını' olarak kesinleştirildi. |
| **`105:2`** | `ج-ع-ل`, `ك-ي-د`, `ض-ل-ل`<br>Rasm: `ألم يجعل كيدهم فى تضليل` | ج-ع-ل ('çevirmedi mi'), ك-ي-د ('ince tuzağını') ve ض-ل-ل II. bab ('boşa çıkışa') fiziksel çekirdekleriyle kuruldu. | Akıcı ve vurucu retorik soru; %100 Arı Türkçe. Kural 14 revizyonu (v1.1): 'tam' (ت-م-م çapraz kökü) -> 'büsbütün'. |
| **`105:3`** | `ر-س-ل`, `ط-ي-ر`, `أ-ب-ل`<br>Rasm: `وأرسل عليهم طيرا أبابيل` | ر-س-ل IV. bab ('gönderdi'), عَلَى yönü ('Üzerlerine'), ط-ي-ر ('kuşlar') ve أ-ب-ل ('bölük bölük') tam çekirdekleriyle kuruldu. | Duru ve canlı anlatım; sıfır parantez. Furûk revizyonu (v1.1): أَبَابِيلَ için 110:2'deki أَفْوَاجًا ('bölük bölük') ile çakışmayan 'art arda sürü sürü' seçildi. |
| **`105:4`** | `ر-م-ي`, `ح-ج-ر`, `س-ج-ل`<br>Rasm: `ترميهم بحجارة من سجيل` | ر-م-ي ('fırlatan'), ح-ج-ر ('taşlar') ve س-ج-ل ('pişmiş kil-taşından') fiziksel çekirdekleriyle kuruldu. | 105:3'e akıcı ortaçla bağlanan somut Türkçe; sıfır ödünç sözcük. Kural 14 revizyonu (v1.1): Farsça 'kil' kaldırıldı; سِجِّيل 'pişirilip damgalanmış balçık'. |
| **`105:5`** | `ج-ع-ل`, `ع-ص-ف`, `أ-ك-ل`<br>Rasm: `فجعلهم كعصف مأكول` | فَـ anlık ardışıklık, ج-ع-ل ('çevirdi'), ع-ص-ف ('ekin yaprağı artığına') ve أ-ك-ل edilgen ('yenmiş') somut imgeleriyle kuruldu. | Sureyi keskin görsel sonuçla kapatan %100 Arı Türkçe; sıfır parantez. Edat revizyonu (v1.1): Düşen كَـ benzetme edatı ('gibi') geri kazandırıldı. |

---

## 106. Kureyş Suresi (قريش — `106:1`–`106:4`)
- **Kaynak:** `surahs/106_kureys.json` | **Ayet Sayısı:** `4` | **Benzersiz Kök:** `11` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`106:1-4`:** Kureyş'in kış ve yaz yolculuklarındaki kaynaşma ve güven düzeneğinin karşılığı olarak bu evin besleyip olgunlaştıranına boyun eğip emek sunma çağrısı

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`106:1`** | `أ-ل-ف`<br>Rasm: `لإيلف قريش` | لِـ gerekçe vektörü ('uğruna'), أ-ل-ف ('kaynaşıp uzlaşması') ve قُرَيْش özel adı eksiksiz kuruldu. | 106:2-3'e akıcı biçimde bağlanan duru Arı Türkçe; sıfır parantez. |
| **`106:2`** | `أ-ل-ف`, `ر-ح-ل`, `ش-ت-و`, `ص-ي-ف`<br>Rasm: `إلفهم رحلة ٱلشتاء وٱلصيف` | أ-ل-ف, ر-ح-ل ('yolculuğunda') ve ش-ت-و ↔ ص-ي-ف ('kış ile yaz') mevsim simetrisi eksiksiz işlendi. | Yalın ve akıcı Türkçe; sıfır ödünç sözcük. Kural 15 revizyonu (v1.1): Arapçada olmayan fazladan 'güvenle' zarfı kaldırıldı. |
| **`106:3`** | `ع-ب-د`, `ر-ب-ب`, `ب-ي-ت`<br>Rasm: `فليعبدوا رب هذا ٱلبيت` | ع-ب-د ('gönülden boyun eğip emek sunsunlar'), ر-ب-ب ('besleyip olgunlaştırana') ve ب-ي-ت ('şu evi') önceki surelerle %100 tutarlı kuruldu. | Doğal buyruk akışı; %100 Arı Türkçe ve sıfır tamlama çakışması. Kural 15/Glossary revizyonu (v1.1): Cansız yapı رَبَّ هَٰذَا ٱلْبَيْتِ için 'geliştirip olgunlaştırana' uyumu sağlandı. |
| **`106:4`** | `ط-ع-م`, `ج-و-ع`, `أ-م-ن`, `خ-و-ف`<br>Rasm: `ٱلذى أطعمهم من جوع وءامنهم من خوف` | ط-ع-م IV. bab ↔ ج-و-ع ('açlıktan kurtarıp doyuran') ve أ-م-ن IV. bab ↔ خ-و-ف ('korkudan da güvenliğe kavuşturan') ikili Mesânî simetrisi eksiksiz kuruldu. | 106:3'e pürüzsüz bağlanan duru kapanış; %100 Arı Türkçe, sıfır parantez. Kural 15 revizyonu (v1.1): Fazladan 'o varlığa' eklentisi kaldırıldı. |

---

## 107. Mâûn Suresi (الماعون — `107:1`–`107:7`)
- **Kaynak:** `surahs/107_maun.json` | **Ayet Sayısı:** `7` | **Benzersiz Kök:** `12` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`107:1-3`:** Eksiksiz karşılık yasasını yalanlamanın somut toplumsal göstergeleri: dayanaksız çocuğu itip kakmak ve darlıktaki yoksulu doyurmaya önayak olmamak
- **`107:4-7`:** Yöneliş bağından kopuk, gösterişçi ve en küçük gündelik yardımı bile esirgeyenlerin ağır yıkım uyarısı

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`107:1`** | `ر-أ-ي`, `ك-ذ-ب`, `د-ي-ن`<br>Rasm: `أرءيت ٱلذى يكذب بٱلدين` | ر-أ-ي ('gördün mü'), ك-ذ-ب II. bab ('yalanlayanı') ve د-ي-ن ('eksiksiz karşılık yasasını') tam çekirdekleriyle kuruldu. | Doğal ve akıcı Türkçe soru düzeni; %100 Arı Türkçe, sıfır parantez ve sıfır tamlama çakışması. |
| **`107:2`** | `د-ع-ع`, `ي-ت-م`<br>Rasm: `فذلك ٱلذى يدع ٱليتيم` | د-ع-ع ('sertçe itip kakan') ve ي-ت-م ('dayanaksız kalmış çocuğu') somut fiziksel çekirdekleriyle kuruldu; Arapça 'yetim' dışlandı. | Vurucu tanılama cümlesi; %100 Arı Türkçe, sıfır parantez ve sıfır özne kayması. |
| **`107:3`** | `ح-ض-ض`, `ط-ع-م`, `س-ك-ن`<br>Rasm: `ولا يحض على طعام ٱلمسكين` | ح-ض-ض عَلَى ('isteklendirip harekete geçirmez'), ط-ع-م ('doyurmaya') ve س-ك-ن ('darlığa düşmüş yoksulu') tam çekirdekleriyle işlendi. | 107:2'ye akıcı bağlanan duru Türkçe; sıfır ödünç sözcük ve sıfır tamlama yanılsaması. |
| **`107:4`** | `ص-ل-و`<br>Rasm: `فويل للمصلين` | وَيْل ('ağır yıkım'), لِـ aleyh/yönelim vektörü ve ص-ل-و ('yöneliş bağı kuranlara') Tabula Rasa çekirdeğiyle kuruldu. | 107:5-7 sıralı nitelemelerine açık sınır koyan vurucu giriş; %100 Arı Türkçe, sıfır parantez. |
| **`107:5`** | `ص-ل-و`, `س-ه-و`<br>Rasm: `ٱلذين هم عن صلاتهم ساهون` | عَنْ kopuş vektörü ('uzaklaşıp'), ص-ل-و ('yöneliş bağlarından') ve س-ه-و ('umursamaz kalanlara') eksiksiz işlendi. | 107:4'e uyumlu ortaç zinciri; ilk okuyuşta sıfır tamlama yanılsaması ve %100 Arı Türkçe. |
| **`107:6`** | `ر-أ-ي`<br>Rasm: `ٱلذين هم يراءون` | ر-أ-ي III. bab ('gösteriş yapanlara') 107:1 I. bab ('gördün mü') ile aynı kök içinde bab Furûkuyla ayrıştırıldı. | İki sözcüklü keskin ve akıcı ritim; %100 Arı Türkçe. |
| **`107:7`** | `م-ن-ع`, `م-ع-ن`<br>Rasm: `ويمنعون ٱلماعون` | وَـ bağı, م-ن-ع ('esirgeyenlere') ve م-ع-ن ('gündelik temel yardımı') eksiksiz kuruldu; Farsça 'destek' kullanılmadı. | 107:4-7 zincirini fazladan vurgu eklemeden net kapatan Arı Türkçe; sıfır parantez. Kural 14: Yunanca 'temel' -> öz Türkçe 'günlük'. |

---

## 108. Kevser Suresi (الكوثر — `108:1`–`108:3`)
- **Kaynak:** `surahs/108_kevser.json` | **Ayet Sayısı:** `3` | **Benzersiz Kök:** `7` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`108:1-3`:** Tükenmez bolluk sunuluşu, bunun karşılığı olarak yöneliş bağı ile paylaşım eylemi ve kin güdenin izinin kesileceğinin ilanı

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`108:1`** | `ع-ط-و`, `ك-ث-ر`<br>Rasm: `إنا أعطينك ٱلكوثر` | ع-ط-و ('sunduk') ve ك-ث-ر mübalâğası ('tükenmez bolluğu') geleneksel nehir/havuz sınırlamasına düşmeden saf çekirdekle kuruldu. | Duru, yalın ve %100 Arı Türkçe; sıfır parantez ve sıfır tamlama çakışması. |
| **`108:2`** | `ص-ل-و`, `ر-ب-ب`, `ن-ح-ر`<br>Rasm: `فصل لربك وٱنحر` | ص-ل-و لِـ ('yönelip bağ kur'), ر-ب-ب ('seni besleyip olgunlaştırana') ve ن-ح-ر ('O'nun adına kesip paylaş' — لِرَبِّكَ kapsamı korundu) eksiksiz işlendi. | Kural 15 uyarınca ilk okuyuşta yanılsama doğurmayan, duru ve akıcı Arı Türkçe; sıfır parantez. |
| **`108:3`** | `ش-ن-أ`, `ب-ت-ر`<br>Rasm: `إن شانئك هو ٱلأبتر` | ش-ن-أ ('sana hınç besleyen'), هُوَ tahsisi ('doğrudan kendisidir') ve ب-ت-ر ('arkası, izi kesik olan' — isim cümlesi kalıcılığı korundu) 108:1 ك-ث-ر Mesânî karşıtıyla dengelendi. | Kural 13 devrik tahsis vurgusu korundu; Farsça 'kin'/'ta' ve çapraz kökler temizlenerek %100 Arı Türkçe sağlandı. |

---

## 109. Kâfirûn Suresi (الكافرون — `109:1`–`109:6`)
- **Kaynak:** `surahs/109_kafirun.json` | **Ayet Sayısı:** `6` | **Benzersiz Kök:** `4` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`109:1-6`:** Gerçeğin üstünü örtenlerle bağlılık ve emek çizgisinin hem eylem hem kalıcı tutum düzeyinde kesin ayrılması

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`109:1`** | `ق-و-ل`, `ك-ف-ر`<br>Rasm: `قل يأيها ٱلكفرون` | ق-و-ل ('De ki') ve ك-ف-ر ('gerçeğin üstünü örtenler') Tabula Rasa çekirdeğiyle kuruldu; yasaklı 'kâfir' ve 'inkâr' kullanılmadı. | Açık ve kararlı seslenme tonu; %100 Arı Türkçe, sıfır parantez. |
| **`109:2`** | `ع-ب-د`<br>Rasm: `لا أعبد ما تعبدون` | ع-ب-د I. bab muzâri karşılıklı kullanımı ('boyun eğip emek sunduğunuza' ↔ 'boyun eğip emek sunmam') 1:5 ve 109:3-5 ile tutarlı kuruldu. | Akıcı, açık özne karşıtlığı; sıfır ödünç sözcük ve sıfır tamlama çakışması. |
| **`109:3`** | `ع-ب-د`<br>Rasm: `ولا أنتم عبدون ما أعبد` | ع-ب-د ism-i fâil kalıbı ('boyun eğip emek sunanlardan değilsiniz') salt gelecek zamana daraltılmadan kalıcı tutum olarak işlendi. | Akıcı, duru ve ilk okuyuşta sıfır yanılsamalı Arı Türkçe. |
| **`109:4`** | `ع-ب-د`<br>Rasm: `ولا أنا عابد ما عبدتم` | ع-ب-د mâzî ↔ ism-i fâil ayrımı 109:2-3 ile uyumlu ve kalıcı kimlik kipiyle eksiksiz işlendi. | 109:2-5 simetrisini berrak biçimde kuran %100 Arı Türkçe. |
| **`109:5`** | `ع-ب-د`<br>Rasm: `ولا أنتم عبدون ما أعبد` | 109:3 ile %100 birebir Tek Çekirdek ve ifade tutarlılığı korundu. | Ayetin yinelenen kesin kapanış ritmi aynen yansıtıldı. |
| **`109:6`** | `د-ي-ن`<br>Rasm: `لكم دينكم ولى دين` | لِـ tahsis vektörü ve د-ي-ن ('bağlılık yasası') yasaklı 'din' terimine sapmadan ve 1:4 / 107:1 çekirdeğiyle uyumlu kuruldu. | Kural 13 uyarınca orijinal devrik tahsis yapısı ('Size ..., bana da ...') aynen korundu; %100 Arı Türkçe. |

---

## 110. Nasr Suresi (النصر — `110:1`–`110:3`)
- **Kaynak:** `surahs/110_nasr.json` | **Ayet Sayısı:** `3` | **Benzersiz Kök:** `15` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`110:1-3`:** Allah'ın etkin yardımı ve açılımıyla insanların bölük bölük bağlılık yasasına girişi karşısında övgüyle yüceltme ve kusur örtüsü dileme

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`110:1`** | `ج-ي-أ`, `ن-ص-ر`, `أ-ل-ه`, `ف-ت-ح`<br>Rasm: `إذا جاء نصر ٱلله وٱلفتح` | ج-ي-أ ('geldiğinde'), ن-ص-ر ('etkin yardımı'), أ-ل-ه ('Allah'ın') ve ف-ت-ح ('o açılım' — ek sıfat yok) tam çekirdekleriyle kuruldu. | 110:2-3'e kesintisiz bağlanan duru Türkçe; sıfır parantez ve sıfır ödünç sözcük. |
| **`110:2`** | `ر-أ-ي`, `ن-و-س`, `د-خ-ل`, `د-ي-ن`, `أ-ل-ه`, `ف-و-ج`<br>Rasm: `ورأيت ٱلناس يدخلون فى دين ٱلله أفواجا` | ر-أ-ي, ن-و-س, د-خ-ل فِي, د-ي-ن ve ف-و-ج ('bölük bölük') 109:6 ile %100 ifade birliği içinde işlendi; yasaklı 'din' dışlandı. | Akıcı yan cümle ritmi; ilk okuyuşta sıfır tamlama yanılsaması ve %100 Arı Türkçe. |
| **`110:3`** | `س-ب-ح`, `ح-م-د`, `ر-ب-ب`, `غ-ف-ر`, `ك-و-ن`, `ت-و-ب`<br>Rasm: `فسبح بحمد ربك وٱستغفره إنه كان توابا` | فَـ ardışıklığı, س-ب-ح ↔ ح-م-د Furûku, غ-ف-ر X. bab ('yanlışları örten koruma dile' — çapraz ق-ص-ر 'kusur' dışlandı) ve ت-و-ب mübalâğası eksiksiz kuruldu. | Arapça 've' ve çapraz 'kusur' temizlenerek %100 Arı Türkçe ve akıcı ritim sağlandı. Kural 14: Farsça 'hemen' -> Arı Türkçe 'artık' (فَـ). |

---

## 111. Mesed Suresi (المسد — `111:1`–`111:5`)
- **Kaynak:** `surahs/111_mesed.json` | **Ayet Sayısı:** `5` | **Benzersiz Kök:** `15` | **Sürüm:** `v1.1`

### Mesânî Blok Mimarisi
- **`111:1-5`:** Alev Babasının tüm girişim ve birikimlerinin boşa çıkışı ile kendisi ve yakacak odun taşıyan eşinin tutuşturdukları ateşin karşılığına uğramaları

### İki Kademeli Denetim Tablosu

| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |
| :---: | :--- | :--- | :--- |
| **`111:1`** | `ت-ب-ب`, `ي-د-ي`, `أ-ب-و`, `ل-ه-ب`<br>Rasm: `تبت يدا أبى لهب وتب` | ت-ب-ب ikili tekrarı ('gücü kesilip boşa çıktı' ↔ 'tükenişe uğradı') ve أ-ب-و ل-ه-ب kök bağı 111:3 ile birebir yankı içinde kuruldu. | Geleneksel kalıptan arınmış vurucu Arı Türkçe; sıfır parantez. |
| **`111:2`** | `غ-ن-ي`, `م-و-ل`, `ك-س-ب`<br>Rasm: `ما أغنى عنه ماله وما كسب` | غ-ن-ي IV. bab + عَنْ ('savuşturmaya yetmedi'), م-و-ل ('biriktirdiği varlığı') ve ك-س-ب ('emekle kazandıkları') tam çekirdekleriyle kuruldu. | Bozuk deyim ('ondan yana') giderilerek berrak ve güçlü Arı Türkçe sağlandı. |
| **`111:3`** | `ص-ل-ي`, `ن-و-ر`, `ل-ه-ب`<br>Rasm: `سيصلى نارا ذات لهب` | سَـ, ص-ل-ي, ن-و-ر ve ل-ه-ب ('alevli' ↔ 111:1 'Alev Babası') sure içi tam kök simetrisiyle kuruldu. | Kısa, tutarlı ve sarsıcı Türkçe. |
| **`111:4`** | `م-ر-أ`, `ح-م-ل`, `ح-ط-ب`<br>Rasm: `وٱمرأته حمالة ٱلحطب` | م-ر-أ, ح-م-ل mübalâğa ve ح-ط-ب ('yakacak odun') Kural 15 uyarınca sıfır ek sıfatla kuruldu. | 111:3'e doğal bağlanan yalın Arı Türkçe. |
| **`111:5`** | `ج-ي-د`, `ح-ب-ل`, `م-س-د`<br>Rasm: `فى جيدها حبل من مسد` | ج-ي-د ('Boynunda'), ح-ب-ل ('urgan') ve م-س-د ('sımsıkı bükülmüş örgüden') Kural 15 uyarınca sıfır ek sıfatla kuruldu. | Orijinal devrik konum vurgusu korundu; %100 Arı Türkçe. |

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
