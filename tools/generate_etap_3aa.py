# -*- coding: utf-8 -*-
"""
Etap 3AA Kilit Kavramlar (3 Yeni Sure %100 Tam Kilidi [20 Tâhâ -> 109., 22 Hac -> 110., 12 Yûsuf -> 111. Tam Sure!] +
Sure 5 Mâide İlk 11 Kökü — 50 Kök -> TARİHÎ 1.600 KİLOMETRE TAŞI!)
Tabula Rasa Mesânî Çözümleme Sistemi (v3.0)

1.550 mühürlü kökten sonra (%99,78 köklü / %99,86 tüm kelime kapsamı, 108 tam sure),
Sure 20 (`Tâhâ` son 4 kök — 109. Tam Sure!), Sure 22 (`Hac` 17 kök — 110. Tam Sure!) ve
Sure 12 (`Yûsuf` 18 kök — 111. Tam Sure!) surelerini %100 kilitleyen 39 kök ile Sure 5 (`Mâide`) ilk 11 kökünü indeksler;
sözlüğü tarihî 1.600 kilitli kök eşiğine ve 111 tam kilitli sureye ulaştırır.
"""

import json
import os
import re
import sys
from collections import Counter, defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_kavramlar import ROOT_CONFIG
from quran_analyzer import DATA_DIR, to_arabic_root, to_latin_root

ETAP_3AA_ROOTS_SPEC = [
    # Kategori 1: Sure 20 (Tâhâ) Son 4 Kök -> %100 (109. Tam Sure!)
    ('wny', 'Sure 20 Tâhâ Kilidi (2/2)', 'Tenyâ (1/1: gevşeklik, yılgınlık ve ağırlaşma göstermeden hatırlamayı sürdürmek — 20:42)'),
    ('xlE', 'Sure 20 Tâhâ Kilidi (2/2)', 'Fahla\' (1/1: arınmış vadide ayaktaki sandaletleri çıkarıp sıyırmak — 20:12)'),
    ('zhr', 'Sure 20 Tâhâ Kilidi (2/2)', 'Zehrate (1/1: geçici dünya yaşamının parlayıp solan çiçeksi albenisi/süsü — 20:131)'),
    ('zrq', 'Sure 20 Tâhâ Kilidi (2/2)', 'Zurkan (1/1: dehşet ve susuzluktan gözleri göğermiş/donuklaşmış hâlde — Sure 20 Tâhâ %100 / 109. Tam Sure!)'),

    # Kategori 2: Sure 22 (Hac) %100 Tam Kilidi (17 Kök -> 110. Tam Sure!)
    ('$yd', 'Sure 22 Hac Kilidi', 'Müşeyyede ve Meşîd (2/2: harçla yükseltilip sıvanmış sağlam ve görkemli burç/köşk — 4:78, 22:45)'),
    ('*bb', 'Sure 22 Hac Kilidi', 'Zübâb (2/2: yaratılamayan ve kaptığını geri alamayacakları sıradan bir sinek — 22:73 [2x])'),
    ('Etq', 'Sure 22 Hac Kilidi', 'El-Beyti\'l-Atîk (2/2: zorbaların mülkiyetinden özgür ve köklü/kadim Ev — 22:29, 22:33)'),
    ('*hl', 'Sure 22 Hac Kilidi', 'Tezhelu (1/1: büyük sarsıntı dehşetinden emziren annenin bile yavrusunu unutması — 22:2)'),
    ('Dmr', 'Sure 22 Hac Kilidi', 'Dâmir (1/1: uzun yoldan gelerek karnı çekilip incelmiş dayanıklı binek devesi — 22:27)'),
    ('ETf', 'Sure 22 Hac Kilidi', 'Sâniye Itfihî (1/1: kibirle yanını/boynunu büküp gerçeğe sırt çevirmek — 22:9)'),
    ('Emq', 'Sure 22 Hac Kilidi', 'Amîk (1/1: uzak diyarlardan uzanan derin ve uzak vadi geçitleri — 22:27)'),
    ('SmE', 'Sure 22 Hac Kilidi', 'Savâmi\' (1/1: tepesi sivri ve korunaklı çekilme/anma kuleleri ve manastırlar — 22:40)'),
    ('bAr', 'Sure 22 Hac Kilidi', 'Bi\'rin Mu\'attaletin (1/1: suyu çekilip sahipsiz bırakılmış metruk kuyu — 22:45)'),
    ('hdm', 'Sure 22 Hac Kilidi', 'Le-Huddimet (1/1: savunma dengesi olmasa yerle bir edilip yıkılacak yapılar — 22:40)'),
    ('hmd', 'Sure 22 Hac Kilidi', 'Hâmideten (1/1: yağmur öncesi ölü, kupkuru ve cansız duran toprak — 22:5)'),
    ('mjs', 'Sure 22 Hac Kilidi', 'El-Mecûs (1/1: tarihsel Mecûsî topluluğu — 22:17)'),
    ('qmE', 'Sure 22 Hac Kilidi', 'Mekâmi\'u (1/1: baş eğdirip sindiren demir tokmaklar/çengeller — 22:21)'),
    ('sTw', 'Sure 22 Hac Kilidi', 'Yestûne (1/1: ayetleri okuyanların üzerine zorbalıkla çullanmaya yeltenmek — 22:72)'),
    ('slb', 'Sure 22 Hac Kilidi', 'Yeslübhum (1/1: sineğin bile onlardan bir şeyi hızla kapıp götürmesi — 22:73)'),
    ('tfv', 'Sure 22 Hac Kilidi', 'Tefesehum (1/1: yolculuk ve adanma sürecinde biriken bakımsızlığı/kirleri gidermek — 22:29)'),
    ('wjb', 'Sure 22 Hac Kilidi', 'Vecebet Cünûbuhâ (1/1: kesilen büyükbaşların yanlarının yere düşüp hareketsizleşmesi — Sure 22 Hac %100 / 110. Tam Sure!)'),

    # Kategori 3: Sure 12 (Yûsuf) %100 Tam Kilidi (18 Kök -> 111. Tam Sure!)
    ('Ejf', 'Sure 12 Yûsuf Kilidi', 'İcâf (2/2: kuraklık yıllarını simgeleyen yedi cılız ve sıska inek — 12:43, 12:46)'),
    ('Hw$', 'Sure 12 Yûsuf Kilidi', 'Hâşe Lillâh (2/2: kusurdan uzak ve arınmış tutma ünlemi — 12:31, 12:51)'),
    ('bEr', 'Sure 12 Yûsuf Kilidi', 'Ba\'îr (2/2: bir yük devesinin taşıyacağı tahıl yükü ölçüsü — 12:65, 12:72)'),
    ('jbb', 'Sure 12 Yûsuf Kilidi', 'El-Cubb (2/2: Yûsuf\'un bırakıldığı derin ve karanlık kuyu çukuru — 12:10, 12:15)'),
    ('$gf', 'Sure 12 Yûsuf Kilidi', 'Şeğafehâ Hubben (1/1: sevginin kalbin iç zarına işleyip sarması — 12:30)'),
    ('HSHS', 'Sure 12 Yûsuf Kilidi', 'Hashasa\'l-Hakk (1/1: gizlenen gerçeğin bütün çıplaklığıyla ortaya çıkması — 12:51)'),
    ('SwE', 'Sure 12 Yûsuf Kilidi', 'Suvâ\'a\'l-Melik (1/1: hükümdarın tahıl ölçeği / su tası — 12:72)'),
    ('TrH', 'Sure 12 Yûsuf Kilidi', 'İtrahûhu (1/1: birini uzak bir diyara atıp başından savmak — 12:9)'),
    ('drhm', 'Sure 12 Yûsuf Kilidi', 'Derâhime (1/1: sayılı birkaç gümüş sikke / düşük satış bedeli — 12:20)'),
    ('fnd', 'Sure 12 Yûsuf Kilidi', 'Tüfennidûn (1/1: yaşlılıkla bunayıp akıl zayıflığına düşmekle suçlamak — 12:94)'),
    ('ftA', 'Sure 12 Yûsuf Kilidi', 'Tefteü (1/1: sürekli anıp bir an bile bırakmamak — 12:85)'),
    ('glq', 'Sure 12 Yûsuf Kilidi', 'Ğallakati\'l-Ebvâb (1/1: kapıları tek tek sıkıca kilitleyip kapatmak — 12:23)'),
    ('hyt', 'Sure 12 Yûsuf Kilidi', 'Heyte Leke (1/1: doğrudan çağrı ve yöneltme ünlemi "haydi beri gel" — 12:23)'),
    ('myr', 'Sure 12 Yûsuf Kilidi', 'Nemîru Ehlenâ (1/1: aile için uzak diyardan zahire ve erzak tedarik etmek — 12:65)'),
    ('rtE', 'Sure 12 Yûsuf Kilidi', 'Yerta\' (1/1: kırda bolluk ve ferahlık içinde yiyip içip neşelenmek — 12:12)'),
    ('vrb', 'Sure 12 Yûsuf Kilidi', 'Lâ Tesrîbe (1/1: geçmiş hataları yüze vurup azarlama ve kınama — 12:92)'),
    ('xbz', 'Sure 12 Yûsuf Kilidi', 'Hubzen (1/1: başının üzerinde taşınan pişmiş ekmek — 12:36)'),
    ('zhd', 'Sure 12 Yûsuf Kilidi', 'Ez-Zâhidîn (1/1: gerçek değerini bilmeyip azımsayarak gözden çıkaranlar — Sure 12 Yûsuf %100 / 111. Tam Sure!)'),

    # Kategori 4: Sure 5 (Mâide) İlk 11 Kökü -> TARİHÎ 1.600. KÖK!
    ('glw', 'Sure 5 Mâide Kilidi (1/2)', 'Lâ Tağlû (2/2: ölçüyü ve sınırı aşıp aşırıya kaçmak — 4:171, 5:77)'),
    ('gwT', 'Sure 5 Mâide Kilidi (1/2)', 'El-Ğâit (2/2: çukur/alçak tuvalet yerinden doğal ihtiyaç giderip gelmek — 4:43, 5:6)'),
    ('jnf', 'Sure 5 Mâide Kilidi (1/2)', 'Cenef ve Mütecânif (2/2: adalet ve doğruluk ekseninden yanlıca sapıp eğilmek — 2:182, 5:3)'),
    ('xdn', 'Sure 5 Mâide Kilidi (1/2)', 'Ehdân (2/2: evlilik bağı olmaksızın gizli dost/sevgili edinmek — 4:25, 5:5)'),
    ('zlm', 'Sure 5 Mâide Kilidi (1/2)', 'El-Ezlâm (2/2: tüysüz fal ve kura oklarıyla gelecek/kısmet aramak — 5:3, 5:90)'),
    ('*kw', 'Sure 5 Mâide Kilidi (1/2)', 'Zekkeytüm (1/1: canı çıkmadan yetişip usulünce keserek arındırmak — 5:3)'),
    ('bHv', 'Sure 5 Mâide Kilidi (1/2)', 'Yebhasu (1/1: karganın yeri eşeleyip kazarak ceset örtmeyi göstermesi — 5:31)'),
    ('nTH', 'Sure 5 Mâide Kilidi (1/2)', 'En-Natîha (1/1: başka bir hayvanın boynuz darbesiyle ölmüş hayvan — 5:3)'),
    ('nfy', 'Sure 5 Mâide Kilidi (1/2)', 'Yünfev (1/1: toplumsal düzeni bozanların bulundukları yerden sürgün edilip uzaklaştırılması — 5:33)'),
    ('nhj', 'Sure 5 Mâide Kilidi (1/2)', 'Minhâcen (1/1: her topluluğa çizilen açık, işlek ve belirgin yol — 5:48)'),
    ('qss', 'Sure 5 Mâide Kilidi (1/2)', 'Kıssîsîn (1/1: bilgi ve sorumlulukla öne çıkan bilge önderler/keşiş büyükleri — 5:82 — TARİHÎ 1.600. KÖK!)'),
]


def generate_etap_3aa():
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
    for etap_rank, (bw, category, rationale) in enumerate(ETAP_3AA_ROOTS_SPEC, 1):
        if bw in seen_bw:
            raise ValueError(f"ETAP_3AA_ROOTS_SPEC içinde mükerrer kök: {bw}")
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
            'etap_3aa_rank': etap_rank,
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
        'package': 'Faz 1 - Etap 3AA (3 Yeni Tam Sure Kilidi [20 Tâhâ -> 109., 22 Hac -> 110., 12 Yûsuf -> 111. Tam Sure!] + Sure 5 İlk 11 Kök — TARİHÎ 1.600 KÖK!)',
        'target_count': len(items),
        'locked_count': locked_cnt,
        'total_tokens_in_package': total_tokens,
        'total_corpus_tokens': total_corpus_tokens,
        'current_coverage_pct': round(current_cov_pct, 2),
        'target_coverage_pct': round(target_cov_pct, 2),
        'etap_3aa_roots': items,
    }
    json_path = os.path.join(DATA_DIR, 'etap_3aa_key_roots.json')
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(out_json, f, ensure_ascii=False, indent=2)

    pct_now_str = f"{current_cov_pct:.2f}".replace('.', ',')
    pct_target_str = f"{target_cov_pct:.2f}".replace('.', ',')
    md_lines = [
        "# ETAP 3AA: 3 YENİ TAM SURE KİLİDİ (20, 22, 12 -> 111 SURE!) + SURE 5 İLK 11 KÖK — TARİHÎ 1.600 KÖK!",
        "## Tabula Rasa Mesânî Çözümleme Sistemi (v3.0 — Faz 1 1.600 Kök & 111 Tam Sure!)",
        "",
        "> [!IMPORTANT]",
        f"> **HEDEF KAPSAM:** 1.550 mühürlü kökten (`%99,78`) sonra, `3` yeni sureyi `%100` kilitleyen `39` kök (`20 Tâhâ` [109. Tam Sure!], `22 Hac` [110. Tam Sure!], `12 Yûsuf` [111. Tam Sure!]) ile Sure 5 (`Mâide`) ilk `11` kökü olmak üzere **50 kök** (`{total_tokens}` geçiş) mühürlenerek toplam sözlük **1.600 kilitli köke (`%{pct_target_str}` kümülatif köklü kapsam)** ulaştırılır.",
        f"> **Etap 3AA İçinde Şu Ana Kadar Mühürlenen:** {locked_cnt} / {len(items)} Kök (Toplam Mühürlü: {len(locked_roots)} Kök | Güncel Kapsam: %{pct_now_str})",
        "",
        "| Etap Sıra | Kategori | Genel Sıra | Kök (Arapça) | Kök (Latin) | Geçiş | Ayet | Örnek | Stratejik Önemi / Kavram Durumu | Durum |",
        "| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: |",
    ]
    for it in items:
        badge = "✅ **MÜHÜRLÜ**" if it['is_locked'] else "⏳ *Bekliyor*"
        desc = it['concept_label'] if it['is_locked'] else it['rationale']
        md_lines.append(
            f"| {it['etap_3aa_rank']} | {it['category']} | {it['global_rank']} | "
            f"`{it['root_arabic']}` | `{it['root_latin']}` | **{it['frequency']}** | {it['unique_ayahs']} | "
            f"{it['sample_ayah']} | {desc} | {badge} |"
        )
    md_lines.append("")

    md_path = os.path.join(DATA_DIR, 'ETAP_3AA_KAVRAM.md')
    with open(md_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(md_lines))

    print(
        f"Etap 3AA JSON üretildi: {json_path} "
        f"({locked_cnt}/{len(items)} mühürlü | Güncel: %{pct_now_str} -> Hedef 1600 kök: %{pct_target_str})"
    )
    print(f"Etap 3AA Markdown üretildi: {md_path}")


if __name__ == '__main__':
    generate_etap_3aa()
