# -*- coding: utf-8 -*-
"""
Etap 3T Kilit Kavramlar (7 Yeni Sure %100 Tam Kilidi [41, 50, 34, 48, 14, 33, 51 -> 82 Tam Sure!] +
3 Çekirdek 3-Geçişli Kök [Sure 68 & 36 Kilidine Hazırlık] — 50 Kök -> 1.250 Kilitli Kök!)
Tabula Rasa Mesânî Çözümleme Sistemi (v3.0)

1.200 mühürlü kökten sonra (%98,68 köklü / %99,15 tüm kelime kapsamı, ≥4 açık kök = 0, 75 tam sure),
Sure 41 (`Fussilet`), Sure 50 (`Kâf`), Sure 34 (`Sebe`), Sure 48 (`Fetih`), Sure 14 (`İbrâhîm`),
Sure 33 (`Ahzâb`) ve Sure 51 (`Zâriyât`) surelerini %100 kilitleyen 47 kök ile
Sure 68 (`Kalem`) ve Sure 36 (`Yâsîn`) kilitlerini hazırlayan 3 çekirdek 3-geçişli kökü indeksler;
sözlüğü 1.250 kilitli kök eşiğine ve 82 tam kilitli sureye ulaştırır.
"""

import json
import os
import re
import sys
from collections import Counter, defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_kavramlar import ROOT_CONFIG
from quran_analyzer import DATA_DIR, to_arabic_root, to_latin_root

ETAP_3T_ROOTS_SPEC = [
    # Kategori 1: Sure 41 (Fussilet) %100 Tam Kilidi (3 Kök -> 76. Tam Sure!)
    ('kmm', 'Sure 41 Fussilet Kilidi', 'Ekmâm (2/2: hurma salkımını ve meyve tomurcuğunu saran koruyucu kılıf/zarf)'),
    ('nHs', 'Sure 41 Fussilet Kilidi', 'Nahs, Nahisât ve Nühâs (3/3: uğursuz kasvet rüzgarı günleri ve dumansız eriyik bakır/alev)'),
    ('qwt', 'Sure 41 Fussilet Kilidi', 'Akvât ve Mukît (2/2: canlılığı ayakta tutan ölçülü temel azık ve rızık koruyucusu — Sure 41 %100!)'),

    # Kategori 2: Sure 50 (Kâf) %100 Tam Kilidi (6 Kök -> 77. Tam Sure!)
    ('Hyd', 'Sure 50 Kâf Kilidi', 'Tehîdu (1/1: sarsıcı gerçek karşısında yan çizip kaçmaya kalkışmak)'),
    ('bhj', 'Sure 50 Kâf Kilidi', 'Behîc ve Behce (3/3: bakana ferahlık ve iç açıcı güzellik veren canlı görünüm)'),
    ('bsq', 'Sure 50 Kâf Kilidi', 'Bâsikât (1/1: göğe doğru boylu boyunca dimdik uzanıp yükselen hurmalar)'),
    ('lfZ', 'Sure 50 Kâf Kilidi', 'Yelfızu (1/1: ağızdan dışarı bırakılan her sözün anında kaydedilmesi)'),
    ('nDd', 'Sure 50 Kâf Kilidi', 'Nadîd ve Mendûd (3/3: salkım/sıra halinde düzenli katmanlarla dizilmiş)'),
    ('rss', 'Sure 50 Kâf Kilidi', 'Ress (2/2: suyu çekilmiş veya üstü örülmüş eski kuyu topluluğu — Sure 50 Kâf %100!)'),

    # Kategori 3: Sure 34 (Sebe) %100 Tam Kilidi (7 Kök -> 78. Tam Sure!)
    ('Avl', 'Sure 34 Sebe Kilidi', 'Esl (1/1: derin köklü sert gövdeli çöl/ılgın ağacı — bozulan bahçenin çorak dönüşüm göstergesi)'),
    ('Erm', 'Sure 34 Sebe Kilidi', 'Arim (1/1: bendleri/setleri aşarak tarım vadisini yıkan taşkın sel)'),
    ('jfn', 'Sure 34 Sebe Kilidi', 'Cifân (1/1: büyük konak ve kalabalıkları doyuran dev derin çanaklar)'),
    ('nsA', 'Sure 34 Sebe Kilidi', 'Mense\'ehû ve Nesî\' (2/2: Süleymanın dayandığı asa ve haram ayları keyfi erteleme)'),
    ('nw$', 'Sure 34 Sebe Kilidi', 'Tenâvüş (1/1: çok uzak bir konumdan el uzatıp yakalamaya çabalamak)'),
    ('srd', 'Sure 34 Sebe Kilidi', 'Serd (1/1: zırh halkalarını ölçü ve düzen içinde birbirine örüp bağlamak)'),
    ('xmT', 'Sure 34 Sebe Kilidi', 'Hamt (1/1: verimli bağın kuruyunca dönüştüğü acı ve dikenli çöl çalısı — Sure 34 Sebe %100!)'),

    # Kategori 4: Sure 48 (Fetih) %100 Tam Kilidi (7 Kök -> 79. Tam Sure!)
    ('$TA', 'Sure 48 Fetih Kilidi', 'Şat\'ehû (1/1: ana gövdenin yanından sürgün verip fidanı kalınlaştıran filiz)'),
    ('$gl', 'Sure 48 Fetih Kilidi', 'Şeğaletnâ ve Şuğul (2/2: zihni ve emeği tamamen meşgul edip başka görevden alıkoymak)'),
    ('Azr', 'Sure 48 Fetih Kilidi', 'Ezr ve Âzerehû (2/2: filizi destekleyen sağlam gövde kuşağı ve sırt verip güçlendirmek)'),
    ('Err', 'Sure 48 Fetih Kilidi', 'Ma\'arre (1/1: çatışma halinde bilmeden isabet edebilecek zarar ve vebal)'),
    ('Ezr', 'Sure 48 Fetih Kilidi', 'Tü\'azzirûhu ve Azzerûhu (3/3: elçiyi savunup destekleyerek güç ve onur katmak)'),
    ('Hlq', 'Sure 48 Fetih Kilidi', 'Muhallikîn ve Hâlika (3/3: saçı kökten kazıyıp tıraş etmek ve dibe sürükleyen sıyırıcı)'),
    ('Zfr', 'Sure 48 Fetih Kilidi', 'Ezfere ve Zufur (2/2: tırnak/pençe ve hasma karşı zafer kazandırmak — Sure 48 Fetih %100!)'),

    # Kategori 5: Sure 14 (İbrâhîm) %100 Tam Kilidi (8 Kök -> 80. Tam Sure!)
    ('$xS', 'Sure 14 İbrâhîm Kilidi', 'Teşhasu ve Şâhısa (2/2: dehşetten göz kapaklarının kırpılmadan fal taşı gibi donup açılması)'),
    ('Sfd', 'Sure 14 İbrâhîm Kilidi', 'Esfâd (2/2: kolları ve gövdeyi sımsıkı bağlayan zincir ve bukağılar)'),
    ('frE', 'Sure 14 İbrâhîm Kilidi', 'Fer\'uhâ (1/1: sağlam kök üzerinde göğe doğru uzayıp serpilen yüksek dallar)'),
    ('jrE', 'Sure 14 İbrâhîm Kilidi', 'Yetecerra\'uhû (1/1: tiksinip yutamadığı halde boğazından zorla yudum yudum içmeye çalışmak)'),
    ('jvv', 'Sure 14 İbrâhîm Kilidi', 'Üctüsset (1/1: kökleri sarsılıp toprak üstünden bütünüyle sökülüp atılmak)'),
    ('qnE', 'Sure 14 İbrâhîm Kilidi', 'Mukni\'î ve Kâni\' (2/2: başını korkuyla dikip gözünü kaçıramamak ve el açıp isteyen muhtaç)'),
    ('rmd', 'Sure 14 İbrâhîm Kilidi', 'Remâd (1/1: fırtınada savrulup hiçbir tutar yanı kalmayan sönmüş ince kül)'),
    ('srbl', 'Sure 14 İbrâhîm Kilidi', 'Serâbîl (3/2: sıcak-soğuktan ve savaştan koruyan elbise/zırh ve katrandan gömlek — Sure 14 İbrâhîm %100!)'),

    # Kategori 6: Sure 33 (Ahzâb) %100 Tam Kilidi (8 Kök -> 81. Tam Sure!)
    ('Ewq', 'Sure 33 Ahzâb Kilidi', 'Mu\'avvikîn (1/1: topluluğu oyalayıp caydırarak görevden alıkoyan engelleyiciler)'),
    ('SyS', 'Sure 33 Ahzâb Kilidi', 'Sayâsîhim (1/1: düşman kuşatmasına karşı sığınılan sarp kale ve hisarlar)'),
    ('grw', 'Sure 33 Ahzâb Kilidi', 'Nuğriyenneke ve Eğreynâ (2/2: fitneciye karşı harekete geçirip birbirine/üzerine musallat kılmak)'),
    ('jwf', 'Sure 33 Ahzâb Kilidi', 'Cevf (1/1: bir insanın göğüs boşluğunda yalnızca tek yönlü kalp taşıyan iç derinliği)'),
    ('nHb', 'Sure 33 Ahzâb Kilidi', 'Nahbehû (1/1: verdiği sadakat sözünü/ömrünü sonuna kadar onurla yerine getirmek)'),
    ('slq', 'Sure 33 Ahzâb Kilidi', 'Selekûküm (1/1: korku geçince keskin dilleriyle iğneleyip acımasızca saldırmak)'),
    ('wTr', 'Sure 33 Ahzâb Kilidi', 'Vatar ve Vataran (2/2: hukuki/insani zorunlu bağ ve iş gereğinin sonuçlanıp bitmesi)'),
    ('xDE', 'Sure 33 Ahzâb Kilidi', 'Tahda\'ne ve Hâdi\'în (2/2: konuşma tonunu gevşetip kırmak ve alçalıp boyun bükmek — Sure 33 Ahzâb %100!)'),

    # Kategori 7: Sure 51 (Zâriyât) %100 Tam Kilidi (8 Kök -> 82. Tam Sure!)
    ('*rw', 'Sure 51 Zâriyât Kilidi', 'Zâriyât, Tezrûhü ve Zerven (3/2: rüzgarların toprağı ve samanı havaya kaldırıp savurması)'),
    ('Hbk', 'Sure 51 Zâriyât Kilidi', 'Hubük (1/1: göğün yörüngeler halinde sıkıca örülüp dokunmuş muazzam ağı)'),
    ('Skk', 'Sure 51 Zâriyât Kilidi', 'Sakket (1/1: hayret ve şaşkınlıkla elini kendi yüzüne/alnına çarpmak)'),
    ('hjE', 'Sure 51 Zâriyât Kilidi', 'Yehce\'ûn (1/1: gecenin ancak az bir kısmında uyuyup dinlenmeye çekilmek)'),
    ('mtn', 'Sure 51 Zâriyât Kilidi', 'Metîn (3/3: hiç çözülmeyen sarsılmaz kuvvet ve sapasağlam dayanıklılık)'),
    ('rmm', 'Sure 51 Zâriyât Kilidi', 'Ramîm (2/2: yıllar içinde çürüyüp dağılarak toz haline gelmiş kuru kemik)'),
    ('rwg', 'Sure 51 Zâriyât Kilidi', 'Râğa ve Ferâğa (3/3: fark ettirmeden gizlice ve hızla bir tarafa meyledip yönelmek)'),
    ('wjs', 'Sure 51 Zâriyât Kilidi', 'Evcese (3/3: dışarı sızdırmadan kendi içinde ani bir ürperti ve korku hissetmek — Sure 51 Zâriyât %100!)'),

    # Kategori 8: 3-Geçişli Yakın Sure Çekirdekleri (3 Kök -> 1.250 Kök!)
    ('Srm', '3-Geçiş Yakın Sure', 'Sarama ve Sârimîn (3/3: hurmayı/mahsulü kökünden biçip kesmek ve gece yarısı kesip toplamak — Sure 68 Kalem!)'),
    ('xft', '3-Geçiş Yakın Sure', 'Tuhâfit ve Yetehâfetûn (3/3: ses tonunu iyice kısıp duyulmaz fısıltıyla konuşmak — Sure 68 Kalem!)'),
    ('$Hn', '3-Geçiş Yakın Sure', 'Meşhûn (3/3: baştan sona yolcu ve yükle tıka basa doldurulup yüklenmiş gemi — 1.250. KÖK!)'),
]


def generate_etap_3t():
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
    for etap_rank, (bw, category, rationale) in enumerate(ETAP_3T_ROOTS_SPEC, 1):
        if bw in seen_bw:
            raise ValueError(f"ETAP_3T_ROOTS_SPEC içinde mükerrer kök: {bw}")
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
            'etap_3t_rank': etap_rank,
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
        'package': 'Faz 1 - Etap 3T (7 Yeni Tam Sure Kilidi [41, 50, 34, 48, 14, 33, 51 -> 82 Tam Sure!] + 3 Çekirdek 3-Geçişli Kök — 1.250 Kök!)',
        'target_count': len(items),
        'locked_count': locked_cnt,
        'total_tokens_in_package': total_tokens,
        'total_corpus_tokens': total_corpus_tokens,
        'current_coverage_pct': round(current_cov_pct, 2),
        'target_coverage_pct': round(target_cov_pct, 2),
        'etap_3t_roots': items,
    }
    json_path = os.path.join(DATA_DIR, 'etap_3t_key_roots.json')
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(out_json, f, ensure_ascii=False, indent=2)

    pct_now_str = f"{current_cov_pct:.2f}".replace('.', ',')
    pct_target_str = f"{target_cov_pct:.2f}".replace('.', ',')
    md_lines = [
        "# ETAP 3T: 7 YENİ TAM SURE KİLİDİ (41, 50, 34, 48, 14, 33, 51) + 3 ÇEKİRDEK KÖK — 1.250 KÖK!",
        "## Tabula Rasa Mesânî Çözümleme Sistemi (v3.0 — Faz 1 1.250 Kök Hedefi & 82 Tam Kilitli Sure!)",
        "",
        "> [!IMPORTANT]",
        f"> **HEDEF KAPSAM:** 1.200 mühürlü kökten (`%98,68`) sonra, `7` yeni sureyi `%100` kilitleyen `47` kök (`41 Fussilet`, `50 Kâf`, `34 Sebe`, `48 Fetih`, `14 İbrâhîm`, `33 Ahzâb`, `51 Zâriyât` → toplam `82` tam kilitli sûre!) ve `3` çekirdek `3`-geçişli kök (`ص-ر-م`, `خ-ف-ت`, `ش-ح-ن`) olmak üzere **50 kök** (`{total_tokens}` geçiş) mühürlenerek toplam sözlük **1.250 kilitli köke (`%{pct_target_str}` kümülatif köklü kapsam)** ulaştırılır.",
        f"> **Etap 3T İçinde Şu Ana Kadar Mühürlenen:** {locked_cnt} / {len(items)} Kök (Toplam Mühürlü: {len(locked_roots)} Kök | Güncel Kapsam: %{pct_now_str})",
        "",
        "| Etap Sıra | Kategori | Genel Sıra | Kök (Arapça) | Kök (Latin) | Geçiş | Ayet | Örnek | Stratejik Önemi / Kavram Durumu | Durum |",
        "| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: |",
    ]
    for it in items:
        badge = "✅ **MÜHÜRLÜ**" if it['is_locked'] else "⏳ *Bekliyor*"
        desc = it['concept_label'] if it['is_locked'] else it['rationale']
        md_lines.append(
            f"| {it['etap_3t_rank']} | {it['category']} | {it['global_rank']} | "
            f"`{it['root_arabic']}` | `{it['root_latin']}` | **{it['frequency']}** | {it['unique_ayahs']} | "
            f"{it['sample_ayah']} | {desc} | {badge} |"
        )
    md_lines.append("")

    md_path = os.path.join(DATA_DIR, 'ETAP_3T_KAVRAM.md')
    with open(md_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(md_lines))

    print(
        f"Etap 3T JSON üretildi: {json_path} "
        f"({locked_cnt}/{len(items)} mühürlü | Güncel: %{pct_now_str} -> Hedef 1250 kök: %{pct_target_str})"
    )
    print(f"Etap 3T Markdown üretildi: {md_path}")


if __name__ == '__main__':
    generate_etap_3t()
