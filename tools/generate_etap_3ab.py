# -*- coding: utf-8 -*-
"""
Etap 3AB FİNAL Kilit Kavramlar (Son 3 Sure %100 Tam Kilidi [5 Mâide -> 112., 4 Nisâ -> 113., 2 Bakara -> 114/114 TAM SURE!]
— Son 42 Kök -> TARİHÎ FAZ 1 %100 TAMAMLANDI: 1.642 / 1.642 KÖK!)
Tabula Rasa Mesânî Çözümleme Sistemi (v3.0)

1.600 mühürlü kökten sonra (%99,90 köklü / %99,94 tüm kelime kapsamı, 111 tam sure),
Kur'an'daki kalan son 42 kökü (Sure 5 Mâide son 5 kök -> 112. Tam Sure, Sure 4 Nisâ 16 kök -> 113. Tam Sure,
Sure 2 Bakara son 21 kök -> 114/114 Tam Sure) mühürleyerek Faz 1 Kök Sözlüğünü %100,00 (1.642 / 1.642 kök) tamamlar.
"""

import json
import os
import re
import sys
from collections import Counter, defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_kavramlar import ROOT_CONFIG
from quran_analyzer import DATA_DIR, to_arabic_root, to_latin_root

ETAP_3AB_ROOTS_SPEC = [
    # Kategori 1: Sure 5 (Mâide) Son 5 Kök -> %100 (112. Tam Sure!)
    ('rmH', 'Sure 5 Mâide Kilidi (2/2)', 'Rimâhukum (1/1: av yasağında ellerin ve mızrakların kolayca erişebileceği av sınaması — 5:94)'),
    ('syb', 'Sure 5 Mâide Kilidi (2/2)', 'Sâibetin (1/1: uydurma töreyle başıboş salıverilen adak hayvanı — 5:103)'),
    ('tyh', 'Sure 5 Mâide Kilidi (2/2)', 'Yetîhûne (1/1: kırk yıl boyunca yeryüzünde yönünü yitirip şaşkınca dolaşmak — 5:26)'),
    ('wq*', 'Sure 5 Mâide Kilidi (2/2)', 'El-Mevkûzetü (1/1: sopa/taş gibi ağır darbeyle vurulup ölen hayvan — 5:3)'),
    ('xnq', 'Sure 5 Mâide Kilidi (2/2)', 'El-Munhanikatü (1/1: boğazı sıkılarak soluğu kesilip ölen hayvan — Sure 5 Mâide %100 / 112. Tam Sure!)'),

    # Kategori 2: Sure 4 (Nisâ) %100 Tam Kilidi (16 Kök -> 113. Tam Sure!)
    ('EDl', 'Sure 4 Nisâ Kilidi', 'Lâ Ta\'dulûhunne (2/2: kadınları evlilik veya mali hak konusunda baskıyla sıkıştırıp engellemek — 2:232, 4:19)'),
    ('glf', 'Sure 4 Nisâ Kilidi', 'Ğulfun (2/2: kalplerimiz kılıflı/kapalıdır bahanesi ve inkâr damgasıyla çürütülmesi — 2:88, 4:155)'),
    ('rks', 'Sure 4 Nisâ Kilidi', 'Erkesehum / Ürkisû (2/2: kendi eylemleri yüzünden eski durumuna/kargaşaya baş aşağı devrilmek — 4:88, 4:91)'),
    ('*b*b', 'Sure 4 Nisâ Kilidi', 'Müzebzebîne (1/1: iki taraf arasında sarkaç gibi yalpalayıp hiçbirinde karar kılamamak — 4:143)'),
    ('*yE', 'Sure 4 Nisâ Kilidi', 'Ezâ\'û Bihî (1/1: güvenlik veya korku haberini doğrulamadan hemen her yana yaymak — 4:83)'),
    ('Ewl', 'Sure 4 Nisâ Kilidi', 'Ellâ Te\'ûlû (1/1: terazinin kefesi gibi adalet çizgisinden sapıp haksızlığa meyletmek — 4:3)'),
    ('Hwb', 'Sure 4 Nisâ Kilidi', 'Hûben Kebîrâ (1/1: yetimlerin mallarını yemenin boyna binen çok büyük vebali — 4:2)'),
    ('bTA', 'Sure 4 Nisâ Kilidi', 'Le-Yübettıenne (1/1: sefer ve mücadele çağrısında kasıtlı ağırdan alıp ayak sürümek — 4:72)'),
    ('bdr', 'Sure 4 Nisâ Kilidi', 'Ve Bidâran (1/1: yetimler büyümeden önce vaktinden önce aceleyle mallarını tüketmek — 4:6)'),
    ('btk', 'Sure 4 Nisâ Kilidi', 'Fe-Le-Yübettikünne (1/1: saptırıcı telkinle hayvanların kulaklarını kesip yarmak — 4:119)'),
    ('fDw', 'Sure 4 Nisâ Kilidi', 'Efdâ Ba\'dukum (1/1: eşlerin aradaki tüm perdeler kalkarak birbirine açılıp kaynaşması — 4:21)'),
    ('jbt', 'Sure 4 Nisâ Kilidi', 'Bi\'l-Cibti (1/1: gerçeklik temeli olmayan batıl kuruntu ve sahte kutsallık — 4:51)'),
    ('nDj', 'Sure 4 Nisâ Kilidi', 'Nadicet (1/1: ateş altında derilerin iyice pişip yanması ve yenilenmesi — 4:56)'),
    ('nbT', 'Sure 4 Nisâ Kilidi', 'Yestenbitûnehû (1/1: yer altından su çıkarır gibi haberin aslını derinden çözümlemek — 4:83)'),
    ('rgm', 'Sure 4 Nisâ Kilidi', 'Murâğamen (1/1: göç edenin baskıcıya rağmen yeryüzünde bulacağı pek çok özgür yurt — 4:100)'),
    ('vby', 'Sure 4 Nisâ Kilidi', 'Sübâtin (1/1: önlem alıp düzenli küçük bölükler hâlinde harekete geçmek — Sure 4 Nisâ %100 / 113. Tam Sure!)'),

    # Kategori 3: Sure 2 (Bakara) %100 FİNAL KİLİDİ (Son 21 Kök -> 114/114 TAM SURE & 1.642/1.642 %100 FAZ 1!)
    ('rfv', 'Sure 2 Bakara Final Kilidi', 'Er-Refes (2/2: eşler arası mahrem yakınlaşma ve sınırlandırılan mahrem söz/eylem — 2:187, 2:197)'),
    ('sfk', 'Sure 2 Bakara Final Kilidi', 'Yesfiku / Tesfikûne (2/2: kan dökmek, haksızca kan akıtmak — 2:30, 2:84)'),
    ('zwd', 'Sure 2 Bakara Final Kilidi', 'Tezevvedû / Ez-Zâd (2/2: yolculuk için azık edinmek; en hayırlı azığın sakınma bilinci oluşu — 2:197 [2x])'),
    ('Awd', 'Sure 2 Bakara Final Kilidi', 'Lâ Yeûduhû (1/1: gökleri ve yeri koruyup gözetmenin O\'na hiçbir ağırlık ve bükülme vermemesi — 2:255)'),
    ('Eds', 'Sure 2 Bakara Final Kilidi', 'Adesihâ (1/1: yerin bitirdiği mercimek — 2:61)'),
    ('Sld', 'Sure 2 Bakara Final Kilidi', 'Salden (1/1: üstündeki toprak sağanakla akıp gidince çıplak, sert ve kaygan kalan kaya — 2:264)'),
    ('Tll', 'Sure 2 Bakara Final Kilidi', 'Fe-Tallun (1/1: şiddetli sağanak yağmasa bile yüksekteki bahçeyi besleyen hafif çisenti/çiy — 2:265)'),
    ('bSl', 'Sure 2 Bakara Final Kilidi', 'Basalihâ (1/1: yerin bitirdiği soğan — 2:61)'),
    ('bql', 'Sure 2 Bakara Final Kilidi', 'Baklihâ (1/1: yerin bitirdiği taze yeşillik ve sebzeler — 2:61)'),
    ('fSm', 'Sure 2 Bakara Final Kilidi', 'Lâ İnfisâme Lehâ (1/1: sımsıkı tutulan sağlam kulpta hiçbir çatlama ve kopma bulunmaması — 2:256)'),
    ('fqE', 'Sure 2 Bakara Final Kilidi', 'Fâki\'un Levnuhâ (1/1: bakanlara ferahlık veren saf, parlak ve göz alıcı sarı renk — 2:69)'),
    ('fwm', 'Sure 2 Bakara Final Kilidi', 'Fûmihâ (1/1: yerin bitirdiği sarımsak veya tahıl/buğday — 2:61)'),
    ('gmD', 'Sure 2 Bakara Final Kilidi', 'Tuğmidû Fîhi (1/1: göz yummadan kendisinin bile almayacağı kalitesiz şeyi vermenin eleştirisi — 2:267)'),
    ('lHf', 'Sure 2 Bakara Final Kilidi', 'İlhâfen (1/1: insanlara yapışıp ısrarla ve yüzsuyu dökerek istememek — 2:273)'),
    ('nEq', 'Sure 2 Bakara Final Kilidi', 'Yen\'iku (1/1: yalnız ses ve bağırıştan başka bir şey anlamayan sürüye haykıran çoban benzetmesi — 2:171)'),
    ('qvA', 'Sure 2 Bakara Final Kilidi', 'Kıssâihâ (1/1: yerin bitirdiği acur/salatalık türü bitki — 2:61)'),
    ('rbH', 'Sure 2 Bakara Final Kilidi', 'Fe-Mâ Rabihat (1/1: hidayete karşılık sapkınlığı alanların ticaretinin kâr etmemesi — 2:16)'),
    ('snh', 'Sure 2 Bakara Final Kilidi', 'Lem Yetesenneh (1/1: yüz yıl geçtiği hâlde yiyecek ve içeceğin yıllanıp bozulmamış oluşu — 2:259)'),
    ('w$y', 'Sure 2 Bakara Final Kilidi', 'Lâ Şiyete Fîhâ (1/1: renginde başka bir alaca, leke veya renk karışımı bulunmayan inek — 2:71)'),
    ('wsn', 'Sure 2 Bakara Final Kilidi', 'Sinetun (1/1: diri ve her şeyi ayakta tutan Allah\'ı ne hafif uyuklamanın ne uykunun tutması — 2:255)'),
    ('xbT', 'Sure 2 Bakara Final Kilidi', 'Yetehabbatuhu (1/1: faiz yiyenlerin sarsılıp sendeleyerek çarpılmış gibi dengesiz kalkması — Sure 2 Bakara %100 / 114/114 TAM SURE & 1.642/1.642 FİNAL KÖK!)'),
]


def generate_etap_3ab():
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
    for etap_rank, (bw, category, rationale) in enumerate(ETAP_3AB_ROOTS_SPEC, 1):
        if bw in seen_bw:
            raise ValueError(f"ETAP_3AB_ROOTS_SPEC içinde mükerrer kök: {bw}")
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
            'etap_3ab_rank': etap_rank,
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
        'package': 'Faz 1 - Etap 3AB FİNAL (Son 3 Sure %100 Tam Kilidi [5 Mâide -> 112., 4 Nisâ -> 113., 2 Bakara -> 114/114!] — Son 42 Kök -> 1.642 / 1.642 %100 FAZ 1!)',
        'target_count': len(items),
        'locked_count': locked_cnt,
        'total_tokens_in_package': total_tokens,
        'total_corpus_tokens': total_corpus_tokens,
        'current_coverage_pct': round(current_cov_pct, 2),
        'target_coverage_pct': round(target_cov_pct, 2),
        'etap_3ab_roots': items,
    }
    json_path = os.path.join(DATA_DIR, 'etap_3ab_key_roots.json')
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(out_json, f, ensure_ascii=False, indent=2)

    pct_now_str = f"{current_cov_pct:.2f}".replace('.', ',')
    pct_target_str = f"{target_cov_pct:.2f}".replace('.', ',')
    md_lines = [
        "# ETAP 3AB (FİNAL): SON 3 SURE TAM KİLİDİ (5, 4, 2 -> 114/114 TAM SURE!) — 1.642 / 1.642 (%100 FAZ 1!)",
        "## Tabula Rasa Mesânî Çözümleme Sistemi (v3.0 — Faz 1 %100 Tamamlanma Etabı)",
        "",
        "> [!IMPORTANT]",
        f"> **HEDEF KAPSAM:** 1.600 mühürlü kökten (`%99,90`) sonra, Kur'an'daki kalan son **42 kökü** (`{total_tokens}` geçiş) — Sure 5 (`Mâide` son 5 kök -> **112. Tam Sure!**), Sure 4 (`Nisâ` 16 kök -> **113. Tam Sure!**) ve Sure 2 (`Bakara` son 21 kök -> **114/114 Tam Sure!**) — mühürleyerek toplam sözlüğü **1.642 / 1.642 kilitli köke (`%{pct_target_str}` kümülatif köklü kapsam)** ulaştırır ve **Faz 1'i %100 tamamlar**.",
        f"> **Etap 3AB İçinde Şu Ana Kadar Mühürlenen:** {locked_cnt} / {len(items)} Kök (Toplam Mühürlü: {len(locked_roots)} Kök | Güncel Kapsam: %{pct_now_str})",
        "",
        "| Etap Sıra | Kategori | Genel Sıra | Kök (Arapça) | Kök (Latin) | Geçiş | Ayet | Örnek | Stratejik Önemi / Kavram Durumu | Durum |",
        "| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: |",
    ]
    for it in items:
        badge = "✅ **MÜHÜRLÜ**" if it['is_locked'] else "⏳ *Bekliyor*"
        desc = it['concept_label'] if it['is_locked'] else it['rationale']
        md_lines.append(
            f"| {it['etap_3ab_rank']} | {it['category']} | {it['global_rank']} | "
            f"`{it['root_arabic']}` | `{it['root_latin']}` | **{it['frequency']}** | {it['unique_ayahs']} | "
            f"{it['sample_ayah']} | {desc} | {badge} |"
        )
    md_lines.append("")

    md_path = os.path.join(DATA_DIR, 'ETAP_3AB_KAVRAM.md')
    with open(md_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(md_lines))

    print(
        f"Etap 3AB JSON üretildi: {json_path} "
        f"({locked_cnt}/{len(items)} mühürlü | Güncel: %{pct_now_str} -> Hedef 1642 kök: %{pct_target_str})"
    )
    print(f"Etap 3AB Markdown üretildi: {md_path}")


if __name__ == '__main__':
    generate_etap_3ab()
