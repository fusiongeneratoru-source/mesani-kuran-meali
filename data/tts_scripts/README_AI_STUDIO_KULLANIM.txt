================================================================================
GEMINI 3.8 FLASH TTS — KUR'AN MEALİ SESLENDİRME REHBERİ (6.236 AYET)
================================================================================

AI Studio Linki : https://aistudio.google.com/generate-speech?model=gemini-3.8-flash-tts
Model           : gemini-3.8-flash-tts
Kapsam          : 114 Sure · 6236 Ayet · 308 AI Studio Parçası

1) ÖNERİLEN 2 SES (1 ERKEK + 1 KADIN)
--------------------------------------------------------------------------------
• ERKEK : Charon (Alternatif: Orus)
  Karakter : Derin, vakur, pes bariton; sakin ama güçlü ağırlığa sahip, Kur'an mealine yakışan dingin ve güven veren Türkçe okuyuş.
• KADIN : Sulafat (Alternatif: Kore)
  Karakter : Sıcak, duru, yumuşak orta ton; yavaş ve tefekkürlü Türkçe anlatımda çok doğal akış ve zarif ağırlık sağlar.

2) GOOGLE AI STUDIO KULLANIM ADIMLARI
--------------------------------------------------------------------------------
1. Yukarıdaki AI Studio linkini açın ve "Single-speaker audio" modunda kalın.
2. Speaker menüsünden Erkek için "Charon", Kadın için "Sulafat" sesini seçin.
3. İlgili sure dosyasını açın (ör. surahs/001_fatiha.txt).
4. Parçadaki [STYLE - ERKEK] veya [STYLE - KADIN] satırını AI Studio'daki
   "Style" kutusuna yapıştırın.
   ÖNEMLİ: Style talimatını asla ana metin kutusuna yapıştırmayın; aksi halde
   model İngilizce talimatı sesli okur.
5. [YAPIŞTIRILACAK METİN] altındaki metni ana metin kutusuna doğrudan yapıştırıp
   "Run" butonuna basın ve çıktıyı indirin.
6. Metinlerde yalnızca Gemini 3.8 Flash TTS uyumlu, Kur'an vakarını koruyan
   açılı parantez etiketleri (<breath>, <short pause>, <long pause>) vardır.
   Mealdeki hiçbir Türkçe kelime değiştirilmemiştir (%100 birebir).
7. Her ayet arasında <long pause> bırakıldığı için uzun ses dosyaları daha sonra
   sessizlik tespiti (ffmpeg silencedetect) ile ayet ayet otomatik bölünebilir.

3) DOSYA YAPISI
--------------------------------------------------------------------------------
• quran_meal_tts_all_6236.json        : Tüm 114 sure / 6.236 ayet için tam JSON
                                        (ayet bazlı duygu, etki, Style ve tts_text)
• quran_meal_tts_all_copy_paste.txt   : Tüm 114 sure tek büyük yapıştırma TXT'si
• surahs/001_fatiha.txt .. 114_nas.txt: Sure sure ayrılmış hazır yapıştırma TXT'leri

4) DUYGU TONU DAĞILIMI (6.236 AYET)
--------------------------------------------------------------------------------
• besmele_acilis   :   47 ayet (% 0.8) — Huşûlu Açılış ve Besmele
  Ton: Derin saygı, dingin başlangıç, berrak ve tane tane okuyuş
• yemin_vurgulu    :  160 ayet (% 2.6) — Kozmik Yemin ve Sarsıcı Vurgu
  Ton: Keskin, vakur, gür ve sarsıcı odaklanma; kısa çarpıcı duraklamalar
• uyari_celal      :  423 ayet (% 6.8) — Celâl, Uyarı ve Hesap
  Ton: Ağırbaşlı, ciddi, derin sarsıcı etki; bağırmadan yüksek ağırlık
• rahmet_mujde     :  290 ayet (% 4.7) — Rahmet, Esenlik ve Müjde
  Ton: Sıcak, ferahlatıcı, huzur veren ve gönül açıcı ton
• dua_yakaris      :  157 ayet (% 2.5) — Dua, Yakarış ve İçten Yöneliş
  Ton: Alçakgönüllü, samimi, yumuşak ve kalpten yakaran ton
• soru_tefekkur    :  641 ayet (%10.3) — Sorgulama ve Derin Tefekkür
  Ton: Vicdana seslenen, düşündürücü, berrak soru vurgulu anlatım
• kissa_anlati     :  824 ayet (%13.2) — Kıssa ve Canlı Anlatı
  Ton: Akıcı, doğal hikâyeleme; diyaloglarda ölçülü ton geçişi
• hukum_ogut       : 3694 ayet (%59.2) — İlke, Ölçü ve Dengeli Öğüt
  Ton: Berrak, net, dengeli ve güven veren bilge anlatım

5) VURGU / ETKİ SEVİYESİ DAĞILIMI
--------------------------------------------------------------------------------
• cok_vurucu : 960 ayet
• vurgulu    : 2296 ayet
• normal     : 2980 ayet
