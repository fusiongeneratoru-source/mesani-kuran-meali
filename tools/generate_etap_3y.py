# -*- coding: utf-8 -*-
"""
Etap 3Y Kilit Kavramlar (4 Yeni Sure %100 Tam Kilidi [17 İsrâ, 18 Kehf, 19 Meryem, 16 Nahl -> 105 Tam Sure!] +
4 Çekirdek 2-Geçişli Kök [ش-ف-و, خ-ب-ل, م-ح-ص, م-ح-ق] — 50 Kök -> 1.500 Kilitli Kök!)
Tabula Rasa Mesânî Çözümleme Sistemi (v3.0)

1.450 mühürlü kökten sonra (%99,52 köklü / %99,69 tüm kelime kapsamı, 101 tam sure, 0 kalan >=3-geçişli kök),
Sure 17 (`İsrâ` — 102. Tam Sure!), Sure 18 (`Kehf` — 103. Tam Sure!), Sure 19 (`Meryem` — 104. Tam Sure!) ve
Sure 16 (`Nahl` — 105. Tam Sure!) surelerini %100 kilitleyen 46 kök ile 4 çekirdek 2-geçişli kökü indeksler;
sözlüğü tarihî 1.500 kilitli kök eşiğine ve 105 tam kilitli sureye ulaştırır.
"""

import json
import os
import re
import sys
from collections import Counter, defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_kavramlar import ROOT_CONFIG
from quran_analyzer import DATA_DIR, to_arabic_root, to_latin_root

ETAP_3Y_ROOTS_SPEC = [
    # Kategori 1: Sure 17 (İsrâ) %100 Tam Kilidi (11 Kök -> 102. Tam Sure!)
    ('rft', 'Sure 17 İsrâ Kilidi', 'Rufâten (2/2: çürüyüp ufalanmış toz hâlindeki kalıntı — 17:49, 17:98)'),
    ('twr', 'Sure 17 İsrâ Kilidi', 'Târeten (2/2: bir başka sefer / yeni bir dönem ve dönüş — 17:69, 20:55)'),
    ('wsl', 'Sure 17 İsrâ Kilidi', 'El-Vesîle (2/2: yakınlaşma ve bağ kurma yolu/aracı — 5:35, 17:57)'),
    ('Hnk', 'Sure 17 İsrâ Kilidi', 'Le-Ehtenikenne (1/1: gem/yular takarak sürüklercesine kökünü kuşatıp egemen olmak — 17:62)'),
    ('dlk', 'Sure 17 İsrâ Kilidi', 'Dülûk (1/1: güneşin tepe noktasından batıya doğru eğilip kayması — 17:78)'),
    ('hjd', 'Sure 17 İsrâ Kilidi', 'Fe-Tehecced (1/1: gecenin bir bölümünde uykuyu bölüp uyanık durmak — 17:79)'),
    ('jws', 'Sure 17 İsrâ Kilidi', 'Fe-Câsû (1/1: evlerin ve sokakların arasına dalıp altüst ederek aramak — 17:5)'),
    ('ngD', 'Sure 17 İsrâ Kilidi', 'Fe-Se-Yünğıdûne (1/1: alay ve şaşkınlıkla başlarını öne arkaya sallamak — 17:51)'),
    ('qSf', 'Sure 17 İsrâ Kilidi', 'Kâsıfen (1/1: önüne çıkan her şeyi kırıp parçalayan şiddetli fırtına — 17:69)'),
    ('wfr', 'Sure 17 İsrâ Kilidi', 'Mevfûren (1/1: eksiltilmeden bol ve tam olarak doldurulmuş karşılık — 17:63)'),
    ('xbw', 'Sure 17 İsrâ Kilidi', 'Habet (1/1: alevin yatışıp sönmeye yüz tutması — Sure 17 İsrâ %100 / 102. Tam Sure!)'),

    # Kategori 2: Sure 18 (Kehf) %100 Tam Kilidi (11 Kök -> 103. Tam Sure!)
    ('Evr', 'Sure 18 Kehf Kilidi', 'Usira ve A\'sernâ (2/2: gizli bir duruma rastlayıp açığa çıkarmak — 5:107, 18:21)'),
    ('gdr', 'Sure 18 Kehf Kilidi', 'Nüğâdir ve Yüğâdiru (2/2: geride bir tek ayrıntı veya kişi bırakmak — 18:47, 18:49)'),
    ('Eyb', 'Sure 18 Kehf Kilidi', 'E\'îbehâ (1/1: gemiyi zorbanın gaspından korumak için kusurlu/delik hâle getirmek — 18:79)'),
    ('byd', 'Sure 18 Kehf Kilidi', 'Tebîde (1/1: bir bağın/varlığın büsbütün yok olup silinmesi — 18:35)'),
    ('fjw', 'Sure 18 Kehf Kilidi', 'Fecve (1/1: mağaranın ortasındaki geniş, havadar ve açık boşluk — 18:17)'),
    ('gSb', 'Sure 18 Kehf Kilidi', 'Gasben (1/1: her sağlam gemiye zorla ve haksızca el koymak — 18:79)'),
    ('qDD', 'Sure 18 Kehf Kilidi', 'Yenkadda (1/1: çatlayıp ansızın çökmeye yüz tutmuş duvar — 18:77)'),
    ('rdm', 'Sure 18 Kehf Kilidi', 'Redmen (1/1: gediği kat kat doldurup kapatan aşılmaz sağlam set — 18:95)'),
    ('srdq', 'Sure 18 Kehf Kilidi', 'Surâdikuhâ (1/1: çepeçevre kuşatan duvar/perde ve ateş çemberi — 18:29)'),
    ('wAl', 'Sure 18 Kehf Kilidi', 'Mev\'ilen (1/1: kaçıp sığınılacak güvenli barınak ve kaçış kapısı — 18:58)'),
    ('yqZ', 'Sure 18 Kehf Kilidi', 'Eykâzan (1/1: uykuda oldukları hâlde gözleri açık uyanık görünmek — Sure 18 Kehf %100 / 103. Tam Sure!)'),

    # Kategori 3: Sure 19 (Meryem) %100 Tam Kilidi (12 Kök -> 104. Tam Sure!)
    ('Avv', 'Sure 19 Meryem Kilidi', 'Esâsen (2/2: ev döşemesi, mal varlığı ve birikmiş eşya — 16:80, 19:74)'),
    ('Azz', 'Sure 19 Meryem Kilidi', 'Teüzzuhum Ezzen (2/2: kaynayan tencere gibi durmaksızın kışkırtıp dürtüklemek — 19:83 [2x])'),
    ('ldd', 'Sure 19 Meryem Kilidi', 'Eledd ve Lüdden (2/2: aşırı inatçı, geçimsiz ve kavgacı tartışmacılık — 2:204, 19:97)'),
    ('$El', 'Sure 19 Meryem Kilidi', 'İşteale (1/1: saçtaki aklığın tutuşan alev gibi başın her yanına yayılması — 19:4)'),
    ('Add', 'Sure 19 Meryem Kilidi', 'İdden (1/1: gökleri ve yeri sarsacak denli ağır ve dehşetli söz — 19:89)'),
    ('Ddd', 'Sure 19 Meryem Kilidi', 'Dıdden (1/1: kendilerine dayanılanların tam karşıtına ve hasmına dönüşmesi — 19:82)'),
    ('Hnn', 'Sure 19 Meryem Kilidi', 'Hanânen (1/1: içten taşan derin şefkat, incelik ve merhamet duyarlığı — 19:13)'),
    ('Htm', 'Sure 19 Meryem Kilidi', 'Hatmen (1/1: kesinleşmiş, geri dönülmez ve kaçınılmaz hüküm — 19:71)'),
    ('hdd', 'Sure 19 Meryem Kilidi', 'Hedden (1/1: dağların büyük bir gürültüyle yerle bir olup yıkılması — 19:90)'),
    ('mxD', 'Sure 19 Meryem Kilidi', 'El-Mehâd (1/1: doğumun yaklaşmasıyla bedeni saran şiddetli doğum sancısı — 19:23)'),
    ('rkz', 'Sure 19 Meryem Kilidi', 'Rikzen (1/1: yok olmuş nesillerden geriye kalmayan en hafif fısıltı/kıpırtı — 19:98)'),
    ('wfd', 'Sure 19 Meryem Kilidi', 'Vefden (1/1: saygın binekli konuk heyet olarak huzura toplanmak — Sure 19 Meryem %100 / 104. Tam Sure!)'),

    # Kategori 4: Sure 16 (Nahl) %100 Tam Kilidi (12 Kök -> 105. Tam Sure!)
    ('nHl', 'Sure 16 Nahl Kilidi', 'Nıhleten ve En-Nahl (2/2: gönülden karşılıksız verilen armağan ve bal arısı — 4:4, 16:68)'),
    ('Hfd', 'Sure 16 Nahl Kilidi', 'Hafedeten (1/1: hizmete koşan, soyu sürdüren torunlar ve yakın yardımcılar — 16:72)'),
    ('Swf', 'Sure 16 Nahl Kilidi', 'Esvâfihâ (1/1: koyunların giysi ve döşeme yapılan yumuşak yünleri — 16:80)'),
    ('ZEn', 'Sure 16 Nahl Kilidi', 'Za\'niküm (1/1: konak yerinden göç edip yola çıkma günü — 16:80)'),
    ('bgl', 'Sure 16 Nahl Kilidi', 'El-Biğâl (1/1: binek ve yük taşıma amacıyla yaratılan katırlar — 16:8)'),
    ('dfA', 'Sure 16 Nahl Kilidi', 'Dif\'ün (1/1: soğuktan koruyan sıcak yünlü giysi ve barınma ısısı — 16:5)'),
    ('dss', 'Sure 16 Nahl Kilidi', 'Yedüssuhû (1/1: utanç algısıyla kız çocuğunu toprağın altına gizleyip gömmek — 16:59)'),
    ('frv', 'Sure 16 Nahl Kilidi', 'Fersin (1/1: hayvanın sindirim kanalındaki yarı sindirilmiş besin özü ile kan arası — 16:66)'),
    ('gzl', 'Sure 16 Nahl Kilidi', 'Gazlehâ (1/1: sağlamca eğirip büktüğü ipliği yeniden söküp bozan kadın — 16:92)'),
    ('jww', 'Sure 16 Nahl Kilidi', 'Cevvi\'s-Semâ\' (1/1: yer ile gök arasındaki geniş açık hava boşluğu — 16:79)'),
    ('wbr', 'Sure 16 Nahl Kilidi', 'Evbârihâ (1/1: develerin ince ve dayanıklı tüy/yapağı örtüsü — 16:80)'),
    ('wkd', 'Sure 16 Nahl Kilidi', 'Tevkîdihâ (1/1: verilen söz ve antlaşmaları sağlamca pekiştirmek — Sure 16 Nahl %100 / 105. Tam Sure!)'),

    # Kategori 5: 4 Çekirdek 2-Geçişli Kök (Sure 3 & 9 Ortakları) -> 1.500. KÖK!
    ('$fw', '2-Geçiş Çekirdek', 'Şefâ (2/2: ateş çukurunun veya çökmeye hazır uçurumun tam kenarı/kıyısı — 3:103, 9:109)'),
    ('xbl', '2-Geçiş Çekirdek', 'Habâlen (2/2: iç düzeni bozup kargaşa ve çözülme çıkarmak — 3:118, 9:47)'),
    ('mHS', '2-Geçiş Çekirdek', 'Li-Yümahhısa (2/2: posayı ayıklayıp özü sınayarak arındırmak — 3:141, 3:154)'),
    ('mHq', '2-Geçiş Çekirdek', 'Yemhaku (2/2: bereketi ve gücü azar azar eksiltip sıfıra indirmek — 2:276, 3:141 — 1.500. KÖK!)'),
]


def generate_etap_3y():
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
    for etap_rank, (bw, category, rationale) in enumerate(ETAP_3Y_ROOTS_SPEC, 1):
        if bw in seen_bw:
            raise ValueError(f"ETAP_3Y_ROOTS_SPEC içinde mükerrer kök: {bw}")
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
            'etap_3y_rank': etap_rank,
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
        'package': 'Faz 1 - Etap 3Y (4 Yeni Tam Sure Kilidi [17 İsrâ, 18 Kehf, 19 Meryem, 16 Nahl -> 105 Tam Sure!] + 4 Çekirdek 2-Geçişli — 1.500 Kök!)',
        'target_count': len(items),
        'locked_count': locked_cnt,
        'total_tokens_in_package': total_tokens,
        'total_corpus_tokens': total_corpus_tokens,
        'current_coverage_pct': round(current_cov_pct, 2),
        'target_coverage_pct': round(target_cov_pct, 2),
        'etap_3y_roots': items,
    }
    json_path = os.path.join(DATA_DIR, 'etap_3y_key_roots.json')
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(out_json, f, ensure_ascii=False, indent=2)

    pct_now_str = f"{current_cov_pct:.2f}".replace('.', ',')
    pct_target_str = f"{target_cov_pct:.2f}".replace('.', ',')
    md_lines = [
        "# ETAP 3Y: 4 YENİ TAM SURE KİLİDİ (17, 18, 19, 16 -> 105 SURE!) — TARİHÎ 1.500 KÖK!",
        "## Tabula Rasa Mesânî Çözümleme Sistemi (v3.0 — Faz 1 1.500 Kök & 105 Tam Sure!)",
        "",
        "> [!IMPORTANT]",
        f"> **HEDEF KAPSAM:** 1.450 mühürlü kökten (`%99,52`) sonra, `4` yeni sureyi `%100` kilitleyen `46` kök (`17 İsrâ` [102. Tam Sure!], `18 Kehf` [103. Tam Sure!], `19 Meryem` [104. Tam Sure!], `16 Nahl` [105. Tam Sure!]) ile `4` çekirdek `2`-geçişli kök (`ش-ف-و`, `خ-ب-ل`, `م-ح-ص`, `م-ح-ق`) olmak üzere **50 kök** (`{total_tokens}` geçiş) mühürlenerek toplam sözlük **1.500 kilitli köke (`%{pct_target_str}` kümülatif köklü kapsam)** ulaştırılır.",
        f"> **Etap 3Y İçinde Şu Ana Kadar Mühürlenen:** {locked_cnt} / {len(items)} Kök (Toplam Mühürlü: {len(locked_roots)} Kök | Güncel Kapsam: %{pct_now_str})",
        "",
        "| Etap Sıra | Kategori | Genel Sıra | Kök (Arapça) | Kök (Latin) | Geçiş | Ayet | Örnek | Stratejik Önemi / Kavram Durumu | Durum |",
        "| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: |",
    ]
    for it in items:
        badge = "✅ **MÜHÜRLÜ**" if it['is_locked'] else "⏳ *Bekliyor*"
        desc = it['concept_label'] if it['is_locked'] else it['rationale']
        md_lines.append(
            f"| {it['etap_3y_rank']} | {it['category']} | {it['global_rank']} | "
            f"`{it['root_arabic']}` | `{it['root_latin']}` | **{it['frequency']}** | {it['unique_ayahs']} | "
            f"{it['sample_ayah']} | {desc} | {badge} |"
        )
    md_lines.append("")

    md_path = os.path.join(DATA_DIR, 'ETAP_3Y_KAVRAM.md')
    with open(md_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(md_lines))

    print(
        f"Etap 3Y JSON üretildi: {json_path} "
        f"({locked_cnt}/{len(items)} mühürlü | Güncel: %{pct_now_str} -> Hedef 1500 kök: %{pct_target_str})"
    )
    print(f"Etap 3Y Markdown üretildi: {md_path}")


if __name__ == '__main__':
    generate_etap_3y()
