# -*- coding: utf-8 -*-
"""
Etap 3W Kilit Kavramlar (4 Yeni Sure %100 Tam Kilidi [38 Sâd, 26 Şuarâ, 11 Hûd, 21 Enbiyâ -> 97 Tam Sure!] +
8 Çekirdek 3-Geçişli Kök [ل-ف-و, ن-ف-ذ, ر-م-ن, ب-ر-ح, ف-ز-ز, ج-ذ-ع, ر-غ-د, س-ل-و] — 50 Kök -> 1.400 Kilitli Kök!)
Tabula Rasa Mesânî Çözümleme Sistemi (v3.0)

1.350 mühürlü kökten sonra (%99,21 köklü / %99,49 tüm kelime kapsamı, ≥4 açık kök = 0, 93 tam sure),
Sure 38 (`Sâd`), Sure 26 (`Şuarâ`), Sure 11 (`Hûd`) ve Sure 21 (`Enbiyâ`) surelerini %100 kilitleyen 42 kök ile
8 adet 3-geçişli çekirdek kökü indeksler; sözlüğü 1.400 kilitli kök eşiğine ve 97 tam kilitli sureye ulaştırır.
"""

import json
import os
import re
import sys
from collections import Counter, defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_kavramlar import ROOT_CONFIG
from quran_analyzer import DATA_DIR, to_arabic_root, to_latin_root

ETAP_3W_ROOTS_SPEC = [
    # Kategori 1: Sure 38 (Sâd) %100 Tam Kilidi (10 Kök -> 94. Tam Sure!)
    ('$kl', 'Sure 38 Sâd Kilidi', 'Şekl ve Şâkile (2/2: iç eğilim kalıbı ve davranışla eşleşen türdeş karşılık — 17:84, 38:58)'),
    ('Sfn', 'Sure 38 Sâd Kilidi', 'Sâfinât (1/1: bir ayağının tırnak ucunu yere dayayıp sükunetle bekleyen terbiyeli atlar — 38:31)'),
    ('Tfq', 'Sure 38 Sâd Kilidi', 'Tafika (3/3: hiç beklemeden bir işe girişip derhal elleriyle koyulmak — 7:22, 20:121, 38:33)'),
    ('gwS', 'Sure 38 Sâd Kilidi', 'Gavvâs (2/2: suyun derin diplerine dalarak inci ve gizli cevher çıkaran usta dalgıç — 21:82, 38:37)'),
    ('jwd', 'Sure 38 Sâd Kilidi', 'Ciyâd (1/1: koşu cömertliği üstün, soylu ve süratli seçkin binek atları — 38:31)'),
    ('lwt', 'Sure 38 Sâd Kilidi', 'Lâte Hîne (1/1: fırsat geçtikten sonraki yokluk edatı; artık zamanı çoktan geçti — 38:3)'),
    ('nwS', 'Sure 38 Sâd Kilidi', 'Menâs (1/1: gerisin geri çekilip sıyrılarak kurtulunacak kaçış aralığı/zamanı — 38:3)'),
    ('qTT', 'Sure 38 Sâd Kilidi', 'Kıtt (1/1: kesilip ayrılan hesap hissesi ve yazılı amel/pay belgesi — 38:16)'),
    ('rkD', 'Sure 38 Sâd Kilidi', 'Yerkudûn ve Urkud (3/3: panik içinde ayaklarıyla kaçışmak ve ayağı yere hızla vurmak — 21:12-13, 38:42)'),
    ('rxw', 'Sure 38 Sâd Kilidi', 'Ruhâen (1/1: şiddetle kırıp geçmeden yumuşak ve uysalca boyun eğip esen rüzgar — Sure 38 Sâd %100!)'),

    # Kategori 2: Sure 26 (Şuarâ) %100 Tam Kilidi (11 Kök -> 95. Tam Sure!)
    ('$r*m', 'Sure 26 Şuarâ Kilidi', 'Şirzime (1/1: ana gövdeden kırılıp dağılmış küçücük ve güçsüz azınlık bölük — 26:54)'),
    ('Dyr', 'Sure 26 Şuarâ Kilidi', 'Lâ Dayr (1/1: ölüm tehdidine karşı gerçeğe dönüş yolunda zerre zarar gelmemesi — 26:50)'),
    ('Twd', 'Sure 26 Şuarâ Kilidi', 'Tavd (1/1: yarılan denizin iki yanında sarsılmadan dikilip yükselen devasa dağ kütlesi — 26:63)'),
    ('bxE', 'Sure 26 Şuarâ Kilidi', 'Bâhi\'un Nefseke (2/2: gerçeğe sırt dönenler yüzünden üzüntüden canını tüketip eritmek — 18:6, 26:3)'),
    ('frh', 'Sure 26 Şuarâ Kilidi', 'Fârihîn (1/1: taşkınca böbürlenip şımararak usta ellerle kayalardan evler yontmak — 26:149)'),
    ('hDm', 'Sure 26 Şuarâ Kilidi', 'Hadm ve Hadîm (2/2: hak edilenden eksiltilip kemirilmemek ve ağızda eriyen taze meyve — 20:112, 26:148)'),
    ('kbkb', 'Sure 26 Şuarâ Kilidi', 'Kübkibû (1/1: ardı ardına tepetaklak devrilerek çukura yuvarlanıp atılmak — 26:94)'),
    ('lqf', 'Sure 26 Şuarâ Kilidi', 'Telkaf (3/3: atılan sahte illüzyonları hızla kapıp yutuvermek — 7:117, 20:69, 26:45)'),
    ('qsTs', 'Sure 26 Şuarâ Kilidi', 'Kıstâs (2/2: en küçük sapmayı dahi açığa vuran doğru ve hassas denge terazisi — 17:35, 26:182)'),
    ('ryE', 'Sure 26 Şuarâ Kilidi', 'Rî\' (1/1: her yandan göze çarpan yüksek tepe sırtı ve işlek geçit noktası — 26:128)'),
    ('vEb', 'Sure 26 Şuarâ Kilidi', 'Su\'bân (2/2: Musa\'nın asası bırakılınca apaçık kıvrak ve iri yılana dönüşmesi — Sure 26 Şuarâ %100!)'),

    # Kategori 3: Sure 11 (Hûd) %100 Tam Kilidi (12 Kök -> 96. Tam Sure!)
    ('Awh', 'Sure 11 Hûd Kilidi', 'Evvâh (2/2: insanların akıbetine merhamet sızısıyla iç geçirip yalvaran ince yürek — 9:114, 11:75)'),
    ('Hbs', 'Sure 11 Hûd Kilidi', 'Yahbisuhû ve Tahbisûn (2/2: önüne set çekip alıkoymak ve tanıkları süreyle bekletmek — 5:106, 11:8)'),
    ('Hn*', 'Sure 11 Hûd Kilidi', 'Hanîz (1/1: kızgın taşların üstünde kendi yağı damlayacak biçimde ağır ağır kızartılmış — 11:69)'),
    ('blE', 'Sure 11 Hûd Kilidi', 'İbla\'î (1/1: yerkürenin tufan sularını hiç iz bırakmadan içine çekip yutması — 11:44)'),
    ('hrE', 'Sure 11 Hûd Kilidi', 'Yühra\'ûn (2/2: nefsî arzu yahut kör taklit itkisiyle şuursuzca koşturup durmak — 11:78, 37:70)'),
    ('j**', 'Sure 11 Hûd Kilidi', 'Cüzâz ve Gayru Meczûz (2/2: putları parça parça kırıp ufalamak ve hiç kesilip kopmayan bağış — 11:108, 21:58)'),
    ('qlE', 'Sure 11 Hûd Kilidi', 'Akli\'î (1/1: göğün yağan suyunu kesip durdurarak bulutları yerinden çekmesi — 11:44)'),
    ('rfd', 'Sure 11 Hûd Kilidi', 'Rifd ve Merfûd (2/2: elden ele uzatılan takviye payı ve arka çıkan lanetli karşılık — 11:99 [2x])'),
    ('rwE', 'Sure 11 Hûd Kilidi', 'Er-Rev\' (1/1: yabancı konuklar karşısında İbrahim\'in kalbine düşen ani ürküntünün gidişi — 11:74)'),
    ('sEd', 'Sure 11 Hûd Kilidi', 'Su\'idû (2/2: kötü bahtlı şakî karşısında huzura erişmiş bahtlı ve esen kılınanlar — 11:105, 11:108)'),
    ('xbt', 'Sure 11 Hûd Kilidi', 'Ehbetû ve Muhbitîn (3/3: kibir katılığı eriyerek kalbin tevazulu dinginlikle yatışması — 11:23, 22:34, 22:54)'),
    ('zry', 'Sure 11 Hûd Kilidi', 'Tezderî (1/1: kibirli gözlerin dış görünüşe bakarak zayıfları hor görüp küçümsemesi — Sure 11 Hûd %100!)'),

    # Kategori 4: Sure 21 (Enbiyâ) %100 Tam Kilidi (9 Kök -> 97. Tam Sure!)
    ('Hdb', 'Sure 21 Enbiyâ Kilidi', 'Hadeb (1/1: tepesi kabarmış sırt ve yüksek tümseklerden dalga dalga akın etme — 21:96)'),
    ('dmg', 'Sure 21 Enbiyâ Kilidi', 'Yedmağu (1/1: gerçeğin sahteliğin tam beynine vurup düşünce kalesini yarıp yok etmesi — 21:18)'),
    ('fhm', 'Sure 21 Enbiyâ Kilidi', 'Fehhemnâhâ (1/1: karmaşık hukuk meselesinin özünü Süleyman\'ın kalbine incelikle kavratma — 21:79)'),
    ('ftq', 'Sure 21 Enbiyâ Kilidi', 'Fefetaknâhumâ (1/1: bitişik kapalı gök ile yeri birbirinden söküp ayırarak açma — 21:30)'),
    ('klA', 'Sure 21 Enbiyâ Kilidi', 'Yekle\'ukum (1/1: insanı gece ve gündüz görünmez tehlikelerden gözetip korumak — 21:42)'),
    ('nfH', 'Sure 21 Enbiyâ Kilidi', 'Nefha (1/1: büyük felaket gelmeden hafifçe dokunuveren ilk uyarı esintisi/soluğu — 21:46)'),
    ('nwn', 'Sure 21 Enbiyâ Kilidi', 'Zü\'n-Nûn (1/1: Yûnus elçisinin büyük balık imtihanını simgeleyen balık sahibi sıfatı — 21:87)'),
    ('qSm', 'Sure 21 Enbiyâ Kilidi', 'Kasamnâ (1/1: zalim kent düzeninin belini tam ortasından kırıp çökertmek — 21:11)'),
    ('rtq', 'Sure 21 Enbiyâ Kilidi', 'Retkan (1/1: ayrılıp açılmadan önce göklerin ve yerin tek kütlede bitişikliği — Sure 21 Enbiyâ %100!)'),

    # Kategori 5: Kalan 3-Geçişli Çekirdek Kökler (8 Kök -> 1.400 Kök!)
    ('lfw', '3-Geçiş Çekirdek', 'Elfeynâ ve Elfeyâ (3/3: bilinçli araştırmadan yoksun hazır buluş ve kapıda ansızın karşılaşma — 2:170, 12:25, 37:69)'),
    ('nf*', '3-Geçiş Çekirdek', 'Tenfuzû (3/3: gök-yer sınırını delip geçmek için çetin yetki şartı — 55:33 [3x])'),
    ('rmn', '3-Geçiş Çekirdek', 'Rummân (3/3: aynı sudan çıkan yakut taneli seçkin nar meyvesi — 6:99, 6:141, 55:68)'),
    ('brH', '3-Geçiş Çekirdek', 'Ebraha ve Lâ Yebrah (3/3: iki denizin birleştiği yere varıncaya dek yürüyüşten vazgeçmemek — 12:80, 18:60, 20:91)'),
    ('fzz', '3-Geçiş Çekirdek', 'İstefziz (3/3: sesiyle yerinden oynatıp zihni sarsarak kışkırtıp ayartmak — 17:64, 17:76, 17:103)'),
    ('j*E', '3-Geçiş Çekirdek', 'Ciz\'u\'n-Nahle (3/3: dayanılan sert hurma gövdesi/kütüğü ve asılma tehdidi — 19:23, 19:25, 20:71)'),
    ('rgd', '3-Geçiş Çekirdek', 'Ragaden (3/3: darlık ve kıtlık olmadan dilediğince bol, ferah ve esenlikli rızık — 2:35, 2:58, 16:112)'),
    ('slw', '3-Geçiş Çekirdek', 'Es-Selvâ (3/3: çöl yolculuğunda zahmetsizce indirilen teselli rızkı bıldırcın kuşu — 1.400. KÖK!)'),
]


def generate_etap_3w():
    morph_file = os.path.join(DATA_DIR, 'quranic-corpus-morphology-0.4.txt')
    locked_file = os.path.join(DATA_DIR, 'locked_roots.json')

    with open(locked_file, 'r', encoding='utf-8') as f:
        locked_roots = set(json.load(f)['locked_roots'].keys())

    roots_count = Counter()
    roots_ayahs = defaultdict(set)
    roots_lemmas = defaultdict(Counter)
    roots_sample_loc = {}

    with open(morph_file, 'r', encoding='utf-8') as f:
        for raw_line in f:
            line = raw_line.strip()
            if not line.startswith('('):
                continue
            m_root = re.search(r'ROOT:([^|\s]+)', line)
            if not m_root:
                continue
            bw = m_root.group(1)
            roots_count[bw] += 1
            m_loc = re.match(r'\((\d+):(\d+):(\d+):', line)
            if m_loc:
                s, a = int(m_loc.group(1)), int(m_loc.group(2))
                roots_ayahs[bw].add((s, a))
                if bw not in roots_sample_loc:
                    roots_sample_loc[bw] = f"{s}:{a}"
            m_lem = re.search(r'LEM:([^|\s]+)', line)
            if m_lem:
                roots_lemmas[bw][m_lem.group(1)] += 1

    global_ranks = {bw: idx for idx, (bw, _) in enumerate(roots_count.most_common(), 1)}
    total_corpus_tokens = sum(roots_count.values())

    items = []
    seen_bw = set()
    spec_bw_set = set()
    for etap_rank, (bw, category, rationale) in enumerate(ETAP_3W_ROOTS_SPEC, 1):
        if bw in seen_bw:
            raise ValueError(f"ETAP_3W_ROOTS_SPEC içinde mükerrer kök: {bw}")
        seen_bw.add(bw)
        spec_bw_set.add(bw)
        ar_root = to_arabic_root(bw)
        is_locked = ar_root in locked_roots
        top_lemmas = [lem for lem, _ in roots_lemmas[bw].most_common(4)]
        concept_desc = (
            ROOT_CONFIG[ar_root]['concept_name']
            if (is_locked and ar_root in ROOT_CONFIG)
            else f"Analiz Bekliyor ({', '.join(top_lemmas)})"
        )
        items.append({
            'etap_3w_rank': etap_rank,
            'category': category,
            'global_rank': global_ranks.get(bw),
            'root_arabic': ar_root,
            'root_latin': to_latin_root(bw),
            'buckwalter': bw,
            'frequency': roots_count.get(bw, 0),
            'unique_ayahs': len(roots_ayahs[bw]),
            'rationale': rationale,
            'concept_label': concept_desc,
            'is_locked': is_locked,
            'sample_ayah': roots_sample_loc.get(bw, ''),
            'top_lemmas': top_lemmas,
        })

    all_target_bw = set(spec_bw_set)
    for ar_r in locked_roots:
        cfg = ROOT_CONFIG.get(ar_r)
        if cfg and cfg.get('buckwalter'):
            all_target_bw.add(cfg['buckwalter'])
    target_covered_tokens = sum(roots_count[b] for b in all_target_bw)
    target_cov_pct = (target_covered_tokens / total_corpus_tokens) * 100.0

    locked_bw_now = {
        ROOT_CONFIG[ar_r]['buckwalter']
        for ar_r in locked_roots
        if ar_r in ROOT_CONFIG and ROOT_CONFIG[ar_r].get('buckwalter')
    }
    current_cov_pct = (sum(roots_count[b] for b in locked_bw_now) / total_corpus_tokens) * 100.0

    locked_cnt = sum(1 for i in items if i['is_locked'])
    total_tokens = sum(i['frequency'] for i in items)

    out_json = {
        'package': 'Faz 1 - Etap 3W (4 Yeni Tam Sure Kilidi [38 Sâd, 26 Şuarâ, 11 Hûd, 21 Enbiyâ -> 97 Tam Sure!] + 8 Çekirdek 3-Geçişli Kök — 1.400 Kök!)',
        'target_count': len(items),
        'locked_count': locked_cnt,
        'total_tokens_in_package': total_tokens,
        'total_corpus_tokens': total_corpus_tokens,
        'current_coverage_pct': round(current_cov_pct, 2),
        'target_coverage_pct': round(target_cov_pct, 2),
        'etap_3w_roots': items,
    }
    json_path = os.path.join(DATA_DIR, 'etap_3w_key_roots.json')
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(out_json, f, ensure_ascii=False, indent=2)

    pct_now_str = f"{current_cov_pct:.2f}".replace('.', ',')
    pct_target_str = f"{target_cov_pct:.2f}".replace('.', ',')
    md_lines = [
        "# ETAP 3W: 4 YENİ TAM SURE KİLİDİ (38, 26, 11, 21) + 8 ÇEKİRDEK KÖK — 1.400 KÖK!",
        "## Tabula Rasa Mesânî Çözümleme Sistemi (v3.0 — Faz 1 1.400 Kök Hedefi & 97 Tam Kilitli Sure!)",
        "",
        "> [!IMPORTANT]",
        f"> **HEDEF KAPSAM:** 1.350 mühürlü kökten (`%99,21`) sonra, `4` yeni sureyi `%100` kilitleyen `42` kök (`38 Sâd`, `26 Şuarâ`, `11 Hûd`, `21 Enbiyâ` → toplam `97` tam kilitli sûre!) ve `8` çekirdek `3`-geçişli kök olmak üzere **50 kök** (`{total_tokens}` geçiş) mühürlenerek toplam sözlük **1.400 kilitli köke (`%{pct_target_str}` kümülatif köklü kapsam)** ulaştırılır.",
        f"> **Etap 3W İçinde Şu Ana Kadar Mühürlenen:** {locked_cnt} / {len(items)} Kök (Toplam Mühürlü: {len(locked_roots)} Kök | Güncel Kapsam: %{pct_now_str})",
        "",
        "| Etap Sıra | Kategori | Genel Sıra | Kök (Arapça) | Kök (Latin) | Geçiş | Ayet | Örnek | Stratejik Önemi / Kavram Durumu | Durum |",
        "| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: |",
    ]
    for it in items:
        badge = "✅ **MÜHÜRLÜ**" if it['is_locked'] else "⏳ *Bekliyor*"
        desc = it['concept_label'] if it['is_locked'] else it['rationale']
        md_lines.append(
            f"| {it['etap_3w_rank']} | {it['category']} | {it['global_rank']} | "
            f"`{it['root_arabic']}` | `{it['root_latin']}` | **{it['frequency']}** | {it['unique_ayahs']} | "
            f"{it['sample_ayah']} | {desc} | {badge} |"
        )
    md_lines.append("")

    md_path = os.path.join(DATA_DIR, 'ETAP_3W_KAVRAM.md')
    with open(md_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(md_lines))

    print(
        f"Etap 3W JSON üretildi: {json_path} "
        f"({locked_cnt}/{len(items)} mühürlü | Güncel: %{pct_now_str} -> Hedef 1400 kök: %{pct_target_str})"
    )
    print(f"Etap 3W Markdown üretildi: {md_path}")


if __name__ == '__main__':
    generate_etap_3w()
