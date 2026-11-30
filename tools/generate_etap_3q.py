# -*- coding: utf-8 -*-
"""
Etap 3Q Kilit Kavramlar (Kalan Tüm 18 Adet 5 Geçişli Kök [≥5 Açık Kök = 0!] +
6 Yeni Sure %100 Kilidi [10 Yûnus, 29 Ankebût, 31 Lokmân, 42 Şûrâ, 72 Cin, 73 Müzzemmil] +
2 Yüksek Etkili 4 Geçişli Kök — 50 Kök -> 1.100 Kilitli Kök, 66 Tam Kilitli Sure!)
Tabula Rasa Mesânî Çözümleme Sistemi (v3.0)

1.050 mühürlü kökten sonra (%97,78 köklü / %98,57 tüm kelime kapsamı),
Kur'an'da kalan son 18 adet 5 geçişli kökü (90 geçiş → ≥5 açık kök = 0!),
6 yeni sûreyi %100 kilitleyen 30 kökü (Sure 72 Cin [5], Sure 73 Müzzemmil [6], Sure 31 Lokmân [6],
Sure 29 Ankebût [4], Sure 10 Yûnus [4], Sure 42 Şûrâ [5] → toplam 66 tam kilitli sure!)
ve 2 adet 4 geçişli çekirdek kökü (`ي-ب-س` ve `و-ق-ف`) olmak üzere toplam 50 kökü (165 geçiş) indeksler;
sözlüğü 1.100 kilitli kök eşiğine (%98,11 köklü / %98,78 tüm Kur'an kelimesi kapsamı) ulaştırır.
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
ETAP_3Q_ROOTS_SPEC = [
    # Kategori 1: Kalan Tüm 5 Geçişli Çekirdek Kökler (18 Kök / 90 Geçiş → ≥5 açık kök = 0!)
    ('xrS', '5 Geçişli Çekirdek', 'Yahrusûn ve Harrâsûn (5/5 + Sure 10 Yûnus kilidi: kesin bilgiye dayanmadan tahminde bulunup yakıştırma yapmak)'),
    ('xnzr', '5 Geçişli Çekirdek', 'Hinzîr ve Hanâzîr (5/5: domuz eti yasağı ve bozulma/yozlaşma teşhiri)'),
    ('wjl', '5 Geçişli Çekirdek', 'Vecilet, Vecilûn ve Vecile (5/5: derin bilinçle ürperen kalp duyarlılığı ve ani korku ürpertisi)'),
    ('sbT', '5 Geçişli Çekirdek', 'Esbât (5/5: ana gövdeden dallanıp yayılan İsrâil boyları ve kolları)'),
    ('rbT', '5 Geçişli Çekirdek', 'Rebata, Râbitû ve Ribât (5/5: kalbi sağlamca bağlayıp pekiştirmek, sınır nöbeti ve bağlı binek gücü)'),
    ('qdd', '5 Geçişli Çekirdek', 'Kudde ve Kıded (5/5 + Sure 72 Cin kilidi: boyuna yırtıp yarmak ve ayrı kollara bölünmüş topluluklar)'),
    ('qTr', '5 Geçişli Çekirdek', 'Kıtr, Aktâr ve Katırân (5/5: erimiş bakır, göklerin/yerin çevre ufukları ve erimiş katran)'),
    ('nq*', '5 Geçişli Çekirdek', 'Enkaze ve Yestenkızû (5/5: düşmüş veya kapılmış olanı çekip kurtarmak ve geri alabilmek)'),
    ('zhq', '5 Geçişli Çekirdek', 'Zehaka, Zehûk ve Zâhik (5/4: batılın güçsüzleşip dağılarak silinip gitmesi ve canın çıkması)'),
    ('snbl', '5 Geçişli Çekirdek', 'Sünbüle, Sünbülât ve Sünbül (5/4: tek taneden fışkırıp yüz veren verimli başak ve yedi başak örneği)'),
    ('qrf', '5 Geçişli Çekirdek', 'İkterafe ve Mukterifûn (5/4 + Sure 42 Şûrâ kilidi: kabuk soyar gibi eylem kazanıp sorumluluk yüklenmek)'),
    ('dhn', '5 Geçişli Çekirdek', 'Yüdhınû, Dühn ve Dihân (5/4: yağ çıkarmak, erimiş yağ gibi yüzey ve ilkeden taviz verip yağcılık etmek)'),
    ('Trd', '5 Geçişli Çekirdek', 'Tarade ve Târid (5/4: güçsüz ve samimi insanları huzurdan kovup uzaklaştırmayı reddetmek)'),
    ('Srx', '5 Geçişli Çekirdek', 'Musrih, Yestasrihuhu ve Yastarikhûn (5/4: acı içinde feryat edip yardım çığlığı atmak ve yardım yetiştirmek)'),
    ('*rE', '5 Geçişli Çekirdek', 'Zer\' ve Zirâ\' (5/4 + Sure 29 Ankebût kilidi: arşın/dirsek boyu ölçü ve köpeğin ön ayaklarını uzatması)'),
    ('xdE', '5 Geçişli Çekirdek', 'Yuhâdiûn, Yahdeûn ve Hâdiuhüm (5/3: gizli niyetle kandırmaya çalışıp gerçekte kendini aldatmak)'),
    ('Sdf', '5 Geçişli Çekirdek', 'Sadafe ve Sadefeyn (5/3: iki sarp dağ yamacı ve apaçık ayetlerden yan çizip yüz çevirmek)'),
    ('Emm', '5 Geçişli Çekirdek', 'Amm ve Ammât (5/3: baba tarafından amca ve halalar — akrabalık sınırları; ≥5 açık kök = 0!)'),

    # Kategori 2: Sure 72 (Cin) & Sure 73 (Müzzemmil) Tam Kilidi (11 Kök / 16 Geçiş → +2 Tam Sure!)
    ('$TT', 'Sure 72 Cin Kilidi', 'Şatat ve Tuştıt (3/3: ölçüyü aşıp aşırıya kaçan haksız söz ve hüküm)'),
    ('Hrs', 'Sure 72 Cin Kilidi', 'Haras (1/1: göğü koruyan sıkı gözetim ve koruma birliği)'),
    ('Hry', 'Sure 72 Cin Kilidi', 'Teharrav (1/1: bilinçli özenle doğruluk yönünü araştırıp seçmek)'),
    ('gdq', 'Sure 72 Cin Kilidi', 'Ğadek (1/1: bolca akıp doyuran bereketli su)'),
    ('hrb', 'Sure 72 Cin Kilidi', 'Hereb (1/1: kuşatmadan kaçıp kurtulma — Sure 72 Cin %100 kilit!)'),
    ('btl', 'Sure 73 Müzzemmil Kilidi', 'Tebettel ve Tebtîl (2/1: tüm bağları ayırıp bütünüyle tek kaynağa yönelmek)'),
    ('gSS', 'Sure 73 Müzzemmil Kilidi', 'Ğussa (1/1: boğazda düğümlenip geçmeyen tıkayıcı lokma)'),
    ('hyl', 'Sure 73 Müzzemmil Kilidi', 'Mehîl (1/1: altı kayıp dağılmaya yüz tutmuş akıcı kum yığını)'),
    ('kvb', 'Sure 73 Müzzemmil Kilidi', 'Kesîb (1/1: dağılıp akmaya hazır yığılmış kum tepesi)'),
    ('rtl', 'Sure 73 Müzzemmil Kilidi', 'Rettil ve Tertîl (4/2: kelimeleri yerli yerine yerleştirip tane tane, ölçülü okumak)'),
    ('zml', 'Sure 73 Müzzemmil Kilidi', 'Müzzemmil (1/1: örtüsüne bürünüp sarınan — Sure 73 Müzzemmil %100 kilit!)'),

    # Kategori 3: Sure 31 (Lokmân) & Sure 29 (Ankebût) Tam Kilidi (10 Kök / 22 Geçiş → +2 Tam Sure!)
    ('Erw', 'Sure 31 Lokmân Kilidi', 'Urve ve İ\'terâ (3/3: kopmaz tutamak/kulp ve musallat olup dokunmak)'),
    ('SEr', 'Sure 31 Lokmân Kilidi', 'Tusa\'\'ir (1/1: küçümseyici kibirle insanlara yüzünü/yanağını çevirmek)'),
    ('mrH', 'Sure 31 Lokmân Kilidi', 'Merah ve Temrahûn (3/3: yeryüzünde böbürlenip şımararak taşkın yürümek)'),
    ('sbg', 'Sure 31 Lokmân Kilidi', 'Esbeğa ve Sâbiğât (2/2: nimeti bolca yaymak ve bedeni saran uzun zırhlar)'),
    ('xrdl', 'Sure 31 Lokmân Kilidi', 'Hardel (2/2: hardal tanesi ağırlığındaki en küçük ölçülebilir zerre)'),
    ('xtr', 'Sure 31 Lokmân Kilidi', 'Hattâr (1/1: verdiği sözü sürekli bozan dönek/hain — Sure 31 Lokmân %100 kilit!)'),
    ('Enkb', 'Sure 29 Ankebût Kilidi', 'Ankebût (2/1: kırılgan ağ ören örümcek ve en zayıf yuva örneği)'),
    ('sfn', 'Sure 29 Ankebût Kilidi', 'Sefîne (4/3: suları yaran kurtuluş gemisi — Nûh ve Mûsâ kıssaları)'),
    ('wvn', 'Sure 29 Ankebût Kilidi', 'Evsân (3/3: dayanaksız tapınılan yapay dikme ve putlar)'),
    ('xTT', 'Sure 29 Ankebût Kilidi', 'Tehuttuhu (1/1: el ile satır satır çizip yazmak — Sure 29 Ankebût %100 kilit!)'),

    # Kategori 4: Sure 10 (Yûnus) & Sure 42 (Şûrâ) Tam Kilidi + 2 Çekirdek 4 Geçişli Kök (11 Kök / 37 Geçiş → 1.100 Kök!)
    ('Ezb', 'Sure 10 Yûnus Kilidi', 'Ya\'zübü (2/2: gözetim ve bilgiden uzaklaşıp gözden kaçmak)'),
    ('bdn', 'Sure 10 Yûnus Kilidi', 'Beden ve Büdn (2/2: Firavun\'un ibretlik cansız bedeni ve semiz adak develeri)'),
    ('lft', 'Sure 10 Yûnus Kilidi', 'Yelfite, Telfitenâ ve Teltefit (3/3: yüzünü/yönünü çevirmek ve geriye dönüp bakmak)'),
    ('zxrf', 'Sure 10 Yûnus Kilidi', 'Zuhruf (4/4: geçici dış süs, yaldız ve göz alıcı yeryüzü bezemesi — Sure 10 Yûnus %100 kilit!)'),
    ('Eqm', 'Sure 42 Şûrâ Kilidi', 'Akîm (4/4: sonuç ve döl üretmeyen kısır rüzgar, gün ve kişi)'),
    ('dHD', 'Sure 42 Şûrâ Kilidi', 'Yüdhıdû, Dâhıda ve Mudhadîn (4/4: hakikati kaydırıp geçersiz kılmaya kalkışmak ve hüccetin düşmesi)'),
    ('ljA', 'Sure 42 Şûrâ Kilidi', 'Melce\' (3/3: sığınılıp kaçılacak güvenli barınak/sığınak)'),
    ('qld', 'Sure 42 Şûrâ Kilidi', 'Mekâlîd ve Kalâid (4/4: göklerin-yerin anahtar hazineleri ve boyna takılan dokunulmazlık nişanları)'),
    ('wbq', 'Sure 42 Şûrâ Kilidi', 'Mevbik ve Yûbıkhünne (2/2: yıkım uçurumu ve gemileri batırıp helake sürüklemek — Sure 42 Şûrâ %100 kilit!)'),
    ('ybs', '4 Geçişli Çekirdek', 'Yâbis, Yâbisât ve Yebes (4/4: nemini yitirmiş kuru başak, kuru yaprak ve denizden açılan kuru yol)'),
    ('wqf', '4 Geçişli Çekirdek', 'Vukıfû ve Mevkûfûn (4/4: hesap makamının önünde durdurulup bekletilmek — 1.100. KÖK!)'),
]


def generate_etap_3q():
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
    for etap_rank, (bw, category, rationale) in enumerate(ETAP_3Q_ROOTS_SPEC, 1):
        if bw in seen_bw:
            raise ValueError(f"ETAP_3Q_ROOTS_SPEC içinde mükerrer kök: {bw}")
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
            'etap_3q_rank': etap_rank,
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
        'package': 'Faz 1 - Etap 3Q (Kalan Tüm 18 Adet 5 Geçişli Kök [≥5 Açık = 0!] + 6 Yeni Sure Tam Kilidi [10, 29, 31, 42, 72, 73] + 2 Çekirdek 4 Geçişli Kök — 1.100 Kök!)',
        'target_count': len(items),
        'locked_count': locked_cnt,
        'total_tokens_in_package': total_tokens,
        'total_corpus_tokens': total_corpus_tokens,
        'current_coverage_pct': round(current_cov_pct, 2),
        'target_coverage_pct': round(target_cov_pct, 2),
        'etap_3q_roots': items,
    }
    json_path = os.path.join(DATA_DIR, 'etap_3q_key_roots.json')
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(out_json, f, ensure_ascii=False, indent=2)

    pct_now_str = f"{current_cov_pct:.2f}".replace('.', ',')
    pct_target_str = f"{target_cov_pct:.2f}".replace('.', ',')
    md_lines = [
        "# ETAP 3Q: KALAN TÜM 5 GEÇİŞLİLER (18/18) + 6 YENİ SURE TAM KİLİDİ (10, 29, 31, 42, 72, 73) — 1.100 KÖK!",
        "## Tabula Rasa Mesânî Çözümleme Sistemi (v3.0 — Faz 1 1.100 Kök, %98,11 Kapsam, 66 Tam Sure & ≥5 Açık Kök = 0!)",
        "",
        "> [!IMPORTANT]",
        f"> **HEDEF KAPSAM:** 1.050 mühürlü kökten (`%97,78`) sonra, Kur'an'da kalan **tüm 5 geçişli kökler** (`18` kök / `90` geçiş → `≥5` açık kök `0`!), **6 yeni sûreyi `%100` kilitleyen 30 kök** (`10 Yûnus`, `29 Ankebût`, `31 Lokmân`, `42 Şûrâ`, `72 Cin`, `73 Müzzemmil` → toplam `66` tam kilitli sûre!) ve `2` yüksek etkili `4` geçişli çekirdek kök (`ي-ب-س`, `و-ق-ف`) olmak üzere **50 kök** (`{total_tokens}` geçiş) mühürlenerek toplam sözlük **1.100 kilitli köke (`%{pct_target_str}` kümülatif kök kapsamı, tüm Kur'an kelimelerinin `%98,78`'i)** ulaştırılır.",
        f"> **Etap 3Q İçinde Şu Ana Kadar Mühürlenen:** {locked_cnt} / {len(items)} Kök (Toplam Mühürlü: {len(locked_roots)} Kök | Güncel Kapsam: %{pct_now_str})",
        "",
        "| Etap Sıra | Kategori | Genel Sıra | Kök (Arapça) | Kök (Latin) | Geçiş | Ayet | Örnek | Stratejik Önemi / Kavram Durumu | Durum |",
        "| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: |",
    ]
    for it in items:
        badge = "✅ **MÜHÜRLÜ**" if it['is_locked'] else "⏳ *Bekliyor*"
        desc = it['concept_label'] if it['is_locked'] else it['rationale']
        md_lines.append(
            f"| {it['etap_3q_rank']} | {it['category']} | {it['global_rank']} | "
            f"`{it['root_arabic']}` | `{it['root_latin']}` | **{it['frequency']}** | {it['unique_ayahs']} | "
            f"{it['sample_ayah']} | {desc} | {badge} |"
        )
    md_lines.append("")

    md_path = os.path.join(DATA_DIR, 'ETAP_3Q_KAVRAM.md')
    with open(md_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(md_lines))

    print(
        f"Etap 3Q JSON üretildi: {json_path} "
        f"({locked_cnt}/{len(items)} mühürlü | Güncel: %{pct_now_str} -> Hedef 1100 kök: %{pct_target_str})"
    )
    print(f"Etap 3Q Markdown üretildi: {md_path}")


if __name__ == '__main__':
    generate_etap_3q()
