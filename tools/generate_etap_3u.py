# -*- coding: utf-8 -*-
"""
Etap 3U Kilit Kavramlar (6 Yeni Sure %100 Tam Kilidi [68, 36, 27, 23, 24, 54 -> 88 Tam Sure!] +
4 Çekirdek 3-Geçişli Kök [ح-ر-ض, ز-ف-ر, ف-ت-ل, ق-ر-د] — 50 Kök -> 1.300 Kilitli Kök!)
Tabula Rasa Mesânî Çözümleme Sistemi (v3.0)

1.250 mühürlü kökten sonra (%98,87 köklü / %99,27 tüm kelime kapsamı, ≥4 açık kök = 0, 82 tam sure),
Sure 68 (`Kalem`), Sure 36 (`Yâsîn`), Sure 27 (`Neml`), Sure 23 (`Mü'minûn`), Sure 24 (`Nûr`) ve
Sure 54 (`Kamer`) surelerini %100 kilitleyen 46 kök ile 4 adet 3-geçişli çekirdek kökü indeksler;
sözlüğü 1.300 kilitli kök eşiğine ve 88 tam kilitli sureye ulaştırır.
"""

import json
import os
import re
import sys
from collections import Counter, defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_kavramlar import ROOT_CONFIG
from quran_analyzer import DATA_DIR, to_arabic_root, to_latin_root

ETAP_3U_ROOTS_SPEC = [
    # Kategori 1: Sure 68 (Kalem) %100 Tam Kilidi (5 Kök -> 83. Tam Sure!)
    ('Hrd', 'Sure 68 Kalem Kilidi', 'Hard (1/1: yoksulları engellemeye azimle yönelip güç yetirdiklerini sanma — 68:25)'),
    ('nmm', 'Sure 68 Kalem Kilidi', 'Nemîm (1/1: insanlar arasına kin sokmak için gizlice laf ve söz taşıma — 68:11)'),
    ('xrTm', 'Sure 68 Kalem Kilidi', 'Hurtûm (1/1: kibirle yukarı dikilmiş buruna silinmez damga vurulması — 68:16)'),
    ('zlq', 'Sure 68 Kalem Kilidi', 'Zelek ve Leyüzlikûneke (2/2: ayağın tutunamadığı kaygan zemin ve öfkeli bakışla devirmeye yeltenme)'),
    ('znm', 'Sure 68 Kalem Kilidi', 'Zenîm (1/1: kötü karaktere sonradan eklemlenmiş damgalı soysuzluk — Sure 68 Kalem %100!)'),

    # Kategori 2: Sure 36 (Yâsîn) %100 Tam Kilidi (6 Kök -> 84. Tam Sure!)
    ('*qn', 'Sure 36 Yâsîn Kilidi', 'Ezkân (3/3: saygıyla yere kapanılan yahut boyundurukla yukarı kenetlenen çeneler — 17:107, 17:109, 36:8)'),
    ('Erjn', 'Sure 36 Yâsîn Kilidi', 'Urcûn (1/1: evreler sonunda eski, eğilmiş ince hurma dalı çöpüne dönen hilal — 36:39)'),
    ('msx', 'Sure 36 Yâsîn Kilidi', 'Mesahnâhüm (1/1: biçimini oldukları yerde bozup dondurarak hareketsiz bırakmak — 36:67)'),
    ('qmH', 'Sure 36 Yâsîn Kilidi', 'Mukmahûn (1/1: boyun demiriyle çeneleri yukarı itilip gözleri kapanmış başı kalkıklar — 36:8)'),
    ('rqd', 'Sure 36 Yâsîn Kilidi', 'Rükûd ve Merkad (2/2: uzun süreli hareketsiz derin yatış ve kalkılan uyku/yatış yeri — 18:18, 36:52)'),
    ('xmd', 'Sure 36 Yâsîn Kilidi', 'Hâmidîn / Hâmidûn (2/2: alevi ve gürültüsü birden söndürülüp sükûnete gömülmek — Sure 36 Yâsîn %100!)'),

    # Kategori 3: Sure 27 (Neml) %100 Tam Kilidi (8 Kök -> 85. Tam Sure!)
    ('Efr', 'Sure 27 Neml Kilidi', 'İfrît (1/1: iş bitirmede sıradan sınırları aşan atik ve gözüpek güç — 27:39)'),
    ('bsm', 'Sure 27 Neml Kilidi', 'Tebesseme (1/1: neşeyle gülümseyip ön dişlerini göstererek şükre dönmek — 27:19)'),
    ('fqd', 'Sure 27 Neml Kilidi', 'Tefkidûn ve Tefakkade (3/3: eksiği arayıp yoklama yapmak ve yitirileni sormak — 12:71-72, 27:20)'),
    ('hdhd', 'Sure 27 Neml Kilidi', 'Hüdhüd (1/1: Sebe ülkesinden istihbarat getiren ibibik / hüdhüd kuşu — 27:20)'),
    ('rdf', 'Sure 27 Neml Kilidi', 'Mürdifîn, Redife ve Râdife (3/3: hiç ara vermeden hemen sırtından yetişip takip etmek — 8:9, 27:72, 79:7)'),
    ('rhT', 'Sure 27 Neml Kilidi', 'Reht (3/3: yakın çevre çetesi veya insanı koruyan kabile topluluğu — 11:91-92, 27:48)'),
    ('tqn', 'Sure 27 Neml Kilidi', 'Etkane (1/1: her varlığı şaşmaz iç ölçü ve ustalıkla sapasağlam kurmak — 27:88)'),
    ('xbA', 'Sure 27 Neml Kilidi', 'El-Hab\' (1/1: yerin ve göğün katmanlarında gizli saklı bekleyen varlık/nimetler — Sure 27 Neml %100!)'),

    # Kategori 4: Sure 23 (Mü'minûn) %100 Tam Kilidi (9 Kök -> 86. Tam Sure!)
    ('Ebv', 'Sure 23 Mü\'minûn Kilidi', 'Abes ve Ta\'besûn (2/2: amaçsız ve hedefsiz boş oyunla oyalanıp anlamsız iş kurmak — 23:115, 26:128)'),
    ('Sbg', 'Sure 23 Mü\'minûn Kilidi', 'Sıbğa ve Sıbğ (3/2: fıtri öz rengi / boyası ve yiyeceği lezzetlendiren zeytinyağlı katık — 2:138, 23:20)'),
    ('jAr', 'Sure 23 Mü\'minûn Kilidi', 'Tec\'erûn (3/3: dara düşünce yüksek sesle feryat edip imdat yakarışına başlamak — 16:53, 23:64-65)'),
    ('klH', 'Sure 23 Mü\'minûn Kilidi', 'Kâlihûn (1/1: yakıcı ateş altında dudakları büzülüp dişleri sırıtarak yüzleri kasılmışlar — 23:104)'),
    ('kyn', 'Sure 23 Mü\'minûn Kilidi', 'İstekânû (2/2: baskı veya sınav altında direnci kırılıp ezilerek sinmek — 3:146, 23:76)'),
    ('lfH', 'Sure 23 Mü\'minûn Kilidi', 'Telfahu (1/1: yakıcı alevin yüzün derisini doğrudan yalayıp kavurması — 23:104)'),
    ('mDg', 'Sure 23 Mü\'minûn Kilidi', 'Mudğa (3/2: embriyonun çiğnenmiş et parçası görünümlü şekillenme evresi — 22:5, 23:14 [2x])'),
    ('nkS', 'Sure 23 Mü\'minûn Kilidi', 'Nekasa ve Tenkisûn (2/2: yüzleşmeden korkarak ökçeleri üzerinde hızla gerisin geri dönmek — 8:48, 23:66)'),
    ('nsb', 'Sure 23 Mü\'minûn Kilidi', 'Neseb ve Ensâb (3/3: birbirine bağlanan kan soyları ve kopan yakınlık bağları — Sure 23 Mü\'minûn %100!)'),

    # Kategori 5: Sure 24 (Nûr) %100 Tam Kilidi (9 Kök -> 87. Tam Sure!)
    ('*En', 'Sure 24 Nûr Kilidi', 'Müz\'inîn (1/1: çıkar kendi lehine olduğunda boyun eğmiş itaatkâr görüntüsüyle koşmak — 24:49)'),
    ('Amw', 'Sure 24 Nûr Kilidi', 'Eme ve İmâ\' (2/2: özgürleştirilip evlendirilmeye layık inançlı cariye ve kadın emekçiler — 2:221, 24:32)'),
    ('Arb', 'Sure 24 Nûr Kilidi', 'Me\'ârib ve İrbe (2/2: çeşitli pratik ihtiyaçlar ve kadına yönelik cinsel arzu/ilgi — 20:18, 24:31)'),
    ('Aym', 'Sure 24 Nûr Kilidi', 'Eyâmâ (1/1: evli olmayan bekâr erkek ve kadınların evlendirilme sorumluluğu — 24:32)'),
    ('Hyf', 'Sure 24 Nûr Kilidi', 'Yahîfe (1/1: adaletten yana eğilip haksızlık ve tarafgirlik etme kuşkusu — 24:50)'),
    ('lw*', 'Sure 24 Nûr Kilidi', 'Livâzen (1/1: birbirini siper edip gölgeye sığınarak topluluktan gizlice sıvışmak — 24:63)'),
    ('qwE', 'Sure 24 Nûr Kilidi', 'Kâ\' ve Kî\'a (2/2: üzerinde su tutmayan çıplak ve dümdüz çöl düzlüğü — 20:106, 24:39)'),
    ('zjj', 'Sure 24 Nûr Kilidi', 'Zücâce (2/1: kandil alevini koruyup parlayan inci yıldıza çeviren şeffaf cam fanus — 24:35 [2x])'),
    ('zjw', 'Sure 24 Nûr Kilidi', 'Yüzcî ve Müzcât (3/3: bulutları ve gemileri ağır ağır akıntıyla sürmek ve değersiz az sermaye — Sure 24 Nûr %100!)'),

    # Kategori 6: Sure 54 (Kamer) %100 Tam Kilidi (9 Kök -> 88. Tam Sure!)
    ('A$r', 'Sure 54 Kamer Kilidi', 'Eşir (2/2: kendini beğenmiş, şımarık ve küstahça taşkınlık eden — 54:25-26)'),
    ('HZr', 'Sure 54 Kamer Kilidi', 'Mahzûr ve Muhtezır (2/2: kısıtlanıp engellenen bağış ile ağıl çitçisinin kuru çöp yığını — 17:20, 54:31)'),
    ('dhy', 'Sure 54 Kamer Kilidi', 'Edhâ (1/1: saatin getireceği çok daha sarsıcı, altüst edici ve çetin felaket — 54:46)'),
    ('dsr', 'Sure 54 Kamer Kilidi', 'Düsr (1/1: Nuh gemisinin kalın tahtalarını birbirine kenetleyen çivi ve lif bağları — 54:13)'),
    ('h$m', 'Sure 54 Kamer Kilidi', 'Heşîm (2/2: kuruyup kırılmış saman ve ağıl çalısı kırıntısı — 18:45, 54:31)'),
    ('hmr', 'Sure 54 Kamer Kilidi', 'Münhemir (1/1: gök kapılarından kesintisiz boşalıp şarıl şarıl yağan sağanak su — 54:11)'),
    ('jrd', 'Sure 54 Kamer Kilidi', 'Cerâd (2/2: toprağı sıyıran çekirge afeti ve dirilişte dağılan insan kalabalıkları — 7:133, 54:7)'),
    ('lmH', 'Sure 54 Kamer Kilidi', 'Lemh (2/2: tek bir göz kırpımı hızında gerçekleşen anlık emir — 16:77, 54:50)'),
    ('qEr', 'Sure 54 Kamer Kilidi', 'Münka\'ir (1/1: şiddetli fırtınayla toprağın dibinden köküyle sökülüp devrilmiş — Sure 54 Kamer %100!)'),

    # Kategori 7: Kalan 3-Geçişli Çekirdek Kökler (4 Kök -> 1.300 Kök!)
    ('HrD', '3-Geçiş Çekirdek', 'Harrıd ve Harad (3/3: cesaret kırıklığını yarıp mücadele için seferber etmek ve kederle erimek — 4:84, 8:65, 12:85)'),
    ('zfr', '3-Geçiş Çekirdek', 'Zefîr (3/3: göğüsten taşan derin hırıltılı nefes ve ateşin boğucu uğultusu — 11:106, 21:100, 25:12)'),
    ('ftl', '3-Geçiş Çekirdek', 'Fetîl (3/3: hurma çekirdeği yarığındaki bükülmüş incecik kıl kadar minik hak — 4:49, 4:77, 17:71)'),
    ('qrd', '3-Geçiş Çekirdek', 'Kirede (3/3: haddi aşıp yasağı delerek insan onurunu yitirip maymunlaşmış aşağılıklaşma — 1.300. KÖK!)'),
]


def generate_etap_3u():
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
    for etap_rank, (bw, category, rationale) in enumerate(ETAP_3U_ROOTS_SPEC, 1):
        if bw in seen_bw:
            raise ValueError(f"ETAP_3U_ROOTS_SPEC içinde mükerrer kök: {bw}")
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
            'etap_3u_rank': etap_rank,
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
        'package': 'Faz 1 - Etap 3U (6 Yeni Tam Sure Kilidi [68, 36, 27, 23, 24, 54 -> 88 Tam Sure!] + 4 Çekirdek 3-Geçişli Kök — 1.300 Kök!)',
        'target_count': len(items),
        'locked_count': locked_cnt,
        'total_tokens_in_package': total_tokens,
        'total_corpus_tokens': total_corpus_tokens,
        'current_coverage_pct': round(current_cov_pct, 2),
        'target_coverage_pct': round(target_cov_pct, 2),
        'etap_3u_roots': items,
    }
    json_path = os.path.join(DATA_DIR, 'etap_3u_key_roots.json')
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(out_json, f, ensure_ascii=False, indent=2)

    pct_now_str = f"{current_cov_pct:.2f}".replace('.', ',')
    pct_target_str = f"{target_cov_pct:.2f}".replace('.', ',')
    md_lines = [
        "# ETAP 3U: 6 YENİ TAM SURE KİLİDİ (68, 36, 27, 23, 24, 54) + 4 ÇEKİRDEK KÖK — 1.300 KÖK!",
        "## Tabula Rasa Mesânî Çözümleme Sistemi (v3.0 — Faz 1 1.300 Kök Hedefi & 88 Tam Kilitli Sure!)",
        "",
        "> [!IMPORTANT]",
        f"> **HEDEF KAPSAM:** 1.250 mühürlü kökten (`%98,87`) sonra, `6` yeni sureyi `%100` kilitleyen `46` kök (`68 Kalem`, `36 Yâsîn`, `27 Neml`, `23 Mü'minûn`, `24 Nûr`, `54 Kamer` → toplam `88` tam kilitli sûre!) ve `4` çekirdek `3`-geçişli kök (`ح-ر-ض`, `ز-ف-ر`, `ف-ت-ل`, `ق-ر-د`) olmak üzere **50 kök** (`{total_tokens}` geçiş) mühürlenerek toplam sözlük **1.300 kilitli köke (`%{pct_target_str}` kümülatif köklü kapsam)** ulaştırılır.",
        f"> **Etap 3U İçinde Şu Ana Kadar Mühürlenen:** {locked_cnt} / {len(items)} Kök (Toplam Mühürlü: {len(locked_roots)} Kök | Güncel Kapsam: %{pct_now_str})",
        "",
        "| Etap Sıra | Kategori | Genel Sıra | Kök (Arapça) | Kök (Latin) | Geçiş | Ayet | Örnek | Stratejik Önemi / Kavram Durumu | Durum |",
        "| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: |",
    ]
    for it in items:
        badge = "✅ **MÜHÜRLÜ**" if it['is_locked'] else "⏳ *Bekliyor*"
        desc = it['concept_label'] if it['is_locked'] else it['rationale']
        md_lines.append(
            f"| {it['etap_3u_rank']} | {it['category']} | {it['global_rank']} | "
            f"`{it['root_arabic']}` | `{it['root_latin']}` | **{it['frequency']}** | {it['unique_ayahs']} | "
            f"{it['sample_ayah']} | {desc} | {badge} |"
        )
    md_lines.append("")

    md_path = os.path.join(DATA_DIR, 'ETAP_3U_KAVRAM.md')
    with open(md_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(md_lines))

    print(
        f"Etap 3U JSON üretildi: {json_path} "
        f"({locked_cnt}/{len(items)} mühürlü | Güncel: %{pct_now_str} -> Hedef 1300 kök: %{pct_target_str})"
    )
    print(f"Etap 3U Markdown üretildi: {md_path}")


if __name__ == '__main__':
    generate_etap_3u()
