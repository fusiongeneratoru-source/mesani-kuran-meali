# -*- coding: utf-8 -*-
"""
Etap 3R Kilit Kavramlar (Kalan Tüm 43 Adet 4 Geçişli Kök [≥4 Açık Kök = 0!] +
Sure 40 Mü'min/Gâfir %100 Kilidi [3 Kök -> 67 Tam Kilitli Sure!] +
Sure 52 Tûr Hazırlık 4 Çekirdek Kök — 50 Kök -> 1.150 Kilitli Kök & %99,02 Tüm Kelime Kapsamı!)
Tabula Rasa Mesânî Çözümleme Sistemi (v3.0)

1.100 mühürlü kökten sonra (%98,11 köklü / %98,78 tüm kelime kapsamı, ≥5 açık kök = 0),
Kur'an'da kalan son 43 adet 4 geçişli kökü (172 geçiş → ≥4 açık kök = 0!),
Sure 40'ı (Mü'min/Gâfir) %100 kilitleyen son 3 kökü (`أ-ز-ف`, `ح-ن-ج-ر`, `ف-و-ض` → toplam 67 tam kilitli sure!)
ve Sure 52 (Tûr) kilidine 1 adım bırakan 4 çekirdek kökü (`م-و-ر`, `ر-ك-م`, `ك-ه-ن`, `أ-ل-ت`)
olmak üzere toplam 50 kökü (187 geçiş) indeksler; sözlüğü 1.150 kilitli kök eşiğine
(%98,48 köklü / %99,02 tüm Kur'an kelimesi kapsamı) ulaştırır.
"""

import json
import os
import re
import sys
from collections import Counter, defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_kavramlar import ROOT_CONFIG
from quran_analyzer import DATA_DIR, to_arabic_root, to_latin_root

# (buckwalter, category, rationale)
ETAP_3R_ROOTS_SPEC = [
    # Kategori 1: Kalan Tüm 4 Geçişli Çekirdek Kökler (43 Kök / 172 Geçiş → ≥4 açık kök = 0!)
    ('$yx', '4 Geçişli Çekirdek', 'Şeyh ve Şüyûh (4/4 + Sure 40 kilidi: yaşını almış, saçına ak düşüp olgunlaşmış ihtiyar kimse)'),
    ('HmA', '4 Geçişli Çekirdek', 'Hame\' ve Hâmie (4/4: koyu, beklemiş, biçim almaya elverişli kara balçık ve çamurlu su kaynağı)'),
    ('SlSl', '4 Geçişli Çekirdek', 'Salsâl (4/4: çanak çömlek gibi kurumuş, tınlayan ses çıkaran şekillenmiş balçık)'),
    ('Tfl', '4 Geçişli Çekirdek', 'Tıfl ve Etfâl (4/4 + Sure 40 kilidi: taze, yumuşak ve yeni doğmuş henüz gelişim başındaki çocuk)'),
    ('Twq', '4 Geçişli Çekirdek', 'Tâka, Yütîkûn ve Yütavvekûn (4/4: bir şeyin etrafını halka gibi sarmak, boyna dolamak ve güç yetirme sınırı)'),
    ('bwl', '4 Geçişli Çekirdek', 'Bâl (4/4: zihin durumu, iç huzur, dikkat yönelimi ve hal gidişatı)'),
    ('dHr', '4 Geçişli Çekirdek', 'Medhûr ve Dühûr (4/4: itilip kovularak gözden düşürülmüş ve uzaklaştırılmış halde)'),
    ('dxr', '4 Geçişli Çekirdek', 'Dâhirûn (4/4 + Sure 40 kilidi: büzülüp küçülmüş, boynu bükük ve aşağılanmış vaziyette)'),
    ('fwr', '4 Geçişli Çekirdek', 'Fâra ve Fevr (4/4: suyun/kazanın kabarıp taşarcasına kaynaması ve ani hızlı sıçrayış)'),
    ('gmr', '4 Geçişli Çekirdek', 'Ğamre ve Ğamerât (4/4: üzerini tamamen örtüp boğan derin su baskını ve ağır şaşkınlık girdabı)'),
    ('hAt', '4 Geçişli Çekirdek', 'Hâtû (4/4: öne çıkarıp getirin, dayanağınızı/kanıtınızı ortaya koyun çağrısı)'),
    ('hyA', '4 Geçişli Çekirdek', 'Hey\'e ve Yüheyyi\' (4/4: dış görünüm, kılık kalıbı ve uygun ortam hazırlayıp düzene koymak)'),
    ('jsd', '4 Geçişli Çekirdek', 'Cesed (4/4: canlılıktan soyutlanmış veya ruhsuz biçim verilmiş somut beden ve gövde)'),
    ('krb', '4 Geçişli Çekirdek', 'Kerb (4/4: göğsü ve nefesi büken ağır sıkışma, daralma ve bunaltı hali)'),
    ('ljj', '4 Geçişli Çekirdek', 'Leccû ve Lücce/Lüccî (4/4: bir tutumda inatla diretip derinleşmek ve dipsiz engin su derinliği)'),
    ('myz', '4 Geçişli Çekirdek', 'Yemîze ve Temeyyez/İmtâzû (4/4: karışmış iki unsuru net biçimde birbirinden ayırıp saflaştırmak ve öfkeden parçalanmak)'),
    ('nHt', '4 Geçişli Çekirdek', 'Yenhitûn (4/4: sert taşı ve dağı oyup yontarak biçimlendirmek)'),
    ('r*l', '4 Geçişli Çekirdek', 'Erzel ve Erzelûn (4/4: seçkinlerin gözünde hor görülüp en aşağı tabakaya atılan ve ömrün en güçsüz son evresi)'),
    ('rHb', '4 Geçişli Çekirdek', 'Rehubet ve Merhab (4/4: darlığın ardından gelen genişlik/rahatlık alanı ve hoş karşılama)'),
    ('rkn', '4 Geçişli Çekirdek', 'Rükn ve Terkenû (4/4: dayanak alınan sağlam köşe direği ve bir tarafa eğilip yaslanmak)'),
    ('sdr', '4 Geçişli Çekirdek', 'Sidr ve Sidre (4/4: dikensiz meyveli kiraz/hünnap ağacı ve son sınır ağacı)'),
    ('sfH', '4 Geçişli Çekirdek', 'Mesfûh ve Müsâfihîn/Müsâfihât (4/4: kan gibi akıtılıp dökülen sıvı ve sınırsızca şehvet dökmek)'),
    ('smm', '4 Geçişli Çekirdek', 'Semm ve Semûm (4/4 + Sure 52 Tûr kilidi: iğne deliği gibi daracık geçit ve derinin gözeneklerinden işleyen kavurucu ateş/rüzgar)'),
    ('smr', '4 Geçişli Çekirdek', 'Sâmir ve Sâmirî (4/4: gece vakti toplanıp söyleşme/geceleme ve Mûsâ kavmindeki buzağı figürünü kuran kişi)'),
    ('sqf', '4 Geçişli Çekirdek', 'Sakf ve Sükuf (4/4 + Sure 52 Tûr kilidi: mekanı yukarıdan kaplayan tavan/çatı ve koruyucu gök kubbe)'),
    ('swl', '4 Geçişli Çekirdek', 'Sevvelet (4/4: çirkin bir işi zihinde süsleyip kolay, cazip ve yapılabilir göstermek)'),
    ('sxT', '4 Geçişli Çekirdek', 'Sahat, Sahıta ve Eshata (4/4: bir tutum ve eyleme karşı doğan ağır hoşnutsuzluk, sert tepki ve öfke)'),
    ('wrq', '4 Geçişli Çekirdek', 'Verak, Veraka ve Verık (4/4: ağaç yaprağı, yazılmış sayfa ve gümüş para/madeni sikke)'),
    ('xfD', '4 Geçişli Çekirdek', 'İhfıd ve Hâfıda (4/4: kanadı/konumu alçaltıp yumuşakça eğmek ve yüksektekini aşağı indirmek)'),
    ('xsA', '4 Geçişli Çekirdek', 'Hâsiîn ve İhse\'û (4/4: söz geçiremeyip yorgun, aşağılanmış ve dışlanmış biçimde geri püskürtülmek)'),
    ('Afl', '4 Geçişli Çekirdek', 'Efela ve Âfilîn (4/3: parlaklığını ve görünürlüğünü yitirip batıp kaybolan gök cisimleri)'),
    ('Ejm', '4 Geçişli Çekirdek', 'A\'cemî ve A\'cemîn (4/3: dili pürüzlü, açıkça anlaşılamayan yabancı veya anadili Arapça olmayan)'),
    ('SrH', '4 Geçişli Çekirdek', 'Sarh (4/3 + Sure 40 kilidi: yüksek, gösterişli, cam/mermer döşeli görkemli kule ve saray)'),
    ('Tlb', '4 Geçişli Çekirdek', 'Yatlubü, Taleb, Tâlib ve Matlûb (4/3: peşine düşüp aramak, yetişmeye çabalamak ve istenilen nesne)'),
    ('dlw', '4 Geçişli Çekirdek', 'Delv, Edlâ ve Tedellâ (4/3: kuyuya kova sarkıtmak, rüşvet uzatmak ve yukarıdan yaklaşıp sarkmak)'),
    ('qnTr', '4 Geçişli Çekirdek', 'Kıntâr ve Mukantara (4/3: tartılmış büyük altın/gümüş yığını ve yığılıp biriktirilmiş servet)'),
    ('xrq', '4 Geçişli Çekirdek', 'Haraka (4/3: zemini/örtüyü yarıp delik açmak ve asılsız yakıştırmalar uydurup düzmek)'),
    ('zwl', '4 Geçişli Çekirdek', 'Zâle ve Zevâl (4/3: yerinden ve dengesinden kayıp ayrılmak, sarsılıp sona ermek)'),
    ('jhz', '4 Geçişli Çekirdek', 'Cehheze ve Cihâz (4/2: yolcunun yükünü ve erzağını eksiksiz donatıp hazırlamak)'),
    ('mzq', '4 Geçişli Çekirdek', 'Müzziķtüm ve Mümezzak (4/2: bütünlüğü parça parça edip dağıtarak un ufak etmek)'),
    ('nEj', '4 Geçişli Çekirdek', 'Na\'ce (4/2: koyun/dişi koyun üzerinden kurulan paylaşım ve adalet örneği)'),
    ('nml', '4 Geçişli Çekirdek', 'Neml, Nemle ve Enâmil (4/2: düzenli yürüyen karınca kolonisi ve öfkeyle ısırılan parmak uçları)'),
    ('slH', '4 Geçişli Çekirdek', 'Esliha (4/1: savunma ve savaş anında kuşanılan teçhizat ve silahlar — ≥4 açık kök = 0!)'),

    # Kategori 2: Sure 40 (Mü'min / Gâfir) %100 Tam Kilidi (3 Kök / 6 Geçiş → 67. Tam Kilitli Sure!)
    ('Azf', 'Sure 40 Mümin Kilidi', 'Ezifeti ve Âzife (3/2: vaktin iyice daralıp kapıya dayandığı kaçınılmaz yaklaşma)'),
    ('Hnjr', 'Sure 40 Mümin Kilidi', 'Hanâcir (2/2: korku ve panikle yüreğin ağza gelip dayandığı boğaz/gırtlak boşlukları)'),
    ('fwD', 'Sure 40 Mümin Kilidi', 'Üfevvıdu (1/1: kararı ve sonucu bütünüyle emanet edip teslim etmek — Sure 40 Mümin %100 kilit!)'),

    # Kategori 3: Sure 52 (Tûr) Hazırlık & Çoklu Sure Çekirdekleri (4 Kök / 9 Geçiş → 1.150 Kök & %99,02 Tüm Kelime!)
    ('mwr', 'Sure 52 Tûr Kilidi', 'Temûru ve Mevr (3/2: göğün ve yerin dengesini kaybedip ileri geri çalkalanarak dalgalanması — Sure 52 & 67)'),
    ('rkm', 'Sure 52 Tûr Kilidi', 'Yerkümehü, Rükâm ve Merkûm (3/3: unsurları üst üste yığıp yoğunlaşmış kütle haline getirmek — Sure 8, 24 & 52)'),
    ('khn', 'Sure 52 Tûr Kilidi', 'Kâhin (2/2: gaipten tahminler savurup kafiyeli kehanet satan sözde bilici — Sure 52 & 69)'),
    ('Alt', 'Sure 52 Tûr Kilidi', 'Eletnâhüm (1/1: bir kimsenin emeğinden ve hakkından hiçbir kırıntıyı eksiltmemek — 1.150. KÖK!)'),
]


def generate_etap_3r():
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
    for etap_rank, (bw, category, rationale) in enumerate(ETAP_3R_ROOTS_SPEC, 1):
        if bw in seen_bw:
            raise ValueError(f"ETAP_3R_ROOTS_SPEC içinde mükerrer kök: {bw}")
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
            'etap_3r_rank': etap_rank,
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
        'package': 'Faz 1 - Etap 3R (Kalan Tüm 43 Adet 4 Geçişli Kök [≥4 Açık = 0!] + Sure 40 Mümin %100 Kilidi + 4 Çekirdek Sure 52 Kökü — 1.150 Kök!)',
        'target_count': len(items),
        'locked_count': locked_cnt,
        'total_tokens_in_package': total_tokens,
        'total_corpus_tokens': total_corpus_tokens,
        'current_coverage_pct': round(current_cov_pct, 2),
        'target_coverage_pct': round(target_cov_pct, 2),
        'etap_3r_roots': items,
    }
    json_path = os.path.join(DATA_DIR, 'etap_3r_key_roots.json')
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(out_json, f, ensure_ascii=False, indent=2)

    pct_now_str = f"{current_cov_pct:.2f}".replace('.', ',')
    pct_target_str = f"{target_cov_pct:.2f}".replace('.', ',')
    md_lines = [
        "# ETAP 3R: KALAN TÜM 4 GEÇİŞLİLER (43/43) + SURE 40 TAM KİLİDİ + SURE 52 HAZIRLIK — 1.150 KÖK!",
        "## Tabula Rasa Mesânî Çözümleme Sistemi (v3.0 — Faz 1 1.150 Kök, %98,48 Köklü / %99,02 Tüm Kelime Kapsamı, 67 Tam Sure & ≥4 Açık Kök = 0!)",
        "",
        "> [!IMPORTANT]",
        f"> **HEDEF KAPSAM:** 1.100 mühürlü kökten (`%98,11`) sonra, Kur'an'da kalan **tüm 4 geçişli kökler** (`43` kök / `172` geçiş → `≥4` açık kök `0`!), **Sure 40'ı (`Mü'min/Gâfir`) `%100` kilitleyen 3 kök** (`أ-ز-ف`, `ح-ن-ج-ر`, `ف-و-ض` → toplam `67` tam kilitli sûre!) ve **Sure 52 (`Tûr`)** ile çoklu surelerde geçen `4` çekirdek kök (`م-و-ر`, `ر-ك-م`, `ك-ه-ن`, `أ-ل-ت`) olmak üzere **50 kök** (`{total_tokens}` geçiş) mühürlenerek toplam sözlük **1.150 kilitli köke (`%{pct_target_str}` kümülatif köklü kapsam, tüm Kur'an kelimelerinin `%99,02`'si)** ulaştırılır.",
        f"> **Etap 3R İçinde Şu Ana Kadar Mühürlenen:** {locked_cnt} / {len(items)} Kök (Toplam Mühürlü: {len(locked_roots)} Kök | Güncel Kapsam: %{pct_now_str})",
        "",
        "| Etap Sıra | Kategori | Genel Sıra | Kök (Arapça) | Kök (Latin) | Geçiş | Ayet | Örnek | Stratejik Önemi / Kavram Durumu | Durum |",
        "| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: |",
    ]
    for it in items:
        badge = "✅ **MÜHÜRLÜ**" if it['is_locked'] else "⏳ *Bekliyor*"
        desc = it['concept_label'] if it['is_locked'] else it['rationale']
        md_lines.append(
            f"| {it['etap_3r_rank']} | {it['category']} | {it['global_rank']} | "
            f"`{it['root_arabic']}` | `{it['root_latin']}` | **{it['frequency']}** | {it['unique_ayahs']} | "
            f"{it['sample_ayah']} | {desc} | {badge} |"
        )
    md_lines.append("")

    md_path = os.path.join(DATA_DIR, 'ETAP_3R_KAVRAM.md')
    with open(md_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(md_lines))

    print(
        f"Etap 3R JSON üretildi: {json_path} "
        f"({locked_cnt}/{len(items)} mühürlü | Güncel: %{pct_now_str} -> Hedef 1150 kök: %{pct_target_str})"
    )
    print(f"Etap 3R Markdown üretildi: {md_path}")


if __name__ == '__main__':
    generate_etap_3r()
