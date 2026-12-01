# KUR'AN EDAT, HARF-İ CER VE KÖKSÜZ TEMEL KAVRAMLAR HARİTASI
## Tabula Rasa Mesânî Çözümleme Sistemi (v3.1 — Köksüz Katman %100 Tamamlandı)

> [!IMPORTANT]
> Kur'an morfoloji korpusundaki 77.429 kelimenin **49.967'si (%64,53)** 1.642 üçlü/dörtlü Arapça köke (`locked_roots.json`) bağlıdır; kalan **%35,47'lik köksüz katman** ise harf-i cerler, bağlaçlar, edatlar, köksüz ödünç/özel kavramlar, tarihî özel adlar ve Hurûf-u Mukattaa'dan oluşur. Bu harita ve [particles_and_prepositions.json](particles_and_prepositions.json) dosyası, `locked_roots.json` dışında kalan tüm köksüz sözcük katmanını Faz 2 öncesi %100 kilitler.

---

### 1. Temel Harf-i Cerlerin (Yön Vektörlerinin) Mekaniği

| Harf-i Cer | Çekirdek Vektör | Mekanik İşlevi ve Mesânî Karşıtı | Çıpa Ayetler |
| :---: | :--- | :--- | :--- |
| **`بِـ`** | Bitişme, araç, bedel | Eylemin hangi araçla, dayanakla veya bedelle yapışık gerçekleştiğini belirler (`ذَهَبَ` gitti vs `ذَهَبَ بِـ` götürdü). | `1:1`, `2:3`, `2:17` |
| **`فِي`** | İçerme, alan kuşatması | Mekân, zaman veya durumun iç sınırlarını çizer. | `2:2`, `2:11`, `2:179` |
| **`عَلَى`** | Üstten basma, yükümlülük, aleyh | Fiziksel üstünlük, sorumluluk yükü ve aleyhe dönüş (`لِـ` ile tam zıt vektör). | `2:286`, `2:183`, `33:56` |
| **`لِـ`** | Tahsis, aidiyet, lehine, amaç | Bir hakkın/eylemin kime tahsis edildiğini ve kimin yararına işlediğini gösterir (`عَلَى` zıttı). | `1:2`, `2:286`, `51:56` |
| **`إِلَى`** | Varış noktası, hedef ucu | Hareketin veya sürenin uzanıp ulaştığı hedef sınır (`مِنْ` başlangıç vektörünün eşleniği). | `2:156`, `2:187`, `5:6` |
| **`مِنْ`** | Çıkış noktası, parça alma, cins | Başlangıç kaynağı, bütünden parça seçimi (`مِمَّا رَزَقْنَٰهُمْ`) ve olumsuzda kesin genelleme. | `2:3`, `17:1`, `11:6` |
| **`عَنْ`** | Ayrılma, uzaklaşma, yerine geçme | Merkezden kopma, yüz çevirme, savuşturma veya birinin yerine bedel ödeme. | `2:48`, `2:130`, `6:153` |
| **`كَـ`** | Benzetme ve nitelik denkliği | İki olgu arasında ortak özellik köprüsü kurar. | `2:17`, `2:74`, `42:11` |
| **`حَتَّى`** | Son sınır ve kırılma eşiği | Bir sürecin hangi kesin eşiğe kadar sürdüğünü ve nerede kırıldığını belirtir (`95` harf-i cer + `47` başlangıç). | `2:187`, `13:11`, `97:5` |
| **`مَعَ`** | Eşzamanlı birliktelik | Aynı saf, aynı zaman ve destek birlikteliğini kodlar (`159` zarf + `5` harf-i cer). | `2:43`, `2:153`, `94:5` |
| **`وَـ / تَـ (القَسَم)`** | Tanıklık / Ant vektörü | Kozmik ve tarihsel olguları (`وَـ`, `28` geçiş) ya da doğrudan Allah adını (`تَـ`, `9` geçiş) sözün kesin tanığı kılar. | `12:73`, `91:1`, `103:1` |

---

### 2. Bağlaç, Şart, Zaman, Cevap ve Olumsuzlama Furûku

* **`وَ` / `فَـ` / `ثُمَّ`:** `وَ` sırasız birliktelik, `فَـ` arada boşluksuz anlık ardışıklık veya doğrudan neden-sonuç, `ثُمَّ` (`338` geçiş) belirgin zaman/aşama aralığı koyar (`80:21-22`).
* **`إِذَا` / `إِنْ` / `لَوْ` / `مَهْمَا`:** `إِذَا` kesin veya olağan beklenen durum (`5:6` kalktığınızda), `إِنْ` belirsiz/ender olasılık (`5:6` eğer hasta olursanız), `لَوْ` gerçekleşmemiş varsayım (`21:22`), `مَهْمَا` (`7:132`) ise sınırsız kapsam şartı kurar.
* **`إِنَّمَا` / `مَا ... إِلَّا`:** Hükmü yalnızca belirtilen odağa hapseder ve dışındaki tüm ihtimalleri eler (`49:10`).
* **`بَلْ` / `لَٰكِن / لَٰكِنَّ`:** `بَلْ` (`127` geçiş) önceki yanlış sanıyı tamamen iptal edip gerçeğe çevirir (`2:154`); `لَٰكِن` (`130` geçiş) önceki hükmü silmeden ona karşıt bir sınır çizer (`2:12`).
* **`لَا` / `مَا` / `لَمْ` / `لَنْ` / `لَمَّا`:** `لَمْ` geçmişi kesin sıfırlar, `لَنْ` geleceği kesin kapatır (`2:24`), `لَمَّا` ise olumsuzda "henüz değil" (`49:14`), zarfta ise "tam o ana vardığında" anlamını kurar.
* **`قَدْ` / `سَـ` / `سَوْفَ`:** `قَدْ` (`406` geçiş) mâzî önünde kesinleşmiş gerçekleşme (`23:1`), `سَـ` yakın gelecek, `سَوْفَ` (`42` geçiş) geniş vadeli kesin gelecek uyarısı (`102:3-4`) verir.
* **`لَعَلَّ` / `لَيْتَ` / `وَيْكَأَنَّ`:** `لَعَلَّ` (`129` geçiş) ilahî fiil ve buyrukların ardından amaçlanan/beklenen sonucu bildirir (*"olsun diye / ki böylece"*); `لَيْتَ` (`14` geçiş) çaresiz *"keşke"* yakarışı; `وَيْكَأَنَّ` (`28:82`) ise sarsıcı uyanış hayretidir (*"Bak şu işe! Demek ki..."*).
* **`لَوْلَا` (`75` geçiş):** İsim cümlesi önünde engel şartı (*"şayet olmasaydı"*: `2:64`), fiil cümlesi önünde ise kınama/teşvik sorusu (*"neden yapmıyorsunuz / niçin indirilmedi?"*: `6:8`, `27:46`) kurar.
* **`كَلَّا` / `أَلَآ`:** `كَلَّا` (`33` geçiş) yanlış iddiayı tek hamlede kesip atan sert reddetme kilidi (`23:100`, `75:11`); `أَلَآ` (`39` geçiş) muhatabın dikkatini sıçratıp kesin gerçeğe bağlayan açılış edatıdır (`2:12`, `10:62`).
* **`بَلَىٰ` / `نَعَمْ` / `إِى`:** `بَلَىٰ` (`22` geçiş) olumsuzluğu kırıp aksini doğrular (`7:172`), `نَعَمْ` (`4` geçiş) soruyu olduğu gibi onaylar (`7:44`), `إِى` (`10:53`) antla bitişen kesin tanıklık onayıdır.
* **`أَمْ` / `أَوْ` / `أَمَّا` / `إِمَّا`:** `أَوْ` (`280`) düz seçenek, `أَمْ` (`137`) soru içi keskin karşıtlık, `أَمَّا` (`55`) iki grubu ayırma (`3:7`), `إِمَّا` (`23`) zorunlu ikili ayrım (`76:3`) kurar.
* **`مِنْ لَدُنْ` / `لَدَىٰ / لَدَيْـ`:** `لَدَىٰ` (`22` geçiş) göz önünde/huzurda fiilî yakınlık (`12:25`, `40:18`), `مِنْ لَدُنْ` (`18` geçiş) ise aracısız öz kaynaktan taşan ilim, rahmet veya hükmü belirtir (`18:65`, `4:40`).
* **`إِذْ` / `إِذًا` / `يَوْمَئِذٍ` / `ٱلْـَٰٔنَ` / `مَتَىٰ` / `أَيَّانَ` / `أَيْنَ` / `ثَمَّ` / `هُنَالِكَ`:** Zamanı canlı kılma (`إِذْ`), sonuç çıkarımı (`إِذًا`), hesap günü ânı (`يَوْمَئِذٍ`), tam şimdi (`ٱلْـَٰٔنَ`), olağan zaman sorusu (`مَتَىٰ`) vs sarsıcı eşik sorusu (`أَيَّانَ`) ayrımlarını korur.

---

### 3. Korpusta Kök Etiketi Taşımayan / Ödünç Kavramlar (Tam Liste)

#### 3A. Önceki Çekirdek Köksüz Kavramlar (13 Madde)

| Kavram | Geçiş | Etimoloji ve Dilsel Köken | Tabula Rasa Çekirdek Anlamı |
| :---: | :---: | :--- | :--- |
| **`جَهَنَّم`** | **77** | İbranice *Gê-Hinnôm* / Süryanice *Gēhannā* + Arapça derin çukur | Kasıtlı yıkım ve kibir seçimleriyle sürüklenecek derin, yakıcı karşılık çukuru (`2:206`, `67:6-8`). |
| **`تَوْرَاة`** | **18** | İbranice *Tōrāh* (`ي-ر-ه`: yol göstermek, öğretmek, yasa koymak) | Mûsâ'ya ve İsrailoğullarına verilen önceki yazılı yasa ve yön gösterici öğreti (`3:3`, `5:44`). |
| **`إِنْجِيل`** | **12** | Yunanca *euangélion* -> Süryanice/Habeşçe ('iyi haber, müjde') | Îsâ'ya verilen, önceki yasayı doğrulayan aydınlatıcı iyi haber metni (`3:3`, `5:46`). |
| **`وَيْل`** | **40** | Klasik Arapça `و-ي-ل` ('şiddetli yıkım ve çöküş ünlemi') | Gerçeği çarpıtan ve haksızlık edenleri bekleyen ağır yıkım uyarısı (`2:79`, `83:1`, `107:4`). |
| **`ذُو / ذَات / ذَوِي`** | **116** | Proto-Sami `*ḏū` ('sahip olan, üzerinde taşıyan') | Bir niteliği, hakkı veya öz-içeriği bizzat üzerinde taşıyan (`ذُو ٱلْفَضْلِ`, `ذَاتِ ٱلصُّدُورِ`). |
| **`إِبْلِيس`** | **11** | Arapça `أَبْلَسَ` (`ب-ل-س`: umuttan kesilip susakalma) / Yunanca *diábolos* tartışması | Kibirle boyun eğmeyi reddedip umuttan kopan özel figür (`2:34`, `18:50`); `ش-ط-ن` genel sıfatıyla Furûk taşır. |
| **`مَسِيح`** | **11** | İbranice *māšîaḥ* (Strong H4899: 'yağla sürülmüş, özel görevle onaylanmış') / Arapça `م-س-ح` | Meryem oğlu Îsâ'nın özel elçilik unvanı; ilahlaştırmayı kesin reddeden seçilmiş görevli (`3:45`, `5:17`). |
| **`عَدْن`** | **11** | İbn Fâris (`ع-د-ن`: `أصل صحيح يدل على الإقامة`, kalıcı yerleşmek) / İbranice *ʿēden* | Yalnızca `جَنَّٰتُ عَدْنٍ` tamlamasında: geçici değil, kalıcı yerleşim ve sarsılmaz ikamet bahçeleri (`9:72`, `18:31`). |
| **`بَرْزَخ`** | **3** | Klasik Arapça 'ayırıcı perde/engel' / Orta Farsça-Partça ödünç köken | İki ayrı alanın karışmasını önleyen aşılmaz sınır duvarı: iki deniz arası (`25:53`, `55:20`) ve ölüm sonrası geri dönüş engeli (`23:100`). |
| **`جِبْرِيل / مِيكَال`** | **4** | İbranice *Gavrî-ʾēl* ('Allah'ın gücü') ve *Mîḵā-ʾēl* ('Allah'a denk kim var?') | Geleneksel mitoloji tasvirlerinden bağımsız, vahyi indiren ve destek veren görevli elçiler (`2:97-98`, `66:4`). |
| **`سَقَر`** | **4** | Klasik Arapça `سَقَرَتْهُ ٱلشَّمْسُ` ('güneşin kavurup yakması ve sarsması') | Hiçbir şeyi bırakmayan, yüzeyi kavurup değiştiren şiddetli yakıcı karşılık alanı (`54:48`, `74:26-29`). |
| **`فِرْدَوْس`** | **2** | Eski İranca *pairidaēza* ('duvarla çevrili korunaklı bahçe') -> *pardēs* / *parádeisos* | Kuşatılmış, her türlü esenliği barındıran üst düzey korunaklı bahçe konakları (`18:107`, `23:11`). |
| **`صَابِئِين / مَجُوس`** | **4** | Korpusta ayrıca `ص-ب-أ` ve `م-ج-س` köklerinde mühürlü tarihsel adlar | `2:62` ve `5:69` evrensel güven-onarım ilkesi ve `22:17` nihai ayrım bağlamı. |

#### 3B. Tamamlanan Ek Ödünç, Özel, Yapısal ve Sembolik Kavramlar

| Kavram | Geçiş | Etimoloji ve Köken | Tabula Rasa Çekirdek Anlamı |
| :---: | :---: | :--- | :--- |
| **`إِسْتَبْرَق / سُنْدُس`** | **7** | Orta Farsça/Partça *stabr* (kalın parlak) ve *sndws* (ince ipek) | `سُنْدُس` ince yumuşak yeşil kumaş, `إِسْتَبْرَق` kalın sık parıltılı dokuma (`18:31`, `44:53`, `55:54`, `76:21`). |
| **`أَيْكَة / لْـَٔيْكَة`** | **4** | Klasik Arapça 'sık ağaçlık/koruluk' (`26:176`, `38:13` Rasm: `لْـَٔيْكَةِ`) | Şuayb'ın muhatabı olan koruluk bölgesi halkı (`15:78`, `26:176`, `38:13`, `50:14`). |
| **`أَمْس`** | **4** | Klasik Arapça mebnî zaman zarfı ('dün') | Geçici dünyanın dün-bugün kırılganlığı (`10:24`, `28:18-19`, `28:82`). |
| **`تَابُوت`** | **2** | Aramice *tēbūtā* / İbranice *tēvāh* ('korunaklı sandık') | Bebek Mûsâ'nın sandığı (`20:39`) ve İsrailoğulları ant sandığı (`2:248`). |
| **`تَنُّور`** | **2** | Akadca *tinūru* / Sümerce / Aramice ('ocak, fırın, kaynama haznesi') | Tufan kırılma eşiğini bildiren taşma noktası (`11:40`, `23:27`). |
| **`هَيْهَات`** | **2** | Klasik Arapça çekimsiz geçmiş fiil ismi ('ne kadar da uzak!') | Gerçeği örtenlerin dirilişi imkânsız sayan alaycı uzaklaştırması (`23:36`). |
| **`هَاؤُمُ`** | **1** | Klasik Arapça çekimsiz çağrı fiil ismi ('alın, buyurun okuyun!') | Kaydını sağ yanından alanın sevinçli çağrısı (`69:19`). |
| **`أَبَارِيق`** | **1** | Orta Farsça *āb-rēz / ābrīk* ('su döken kulplu-emzikli sürahi') | Kadehler yanında duran dökme ağızlı servis sürahileri (`56:18`). |
| **`يَاقُوت`** | **1** | Yunanca *hyákinthos* -> Süryanice/Farsça ('saf değerli taş') | Duruluk ve parlaklık benzetmesi (`55:58`, mercanla birlikte). |
| **`يَقْطِين`** | **1** | Klasik Arapça ('odunlaşmadan yere yayılan geniş yapraklı bitki') | Bitkin düşen Yûnus'un üzerine hızla gölge veren yayılıcı bitki (`37:146`). |
| **`زَنْجَبِيل`** | **1** | Sanskritçe *śṛṅgaveram* -> Orta Farsça *zangabīl* ('zencefil') | Kâfur serinliğine zıt sıcak, diri ve keskin içecek harmanı (`76:17`). |
| **`نَمَارِق / زَرَابِيّ`** | **2** | İranî/Yakın Doğu döşeme adları: sırt yastıkları vs sergi halıları | `88:15-16` yan yana Furûk: dizili yaslanma minderleri ve serili yumuşak halılar. |
| **`أَيُّهَا / أَيّ / كَأَيِّن / كَمْ / رُبَمَا`** | **247** | Korpus `N` etiketli köksüz seslenme, seçim ve nicelik ögeleri | Doğrudan odaklama (`Ey`), ayırt edici seçim (`Hangisi`), nicelik (`Nice`) ve keskin yüzleşme (`15:2`). |
| **`لَظَىٰ`** | **1** | Klasik Arapça (`تَلَظَّىٰ` `92:14` ile aynı kök çevre): saf yakıcı alev | Deriyi ve uç uzuvları söküp kavuran saf harlı alev (`70:15-16`). |
| **`سَلْسَبِيل`** | **1** | Klasik Arapça *salsāl* ('boğazdan pürüzsüz akan tatlı su') | Esenlik bahçesinde hiç yakmadan akan berrak pınar (`76:18`). |
| **`رَمَضَان`** | **1** | İbn Fâris `ر-م-ض` ('yakıcı güneş ısısı', sıcak dönem ayı adı) | Kur'an'ın indirildiği ve kendini tutma disiplininin uygulandığı ay (`2:185`). |
| **`أَحْمَد`** | **1** | Arapça `ح-م-د` kökünden `أَفْعَل` kalıbı (`مُحَمَّد` ile aynı kök) | Îsâ'nın müjdelediği övgü nitelikli elçi adı (`61:6`). |
| **`هَارُوت / مَارُوت / بَابِل`** | **3** | Akadca *Bāb-ili* ('ilahların kapısı') ve Bâbil'deki iki görevli ad | Yalnızca izne bağlı sınama (`فِتْنَة`) ve ilke uyarısı bağlamı (`2:102`). |
| **`يَأْجُوج / مَأْجُوج`** | **4** | İbranice *Gôg / Māgôg* ve Arapça taşan/alevlenen kalabalık çağrışımı | Yeryüzünde düzeni bozup taşan yıkıcı güçler (`18:94`, `21:96`). |
| **`ٱللَّٰت / ٱلْعُزَّىٰ / مَنَوٰة / يَغُوث / يَعُوق`** | **5** | Ataların taktığı sahte ilah adları (`53:19-23`, `71:23`) | Gerçek kudreti olmayan, insanların hayaliyle adlandırdığı kuru isimler. |
| **`بَكَّة / مَكَّة / سَيْنَآء / سِينِين / ٱلصَّفَا / ٱلْمَرْوَة / عَرَفَٰت / إِرَم / تُبَّع`** | **10** | Arapça ve Sami coğrafi merkezler, işaret noktaları ve eski güç örnekleri | Tarihsel ve coğrafî çıpalar (`2:158`, `2:198`, `3:96`, `23:20`, `44:37`, `48:24`, `89:7`, `95:2`). |

---

### 4. Tarihî Kişi, Elçi, Topluluk ve Coğrafya Adları (`77` Köksüz `PN` Lemması Tam Dökümü)

Korpusun `PN` etiketiyle kök dışı tuttuğu **77** özel ad lemmasının tamamı [particles_and_prepositions.json](particles_and_prepositions.json) içindeki `rootless_core_concepts_in_corpus` ve `rootless_proper_names_and_figures` bölümlerinde Semitik/tarihsel etimolojileri ve Tabula Rasa konumlarıyla **%100** mühürlenmiştir (`آدَم`, `إِدْرِيس`, `نُوح`, `إِبْرَاهِيم`, `آزَر`, `لُوط`, `إِسْمَاعِيل`, `إِسْحَاق`, `يَعْقُوب`, `يُوسُف`, `إِسْرَٰٓءِيل`, `ٱلْيَهُود`, `شُعَيْب`, `مَدْيَن`, `ثَمُود`, `مُوسَىٰ`, `هَارُون`, `فِرْعَوْن`, `هَامَان`, `قَارُون`, `طَالُوت`, `جَالُوت`, `دَاوُد`, `سُلَيْمَان`, `أَيُّوب`, `يُونُس`, `إِلْيَاس`, `ٱلْيَسَع`, `لُقْمَان`, `عِمْرَان`, `زَكَرِيَّا`, `يَحْيَىٰ`, `مَرْيَم`, `عِيسَى`, `عُزَيْر`, `مُحَمَّد`, `زَيْد`, `قُرَيْش`, `ٱلرُّوم`, `سَبَأ`, `ٱلْجُودِيّ`, `يَثْرِب`, `بَدْر`, `حُنَيْن`).

---

### 5. Hurûf-u Mukattaa (`INL` — `14` Kalıp, `29` Sure, `30` Geçiş)

| Rasm-ı Osmânî | Geçiş | Sure / Ayetler | Tabula Rasa Kuralı |
| :---: | :---: | :--- | :--- |
| **`حمٓ`** | **7** | `40:1`, `41:1`, `42:1`, `43:1`, `44:1`, `45:1`, `46:1` | Kurgu/bâtınî şifre eklenmeden özgün harf açılışı olarak korunur. |
| **`الٓمٓ`** | **6** | `2:1`, `3:1`, `29:1`, `30:1`, `31:1`, `32:1` | Hemen ardından gelen Kitap vurgusunu açan harf dizisi. |
| **`الٓر`** | **5** | `10:1`, `11:1`, `12:1`, `14:1`, `15:1` | Özgün harf açılışı (`Elif-Lâm-Râ`). |
| **`طسٓمٓ`** | **2** | `26:1`, `28:1` | Özgün harf açılışı (`Tâ-Sîn-Mîm`). |
| **Tekil 10 Açılış** | **10** | `7:1` (`الٓمٓصٓ`), `13:1` (`الٓمٓر`), `19:1` (`كٓهيعٓصٓ`), `20:1` (`طه`), `27:1` (`طسٓ`), `36:1` (`يسٓ`), `38:1` (`صٓ`), `42:2` (`عٓسٓقٓ`), `50:1` (`قٓ`), `68:1` (`نٓ`) | Hiçbir rivayet/sayısal yorum dayatılmadan kendi harf biçimleriyle korunur. |
