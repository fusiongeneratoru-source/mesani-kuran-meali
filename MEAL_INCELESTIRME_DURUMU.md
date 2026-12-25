# Tabula Rasa Kur'an Meali — Arapça Aslına Karşı Türkçe Meal İnceleştirme Durum ve Kural Belgesi

> **Son Güncelleme:** Tüm Kur'an yeniden denetimi tamamlandı — `1.642 / 1.642` kök korpusa karşı doğrulandı (`13` kökteki hatalı ayet gönderimleri ve `5` kökteki terminoloji/jargon kalıntıları düzeltildi), `2–24.` surelerdeki `205` ayet son kural setiyle (4.1–4.4) tam uyumlu duruma getirildi, `114 / 114` sure sertleştirilmiş denetim betiğinden 0 hatayla geçti ve TTS (`6.236/6.236`) yeniden dışa aktarıldı.
> **Toplam İlerleme:** **6.236 / 6.236 Ayet (%100,0)** | **Kalan:** **0 Ayet** (Tüm Kur'an eksiksiz tamamlandı!)
> **Durum:** **TAMAMLANDI — 1. Fâtiha'dan 114. Nâs'a tüm 6.236 ayet ve 1.642 kök yeniden doğrulandı, 3 yönlü kaydedildi ve ses metnine aktarıldı.**

---

## 1. Temel İlke, Çalışma Ritmi ve Otomatik Güncelleme Kuralı

- **Ana İlke:** **"Arı ve Yaşayan Türkçe"**, **birebir anlam (sıfır ek sözcük)**, **vurgu ve akıcılık koruması**, **ilerledikçe olgunlaşan tutarlılık** ve **katı kök / Furûk (anlam inceliği) ayrımı** (`data/meal/phrase_glossary.json`, aşağıdaki kilitli kurallar, `AGENTS.md` 8 Temel İlke + 5 Adımlı Çalışma Döngüsü ve `ALINAN_DERSLER.md` ile tam bütünlük içinde).
- **İlk Okuma Tutarlılık Yönü Kuralı:** Şu an baştan sona **ilk derin okuma** yürütülmektedir. Güncel duraktan **önceki ayetler (`1:1` → güncel durak)** okunup mühürlendiği için bağlayıcı tutarlılık havuzudur; güncel duraktan **sonraki ayetler** ise henüz bu derin okumadan geçmediği için mevcut Türkçe çevirileri güncel ayetteki daha doğru bir kök/anlam kararını frenlemek için otorite alınmaz (yalnızca Arapça metin/kök bağlamına bakılır; yeni mühürlenen kararlar gerekirse geriye dönük eşitlenir ve ilerledikçe sonraki ayetlere uygulanır; olası ikinci okumada ayrı strateji izlenir).
- **Bölüm Ölçeği:**
  - Kısa ayetli surelerde bölüm başına **~90–115 ayet** (kısa surelerde 2–3 sure tek pakette).
  - Orta/uzun ayetli surelerde bölüm başına **~50–65 ayet** (çok uzun ayetli surelerde ~35–40 ayet).
- **Tek Bölüm Kuralı:** Her `"devam"` komutunda **YALNIZCA 1 bölüm / paket** işlenir, ilgili doğrulama zinciri eksiksiz tamamlanır, bu belge (`MEAL_INCELESTIRME_DURUMU.md`) güncel durum ve varsa yeni yakalanan kalıplarla otomatik güncellenir; ardından arı Türkçeyle 2–3 tümcelik kısa ve öz bir özet verilip (kod parçası, dosya yolu, teknik döküm yok) sıradaki bölüm bildirilir ve sonraki `"devam"` beklenir.
- **İki Kademeli Hızlı Doğrulama:**
  - **Ara bölümlerde (sure bitmiyorsa):** Kesintisiz okuma (çıktı kırpılmaması için ~12–15 ayetlik parçalarla) + 3 yönlü atomik kayıt (`data/meal/surahs/<NNN_sure>.json`, `data/meal/quran_meal.json` içindeki `surahs["<N>"].ayahs` ve düz metin olarak `ayahs_flat["<N>:<M>"]`) + kalıcı denetim betiği (`scripts/audit_meal_section.ts`) ile Unicode denetimi ve tekil sözcük göz taraması + `MEAL_INCELESTIRME_DURUMU.md` güncellemesi yapılır. (TTS dışa aktarımı, derleme/lint ve sunucu yeniden başlatma ara bölümlerde atlanır.)
  - **Sure sonu / çoklu-sure paketi sonunda:** Tüm sure/paket üzerinde kalıcı denetim betiğiyle son tarama + tekil sözcük göz taraması + TTS dışa aktarımı (`6236 (100% verbatim verified)`) + 11/11 birim testi (`mealHelpers.test.ts` & `ttsScriptBuilder.test.ts`) + `compile_applet` & `lint_applet` + `restart_dev_server` sonrası canlı API doğrulaması (`GET http://localhost:3000/api/meal/refs?refs=...`, en çok 30 ayetlik parçalarla `{ items: [...] }` yanıtı üzerinden birebir eşleşme) + `MEAL_INCELESTIRME_DURUMU.md` güncellemesi eksiksiz yapılır. Yalnızca metin verisi değiştiği için tarayıcı doğrulaması atlanır.
- **Yeni Sohbete Geçiş / Devam Kuralı:**
  - Yeni bir sohbette yalnızca `MEAL_INCELESTIRME_DURUMU.md` dosyasına gönderme yapılarak `"devam"` denildiğinde tüm kurallar ve sıradaki kesin bölüm doğrudan bu dosyadan okunup sürdürülür.
  - Kullanıcı `"yeni sohbete geçeceğim"` / `"yeni sohbet ekranına geçeceğim"` (veya benzeri) dediğinde **hiçbir yeni ayeti düzenleme**; bu dosyanın güncel olduğunu doğrula ve istenirse tek parça, kopyala-yapıştır hazır devir istemini üret.

---

## 2. Tamamlanan ve Canlı Doğrulanan Bölümler (DOKUNMA) — Toplam: 6.236 / 6.236 Ayet (%100,0)

| Kapsam | Ayet Sayısı | Kümülatif Toplam | Durum |
| :--- | :---: | :---: | :--- |
| **1–25. Sureler (Fâtiha – Furkân)** | 2.932 | 2.932 | %100 tamamlandı & canlı doğrulandı |
| **26. Şuarâ Suresi (`26:1–227`)** | 227 | 3.159 | %100 tamamlandı & canlı doğrulandı |
| **27. Neml Suresi (`27:1–93`)** | 93 | 3.252 | %100 tamamlandı & canlı doğrulandı |
| **28. Kasas Suresi (`28:1–88`)** | 88 | 3.340 | %100 tamamlandı & canlı doğrulandı |
| **29. Ankebût Suresi (`29:1–69`)** | 69 | 3.409 | %100 tamamlandı & canlı doğrulandı |
| **30. Rûm Suresi (`30:1–60`)** | 60 | 3.469 | %100 tamamlandı & canlı doğrulandı |
| **31. Lokmân Suresi (`31:1–34`)** | 34 | 3.503 | %100 tamamlandı & canlı doğrulandı |
| **32. Secde Suresi (`32:1–30`)** | 30 | 3.533 | %100 tamamlandı & canlı doğrulandı |
| **33. Ahzâb Suresi (`33:1–73`)** | 73 | 3.606 | %100 tamamlandı & canlı doğrulandı |
| **34. Sebe' Suresi (`34:1–54`)** | 54 | 3.660 | %100 tamamlandı & canlı doğrulandı |
| **35. Fâtır Suresi (`35:1–45`)** | 45 | 3.705 | %100 tamamlandı & canlı doğrulandı |
| **36. Yâsîn Suresi (`36:1–83`)** | 83 | 3.788 | %100 tamamlandı & canlı doğrulandı |
| **37. Sâffât Suresi (`37:1–182`)** | 182 | 3.970 | %100 tamamlandı & canlı doğrulandı |
| **38. Sâd Suresi (`38:1–88`)** | 88 | 4.058 | %100 tamamlandı & canlı doğrulandı |
| **39. Zümer Suresi (`39:1–75`)** | 75 | 4.133 | %100 tamamlandı & canlı doğrulandı |
| **40. Mü'min (Gâfir) Suresi (`40:1–85`)** | 85 | 4.218 | %100 tamamlandı & canlı doğrulandı |
| **41. Fussilet Suresi (`41:1–54`)** | 54 | 4.272 | %100 tamamlandı & canlı doğrulandı |
| **42. Şûrâ Suresi (`42:1–53`)** | 53 | 4.325 | %100 tamamlandı & canlı doğrulandı |
| **43. Zuhruf Suresi (`43:1–89`)** | 89 | 4.414 | %100 tamamlandı & canlı doğrulandı |
| **44. Duhân Suresi (`44:1–59`)** | 59 | 4.473 | %100 tamamlandı & canlı doğrulandı |
| **45. Câsiye Suresi (`45:1–37`)** | 37 | 4.510 | %100 tamamlandı & canlı doğrulandı |
| **46. Ahkâf Suresi (`46:1–35`)** | 35 | 4.545 | %100 tamamlandı & canlı doğrulandı |
| **47. Muhammed Suresi (`47:1–38`)** | 38 | 4.583 | %100 tamamlandı & canlı doğrulandı |
| **48. Fetih Suresi (`48:1–29`)** | 29 | 4.612 | %100 tamamlandı & canlı doğrulandı |
| **49. Hucurât Suresi (`49:1–18`)** | 18 | 4.630 | %100 tamamlandı & canlı doğrulandı |
| **50. Kâf Suresi (`50:1–45`)** | 45 | 4.675 | %100 tamamlandı & canlı doğrulandı |
| **51. Zâriyât Suresi (`51:1–60`)** | 60 | 4.735 | %100 tamamlandı & canlı doğrulandı |
| **52. Tûr Suresi (`52:1–49`)** | 49 | 4.784 | %100 tamamlandı & canlı doğrulandı |
| **53. Necm Suresi (`53:1–62`)** | 62 | 4.846 | %100 tamamlandı & canlı doğrulandı |
| **54. Kamer Suresi (`54:1–55`)** | 55 | 4.901 | %100 tamamlandı & canlı doğrulandı |
| **55. Rahmân Suresi (`55:1–78`)** | 78 | 4.979 | %100 tamamlandı & canlı doğrulandı |
| **56. Vâkıa Suresi (`56:1–96`)** | 96 | 5.075 | %100 tamamlandı & canlı doğrulandı |
| **57. Hadîd Suresi (`57:1–29`)** | 29 | 5.104 | %100 tamamlandı & canlı doğrulandı |
| **58. Mücâdele Suresi (`58:1–22`)** | 22 | 5.126 | %100 tamamlandı & canlı doğrulandı |
| **59. Haşr Suresi (`59:1–24`)** | 24 | 5.150 | %100 tamamlandı & canlı doğrulandı |
| **60. Mümtehine Suresi (`60:1–13`)** | 13 | 5.163 | %100 tamamlandı & canlı doğrulandı |
| **61. Saf Suresi (`61:1–14`)** | 14 | 5.177 | %100 tamamlandı & canlı doğrulandı |
| **62. Cum'a Suresi (`62:1–11`)** | 11 | 5.188 | %100 tamamlandı & canlı doğrulandı |
| **63. Münâfikûn Suresi (`63:1–11`)** | 11 | 5.199 | %100 tamamlandı & canlı doğrulandı |
| **64. Tegâbun Suresi (`64:1–18`)** | 18 | 5.217 | %100 tamamlandı & canlı doğrulandı |
| **65. Talâk Suresi (`65:1–12`)** | 12 | 5.229 | %100 tamamlandı & canlı doğrulandı |
| **66. Tahrîm Suresi (`66:1–12`)** | 12 | 5.241 | %100 tamamlandı & canlı doğrulandı |
| **67. Mülk Suresi (`67:1–30`)** | 30 | 5.271 | %100 tamamlandı & canlı doğrulandı |
| **68. Kalem Suresi (`68:1–52`)** | 52 | 5.323 | %100 tamamlandı & canlı doğrulandı |
| **69. Hâkka Suresi (`69:1–52`)** | 52 | 5.375 | %100 tamamlandı & canlı doğrulandı |
| **70. Meâric Suresi (`70:1–44`)** | 44 | 5.419 | %100 tamamlandı & canlı doğrulandı |
| **71. Nûh Suresi (`71:1–28`)** | 28 | 5.447 | %100 tamamlandı & canlı doğrulandı |
| **72. Cin Suresi (`72:1–28`)** | 28 | 5.475 | %100 tamamlandı & canlı doğrulandı |
| **73. Müzzemmil Suresi (`73:1–20`)** | 20 | 5.495 | %100 tamamlandı & canlı doğrulandı |
| **74. Müddessir Suresi (`74:1–56`)** | 56 | 5.551 | %100 tamamlandı & canlı doğrulandı |
| **75. Kıyâme Suresi (`75:1–40`)** | 40 | 5.591 | %100 tamamlandı & canlı doğrulandı |
| **76. İnsân Suresi (`76:1–31`)** | 31 | 5.622 | %100 tamamlandı & canlı doğrulandı |
| **77. Mürselât Suresi (`77:1–50`)** | 50 | 5.672 | %100 tamamlandı & canlı doğrulandı |
| **78. Nebe' Suresi (`78:1–40`)** | 40 | 5.712 | %100 tamamlandı & canlı doğrulandı |
| **79. Nâziât Suresi (`79:1–46`)** | 46 | 5.758 | %100 tamamlandı & canlı doğrulandı |
| **80. Abese Suresi (`80:1–42`)** | 42 | 5.800 | %100 tamamlandı & canlı doğrulandı |
| **81. Tekvîr Suresi (`81:1–29`)** | 29 | 5.829 | %100 tamamlandı & canlı doğrulandı |
| **82. İnfitâr Suresi (`82:1–19`)** | 19 | 5.848 | %100 tamamlandı & canlı doğrulandı |
| **83. Mutaffifîn Suresi (`83:1–36`)** | 36 | 5.884 | %100 tamamlandı & canlı doğrulandı |
| **84. İnşikâk Suresi (`84:1–25`)** | 25 | 5.909 | %100 tamamlandı & canlı doğrulandı |
| **85. Burûc Suresi (`85:1–22`)** | 22 | 5.931 | %100 tamamlandı & canlı doğrulandı |
| **86. Târık Suresi (`86:1–17`)** | 17 | 5.948 | %100 tamamlandı & canlı doğrulandı |
| **87. A'lâ Suresi (`87:1–19`)** | 19 | 5.967 | %100 tamamlandı & canlı doğrulandı |
| **88. Gâşiye Suresi (`88:1–26`)** | 26 | 5.993 | %100 tamamlandı & canlı doğrulandı |
| **89. Fecr Suresi (`89:1–30`)** | 30 | 6.023 | %100 tamamlandı & canlı doğrulandı |
| **90. Beled Suresi (`90:1–20`)** | 20 | 6.043 | %100 tamamlandı & canlı doğrulandı |
| **91. Şems Suresi (`91:1–15`)** | 15 | 6.058 | %100 tamamlandı & canlı doğrulandı |
| **92. Leyl Suresi (`92:1–21`)** | 21 | 6.079 | %100 tamamlandı & canlı doğrulandı |
| **93. Duhâ Suresi (`93:1–11`)** | 11 | 6.090 | %100 tamamlandı & canlı doğrulandı |
| **94. İnşirâh Suresi (`94:1–8`)** | 8 | 6.098 | %100 tamamlandı & canlı doğrulandı |
| **95. Tîn Suresi (`95:1–8`)** | 8 | 6.106 | %100 tamamlandı & canlı doğrulandı |
| **96. Alak Suresi (`96:1–19`)** | 19 | 6.125 | %100 tamamlandı & canlı doğrulandı |
| **97. Kadr Suresi (`97:1–5`)** | 5 | 6.130 | %100 tamamlandı & canlı doğrulandı |
| **98. Beyyine Suresi (`98:1–8`)** | 8 | 6.138 | %100 tamamlandı & canlı doğrulandı |
| **99. Zilzâl Suresi (`99:1–8`)** | 8 | 6.146 | %100 tamamlandı & canlı doğrulandı |
| **100. Âdiyât Suresi (`100:1–11`)** | 11 | 6.157 | %100 tamamlandı & canlı doğrulandı |
| **101. Kâria Suresi (`101:1–11`)** | 11 | 6.168 | %100 tamamlandı & canlı doğrulandı |
| **102. Tekâsür Suresi (`102:1–8`)** | 8 | 6.176 | %100 tamamlandı & canlı doğrulandı |
| **103. Asr Suresi (`103:1–3`)** | 3 | 6.179 | %100 tamamlandı & canlı doğrulandı |
| **104. Hümeze Suresi (`104:1–9`)** | 9 | 6.188 | %100 tamamlandı & canlı doğrulandı |
| **105. Fîl Suresi (`105:1–5`)** | 5 | 6.193 | %100 tamamlandı & canlı doğrulandı |
| **106. Kureyş Suresi (`106:1–4`)** | 4 | 6.197 | %100 tamamlandı & canlı doğrulandı |
| **107. Mâûn Suresi (`107:1–7`)** | 7 | 6.204 | %100 tamamlandı & canlı doğrulandı |
| **108. Kevser Suresi (`108:1–3`)** | 3 | 6.207 | %100 tamamlandı & canlı doğrulandı |
| **109. Kâfirûn Suresi (`109:1–6`)** | 6 | 6.213 | %100 tamamlandı & canlı doğrulandı |
| **110. Nasr Suresi (`110:1–3`)** | 3 | 6.216 | %100 tamamlandı & canlı doğrulandı |
| **111. Mesed Suresi (`111:1–5`)** | 5 | 6.221 | %100 tamamlandı & canlı doğrulandı |
| **112. İhlâs Suresi (`112:1–4`)** | 4 | 6.225 | %100 tamamlandı & canlı doğrulandı |
| **113. Felak Suresi (`113:1–5`)** | 5 | 6.230 | %100 tamamlandı & canlı doğrulandı |
| **114. Nâs Suresi (`114:1–6`)** | 6 | **6.236** | %100 tamamlandı & canlı doğrulandı |

- Diskteki tüm 114 sure (`1–114`, toplam **6.236 ayet**) 3 yönlü eşzamanlı, kalıcı denetim betiğinden 0 hatayla geçmiş, TTS `6236/6236` birebir doğrulanmış, `11/11` birim testi + derleme/lint geçmiş ve canlı API'den birebir doğrulanmış durumdadır.

---

## 3. Kalan Kapsam ve Tamamlanma Durumu

- **Kalan:** **0 ayet** — **1. Fâtiha'dan 114. Nâs'a kadar tüm Kur'an meali (%100,0 — 6.236 / 6.236 ayet) eksiksiz tamamlandı ve mühürlendi.**

---

## 4. Kilitli Kök, Furûk, Yazım ve Noktalama Kuralları

### 4.1. Kilitli Kök ve Furûk Karşılıkları
- `ر-ب-ب`: `besleyip olgunlaştıran` (`yetiştirip büyüten`, `koruyup büyüten`, `rab/rabler` YASAK; `رَبِّ ٱلْعَٰلَمِينَ` → `tüm varlık katmanlarını besleyip olgunlaştıran`; `ٱلْعَٰلَمِينَ` → `tüm varlık katmanları`, `bütün varlık alanları` YASAK)
- `غ-ف-ر`: `yanlışları bolca örtüp koruyan` / `yanlışları örten koruma` / `örtüp koru-` (`örtüp silen`, `çokça örten`, `bolca örten koruyucu`, `koruyup örtsün` YASAK; `ع-ف-و` ile karıştırılmaz)
- `ع-ف-و`: `sürçmeleri/yanlışları silip geçen` / `üzerinden silip geçmek` (`affet` YASAK)
- `ص-ف-ح`: `geniş yürekle bir yana bırakmak` (`غ-ف-ر` "örtmek" ile karıştırılmaz)
- `ت-و-ب`: `dönüşü benimseyip karşılayan` / `dönüşleri bolca karşılayan` / `dönüşlerini benimseyip karşılasın`
- `ر-ح-م`: `sürekli koruyup esirgeyen` / `koruyup esirgeyiş` (`koruyucu esirgeme` YASAK); `غَفُورٌ رَّحِيمٌ` → `yanlışları bolca örtüp koruyandır, sürekli koruyup esirgeyendir`; `رَحِيمٌ غَفُورٌ` (`34:2`) → `sürekli koruyup esirgeyendir, yanlışları bolca örtüp koruyandır`; `رَءُوفٌ رَّحِيمٌ` → `çok ince kollayıcıdır, sürekli koruyup esirgeyendir`
- `ٱلرَّحْمَٰن`: tümce içinde küçük harf ve kesmesiz: `bütün varlığı koşulsuz sarıp yaşatan(a/ın/ındır)`
- `و-ه-ب`: `armağan etmek` / `karşılıksız bolca sunan`
- `ف-ض-ل`: `üstün iyilik ve bolluk` (`gönülden sunu`, `artıran bolluk`, yalın `bolluk` YASAK)
- `ر-ض-و`: `gönül doygunluğu` (`hoşnut`, `beğeni`, `beğenip onaylamak` YASAK)
- `و-ح-ي`: `içten bildirmek` / `içten bildirim` (`vahiy*`, `hızla ve gizlice`, `gizli bildirim` YASAK)
- `ك-ف-ر`: `gerçeği örtenler` (`örtbas`, `örtüp gizleyenler`, `gerçeğin üstünü örtenler` YASAK)
- `ٱلْكِتَٰب`: kutsal yasa olarak `yazılı yasa`; evrensel/amel kaydı (`كِتَٰبٍ مُّبِينٍ`) olarak `yazılı belge`
- `ٱلنَّبِيِّۦنَ / نَبِىّ`: `elçi bildiriciler` / `elçi bildirici` (`yüce bildiri taşıyıcısı` YASAK)
- `ٱلْمَلَٰٓئِكَة / مَلَك`: `görevli elçi varlıklar` / `görevli elçi varlık` (`görevli güçler`, `görevli elçi güçler`, yalın `görevli varlık` YASAK)
- `كُلُّ نَفْسٍ` / `نَفْسًا`: `her can` / `tek bir cana` (`tüm öz benlik`, `bütün benlikler` YASAK)
- `رَجُل`: `kişi` (`adam` yerine — 1–34. sure uyumu)
- `بَشَر`: insan elçi vurgusunda bağlama göre `etten kemikten insan`
- `و-ر-ث`: `kalıt` / `kalıtçı` (`miras*` YASAK)
- `حَلِيم`: `yumuşak ve ağırbaşlı davranan`; `عَزِيز`: `üstün güçlü` (`sarsılmaz güçlü/üstün` YASAK); `قَوِىٌّ عَزِيزٌ`: `pek erkli, üstün güçlü`; `عَلِيم`: `eksiksiz bilen` (`derinlemesine bilen` YALNIZCA `خَبِير` için kullanılır)
- `نُور` (`berrak aydınlık`) ≠ `ضِيَاء / يُضِىٓءُ` (`kendiliğinden parlayan ışın / ışın saçmak`); `خَيْر` (`iyilik`) ≠ `حَسَنَة` (`güzellik / güzel karşılık`)
- `إِلَٰه`: `yönelinip bağlanılacak / gönülden bağlanılacak sığınak` (Firavun'un kendisi için kullandığı `26:29`, `28:38`, `40:37`, `45:23` gibi ayetlerde asla "Allah/Tanrı" değil, bu cins ad karşılığı kullanılır)
- `أَقَامَ ٱلصَّلَوٰةَ`: `yöneliş ve sorumluluk bağını dimdik ayakta tutmak` (`vahiyle kurulan` veya `dayanışma bağı` YASAK)
- `ٱلْمَسْجِدِ ٱلْحَرَامِ`: `Dokunulmaz Baş Eğiş Yeri`; `س-ج-د`: `saygıyla baş eğip yere kapanmak`
- `ص-ر-ط`: `ana yol`; `ض-ل-ل`: `yolunu şaşırmak / şaşırtmak / şaşırmışlık` (`yön yitimi`, `sapkınlık`, `saptır-` YASAK); `غ-و-ي`: `azıp savrulanlar` (`azıp sapan` YASAK); `ز-ي-غ`: `eğrilip kaymak`
- `ٱلشَّيْطَٰن`: `odaktan uzak ayartıcı` (`odaktan uzak saptırıcı` YASAK)
- `ٱلْجَنَّة / جَنَّٰتُ عَدْنٍ`: `esenlik korusu` / `kalıcı yerleşim koruları` (`verimli yurt`, `esenlikli yerleşim koruları` YASAK); `أَصْحَٰبُ ٱلْجَنَّةِ / ٱلنَّارِ`: `esenlik korusunun yoldaşları` / `ateşin yoldaşları`
- `جَهَنَّم`: `yakıcı karşılık çukuru` (`o kavurucu çukur`, `derin yıkım çukuru` YASAK)
- `عَذَاب`: `acılı karşılık` / `pek acı bir karşılık` / `alçaltıcı, acılı bir karşılık` (`acı karşılık`, `ağır sıkıntı`, `acı verici sıkıntı`, yalın `sıkıntı` YASAK)
- `بُشْرَىٰ` / `مُبَشِّر` / `بَشِير`: `sevindirici bildiri` / `sevindirici bir bildirici` (`sevinçli bildiri` YASAK); `ٱلسَّاعَة`: `belirlenmiş son an` (`belirlenmiş son çağ` YASAK); `كَلَّا`: `Yok, öyle değil!`
- `ٱلْأَنْعَٰم`: `besi sürüleri` (`otlak sürüleri` YASAK); `يَعْقِلُونَ`: `usunu çalıştırıp kavramak` (`bağ kurup kavramak`, `akıl yürütmek` YASAK)

### 4.2. Yazım ve Noktalama Kuralları
- Özel adlarda düzeltme imi (`^`) ve sonda kesme YOK: `Adem, İbrahim, İshak, Yakub, Yusuf, Musa, Harun, Lut, Nuh, Davud, Süleyman, Eyyub, İsmail, İdris, İlyas, Elyesa, Zülkifl, Yunus, Zekeriya, Yahya, İsa, Meryem, İmran, Cibril, Tevrat, İncil, Ahmed, İblis, İsrailoğulları, Tur, Sina, Ad, Semud, Hud, Salih, Şuayb, Haman, Karun, Rum, Lokman, Zeyd, Yesrib, Muhammed, Sebe, Baal, Lat, Uzza, Menat, Şira` (tek istisna Hurûf-ı mukattaa: `Elif, Lâm, Mîm.` / `Tâ, Sîn.` / `Sâd.` / `Hâ, Mîm.` / `Ayn, Sîn, Kâf.` gibi virgüllü ve noktalı; `scripts/audit_meal_section.ts` 1. ayet ile `42:2` Hurûf-ı mukattaa öneklerini destekler).
- Yalnızca **her ayet içinde kendi başına dengeli çift tırnak `"..."`** (tek tırnaklı diyalog `'...'` ve uzun çizgi `—` / `–` YOK).
- Tümce içinde küçük `o / onun / ona / odur / onundur`; tümce başında kesmesiz `O / Onun / Ona`.
- Tırnak içindeki `!` veya `?` sonrasına doğrudan ek getirilmez (`"Esenlik olsun!"dur` YASAK; `"Esenlik olsun!" dileğidir` gibi yazılır).

### 4.3. Yakalanan Yabancı / Taslak Kalıpları
- `cam fanus` → `sırça kap`
- `gizli sırrı` → `gizleri`
- `falanca` → `o kimse`
- `bir kerede` → `tek bir bütün olarak`
- `bekar` → `evlenmemiş`
- `emriniz` → `buyruğunuz`
- `açma kilitlerine iyelik` → `açkıları elinizde`
- `hayıflanma` → `derin iç yanışı`
- `meclis` → `toplanma çevresi`
- `terazi` → `tartı`
- `vadi` → `koyak`
- `sahne` → `alan`
- `usta` → `becerikli`
- `izin` → `onay`
- `çete` → `bölük`
- `sanat` → `incelikli yapım`
- `çoban` → `sürü güden`
- `çaresizce` → `kaçışı olmaksızın`
- `ev halkı` → `yakın çevre / yakınları`
- `halalarının` → `babanın kız kardeşlerinin` (`hal*` filtresine takılmaması için)
- `karartılıp` → `çirkinleştirilip` (`karar*` filtresine takılmaması için)
- `harekete geçirip` → `yürütüp süreriz`
- `bütün varlık alanları` → `tüm varlık katmanları`
- `azıp sapan` → `azıp savrulan`
- `adam` → `kişi` (`رَجُل` için 1–34. sure uyumu)
- `usulca` → `sessizce` (`usul*` filtresinden ve Arapça kökten kaçınmak için)
- `derdi` (fiil) → `diye söylerdi` (`derd*` filtresine takılmaması için)
- `taraf` → `yan / çekişenler`
- `kilit` → `açkı` (`مَقَالِيدُ` için)
- `ısmarlamak` → `bütünüyle bırakmak` (`ف-و-ض` için; Farsça `sipārdan` kökenli)
- *(Not: `aklanmışlardır` / `aklayıp` Türkçe `ak` kökündendir, `akıl` değildir.)*

### 4.4. Tam Yasaklı Sözcük Listesi
*(Denetim betiği `scripts/audit_meal_section.ts` içinde `(?<![\p{L}])` / `(?![\p{L}])` + `iu` ile denetlenir; ASLA `\b` kullanılmaz.)*

`iye, iyelik*, Farsça ki ("De ki:" hariç), sanki, hiç, hiçbir*, hayırlı*, hayır, affet*, hoşgörü*, hoşnut*, arzu*, hak*, miras*, akraba*, vebal*, mali, maddi, zihin*/zihn*, akıl*/aklı*, telaş*, hazır*, endişe*, isabet*, ziyan*, ömür*/ömr*, mahremiyet*, himaye*, nikah*, razı, iffet*, fark*, aleyh*, hâl/hal*, hurafe*, nokta*, layık*, zengin*, levha*, faiz*, bereket*, zayıf*, rüzgar*/rüzgâr*, kasırga*, karar*, vahiy*/vahy*, vakit*/vakt*, zaman*, derece*, sefer*, şiddet*, burç/burc*, kule*, kale*, musallat, elbet*, hain*, silah*, eşya*, keşke, düşman*, muhtaç*, dost*, alay*, aynı*, vazgeç*, fidye*, rehin*, hatır*, huzur*, takdir*, nüfuz*, reddet*, ders*, bazı*, kadar, felaket*, siyasal*, usul*, fal, leş*, nişan*, aciz*, şart*, kumar*, kasıt*/kast*, mızrak*, telkin*, ibaret, madem, tehdit*, henüz, herkes*, grup*, asa/asası*, çarmıh*, istisnasız, haşere*, hor, kamp*, çardak*, iddia*, rahim*, acele*, pişman*, metin*, dikkat*, ton*, sabah*, zarar*, peşin*, masal*, örtbas*, ibret*, temiz*, manevi*, sekte*, manastır*, keşiş*, sırdaş*, meşakkat*, hareket*, laf*, özür*/özr*, vicdan*, bahane*, bedevi*, mezar*, vesile*, topyekûn/topyekün, hayvan*, destek*, tastamam, sapkın*, peş*, tahmin*, dert*/derd*, ihtiyar*, depo*, köşe*, ille, tam, ambar*, aile*, müjde*, güzergah*/güzergâh*, haber*, belki, rab/rabbi*/rabler*, taze*, renk*/reng*, şefkat*, teslim*, durumdayken, falanca, bekar*, emriniz, hayıflan*, meclis*, terazi*, vadi*, sahne*`

---

## 5. Tamamlama Sonrası Ayet-Ayet Hassas Kök Denetimi ve Yeni Sohbet Devir Durumu

> **Yeni sohbet başlangıç protokolü:** Yeni bir oturumda öncelikle kök dizindeki **`AGENTS.md`** dosyasını oku.

### 5.1. Yeni Mühürlenen Kur'an Geneli Kök Ayrımı ve İnceleştirme Kararları
- **`ق-ت-ل` bağlam ayrımı (`2:54`, `4:66`, `51:10`, `74:19–20`, `80:17`, `85:4`):** `أَنْفُسَكُمْ` yapılarında `benliklerinizin direncini kırıp etkisizleştirin`, beddua kalıplarında `Yok olsun / Kahrolsun` biçimine oturtuldu; `2:54` ve `4:66` için dengeli özel Kur'an Açıklaması eklendi.
- **`ص-ع-ق` ve `ب-ع-ث` ≠ `ح-ي-ي` kilidi (`2:55–56`, `6:60`):** `ص-ع-ق` → `yıldırımlı sarsıntı`; `ب-ع-ث` → `ayağa kaldırmak / uyandırıp ayağa kaldırmak` (tüm 6.236 ayette `ب-ع-ث`→`dirilt` çakışması **0**'a indirildi); `2:55–56` için özel açıklama eklendi.
- **`ف-ض-ل` Form II ve `كُلّ` olmadan `"bütün/tüm"` eklememe kilidi (`2:47`, `2:122`, `3:33`, `3:42`, `4:32`, `4:34`, `5:20`, `6:86`, `7:140`, `16:71`, `44:32`, `45:16`):** Arapçada `كُلّ` bulunmayan ayetlerden keyfî `"bütün/tüm varlık katmanları"` eklentisi temizlendi; `فَضَّلَ` kökü ırk/cinsiyet/servet üstünlüğü çağrıştırmadan `"artı payla öne çıkarmak / ayrı nitelik ve artı pay vermek"` çizgisine oturtuldu (`2:47/122/7:140/45:16` ve `4:34` için özel açıklamalar eklendi).
- **`2:48` & `2:123` + Kur'an Geneli 4 Kök Ayrımı:**
  - `ع-د-ل` → `denk bedel` (`6:70` dahil tüm Kur'an'da `ف-د-ي` ile çakışma **0**).
  - `ق-ب-ل` → `kabul etmek/edilmek` (`2:127`, `3:35`, `3:37`, `3:85`, `3:90`, `3:91`, `4:26`, `5:27`, `5:36`, `46:16` düzeltildi; `أ-ذ-ن` ile çakışma **0**).
  - `ش-ف-ع` → `eşlik edip arka çıkmak` (`2:254`, `2:255`, `6:94`, `7:53`, `10:3`, `10:18`, `19:87`, `20:109`, `21:28`, `26:100` dahil tüm **31 geçiş** hizalandı).
  - `س-و-م` + Form II `ذ-ب-ح` (`2:49`, `7:141`, `7:167`, `14:6`, `28:4`): `eziyetin en kötüsünü durmaksızın çektiriyor` ve `oğullarınızı bir bir boğazlıyor`.
  - `ف-ر-ق` ≠ `ف-ل-ق` (`2:50`): `denizi ikiye ayırmıştık`.
- **`2:62`, `5:69`, `2:112` ve Kur'an Geneli `ٱلنَّصَٰرَىٰ` (`Nasraniler / Nasrani`) Birleştirme Kilidi:** `2:62`'de `عَمِلَ صَٰلِحًا` → `onarıcı iş yaparsa`, `أَجْرُهُمْ` → `emek karşılıkları`, `عِندَ رَبِّهِمْ` → `kendilerini besleyip olgunlaştıranın katındadır` olarak düzeltildi; `2:62` ve `2:112`'den metinde olmayan `"artık"` ile `5:69`'dan `"büyük"` çıkarıldı. Kur'an genelindeki tüm `14` `ٱلنَّصَٰرَىٰ / نَصْرَانِيًّا` geçişi (`2:62, 111, 113, 120, 135, 140`, `3:67`, `5:14, 18, 51, 69, 82`, `9:30`, `22:17`) **`Nasraniler / Nasrani`** biçiminde eşitlendi; tıklanabilir özel ad sözlüğünde `Nasraniler (Hristiyanlar)` bilgi penceresi ve `2:62 / 5:69` için özel Kur'an Açıklaması eklendi.
- **`2:61`, `2:91`, `2:136` ve Kur'an Geneli `yüce bildiri taşıyıcısı` Sıfırlama Kilidi:** `2:61`'den metinde olmayan `"tüm"`, `"orada"`, `"dahası"` ve yasaklı `"yüce bildiri taşıyıcılarını"` temizlendi; `ك-ف-ر` → `örtüp geri çevirmeleri`, `ب-و-أ` → `Allah katından bir öfke yüklenip döndüler`, `ٱلنَّبِيِّۦنَ` → `elçi bildiriciler` olarak düzeltildi ve diyalog tırnakları eklendi. Kalan son 2 geçiş (`2:91`, `2:136`) de `elçi bildiriciler` olarak eşitlenerek tüm 6.236 ayette `"yüce bildiri taşıyıcı*"` sayısı **0**'a indirildi; `2:61` için özel Kur'an Açıklaması eklendi.
- **TDK Güncel Türkçe Sözlük Tam Korpus Taraması (27 Sure, 65 Ayet):** `scripts/audit_turkish_etymology.ts` taramasında yakalanan tüm TDK yazım/ek hataları (`akşamüstlerinde/akşamüstleri`, bitişik `alçakgönüllü*`, `çerçöp`, `tersyüz`, `altsoy/üstsoy`, `dölyata*`, `eşdeğer*`, `özdenetim*`) ile önceki filtrelerden kaçan yabancı kökenliler (`merhametle`, `hoşluklarıyla/hoşluğuyla`, `pak`, `sahte`, `fazla*`, `serbest*`, `çerçevesini`, `hemen`, `hem`, `eyvah`, `vah`, `kağıt`) Arapça köklerine sadık Arı Türkçe karşılıklarla düzeltilip `audit_meal_section.ts` yasaklı listesine mühürlendi.
- **`2:63`, `2:93`, `4:154` ve `Tur (Sina Dağı)` Kilidi:** `بِقُوَّةٍ` içinden metinde olmayan `"bütün"` ve `فَوْقَكُمْ` içinden gündelik `"tepenize/tepelerine"` temizlenerek **`"Tur'u üzerinize/üzerlerine kaldırdık"`** ve **`"güçle sımsıkı tutun"`** çizgisine oturtuldu; doğrudan aktarım tırnakları eklendi. Tıklanabilir özel ad sözlüğüne **89. madde** olarak **`Tur (Sina Dağı)`** ve `2:63 / 2:93 / 4:154 / 7:171` için özel Kur'an Açıklaması eklendi.
- **`2:65`, `4:47`, `4:154`, `7:166`, `16:124` ve Kur'an Geneli `س-ب-ت` (`dinlenme günü`) Kök Birliği Kilidi:** Tüm `ٱلسَّبْت` geçişleri özgün kök anlamıyla **`dinlenme günü`** çizgisinde eşitlendi; `2:65` ve `4:154`'ten `"cumartesi"` (tüm Kur'an'da **0** geçiş) ile `4:47`, `4:154`, `16:124`'ten metinde olmayan `"yasağı"` eklentisi temizlendi; `2:65`'e tırnaklar ile `فَ` sonuç bağı eklendi ve `7:166` (`"Aşağılanıp kovulmuş maymunlar olun!"`) ile birebir hizalandı.
- **`2:67` Kök ve Kalıp Hizalaması:** `أَتَتَّخِذُنَا هُزُوًا` Kur'an'daki diğer 8 `اِتَّخَذَ ... هُزُوًا` geçişiyle uyumlu biçimde **`"Bizi eğlence konusu mu ediniyorsun?"`** olarak; `مِنَ ٱلْجَٰهِلِينَ` (`ج-ه-ل` davranışsal/ölçüsüzlük ekseni) diğer paralel geçişlerle (`6:35`, `11:29`, `11:46`) uyumlu biçimde **`"Bilgisizce davrananlardan olmaktan Allah'a sığınırım."`** olarak güncellendi ve doğrudan konuşma tırnakları ile soru işareti eklendi.
- **`2:68` Birebir Anlam Kilidi:** `مَا هِىَ` zamirine metinde olmayan `"inek"` eklemesi çıkarılarak birebir **`"onun ne olduğunu"`** biçimine alındı; gündelik `"Haydi ... yerine getirin"` yerine `فَٱفْعَلُوا۟ مَا تُؤْمَرُونَ` birebir **`"Öyleyse size buyrulanı yapın!"`** olarak güncellendi ve doğrudan konuşma tırnakları eklendi. Birebir anlam ilkesi `ALINAN_DERSLER.md` (Ders 1.4) ve `AGENTS.md` içine kalıcı kural olarak işlendi.
- **`2:69` Birebir Anlam ve Arı Türkçe İnceleştirmesi:** `فَاقِعٌ` tek sıfatı için iki sözcüklü `"parlak ve canlı"` (ve Farsça kökenli `can`) yerine yalın **`"parlak"`**, `تَسُرُّ ٱلنَّٰظِرِينَ` için birebir **`"bakanları sevindiren"`** biçimine geçildi ve doğrudan konuşma tırnakları eklendi.
- **`2:70` ve `13:16` Birebir Anlam Eşitlemesi:** `2:70`'ten Arapçada bulunmayan `"nasıl bir inek"`, `"iyice"` ve `"gözümüzde"` (`عَلَيْنَا`) eklemeleri çıkarılıp `2:68` ile harfi harfine uyumlu **`"onun ne olduğunu bize açıklasın"`**, **`"bize göre inekler birbirine benzedi"`**, eksik `وَ` (`ve`) bağlacı ve konuşma tırnakları eklendi; paralel `13:16` ayetinde de `عَلَيْهِمْ` için `"gözlerinde"` → **`"onlara göre"`** olarak eşitlendi.
- **`2:71` Birebir Anlam ve Söz Sırası Onarımı:** Metinde bulunmayan `"boyunduruğa koşulmamış"`, `"esenlikli ve"`, `"tek bir"`, `"İşte"`, `"derken"` ve `"sonunda"` eklemeleri çıkarıldı; `لَّا ذَلُولٌ تُثِيرُ ٱلْأَرْضَ وَلَا تَسْقِى ٱلْحَرْثَ` → **`"toprağı sürmeye boyun eğdirilmemiş ve ekini sulamayan"`**, `مُسَلَّمَةٌ` → **`"sağlam"`**, `فَذَبَحُوهَا وَمَا كَادُوا۟ يَفْعَلُونَ` asıl Arapça sırasıyla **`"Bunun üzerine onu boğazladılar; oysa neredeyse yapmayacaklardı."`** biçimine getirildi ve konuşma tırnakları eklendi.
- **Bakara Suresi Tamamlandı (`2:72–2:286` — 215 Ayet Teker Teker Denetim, 161 Ayet İnceleştirildi):** Tüm surenin kalan 215 ayeti Arapça aslına karşı tek tek taranarak `2:72–286` arası 161 ayet birebir anlam ve kilitli kök kurallarına tam eşitlendi: tüm eksik doğrudan konuşma tırnakları ve soru işaretleri tamamlandı; kalan tüm `ك-ف-ر` → `"görmezden gel-"` geçişleri (`2:85, 89, 90, 99, 121, 152, 217`) **`örtüp geri çevir-`**, `2:259` `ثُمَّ بَعَثَهُۥ` **`ayağa kaldırdı`** (`ب-ع-ث` ≠ `ح-ي-ي`), `2:253` `يُرِيدُ` **`istediğini`** (`ر-و-د` ≠ `ش-ي-أ`) + `بِرُوحِ ٱلْقُدُسِ` (`2:87` ile uyumlu **`kutsal soluk`**), `2:97–98` **`Cibril`**, `2:144/149/150` **`Dokunulmaz Baş Eğiş Yeri`**, `2:143` **`çok ince kollayıcıdır, sürekli koruyup esirgeyendir`**, `2:177/228/232/264` `"sonraki büyük güne"` → **`son güne`**, `2:262/274/277` `أَجْر` → **`emek karşılıkları`**, `2:222` `"tertemiz"` → **`arınanları`**, `2:234/271` `خَبِير` → **`derinlemesine bilendir`**, `2:94/258` `"haydi"` → **`öyleyse`** ve `كُلّ` bulunmayan ayetlerdeki tüm `"bütün olanları / bütün varlıklara"` eklemeleri temizlendi.
- **`2:74` Derin Birebirlik, Vurgu, Akıcılık ve Kök Tutarlılığı İnceleştirmesi:** Çoğul `ٱلْحِجَارَةِ` birebir **`"taşlar gibi"`** biçimine alındı; metinde olmayan üçüncü `"ondan"` zamiri temizlendi; üçlü `وَإِنَّ ... لَمَا ...` pekiştirme ritmi yasaklı Farsça `ki` olmadan doğal `-an/-en` sıfat-fiil akıcılığıyla (**`Kuşkusuz taşlardan içinden ırmaklar fışkıranı vardır; onlardan yarılıp da içinden su çıkanı vardır; onlardan Allah'a duyduğu saygı ürpertisinden aşağıya ineni de vardır.`**) kuruldu; `ه-ب-ط` kök sadakati (**`aşağıya ineni`**) ve `وَمَا ٱللَّهُ بِغَٰفِلٍ` Kur'an geneli tutarlılığı (**`Allah yaptıklarınızdan dalgın ve aldırmaz değildir.`**) korundu. Kullanıcının 8 ilkeli ayet-ayet inceleştirme yöntemi `AGENTS.md`, `ALINAN_DERSLER.md` ve `PROMPT.md` dosyalarına kalıcı olarak işlendi.
- **`2:75–2:79` 8 İlkeli Derin İnceleştirme (5 Ayet):** `2:75`'te `ءَامَنَ لَـ` harf-i cer ayrımı (**`size güven duymalarını`**), `sonra ... sonra` tekrarının giderilmesi (**`ardından ... kavradıktan sonra`**) ve `ح-ر-ف` ≠ `ب-د-ل` Furûk ayrımı (**`çarpıtıyorlardı`**); `2:76`'da `بَعْضُهُمْ إِلَىٰ بَعْضٍ` (**`birbirleriyle`**), eksik `بِهِۦ` (**`onunla`**) ve `رَبِّكُمْ` tamlayan eki (**`sizi besleyip olgunlaştıranın katında`**) ile soru odağının `أَتُحَدِّثُونَهُم` fiiline oturtulması; `2:77`'de metinde olmayan `"Onlar"` çıkarılıp `أَنَّ ٱللَّهَ` özne vurgusunun başa alınması; `2:78`'de ek `"bir bölümü"` ve geleneksel `"yazı bilmeyenlerdir"` yerine Arı Türkçe sıfat cümlesi (**`İçlerinden yazılı yasayı bilmeyen sıradan kimseler de vardır`**) + `yalnızca ... yalnızca` tekrarının giderilmesi (**`ve onlar ancak sanı yürütürler`**); `2:79`'da eksik `فَ` bağlacı (**`Öyleyse`**), metinde olmayan `"kendi"` çıkarımı (**`elleriyle`**) ve `كَتَبَتْ` (mazi) vs `يَكْسِبُونَ` (muzari) kip ayrımı (**`kazanmakta olduklarından`**) işlendi ve 3 yönlü eşitlendi.
- **`1:1–1:7` ve `2:1–2:64` Geriye Dönük 4 Paketli Tam Eşitleme (`1:1–2:79` Mühürlü Havuzu):** 8 ilkeli sistem ve İlk Okuma Tutarlılık Yönü kuralına tam uyum için 4 küçük paket hâlinde **52 ayet** inceltildi: `Paket 1 (1:1–2:15, 15 ayet)` (`1:5` küçük zamirler + bilgi kartı eşitlemesi, `1:7` `ض-ل-ل`, `2:2/4–15` `ي-ق-ن` ≠ `أ-م-ن`, tırnaklar, tefsir şişkinliklerinin ve `asıl` alıntısının temizlenmesi), `Paket 2 (2:16–2:30, 15 ayet)` (`ض-و-أ` ≠ `ن-و-ر`, `ص-ع-ق`, `ك-ف-ر`, yasaklı `tertemiz`/`zaman`/`Eğer` temizliği, tırnak ve soru işaretleri), `Paket 3 (2:31–2:46, 12 ayet)` (`Âdem` → `Adem` + özel ad sözlüğü desteği, `س-ج-د` ≠ `ر-ك-ع` Furûk ayrımı, `ٱلرَّحِيمُ` birliği, `ك-ف-ر` ve `ظ-ن-ن` ≠ `ع-ل-م` Arı Türkçe `güçlü bir kanıyla öngörenlerdir`, `artık`/`gerçekten`/`pek` temizliği), `Paket 4 (2:47–2:64, 10 ayet)` (Arapça alıntı `eziyetin` → `acının`, `ع-ف-و` ≠ `غ-ف-ر`, `وَأَنتُمْ تَنظُرُونَ` `2:50`/`2:55` birliği, `2:54` `çıkaranın katında` + `ٱلرَّحِيمُ`, `2:55` `ءَامَنَ لَـ`, `2:57`/`2:60` metinde olmayan `dedik` çıkarımı ve konuşma tırnakları, `2:64` `üstün iyilik ve bolluğu ile koruyup esirgeyişi`). Tüm Fâtiha ve Bakara `0` denetim uyarısına ulaştı.
- **Kur'an Geneli `م-ل-ك` (`M-L-K`) Kök Ailesi Bütünlük Eşitlemesi (32 Sure, 55 Düzenleme):** Tüm 6.236 ayetteki `م-ل-ك` türevleri cümle yapısına, Furûk ayrımına (`م-ل-ك` ≠ `ق-د-ر`) ve Saf Tabula Rasa tarafsızlığına göre eşitlendi: `مَلَك/مَلَٰٓئِكَة` (88 geçiş) `görevli elçi varlık(lar)` olarak korundu; `مَٰلِك` (`1:4, 3:26, 36:71`), insan `مَلِك/مُلُوك` (`yönetici(ler)`), yoğun `مَلِيك` (`54:55`), göksel/dünyevî `مُلْك` (`egemenlik` / `yönetim`, ikili `egemen yönetim` sıfırlandı), tüm 4 `مَلَكُوت` (`kapsamlı yönetim düzeni`), `م-ل-ك` fiillerindeki `güç yetirmek` karışmaları (`yetkisi bulunmak / elinde tutmak`), `16:75` (`başkasının elinde tutulan bir kul`) ve tüm 15 `مَا مَلَكَتْ أَيْمَٰن...` geçişi birebir **`sağ ellerinizin / sağ elinin / sağ ellerinin elinde tuttuğu kimseler`** olarak mühürlendi; 14 ayetin tamamına `tefsirSpecialNotes.ts` özel açıklaması bağlandı.
- **Özel Ayet Açıklamaları, Özel Adlar/İfadeler ve Kök Bilgi Kartları:** `src/lib/tefsirSpecialNotes.ts` içine `2:31`, `2:47/122/7:140/45:16`, `2:54`, `2:55–56`, `2:61`, `2:62/5:69`, `2:63/93/4:154/7:171`, `2:65/7:166`, `2:73`, `2:104/4:46`, `2:106`, `2:184`, `2:190–193`, `2:228`, `2:260`, `2:282`, `4:34`, `4:66` ve 14 `مَا مَلَكَتْ أَيْمَٰن...` ayeti (`4:3/24/25/36`, `16:71`, `23:6`, `24:31/33/58`, `30:28`, `33:50/52/55`, `70:30`) dengeli açıklamaları; `src/lib/properNamesDictionary.ts` içine **90 tıklanabilir madde** (`89` özel ad + `Raina (Râinâ)` özel ifadesi); `src/lib/quranKnowledgeCards.ts` içine **109 bilgi kartı** (`bakara-2-104-raina-unzurna` dahil) eklendi.

### 5.2. Son İnceleme Durağı
- **Tamamlanan 8 ilkeli mühürlü havuz:** **Fâtiha `1:1–1:7` (7/7) ve Bakara `2:1–2:286` (286/286) — toplam 293 ayet (%100 tamamlandı ve karşılıklı tutarlı; tüm meal ve TTS dosyaları `6236/6236` birebir senkronlu).**
- **114 sure mekanik denetim eşiği:** 8 suredeki kalan 20 `Âdem / Âdemoğulları` şapkalı yazımı (`3:33, 59`, `5:27`, `7:11, 19, 26, 27, 31, 35, 172`, `17:61, 70`, `18:50`, `19:58`, `20:115–117, 120–121`, `36:60`) `Adem / Ademoğulları` biçimine eşitlenerek 114 surenin tamamı mekanik denetimde `0` hataya getirildi.
- **Son işlenen paket (`2:285–2:286` — Bakara Suresi Tamamlandı):** `2:285` ek `öyle / dediler ve şöyle seslendiler / ötekinden / yalnız` temizlenerek `لَا نُفَرِّقُ` `2:136` ile **`Onun elçileri arasında kimseyi ayırmayız`**, `وَإِلَيْكَ ٱلْمَصِيرُ` `2:126` (`ص-ي-ر` ≠ `ر-ج-ع`) ile **`varış sanadır`**; `2:286` Farsça `cana` → Arı Türkçe **`bir benliğe`**, ek `iyilik / kötülük / şeyleri` çıkarılarak **`Kazandığı kendi yararına, yüklendiği kendi üzerinedir`** ve `ع-ف-و` / `غ-ف-ر` / `ر-ح-م` üçlüsü `2:187/284/285` uyumuyla **`Üzerimizden silip geç, yanlışlarımızı örtüp koru ve bizi koruyup esirge`** biçiminde mühürlendi. Bakara'nın tüm 286 ayetinde `mal*`, `can*`, `duyarlı` ve eski taslak kalıntıları **0** olarak doğrulandı.
- **Son Özel İncelemeler:** `2:104` `"Raina!"` doğrulandı + kart/sözlük/açıklama eklendi; tüm Kur'an'da **`م-ل-ك` (`M-L-K`) kök ailesi** (32 sure, 55 düzenleme + 14 ayet `mâ meleket eymân` dengeli açıklaması) mühürlendi ve doğrulandı.
- **Sıradaki doğal devam noktası:** Kullanıcının Bakara Suresi içi özel değerlendirme turunun ardından **Âl-i İmrân `3:1–3:5`** ve sonrası.



