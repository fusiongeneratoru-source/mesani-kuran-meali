# -*- coding: utf-8 -*-
"""
Etap 3V Kilit Kavramlar (5 Yeni Sure %100 Tam Kilidi [25, 79, 8, 56, 47 -> 93 Tam Sure!] +
5 Çekirdek 3-Geçişli Kök [ذ-أ-ب, ض-غ-ث, ع-ي-ر, ص-ب-أ, ص-ب-و] — 50 Kök -> 1.350 Kilitli Kök!)
Tabula Rasa Mesânî Çözümleme Sistemi (v3.0)

1.300 mühürlü kökten sonra (%99,05 köklü / %99,39 tüm kelime kapsamı, 88 tam sure),
Sure 25 (`Furkân`), Sure 79 (`Nâziât`), Sure 8 (`Enfâl`), Sure 56 (`Vâkıa`) ve
Sure 47 (`Muhammed`) surelerini %100 kilitleyen 45 kök ile 5 adet 3-geçişli çekirdek kökü indeksler;
sözlüğü 1.350 kilitli kök eşiğine ve 93 tam kilitli sureye ulaştırır.
"""

import json
import os
import re
import sys
from collections import Counter, defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_kavramlar import ROOT_CONFIG
from quran_analyzer import DATA_DIR, to_arabic_root, to_latin_root

ETAP_3V_ROOTS_SPEC = [
    # Kategori 1: Sure 25 (Furkân) %100 Tam Kilidi (7 Kök -> 89. Tam Sure!)
    ('EDD', 'Sure 25 Furkân Kilidi', 'Add (2/2: öfke veya ağır pişmanlıkla kendi parmaklarını ve ellerini ısırmak — 3:119, 25:27)'),
    ('EbA', 'Sure 25 Furkân Kilidi', 'Ya\'beu (1/1: çağrınız ve yakarışınız olmasa ne değeriniz/ağırlığınız olurdu — 25:77)'),
    ('Shr', 'Sure 25 Furkân Kilidi', 'Sihr ve Yusharu (2/2: içleri eritip dağlayan kaynarlık ve nikâhla kurulan hısımlık bağı — 22:20, 25:54)'),
    ('fln', 'Sure 25 Furkân Kilidi', 'Fulân (1/1: pişmanlık anında adını anmak istemediği o saptırıcı filan kimse — 25:28)'),
    ('fsr', 'Sure 25 Furkân Kilidi', 'Tefsîr (1/1: getirilen itirazlara karşı daha berrak çözümleme ve hak açıklaması — 25:33)'),
    ('hbw', 'Sure 25 Furkân Kilidi', 'Hebâ (2/2: güneş ışığında uçuşup dağılan ağırlıksız ince toz zerrecikleri — 25:23, 56:6)'),
    ('qyl', 'Sure 25 Furkân Kilidi', 'Kâilûn ve Makîl (2/2: öğle sıcağında istirahata çekilenler ve serin dinlenme durağı — Sure 25 Furkân %100!)'),

    # Kategori 2: Sure 79 (Nâziât) %100 Tam Kilidi (8 Kök -> 90. Tam Sure!)
    ('Hfr', 'Sure 79 Nâziât Kilidi', 'Hufre ve Hâfire (2/2: ateş çukurunun kıyısı ve ilk başlangıç izine/duruma geri dönüş — 3:103, 79:10)'),
    ('Tmm', 'Sure 79 Nâziât Kilidi', 'Et-Tâmmetü\'l-Kübrâ (1/1: tüm olayları bastırıp örterek taşan en büyük sarsıntı — 79:34)'),
    ('dHw', 'Sure 79 Nâziât Kilidi', 'Dehâhâ (1/1: yeryüzünü yuvarlayıp yayarak yaşamaya elverişli hale getirmesi — 79:30)'),
    ('gT$', 'Sure 79 Nâziât Kilidi', 'Ağtaşe (1/1: gecenin örtüsünü zifiri karanlıkla karartıp kapatması — 79:29)'),
    ('n$T', 'Sure 79 Nâziât Kilidi', 'Nâşitât ve Neşt (2/1: bağından çevikçe çözüp harekete geçiren akışkan kuvvetler — 79:2)'),
    ('nxr', 'Sure 79 Nâziât Kilidi', 'Nahire (1/1: içi oyulup rüzgârla dağılmaya yüz tutmuş çürük kemikler — 79:11)'),
    ('shr', 'Sure 79 Nâziât Kilidi', 'Es-Sâhire (1/1: uyku bilmeyen açık ve dümdüz diriliş meydanı — 79:14)'),
    ('smk', 'Sure 79 Nâziât Kilidi', 'Semkehâ (1/1: göğün tavan yüksekliğini yükseltip dengeli biçimde kurması — Sure 79 Nâziât %100!)'),

    # Kategori 3: Sure 8 (Enfâl) %100 Tam Kilidi (8 Kök -> 91. Tam Sure!)
    ('$rd', 'Sure 8 Enfâl Kilidi', 'Şerrid (1/1: arkadaki destekçileri dehşete düşürüp ürküterek dağıtacak caydırıcılık — 8:57)'),
    ('$wk', 'Sure 8 Enfâl Kilidi', 'Zâtü\'ş-Şevke (1/1: diken gibi batıcı silah gücüne ve çarpışma kuvvetine sahip birlik — 8:7)'),
    ('Hwz', 'Sure 8 Enfâl Kilidi', 'Mütehayyizen (1/1: cepheden kaçmadan başka bir savunma birliğine katılıp toplanma manevrası — 8:16)'),
    ('bTr', 'Sure 8 Enfâl Kilidi', 'Batar ve Batırat (2/2: nimet ve güçten ötürü şımarıp taşkın gösterişe kapılmak — 8:47, 28:58)'),
    ('mkw', 'Sure 8 Enfâl Kilidi', 'Mükâ (1/1: kutsal evde ciddiyet yerine dudak büzerek ıslık çalmak — 8:35)'),
    ('nEs', 'Sure 8 Enfâl Kilidi', 'Nu\'âs (2/2: kritik savaş geriliminde kalpleri yatıştıran hafif ve güven verici uyuklama — 3:154, 8:11)'),
    ('vxn', 'Sure 8 Enfâl Kilidi', 'Yüshıne ve Eshantüm (2/2: savaş sahasında direnişi kırıp sarsılmaz üstünlük kurmak — 8:67, 47:4)'),
    ('zHf', 'Sure 8 Enfâl Kilidi', 'Zahfen (1/1: kalabalık saldırı düzeniyle yavaş yavaş ağır yürüyüşle ilerlemek — Sure 8 Enfâl %100!)'),

    # Kategori 4: Sure 56 (Vâkıa) %100 Tam Kilidi (11 Kök -> 92. Tam Sure!)
    ('Hnv', 'Sure 56 Vâkıa Kilidi', 'Tahnes ve Hins (2/2: yemini bozmama hassasiyeti ve bile bile ağır ahlaki sapmada diretme — 38:44, 56:46)'),
    ('TlH', 'Sure 56 Vâkıa Kilidi', 'Talh (1/1: meyve veya dalları baştan aşağı düzenli katmanlarla yüklü gür akasya/muz ağacı — 56:29)'),
    ('bss', 'Sure 56 Vâkıa Kilidi', 'Büsset Bessen (2/1: dağların su karışmış un ufak hamur/kırıntı gibi ezilip ufalanması — 56:5)'),
    ('hym', 'Sure 56 Vâkıa Kilidi', 'Yehîmûn ve Hîm (2/2: başıboş savrulup gezmek ve suya kanmayan susuz develer gibi içmek — 26:225, 56:55)'),
    ('mzn', 'Sure 56 Vâkıa Kilidi', 'Müzn (1/1: berrak yağmur damlalarını taşıyan beyaz yağmur bulutları — 56:69)'),
    ('nzf', 'Sure 56 Vâkıa Kilidi', 'Yünzefûn (2/2: içecek sebebiyle aklı boşalıp sarhoşluk ve taşkınlığa sürüklenmemek — 37:47, 56:19)'),
    ('rjj', 'Sure 56 Vâkıa Kilidi', 'Rüccet Reccen (2/1: yerkürenin altüst edercesine sarsılıp çalkalanması — 56:4)'),
    ('skb', 'Sure 56 Vâkıa Kilidi', 'Meskûb (1/1: yüksekten durmaksızın çağlayarak dökülüp akan pınar suyu — 56:31)'),
    ('vll', 'Sure 56 Vâkıa Kilidi', 'Sülle (3/3: önceki ve sonraki kuşaklardan seçkin kalabalık gruplar — 56:13, 56:39, 56:40)'),
    ('wDn', 'Sure 56 Vâkıa Kilidi', 'Mevdûne (1/1: zırh halkaları gibi ince işçilikle birbirine geçirilip örülmüş sedirler — 56:15)'),
    ('xDd', 'Sure 56 Vâkıa Kilidi', 'Mahdûd (1/1: dikenleri budanıp meyve yükünden dalları bükülmüş ağaçlar — Sure 56 Vâkıa %100!)'),

    # Kategori 5: Sure 47 (Muhammed) %100 Tam Kilidi (11 Kök -> 93. Tam Sure!)
    ('$rT', 'Sure 47 Muhammed Kilidi', 'Eşrâtuhâ (1/1: büyük Saatin yaklaştığını bildiren açık ön belirtiler — 47:18)'),
    ('Anf', 'Sure 47 Muhammed Kilidi', 'Enf ve Ânifen (3/2: insan yüzündeki burun ve demin/az önceki konuşma anı — 5:45 [2x], 47:16)'),
    ('Asn', 'Sure 47 Muhammed Kilidi', 'Âsin (1/1: beklemekten kokusu ve tadı bozulup çürümemiş duru su ırmakları — 47:15)'),
    ('Dgn', 'Sure 47 Muhammed Kilidi', 'Edğân (2/2: içte biriktirilip gizlenen çarpık kin ve gizli düşmanlıklar — 47:29, 47:37)'),
    ('Esl', 'Sure 47 Muhammed Kilidi', 'Asel (1/1: kirinden arındırılmış süzme saf bal ırmakları — 47:15)'),
    ('Hfw', 'Sure 47 Muhammed Kilidi', 'Hafî ve Yuhfi (3/3: incelikle ilgilenip çok lütufkâr olmak ve ısrarla sıkıştırıp zorlamak — 7:187, 19:47, 47:37)'),
    ('lHn', 'Sure 47 Muhammed Kilidi', 'Lahnü\'l-Kavl (1/1: konuşmanın satır arasındaki eğri niyeti ve söyleyiş tarzı — 47:30)'),
    ('lbn', 'Sure 47 Muhammed Kilidi', 'Leben (2/2: kan ile sindirim artığı arasından çıkan arı süt ve tadı değişmez süt ırmakları — 16:66, 47:15)'),
    ('mEy', 'Sure 47 Muhammed Kilidi', 'Em\'â (1/1: kaynar suyun parçalayıp dağıttığı sindirim bağırsakları — 47:15)'),
    ('qfl', 'Sure 47 Muhammed Kilidi', 'Ekfâluhâ (1/1: düşünme ve kavrama kapılarını sımsıkı kapatan kalp kilitleri — 47:24)'),
    ('tEs', 'Sure 47 Muhammed Kilidi', 'Ta\'sen Lehüm (1/1: yüzüstü tökezleyip çökerek çabalarının boşa çıkması — Sure 47 Muhammed %100!)'),

    # Kategori 6: 3-Geçişli Çekirdek Kökler (5 Kök -> 1.350. KÖK!)
    ('*Ab', '3-Geçiş Çekirdek', 'Ez-Zi\'b (3/3: Yakub\'un Yusuf kıssasında kardeşlerin bahanesi yapılan yırtıcı kurt — 12:13, 12:14, 12:17)'),
    ('Dgv', '3-Geçiş Çekirdek', 'Dığs ve Edğâs (3/3: karmaşık/uydurma karışık düşler ve elde tutulan ince demet çubuk — 12:44, 21:5, 38:44)'),
    ('Eyr', '3-Geçiş Çekirdek', 'El-Îr (3/3: zahire yükü taşıyan yolculuk kafilesi / kervanı — 12:70, 12:82, 12:94)'),
    ('SbA', '3-Geçiş Çekirdek', 'Sâbiîn (3/3: önceki yönelişlerden çıkıp tek Yaratıcıya dönen tarihsel Sâbiî topluluğu — 2:62, 5:69, 22:17)'),
    ('Sbw', '3-Geçiş Çekirdek', 'Esbu ve Sabî (3/3: gençlik çağındaki erkek çocuk ve duygusal eğilimle kapılma meyli — 1.350. KÖK!)'),
]


def generate_etap_3v():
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
    for etap_rank, (bw, category, rationale) in enumerate(ETAP_3V_ROOTS_SPEC, 1):
        if bw in seen_bw:
            raise ValueError(f"ETAP_3V_ROOTS_SPEC içinde mükerrer kök: {bw}")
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
            'etap_3v_rank': etap_rank,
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
        'package': 'Faz 1 - Etap 3V (5 Yeni Tam Sure Kilidi [25, 79, 8, 56, 47 -> 93 Tam Sure!] + 5 Çekirdek 3-Geçişli Kök — 1.350 Kök!)',
        'target_count': len(items),
        'locked_count': locked_cnt,
        'total_tokens_in_package': total_tokens,
        'total_corpus_tokens': total_corpus_tokens,
        'current_coverage_pct': round(current_cov_pct, 2),
        'target_coverage_pct': round(target_cov_pct, 2),
        'etap_3v_roots': items,
    }
    json_path = os.path.join(DATA_DIR, 'etap_3v_key_roots.json')
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(out_json, f, ensure_ascii=False, indent=2)

    pct_now_str = f"{current_cov_pct:.2f}".replace('.', ',')
    pct_target_str = f"{target_cov_pct:.2f}".replace('.', ',')
    md_lines = [
        "# ETAP 3V: 5 YENİ TAM SURE KİLİDİ (25, 79, 8, 56, 47) + 5 ÇEKİRDEK KÖK — 1.350 KÖK!",
        "## Tabula Rasa Mesânî Çözümleme Sistemi (v3.0 — Faz 1 1.350 Kök Hedefi & 93 Tam Kilitli Sure!)",
        "",
        "> [!IMPORTANT]",
        f"> **HEDEF KAPSAM:** 1.300 mühürlü kökten (`%99,05`) sonra, `5` yeni sureyi `%100` kilitleyen `45` kök (`25 Furkân`, `79 Nâziât`, `8 Enfâl`, `56 Vâkıa`, `47 Muhammed` → toplam `93` tam kilitli sûre!) ve `5` çekirdek `3`-geçişli kök (`ذ-أ-ب`, `ض-غ-ث`, `ع-ي-ر`, `ص-ب-أ`, `ص-ب-و`) olmak üzere **50 kök** (`{total_tokens}` geçiş) mühürlenerek toplam sözlük **1.350 kilitli köke (`%{pct_target_str}` kümülatif köklü kapsam)** ulaştırılır.",
        f"> **Etap 3V İçinde Şu Ana Kadar Mühürlenen:** {locked_cnt} / {len(items)} Kök (Toplam Mühürlü: {len(locked_roots)} Kök | Güncel Kapsam: %{pct_now_str})",
        "",
        "| Etap Sıra | Kategori | Genel Sıra | Kök (Arapça) | Kök (Latin) | Geçiş | Ayet | Örnek | Stratejik Önemi / Kavram Durumu | Durum |",
        "| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: |",
    ]
    for it in items:
        badge = "✅ **MÜHÜRLÜ**" if it['is_locked'] else "⏳ *Bekliyor*"
        desc = it['concept_label'] if it['is_locked'] else it['rationale']
        md_lines.append(
            f"| {it['etap_3v_rank']} | {it['category']} | {it['global_rank']} | "
            f"`{it['root_arabic']}` | `{it['root_latin']}` | **{it['frequency']}** | {it['unique_ayahs']} | "
            f"{it['sample_ayah']} | {desc} | {badge} |"
        )
    md_lines.append("")

    md_path = os.path.join(DATA_DIR, 'ETAP_3V_KAVRAM.md')
    with open(md_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(md_lines))

    print(
        f"Etap 3V JSON üretildi: {json_path} "
        f"({locked_cnt}/{len(items)} mühürlü | Güncel: %{pct_now_str} -> Hedef 1350 kök: %{pct_target_str})"
    )
    print(f"Etap 3V Markdown üretildi: {md_path}")


if __name__ == '__main__':
    generate_etap_3v()
