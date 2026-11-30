# -*- coding: utf-8 -*-
"""
Etap 3S Kilit Kavramlar (8 Yeni Sure %100 Tam Kilidi [52, 67, 39, 15, 43, 35, 53, 69 -> 75 Tam Sure!] +
Kalan Açık Mesânî 3-Geçişli Tepe Uçları [11 Kök] — 50 Kök -> 1.200 Kilitli Kök!)
Tabula Rasa Mesânî Çözümleme Sistemi (v3.0)

1.150 mühürlü kökten sonra (%98,48 köklü / %99,02 tüm kelime kapsamı, ≥4 açık kök = 0, 67 tam sure),
Sure 52 (`Tûr`), Sure 67 (`Mülk`), Sure 39 (`Zümer`), Sure 15 (`Hicr`), Sure 43 (`Zuhruf`),
Sure 35 (`Fâtır`), Sure 53 (`Necm`) ve Sure 69 (`Hâkka`) surelerini %100 kilitleyen 39 kök ile
kalan 3 geçişli açık Mesânî referanslı 11 çekirdek kökü indeksler;
sözlüğü 1.200 kilitli kök eşiğine ve 75 tam kilitli sureye ulaştırır.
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
ETAP_3S_ROOTS_SPEC = [
    # Kategori 1: Sure 52 (Tûr) %100 Tam Kilidi (1 Kök -> 68. Tam Sure!)
    ('rqq', 'Sure 52 Tûr Kilidi', 'Rakk (1/1: ince açılmış deri/parşömen sayfa — Sure 52 Tûr %100 kilit!)'),

    # Kategori 2: Sure 67 (Mülk) %100 Tam Kilidi (4 Kök -> 69. Tam Sure!)
    ('$hq', 'Sure 67 Mülk Kilidi', 'Şehîk (2/2: göğsü ve nefesi sarsan boğuk hırıltılı nefes çekişi)'),
    ('kbb', 'Sure 67 Mülk Kilidi', 'Mükibben ve Kübbet (2/2: yüzüstü devrilip kapanmak ve tepe aşağı yuvarlanmak)'),
    ('nkb', 'Sure 67 Mülk Kilidi', 'Menâkib ve Nâkibûn (2/2: yeryüzünün uzanan omuzları/sırtları ve sığınak arayıp dolaşmak)'),
    ('sHq', 'Sure 67 Mülk Kilidi', 'Suhk ve Sahîk (2/2: ezilip ufalanarak gözden uzaklaştırılmış derin uzaklık — Sure 67 Mülk %100 kilit!)'),

    # Kategori 3: Sure 39 (Zümer) %100 Tam Kilidi (5 Kök -> 70. Tam Sure!)
    ('$mz', 'Sure 39 Zümer Kilidi', 'İşme\'ezzet (1/1: duyulan hakikatten tiksinip ürpererek yüz buruşturmak)'),
    ('Hff', 'Sure 39 Zümer Kilidi', 'Hâffîn ve Hafefnâ (2/2: bir şeyin etrafını çepeçevre kuşatıp çevrelemek)'),
    ('nbE', 'Sure 39 Zümer Kilidi', 'Yenâbî\' ve Yenbû\' (2/2: yerin altından fışkırıp taşan duru su pınarı/kaynağı)'),
    ('q$Er', 'Sure 39 Zümer Kilidi', 'Takşa\'irru (1/1: derin saygı veya ürpertiyle derinin/tüylerin titreyip ürpermesi)'),
    ('zmr', 'Sure 39 Zümer Kilidi', 'Zümer (2/2: peş peşe bölükler ve kafileler halinde ilerleyen topluluklar — Sure 39 Zümer %100 kilit!)'),

    # Kategori 4: Sure 15 (Hicr) %100 Tam Kilidi (6 Kök -> 71. Tam Sure!)
    ('Aml', 'Sure 15 Hicr Kilidi', 'Emel (2/2: gerçeği perdeleyen uzun dünya beklentisi ve boş kuruntu)'),
    ('EDw', 'Sure 15 Hicr Kilidi', 'Idîn (1/1: bütünü parça parça bölüp birbirinden koparma girişimi)'),
    ('fDH', 'Sure 15 Hicr Kilidi', 'Tefdahûn (1/1: örtüyü kaldırıp ayıbı açığa çıkararak rüsvay etmek)'),
    ('jzA', 'Sure 15 Hicr Kilidi', 'Cüz\' ve Cüz\'en (3/3: bütünden ayrılıp bölünmüş pay, parça ve nasip)'),
    ('lqH', 'Sure 15 Hicr Kilidi', 'Levâkıh (1/1: bulutları ve bitkileri aşılayıp dölleyerek verime açan rüzgarlar)'),
    ('wsm', 'Sure 15 Hicr Kilidi', 'Mütevessimîn ve Nesimühû (2/2: derin iz okuyup işaret sürmek ve yüzdeki mühür damgası — Sure 15 Hicr %100 kilit!)'),

    # Kategori 5: Sure 43 (Zuhruf) %100 Tam Kilidi (5 Kök [jzA ortak] -> 72. Tam Sure!)
    ('brm', 'Sure 43 Zuhruf Kilidi', 'Ebremû ve Mübrimûn (2/1: ipi sıkıca büküp kararı geri dönülmez biçimde bağlamak)'),
    ('ftr', 'Sure 43 Zuhruf Kilidi', 'Yüfettera, Fütr ve Fetra (3/3: kesintisiz çabanın gevşemesi, ara verilip dinmesi ve vahiy kesinti dönemi)'),
    ('l**', 'Sure 43 Zuhruf Kilidi', 'Lezze ve Telezzü (3/3: duyu ve gönle hoş gelen katışıksız tat ve lezzet)'),
    ('qdw', 'Sure 43 Zuhruf Kilidi', 'Muktedûn ve İktedih (2/2: izinden gidilip örnek alınan öncü rotaya uymak)'),
    ('qyD', 'Sure 43 Zuhruf Kilidi', 'Kayyadnâ ve Nükayyıd (2/2: bir yola denk düşürüp musallat/yoldaş kılmak — Sure 43 Zuhruf %100 kilit!)'),

    # Kategori 6: Sure 35 (Fâtır) %100 Tam Kilidi (6 Kök -> 73. Tam Sure!)
    ('Ajj', 'Sure 35 Fâtır Kilidi', 'Ücâc (3/3: boğazı yakan acı, tuzlu ve yakıcı su tabakası — 2 açık Mesânî!)'),
    ('Trw', 'Sure 35 Fâtır Kilidi', 'Tariyyen (2/2: sudan yeni çıkmış taptaze, körpe ve bozulmamış besin)'),
    ('lgb', 'Sure 35 Fâtır Kilidi', 'Luğûb (2/2: ağır çaba sonrası bedeni ve zihni çökerten bitkinlik/yorgunluk)'),
    ('mxr', 'Sure 35 Fâtır Kilidi', 'Mevâhir (2/2: suları iki yana yarıp köpürterek yol alan yüklü gemiler)'),
    ('qTmr', 'Sure 35 Fâtır Kilidi', 'Kıtmîr (1/1: hurma çekirdeğini saran kağıt inceliğindeki zar)'),
    ('swg', 'Sure 35 Fâtır Kilidi', 'Sâiğ, Yesîğu ve Esâğa (3/3: boğazdan yağ gibi kayıp giden tatlı ve içilebilir akış — Sure 35 Fâtır %100 kilit!)'),

    # Kategori 7: Sure 53 (Necm) %100 Tam Kilidi (6 Kök -> 74. Tam Sure!)
    ('Dyz', 'Sure 53 Necm Kilidi', 'Dîzâ (1/1: dengeden sapmış, haksız ve insafsız paylaşım bölüşümü)'),
    ('kdy', 'Sure 53 Necm Kilidi', 'Ekdâ (1/1: sert kayaya çarpıp kazıyı durdurmak, verimi kesip cimrileşmek)'),
    ('qny', 'Sure 53 Necm Kilidi', 'Aknâ (1/1: kalıcı varlık ve doyum sağlayıp zenginleştirmek)'),
    ('qwb', 'Sure 53 Necm Kilidi', 'Kâbe (1/1: iki uç arasındaki ölçülü yay kabzası ve mesafe yakını)'),
    ('qws', 'Sure 53 Necm Kilidi', 'Kavseyni (1/1: gerilmiş iki yay ölçüsü mesafesi)'),
    ('smd', 'Sure 53 Necm Kilidi', 'Sâmidûn (1/1: şaşkın ve başı dik halde boş yere avunup gafletle eğlenmek — Sure 53 Necm %100 kilit!)'),

    # Kategori 8: Sure 69 (Hâkka) %100 Tam Kilidi (6 Kök -> 75. Tam Sure!)
    ('Hjz', 'Sure 69 Hâkka Kilidi', 'Hâciz ve Hâcizîn (2/2: iki alanı birbirinden ayırıp araya set çeken engel/kalkan)'),
    ('Hsm', 'Sure 69 Hâkka Kilidi', 'Husûmen (1/1: kökünü kazırcasına ara vermeden peş peşe kesip süpüren)'),
    ('SrE', 'Sure 69 Hâkka Kilidi', 'Sar\'â (1/1: kökü sökülüp yere serilmiş devrilmiş kütükler gibi)'),
    ('SrSr', 'Sure 69 Hâkka Kilidi', 'Sarsar (3/3: dondurucu soğukla uğuldayıp savuran şiddetli kasırga)'),
    ('why', 'Sure 69 Hâkka Kilidi', 'Vâhiye (1/1: bağları çözülüp gevşeyerek dağılmaya yüz tutmuş gök yapısı)'),
    ('wtn', 'Sure 69 Hâkka Kilidi', 'Vetîn (1/1: kalpten çıkan en hayati ana şah damarı — Sure 69 Hâkka %100 kilit!)'),

    # Kategori 9: Açık Mesânî 3-Geçişli Çekirdek Kökler (11 Kök -> 1.200 Kök!)
    ('ZmA', '3-Geçiş Açık Mesânî', 'Zame\', Tazma\'ü ve Zam\'ân (3/3: su yokluğunda dudak kurutan şiddetli susuzluk ve kuraklık)'),
    ('hzm', '3-Geçiş Açık Mesânî', 'Hezemû, Yühzemü ve Mehzûm (3/3: cephe direncinin kırılıp bozguna uğrayarak dağılması)'),
    ('sAm', '3-Geçiş Açık Mesânî', 'Yes\'emü ve Tes\'emû (3/3: aynı durumdan usanıp bıkkınlık ve yılgınlık duymak)'),
    ('bhm', '3-Geçiş Açık Mesânî', 'Behîme (3/3: meramını söze dökemeyen sağmal sürü ve otlayan dört ayaklı hayvan)'),
    ('nqb', '3-Geçiş Açık Mesânî', 'Nekkebû, Nakîb ve Nakben (3/3: duvarı veya diyarı delip aşmak ve topluluğun önünü açan denetçi)'),
    ('nAy', '3-Geçiş Açık Mesânî', 'Ne\'â ve Yen\'evne (3/3: yakınlıktan soğuyup uzaklaşarak yan çizip yüz çevirmek)'),
    ('slx', '3-Geçiş Açık Mesânî', 'Neslehu ve İnselaha (3/3: deriyi sıyırır gibi bir kabuk veya örtüyü üzerinden tamamen sıyırıp çıkarmak)'),
    ('str', '3-Geçiş Açık Mesânî', 'Testetirûn, Mestûr ve Sitr (3/3: göz önünden gizleyip örten perde ve koruyucu siper)'),
    ('Ery', '3-Geçiş Açık Mesânî', 'Ta\'râ ve Arâ\' (3/3: örtü ve giysiden sıyrılıp çırılçıplak açıkta kalmak)'),
    ('nkf', '3-Geçiş Açık Mesânî', 'Yestenkif, Yestenkifû ve İstenkefû (3/2: kibirlenip yüz çevirerek sorumluluktan burun kıvırmak)'),
    ('Ass', '3-Geçiş Açık Mesânî', 'Essese (3/2: yapının yeraltındaki ilk temel taşını sağlam zemine oturtmak — 1.200. KÖK!)'),
]


def generate_etap_3s():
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
    for etap_rank, (bw, category, rationale) in enumerate(ETAP_3S_ROOTS_SPEC, 1):
        if bw in seen_bw:
            raise ValueError(f"ETAP_3S_ROOTS_SPEC içinde mükerrer kök: {bw}")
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
            'etap_3s_rank': etap_rank,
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
        'package': 'Faz 1 - Etap 3S (8 Yeni Tam Sure Kilidi [52, 67, 39, 15, 43, 35, 53, 69 -> 75 Tam Sure!] + 11 Açık Mesânî 3-Geçişli Kök — 1.200 Kök!)',
        'target_count': len(items),
        'locked_count': locked_cnt,
        'total_tokens_in_package': total_tokens,
        'total_corpus_tokens': total_corpus_tokens,
        'current_coverage_pct': round(current_cov_pct, 2),
        'target_coverage_pct': round(target_cov_pct, 2),
        'etap_3s_roots': items,
    }
    json_path = os.path.join(DATA_DIR, 'etap_3s_key_roots.json')
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(out_json, f, ensure_ascii=False, indent=2)

    pct_now_str = f"{current_cov_pct:.2f}".replace('.', ',')
    pct_target_str = f"{target_cov_pct:.2f}".replace('.', ',')
    md_lines = [
        "# ETAP 3S: 8 YENİ TAM SURE KİLİDİ (52, 67, 39, 15, 43, 35, 53, 69) + 11 AÇIK MESÂNÎ — 1.200 KÖK!",
        "## Tabula Rasa Mesânî Çözümleme Sistemi (v3.0 — Faz 1 1.200 Kök Hedefi & 75 Tam Kilitli Sure!)",
        "",
        "> [!IMPORTANT]",
        f"> **HEDEF KAPSAM:** 1.150 mühürlü kökten (`%98,48`) sonra, `8` yeni sureyi `%100` kilitleyen `39` kök (`52 Tûr`, `67 Mülk`, `39 Zümer`, `15 Hicr`, `43 Zuhruf`, `35 Fâtır`, `53 Necm`, `69 Hâkka` → toplam `75` tam kilitli sûre!) ve kalan `3` geçişli açık Mesânî referanslı `11` çekirdek kök olmak üzere **50 kök** (`{total_tokens}` geçiş) mühürlenerek toplam sözlük **1.200 kilitli köke (`%{pct_target_str}` kümülatif köklü kapsam)** ulaştırılır.",
        f"> **Etap 3S İçinde Şu Ana Kadar Mühürlenen:** {locked_cnt} / {len(items)} Kök (Toplam Mühürlü: {len(locked_roots)} Kök | Güncel Kapsam: %{pct_now_str})",
        "",
        "| Etap Sıra | Kategori | Genel Sıra | Kök (Arapça) | Kök (Latin) | Geçiş | Ayet | Örnek | Stratejik Önemi / Kavram Durumu | Durum |",
        "| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: |",
    ]
    for it in items:
        badge = "✅ **MÜHÜRLÜ**" if it['is_locked'] else "⏳ *Bekliyor*"
        desc = it['concept_label'] if it['is_locked'] else it['rationale']
        md_lines.append(
            f"| {it['etap_3s_rank']} | {it['category']} | {it['global_rank']} | "
            f"`{it['root_arabic']}` | `{it['root_latin']}` | **{it['frequency']}** | {it['unique_ayahs']} | "
            f"{it['sample_ayah']} | {desc} | {badge} |"
        )
    md_lines.append("")

    md_path = os.path.join(DATA_DIR, 'ETAP_3S_KAVRAM.md')
    with open(md_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(md_lines))

    print(
        f"Etap 3S JSON üretildi: {json_path} "
        f"({locked_cnt}/{len(items)} mühürlü | Güncel: %{pct_now_str} -> Hedef 1200 kök: %{pct_target_str})"
    )
    print(f"Etap 3S Markdown üretildi: {md_path}")


if __name__ == '__main__':
    generate_etap_3s()
