# -*- coding: utf-8 -*-
"""
Etap 3X Kilit Kavramlar (4 Yeni Sure %100 Tam Kilidi [55 Rahmân, 6 En'âm, 28 Kasas, 37 Sâffât -> 101 Tam Sure!] +
Son 2 Adet 3-Geçişli Kök [ق-ر-ح, خ-ي-ط -> 0 kalan >=3!] + 1 Çekirdek 2-Geçişli Kök [ك-ل-و] — 50 Kök -> 1.450 Kilitli Kök!)
Tabula Rasa Mesânî Çözümleme Sistemi (v3.0)

1.400 mühürlü kökten sonra (%99,39 köklü / %99,60 tüm kelime kapsamı, 97 tam sure),
Sure 55 (`Rahmân`), Sure 6 (`En'âm`), Sure 28 (`Kasas` — 100. Tam Sure!) ve Sure 37 (`Sâffât` — 101. Tam Sure!)
surelerini %100 kilitleyen 47 kök ile kalan son 2 adet 3-geçişli kökü ve 1 çekirdek 2-geçişli kökü indeksler;
sözlüğü 1.450 kilitli kök eşiğine, 101 tam kilitli sureye ve 0 kalan >=3-geçişli kök eşiğine ulaştırır.
"""

import json
import os
import re
import sys
from collections import Counter, defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_kavramlar import ROOT_CONFIG
from quran_analyzer import DATA_DIR, to_arabic_root, to_latin_root

ETAP_3X_ROOTS_SPEC = [
    # Kategori 1: Sure 55 (Rahmân) %100 Tam Kilidi (11 Kök -> 98. Tam Sure!)
    ('Tmv', 'Sure 55 Rahmân Kilidi', 'Yetmishünne (2/2: el değmemiş saflık ve önceden dokunulmamış temizlik — 55:56, 55:74)'),
    ('jll', 'Sure 55 Rahmân Kilidi', 'Zü\'l-Celâl (2/2: kuşatıcı yücelik, ağırlık ve sarsılmaz ululuk — 55:27, 55:78)'),
    ('jny', 'Sure 55 Rahmân Kilidi', 'Cenî ve Cenâ (2/2: dalından koparılmaya hazır taze ve yakın devşirme meyve — 19:25, 55:54)'),
    ('$wZ', 'Sure 55 Rahmân Kilidi', 'Şuvâz (1/1: dumansız saf alev dili ve kızgın ateş yalımı — 55:35)'),
    ('Anm', 'Sure 55 Rahmân Kilidi', 'El-Enâm (1/1: yeryüzüne serilen tüm canlı varlıklar ve yaratılmış topluluklar — 55:10)'),
    ('Ebqr', 'Sure 55 Rahmân Kilidi', 'Abkarî (1/1: eşsiz incelikte dokunmuş göz alıcı seçkin yaygı ve döşeme — 55:76)'),
    ('dhm', 'Sure 55 Rahmân Kilidi', 'Müdhâmmetân (1/1: sulak bereketten koyu zümrüt yeşiline çalan iki gür bahçe — 55:64)'),
    ('fnn', 'Sure 55 Rahmân Kilidi', 'Efnân (1/1: çeşit çeşit açılıp uzanan gür ve verimli ağaç dalları — 55:48)'),
    ('nDx', 'Sure 55 Rahmân Kilidi', 'Naddâhatân (1/1: yerden durmaksızın fışkırıp kaynayan iki gür pınar — 55:66)'),
    ('rfrf', 'Sure 55 Rahmân Kilidi', 'Refref (1/1: yumuşak, dalgalı ve yemyeşil yaygı / yastık örtüsü — 55:76)'),
    ('xym', 'Sure 55 Rahmân Kilidi', 'El-Hiyâm (1/1: bahçe içinde korunaklı ve dingin çadır/otak mekânları — Sure 55 Rahmân %100!)'),

    # Kategori 2: Sure 6 (En'âm) %100 Tam Kilidi (12 Kök -> 99. Tam Sure!)
    ('bsl', 'Sure 6 En\'âm Kilidi', 'Tübsele ve Übsilû (2/2: kendi yaptıkları yüzünden rehin düşüp teslim/hapsolmak — 6:70 [2x])'),
    ('bzg', 'Sure 6 En\'âm Kilidi', 'Bâzığ (2/2: ufuktan yarıp doğarak ışığını yaymaya başlayan ay ve güneş — 6:77, 6:78)'),
    ('mlq', 'Sure 6 En\'âm Kilidi', 'İmlâk (2/2: eldeki geçim kaynağının tamamen tükenip yoksulluğa düşme korkusu — 6:151, 17:31)'),
    ('qrTs', 'Sure 6 En\'âm Kilidi', 'Kırtâs ve Karâtîs (2/2: üzerine yazı yazılan düz sayfa/parşömen tomarı — 6:7, 6:91)'),
    ('rTb', 'Sure 6 En\'âm Kilidi', 'Ratb ve Rutab (2/2: yaş/taze canlı doku ve dalından düşen olgun yaş hurma — 6:59, 19:25)'),
    ('$Hm', 'Sure 6 En\'âm Kilidi', 'Şuhûm (1/1: sığır ve koyunun iç organlarını saran eriyebilir iç yağı — 6:146)'),
    ('DAn', 'Sure 6 En\'âm Kilidi', 'Ed-Da\'n (1/1: yünlü yumuşak koyun sürüsü cinsi — 6:143)'),
    ('Hyr', 'Sure 6 En\'âm Kilidi', 'Hayrân (1/1: yolda pusulasını kaybedip dönüp durarak şaşkına düşen kimse — 6:71)'),
    ('mEz', 'Sure 6 En\'âm Kilidi', 'El-Ma\'z (1/1: sert kıllı ve çevik keçi sürüsü cinsi — 6:143)'),
    ('nwy', 'Sure 6 En\'âm Kilidi', 'En-Nevâ (1/1: toprağa düşüp yarılarak yeni yaşam fışkırtan sert meyve çekirdeği — 6:95)'),
    ('qnw', 'Sure 6 En\'âm Kilidi', 'Kınvân (1/1: hurma tomurcuğundan el mesafesine sarkan sık meyve salkımları — 6:99)'),
    ('ynE', 'Sure 6 En\'âm Kilidi', 'Yen\'ihî (1/1: meyvenin tam tadına ve rengine ererek olgunlaşma evresi — Sure 6 En\'âm %100!)'),

    # Kategori 3: Sure 28 (Kasas) %100 Tam Kilidi (12 Kök -> 100. TAM SURE!)
    ('Dmm', 'Sure 28 Kasas Kilidi', 'Udmum (2/2: elini koltuğuna veya yanına sıkıca yaklaştırıp birleştirmek — 20:22, 28:32)'),
    ('EDd', 'Sure 28 Kasas Kilidi', 'Adud (2/2: dirsek ile omuz arasındaki güçlü pazı ve omuz veren yardımcı dayanak — 18:51, 28:35)'),
    ('lqT', 'Sure 28 Kasas Kilidi', 'Yeltakıt ve İltakata (2/2: kuyudan veya ırmaktan bulup yerden çekip almak — 12:10, 28:8)'),
    ('srmd', 'Sure 28 Kasas Kilidi', 'Sermeden (2/2: aralıksız, dönüşümsüz ve hiç bitmeden sürüp giden gece/gündüz — 28:71, 28:72)'),
    ('*wd', 'Sure 28 Kasas Kilidi', 'Tezûdân (1/1: iki kadının sürülerini kalabalıktan geride tutup savuşturarak beklemesi — 28:23)'),
    ('bqE', 'Sure 28 Kasas Kilidi', 'El-Buk\'a (1/1: çevresinden ayırt edilen bereketli vadi düzlüğü ve toprak parçası — 28:30)'),
    ('fSH', 'Sure 28 Kasas Kilidi', 'Efsahu (1/1: pürüzsüz, akıcı ve meramını berrakça açığa vuran dil açıklığı — 28:34)'),
    ('j*w', 'Sure 28 Kasas Kilidi', 'Cezve (1/1: yanmakta olan ateşten ısınmak için koparılıp alınan kor parçası — 28:29)'),
    ('nwA', 'Sure 28 Kasas Kilidi', 'Le-Tenû\'u (1/1: Kârûn\'un hazine anahtarlarının güçlü topluluğa bile ağır gelip eğmesi — 28:76)'),
    ('qbH', 'Sure 28 Kasas Kilidi', 'El-Makbûhîn (1/1: çirkinliği açığa çıkarılıp iyilikten ve itibardan uzaklaştırılanlar — 28:42)'),
    ('rdA', 'Sure 28 Kasas Kilidi', 'Rid\'en (1/1: ağır yükü omuzlayıp sırtı pekiştiren destekçi ve doğrulayıcı yardımcı — 28:34)'),
    ('wkz', 'Sure 28 Kasas Kilidi', 'Fe-Vekezehû (1/1: Mûsâ\'nın kavgayı ayırırken yumruğuyla sertçe dürtüp itmesi — Sure 28 Kasas %100 / 100. TAM SURE!)'),

    # Kategori 4: Sure 37 (Sâffât) %100 Tam Kilidi (12 Kök -> 101. Tam Sure!)
    ('sqm', 'Sure 37 Sâffât Kilidi', 'Sakîm (2/2: bedence veya gönülce bitkin düşüp hastalık/incinme halinde olmak — 37:89, 37:145)'),
    ('wSb', 'Sure 37 Sâffât Kilidi', 'Vâsıb (2/2: hiç kesilmeden, gevşemeden ve aksamadan sürekli sürüp gitmek — 16:52, 37:9)'),
    ('$wb', 'Sure 37 Sâffât Kilidi', 'Şevb (1/1: saf olanı bozup bulandıran kaynar karışım ve katışık içecek — 37:67)'),
    ('Abq', 'Sure 37 Sâffât Kilidi', 'Ebeka (1/1: Yûnus\'un sorumluluk alanından başını alıp dolu gemiye kaçıp uzaklaşması — 37:140)'),
    ('gwl', 'Sure 37 Sâffât Kilidi', 'Gavl (1/1: içeni sinsice çarpıp baş ağrısı, sersemlik ve akıl yitimi veren zarar — 37:47)'),
    ('jbn', 'Sure 37 Sâffât Kilidi', 'El-Cebîn (1/1: alnın iki yanındaki şakak/alın yüzeyi — 37:103)'),
    ('lqm', 'Sure 37 Sâffât Kilidi', 'Fe\'ltekamehû (1/1: büyük balığın Yûnus\'u tek lokmada çiğnemeden ağzıyla kapıp yutması — 37:142)'),
    ('lzb', 'Sure 37 Sâffât Kilidi', 'Lâzib (1/1: birbirine sıkıca tutunup yapışan yoğun ve yoğrulabilir özlü balçık — 37:11)'),
    ('shm', 'Sure 37 Sâffât Kilidi', 'Fe-Sâheme (1/1: fırtınalı gemide pay/kura çekişmesine girip ok çekmek — 37:141)'),
    ('swH', 'Sure 37 Sâffât Kilidi', 'Sâha (1/1: evlerin ve yurdun tam ortasındaki geniş açık avlu/meydan — 37:177)'),
    ('tll', 'Sure 37 Sâffât Kilidi', 'Ve-Tellehû (1/1: İbrahim\'in oğlunu sınama anında yan/alın üstü yere yatırması — 37:103)'),
    ('zff', 'Sure 37 Sâffât Kilidi', 'Yeziffûn (1/1: deve kuşunun hızlanışı gibi telaşlı ve çabuk adımlarla koşup gelmek — Sure 37 Sâffât %100 / 101. Tam Sure!)'),

    # Kategori 5: Son 2 Adet 3-Geçişli Kök (0 kalan >=3!) + 1 Çekirdek 2-Geçişli Kök -> 1.450 Kök!
    ('qrH', 'Son 3-Geçişli Kökler', 'El-Karh (3/3: çarpışma ve mücadelede alınan derin yara ve sarsıntı — 3:140 [2x], 3:172)'),
    ('xyT', 'Son 3-Geçişli Kökler', 'El-Hayt ve El-Hıyât (3/3: şafağın beyaz-siyah ince ışık ipliği ve dar iğne deliği — 2:187 [2x], 7:40 — 0 kalan >=3!)'),
    ('klw', '2-Geçiş Çekirdek', 'Kilâhumâ ve Kiltâ (2/2: ikili bütünlüğün her iki tarafını kapsayan ikisi birden — 17:23, 18:33 — 1.450. KÖK!)'),
]


def generate_etap_3x():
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
    for etap_rank, (bw, category, rationale) in enumerate(ETAP_3X_ROOTS_SPEC, 1):
        if bw in seen_bw:
            raise ValueError(f"ETAP_3X_ROOTS_SPEC içinde mükerrer kök: {bw}")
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
            'etap_3x_rank': etap_rank,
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
        'package': 'Faz 1 - Etap 3X (4 Yeni Tam Sure Kilidi [55 Rahmân, 6 En\'âm, 28 Kasas, 37 Sâffât -> 101 Tam Sure!] + Son 2x3 [0 kalan >=3!] + 1x2 — 1.450 Kök!)',
        'target_count': len(items),
        'locked_count': locked_cnt,
        'total_tokens_in_package': total_tokens,
        'total_corpus_tokens': total_corpus_tokens,
        'current_coverage_pct': round(current_cov_pct, 2),
        'target_coverage_pct': round(target_cov_pct, 2),
        'etap_3x_roots': items,
    }
    json_path = os.path.join(DATA_DIR, 'etap_3x_key_roots.json')
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(out_json, f, ensure_ascii=False, indent=2)

    pct_now_str = f"{current_cov_pct:.2f}".replace('.', ',')
    pct_target_str = f"{target_cov_pct:.2f}".replace('.', ',')
    md_lines = [
        "# ETAP 3X: 4 YENİ TAM SURE KİLİDİ (55, 6, 28, 37 -> 101 SURE!) + SON 3-GEÇİŞLİLER — 1.450 KÖK!",
        "## Tabula Rasa Mesânî Çözümleme Sistemi (v3.0 — Faz 1 1.450 Kök, 101 Tam Sure & 0 Kalan ≥3-Geçişli Kök!)",
        "",
        "> [!IMPORTANT]",
        f"> **HEDEF KAPSAM:** 1.400 mühürlü kökten (`%99,39`) sonra, `4` yeni sureyi `%100` kilitleyen `47` kök (`55 Rahmân`, `6 En'âm`, `28 Kasas` [100. Tam Sure!], `37 Sâffât` [101. Tam Sure!]), kalan son `2` adet `3`-geçişli kök (`ق-ر-ح`, `خ-ي-ط` → `0` kalan ≥3-geçişli kök!) ve `1` çekirdek `2`-geçişli kök (`ك-ل-و`) olmak üzere **50 kök** (`{total_tokens}` geçiş) mühürlenerek toplam sözlük **1.450 kilitli köke (`%{pct_target_str}` kümülatif köklü kapsam)** ulaştırılır.",
        f"> **Etap 3X İçinde Şu Ana Kadar Mühürlenen:** {locked_cnt} / {len(items)} Kök (Toplam Mühürlü: {len(locked_roots)} Kök | Güncel Kapsam: %{pct_now_str})",
        "",
        "| Etap Sıra | Kategori | Genel Sıra | Kök (Arapça) | Kök (Latin) | Geçiş | Ayet | Örnek | Stratejik Önemi / Kavram Durumu | Durum |",
        "| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: |",
    ]
    for it in items:
        badge = "✅ **MÜHÜRLÜ**" if it['is_locked'] else "⏳ *Bekliyor*"
        desc = it['concept_label'] if it['is_locked'] else it['rationale']
        md_lines.append(
            f"| {it['etap_3x_rank']} | {it['category']} | {it['global_rank']} | "
            f"`{it['root_arabic']}` | `{it['root_latin']}` | **{it['frequency']}** | {it['unique_ayahs']} | "
            f"{it['sample_ayah']} | {desc} | {badge} |"
        )
    md_lines.append("")

    md_path = os.path.join(DATA_DIR, 'ETAP_3X_KAVRAM.md')
    with open(md_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(md_lines))

    print(
        f"Etap 3X JSON üretildi: {json_path} "
        f"({locked_cnt}/{len(items)} mühürlü | Güncel: %{pct_now_str} -> Hedef 1450 kök: %{pct_target_str})"
    )
    print(f"Etap 3X Markdown üretildi: {md_path}")


if __name__ == '__main__':
    generate_etap_3x()
