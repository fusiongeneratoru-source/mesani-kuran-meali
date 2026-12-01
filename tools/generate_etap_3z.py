# -*- coding: utf-8 -*-
"""
Etap 3Z Kilit Kavramlar (3 Yeni Sure %100 Tam Kilidi [3 Âl-i İmrân -> 106., 9 Tevbe -> 107., 7 A'râf -> 108. Tam Sure!] +
Sure 20 Tâhâ İlk 10 Tekil Kökü — 50 Kök -> 1.550 Kilitli Kök!)
Tabula Rasa Mesânî Çözümleme Sistemi (v3.0)

1.500 mühürlü kökten sonra (%99,65 köklü / %99,77 tüm kelime kapsamı, 105 tam sure, 0 kalan >=3-geçişli kök),
Sure 3 (`Âl-i İmrân` — 106. Tam Sure!), Sure 9 (`Tevbe` — 107. Tam Sure!) ve Sure 7 (`A'râf` — 108. Tam Sure!)
surelerini %100 kilitleyen 40 kök ile Sure 20 (`Tâhâ`) ilk 10 tekil kökünü indeksler;
sözlüğü 1.550 kilitli kök eşiğine ve 108 tam kilitli sureye ulaştırır.
"""

import json
import os
import re
import sys
from collections import Counter, defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_kavramlar import ROOT_CONFIG
from quran_analyzer import DATA_DIR, to_arabic_root, to_latin_root

ETAP_3Z_ROOTS_SPEC = [
    # Kategori 1: Sure 3 (Âl-i İmrân) %100 Tam Kilidi (11 Kök -> 106. Tam Sure!)
    ('brS', 'Sure 3 Âl-i İmrân Kilidi', 'El-Ebras (2/2: deride beyaz lekeler bırakan alaca/vitiligo hastalığı — 3:49, 5:110)'),
    ('khl', 'Sure 3 Âl-i İmrân Kilidi', 'Kehlen (2/2: gençlikten olgunluğa/orta yaşa erişmiş kemâl çağı — 3:46, 5:110)'),
    ('kmh', 'Sure 3 Âl-i İmrân Kilidi', 'El-Ekmeh (2/2: doğuştan görme yetisinden yoksun kör — 3:49, 5:110)'),
    ('rsx', 'Sure 3 Âl-i İmrân Kilidi', 'Er-Râsihûn (2/2: bilgide köklü biçimde sabitlenip derinleşenler — 3:7, 4:162)'),
    ('zHzH', 'Sure 3 Âl-i İmrân Kilidi', 'Bimüzahzihihî ve Zühziha (2/2: bir şeyi bulunduğu yerden/ateşten çekip uzaklaştırmak — 2:96, 3:185)'),
    ('*xr', 'Sure 3 Âl-i İmrân Kilidi', 'Teddehirûn (1/1: ilerisi için evlerde biriktirip saklamak/depolamak — 3:49)'),
    ('bhl', 'Sure 3 Âl-i İmrân Kilidi', 'Nebtehil (1/1: karşılıklı yakarışla gerçeği gizleyenlerin üzerine dışlanma dilemek — 3:61)'),
    ('dnr', 'Sure 3 Âl-i İmrân Kilidi', 'Bi-Dînâr (1/1: tek bir altın para / en küçük malî emanet birimi — 3:75)'),
    ('fZZ', 'Sure 3 Âl-i İmrân Kilidi', 'Fazzan (1/1: kaba, haşin, sert ve kırıcı tutumlu — 3:159)'),
    ('gzw', 'Sure 3 Âl-i İmrân Kilidi', 'Ğuzzen (1/1: uzak diyarlara sefer ve çarpışmaya çıkan birlikler — 3:156)'),
    ('rmz', 'Sure 3 Âl-i İmrân Kilidi', 'Remzen (1/1: konuşmadan el, göz veya kaş işaretiyle anlatmak — Sure 3 Âl-i İmrân %100 / 106. Tam Sure!)'),

    # Kategori 2: Sure 9 (Tevbe) %100 Tam Kilidi (13 Kök -> 107. Tam Sure!)
    ('All', 'Sure 9 Tevbe Kilidi', 'İllen (2/2: akrabalık, antlaşma ve yakınlık bağı — 9:8, 9:10)'),
    ('TEn', 'Sure 9 Tevbe Kilidi', 'Ta\'nen ve Ta\'anû (2/2: mızraklar gibi sözle karalayıp yaralayarak saldırmak — 4:46, 9:12)'),
    ('dmE', 'Sure 9 Tevbe Kilidi', 'Ed-Dem\' (2/2: derin üzüntü veya duyarlıkla gözlerden taşan gözyaşı — 5:83, 9:92)'),
    ('hwr', 'Sure 9 Tevbe Kilidi', 'Hârin ve Fe\'nhâra (2/2: altı oyulup çökmeye yüz tutmuş uçurumun ansızın göçmesi — 9:109 [2x])'),
    ('ksl', 'Sure 9 Tevbe Kilidi', 'Küsâlâ (2/2: isteksizce, ağır aksak ve üşengeçlik içinde hareket etmek — 4:142, 9:54)'),
    ('xmS', 'Sure 9 Tevbe Kilidi', 'Mahmasa (2/2: karınları içe çektiren şiddetli açlık ve kıtlık hâli — 5:3, 9:120)'),
    ('DhA', 'Sure 9 Tevbe Kilidi', 'Yüdâhiûn (1/1: önceki gerçeği örtenlerin sözlerine benzeyip öykünmek — 9:30)'),
    ('jbh', 'Sure 9 Tevbe Kilidi', 'Cibâhuhum (1/1: yığılıp paylaşılmayan altın/gümüşle dağlanan alınlar — 9:35)'),
    ('jmH', 'Sure 9 Tevbe Kilidi', 'Yecmehûn (1/1: gemi azıya almış at gibi dizginsizce sığınak arayıp koşmak — 9:57)'),
    ('jrf', 'Sure 9 Tevbe Kilidi', 'Curufin (1/1: selin altını oyup boşalttığı uçurum/yar kenarı — 9:109)'),
    ('ksd', 'Sure 9 Tevbe Kilidi', 'Kesâdehâ (1/1: ticaretin durgunlaşıp elden çıkarılamama/kârsız kalma korkusu — 9:24)'),
    ('kwy', 'Sure 9 Tevbe Kilidi', 'Fe-Tükvâ (1/1: kızgın madenle derinin yakılıp dağlanması — 9:35)'),
    ('wTn', 'Sure 9 Tevbe Kilidi', 'Mevâtın (1/1: yerleşilip tutunulan pek çok çarpışma alanı ve yurt — Sure 9 Tevbe %100 / 107. Tam Sure!)'),

    # Kategori 3: Sure 7 (A'râf) %100 Tam Kilidi (16 Kök -> 108. Tam Sure!)
    ('HTT', 'Sure 7 A\'râf Kilidi', 'Hıttatün (2/2: ağır yükün/yanlışların indirilip hafifletilmesi talebi — 2:58, 7:161)'),
    ('lhv', 'Sure 7 A\'râf Kilidi', 'Yelhes (2/2: köpeğin hem kovulunca hem bırakılınca dilini çıkarıp soluması — 7:176 [2x])'),
    ('xSf', 'Sure 7 A\'râf Kilidi', 'Yahsafân (2/2: yaprakları üst üste ekleyip dikerek örtü oluşturmak — 7:22, 20:121)'),
    ('xwr', 'Sure 7 A\'râf Kilidi', 'Huvâr (2/2: buzağı heykelinin çıkardığı böğürtü/sığır sesi — 7:148, 20:88)'),
    ('$mt', 'Sure 7 A\'râf Kilidi', 'Tüşmit (1/1: düşmanları birinin başına gelen felaketle sevindirip güldürmek — 7:150)'),
    ('*Am', 'Sure 7 A\'râf Kilidi', 'Mez\'ûmen (1/1: kınanmış, yerilmiş ve aşağılanarak kovulmuş — 7:18)'),
    ('DfdE', 'Sure 7 A\'râf Kilidi', 'Ed-Dafâdi\' (1/1: Firavun toplumuna gönderilen kurbağa istilası — 7:133)'),
    ('Hvv', 'Sure 7 A\'râf Kilidi', 'Hasîsen (1/1: gecenin gündüzü aralıksız ve hızla kovalayıp sarması — 7:54)'),
    ('bjs', 'Sure 7 A\'râf Kilidi', 'Fe\'nbeceset (1/1: kayadan on iki pınarın yarılarak fışkırıp akması — 7:160)'),
    ('jrr', 'Sure 7 A\'râf Kilidi', 'Yecurruhû (1/1: öfkeyle kardeşinin başından tutup kendine doğru çekmek — 7:150)'),
    ('nkd', 'Sure 7 A\'râf Kilidi', 'Nekiden (1/1: verimsiz topraktan ancak cılız, zahmetli ve kıt ürün çıkması — 7:58)'),
    ('ntq', 'Sure 7 A\'râf Kilidi', 'Netaknâ (1/1: dağı kökünden sarsıp kaldırarak üstlerinde gölgelik gibi tutmak — 7:171)'),
    ('qml', 'Sure 7 A\'râf Kilidi', 'El-Kummel (1/1: ekinleri ve yaşamı saran bit/haşere salgını — 7:133)'),
    ('ry$', 'Sure 7 A\'râf Kilidi', 'Rîşen (1/1: çıplaklığı örtmenin ötesinde kuş tüyü gibi süs ve estetik giysi — 7:26)'),
    ('shl', 'Sure 7 A\'râf Kilidi', 'Sühûlihâ (1/1: engebesiz, düz ve yumuşak ovalar — 7:74)'),
    ('skt', 'Sure 7 A\'râf Kilidi', 'Sekete (1/1: kabaran öfkenin dinip susması ve yatışması — Sure 7 A\'râf %100 / 108. Tam Sure!)'),

    # Kategori 4: Sure 20 (Tâhâ) İlk 10 Tekil Kökü -> 1.550. KÖK!
    ('Amt', 'Sure 20 Tâhâ Kilidi (1/2)', 'Emten (1/1: yeryüzünde dümdüz edildikten sonra kalmayan tümsek/engebe — 20:107)'),
    ('Dnk', 'Sure 20 Tâhâ Kilidi (1/2)', 'Danken (1/1: daralmış, bunaltıcı ve içten sıkıştıran geçim/yaşam — 20:124)'),
    ('Enw', 'Sure 20 Tâhâ Kilidi (1/2)', 'Anet (1/1: tüm yüzlerin diri ve her şeyi ayakta tutan varlık önünde boyun eğmesi — 20:111)'),
    ('SfSf', 'Sure 20 Tâhâ Kilidi (1/2)', 'Safsafen (1/1: bitkisiz, engebesiz, dümdüz çorak düzlük — 20:106)'),
    ('h$$', 'Sure 20 Tâhâ Kilidi (1/2)', 'Ehüşşü (1/1: asayla ağaç dallarına vurup davar için yaprak silkelemek — 20:18)'),
    ('hms', 'Sure 20 Tâhâ Kilidi (1/2)', 'Hemsen (1/1: seslerin kısılıp yalnızca fısıltı ve hafif ayak hışırtısının duyulması — 20:108)'),
    ('lHy', 'Sure 20 Tâhâ Kilidi (1/2)', 'Bi-Lıhyetî (1/1: sakalından ve başından tutup çekmeme uyarısı — 20:94)'),
    ('nEl', 'Sure 20 Tâhâ Kilidi (1/2)', 'Na\'leyke (1/1: arınmış vadide ayaklardaki iki çarık/sandaleti çıkarmak — 20:12)'),
    ('sHl', 'Sure 20 Tâhâ Kilidi (1/2)', 'Bi\'s-Sâhil (1/1: nehrin/denizin suyun yalayıp sıyırdığı kıyı şeridi — 20:39)'),
    ('vry', 'Sure 20 Tâhâ Kilidi (1/2)', 'Es-Serâ (1/1: yeryüzünün derinliklerindeki nemli toprak tabakası — 20:6 — 1.550. KÖK!)'),
]


def generate_etap_3z():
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
    for etap_rank, (bw, category, rationale) in enumerate(ETAP_3Z_ROOTS_SPEC, 1):
        if bw in seen_bw:
            raise ValueError(f"ETAP_3Z_ROOTS_SPEC içinde mükerrer kök: {bw}")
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
            'etap_3z_rank': etap_rank,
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
        'package': 'Faz 1 - Etap 3Z (3 Yeni Tam Sure Kilidi [3 Âl-i İmrân -> 106., 9 Tevbe -> 107., 7 A\'râf -> 108. Tam Sure!] + Sure 20 İlk 10 Kök — 1.550 Kök!)',
        'target_count': len(items),
        'locked_count': locked_cnt,
        'total_tokens_in_package': total_tokens,
        'total_corpus_tokens': total_corpus_tokens,
        'current_coverage_pct': round(current_cov_pct, 2),
        'target_coverage_pct': round(target_cov_pct, 2),
        'etap_3z_roots': items,
    }
    json_path = os.path.join(DATA_DIR, 'etap_3z_key_roots.json')
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(out_json, f, ensure_ascii=False, indent=2)

    pct_now_str = f"{current_cov_pct:.2f}".replace('.', ',')
    pct_target_str = f"{target_cov_pct:.2f}".replace('.', ',')
    md_lines = [
        "# ETAP 3Z: 3 YENİ TAM SURE KİLİDİ (3, 9, 7 -> 108 SURE!) + SURE 20 İLK 10 KÖK — 1.550 KÖK!",
        "## Tabula Rasa Mesânî Çözümleme Sistemi (v3.0 — Faz 1 1.550 Kök & 108 Tam Sure!)",
        "",
        "> [!IMPORTANT]",
        f"> **HEDEF KAPSAM:** 1.500 mühürlü kökten (`%99,65`) sonra, `3` yeni sureyi `%100` kilitleyen `40` kök (`3 Âl-i İmrân` [106. Tam Sure!], `9 Tevbe` [107. Tam Sure!], `7 A'râf` [108. Tam Sure!]) ile Sure 20 (`Tâhâ`) ilk `10` tekil kökü olmak üzere **50 kök** (`{total_tokens}` geçiş) mühürlenerek toplam sözlük **1.550 kilitli köke (`%{pct_target_str}` kümülatif köklü kapsam)** ulaştırılır.",
        f"> **Etap 3Z İçinde Şu Ana Kadar Mühürlenen:** {locked_cnt} / {len(items)} Kök (Toplam Mühürlü: {len(locked_roots)} Kök | Güncel Kapsam: %{pct_now_str})",
        "",
        "| Etap Sıra | Kategori | Genel Sıra | Kök (Arapça) | Kök (Latin) | Geçiş | Ayet | Örnek | Stratejik Önemi / Kavram Durumu | Durum |",
        "| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: |",
    ]
    for it in items:
        badge = "✅ **MÜHÜRLÜ**" if it['is_locked'] else "⏳ *Bekliyor*"
        desc = it['concept_label'] if it['is_locked'] else it['rationale']
        md_lines.append(
            f"| {it['etap_3z_rank']} | {it['category']} | {it['global_rank']} | "
            f"`{it['root_arabic']}` | `{it['root_latin']}` | **{it['frequency']}** | {it['unique_ayahs']} | "
            f"{it['sample_ayah']} | {desc} | {badge} |"
        )
    md_lines.append("")

    md_path = os.path.join(DATA_DIR, 'ETAP_3Z_KAVRAM.md')
    with open(md_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(md_lines))

    print(
        f"Etap 3Z JSON üretildi: {json_path} "
        f"({locked_cnt}/{len(items)} mühürlü | Güncel: %{pct_now_str} -> Hedef 1550 kök: %{pct_target_str})"
    )
    print(f"Etap 3Z Markdown üretildi: {md_path}")


if __name__ == '__main__':
    generate_etap_3z()
