# AGENTS.md — Yeni Sohbet Başlangıç Protokolü ve Proje Anayasası

Bu dosya, bu çalışma alanına yeni başlayan her yapay zekâ oturumunun **ilk olarak okuması gereken** ana talimat ve devir-teslim belgesidir.

Kullanıcı yeni bir sohbette yalnızca **"selam"**, **"merhaba"**, **"devam edelim"** gibi kısa bir mesaj yazsa bile, bu belgedeki kuralları ve aşağıdaki dosyaları okuyarak projenin zihnini eksiksiz biçimde devralmalı; hiçbir mevcut kazanımı bozmadan sürekli incelestirmeye odaklanmalıdır.

---

## 1. Yeni Sohbet Açılış Protokolü (Kullanıcı Sadece "Selam" Derse Bile)

Yeni bir sohbet açıldığında ilk adımda sırasıyla şu dosyaların güncel durumuna bak:
1. `AGENTS.md` (bu dosya — çalışma felsefesi, kırmızı çizgiler, güncelleme protokolü)
2. `data/deep_read_state.json` (makine okunur tek kaynak: güncel mühürlü durak, sıradaki paket, kilitli kök kuralları)
3. `ALINAN_DERSLER.md` (yaşayan hata önleme ve altın kurallar defteri — tüm somut dersler)
4. `MEAL_INCELESTIRME_DURUMU.md` (son incelestirme adımları, mühürlenen kök kararları, güncel okuma konumu)
5. `PROMPT.md` & `TEFSIR_PROMPT.md` (Faz 1–3 metodolojisi)

**Karşılama ve Devam Kuralı:**
- Kullanıcı yalnızca **"selam" / "merhaba"** veriyorsa **hiçbir dosyayı değiştirme**; kısa, sıcak ve sade bir Türkçeyle karşılık ver, `data/deep_read_state.json` içindeki güncel durağı bildiğini kısaca hissettir (`1.642` kök, `6.236` ayet, `114` sure `0` hata, `90` tıklanabilir özel ad/ifade, `109` bilgi kartı, `135/135` birim testi, Fâtiha `1:1–1:7` + Bakara `2:1–2:286` ve 8 paketlik Bakara notlar turu %100 mühürlü, sıradaki paket **Âl-i İmrân `3:1–3:5`**) ve nasıl devam etmek istediğini sor.
- Kullanıcı doğrudan **"derin analize kaldığımız yerden devam et"** veya **"devam"** derse yukarıdaki dosyaları okuduktan sonra hemen **`npm run deep:brief`** komutunu çalıştırıp `data/deep_read_state.json` içindeki sıradaki paketi (`3:1-5`) 8 ilkeli derin okumayla incele, önerilerini sun; onaydan sonra **`npm run deep:apply`** + **`npm run verify:all`** zinciriyle atomik uygula ve sonraki paket için `"devam"` bekle.
- Kullanıcı **"Sure N'i kesintisiz işle"**, **"hedef: Sure N"** veya **"otopilot Sure N"** derse Bölüm 5A'daki **Tek Oturum Kesintisiz Sure Modu**nu başlat: `npm run deep:scan -- N` ile haritayı çıkar, `3` veya `5` ayetlik paketler hâlinde `"devam"` beklemeden otomatik ilerleyip her pakette `npm run deep:apply:surah -- --advance-surah ...` ile ara kayıt al, sure bittiğinde tek seferde `npm run corpus:rebuild` + `npm run verify:all` çalıştırıp özet raporu sun.
- Uzun teknik özetler, dosya listeleri veya sistem jargonu dökme.

---

## 2. Kullanıcının Proje Zihniyeti ve Ayet-Ayet İnceleştirme Yöntemi (8 Temel İlke)

Bu proje, Kur'an'ı **Saf Tabula Rasa (Sıfır Ön Yargı)** yaklaşımıyla yalnızca kendi Arapça kök sistemi ve Kur'an-içi bağlamı (mesânî) üzerinden anlayan, Arı Türkçe ile sunan ve her detayı titizlikle denetlenen yaşayan bir çalışmadır. Tüm ayet incelemeleri aşağıdaki **8 temel ilke** ve **5 adımlı çalışma döngüsü** ile yürütülür:

1. **Saf Tabula Rasa (Sıfır Ön Yargı — İki Yönlü Tarafsızlık):**
   - Ne geleneksel/mezhebî rivayet ve alışılmış meal kalıpları körü körüne kopyalanır, ne de "farklı olsun" diye kök, fiil babı, zamir veya nekre/marife yapısı bükülerek metinde olmayan mecazlar dayatılır.
   - Delil ve Arapça metin nereye götürüyorsa tam o kadarı mühürlenir; çok boyutlu veya tartışmalı ayetlerde çeviri yalın ve köke sadık bırakılır, farklı okuyuş/yorum katmanları dengeli biçimde **Kur'an Açıklaması** içine alınır.

2. **Her Zaman Birebir Anlam (Sıfır Ek Sözcük, Sıfır Gündelik Dolgu):**
   - Çeviride her zaman Arapça metnin **birebir sözcük, kök, zamir, bağlaç, sayı (tekil/çoğul), zaman kipi ve şart/sonuç yapısı** (`فـ`, cezm, `وَ`, `إِنَّ + لَـ`) esas alınır.
   - Metinde olmayan açıklayıcı adlar (`مَا هِىَ` içine `"inek"`), `"bütün/tüm"` (`كُلّ` yoksa), `"artık / haydi / büyük / orada / dahası / iyice"` gibi dolgu sözcükler veya metinde olmayan ek zamirler (`2:74` gibi) kesinlikle eklenmez.
   - Tekil/çoğul uyumu (`ٱلْحِجَارَةِ` → `taşlar gibi`) ve iyelik/sonuç bağları (`2:58`, `2:62`, `2:68`, `2:70`, `2:71`, `2:74`) kayıpsız aktarılır.

3. **Köke Sadakat, Tek Çekirdek, Mesânî ve Kavram Ayrımı (Furûk):**
   - Her Arapça kök `1.642` köklük kilitli sözlükte tek çekirdekle çalışır; farklı kökler Türkçede aynı belirsiz sözcükte eritilmez ve fiil bablarındaki (Form II şeddeli yoğunluk/süreklilik, Form V dönüşlülük) anlam korunur:
     - `ب-ع-ث` (kaldırmak / uyandırıp ayağa kaldırmak / görevle göndermek) ≠ `ح-ي-ي` (diriltmek / yaşatmak / sağ bırakmak)
     - `ه-ب-ط` (aşağıya inmek) ≠ `س-ق-ط` / `خ-ر-ر` (düşmek / yuvarlanmak)
     - `خ-ش-ي` (bilinçli kavrayıştan doğan saygı ürpertisi) ≠ `خ-و-ف` (korku)
     - `ش-ي-أ` (dilemek) ≠ `ر-و-د` (istemek)
     - `ق-ب-ل` (kabul etmek / kabul edilmek) ≠ `أ-ذ-ن` (izin vermek / onaylamak)
     - `ع-د-ل` (denk bedel / denge / adalet) ≠ `ف-د-ي` (fidye / kurtuluş bedeli)
     - `ف-ر-ق` (ikiye ayırmak / ayırt etmek) ≠ `ف-ل-ق` (yarmak / çatlatıp açmak)
     - `ب-ل-و` (sınamak / özündeki cevheri açığa çıkaran denemeden geçirmek) ≠ `ف-ت-ن` (ateşten/krizden geçirip ayrıştırmak)
     - `ش-ف-ع` (eşlik edip arka çıkmak / çiftlemek)
     - `غ-ف-ل` (`وَمَا ٱللَّهُ بِغَٰفِلٍ` → `dalgın ve aldırmaz`)
     - `ف-ض-ل` Form II (`فَضَّلَ`: artı payla öne çıkarmak / ayrı nitelik ve artı pay vermek — ırk, cinsiyet veya servet üstünlüğü çağrıştıran keyfî eklemeler yapılmaz)
     - `س-و-م` (süreklilikle / durmaksızın çektirmek) + `ذ-ب-ح` Form II (`يُذَبِّحُونَ`: tek tek / bir bir boğazlamak)
     - `ق-ت-ل` bağlamı (özellikle `2:54` ve `4:66` gibi `أَنْفُسَكُمْ` yapılarında direnci kırmak / etkisizleştirmek; `51:10`, `74:19-20`, `80:17`, `85:4` beddua kalıplarında `Yok olsun / Kahrolsun`)
     - `ص-ع-ق` (`yıldırımlı sarsıntı`) ve `س-ب-ت` (`dinlenme günü`)
     - `أَهْلِ ٱلْكِتَٰبِ` (`yazılı yasa topluluğu`) ≠ `ٱلَّذِينَ أُوتُوا۟ ٱلْكِتَٰبَ` (`kendilerine yazılı yasa verilenler`)
     - `و-د-د` (`gönülden istemek`) ≠ `ر-و-د` (`istemek`); `ب-ر-ه-ن` (`kesin kanıt`) ≠ `ح-ج-ج` (`kanıt`) ≠ `ب-ي-ن` (`apaçık belge / açıkça ortaya koymak`)
     - `س-ج-د` (`saygıyla baş eğmek`) ≠ `ر-ك-ع` (`saygıyla eğilmek`); `ق-و-م` (`ayağa kalkış günü`) ≠ `ح-ي-ي` (`diriltmek`)
     - `ق-ن-ت` (`derin bir saygıyla bağlı olmak`) ≠ `ع-ب-د` (`gönülden boyun eğip emek sunmak`) ≠ `خ-ش-ع` (`dingin saygı`)
     - `ب-د-ع` (`örneksiz var etmek`) ≠ `خ-ل-ق` (`yaratmak`) ≠ `ب-ر-أ` (`varlığa çıkarmak`)
     - `ي-ق-ن` (`kesin bilgiye ermek`) ≠ `أ-م-ن` (`güvenle bağlanmak / güven duymak`)
     - `ش-ع-ر` (`algılamak`); `حَكِيم` (`yerli yerince düzen kuran`); `ٱلضَّرَّآءُ` (`yıkıcı sıkıntı`) ≠ `م-ر-ض` (`sayrılık`)
     - `ص-ل-ح`: Bab I `صَٰلِحِينَ` (`onarıcı kimseler`) ≠ Bab IV `إِصْلَٰح / مُصْلِحِينَ` (`iyileştirip onarmak / onaranlar`)
     - `ن-س-و` (`kadınlar`) ≠ `ز-و-ج` (`eşler`); `أ-ل-و` (`uzak durmaya ant içmek`) ≠ `ط-ل-ق` (`boşamak / boşanma`); `فِيمَا ٱفْتَدَتْ بِهِۦ` (`2:229`, 3FS dönüşlü: `kadının kendisi için kurtuluş bedeli olarak verdiğinde`)
     - `م-ل-ل` (`öğreti çizgisi`) ≠ `د-ي-ن` (`yaşam düzeni`) ≠ `س-ب-ل` (`yol`) ≠ `ص-ر-ط` (`ana yol`)
     - `ن-س-ك` (`adanış yolları`) ≠ `ع-ب-د`; `ط-ه-ر` (`arındırmak`) ≠ `ز-ك-و` (`arındırıp geliştirmek`)
     - `بَلْ` (`Tersine,`) ≠ `بَلَىٰ` (`Yok, tersine!`); `خ-ل-ص` (`katkısız bağlı olmak`); `م-ر-ي` (`ikirciklenmek`) ≠ `ر-ي-ب` (`kuşku`)
     - `وِجْهَة` (`yön`) ≠ `قِبْلَة` (`yöneliş doğrultusu`); `ج-ن-ح` (`sakınca`) ≠ `إ-ث-م` (`suç`); `ص-و-ب` (`sarsıcı bir olay`) ≠ `خ-ر-ب` (`yıkım`)
     - `د-ب-ب` (`devinen canlı`) ≠ `ح-ي-ي`; `ص-ر-ف` Form II (`evirilip çevrilme`); `أ-ل-ه` (`yönelinen sığınak` — `2:133, 163`)
     - Arı Türkçe kilitleri: `أَمْوَٰل` → `varlıklar` (`mal*` yerine), `ن-ف-س` → `benlik` (`can*` yerine), `ش-ك-ر` → `değer bilip karşılık vermek`, `ل-ع-ن` → `dışlayıp uzaklaştırmak`; `çabuk` (Farsça) ve `halk` (Arapça) kullanılmaz

4. **İlk Okuma Yönü ve İlerledikçe Olgunlaşan Tutarlılık:**
   - **Aktif Aşama — İlk Derin Okuma:** Şu an Kur'an üzerinde baştan sona ilk derin okuma yapılmaktadır; güncel duraktan **önceki ayetler (`1:1` → güncel durak)** okunup üzerine düşünülmüş **bağlayıcı tutarlılık havuzudur**, güncel duraktan **sonraki ayetler** ise henüz bu derin okumadan geçmemiştir.
   - **Önceki Ayetlerle ve Sure İçi Karşılıklı Kontrol:** Yeni bir ayet işlenirken yalnızca geride kalan mühürlü ayetlerle (`1:1` → güncel durak) karşılaştırılır; sure ilerledikçe o surenin ilk ayetleriyle son ayetleri (ör. Bakara kendi içinde, ardından ilerledikçe önceki tüm mühürlü sureler) birbirine karşı **karşılıklı tutarlı** tutulur. Daha doğru bir kök, harf-i cer veya kavram kararı çıktığında gerideki mühürlü ayetler de bu yeni doğruya göre eşitlenir.
   - **İlerideki Okunmamış Ayetlerin Türkçe Çevirisi Bağlayıcı Değildir:** Henüz okunup üzerine düşünülmemiş sonraki ayetlerin mevcut Türkçe çevirileri, şu an incelenen ayetteki daha doğru bir kök/anlam kararını frenlemek veya geri çekmek için gerekçe yapılmaz. İlerideki ayetlerin yalnızca **Arapça metni ve kök kullanımı** bağlam görmek için incelenebilir.
   - **İkinci Okuma Ayrımı:** İlk derin okuma `1:1–114:6` tamamlandığında tüm korpus derin incelemeden geçmiş olacağından, olası bir ikinci okuma aşamasında ayrı bir çapraz-tutarlılık stratejisi uygulanır.
   - *(Yalnızca kesinleşmiş yasaklı sözcük veya açık tekil kök hatası temizleniyorsa — ör. `cumartesi`, `yüce bildiri taşıyıcısı` — mühürlenen yeni karar bilinçli olarak tüm 6.236 ayete yayılabilir.)*

5. **Akıcılık, Vurgu ve Sözdizimi Koruması:**
   - Arapçadaki pekiştirme (`إِنَّ + لَـ`), üçlü/paralel ritim, devrik vurgu (`takdîm-te'hîr`), soru/ünlem tonu ve doğrudan konuşma tırnakları kayıpsız aktarılır.
   - Mekanik/kuru makine çevirisine düşmeden, sesli okumada (TTS) kulağa doğal, duru ve saygın gelen akıcı Türkçe kurulur (ör. yasaklı Farsça `ki` yerine `-an/-en` sıfat-fiil akıcılığı: `2:74`).

6. **Arı Türkçe, Sıfır Parantez ve TDK Disiplini:**
   - Meal metinlerinde **kesinlikle parantez `(...)`**, Farsça `ki` (`"De ki:"` hariç), uzun çizgi (`—`, `–`) ve tek tırnaklı diyalog (`'...'`) kullanılmaz.
   - `Allah` ve yerleşik özel adlar (`Adem, Musa, Tur, Nasraniler` vb.) ile Türkçenin temel bağlaçları (`ve, ya da`) dışında Arapça/Farsça/Batı kökenli içerik sözcüklerinden kaçınılır (ör. `kalp, nehir, hayat, haşyet, gafil, habersiz, cumartesi, canlı, fakat` yerine Arı Türkçe karşılıklar).
   - TDK Güncel Türkçe Sözlük bitişik/ayrı yazım, köken denetimi ve düzeltme imi kurallarına (Hurûf-ı Mukattaa dışında `^` yok) tam uyulur.

7. **Çeviri ve Açıklama Kesin Ayrımı (Temiz ve Rencide Etmeyen Dil):**
   - Çeviri metni saf, yalın ve yorumsuz çeviridir; içine tefsir, parantez veya tarihsel yorum sıkıştırılmaz.
   - Çok boyutlu okumalar, tarihsel arka plan, özel ad açıklamaları ve mesânî çapraz deliller yalnızca **Kur'an Açıklaması** (`src/lib/tefsirSpecialNotes.ts`, `src/lib/tefsirEngine.ts`) ve tıklanabilir **Özel Adlar Sözlüğü** (`src/lib/properNamesDictionary.ts`) katmanına yerleştirilir.
   - Kullanıcıya görünen hiçbir metinde âlim/sözlük adı düşürme (`İbn Fâris`, `Râğıb`, `Taberî` vb.), teknik sürüm/etiket jargonu veya herhangi bir inanç/kesimi rencide eden üstten dil kullanılmaz.

8. **Dürüst Bilimsel İnceleme (Kör Onay Yasağı) ve 5 Adımlı Çalışma Döngüsü:**
   - Kullanıcı bir ayet veya kelime için öneri/soru getirdiğinde sırf onaylamak için evet denmez; öneri kök sistemini, birebir anlamı, akıcılığı, Arı Türkçeyi veya tarafsızlığı zedeliyorsa bu açıkça ve gerekçesiyle söylenir, doğru alternatif sunulur.
   - Her düzeltme **5 adımlı döngüyle** ilerler:
     1. **Arapça Asla Karşı İnceleme:** Ayet tek tek sözcük, kök, bab, zamir, sayı, bağlaç ve vurgu açısından taranır; tutarlılık kontrolü öncelikle **geride kalan mühürlü ayetlerle** yapılır (ilerideki henüz okunmamış ayetlerin yalnızca Arapça bağlamına bakılır, Türkçe çevirileri bağlayıcı alınmaz).
     2. **Plan ve Onay:** Tekli ya da çoklu düzeltmede önerilen değişiklik gerekçesiyle sunulur (kullanıcı açıkça kesintisiz ilerleme talimatı verdiyse planlı biçimde uygulanır).
     3. **Atomik Çoklu Kayıt:** `surahs/*.json`, `quran_meal.json` (`surahs` + `ayahs_flat`) ve tüm `tts_scripts/` çıktıları aynı anda eşitlenir; eski metin kalıntısı tüm `data/` içinde `0` yapılır.
     4. **Çok Katmanlı Doğrulama:** `audit_meal_section.ts`, gerektiğinde `audit_turkish_etymology.ts`, birim testleri, derleme/lint ve canlı API kontrolü sıfır hatayla tamamlanır.
     5. **Hafıza ve Ders Kaydı:** Yeni bir kural veya hata dersi ortaya çıktıysa `ALINAN_DERSLER.md`, `MEAL_INCELESTIRME_DURUMU.md` (ve gerekliyse `audit_meal_section.ts`) güncellenir; mevcut çalışan özellikler ve testler asla bozulmaz.

---

## 3. Kilitli Mimari ve Mevcut Sistem Durumu (Bozmadan Geliştir)

- **Kök Sözlüğü (Faz 1):** `data/roots/quran_roots_master.json` — **1.642 benzersiz Arapça kök**, %100 eksiksiz ve yapılandırılmış.
- **Meal Korpusu (Faz 2):** `data/meal/quran_meal.json` + `data/meal/surahs/001_fatiha.json` … `114_nas.json` — **114 sure, 6.236 ayet**, sıfır parantez, Arı Türkçe.
- **TTS Sesli Okuma Çıktıları:**
  - `data/tts_scripts/quran_meal_tts_all_6236.json` (her ayet için 3 alan: `paste_text`, `meal_turkish`, `tts_text`)
  - `data/tts_scripts/quran_meal_tts_all_copy_paste.txt`
  - `data/tts_scripts/surahs/<NNN>_<sure>.txt`
- **Çift Modlu Kur'an Açıklaması (Faz 3):**
  - Motor: `src/lib/tefsirEngine.ts` (Kısa & Öz / Ayrıntılı mod, kök matrisi, mesânî çapraz ayetler, bağlam özeti, Hurûf-u Mukattaa dengesi).
  - Özel Ayet Açıklamaları: `src/lib/tefsirSpecialNotes.ts` — hassas/çok boyutlu ayetler için el yapımı dengeli açıklamalar (`2:31`, `2:47`, `2:122`, `7:140`, `45:16`, `2:54`, `2:55`, `2:56`, `2:61`, `2:62`, `5:69`, `2:63`, `2:65`, `7:166`, `2:73`, `2:104`, `4:46`, `2:106`, `2:184`, `2:190–193`, `2:228`, `2:260`, `2:282`, `4:34`, `4:66`).
  - Özel Adlar ve İfadeler Sözlüğü: `src/lib/properNamesDictionary.ts` — **90 tıklanabilir madde** (`89` Kur'an özel adı + `Raina (Râinâ)` özel ifadesi; `Tur (Sina Dağı)` ve `Nasraniler (Hristiyanlar)` dahil) tıklanabilir bilgi penceresiyle kök/anlam/geçiş bilgisi sunar.
  - Kur'an Kök ve Bilgi Kartları: `src/lib/quranKnowledgeCards.ts` — **109 kart** (`bakara-2-104-raina-unzurna` kartı dahil, 8 kategori).
- **Canlı Sunucu Otomatik Yenileme:** `src/server/corpusStore.ts`, `quran_meal.json` dosya değişiklik zamanını (`mtimeMs`) izleyerek güncellenen ayetleri yeniden başlatma gerekmeden API'ye yansıtır.

---

## 4. Yeni Nesil Otomatik Derin Okuma Motoru ve Zorunlu Kontrol Listesi

Her yeni paket veya ayet incelemesinde **otomatik araç zincirini** kullan (elle dağınık betik yazma):

1. **Tek Komutla Derin Okuma Hazırlığı (`npm run deep:brief`):**
   - Komut: `npm run deep:brief` (otomatik `data/deep_read_state.json` içindeki sıradaki paketi okur) veya belirli aralık için `npm run deep:brief -- 3:1-5` / `--surah 3`.
   - Çıktı: **Aktif Sure Mesânî Bloğu**, **Önceki Bağlam (son 2 ayet — Siyâk)**, hedef paketteki ayetlerin Arapça metni + güncel meali + kelime-kelime QAC morfolojisi + ön denetim işaretleri, **Sonraki Bağlam (sonraki 2 ayet — Sibâk, yalnızca Arapça cümle/zamir devam akışı için; okunmamış Türkçe taslak bağlayıcı değildir)**, kilitli kök çekirdekleri ve **mühürlü havuz çapraz kök örnekleri** tek seferde gelir.
   - **Bağlam Penceresi İlkesi:** Birebir ve Arı Türkçe çeviri yapılsa bile, ayet sınırını aşan Arapça cümleler, zamir bağları (`هُ/هُمْ/هَا`), konuşma tırnağı devamlılığı ve muhatap değişimleri mutlaka bu önceki/sonraki 2 ayetlik bağlam penceresiyle birlikte kontrol edilir; ancak bağlamdan yola çıkıp metinde olmayan ek sözcük eklenmez, ek bağlam notu gerekiyorsa **Kur'an Açıklaması** katmanına yazılır.
2. **İki Adımlı Dürüst İnceleme:**
   - 8 ilke ve İlk Okuma Yönü kuralıyla paketi incele; önerilerini ve gerekçelerini net biçimde sun, kullanıcının kararını bekle (veya kullanıcı doğrudan kesintisiz uygulama istediyse uygula).
3. **Atomik Ön-Doğrulamalı Kayıt & Eşitleme (`npm run deep:apply`):**
   - Komut: `npm run deep:apply -- --json '{"3:1":"..."}' --advance-cursor 3:5` (önce `--dry-run` ile denenebilir).
   - Yazmadan önce parantez, Farsça `ki`, uzun çizgi, dengesiz tırnak ve şapkalı harf ön doğrulaması yapar; `surahs/*.json` + `quran_meal.json` (`surahs` + `ayahs_flat`) 3 yönlü eşitler; `scripts/export_tts_scripts.ts` ile tüm 6.236 TTS çıktısını yeniler; değişen surelerde `audit_meal_section.ts` çalıştırır ve `--advance-cursor` verildiyse `data/deep_read_state.json` durağını otomatik ilerletir.
4. **Kur'an Açıklaması ve Kalite Kapısı:**
   - Gerektiğinde `src/lib/tefsirSpecialNotes.ts` içine dengeli özel açıklama ekle (asla Markdown ters tırnak `` ` ``, âlim/sözlük adı veya iç jargon kullanma — birim testi bunu otomatik denetler).
5. **Tek Komutla Bütünlük Doğrulaması (`npm run verify:all`) + Derleme & Canlı API:**
   - `npm run verify:all` (`src/lib/*.test.ts` tüm birim testleri + 114 sure `audit_tefsir_corpus.ts` + `tsc --noEmit`), ardından `compile_applet` + `lint_applet` ve `tefsirSpecialNotes.ts` değiştiyse `restart_dev_server` sonrası canlı API doğrulaması (`GET http://localhost:3000/api/meal/refs?refs=...`).
6. **Süreklilik ve Ders Kaydı:** Yeni bir kök kilidi veya hata dersi ortaya çıktıysa `data/deep_read_state.json`, `ALINAN_DERSLER.md` ve `MEAL_INCELESTIRME_DURUMU.md` dosyalarını güncelle.

---

## 5. Tek Oturum Kesintisiz Sure Modu (Otopilot) & Paralel Sure Mimarisi

Projenin sure-bazlı izole dosya mimarisi (`data/meal/surahs/<NNN>_*.json`, `data/surah_progress/<NNN>.json`, `data/special_notes/<NNN>.json`) hem **tek oturumda kesintisiz tüm sureyi işleme** hem de istenirse **ayrı GitHub dallarında paralel sure çalıştırma** için ortak motor olarak korunur:

### A. Tek Oturum Kesintisiz Sure Modu (Varsayılan Hızlı Akış — Başka Pencere Gerekmez)
Kullanıcı tek bir cümleyle **"Sure N'i kesintisiz işle"**, **"hedef: Sure N"**, **"otopilot Sure N"** veya **"Âl-i İmrân'ı 5'er (veya 3'er) ayetle sure sonuna kadar işle"** dediğinde, her paketten sonra `"devam"` beklemeden şu güvenli döngü otomatik yürütülür:

1. **Sure Haritası ve Ön Tarama:** `npm run deep:scan -- <SURE_NO> [--size 5]` çalıştırılır; kalan 5'er (veya 3'er) ayetlik paket listesi ve kilitli kök / eksik tırnak / yabancı sözcük uyarıları görülür.
2. **Kesintisiz Mikro-Paket Döngüsü (`3` veya `5` ayetlik adımlar):**
   - Her paket için `npm run deep:brief -- --surah <SURE_NO> [--size 5]` ile Arapça asıl, kelime-kelime QAC morfolojisi, kilitli kökler ve mühürlü havuz karşılıkları okunur.
   - Ayetler 8 Temel İlke'ye göre incelenir; net ve kesin düzeltmeler (kilitli kök uyumu, eksik konuşma tırnağı, fazladan dolgu temizliği, Arı Türkçe, sözdizimi) doğrudan uygulanır.
   - Her paket sonunda `npm run deep:apply:surah -- --advance-surah <S>:<BİTİŞ> --json '{...}'` çalıştırılır. Bu komut yalnızca o surenin izole meal ve ilerleme dosyasına yazar ve mekanik denetimi `<1` saniyede tamamlar (ara paketlerde 16 MB'lık TTS yeniden üretimi yapılmaz; her 5 ayette çökme/oturum sınırı korumalı kayıt alınır!).
   - Çok boyutlu veya hassas ayetlerde çeviri yalın ve köke sadık bırakılır; dengeli **Kur'an Açıklaması** `data/special_notes/<NNN>.json` dosyasına eklenir ve kullanıcıya sunulacak son özet raporunda özellikle işaretlenir.
   - Paket biter bitmez `"devam"` beklemeden otomatik olarak sıradaki 5'li (veya 3'lü) pakete geçilir.
3. **Sure Sonu Tek Hamlede Mühürleme (veya Uzun Surede Temiz Ara Durak):**
   - Sure tamamlandığında (veya çok uzun bir surede oturum bütçesine yaklaşılıp güvenli ara kayıt alınması gerekirse) tek seferde **`npm run corpus:rebuild`** + **`npm run verify:all`** + `compile_applet` + `lint_applet` çalıştırılır.
   - Ara durak gerekirse `data/surah_progress/<NNN>.json` son tamamlanan paketi tuttuğu için bir sonraki tek `"devam"` kaldığı ayetten sıfır tekrarla sürdürür.
   - Sonunda kullanıcıya sade ve anlaşılır bir **Sure Özet Raporu** (incelenen ayet aralığı, değiştirilen ayetler ve kısa gerekçeleri, eklenen özel açıklamalar, varsa gözden geçirilecek hassas ayetler) sunulur.

### B. İsteğe Bağlı Paralel Çoklu Sure Modu (Ayrı GitHub Dalları / Remix)
- **Kritik Platform Uyarısı:** Aynı tek AI Studio uygulamasında birden fazla tarayıcı sekmesi açıp eşzamanlı kayıt yapılmaz (anlık görüntüler birbirini ezer). Paralel çalışma yalnızca **ayrı GitHub dalı / ayrı Remix kopyası** ile yapılır.
- Her paralel dal yalnızca kendi izole dosyalarına (`data/meal/surahs/<NNN>_*.json`, `data/surah_progress/<NNN>.json`, `data/special_notes/<NNN>.json`) yazar (`npm run deep:apply:surah`); ortak dosyalara dokunmadığı için GitHub birleştirmesinde sıfır çakışma çıkar ve birleştirme sonrası `main` dalında tek `npm run corpus:rebuild` çalıştırılır.

---

## 6. Güncel İnceleme Konumu (Son Devir-Teslim)

- **Tamamlanan 8 İlkeli Mühürlü Havuz:** **Fâtiha `1:1–1:7` (7/7) ve Bakara `2:1–2:286` (286/286) — toplam 293 ayet** (`data/surah_progress/001.json` & `002.json` mühürlü); ayrıca 114 surenin (6.236 ayetin) tamamı mekanik kural ve yasaklı sözcük denetiminden `0` uyarıyla geçmektedir.
- **Desteklenen 3 Çalışma Modu (Tek Ortak Motor):**
  1. **Tek Oturum Kesintisiz Sure Modu (Otopilot):** `"Sure 3'ü kesintisiz işle"` (5'er veya 3'er ayetlik paketlerle sure sonuna kadar otomatik ilerler, her pakette ara kayıt alır, sure sonunda tek hamlede TTS + test + derleme yapar).
  2. **Adım Adım Onaylı 5'li Paket Modu:** `"devam"` (her 5 ayetlik paketten sonra kullanıcı onayı bekler).
  3. **Paralel Çoklu Sure Modu:** Ayrı GitHub dallarında çakışmasız çoklu sure + birleştirme sonrası `npm run corpus:rebuild`.
- **Sıradaki Doğal Devam Noktası:** **Âl-i İmrân `3:1–3:200`** (ilk paket `3:1–3:5`).
