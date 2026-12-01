# FAZ 2 — 6 AJANLI KONSEY VE İKİ KADEMELİ DENETİM NOTLARI
## Sıfır Önyargılı Mesânî Kur'an Meali (Tabula Rasa v3.0)

> **İlerleme Durumu:** `1 / 114` Tam Sure | `7 / 6.236` Ayet | `PROMPT.md` (9 Anayasal Kırmızı Çizgi) & `tools/QUALITY_CONSTITUTION.md` (15 Kural) Onaylı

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
