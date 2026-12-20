# Sıfır Önyargılı Mesânî Kur'an Meali (Tabula Rasa v3.0)

Bu depo; Kur'an kavramlarını geleneksel terim ve ön kabullerden arındırılmış biçimde, canlı sözlük/Sami dilleri doğrulaması, Rasm-ı Osmânî iskelet metni, Çift Yönlü Mesânî ve Aynı Ayet İçi Furûk kurallarıyla çözümleyen **Tabula Rasa v3.0** projesinin tek gerçek kaynağıdır.

## 🧭 Yapay Zeka Ajanları İçin Başlangıç (PC ve Antigravity Web)

Yeni bir oturumda (yerel PC veya Google AI Studio **Antigravity Agent Preview** web ortamında) çalışmaya başlamadan önce aşağıdaki sırayı izle:

1. Yeni sohbet açılış protokolü ve proje anayasasını oku: `AGENTS.md` (Kullanıcı yalnızca "selam" dese bile sistemin mantığını, 7 kırmızı çizgiyi, güncel inceleme konumunu ve güncelleme doğrulama zincirini buradan devral)
2. Ana sistem anayasasını oku: `PROMPT.md` (Faz 1–2: 9 Anayasal Kırmızı Çizgi, **Aşırı Mekanikleşme Yasağı / Yaşayan & Arı Türkçe / Çapraz Kök & Tamlama Çakışması Kilidi**) ve `TEFSIR_PROMPT.md` (Faz 3: Çift modlu Kur'an Açıklaması mimarisi)
3. Güncel meal inceleştirme durum ve kural belgesini oku: `MEAL_INCELESTIRME_DURUMU.md` (Tamamlanan ve canlı doğrulanan sureler, kilitli kök/Furûk karşılıkları, tam yasaklı sözcük listesi, son ayet-ayet inceleştirme durakları ve otomatik güncelleme kuralı)
4. Kalite sigortalarını oku: `tools/QUALITY_CONSTITUTION.md` (15 Kural)
5. Mevcut ilerleme durumunu kontrol et:
   - `data/locked_roots.json` (kilitli ana kök sözlüğü: **1.642 / 1.642 kök mühürlü [%100,00 FAZ 1 TAMAMLANDI!]**, `%100,00` köklü kapsam / tüm Kur'an kelimelerinin `%100,00`'ü (`77.429` kelime edat-kök birleşik kapsamı) / **`114 / 114` sure `%100` kilitli** / `0` kalan kök!)
   - `data/meal/meal_index.json` (Faz 2 meal durumu: **`114 / 114` tam sure [1. Fâtiha – 114. Nâs], `6.236 / 6.236` ayet [%100,0] mühürlü; tüm 114 sure denetim betiğinden 0 hatayla geçmiş ve TTS `6.236/6.236` birebir doğrulanmıştır**)
   - `data/top_100_roots.json` & `data/TOP_100_KAVRAM.md` (tamamlanan Etap 1 listesi: `100/100`)
   - `data/second_100_roots.json` & `data/SECOND_100_KAVRAM.md` (tamamlanan Etap 2 listesi: `100/100`)
   - `data/etap_2_5_key_roots.json` & `data/ETAP_2_5_KAVRAM.md` (tamamlanan Etap 2.5 kilit kavramlar listesi: `16/16`)
   - `data/etap_3_key_roots.json` & `data/ETAP_3_KAVRAM.md` (tamamlanan **Etap 3** listesi: **131/131 kök [%100] TAMAMLANDI** — Etap 3A Çekirdek `55/55`, Etap 3B Tam Zırh `76/76`)
   - `data/etap_3c_key_roots.json` & `data/ETAP_3C_KAVRAM.md` (tamamlanan **Etap 3C** — Son Mayın Temizliği, Hukuk-Ritüel-Kısa Sure Kilitleri ve Açık Mesânî Zırhı: **48/48 kök [%100] TAMAMLANDI**)
   - `data/etap_3d_key_roots.json` & `data/ETAP_3D_KAVRAM.md` (tamamlanan **Etap 3D** — Fâtiha & Kısa Sure Tam Kilidi, Açık Mesânî Zırhı ve Yüksek Frekanslı Çekirdek Kavramlar: **50/50 kök [%100] TAMAMLANDI** [`450` toplam kilitli kök / `%86,92` kapsam])
   - `data/etap_3e_key_roots.json` & `data/ETAP_3E_KAVRAM.md` (tamamlanan **Etap 3E** — Kısa Sure Son Tekil Kilitleri, Açık Mesânî/Furûk Uçları ve 500. Kök Tam Zırh Paketi: **50/50 kök [%100] TAMAMLANDI** [`500` toplam kilitli kök / `%88,50` köklü kapsam, tüm Kur'an kelimelerinin `%92,58`'i])
   - `data/etap_3f_key_roots.json` & `data/ETAP_3F_KAVRAM.md` (tamamlanan **Etap 3F** — Kısa Sure Tam Kilitleri, 3+ Açık Mesânî Tepe Uçları (6/6), Doktrinel Mayınlar ve Yüksek Frekanslı Çekirdek Kökler: **50/50 kök [%100] TAMAMLANDI** [`550` toplam kilitli kök / `%90,24` köklü kapsam, tüm Kur'an kelimelerinin `%93,70`'i, `15` sure `%100` kilitli: 1, 94, 96–99, 102, 103, 107–110, 112–114])
   - `data/etap_3g_key_roots.json` & `data/ETAP_3G_KAVRAM.md` (tamamlanan **Etap 3G** — 5 Yeni Kısa Sure Tam Kilidi [106 Kureyş, 95 Tîn, 92 Leyl, 93 Duhâ, 82 İnfitâr], 3+ Açık Mesânî/Furûk Tepe Uçları ve 600. Kök Yüksek Frekanslı Çekirdek Paketi: **50/50 kök [%100] TAMAMLANDI** [`600` toplam kilitli kök / `%91,77` köklü kapsam, tüm Kur'an kelimelerinin `%94,79`'u, `20` sure `%100` kilitli: 1, 82, 92–99, 102, 103, 106–110, 112–114])
   - `data/etap_3h_key_roots.json` & `data/ETAP_3H_KAVRAM.md` (tamamlanan **Etap 3H** — 5 Yeni Sure Tam Kilidi [60 Mümtehine, 64 Teğâbün, 65 Talâk, 85 Bürûc, 87 A'lâ], 3+ Açık Mesânî/Furûk Tepe Uçları ve 650. Kök Yüksek Frekanslı Çekirdek Paketi: **50/50 kök [%100] TAMAMLANDI** [`650` toplam kilitli kök / `%93,13` köklü kapsam, tüm Kur'an kelimelerinin `%95,56`'sı, `25` sure `%100` kilitli: 1, 60, 64, 65, 82, 85, 87, 92–99, 102, 103, 106–110, 112–114])
   - `data/etap_3i_key_roots.json` & `data/ETAP_3I_KAVRAM.md` (tamamlanan **Etap 3I** — Yüksek Frekanslı Çekirdek Kökler [18–13 Geçiş] ve +4 Sure Tam Kilidi [62 Cum'a, 104 Hümeze, 105 Fîl, 111 Mesed]: **50/50 kök [%100] TAMAMLANDI** [`700` toplam kilitli kök / `%94,24` köklü kapsam, tüm Kur'an kelimelerinin `%96,29`'u, `29` sure `%100` kilitli: 1, 60, 62, 64, 65, 82, 85, 87, 92–99, 102–114])
   - `data/etap_3j_key_roots.json` & `data/ETAP_3J_KAVRAM.md` (tamamlanan **Etap 3J** — +6 Sure Tam Kilidi [61 Saff, 63 Münâfikûn, 66 Tahrîm, 88 Ğâşiye, 100 Âdiyât, 101 Kâria], Kalan Tüm 2+ Açık Mesânî Tepe Uçları ve 13–12 Geçişli Çekirdek Kökler: **50/50 kök [%100] TAMAMLANDI** [`750` toplam kilitli kök / `%94,81` köklü kapsam, tüm Kur'an kelimelerinin `%96,65`'i, `35` sure `%100` kilitli: 1, 60–66, 82, 85, 87–88, 92–114])
   - `data/etap_3k_key_roots.json` & `data/ETAP_3K_KAVRAM.md` (tamamlanan **Etap 3K** — +5 Sure Tam Kilidi [84 İnşikâk, 86 Târık, 90 Beled, 91 Şems, 45 Câsiye] ve 12–11 Geçişli Yüksek Frekanslı Çekirdek Kökler: **50/50 kök [%100] TAMAMLANDI** [`800` toplam kilitli kök / `%95,43` köklü kapsam, tüm Kur'an kelimelerinin `%97,05`'i, `40` sure `%100` kilitli: 1, 45, 60–66, 82, 84–88, 90–114 — son 25 sure kesintisiz `%100`!])
   - `data/etap_3l_key_roots.json` & `data/ETAP_3L_KAVRAM.md` (tamamlanan **Etap 3L** — +5 Sure Tam Kilidi [71 Nûh, 49 Hucurât, 58 Mücâdele, 77 Mürselât, 89 Fecr], Kalan Tüm 4+ Açık Furûk Tepe Uçları ve Kalan Tüm 11 Geçişli Kökler + `أ-ص-ل`: **50/50 kök [%100] TAMAMLANDI** [`850` toplam kilitli kök / `%95,94` köklü kapsam, tüm Kur'an kelimelerinin `%97,38`'i, `45` sure `%100` kilitli: 1, 45, 49, 58, 60–66, 71, 77, 82, 84–114 — son 31 sure kesintisiz `%100`!])
   - `data/etap_3m_key_roots.json` & `data/ETAP_3M_KAVRAM.md` (tamamlanan **Etap 3M** — +5 Sure Tam Kilidi [83 Mutaffifîn, 80 Abese, 74 Müddessir, 75 Kıyâmet, 81 Tekvîr] ve Kalan Tüm 10 Geçişli Kökler [`0` kalan ≥10-geçişli kök!]: **50/50 kök [%100] TAMAMLANDI** [`900` toplam kilitli kök / `%96,32` köklü kapsam, tüm Kur'an kelimelerinin `%97,62`'si, `50` sure `%100` kilitli: 1, 45, 49, 58, 60–66, 71, 74, 75, 77, 80–114 — son 35 sure kesintisiz `%100`!])
   - `data/etap_3n_key_roots.json` & `data/ETAP_3N_KAVRAM.md` (tamamlanan **Etap 3N** — +5 Sure Tam Kilidi [32 Secde, 44 Duhân, 78 Nebe, 76 İnsân, 70 Meâric], Kalan Tüm 9 Geçişli Kökler [`0` kalan ≥9-geçişli kök!] ve `م-ل-ح` / `ل-ط-ف`: **50/50 kök [%100] TAMAMLANDI** [`950` toplam kilitli kök / `%96,78` köklü kapsam, tüm Kur'an kelimelerinin `%97,92`'si, `55` sure `%100` kilitli: 1, 32, 44–45, 49, 58, 60–66, 70–71, 74–78, 80–114 — son 35 sure kesintisiz `%100`!])
   - `data/etap_3o_key_roots.json` & `data/ETAP_3O_KAVRAM.md` (tamamlanan **Etap 3O — TARİHÎ 1.000 KÖK KİLOMETRE TAŞI** — +5 Sure Tam Kilidi [30 Rûm, 46 Ahkâf, 57 Hadîd, 13 Ra'd, 59 Haşr] ve Kalan Tüm 8 & 7 Geçişli Kökler [`0` kalan ≥7-geçişli kök!]: **50/50 kök [%100] TAMAMLANDI** [`1.000` toplam kilitli kök / `%97,23` köklü kapsam, tüm Kur'an kelimelerinin `%98,21`'i, `60` sure `%100` kilitli: 1, 13, 30, 32, 44–46, 49, 57–66, 70–71, 74–78, 80–114 — ardışık `57–66` onlu Medînî bloğu, `44–46`, `74–78` ve son 35 sure kesintisiz `%100`!])
   - `data/etap_3p_key_roots.json` & `data/ETAP_3P_KAVRAM.md` (tamamlanan **Etap 3P — 1.050 KÖK & ≥6 GEÇİŞLİ SIFIRLAMA PAKETİ** — Kalan Tüm 24 Adet 6 Geçişli Kök [`0` kalan ≥6-geçişli kök!] + 26 Adet Yüksek Öncelikli 5 Geçişli Kök [8 Açık Mesânî + 18 Yaygın 5/5 Kök]: **50/50 kök [%100] TAMAMLANDI** [`1.050` toplam kilitli kök / `%97,78` köklü kapsam, tüm Kur'an kelimelerinin `%98,57`'si, `60` sure `%100` kilitli])
   - `data/etap_3q_key_roots.json` & `data/ETAP_3Q_KAVRAM.md` (tamamlanan **Etap 3Q — 1.100 KÖK & ≥5 GEÇİŞLİ SIFIRLAMA + 6 SURE TAM KİLİT PAKETİ** — Kalan Tüm 18 Adet 5 Geçişli Kök [`0` kalan ≥5-geçişli kök!] + 6 Yeni Sure `%100` Kilidi [`10 Yûnus`, `29 Ankebût`, `31 Lokmân`, `42 Şûrâ`, `72 Cin`, `73 Müzzemmil`] + 2 Çekirdek 4 Geçişli Kök: **50/50 kök [%100] TAMAMLANDI** [`1.100` toplam kilitli kök / `%98,11` köklü kapsam, tüm Kur'an kelimelerinin `%98,78`'i, `66` sure `%100` kilitli])
   - `data/etap_3r_key_roots.json` & `data/ETAP_3R_KAVRAM.md` (tamamlanan **Etap 3R — 1.150 KÖK & ≥4 GEÇİŞLİ SIFIRLAMA + SURE 40 GÂFİR TAM KİLİT PAKETİ** — Kalan Tüm 43 Adet 4 Geçişli Kök [`0` kalan ≥4-geçişli kök!] + Sure `40 Gâfir / Mümin` `%100` Kilidi [`3` kök: `أ-ز-ف`, `ح-ن-ج-ر`, `ف-و-ض`] + `4` Çekirdek Sure 52 Kökü [`م-و-ر`, `ر-ك-م`, `ك-ه-ن`, `أ-ل-ت`]: **50/50 kök [%100] TAMAMLANDI** [`1.150` toplam kilitli kök / `%98,48` köklü kapsam, tüm Kur'an kelimelerinin `%99,02`'si, `67` sure `%100` kilitli])
   - `data/etap_3s_key_roots.json` & `data/ETAP_3S_KAVRAM.md` (tamamlanan **Etap 3S — 1.200 KÖK & 8 YENİ TAM SURE KİLİDİ [`75` TAM SURE!]** — Sure `52 Tûr`, `67 Mülk`, `39 Zümer`, `15 Hicr`, `43 Zuhruf`, `35 Fâtır`, `53 Necm`, `69 Hâkka` `%100` Kilidi [`39` kök] + `11` Açık Mesânî `3`-Geçişli Kök: **50/50 kök [%100] TAMAMLANDI** [`1.200` toplam kilitli kök / `%98,68` köklü kapsam, tüm Kur'an kelimelerinin `%99,15`'i, `75` sure `%100` kilitli])
   - `data/etap_3t_key_roots.json` & `data/ETAP_3T_KAVRAM.md` (tamamlanan **Etap 3T — 1.250 KÖK & 7 YENİ TAM SURE KİLİDİ [`82` TAM SURE!]** — Sure `41 Fussilet`, `50 Kâf`, `34 Sebe`, `48 Fetih`, `14 İbrâhîm`, `33 Ahzâb`, `51 Zâriyât` `%100` Kilidi [`47` kök] + `3` Çekirdek `3`-Geçişli Kök [`ص-ر-م`, `خ-ف-ت`, `ش-ح-ن`]: **50/50 kök [%100] TAMAMLANDI** [`1.250` toplam kilitli kök / `%98,87` köklü kapsam, tüm Kur'an kelimelerinin `%99,27`'si, `82` sure `%100` kilitli])
   - `data/etap_3u_key_roots.json` & `data/ETAP_3U_KAVRAM.md` (tamamlanan **Etap 3U — 1.300 KÖK & 6 YENİ TAM SURE KİLİDİ [`88` TAM SURE!]** — Sure `68 Kalem`, `36 Yâsîn`, `27 Neml`, `23 Mü'minûn`, `24 Nûr`, `54 Kamer` `%100` Kilidi [`46` kök] + `4` Çekirdek `3`-Geçişli Kök [`ح-ر-ض`, `ز-ف-ر`, `ف-ت-ل`, `ق-ر-د`]: **50/50 kök [%100] TAMAMLANDI** [`1.300` toplam kilitli kök / `%99,05` köklü kapsam, tüm Kur'an kelimelerinin `%99,39`'u, `88` sure `%100` kilitli])
   - `data/etap_3v_key_roots.json` & `data/ETAP_3V_KAVRAM.md` (tamamlanan **Etap 3V — 1.350 KÖK & 5 YENİ TAM SURE KİLİDİ [`93` TAM SURE!]** — Sure `25 Furkân`, `79 Nâziât`, `8 Enfâl`, `56 Vâkıa`, `47 Muhammed` `%100` Kilidi [`45` kök] + `5` Çekirdek `3`-Geçişli Kök [`ذ-أ-ب`, `ض-غ-ث`, `ع-ي-ر`, `ص-ب-أ`, `ص-ب-و`]: **50/50 kök [%100] TAMAMLANDI** [`1.350` toplam kilitli kök / `%99,21` köklü kapsam, tüm Kur'an kelimelerinin `%99,49`'u, `93` sure `%100` kilitli])
   - `data/etap_3w_key_roots.json` & `data/ETAP_3W_KAVRAM.md` (tamamlanan **Etap 3W — 1.400 KÖK & 4 YENİ TAM SURE KİLİDİ [`97` TAM SURE!]** — Sure `38 Sâd`, `26 Şuarâ`, `11 Hûd`, `21 Enbiyâ` `%100` Kilidi [`42` kök] + `8` Çekirdek `3`-Geçişli Kök [`ل-ف-و`, `ن-ف-ذ`, `ر-م-ن`, `ب-ر-ح`, `ف-ز-ز`, `ج-ذ-ع`, `ر-غ-د`, `س-ل-و`]: **50/50 kök [%100] TAMAMLANDI** [`1.400` toplam kilitli kök / `%99,39` köklü kapsam, tüm Kur'an kelimelerinin `%99,60`'ı, `97` sure `%100` kilitli])
   - `data/etap_3x_key_roots.json` & `data/ETAP_3X_KAVRAM.md` (tamamlanan **Etap 3X — 1.450 KÖK, 101 TAM SURE & ≥3-GEÇİŞLİ SIFIRLAMA KİLOMETRE TAŞI** — Sure `55 Rahmân`, `6 En'âm`, `28 Kasas` [`100.` Tam Sure!], `37 Sâffât` [`101.` Tam Sure!] `%100` Kilidi [`47` kök] + kalan son `2` adet `3`-geçişli kök [`ق-ر-ح`, `خ-ي-ط` → `0` kalan ≥3-geçişli kök!] + `1` çekirdek `2`-geçişli kök [`ك-ل-و`]: **50/50 kök [%100] TAMAMLANDI** [`1.450` toplam kilitli kök / `%99,52` köklü kapsam, tüm Kur'an kelimelerinin `%99,69`'u, `101` sure `%100` kilitli])
   - `data/etap_3y_key_roots.json` & `data/ETAP_3Y_KAVRAM.md` (tamamlanan **Etap 3Y — TARİHÎ 1.500 KÖK & 105 TAM SURE KİLOMETRE TAŞI** — Sure `17 İsrâ` [`102.`], `18 Kehf` [`103.`], `19 Meryem` [`104.`], `16 Nahl` [`105.`] `%100` Kilidi [`46` kök] + `4` çekirdek `2`-geçişli kök [`ش-ف-و`, `خ-ب-ل`, `م-ح-ص`, `م-ح-ق`]: **50/50 kök [%100] TAMAMLANDI** [`1.500` toplam kilitli kök / `%99,65` köklü kapsam, tüm Kur'an kelimelerinin `%99,77`'si, `105` sure `%100` kilitli])
   - `data/etap_3z_key_roots.json` & `data/ETAP_3Z_KAVRAM.md` (tamamlanan **Etap 3Z — 1.550 KÖK & 108 TAM SURE KİLOMETRE TAŞI** — Sure `3 Âl-i İmrân` [`106.`], `9 Tevbe` [`107.`], `7 A'râf` [`108.`] `%100` Kilidi [`40` kök] + Sure `20 Tâhâ` ilk `10` tekil kökü: **50/50 kök [%100] TAMAMLANDI** [`1.550` toplam kilitli kök / `%99,78` köklü kapsam, tüm Kur'an kelimelerinin `%99,86`'sı, `108` sure `%100` kilitli])
   - `data/etap_3aa_key_roots.json` & `data/ETAP_3AA_KAVRAM.md` (tamamlanan **Etap 3AA — TARİHÎ 1.600 KÖK & 111 TAM SURE KİLOMETRE TAŞI** — Sure `20 Tâhâ` [`109.`], `22 Hac` [`110.`], `12 Yûsuf` [`111.`] `%100` Kilidi [`39` kök] + Sure `5 Mâide` ilk `11` kökü: **50/50 kök [%100] TAMAMLANDI** [`1.600` toplam kilitli kök / `%99,90` köklü kapsam, tüm Kur'an kelimelerinin `%99,94`'ü, `111` sure `%100` kilitli])
   - `data/etap_3ab_key_roots.json` & `data/ETAP_3AB_KAVRAM.md` (tamamlanan **Etap 3AB FİNAL — TARİHÎ 1.642 / 1.642 (%100 FAZ 1) & 114 / 114 TAM SURE KİLOMETRE TAŞI** — Sure `5 Mâide` son `5` kökü [`112.`], Sure `4 Nisâ` `16` kökü [`113.`] ve Sure `2 Bakara` son `21` kökü [`114/114` Tam Sure!]: **42/42 kök [%100] TAMAMLANDI** [`1.642 / 1.642` toplam kilitli kök / `%100,00` köklü kapsam, tüm Kur'an kelimelerinin `%100,00`'ü, **`114 / 114` sure `%100` kilitli!**])

## 📁 Depo Yapısı

- `PROMPT.md`: Tüm çalışma protokolü (10 Uzman Disiplin, Sözlükler Hakem Masası, JSON v3.0 şeması, devam motoru)
- `MEAL_INCELESTIRME_DURUMU.md`: Arapça aslına karşı Türkçe meal inceleştirme çalışmasının tek gerçek durum, kilitli kural, yasaklı sözcük ve sıradaki bölüm takip belgesi (her tamamlanan bölüm sonrası otomatik güncellenir)
- `data/locked_roots.json`: Mühürlenmiş tüm köklerin tam v3.0 veritabanı (`1.642 / 1.642` kilitli kök — **%100 Faz 1**)
- `data/locked_roots_compact.json`: Hızlı okuma için sıkıştırılmış kök özeti
- `data/kavramlar/*.json`: Her mühürlü kavramın Kur'an'da geçtiği tüm ayet dökümleri (`1.642` türetilmiş dosya — AI Studio / GitHub `1.000` dosya sınırı uyumu için `.gitignore` kapsamındadır; yerel ortamda `python3 tools/build_kavramlar.py` ile tek komutla yeniden üretilir)
- `data/top_100_roots.json` & `data/TOP_100_KAVRAM.md`: İlk 100 kök indeksi (`100/100` tamamlandı)
- `data/second_100_roots.json` & `data/SECOND_100_KAVRAM.md`: İkinci 100 yeni kök indeksi (`100/100` tamamlandı)
- `data/etap_2_5_key_roots.json` & `data/ETAP_2_5_KAVRAM.md`: Top 200 dışında kalan 16 kilit kavram (`ث-ن-ي [Mesânî]` dahil) indeksi (`16/16` tamamlandı)
- `data/etap_3_key_roots.json` & `data/ETAP_3_KAVRAM.md`: Faz 2 öncesi kafa karıştıran kavramlar ve açık Mesânî/Furûk eşlenikleri indeksi (**131/131 [%100] TAMAMLANDI:** `3A: 55/55` [`%80,14`], `3B: 76/76` [`%83,08`])
- `data/etap_3c_key_roots.json` & `data/ETAP_3C_KAVRAM.md`: Meal öncesi son mayın temizliği (ceza-aile-ibadet hukuku, kısa sure kilitleri ve en yüksek açık Mesânî referansları — **48/48 [%100] TAMAMLANDI**, `400` kilitli kök / `%84,51` kapsam)
- `data/etap_3d_key_roots.json` & `data/ETAP_3D_KAVRAM.md`: Fâtiha & Kısa Sure Tam Kilidi, 3+ Açık Mesânî Zırhı ve Yüksek Frekanslı Çekirdek Kavramlar (**50/50 [%100] TAMAMLANDI**, `450` kilitli kök / `%86,92` kapsam)
- `data/etap_3e_key_roots.json` & `data/ETAP_3E_KAVRAM.md`: Kısa Sure Son Tekil Kilitleri (98–114), Açık Mesânî/Furûk Uçları ve 500. Kök Tam Zırh Paketi (**50/50 [%100] TAMAMLANDI**, `500` kilitli kök / `%88,50` köklü kapsam, tüm Kur'an kelimelerinin `%92,58`'i)
- `data/etap_3f_key_roots.json` & `data/ETAP_3F_KAVRAM.md`: 8 kısa sureyi daha `%100` kilitleyen kökler (toplam `15` tam kilitli sure), 3+ açık Mesânî referanslı tepe uçlar (6/6), doktrinel/çok-asıllı mayınlar ve kalan en yüksek frekanslı çekirdek kökler (**50/50 [%100] TAMAMLANDI**, `550` kilitli kök / `%90,24` köklü kapsam, tüm Kur'an kelimelerinin `%93,70`'i)
- `data/etap_3g_key_roots.json` & `data/ETAP_3G_KAVRAM.md`: 5 kısa sureyi daha `%100` kilitleyen kökler (106 Kureyş, 95 Tîn, 92 Leyl, 93 Duhâ, 82 İnfitâr — toplam `20` tam kilitli sure), 3+ açık Mesânî/Furûk tepe uçları ve 600. kök yüksek frekanslı çekirdek paketi (**50/50 [%100] TAMAMLANDI**, `600` kilitli kök / `%91,77` köklü kapsam, tüm Kur'an kelimelerinin `%94,79`'u)
- `data/etap_3h_key_roots.json` & `data/ETAP_3H_KAVRAM.md`: 5 sureyi daha `%100` kilitleyen kökler (60 Mümtehine, 64 Teğâbün, 65 Talâk, 85 Bürûc, 87 A'lâ — toplam `25` tam kilitli sure), 3+ açık Mesânî/Furûk tepe uçları ve 650. kök yüksek frekanslı çekirdek paketi (**50/50 [%100] TAMAMLANDI**, `650` kilitli kök / `%93,13` köklü kapsam, tüm Kur'an kelimelerinin `%95,56`'sı)
- `data/etap_3i_key_roots.json` & `data/ETAP_3I_KAVRAM.md`: 4 sureyi daha `%100` kilitleyen kökler (62 Cum'a, 104 Hümeze, 105 Fîl, 111 Mesed — toplam `29` tam kilitli sure; Sure 102–114 arası kesintisiz `%100` kilit) ve kalan `18–13` geçişli yüksek frekanslı çekirdek kökler (**50/50 [%100] TAMAMLANDI**, `700` kilitli kök / `%94,24` köklü kapsam, tüm Kur'an kelimelerinin `%96,29`'u)
- `data/etap_3j_key_roots.json` & `data/ETAP_3J_KAVRAM.md`: 6 sureyi daha `%100` kilitleyen kökler (61 Saff, 63 Münâfikûn, 66 Tahrîm, 88 Ğâşiye, 100 Âdiyât, 101 Kâria — toplam `35` tam kilitli sure; Sure 60–66 ve Sure 92–114 arası kesintisiz `%100` kilit), kalan tüm 2+ açık Mesânî tepe uçları ve `13–12` geçişli çekirdek kökler (**50/50 [%100] TAMAMLANDI**, `750` kilitli kök / `%94,81` köklü kapsam, tüm Kur'an kelimelerinin `%96,65`'i)
- `data/etap_3k_key_roots.json` & `data/ETAP_3K_KAVRAM.md`: 5 sureyi daha `%100` kilitleyen kökler (84 İnşikâk, 86 Târık, 90 Beled, 91 Şems, 45 Câsiye — toplam `40` tam kilitli sure; Sure 60–66, Sure 84–88 ve Sure 90–114 [son 25 sure] arası kesintisiz `%100` kilit) ve `12–11` geçişli yüksek frekanslı çekirdek kökler (**50/50 [%100] TAMAMLANDI**, `800` kilitli kök / `%95,43` köklü kapsam, tüm Kur'an kelimelerinin `%97,05`'i)
- `data/etap_3l_key_roots.json` & `data/ETAP_3L_KAVRAM.md`: 5 sureyi daha `%100` kilitleyen kökler (71 Nûh, 49 Hucurât, 58 Mücâdele, 77 Mürselât, 89 Fecr — toplam `45` tam kilitli sure; Sure 60–66 ve Sure 84–114 [son 31 sure] arası kesintisiz `%100` kilit), kalan tüm 4+ açık Furûk tepe uçları, kalan tüm `11` geçişli kökler ve `أ-ص-ل` (**50/50 [%100] TAMAMLANDI**, `850` kilitli kök / `%95,94` köklü kapsam, tüm Kur'an kelimelerinin `%97,38`'i)
- `data/etap_3m_key_roots.json` & `data/ETAP_3M_KAVRAM.md`: 5 sureyi daha `%100` kilitleyen kökler (83 Mutaffifîn, 80 Abese, 74 Müddessir, 75 Kıyâmet, 81 Tekvîr — toplam `50` tam kilitli sure; Sure 60–66 ve Sure 80–114 [son 35 sure] arası kesintisiz `%100` kilit) ve kalan tüm `10` geçişli kökler [`0` kalan ≥10-geçişli kök!] (**50/50 [%100] TAMAMLANDI**, `900` kilitli kök / `%96,32` köklü kapsam, tüm Kur'an kelimelerinin `%97,62`'si)
- `data/etap_3n_key_roots.json` & `data/ETAP_3N_KAVRAM.md`: 5 sureyi daha `%100` kilitleyen kökler (32 Secde, 44 Duhân, 78 Nebe, 76 İnsân, 70 Meâric — toplam `55` tam kilitli sure; Sure 60–66, Sure 74–78 ve Sure 80–114 [son 35 sure] arası kesintisiz `%100` kilit), kalan tüm `9` geçişli kökler [`0` kalan ≥9-geçişli kök!] ve `م-ل-ح` / `ل-ط-ف` (**50/50 [%100] TAMAMLANDI**, `950` kilitli kök / `%96,78` köklü kapsam, tüm Kur'an kelimelerinin `%97,92`'si)
- `data/etap_3o_key_roots.json` & `data/ETAP_3O_KAVRAM.md`: 5 sureyi daha `%100` kilitleyen kökler (30 Rûm, 46 Ahkâf, 57 Hadîd, 13 Ra'd, 59 Haşr — toplam `60` tam kilitli sure; Sure 44–46, Sure 57–66 [10'lu Medînî bloğu], Sure 74–78 ve Sure 80–114 [son 35 sure] arası kesintisiz `%100` kilit) ve kalan tüm `8` ve `7` geçişli kökler [`0` kalan ≥7-geçişli kök!] (**50/50 [%100] TAMAMLANDI**, **`1.000` kilitli kök** / `%97,23` köklü kapsam, tüm Kur'an kelimelerinin `%98,21`'i)
- `data/etap_3p_key_roots.json` & `data/ETAP_3P_KAVRAM.md`: Kalan tüm `24` adet `6` geçişli kök [`0` kalan ≥6-geçişli kök!] ve en yüksek öncelikli `26` adet `5` geçişli kök (**50/50 [%100] TAMAMLANDI**, **`1.050` kilitli kök** / `%97,78` köklü kapsam, tüm Kur'an kelimelerinin `%98,57`'si)
- `data/etap_3q_key_roots.json` & `data/ETAP_3Q_KAVRAM.md`: Kalan tüm `18` adet `5` geçişli kök [`0` kalan ≥5-geçişli kök!], `6` yeni surenin (`10`, `29`, `31`, `42`, `72`, `73`) `%100` kilidi ve `2` çekirdek `4` geçişli kök (**50/50 [%100] TAMAMLANDI**, **`1.100` kilitli kök** / `%98,11` köklü kapsam, tüm Kur'an kelimelerinin `%98,78`'i, **`66` sure `%100` kilitli**)
- `data/etap_3r_key_roots.json` & `data/ETAP_3R_KAVRAM.md`: Kalan tüm `43` adet `4` geçişli kök [`0` kalan ≥4-geçişli kök!], Sure `40 Gâfir`'in `%100` kilidi (`أ-ز-ف`, `ح-ن-ج-ر`, `ف-و-ض`) ve `4` çekirdek Sure 52 kökü (`م-و-ر`, `ر-ك-م`, `ك-ه-ن`, `أ-ل-ت`) (**50/50 [%100] TAMAMLANDI**, **`1.150` kilitli kök** / `%98,48` köklü kapsam, tüm Kur'an kelimelerinin `%99,02`'si, **`67` sure `%100` kilitli**)
- `data/etap_3s_key_roots.json` & `data/ETAP_3S_KAVRAM.md`: `8` yeni surenin (`52`, `67`, `39`, `15`, `43`, `35`, `53`, `69`) `%100` kilidi (`39` kök) ve `11` açık Mesânî `3`-geçişli kök (**50/50 [%100] TAMAMLANDI**, **`1.200` kilitli kök** / `%98,68` köklü kapsam, tüm Kur'an kelimelerinin `%99,15`'i, **`75` sure `%100` kilitli**)
- `data/etap_3t_key_roots.json` & `data/ETAP_3T_KAVRAM.md`: `7` yeni surenin (`41`, `50`, `34`, `48`, `14`, `33`, `51`) `%100` kilidi (`47` kök) ve `3` çekirdek `3`-geçişli kök (**50/50 [%100] TAMAMLANDI**, **`1.250` kilitli kök** / `%98,87` köklü kapsam, tüm Kur'an kelimelerinin `%99,27`'si, **`82` sure `%100` kilitli**)
- `data/etap_3u_key_roots.json` & `data/ETAP_3U_KAVRAM.md`: `6` yeni surenin (`68`, `36`, `27`, `23`, `24`, `54`) `%100` kilidi (`46` kök) ve `4` çekirdek `3`-geçişli kök (`ح-ر-ض`, `ز-ف-ر`, `ف-ت-ل`, `ق-ر-د`) (**50/50 [%100] TAMAMLANDI**, **`1.300` kilitli kök** / `%99,05` köklü kapsam, tüm Kur'an kelimelerinin `%99,39`'u, **`88` sure `%100` kilitli**)
- `data/etap_3v_key_roots.json` & `data/ETAP_3V_KAVRAM.md`: `5` yeni surenin (`25`, `79`, `8`, `56`, `47`) `%100` kilidi (`45` kök) ve `5` çekirdek `3`-geçişli kök (`ذ-أ-ب`, `ض-غ-ث`, `ع-ي-ر`, `ص-ب-أ`, `ص-ب-و`) (**50/50 [%100] TAMAMLANDI**, **`1.350` kilitli kök** / `%99,21` köklü kapsam, tüm Kur'an kelimelerinin `%99,49`'u, **`93` sure `%100` kilitli**)
- `data/etap_3w_key_roots.json` & `data/ETAP_3W_KAVRAM.md`: `4` yeni surenin (`38`, `26`, `11`, `21`) `%100` kilidi (`42` kök) ve `8` çekirdek `3`-geçişli kök (`ل-ف-و`, `ن-ف-ذ`, `ر-م-ن`, `ب-ر-ح`, `ف-ز-ز`, `ج-ذ-ع`, `ر-غ-د`, `س-ل-و`) (**50/50 [%100] TAMAMLANDI**, **`1.400` kilitli kök** / `%99,39` köklü kapsam, tüm Kur'an kelimelerinin `%99,60`'ı, **`97` sure `%100` kilitli**)
- `data/etap_3x_key_roots.json` & `data/ETAP_3X_KAVRAM.md`: `4` yeni surenin (`55`, `6`, `28`, `37`) `%100` kilidi (`47` kök), kalan son `2` adet `3`-geçişli kök (`ق-ر-ح`, `خ-ي-ط` → `0` kalan ≥3-geçişli kök!) ve `ك-ل-و` (**50/50 [%100] TAMAMLANDI**, **`1.450` kilitli kök** / `%99,52` köklü kapsam, tüm Kur'an kelimelerinin `%99,69`'u, **`101` sure `%100` kilitli**)
- `data/etap_3y_key_roots.json` & `data/ETAP_3Y_KAVRAM.md`: `4` yeni surenin (`17`, `18`, `19`, `16`) `%100` kilidi (`46` kök) ve `4` çekirdek `2`-geçişli kök (`ش-ف-و`, `خ-ب-ل`, `م-ح-ص`, `م-ح-ق`) (**50/50 [%100] TAMAMLANDI**, **`1.500` kilitli kök** / `%99,65` köklü kapsam, tüm Kur'an kelimelerinin `%99,77`'si, **`105` sure `%100` kilitli**)
- `data/etap_3z_key_roots.json` & `data/ETAP_3Z_KAVRAM.md`: `3` yeni surenin (`3`, `9`, `7`) `%100` kilidi (`40` kök) ve Sure `20 Tâhâ` ilk `10` tekil kökü (**50/50 [%100] TAMAMLANDI**, **`1.550` kilitli kök** / `%99,78` köklü kapsam, tüm Kur'an kelimelerinin `%99,86`'sı, **`108` sure `%100` kilitli**)
- `data/etap_3aa_key_roots.json` & `data/ETAP_3AA_KAVRAM.md`: `3` yeni surenin (`20`, `22`, `12`) `%100` kilidi (`39` kök) ve Sure `5 Mâide` ilk `11` kökü (**50/50 [%100] TAMAMLANDI**, **`1.600` kilitli kök** / `%99,90` köklü kapsam, tüm Kur'an kelimelerinin `%99,94`'ü, **`111` sure `%100` kilitli**)
- `data/etap_3ab_key_roots.json` & `data/ETAP_3AB_KAVRAM.md`: Son `3` surenin (`5`, `4`, `2`) `%100` kilidi (`42` kök) (**42/42 [%100] TAMAMLANDI**, **`1.642 / 1.642` kilitli kök** / `%100,00` köklü kapsam, tüm Kur'an kelimelerinin `%100,00`'ü, **`114 / 114` sure `%100` kilitli — FAZ 1 %100 TAMAMLANDI!**)
- `data/particles_and_prepositions.json` & `data/EDAT_VE_HARFICER_HARITASI.md`: Kur'an'daki köksüz katmanın (`v3.1` — `11` harf-i cer grubu, `16` yapısal/mantıksal edat ve ilgi-zamir grubu, tüm `24` benzersiz köksüz `N/ADJ/IMPN` lemması [`25` etiket-biçimi], tüm `77` köksüz `PN` özel ad ve `14` Hurûf-u Mukattaa `INL` açılışı) **%100** mühürlü haritası (Faz 2 omurgası)
- `data/meal/`: Faz 2 kural kilitli meal çıktıları (sure bazlı tekil dosyalar `surahs/<NNN>_<slug>.json` + `meal_index.json` + birleşik `quran_meal.json` + kilitli kalıp/kök sözlüğü `phrase_glossary.json` + web arayüzü uyumlu sure bazlı `audit_notes.json` + tek dosya Markdown `DENETIM_NOTLARI.md`)
- `data/quran-*.txt` & `data/quranic-corpus-morphology-0.4.txt`: Yerel Kur'an metinleri ve morfoloji korpusu
- `tools/`: Saf Python standart kütüphanesiyle çalışan doğrulama ve üretim araçları (ek paket kurulumu gerektirmez)

## 🛠️ Doğrulama ve Güncelleme Komutları (Linux / macOS / Windows)

Tüm araçlar harici paket gerektirmeden Python 3 ile çalışır:

```bash
# Yeni mühürlenen kök sonrası kavram JSON dosyasını üret/güncelle
python3 tools/build_kavramlar.py

# İndeksleri ve özet dosyaları yenile
python3 tools/generate_top_100.py
python3 tools/generate_second_100.py
python3 tools/generate_etap_2_5.py
python3 tools/generate_etap_3.py
python3 tools/generate_etap_3c.py
python3 tools/generate_etap_3d.py
python3 tools/generate_etap_3e.py
python3 tools/generate_etap_3f.py
python3 tools/generate_etap_3g.py
python3 tools/generate_etap_3h.py
python3 tools/generate_etap_3i.py
python3 tools/generate_etap_3j.py
python3 tools/generate_etap_3k.py
python3 tools/generate_etap_3l.py
python3 tools/generate_etap_3m.py
python3 tools/generate_etap_3n.py
python3 tools/generate_etap_3o.py
python3 tools/generate_etap_3p.py
python3 tools/generate_etap_3q.py
python3 tools/generate_etap_3r.py
python3 tools/generate_etap_3s.py
python3 tools/generate_etap_3t.py
python3 tools/generate_etap_3u.py
python3 tools/generate_etap_3v.py
python3 tools/generate_etap_3w.py
python3 tools/generate_etap_3x.py
python3 tools/generate_etap_3y.py
python3 tools/generate_etap_3z.py
python3 tools/generate_etap_3aa.py
python3 tools/generate_etap_3ab.py
python3 tools/generate_compact_roots.py

# Faz 2 meal dosyalarını birleştir/senkronla ve hızlı doğrula
python3 tools/build_meal.py
python3 tools/build_meal.py --check

# Faz 2 Konsey çalışması için ayet bloğu incele veya sure JSON iskeleti üret
python3 tools/build_meal.py --inspect 2:1-5
python3 tools/build_meal.py --scaffold 112

# Zorunlu sıfır hata bütünlük doğrulaması (her kök veya sure sonrası şart)
python3 tools/verify_project.py
```

## 🌐 Web (Antigravity Remote Agents / Agent Preview) Çalışma ve Senkronizasyon Kuralları

**Antigravity Web (`antigravity.google.com` / Remote Agents)** veya bulut ortamında devam ederken:

1. **Başlangıç:** Yeni bir sohbet açıldığında ajan önce `MEAL_INCELESTIRME_DURUMU.md`, `README.md`, `PROMPT.md` ve `tools/QUALITY_CONSTITUTION.md` dosyalarını okuyarak güncel ilerlemeyi (`data/locked_roots.json` ve `data/meal/meal_index.json`) teyit eder.
2. **Zorunlu Doğrulama ve Otomatik Durum Güncellemesi:** Her tamamlanan meal inceleştirme bölümü/suresi sonrasında ilgili doğrulama zinciri sıfır hatayla çalıştırılır ve `MEAL_INCELESTIRME_DURUMU.md` dosyası kullanıcı hatırlatmadan otomatik güncellenir.
3. **Kalıcı Kayıt ve GitHub Senkronizasyonu (ZORUNLU KURAL):** Bulut (Remote Agents) oturumları geçici bir çalışma kopyası üzerinde çalıştığından, yapılan değişikliklerin kaybolmaması için ajan **doğrulanan her görev/etap sonunda** kullanıcıya hemen hatırlatarak onay alır ve değişiklikleri GitHub deposuna (`git commit` ve `git push`) kalıcı olarak gönderir. Kullanıcı oturum başında otomatik gönderim onayı verdiyse her doğrulanan adım sonunda doğrudan GitHub'a işler.
4. **PC ile Eşitleme:** Web oturumunda GitHub'a işlenen güncellemeler, yerel PC'ye dönüldüğünde tek adımda (`git pull`) bilgisayara çekilerek iki ortam %100 senkron tutulur.
