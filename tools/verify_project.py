# -*- coding: utf-8 -*-
"""
Tabula Rasa Mesânî Çözümleme Sistemi - Sıfır Hata Doğrulama Motoru
PROMPT.md §9.3 kapsamında tüm JSON şemalarını, morfoloji sayımlarını,
Rasm-ı Osmânî kelime hizalamalarını ve Tabula Rasa temizliğini doğrular.
"""

import os
import re
import sys
import json
from collections import defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from quran_analyzer import DATA_DIR, QuranCorpus, extract_ayah_words, strip_surah_basmala, strip_tashkeel, load_verses, to_arabic_root
from tabula_rasa import find_forbidden_terms, purify_tabula_rasa
from build_kavramlar import ROOT_CONFIG

REQUIRED_LOCKED_KEYS = [
    'root_latin',
    'arabic',
    'rank',
    'morphology_and_rasm',
    'physical_core',
    'ibn_faris_asl',
    'dictionary_arbitration',
    'semitic_cognates',
    'mesani_opposite',
    'same_ayah_furuk',
    'anchor_ayahs',
    'unified_core_mechanism',
    'grammar_and_branch_rules',
    'derivatives',
]

REQUIRED_KAVRAM_KEYS = [
    'root',
    'root_latin',
    'concept_name',
    'rank',
    'total_occurrences',
    'unique_ayahs_count',
    'unified_core_mechanism',
    'physical_core',
    'dictionary_arbitration',
    'semitic_cognates',
    'mesani_opposite',
    'same_ayah_furuk',
    'anchor_ayahs',
    'grammar_and_branch_rules',
    'derivatives',
    'ayah_occurrences',
]


def verify_all(strict_kavramlar=False):
    errors = []
    corpus = QuranCorpus()
    corpus_ar_roots = {to_arabic_root(bw): bw for bw in corpus.roots_map.keys()}

    kavramlar_dir = os.path.join(DATA_DIR, 'kavramlar')
    has_local_kavramlar = strict_kavramlar or (
        os.path.isdir(kavramlar_dir) and any(fn.endswith('.json') for fn in os.listdir(kavramlar_dir))
    )

    # 1. Tüm 6.236 ayette kelime sayısı hizalamasını doğrula
    ayah_max_w = defaultdict(int)
    with open(corpus.morphology_file, 'r', encoding='utf-8') as f:
        for line in f:
            if not line.startswith('('):
                continue
            tab = line.find('\t')
            m = re.match(r'\((\d+):(\d+):(\d+):', line[:tab])
            if m:
                s, a, w = map(int, m.groups())
                if w > ayah_max_w[(s, a)]:
                    ayah_max_w[(s, a)] = w

    for (s, a), txt in corpus.ayahs_uthmani.items():
        words = extract_ayah_words(txt, s, a)
        if len(words) != ayah_max_w[(s, a)]:
            errors.append(f"Kelime hizalama hatası {s}:{a}: uthmani={len(words)}, corpus={ayah_max_w[(s, a)]}")

    # 2. Tüm 6.236 Türkçe ayette birebir eşleşme, mükerrer ayet ve Tabula Rasa arındırma kontrolü
    raw_tr = load_verses(os.path.join(DATA_DIR, 'quran-turkish.txt'))
    if len(raw_tr) != 6236:
        errors.append(f"Türkçe ayet sayısı 6236 değil: {len(raw_tr)}")
    prev_tr_ref = None
    prev_tr_txt = None
    for (s, a) in sorted(raw_tr.keys()):
        txt = raw_tr[(s, a)]
        if prev_tr_txt is not None and txt == prev_tr_txt:
            errors.append(f"Mükerrer/birleşik Türkçe ayet hatası ({prev_tr_ref[0]}:{prev_tr_ref[1]} == {s}:{a})")
        prev_tr_ref = (s, a)
        prev_tr_txt = txt
        hits = find_forbidden_terms(purify_tabula_rasa(txt))
        if hits:
            errors.append(f"Tabula Rasa kalıntısı ({s}:{a}): {hits}")

    # 3. locked_roots.json v3.0 şema, korpus, anakronizm, döngüsel terim ve Çift Yönlü Mesânî simetri kontrolü
    with open(os.path.join(DATA_DIR, 'locked_roots.json'), 'r', encoding='utf-8') as f:
        locked_json = json.load(f)
    locked_roots = locked_json.get('locked_roots', {})

    anachronism_re = re.compile(
        r'\b(?:fabrika ayarı|kalibrasyon|yazılım(?!lı)|donanım|kırmızı dur sinyali|yön sinyali|doğa sinyali|kozmik görevli\w*)\b',
        re.IGNORECASE | re.UNICODE,
    )
    circular_re = re.compile(
        r'\b(?:secde\w*|mescid\w*|rük[uû]\w*|tevhid\w*|fıtrat\w*|ahiret\w*|tevbe\w*|tövbe\w*|hidayet\w*|vesvese\w*|infak\w*|sal[aâ]t\w*|helal\w*|haram\w*)\b',
        re.IGNORECASE | re.UNICODE,
    )
    root_ref_re = re.compile(r'[\u0621-\u064a]-[\u0621-\u064a]-[\u0621-\u064a](?:-[\u0621-\u064a])?')

    # Windows/macOS dahil büyük-küçük harf duyarsız dosya sistemlerinde slug çakışmasını önle
    slug_owners = defaultdict(list)
    for ar_r, cfg_r in ROOT_CONFIG.items():
        slug_owners[cfg_r['slug'].lower()].append((ar_r, cfg_r['slug']))
    for slug_low, owners in sorted(slug_owners.items()):
        if len(owners) > 1:
            errors.append(f"Büyük/küçük harf duyarsız kavram dosya adı (slug) çakışması ({slug_low}): {owners}")

    for ar_root, entry in locked_roots.items():
        for k in REQUIRED_LOCKED_KEYS:
            if k not in entry:
                errors.append(f"locked_roots[{ar_root}] eksik anahtar: {k}")

        if entry.get('rank') is None:
            errors.append(f"locked_roots[{ar_root}] rank alanı boş (None)")

        entry_dump = json.dumps(entry, ensure_ascii=False)
        anach_hits = anachronism_re.findall(entry_dump)
        if anach_hits:
            errors.append(f"locked_roots[{ar_root}] 21. yüzyıl jargonu tespit edildi: {sorted(set(anach_hits))}")

        for fld in ('unified_core_mechanism', 'derivatives', 'physical_core'):
            fld_str = json.dumps(entry.get(fld, ''), ensure_ascii=False)
            if fld in ('unified_core_mechanism', 'derivatives'):
                f_hits = find_forbidden_terms(fld_str)
                if f_hits:
                    errors.append(f"locked_roots[{ar_root}].{fld} yasaklı geleneksel terim içeriyor: {sorted(set(f_hits))}")
            c_hits = circular_re.findall(fld_str.replace('İ', 'i').replace('I', 'ı').lower())
            if c_hits:
                errors.append(f"locked_roots[{ar_root}].{fld} döngüsel dinî terim içeriyor (PROMPT.md §4.6): {sorted(set(c_hits))}")

        # Çift Yönlü Mesânî Simetri Kilidi ve Kanonik Kök İmlası Kontrolü (A -> B varsa B -> A zorunlu)
        mo_roots = entry.get('mesani_opposite', {}).get('roots', [])
        mentioned_opps = set(root_ref_re.findall(json.dumps(mo_roots, ensure_ascii=False))) - {ar_root}
        for opp_root in sorted(mentioned_opps):
            if opp_root not in corpus_ar_roots:
                errors.append(f"Mesânî alanında standart dışı/geçersiz kök imlası: {ar_root} -> {opp_root}")
            if opp_root in locked_roots:
                opp_mo = json.dumps(locked_roots[opp_root].get('mesani_opposite', {}).get('roots', []), ensure_ascii=False)
                if ar_root not in opp_mo:
                    errors.append(f"Mesânî tek yönlü simetri ihlali: {ar_root} -> {opp_root} (tersi eksik)")

        fu_roots = entry.get('same_ayah_furuk', {}).get('paired_concepts', [])
        for fp_root in sorted(set(root_ref_re.findall(json.dumps(fu_roots, ensure_ascii=False))) - {ar_root}):
            if fp_root not in corpus_ar_roots:
                errors.append(f"Furûk alanında standart dışı/geçersiz kök imlası: {ar_root} -> {fp_root}")

        cfg = ROOT_CONFIG.get(ar_root)
        if not cfg:
            errors.append(f"ROOT_CONFIG içinde eksik kök: {ar_root}")
            continue

        bw = cfg['buckwalter']
        stats = corpus.get_root_stats(bw)
        approx_freq = entry.get('morphology_and_rasm', {}).get('approx_frequency', '')
        expected_prefix = f"{stats['total_occurrences']} geçiş / {stats['unique_ayahs_count']} ayet"
        if not approx_freq.startswith(expected_prefix):
            errors.append(
                f"locked_roots[{ar_root}] frekans uyumsuzluğu: '{approx_freq}' != '{expected_prefix}...'"
            )

        # Fiil babı gerçeği kontrolü (ör. أ-ل-ه içinde fiil yoksa Form I yazılmamalı)
        vf_str = " ".join(entry.get('morphology_and_rasm', {}).get('verb_forms_used', []))
        if not stats['verb_forms'] and 'Form I' in vf_str:
            errors.append(f"locked_roots[{ar_root}] fiil formu hatası: korpusta fiil yok ama '{vf_str}' yazılmış")

        # 4. data/kavramlar/<slug>.json kontrolü (yerel diskte üretilmişse tam doğrulama; Git dışı taze klonda --strict-kavramlar yoksa atlanır)
        kavram_path = os.path.join(DATA_DIR, 'kavramlar', f"{cfg['slug']}.json")
        if not has_local_kavramlar:
            continue
        if not os.path.exists(kavram_path):
            errors.append(f"Eksik kavram dosyası: {kavram_path}")
            continue

        with open(kavram_path, 'r', encoding='utf-8') as kf:
            kd = json.load(kf)

        for k in REQUIRED_KAVRAM_KEYS:
            if k not in kd:
                errors.append(f"{cfg['slug']}.json eksik anahtar: {k}")

        occs = kd.get('ayah_occurrences', [])
        if kd.get('total_occurrences') != stats['total_occurrences'] or len(occs) != stats['total_occurrences']:
            errors.append(
                f"{cfg['slug']}.json toplam geçiş uyumsuz: json={len(occs)} / {kd.get('total_occurrences')}, corpus={stats['total_occurrences']}"
            )
        if kd.get('unique_ayahs_count') != stats['unique_ayahs_count']:
            errors.append(
                f"{cfg['slug']}.json ayet sayısı uyumsuz: json={kd.get('unique_ayahs_count')}, corpus={stats['unique_ayahs_count']}"
            )

        for occ in occs:
            s, a, w = occ['surah'], occ['ayah'], occ['word_position']
            expected_words = extract_ayah_words(corpus.ayahs_uthmani.get((s, a), ''), s, a)
            expected_word = expected_words[w - 1]
            if occ['target_word_uthmani'] != expected_word:
                errors.append(f"{cfg['slug']}.json {s}:{a} w={w} kelime uyumsuz: {occ['target_word_uthmani']} != {expected_word}")
            if occ['target_word_rasm'] != strip_tashkeel(expected_word):
                errors.append(f"{cfg['slug']}.json {s}:{a} w={w} rasm uyumsuz")
            if occ['target_word_literal_irab'] == 'Kavramın sentaktik / irablı konumu':
                errors.append(f"{cfg['slug']}.json {s}:{a} w={w} genel irab şablonuna düştü")

            for field in [
                'context_snippet_turkish_tabula_rasa',
                'ayah_text_turkish_tabula_rasa_full',
                'target_word_literal_irab',
                'contextual_meaning',
            ]:
                hits = find_forbidden_terms(occ.get(field, ''))
                if hits:
                    errors.append(f"{cfg['slug']}.json {s}:{a} {field} yasaklı terim içeriyor: {hits}")

    # 5. top_100_roots.json ve TOP_100_KAVRAM.md tutarlılığı
    with open(os.path.join(DATA_DIR, 'top_100_roots.json'), 'r', encoding='utf-8') as f:
        top100 = json.load(f)
    top100_locked = [r for r in top100['top_100_roots'] if r['is_locked']]
    expected_top100_locked = [r for r in top100['top_100_roots'] if r['root_arabic'] in locked_roots]
    if len(top100_locked) != len(expected_top100_locked) or top100['locked_in_top_100'] != len(expected_top100_locked):
        errors.append("top_100_roots.json mühür sayısı locked_roots.json ile uyumsuz")

    with open(os.path.join(DATA_DIR, 'TOP_100_KAVRAM.md'), 'r', encoding='utf-8') as f:
        md_text = f.read()
    expected_badge_line = f"**Şu Ana Kadar Mühürlenen Kökler (Faz 1):** {len(locked_roots)} Kök (Top 100 içinde: {len(expected_top100_locked)} Kök)"
    if expected_badge_line not in md_text:
        errors.append(f"TOP_100_KAVRAM.md özet satırı güncel değil: '{expected_badge_line}' bekleniyordu")

    # 6. second_100_roots.json ve SECOND_100_KAVRAM.md tutarlılığı
    second100_path = os.path.join(DATA_DIR, 'second_100_roots.json')
    if os.path.exists(second100_path):
        with open(second100_path, 'r', encoding='utf-8') as f:
            second100 = json.load(f)
        s2_locked = [r for r in second100['second_100_roots'] if r['is_locked']]
        expected_s2_locked = [r for r in second100['second_100_roots'] if r['root_arabic'] in locked_roots]
        if len(s2_locked) != len(expected_s2_locked) or second100['locked_in_second_100'] != len(expected_s2_locked):
            errors.append("second_100_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        s2_md_path = os.path.join(DATA_DIR, 'SECOND_100_KAVRAM.md')
        if not os.path.exists(s2_md_path):
            errors.append(f"Eksik indeks dosyası: {s2_md_path}")
        else:
            with open(s2_md_path, 'r', encoding='utf-8') as f:
                s2_md_text = f.read()
            expected_s2_line = (
                f"**İkinci 100 İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_s2_locked)} / 100 Kök (Toplam Mühürlü: {len(locked_roots)} Kök)"
            )
            if expected_s2_line not in s2_md_text:
                errors.append(f"SECOND_100_KAVRAM.md özet satırı güncel değil: '{expected_s2_line}' bekleniyordu")

    # 7. etap_2_5_key_roots.json ve ETAP_2_5_KAVRAM.md tutarlılığı
    etap25_path = os.path.join(DATA_DIR, 'etap_2_5_key_roots.json')
    if os.path.exists(etap25_path):
        with open(etap25_path, 'r', encoding='utf-8') as f:
            etap25 = json.load(f)
        e25_locked = [r for r in etap25['etap_2_5_roots'] if r['is_locked']]
        expected_e25_locked = [r for r in etap25['etap_2_5_roots'] if r['root_arabic'] in locked_roots]
        if len(e25_locked) != len(expected_e25_locked) or etap25['locked_count'] != len(expected_e25_locked):
            errors.append("etap_2_5_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e25_md_path = os.path.join(DATA_DIR, 'ETAP_2_5_KAVRAM.md')
        if not os.path.exists(e25_md_path):
            errors.append(f"Eksik indeks dosyası: {e25_md_path}")
        else:
            with open(e25_md_path, 'r', encoding='utf-8') as f:
                e25_md_text = f.read()
            expected_e25_line = (
                f"**Etap 2.5 İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e25_locked)} / {len(etap25['etap_2_5_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök)"
            )
            if expected_e25_line not in e25_md_text:
                errors.append(f"ETAP_2_5_KAVRAM.md özet satırı güncel değil: '{expected_e25_line}' bekleniyordu")

    # 8. etap_3_key_roots.json ve ETAP_3_KAVRAM.md tutarlılığı
    etap3_path = os.path.join(DATA_DIR, 'etap_3_key_roots.json')
    if os.path.exists(etap3_path):
        with open(etap3_path, 'r', encoding='utf-8') as f:
            etap3 = json.load(f)
        e3_locked = [r for r in etap3['etap_3_roots'] if r['is_locked']]
        expected_e3_locked = [r for r in etap3['etap_3_roots'] if r['root_arabic'] in locked_roots]
        if len(e3_locked) != len(expected_e3_locked) or etap3['locked_count'] != len(expected_e3_locked):
            errors.append("etap_3_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3_md_path = os.path.join(DATA_DIR, 'ETAP_3_KAVRAM.md')
        if not os.path.exists(e3_md_path):
            errors.append(f"Eksik indeks dosyası: {e3_md_path}")
        else:
            with open(e3_md_path, 'r', encoding='utf-8') as f:
                e3_md_text = f.read()
            expected_e3_line = (
                f"**Etap 3 İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3_locked)} / {len(etap3['etap_3_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök)"
            )
            if expected_e3_line not in e3_md_text:
                errors.append(f"ETAP_3_KAVRAM.md özet satırı güncel değil: '{expected_e3_line}' bekleniyordu")

    # 8b. etap_3c_key_roots.json ve ETAP_3C_KAVRAM.md tutarlılığı
    etap3c_path = os.path.join(DATA_DIR, 'etap_3c_key_roots.json')
    if os.path.exists(etap3c_path):
        with open(etap3c_path, 'r', encoding='utf-8') as f:
            etap3c = json.load(f)
        e3c_locked = [r for r in etap3c['etap_3c_roots'] if r['is_locked']]
        expected_e3c_locked = [r for r in etap3c['etap_3c_roots'] if r['root_arabic'] in locked_roots]
        if len(e3c_locked) != len(expected_e3c_locked) or etap3c['locked_count'] != len(expected_e3c_locked):
            errors.append("etap_3c_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3c_md_path = os.path.join(DATA_DIR, 'ETAP_3C_KAVRAM.md')
        if not os.path.exists(e3c_md_path):
            errors.append(f"Eksik indeks dosyası: {e3c_md_path}")
        else:
            with open(e3c_md_path, 'r', encoding='utf-8') as f:
                e3c_md_text = f.read()
            expected_e3c_prefix = (
                f"**Etap 3C İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3c_locked)} / {len(etap3c['etap_3c_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3c_prefix not in e3c_md_text:
                errors.append(f"ETAP_3C_KAVRAM.md özet satırı güncel değil: '{expected_e3c_prefix}...' bekleniyordu")

    # 8c. etap_3d_key_roots.json ve ETAP_3D_KAVRAM.md tutarlılığı
    etap3d_path = os.path.join(DATA_DIR, 'etap_3d_key_roots.json')
    if os.path.exists(etap3d_path):
        with open(etap3d_path, 'r', encoding='utf-8') as f:
            etap3d = json.load(f)
        e3d_locked = [r for r in etap3d['etap_3d_roots'] if r['is_locked']]
        expected_e3d_locked = [r for r in etap3d['etap_3d_roots'] if r['root_arabic'] in locked_roots]
        if len(e3d_locked) != len(expected_e3d_locked) or etap3d['locked_count'] != len(expected_e3d_locked):
            errors.append("etap_3d_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3d_md_path = os.path.join(DATA_DIR, 'ETAP_3D_KAVRAM.md')
        if not os.path.exists(e3d_md_path):
            errors.append(f"Eksik indeks dosyası: {e3d_md_path}")
        else:
            with open(e3d_md_path, 'r', encoding='utf-8') as f:
                e3d_md_text = f.read()
            expected_e3d_prefix = (
                f"**Etap 3D İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3d_locked)} / {len(etap3d['etap_3d_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3d_prefix not in e3d_md_text:
                errors.append(f"ETAP_3D_KAVRAM.md özet satırı güncel değil: '{expected_e3d_prefix}...' bekleniyordu")

    # 8d. etap_3e_key_roots.json ve ETAP_3E_KAVRAM.md tutarlılığı
    etap3e_path = os.path.join(DATA_DIR, 'etap_3e_key_roots.json')
    if os.path.exists(etap3e_path):
        with open(etap3e_path, 'r', encoding='utf-8') as f:
            etap3e = json.load(f)
        e3e_locked = [r for r in etap3e['etap_3e_roots'] if r['is_locked']]
        expected_e3e_locked = [r for r in etap3e['etap_3e_roots'] if r['root_arabic'] in locked_roots]
        if len(e3e_locked) != len(expected_e3e_locked) or etap3e['locked_count'] != len(expected_e3e_locked):
            errors.append("etap_3e_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3e_md_path = os.path.join(DATA_DIR, 'ETAP_3E_KAVRAM.md')
        if not os.path.exists(e3e_md_path):
            errors.append(f"Eksik indeks dosyası: {e3e_md_path}")
        else:
            with open(e3e_md_path, 'r', encoding='utf-8') as f:
                e3e_md_text = f.read()
            expected_e3e_prefix = (
                f"**Etap 3E İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3e_locked)} / {len(etap3e['etap_3e_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3e_prefix not in e3e_md_text:
                errors.append(f"ETAP_3E_KAVRAM.md özet satırı güncel değil: '{expected_e3e_prefix}...' bekleniyordu")

    # 8e. etap_3f_key_roots.json ve ETAP_3F_KAVRAM.md tutarlılığı
    etap3f_path = os.path.join(DATA_DIR, 'etap_3f_key_roots.json')
    if os.path.exists(etap3f_path):
        with open(etap3f_path, 'r', encoding='utf-8') as f:
            etap3f = json.load(f)
        e3f_locked = [r for r in etap3f['etap_3f_roots'] if r['is_locked']]
        expected_e3f_locked = [r for r in etap3f['etap_3f_roots'] if r['root_arabic'] in locked_roots]
        if len(e3f_locked) != len(expected_e3f_locked) or etap3f['locked_count'] != len(expected_e3f_locked):
            errors.append("etap_3f_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3f_md_path = os.path.join(DATA_DIR, 'ETAP_3F_KAVRAM.md')
        if not os.path.exists(e3f_md_path):
            errors.append(f"Eksik indeks dosyası: {e3f_md_path}")
        else:
            with open(e3f_md_path, 'r', encoding='utf-8') as f:
                e3f_md_text = f.read()
            expected_e3f_prefix = (
                f"**Etap 3F İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3f_locked)} / {len(etap3f['etap_3f_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3f_prefix not in e3f_md_text:
                errors.append(f"ETAP_3F_KAVRAM.md özet satırı güncel değil: '{expected_e3f_prefix}...' bekleniyordu")

    # 8f. etap_3g_key_roots.json ve ETAP_3G_KAVRAM.md tutarlılığı
    etap3g_path = os.path.join(DATA_DIR, 'etap_3g_key_roots.json')
    if os.path.exists(etap3g_path):
        with open(etap3g_path, 'r', encoding='utf-8') as f:
            etap3g = json.load(f)
        e3g_locked = [r for r in etap3g['etap_3g_roots'] if r['is_locked']]
        expected_e3g_locked = [r for r in etap3g['etap_3g_roots'] if r['root_arabic'] in locked_roots]
        if len(e3g_locked) != len(expected_e3g_locked) or etap3g['locked_count'] != len(expected_e3g_locked):
            errors.append("etap_3g_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3g_md_path = os.path.join(DATA_DIR, 'ETAP_3G_KAVRAM.md')
        if not os.path.exists(e3g_md_path):
            errors.append(f"Eksik indeks dosyası: {e3g_md_path}")
        else:
            with open(e3g_md_path, 'r', encoding='utf-8') as f:
                e3g_md_text = f.read()
            expected_e3g_prefix = (
                f"**Etap 3G İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3g_locked)} / {len(etap3g['etap_3g_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3g_prefix not in e3g_md_text:
                errors.append(f"ETAP_3G_KAVRAM.md özet satırı güncel değil: '{expected_e3g_prefix}...' bekleniyordu")

    # 8g. etap_3h_key_roots.json ve ETAP_3H_KAVRAM.md tutarlılığı
    etap3h_path = os.path.join(DATA_DIR, 'etap_3h_key_roots.json')
    if os.path.exists(etap3h_path):
        with open(etap3h_path, 'r', encoding='utf-8') as f:
            etap3h = json.load(f)
        e3h_locked = [r for r in etap3h['etap_3h_roots'] if r['is_locked']]
        expected_e3h_locked = [r for r in etap3h['etap_3h_roots'] if r['root_arabic'] in locked_roots]
        if len(e3h_locked) != len(expected_e3h_locked) or etap3h['locked_count'] != len(expected_e3h_locked):
            errors.append("etap_3h_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3h_md_path = os.path.join(DATA_DIR, 'ETAP_3H_KAVRAM.md')
        if not os.path.exists(e3h_md_path):
            errors.append(f"Eksik indeks dosyası: {e3h_md_path}")
        else:
            with open(e3h_md_path, 'r', encoding='utf-8') as f:
                e3h_md_text = f.read()
            expected_e3h_prefix = (
                f"**Etap 3H İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3h_locked)} / {len(etap3h['etap_3h_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3h_prefix not in e3h_md_text:
                errors.append(f"ETAP_3H_KAVRAM.md özet satırı güncel değil: '{expected_e3h_prefix}...' bekleniyordu")

    # 8h. etap_3i_key_roots.json ve ETAP_3I_KAVRAM.md tutarlılığı
    etap3i_path = os.path.join(DATA_DIR, 'etap_3i_key_roots.json')
    if os.path.exists(etap3i_path):
        with open(etap3i_path, 'r', encoding='utf-8') as f:
            etap3i = json.load(f)
        e3i_locked = [r for r in etap3i['etap_3i_roots'] if r['is_locked']]
        expected_e3i_locked = [r for r in etap3i['etap_3i_roots'] if r['root_arabic'] in locked_roots]
        if len(e3i_locked) != len(expected_e3i_locked) or etap3i['locked_count'] != len(expected_e3i_locked):
            errors.append("etap_3i_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3i_md_path = os.path.join(DATA_DIR, 'ETAP_3I_KAVRAM.md')
        if not os.path.exists(e3i_md_path):
            errors.append(f"Eksik indeks dosyası: {e3i_md_path}")
        else:
            with open(e3i_md_path, 'r', encoding='utf-8') as f:
                e3i_md_text = f.read()
            expected_e3i_prefix = (
                f"**Etap 3I İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3i_locked)} / {len(etap3i['etap_3i_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3i_prefix not in e3i_md_text:
                errors.append(f"ETAP_3I_KAVRAM.md özet satırı güncel değil: '{expected_e3i_prefix}...' bekleniyordu")

    # 8i. etap_3j_key_roots.json ve ETAP_3J_KAVRAM.md tutarlılığı
    etap3j_path = os.path.join(DATA_DIR, 'etap_3j_key_roots.json')
    if os.path.exists(etap3j_path):
        with open(etap3j_path, 'r', encoding='utf-8') as f:
            etap3j = json.load(f)
        e3j_locked = [r for r in etap3j['etap_3j_roots'] if r['is_locked']]
        expected_e3j_locked = [r for r in etap3j['etap_3j_roots'] if r['root_arabic'] in locked_roots]
        if len(e3j_locked) != len(expected_e3j_locked) or etap3j['locked_count'] != len(expected_e3j_locked):
            errors.append("etap_3j_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3j_md_path = os.path.join(DATA_DIR, 'ETAP_3J_KAVRAM.md')
        if not os.path.exists(e3j_md_path):
            errors.append(f"Eksik indeks dosyası: {e3j_md_path}")
        else:
            with open(e3j_md_path, 'r', encoding='utf-8') as f:
                e3j_md_text = f.read()
            expected_e3j_prefix = (
                f"**Etap 3J İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3j_locked)} / {len(etap3j['etap_3j_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3j_prefix not in e3j_md_text:
                errors.append(f"ETAP_3J_KAVRAM.md özet satırı güncel değil: '{expected_e3j_prefix}...' bekleniyordu")

    # 8j. etap_3k_key_roots.json ve ETAP_3K_KAVRAM.md tutarlılığı
    etap3k_path = os.path.join(DATA_DIR, 'etap_3k_key_roots.json')
    if os.path.exists(etap3k_path):
        with open(etap3k_path, 'r', encoding='utf-8') as f:
            etap3k = json.load(f)
        e3k_locked = [r for r in etap3k['etap_3k_roots'] if r['is_locked']]
        expected_e3k_locked = [r for r in etap3k['etap_3k_roots'] if r['root_arabic'] in locked_roots]
        if len(e3k_locked) != len(expected_e3k_locked) or etap3k['locked_count'] != len(expected_e3k_locked):
            errors.append("etap_3k_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3k_md_path = os.path.join(DATA_DIR, 'ETAP_3K_KAVRAM.md')
        if not os.path.exists(e3k_md_path):
            errors.append(f"Eksik indeks dosyası: {e3k_md_path}")
        else:
            with open(e3k_md_path, 'r', encoding='utf-8') as f:
                e3k_md_text = f.read()
            expected_e3k_prefix = (
                f"**Etap 3K İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3k_locked)} / {len(etap3k['etap_3k_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3k_prefix not in e3k_md_text:
                errors.append(f"ETAP_3K_KAVRAM.md özet satırı güncel değil: '{expected_e3k_prefix}...' bekleniyordu")

    # 8k. etap_3l_key_roots.json ve ETAP_3L_KAVRAM.md tutarlılığı
    etap3l_path = os.path.join(DATA_DIR, 'etap_3l_key_roots.json')
    if os.path.exists(etap3l_path):
        with open(etap3l_path, 'r', encoding='utf-8') as f:
            etap3l = json.load(f)
        e3l_locked = [r for r in etap3l['etap_3l_roots'] if r['is_locked']]
        expected_e3l_locked = [r for r in etap3l['etap_3l_roots'] if r['root_arabic'] in locked_roots]
        if len(e3l_locked) != len(expected_e3l_locked) or etap3l['locked_count'] != len(expected_e3l_locked):
            errors.append("etap_3l_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3l_md_path = os.path.join(DATA_DIR, 'ETAP_3L_KAVRAM.md')
        if not os.path.exists(e3l_md_path):
            errors.append(f"Eksik indeks dosyası: {e3l_md_path}")
        else:
            with open(e3l_md_path, 'r', encoding='utf-8') as f:
                e3l_md_text = f.read()
            expected_e3l_prefix = (
                f"**Etap 3L İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3l_locked)} / {len(etap3l['etap_3l_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3l_prefix not in e3l_md_text:
                errors.append(f"ETAP_3L_KAVRAM.md özet satırı güncel değil: '{expected_e3l_prefix}...' bekleniyordu")

    # 8l. etap_3m_key_roots.json ve ETAP_3M_KAVRAM.md tutarlılığı
    etap3m_path = os.path.join(DATA_DIR, 'etap_3m_key_roots.json')
    if os.path.exists(etap3m_path):
        with open(etap3m_path, 'r', encoding='utf-8') as f:
            etap3m = json.load(f)
        e3m_locked = [r for r in etap3m['etap_3m_roots'] if r['is_locked']]
        expected_e3m_locked = [r for r in etap3m['etap_3m_roots'] if r['root_arabic'] in locked_roots]
        if len(e3m_locked) != len(expected_e3m_locked) or etap3m['locked_count'] != len(expected_e3m_locked):
            errors.append("etap_3m_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3m_md_path = os.path.join(DATA_DIR, 'ETAP_3M_KAVRAM.md')
        if not os.path.exists(e3m_md_path):
            errors.append(f"Eksik indeks dosyası: {e3m_md_path}")
        else:
            with open(e3m_md_path, 'r', encoding='utf-8') as f:
                e3m_md_text = f.read()
            expected_e3m_prefix = (
                f"**Etap 3M İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3m_locked)} / {len(etap3m['etap_3m_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3m_prefix not in e3m_md_text:
                errors.append(f"ETAP_3M_KAVRAM.md özet satırı güncel değil: '{expected_e3m_prefix}...' bekleniyordu")

    # 8m. etap_3n_key_roots.json ve ETAP_3N_KAVRAM.md tutarlılığı
    etap3n_path = os.path.join(DATA_DIR, 'etap_3n_key_roots.json')
    if os.path.exists(etap3n_path):
        with open(etap3n_path, 'r', encoding='utf-8') as f:
            etap3n = json.load(f)
        e3n_locked = [r for r in etap3n['etap_3n_roots'] if r['is_locked']]
        expected_e3n_locked = [r for r in etap3n['etap_3n_roots'] if r['root_arabic'] in locked_roots]
        if len(e3n_locked) != len(expected_e3n_locked) or etap3n['locked_count'] != len(expected_e3n_locked):
            errors.append("etap_3n_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3n_md_path = os.path.join(DATA_DIR, 'ETAP_3N_KAVRAM.md')
        if not os.path.exists(e3n_md_path):
            errors.append(f"Eksik indeks dosyası: {e3n_md_path}")
        else:
            with open(e3n_md_path, 'r', encoding='utf-8') as f:
                e3n_md_text = f.read()
            expected_e3n_prefix = (
                f"**Etap 3N İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3n_locked)} / {len(etap3n['etap_3n_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3n_prefix not in e3n_md_text:
                errors.append(f"ETAP_3N_KAVRAM.md özet satırı güncel değil: '{expected_e3n_prefix}...' bekleniyordu")

    # 8n. etap_3o_key_roots.json ve ETAP_3O_KAVRAM.md tutarlılığı
    etap3o_path = os.path.join(DATA_DIR, 'etap_3o_key_roots.json')
    if os.path.exists(etap3o_path):
        with open(etap3o_path, 'r', encoding='utf-8') as f:
            etap3o = json.load(f)
        e3o_locked = [r for r in etap3o['etap_3o_roots'] if r['is_locked']]
        expected_e3o_locked = [r for r in etap3o['etap_3o_roots'] if r['root_arabic'] in locked_roots]
        if len(e3o_locked) != len(expected_e3o_locked) or etap3o['locked_count'] != len(expected_e3o_locked):
            errors.append("etap_3o_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3o_md_path = os.path.join(DATA_DIR, 'ETAP_3O_KAVRAM.md')
        if not os.path.exists(e3o_md_path):
            errors.append(f"Eksik indeks dosyası: {e3o_md_path}")
        else:
            with open(e3o_md_path, 'r', encoding='utf-8') as f:
                e3o_md_text = f.read()
            expected_e3o_prefix = (
                f"**Etap 3O İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3o_locked)} / {len(etap3o['etap_3o_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3o_prefix not in e3o_md_text:
                errors.append(f"ETAP_3O_KAVRAM.md özet satırı güncel değil: '{expected_e3o_prefix}...' bekleniyordu")

    # 8o. etap_3p_key_roots.json ve ETAP_3P_KAVRAM.md tutarlılığı
    etap3p_path = os.path.join(DATA_DIR, 'etap_3p_key_roots.json')
    if os.path.exists(etap3p_path):
        with open(etap3p_path, 'r', encoding='utf-8') as f:
            etap3p = json.load(f)
        e3p_locked = [r for r in etap3p['etap_3p_roots'] if r['is_locked']]
        expected_e3p_locked = [r for r in etap3p['etap_3p_roots'] if r['root_arabic'] in locked_roots]
        if len(e3p_locked) != len(expected_e3p_locked) or etap3p['locked_count'] != len(expected_e3p_locked):
            errors.append("etap_3p_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3p_md_path = os.path.join(DATA_DIR, 'ETAP_3P_KAVRAM.md')
        if not os.path.exists(e3p_md_path):
            errors.append(f"Eksik indeks dosyası: {e3p_md_path}")
        else:
            with open(e3p_md_path, 'r', encoding='utf-8') as f:
                e3p_md_text = f.read()
            expected_e3p_prefix = (
                f"**Etap 3P İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3p_locked)} / {len(etap3p['etap_3p_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3p_prefix not in e3p_md_text:
                errors.append(f"ETAP_3P_KAVRAM.md özet satırı güncel değil: '{expected_e3p_prefix}...' bekleniyordu")

    # 8p. etap_3q_key_roots.json ve ETAP_3Q_KAVRAM.md tutarlılığı
    etap3q_path = os.path.join(DATA_DIR, 'etap_3q_key_roots.json')
    if os.path.exists(etap3q_path):
        with open(etap3q_path, 'r', encoding='utf-8') as f:
            etap3q = json.load(f)
        e3q_locked = [r for r in etap3q['etap_3q_roots'] if r['is_locked']]
        expected_e3q_locked = [r for r in etap3q['etap_3q_roots'] if r['root_arabic'] in locked_roots]
        if len(e3q_locked) != len(expected_e3q_locked) or etap3q['locked_count'] != len(expected_e3q_locked):
            errors.append("etap_3q_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3q_md_path = os.path.join(DATA_DIR, 'ETAP_3Q_KAVRAM.md')
        if not os.path.exists(e3q_md_path):
            errors.append(f"Eksik indeks dosyası: {e3q_md_path}")
        else:
            with open(e3q_md_path, 'r', encoding='utf-8') as f:
                e3q_md_text = f.read()
            expected_e3q_prefix = (
                f"**Etap 3Q İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3q_locked)} / {len(etap3q['etap_3q_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3q_prefix not in e3q_md_text:
                errors.append(f"ETAP_3Q_KAVRAM.md özet satırı güncel değil: '{expected_e3q_prefix}...' bekleniyordu")

    # 8q. etap_3r_key_roots.json ve ETAP_3R_KAVRAM.md tutarlılığı
    etap3r_path = os.path.join(DATA_DIR, 'etap_3r_key_roots.json')
    if os.path.exists(etap3r_path):
        with open(etap3r_path, 'r', encoding='utf-8') as f:
            etap3r = json.load(f)
        e3r_locked = [r for r in etap3r['etap_3r_roots'] if r['is_locked']]
        expected_e3r_locked = [r for r in etap3r['etap_3r_roots'] if r['root_arabic'] in locked_roots]
        if len(e3r_locked) != len(expected_e3r_locked) or etap3r['locked_count'] != len(expected_e3r_locked):
            errors.append("etap_3r_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3r_md_path = os.path.join(DATA_DIR, 'ETAP_3R_KAVRAM.md')
        if not os.path.exists(e3r_md_path):
            errors.append(f"Eksik indeks dosyası: {e3r_md_path}")
        else:
            with open(e3r_md_path, 'r', encoding='utf-8') as f:
                e3r_md_text = f.read()
            expected_e3r_prefix = (
                f"**Etap 3R İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3r_locked)} / {len(etap3r['etap_3r_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3r_prefix not in e3r_md_text:
                errors.append(f"ETAP_3R_KAVRAM.md özet satırı güncel değil: '{expected_e3r_prefix}...' bekleniyordu")

    # 8r. etap_3s_key_roots.json ve ETAP_3S_KAVRAM.md tutarlılığı
    etap3s_path = os.path.join(DATA_DIR, 'etap_3s_key_roots.json')
    if os.path.exists(etap3s_path):
        with open(etap3s_path, 'r', encoding='utf-8') as f:
            etap3s = json.load(f)
        e3s_locked = [r for r in etap3s['etap_3s_roots'] if r['is_locked']]
        expected_e3s_locked = [r for r in etap3s['etap_3s_roots'] if r['root_arabic'] in locked_roots]
        if len(e3s_locked) != len(expected_e3s_locked) or etap3s['locked_count'] != len(expected_e3s_locked):
            errors.append("etap_3s_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3s_md_path = os.path.join(DATA_DIR, 'ETAP_3S_KAVRAM.md')
        if not os.path.exists(e3s_md_path):
            errors.append(f"Eksik indeks dosyası: {e3s_md_path}")
        else:
            with open(e3s_md_path, 'r', encoding='utf-8') as f:
                e3s_md_text = f.read()
            expected_e3s_prefix = (
                f"**Etap 3S İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3s_locked)} / {len(etap3s['etap_3s_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3s_prefix not in e3s_md_text:
                errors.append(f"ETAP_3S_KAVRAM.md özet satırı güncel değil: '{expected_e3s_prefix}...' bekleniyordu")

    # 8s. etap_3t_key_roots.json ve ETAP_3T_KAVRAM.md tutarlılığı
    etap3t_path = os.path.join(DATA_DIR, 'etap_3t_key_roots.json')
    if os.path.exists(etap3t_path):
        with open(etap3t_path, 'r', encoding='utf-8') as f:
            etap3t = json.load(f)
        e3t_locked = [r for r in etap3t['etap_3t_roots'] if r['is_locked']]
        expected_e3t_locked = [r for r in etap3t['etap_3t_roots'] if r['root_arabic'] in locked_roots]
        if len(e3t_locked) != len(expected_e3t_locked) or etap3t['locked_count'] != len(expected_e3t_locked):
            errors.append("etap_3t_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3t_md_path = os.path.join(DATA_DIR, 'ETAP_3T_KAVRAM.md')
        if not os.path.exists(e3t_md_path):
            errors.append(f"Eksik indeks dosyası: {e3t_md_path}")
        else:
            with open(e3t_md_path, 'r', encoding='utf-8') as f:
                e3t_md_text = f.read()
            expected_e3t_prefix = (
                f"**Etap 3T İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3t_locked)} / {len(etap3t['etap_3t_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3t_prefix not in e3t_md_text:
                errors.append(f"ETAP_3T_KAVRAM.md özet satırı güncel değil: '{expected_e3t_prefix}...' bekleniyordu")

    # 8t. etap_3u_key_roots.json ve ETAP_3U_KAVRAM.md tutarlılığı
    etap3u_path = os.path.join(DATA_DIR, 'etap_3u_key_roots.json')
    if os.path.exists(etap3u_path):
        with open(etap3u_path, 'r', encoding='utf-8') as f:
            etap3u = json.load(f)
        e3u_locked = [r for r in etap3u['etap_3u_roots'] if r['is_locked']]
        expected_e3u_locked = [r for r in etap3u['etap_3u_roots'] if r['root_arabic'] in locked_roots]
        if len(e3u_locked) != len(expected_e3u_locked) or etap3u['locked_count'] != len(expected_e3u_locked):
            errors.append("etap_3u_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3u_md_path = os.path.join(DATA_DIR, 'ETAP_3U_KAVRAM.md')
        if not os.path.exists(e3u_md_path):
            errors.append(f"Eksik indeks dosyası: {e3u_md_path}")
        else:
            with open(e3u_md_path, 'r', encoding='utf-8') as f:
                e3u_md_text = f.read()
            expected_e3u_prefix = (
                f"**Etap 3U İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3u_locked)} / {len(etap3u['etap_3u_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3u_prefix not in e3u_md_text:
                errors.append(f"ETAP_3U_KAVRAM.md özet satırı güncel değil: '{expected_e3u_prefix}...' bekleniyordu")

    # 8u. etap_3v_key_roots.json ve ETAP_3V_KAVRAM.md tutarlılığı
    etap3v_path = os.path.join(DATA_DIR, 'etap_3v_key_roots.json')
    if os.path.exists(etap3v_path):
        with open(etap3v_path, 'r', encoding='utf-8') as f:
            etap3v = json.load(f)
        e3v_locked = [r for r in etap3v['etap_3v_roots'] if r['is_locked']]
        expected_e3v_locked = [r for r in etap3v['etap_3v_roots'] if r['root_arabic'] in locked_roots]
        if len(e3v_locked) != len(expected_e3v_locked) or etap3v['locked_count'] != len(expected_e3v_locked):
            errors.append("etap_3v_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3v_md_path = os.path.join(DATA_DIR, 'ETAP_3V_KAVRAM.md')
        if not os.path.exists(e3v_md_path):
            errors.append(f"Eksik indeks dosyası: {e3v_md_path}")
        else:
            with open(e3v_md_path, 'r', encoding='utf-8') as f:
                e3v_md_text = f.read()
            expected_e3v_prefix = (
                f"**Etap 3V İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3v_locked)} / {len(etap3v['etap_3v_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3v_prefix not in e3v_md_text:
                errors.append(f"ETAP_3V_KAVRAM.md özet satırı güncel değil: '{expected_e3v_prefix}...' bekleniyordu")

    # 8v. etap_3w_key_roots.json ve ETAP_3W_KAVRAM.md tutarlılığı
    etap3w_path = os.path.join(DATA_DIR, 'etap_3w_key_roots.json')
    if os.path.exists(etap3w_path):
        with open(etap3w_path, 'r', encoding='utf-8') as f:
            etap3w = json.load(f)
        e3w_locked = [r for r in etap3w['etap_3w_roots'] if r['is_locked']]
        expected_e3w_locked = [r for r in etap3w['etap_3w_roots'] if r['root_arabic'] in locked_roots]
        if len(e3w_locked) != len(expected_e3w_locked) or etap3w['locked_count'] != len(expected_e3w_locked):
            errors.append("etap_3w_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3w_md_path = os.path.join(DATA_DIR, 'ETAP_3W_KAVRAM.md')
        if not os.path.exists(e3w_md_path):
            errors.append(f"Eksik indeks dosyası: {e3w_md_path}")
        else:
            with open(e3w_md_path, 'r', encoding='utf-8') as f:
                e3w_md_text = f.read()
            expected_e3w_prefix = (
                f"**Etap 3W İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3w_locked)} / {len(etap3w['etap_3w_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3w_prefix not in e3w_md_text:
                errors.append(f"ETAP_3W_KAVRAM.md özet satırı güncel değil: '{expected_e3w_prefix}...' bekleniyordu")

    # 8w. etap_3x_key_roots.json ve ETAP_3X_KAVRAM.md tutarlılığı
    etap3x_path = os.path.join(DATA_DIR, 'etap_3x_key_roots.json')
    if os.path.exists(etap3x_path):
        with open(etap3x_path, 'r', encoding='utf-8') as f:
            etap3x = json.load(f)
        e3x_locked = [r for r in etap3x['etap_3x_roots'] if r['is_locked']]
        expected_e3x_locked = [r for r in etap3x['etap_3x_roots'] if r['root_arabic'] in locked_roots]
        if len(e3x_locked) != len(expected_e3x_locked) or etap3x['locked_count'] != len(expected_e3x_locked):
            errors.append("etap_3x_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3x_md_path = os.path.join(DATA_DIR, 'ETAP_3X_KAVRAM.md')
        if not os.path.exists(e3x_md_path):
            errors.append(f"Eksik indeks dosyası: {e3x_md_path}")
        else:
            with open(e3x_md_path, 'r', encoding='utf-8') as f:
                e3x_md_text = f.read()
            expected_e3x_prefix = (
                f"**Etap 3X İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3x_locked)} / {len(etap3x['etap_3x_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3x_prefix not in e3x_md_text:
                errors.append(f"ETAP_3X_KAVRAM.md özet satırı güncel değil: '{expected_e3x_prefix}...' bekleniyordu")

    # 8x. etap_3y_key_roots.json ve ETAP_3Y_KAVRAM.md tutarlılığı
    etap3y_path = os.path.join(DATA_DIR, 'etap_3y_key_roots.json')
    if os.path.exists(etap3y_path):
        with open(etap3y_path, 'r', encoding='utf-8') as f:
            etap3y = json.load(f)
        e3y_locked = [r for r in etap3y['etap_3y_roots'] if r['is_locked']]
        expected_e3y_locked = [r for r in etap3y['etap_3y_roots'] if r['root_arabic'] in locked_roots]
        if len(e3y_locked) != len(expected_e3y_locked) or etap3y['locked_count'] != len(expected_e3y_locked):
            errors.append("etap_3y_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3y_md_path = os.path.join(DATA_DIR, 'ETAP_3Y_KAVRAM.md')
        if not os.path.exists(e3y_md_path):
            errors.append(f"Eksik indeks dosyası: {e3y_md_path}")
        else:
            with open(e3y_md_path, 'r', encoding='utf-8') as f:
                e3y_md_text = f.read()
            expected_e3y_prefix = (
                f"**Etap 3Y İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3y_locked)} / {len(etap3y['etap_3y_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3y_prefix not in e3y_md_text:
                errors.append(f"ETAP_3Y_KAVRAM.md özet satırı güncel değil: '{expected_e3y_prefix}...' bekleniyordu")

    # 8y. etap_3z_key_roots.json ve ETAP_3Z_KAVRAM.md tutarlılığı
    etap3z_path = os.path.join(DATA_DIR, 'etap_3z_key_roots.json')
    if os.path.exists(etap3z_path):
        with open(etap3z_path, 'r', encoding='utf-8') as f:
            etap3z = json.load(f)
        e3z_locked = [r for r in etap3z['etap_3z_roots'] if r['is_locked']]
        expected_e3z_locked = [r for r in etap3z['etap_3z_roots'] if r['root_arabic'] in locked_roots]
        if len(e3z_locked) != len(expected_e3z_locked) or etap3z['locked_count'] != len(expected_e3z_locked):
            errors.append("etap_3z_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3z_md_path = os.path.join(DATA_DIR, 'ETAP_3Z_KAVRAM.md')
        if not os.path.exists(e3z_md_path):
            errors.append(f"Eksik indeks dosyası: {e3z_md_path}")
        else:
            with open(e3z_md_path, 'r', encoding='utf-8') as f:
                e3z_md_text = f.read()
            expected_e3z_prefix = (
                f"**Etap 3Z İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3z_locked)} / {len(etap3z['etap_3z_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3z_prefix not in e3z_md_text:
                errors.append(f"ETAP_3Z_KAVRAM.md özet satırı güncel değil: '{expected_e3z_prefix}...' bekleniyordu")

    # 8z. etap_3aa_key_roots.json ve ETAP_3AA_KAVRAM.md tutarlılığı
    etap3aa_path = os.path.join(DATA_DIR, 'etap_3aa_key_roots.json')
    if os.path.exists(etap3aa_path):
        with open(etap3aa_path, 'r', encoding='utf-8') as f:
            etap3aa = json.load(f)
        e3aa_locked = [r for r in etap3aa['etap_3aa_roots'] if r['is_locked']]
        expected_e3aa_locked = [r for r in etap3aa['etap_3aa_roots'] if r['root_arabic'] in locked_roots]
        if len(e3aa_locked) != len(expected_e3aa_locked) or etap3aa['locked_count'] != len(expected_e3aa_locked):
            errors.append("etap_3aa_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3aa_md_path = os.path.join(DATA_DIR, 'ETAP_3AA_KAVRAM.md')
        if not os.path.exists(e3aa_md_path):
            errors.append(f"Eksik indeks dosyası: {e3aa_md_path}")
        else:
            with open(e3aa_md_path, 'r', encoding='utf-8') as f:
                e3aa_md_text = f.read()
            expected_e3aa_prefix = (
                f"**Etap 3AA İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3aa_locked)} / {len(etap3aa['etap_3aa_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3aa_prefix not in e3aa_md_text:
                errors.append(f"ETAP_3AA_KAVRAM.md özet satırı güncel değil: '{expected_e3aa_prefix}...' bekleniyordu")

    # 8aa. etap_3ab_key_roots.json ve ETAP_3AB_KAVRAM.md tutarlılığı (FİNAL ETAP)
    etap3ab_path = os.path.join(DATA_DIR, 'etap_3ab_key_roots.json')
    if os.path.exists(etap3ab_path):
        with open(etap3ab_path, 'r', encoding='utf-8') as f:
            etap3ab = json.load(f)
        e3ab_locked = [r for r in etap3ab['etap_3ab_roots'] if r['is_locked']]
        expected_e3ab_locked = [r for r in etap3ab['etap_3ab_roots'] if r['root_arabic'] in locked_roots]
        if len(e3ab_locked) != len(expected_e3ab_locked) or etap3ab['locked_count'] != len(expected_e3ab_locked):
            errors.append("etap_3ab_key_roots.json mühür sayısı locked_roots.json ile uyumsuz")

        e3ab_md_path = os.path.join(DATA_DIR, 'ETAP_3AB_KAVRAM.md')
        if not os.path.exists(e3ab_md_path):
            errors.append(f"Eksik indeks dosyası: {e3ab_md_path}")
        else:
            with open(e3ab_md_path, 'r', encoding='utf-8') as f:
                e3ab_md_text = f.read()
            expected_e3ab_prefix = (
                f"**Etap 3AB İçinde Şu Ana Kadar Mühürlenen:** "
                f"{len(expected_e3ab_locked)} / {len(etap3ab['etap_3ab_roots'])} Kök "
                f"(Toplam Mühürlü: {len(locked_roots)} Kök"
            )
            if expected_e3ab_prefix not in e3ab_md_text:
                errors.append(f"ETAP_3AB_KAVRAM.md özet satırı güncel değil: '{expected_e3ab_prefix}...' bekleniyordu")

    # 9. particles_and_prepositions.json Tabula Rasa, JSON ve %100 köksüz korpus kapsama kontrolü
    particles_path = os.path.join(DATA_DIR, 'particles_and_prepositions.json')
    if os.path.exists(particles_path):
        with open(particles_path, 'r', encoding='utf-8') as f:
            particles_data = json.load(f)
        covered_nonroot_lemmas = set()
        for sec_name in (
            'prepositions_harf_i_cer',
            'logical_and_structural_particles',
            'rootless_core_concepts_in_corpus',
            'rootless_proper_names_and_figures',
            'huruf_muqattaat_inl',
        ):
            sec = particles_data.get(sec_name, {})
            target = sec.get('combinations', sec) if sec_name == 'huruf_muqattaat_inl' else sec
            for k_item, v_item in target.items():
                if sec_name == 'huruf_muqattaat_inl' and k_item == 'meta':
                    continue
                item_dump = json.dumps(v_item, ensure_ascii=False)
                p_hits = find_forbidden_terms(item_dump)
                if p_hits:
                    errors.append(f"particles_and_prepositions.json[{sec_name}][{k_item}] yasaklı terim içeriyor: {sorted(set(p_hits))}")
                p_anach = anachronism_re.findall(item_dump)
                if p_anach:
                    errors.append(f"particles_and_prepositions.json[{sec_name}][{k_item}] 21. yüzyıl jargonu içeriyor: {sorted(set(p_anach))}")
                p_circ = circular_re.findall(item_dump.replace('İ', 'i').replace('I', 'ı').lower())
                if p_circ:
                    errors.append(f"particles_and_prepositions.json[{sec_name}][{k_item}] döngüsel terim içeriyor: {sorted(set(p_circ))}")
                if isinstance(v_item, dict):
                    covered_nonroot_lemmas.update(v_item.get('corpus_lemmas', []))

        uncovered_nonroot = set()
        with open(corpus.morphology_file, 'r', encoding='utf-8') as mf:
            for line in mf:
                if not line.startswith('('):
                    continue
                parts = line.rstrip('\n').split('\t')
                if len(parts) < 4:
                    continue
                form, tag, feats = parts[1], parts[2], parts[3]
                if 'STEM' in feats and 'ROOT:' not in feats and tag not in ('DEM', 'REL', 'PRON'):
                    m_lem = re.search(r'LEM:([^|]+)', feats)
                    lem = m_lem.group(1) if m_lem else form
                    if lem not in covered_nonroot_lemmas:
                        uncovered_nonroot.add((tag, lem))
        if uncovered_nonroot:
            errors.append(
                f"particles_and_prepositions.json içinde kapsanmamış köksüz korpus lemmaları var ({len(uncovered_nonroot)}): "
                f"{sorted(uncovered_nonroot)[:20]}"
            )

    # 10. Faz 2 Meal çıktıları (data/meal/) bütünlük, Rasm, korpus kök, Kural 13-14 ve Tabula Rasa kontrolü
    meal_errors, meal_summary = verify_meal_data(corpus, locked_roots, anachronism_re, circular_re)
    errors.extend(meal_errors)

    if errors:
        print(f"DOĞRULAMA BAŞARISIZ! Toplam {len(errors)} hata bulundu:")
        for err in errors[:30]:
            print("  -", err)
        return 1

    kavram_label = "tüm kavram JSON dosyaları" if has_local_kavramlar else "kavram JSON üretimi Git dışı (yerelde build_kavramlar.py ile üretilir)"
    print(
        f"SIFIR HATA DOĞRULANDI! 6236 ayet hizalaması, {len(locked_roots)} kilitli kök v3.0 şeması, "
        f"{kavram_label}, %100 Edat/Köksüz/PN/INL haritası{meal_summary} ve Top 100 / İkinci 100 / Etap 2.5 / Etap 3 / Etap 3C / Etap 3D / Etap 3E / Etap 3F / Etap 3G / Etap 3H / Etap 3I / Etap 3J / Etap 3K / Etap 3L / Etap 3M / Etap 3N / Etap 3O / Etap 3P / Etap 3Q / Etap 3R / Etap 3S / Etap 3T / Etap 3U / Etap 3V / Etap 3W / Etap 3X / Etap 3Y / Etap 3Z / Etap 3AA / Etap 3AB indeksleri %100 tutarlı ve Tabula Rasa arınmış."
    )
    return 0


DEFAULT_ANACHRONISM_RE = re.compile(
    r'\b(?:fabrika ayarı|kalibrasyon|yazılım(?!lı)|donanım|kırmızı dur sinyali|yön sinyali|doğa sinyali|kozmik görevli\w*)\b',
    re.IGNORECASE | re.UNICODE,
)
DEFAULT_CIRCULAR_RE = re.compile(
    r'\b(?:secde\w*|mescid\w*|rük[uû]\w*|tevhid\w*|fıtrat\w*|ahiret\w*|tevbe\w*|tövbe\w*|hidayet\w*|vesvese\w*|infak\w*|sal[aâ]t\w*|helal\w*|haram\w*)\b',
    re.IGNORECASE | re.UNICODE,
)
# Kural 14 (Çapraz Kök Kilidi): Kökü ayette geçmeyen çapraz Kur'an köklü ödünç sözcükler
CROSS_ROOT_GUARDS = [
    (re.compile(r'\bşefkat\w*', re.UNICODE), 'ش-ف-ق', 'şefkat'),
    (re.compile(r'\bşafa[kğ]\w*', re.UNICODE), 'ش-ف-ق', 'şafak'),
    (re.compile(r'\bhak(?:k[ıiuüa]\w*|lar\w*|sız\w*|lı\w*|t[ae]\w*)?\b', re.UNICODE), 'ح-ق-ق', 'hak'),
    (re.compile(r'\bhesa[bp]\w*', re.UNICODE), 'ح-س-ب', 'hesap'),
    (re.compile(r'\bsahi[bp]\w*', re.UNICODE), 'ص-ح-ب', 'sahip'),
    (re.compile(r'\bhizmet\w*', re.UNICODE), 'خ-د-م', 'hizmet'),
    (re.compile(r'\bdünya\w*', re.UNICODE), 'د-ن-و', 'dünya'),
    (re.compile(r'\bh[aâ]kim\w*', re.UNICODE), 'ح-ك-م', 'hâkim'),
    (re.compile(r'\bhikmet\w*', re.UNICODE), 'ح-ك-م', 'hikmet'),
    (re.compile(r'\bemanet\w*', re.UNICODE), 'أ-م-ن', 'emanet'),
    (re.compile(r'\bşahi[td]\w*', re.UNICODE), 'ش-ه-د', 'şahit'),
    (re.compile(r'\bşük[üu]r\w*', re.UNICODE), 'ش-ك-ر', 'şükür'),
    (re.compile(r'\bzul[üu]m\w*', re.UNICODE), 'ظ-ل-م', 'zulüm'),
    (re.compile(r'\badalet\w*', re.UNICODE), 'ع-د-ل', 'adalet'),
    (re.compile(r'\bnimet\w*', re.UNICODE), 'ن-ع-م', 'nimet'),
    (re.compile(r'\bgaza[bp]\w*', re.UNICODE), 'غ-ض-ب', 'gazap'),
    (re.compile(r'\brahmet\w*', re.UNICODE), 'ر-ح-م', 'rahmet'),
    (re.compile(r'\baza[bp]\w*', re.UNICODE), 'ع-ذ-ب', 'azap'),
    (re.compile(r'\bfitne\w*', re.UNICODE), 'ف-ت-ن', 'fitne'),
    (re.compile(r'\bhase[td]\w*|\bhasu[td]\w*', re.UNICODE), 'ح-س-د', 'haset'),
    (re.compile(r'\bdevam\w*', re.UNICODE), 'د-و-م', 'devam'),
    (re.compile(r'\basıl\b|\basla\b|\basl[ıi]\w*', re.UNICODE), 'أ-ص-ل', 'asıl/asla'),
    (re.compile(r'\bkusur\w*', re.UNICODE), 'ق-ص-ر', 'kusur'),
    (re.compile(r'\betraf\w*', re.UNICODE), 'ط-ر-ف', 'etraf'),
    (re.compile(r'\btam\b|\btamam\w*', re.UNICODE), 'ت-م-م', 'tam/tamam'),
    (re.compile(r'\bkayı[bp]\w*|\bkayb\w*', re.UNICODE), 'غ-ي-ب', 'kayıp'),
    (re.compile(r'\bhayır\w*|\bhayr[ıia]\w*', re.UNICODE), 'خ-ي-ر', 'hayır'),
    (re.compile(r'\bayı[bp]\w*', re.UNICODE), 'ع-ي-ب', 'ayıp'),
    (re.compile(r'\bşiddet\w*', re.UNICODE), 'ش-د-د', 'şiddet'),
    (re.compile(r'\bvahi?y\w*|\bvahy\w*', re.UNICODE), 'و-ح-ي', 'vahiy'),
    (re.compile(r'\bh[aâ]l(?:i|de|den|ler\w*|inde|ine|iyle|e)?\b', re.UNICODE), 'ح-و-ل', 'hâl'),
    (re.compile(r'\bait\b', re.UNICODE), 'ع-و-د', 'ait'),
    (re.compile(r'\bvaki[td]\w*|\bvakt\w*', re.UNICODE), 'و-ق-ت', 'vakit'),
    (re.compile(r'\bhava(?:ya|da|dan|sı\w*|lar\w*)?\b', re.UNICODE), 'ه-و-ي', 'hava'),
    (re.compile(r'\bzarar\w*', re.UNICODE), 'ض-ر-ر', 'zarar'),
    (re.compile(r'\bkabul\w*', re.UNICODE), 'ق-ب-ل', 'kabul'),
    (re.compile(r'\bnefes\w*', re.UNICODE), 'ن-ف-س', 'nefes'),
    (re.compile(r'\bkal[pb](?:i|in\w*|e|de|den|ler\w*)?\b', re.UNICODE), 'ق-ل-ب', 'kalp'),
    (re.compile(r'\bak[ıi]l\w*|\bakl[ıiu]\w*|\bakla\b', re.UNICODE), 'ع-ق-ل', 'akıl'),
    (re.compile(r'\bsabit\w*', re.UNICODE), 'ث-ب-ت', 'sabit'),
    (re.compile(r'\bhat(?:t[ıia]\w*|lar\w*)?\b', re.UNICODE), 'خ-ط-ط', 'hat'),
    (re.compile(r'\bharca\w*', re.UNICODE), 'خ-ر-ج', 'harcamak'),
    (re.compile(r'\bvadi\w*', re.UNICODE), 'و-د-ي', 'vadi'),
    (re.compile(r'\bterk\w*', re.UNICODE), 'ت-ر-ك', 'terk'),
    (re.compile(r'\bharla\w*|\bharlı\w*', re.UNICODE), 'ح-ر-ر', 'harla/harlı'),
    (re.compile(r'\bmetin\w*|\bmetn\w*', re.UNICODE), 'م-ت-ن', 'metin'),
    (re.compile(r'\bkulp\w*|\bkulb\w*', re.UNICODE), 'ق-ل-ب', 'kulp'),
    (re.compile(r'\bdaire\w*', re.UNICODE), 'د-و-ر', 'daire'),
    (re.compile(r'\bhayvan\w*', re.UNICODE), 'ح-ي-ي', 'hayvan'),
    (re.compile(r'\bhazır\w*', re.UNICODE), 'ح-ض-ر', 'hazır'),
    (re.compile(r'\bufu[kğ]\w*|\bufk\w*', re.UNICODE), 'أ-ف-ق', 'ufuk'),
    (re.compile(r'\bmerkez\w*', re.UNICODE), 'ر-ك-ز', 'merkez'),
    (re.compile(r'\bset(?:i|ti|te|ten|ler\w*)?\b', re.UNICODE), 'س-د-د', 'set'),
    (re.compile(r'\bmasal\w*', re.UNICODE), 'م-ث-ل', 'masal'),
    (re.compile(r'\bseyre[dt]\w*|\bseyir\w*', re.UNICODE), 'س-ي-ر', 'seyretmek'),
    (re.compile(r'\bişaret\w*', re.UNICODE), 'ش-و-ر', 'işaret'),
    (re.compile(r'\badam\w*', re.UNICODE), 'أ-د-م', 'adam'),
    (re.compile(r'\bders\w*', re.UNICODE), 'د-ر-س', 'ders'),
    (re.compile(r'\bkadar\b', re.UNICODE), 'ق-د-ر', 'kadar'),
    (re.compile(r'\bkah[ıi]r\w*|\bkahrol\w*', re.UNICODE), 'ق-ه-ر', 'kahır/kahrol'),
    (re.compile(r'\btabaka\w*', re.UNICODE), 'ط-ب-ق', 'tabaka'),
    (re.compile(r'\bacele\w*', re.UNICODE), 'ع-ج-ل', 'acele'),
    (re.compile(r'\bdarbe\w*', re.UNICODE), 'ض-ر-ب', 'darbe'),
    (re.compile(r'\bhalka\w*', re.UNICODE), 'ح-ل-ق', 'halka'),
    (re.compile(r'\bşeri[td]\w*', re.UNICODE), 'ش-ر-ط', 'şerit'),
    (re.compile(r'\bkib[ir]\w*', re.UNICODE), 'ك-ب-ر', 'kibir'),
    (re.compile(r'\bemin\b', re.UNICODE), 'أ-م-ن', 'emin'),
    (re.compile(r'\bkeder\w*', re.UNICODE), 'ك-د-ر', 'keder'),
    (re.compile(r'\bfazla\w*', re.UNICODE), 'ف-ض-ل', 'fazla'),
    (re.compile(r'\bhain\w*', re.UNICODE), 'خ-و-ن', 'hain'),
    (re.compile(r'\bkale(?:si|sin\w*|ler\w*|ye|de|den)?\b', re.UNICODE), 'ق-ل-ع', 'kale'),
    (re.compile(r'\bcephe\w*', re.UNICODE), 'ج-ب-ه', 'cephe'),
    (re.compile(r'\bhalk\w*', re.UNICODE), 'خ-ل-ق', 'halk'),
    (re.compile(r'\bakraba\w*', re.UNICODE), 'ق-ر-ب', 'akraba'),
    (re.compile(r'\birade\w*', re.UNICODE), 'ر-و-د', 'irade'),
    (re.compile(r'\bredd\w*', re.UNICODE), 'ر-د-د', 'reddetmek'),
    (re.compile(r'\bhırsız\w*', re.UNICODE), 'ح-ر-ص', 'hırsız'),
    (re.compile(r'\bsedef\w*', re.UNICODE), 'ص-د-ف', 'sedef'),
    (re.compile(r'\bsofra\w*', re.UNICODE), 'س-ف-ر', 'sofra'),
    (re.compile(r'\bferah\w*', re.UNICODE), 'ف-ر-ح', 'ferah/ferahlık'),
    (re.compile(r'\bderece\w*', re.UNICODE), 'د-ر-ج', 'derece'),
    (re.compile(r'\bnöbet\w*', re.UNICODE), 'ن-و-ب', 'nöbet'),
    (re.compile(r'\bkılı[f]\w*', re.UNICODE), 'غ-ل-ف', 'kılıf'),
    (re.compile(r'\bsaf\b', re.UNICODE), 'ص-ف-و', 'saf'),
    (re.compile(r'\b[aâ]ciz\w*', re.UNICODE), 'ع-ج-ز', 'aciz'),
    (re.compile(r'\bdiyar\w*', re.UNICODE), 'د-و-ر', 'diyar'),
    (re.compile(r'\bh[aâ]l[aâ]\b', re.UNICODE), 'ح-و-ل', 'hâlâ'),
    (re.compile(r'\b(?:ter)?temiz\w*', re.UNICODE), 'م-ي-ز', 'temiz/tertemiz'),
    (re.compile(r'\bkarar(?:ı|ın\w*|a|da|dan|lar\w*|lı\w*|sız\w*)?\b', re.UNICODE), 'ق-ر-ر', 'karar'),
    (re.compile(r'\bbazı\w*', re.UNICODE), 'ب-ع-ض', 'bazı'),
    (re.compile(r'\brezil\w*', re.UNICODE), 'ر-ذ-ل', 'rezil'),
    (re.compile(r'\bdava(?:sı\w*|ya|da|dan|lar\w*|cı\w*)?\b', re.UNICODE), 'د-ع-و', 'dava/davacı'),
    (re.compile(r'\bsevk\w*', re.UNICODE), 'س-و-ق', 'sevk'),
    (re.compile(r'\bkalabalı[kğ]\w*', re.UNICODE), 'غ-ل-ب', 'kalabalık'),
]
# Kural 14 (Arı Türkçe Önceliği): Anayasada açıkça dışlanan yabancı ödünç fiil/sözcükler
LOANWORD_GUARDS = [
    (re.compile(r'\brab(?:b[iıaeuü]\w*)?\b', re.UNICODE), 'Rab (ر-ب-ب Türkçe çekirdek kullanılmalı)'),
    (re.compile(r'\bbahşed\w*|\bbahşet\w*', re.UNICODE), 'bahşetmek'),
    (re.compile(r'\bdeste[kğ]\w*', re.UNICODE), 'destek'),
    (re.compile(r'\bfakat\b', re.UNICODE), 'fakat'),
    (re.compile(r'\bl[aâ]kin\b', re.UNICODE), 'lakin'),
    (re.compile(r'\bama\b', re.UNICODE), 'ama'),
    (re.compile(r'\bkeşke\b', re.UNICODE), 'keşke'),
    (re.compile(r'\bsütun\w*', re.UNICODE), 'sütun'),
    (re.compile(r'\bmeyve\w*', re.UNICODE), 'meyve'),
    (re.compile(r'\bkeyif\w*|\bkeyf\w*', re.UNICODE), 'keyif'),
    (re.compile(r'\bneşe\w*', re.UNICODE), 'neşe'),
    (re.compile(r'\bzor(?:lu\w*|ba\w*|la\w*)?\b', re.UNICODE), 'zor/zorluk/zorba'),
    (re.compile(r'\bbaht\w*', re.UNICODE), 'baht/bahtsız'),
    (re.compile(r'\bazar\w*', re.UNICODE), 'azar/azarlamak'),
    (re.compile(r'\balay\w*', re.UNICODE), 'alay (Yunanca ödünç)'),
    (re.compile(r'\bserbest\w*', re.UNICODE), 'serbest (Farsça ödünç)'),
    (re.compile(r'\bevla[td]\w*', re.UNICODE), 'evlat (و-ل-د Arapça ödünç)'),
    (re.compile(r'\bderhal\b', re.UNICODE), 'derhal'),
    (re.compile(r'\bamans[ıi]z\w*', re.UNICODE), 'amansız (أ-م-ن Arapça ödünç)'),
    (re.compile(r'\bmürekke[pb]\w*', re.UNICODE), 'mürekkep (ر-ك-ب Arapça ödünç)'),
    (re.compile(r'\bhende[kğ]\w*', re.UNICODE), 'hendek'),
    (re.compile(r'\btaht(?:ı|a|ta|tan|ın\w*|lar\w*)?\b', re.UNICODE), 'taht'),
    (re.compile(r'\bkafes\w*', re.UNICODE), 'kafes'),
    (re.compile(r'\bfiliz\w*', re.UNICODE), 'filiz'),
    (re.compile(r'\bzehir\w*|\bzehr\w*', re.UNICODE), 'zehir'),
    (re.compile(r'\bkayı[td]\w*|\bkayd(?!ır)[ıiae]\w*', re.UNICODE), 'kayıt'),
    (re.compile(r'\bzindan\w*', re.UNICODE), 'zindan'),
    (re.compile(r'\bperde\w*', re.UNICODE), 'perde'),
    (re.compile(r'\btaze\w*', re.UNICODE), 'taze'),
    (re.compile(r'\bhemen\b', re.UNICODE), 'hemen'),
    (re.compile(r'\bharman\w*', re.UNICODE), 'harman'),
    (re.compile(r'\bcimri\w*', re.UNICODE), 'cimri'),
    (re.compile(r'\byaban\w*', re.UNICODE), 'yaban/yabanıl'),
    (re.compile(r'\btortu\w*', re.UNICODE), 'tortu'),
    (re.compile(r'\bzincir\w*', re.UNICODE), 'zincir'),
    (re.compile(r'\bafiyet\w*', re.UNICODE), 'afiyet'),
    (re.compile(r'\bo an\b|\bbir anda\b', re.UNICODE), 'o an / bir anda'),
    (re.compile(r'\bmola\w*', re.UNICODE), 'mola'),
    (re.compile(r'\bkandil\w*', re.UNICODE), 'kandil'),
    (re.compile(r'\btane\w*', re.UNICODE), 'tane'),
    (re.compile(r'\bsera[bp]\w*', re.UNICODE), 'serap'),
    (re.compile(r'\befendi\w*', re.UNICODE), 'efendi'),
    (re.compile(r'\bzaman\w*', re.UNICODE), 'zaman'),
    (re.compile(r'\bsınır\w*', re.UNICODE), 'sınır'),
    (re.compile(r'\bsanki\b', re.UNICODE), 'sanki'),
    (re.compile(r'\bbelki\b', re.UNICODE), 'belki'),
    (re.compile(r'\bhenüz\b', re.UNICODE), 'henüz'),
    (re.compile(r'\bbillur\w*', re.UNICODE), 'billur'),
    (re.compile(r'\bparça\w*', re.UNICODE), 'parça'),
    (re.compile(r'\btemel\w*', re.UNICODE), 'temel'),
    (re.compile(r'\bhem\b', re.UNICODE), 'hem'),
    (re.compile(r'\bdev\b', re.UNICODE), 'dev'),
    (re.compile(r'\bsahte\w*', re.UNICODE), 'sahte'),
    (re.compile(r'\bmeğer\b', re.UNICODE), 'meğer'),
    (re.compile(r'\bteslim\w*', re.UNICODE), 'teslim'),
    (re.compile(r'\bpis(?:li[kğ]\w*|i|tir)?\b', re.UNICODE), 'pis/pislik'),
    (re.compile(r'\bina[td]\w*', re.UNICODE), 'inat'),
    (re.compile(r'\bkafa\w*', re.UNICODE), 'kafa'),
    (re.compile(r'\bkefil\w*', re.UNICODE), 'kefil'),
    (re.compile(r'\bitiraf\w*', re.UNICODE), 'itiraf'),
    (re.compile(r'\bhazine\w*', re.UNICODE), 'hazine'),
    (re.compile(r'\bticaret\w*', re.UNICODE), 'ticaret'),
    (re.compile(r'\bl[üu]t[uü]?f\w*', re.UNICODE), 'lütuf'),
    (re.compile(r'\bsayesinde\b', re.UNICODE), 'sayesinde'),
    (re.compile(r'\bniyet\w*', re.UNICODE), 'niyet'),
    (re.compile(r'\bpaça\w*', re.UNICODE), 'paça'),
    (re.compile(r'\bkenar\w*', re.UNICODE), 'kenar'),
    (re.compile(r'\barşın\w*', re.UNICODE), 'arşın'),
    (re.compile(r'\bdost\w*', re.UNICODE), 'dost'),
    (re.compile(r'\bşah\b', re.UNICODE), 'şah'),
    (re.compile(r'\buzuv\w*|\buzv\w*', re.UNICODE), 'uzuv'),
    (re.compile(r'\bhedef\w*', re.UNICODE), 'hedef'),
    (re.compile(r'\bsatır\w*', re.UNICODE), 'satır'),
    (re.compile(r'\btomar\w*', re.UNICODE), 'tomar'),
    (re.compile(r'\bduvar\w*', re.UNICODE), 'duvar'),
    (re.compile(r'\bdüşman\w*', re.UNICODE), 'düşman'),
    (re.compile(r'\bdürüst\w*', re.UNICODE), 'dürüst'),
    (re.compile(r'\bçirkin\w*', re.UNICODE), 'çirkin'),
    (re.compile(r'\bbağış\w*', re.UNICODE), 'bağış/bağışla'),
    (re.compile(r'\bvazgeç\w*', re.UNICODE), 'vazgeç'),
    (re.compile(r'\bherhangi\b', re.UNICODE), 'herhangi'),
    (re.compile(r'\bcinsel\w*', re.UNICODE), 'cinsel'),
    (re.compile(r'\beziyet\w*', re.UNICODE), 'eziyet'),
    (re.compile(r'\bibri[kğ]\w*', re.UNICODE), 'ibrik'),
    (re.compile(r'\bsarhoş\w*', re.UNICODE), 'sarhoş'),
    (re.compile(r'\bsedir\w*', re.UNICODE), 'sedir'),
    (re.compile(r'\bkesif\w*', re.UNICODE), 'kesif'),
    (re.compile(r'\btohum\w*', re.UNICODE), 'tohum'),
    (re.compile(r'\bmuz\b|\bmuzlar\w*', re.UNICODE), 'muz'),
    (re.compile(r'\btahta\w*', re.UNICODE), 'tahta'),
    (re.compile(r'\bküstah\w*', re.UNICODE), 'küstah'),
    (re.compile(r'\bçeşi[td]\w*', re.UNICODE), 'çeşit'),
    (re.compile(r'\bçift\w*', re.UNICODE), 'çift'),
    (re.compile(r'\bhuy\w*', re.UNICODE), 'huy'),
    (re.compile(r'\bkul(?:u|un\w*|a|da|dan|lar\w*|luk\w*|dur|um|sun\w*)?\b', re.UNICODE), 'kul (ع-ب-د kanonik karşılığı kullanılmalı)'),
    (re.compile(r'\bmuştu\w*', re.UNICODE), 'muştu/muştula'),
    (re.compile(r'\bfalcı\w*', re.UNICODE), 'falcı'),
    (re.compile(r'\bmerdiven\w*', re.UNICODE), 'merdiven'),
    (re.compile(r'\bkütle\w*', re.UNICODE), 'kütle'),
    (re.compile(r'\bhasta\w*', re.UNICODE), 'hasta/hastalık'),
    (re.compile(r'\bkör(?:ü|e|ler\w*|lü[kğ]\w*|leş\w*)?\b', re.UNICODE), 'kör'),
    (re.compile(r'\bhoş(?:a|u|un\w*|lan\w*)?\b', re.UNICODE), 'hoş'),
    (re.compile(r'\bleke\w*', re.UNICODE), 'leke'),
    (re.compile(r'\bpişman\w*', re.UNICODE), 'pişman'),
    (re.compile(r'\bzaten\b', re.UNICODE), 'zaten'),
    (re.compile(r'\bcan(?:ı|ın\w*|a|da|dan|lar\w*)?\b', re.UNICODE), 'can'),
    (re.compile(r'\bmutlak\w*', re.UNICODE), 'mutlak'),
    (re.compile(r'\bdaima\b', re.UNICODE), 'daima'),
    (re.compile(r'\bebed[iî]\w*', re.UNICODE), 'ebedî'),
    (re.compile(r'\bmerhamet\w*', re.UNICODE), 'merhamet'),
    (re.compile(r'\bşer(?:r[iıae]\w*|den|de|le|ler\w*)?\b', re.UNICODE), 'şer'),
    (re.compile(r'\bvesvese\w*', re.UNICODE), 'vesvese'),
    (re.compile(r'\bkin(?:i|e|de|den|le|li|siz)?\b', re.UNICODE), 'kin'),
    (re.compile(r'\bhiç(?:bir\w*|kimse\w*)?\b', re.UNICODE), 'hiç'),
    (re.compile(r'\bher\b', re.UNICODE), 'her'),
    (re.compile(r'(?<!\bde )\bki\b', re.UNICODE), 'ki'),
    (re.compile(r'\belbette\b', re.UNICODE), 'elbette'),
    (re.compile(r'\bbizzat\b', re.UNICODE), 'bizzat'),
    (re.compile(r'\bta\b', re.UNICODE), 'ta'),
    (re.compile(r'\bhoşnut\w*', re.UNICODE), 'hoşnut'),
    (re.compile(r'\bren[kg]\w*', re.UNICODE), 'renk'),
    (re.compile(r'\bhafif\w*', re.UNICODE), 'hafif'),
    (re.compile(r'\bkil(?:i|den|li|e|ler\w*)?\b', re.UNICODE), 'kil'),
    (re.compile(r'\bcömer[td]\w*', re.UNICODE), 'cömert'),
    (re.compile(r'\bonur\w*', re.UNICODE), 'onur'),
    (re.compile(r'\bkalem\w*', re.UNICODE), 'kalem'),
    (re.compile(r'\byahut\b', re.UNICODE), 'yahut'),
    (re.compile(r'\beğer\b', re.UNICODE), 'eğer'),
    (re.compile(r'\bperçem\w*', re.UNICODE), 'perçem'),
    (re.compile(r'\bsayfa\w*', re.UNICODE), 'sayfa'),
    (re.compile(r'\bbahçe\w*', re.UNICODE), 'bahçe'),
    (re.compile(r'\bhaber\w*', re.UNICODE), 'haber'),
    (re.compile(r'\bçünkü\b', re.UNICODE), 'çünkü'),
    (re.compile(r'\bsabah\w*', re.UNICODE), 'sabah'),
    (re.compile(r'\bnankör\w*', re.UNICODE), 'nankör'),
    (re.compile(r'\bcevher\w*', re.UNICODE), 'cevher'),
    (re.compile(r'\bvekil\w*', re.UNICODE), 'vekil'),
    (re.compile(r'\banahtar\w*', re.UNICODE), 'anahtar'),
    (re.compile(r'\bsaat\w*', re.UNICODE), 'saat'),
    (re.compile(r'\bücre[td]\w*', re.UNICODE), 'ücret'),
    (re.compile(r'\bmüh[üu]r\w*|\bmühr\w*', re.UNICODE), 'mühür'),
    (re.compile(r'\bkavga\w*', re.UNICODE), 'kavga'),
    (re.compile(r'\bsimetri\w*', re.UNICODE), 'simetrik'),
    (re.compile(r'\busta\w*', re.UNICODE), 'usta'),
    (re.compile(r'\bdeme[td](?:i|in\w*|e|te|ten|ler\w*)?\b', re.UNICODE), 'demet'),
    (re.compile(r'\bgidişa[td]\w*', re.UNICODE), 'gidişat'),
    (re.compile(r'\bbelde\w*', re.UNICODE), 'belde'),
    (re.compile(r'\brahat\w*', re.UNICODE), 'rahat'),
    (re.compile(r'\bzerre\w*', re.UNICODE), 'zerre'),
    (re.compile(r'\blime\b', re.UNICODE), 'lime'),
    (re.compile(r'\bzırh\w*', re.UNICODE), 'zırh'),
    (re.compile(r'\bheykel\w*', re.UNICODE), 'heykel'),
    (re.compile(r'\bhavuz\w*', re.UNICODE), 'havuz'),
    (re.compile(r'\bbent\w*', re.UNICODE), 'bent'),
    (re.compile(r'\bşiir\w*', re.UNICODE), 'şiir'),
    (re.compile(r'\bsevk\w*', re.UNICODE), 'sevk'),
    (re.compile(r'\b(?:bem)?beyaz\w*', re.UNICODE), 'beyaz/bembeyaz'),
]


def verify_meal_data(corpus=None, locked_roots=None, anachronism_re=None, circular_re=None):
    """
    Faz 2 Meal çıktıları (data/meal/) için tek kaynaklı bütünlük, Rasm, korpus kök,
    Kural 13 (parantez yasağı), Kural 14 (Arı Türkçe & Çapraz Kök Kilidi) ve Tabula Rasa denetimi.
    """
    errors = []
    meal_dir = os.path.join(DATA_DIR, 'meal')
    if not os.path.isdir(meal_dir):
        return errors, ""

    if corpus is None:
        corpus = QuranCorpus()
    if locked_roots is None:
        with open(os.path.join(DATA_DIR, 'locked_roots.json'), 'r', encoding='utf-8') as f:
            locked_roots = json.load(f).get('locked_roots', {})
    if anachronism_re is None:
        anachronism_re = DEFAULT_ANACHRONISM_RE
    if circular_re is None:
        circular_re = DEFAULT_CIRCULAR_RE

    meal_index_path = os.path.join(meal_dir, 'meal_index.json')
    quran_meal_path = os.path.join(meal_dir, 'quran_meal.json')
    surahs_dir = os.path.join(meal_dir, 'surahs')
    if not os.path.exists(meal_index_path) or not os.path.exists(quran_meal_path):
        errors.append("data/meal/ içinde meal_index.json veya quran_meal.json eksik")
        return errors, ""

    with open(meal_index_path, 'r', encoding='utf-8') as f:
        meal_index = json.load(f)
    with open(quran_meal_path, 'r', encoding='utf-8') as f:
        quran_meal = json.load(f)

    corpus_ayah_roots = defaultdict(set)
    for bw, occs in corpus.roots_map.items():
        ar_r = to_arabic_root(bw)
        for occ in occs:
            corpus_ayah_roots[(occ['s'], occ['a'])].add(ar_r)
    corpus_surah_counts = defaultdict(int)
    for (cs, _ca) in corpus.ayahs_uthmani.keys():
        corpus_surah_counts[cs] += 1

    flat = quran_meal.get('ayahs_flat', {})
    index_surahs = meal_index.get('surahs', {})
    qm_surahs = quran_meal.get('surahs', {})

    if set(index_surahs.keys()) != set(qm_surahs.keys()):
        errors.append(
            f"meal_index.json ile quran_meal.json sure anahtarları uyumsuz: "
            f"{sorted(index_surahs.keys())} != {sorted(qm_surahs.keys())}"
        )

    registered_files = {os.path.basename(v.get('file', '')) for v in index_surahs.values()}
    if os.path.isdir(surahs_dir):
        disk_files = {fn for fn in os.listdir(surahs_dir) if fn.endswith('.json')}
        orphans = sorted(disk_files - registered_files)
        if orphans:
            errors.append(f"meal_index.json içinde kayıtlı olmayan sure dosyaları var: {orphans}")

    expected_flat_refs = set()
    actual_completed_surahs = 0
    actual_completed_ayahs = 0

    for s_key, s_meta in index_surahs.items():
        s_file = os.path.join(meal_dir, s_meta['file'])
        if not os.path.exists(s_file):
            errors.append(f"Eksik sure meal dosyası: {s_file}")
            continue
        with open(s_file, 'r', encoding='utf-8') as sf:
            s_doc = json.load(sf)
        if qm_surahs.get(s_key) != s_doc:
            errors.append(f"quran_meal.json[{s_key}] ile {s_meta['file']} uyumsuz")

        doc_meta = s_doc.get('meta', {})
        s_expected_num = int(s_key)
        if doc_meta.get('surah') != s_expected_num or s_meta.get('surah') != s_expected_num:
            errors.append(f"{s_meta['file']} sure numarası ({doc_meta.get('surah')}) anahtar ({s_key}) ile uyumsuz")

        ayahs_list = s_doc.get('ayahs', [])
        if doc_meta.get('ayah_count') != len(ayahs_list) or s_meta.get('ayah_count') != len(ayahs_list):
            errors.append(
                f"{s_meta['file']} ayah_count ({doc_meta.get('ayah_count')}/{s_meta.get('ayah_count')}) "
                f"gerçek ayet sayısıyla ({len(ayahs_list)}) uyumsuz"
            )

        ayah_nums = [it.get('ayah') for it in ayahs_list]
        if len(ayah_nums) != len(set(ayah_nums)):
            errors.append(f"{s_meta['file']} içinde mükerrer ayet numarası var")
        if s_meta.get('status') == 'completed':
            exp_total = corpus_surah_counts[s_expected_num]
            if ayah_nums != list(range(1, exp_total + 1)):
                errors.append(
                    f"{s_meta['file']} status='completed' ancak ayet listesi 1..{exp_total} ile birebir eşleşmiyor"
                )
            actual_completed_surahs += 1

        actual_completed_ayahs += len(ayahs_list)
        surah_unique_roots = set()

        for item in ayahs_list:
            s_num, a_num = item['surah'], item['ayah']
            ref = item['ref']
            if s_num != s_expected_num or ref != f"{s_num}:{a_num}":
                errors.append(f"{s_meta['file']} hatalı ayet kimliği: surah={s_num}, ayah={a_num}, ref={ref}")
            expected_flat_refs.add(ref)

            expected_u = strip_surah_basmala(corpus.ayahs_uthmani.get((s_num, a_num), ''), s_num, a_num)
            if item.get('arabic_uthmani') != expected_u:
                errors.append(f"{s_meta['file']} {ref} arabic_uthmani uyumsuz")
            if item.get('rasm') != strip_tashkeel(expected_u):
                errors.append(f"{s_meta['file']} {ref} rasm uyumsuz")

            listed_roots = item.get('roots_arabic', [])
            actual_roots = corpus_ayah_roots.get((s_num, a_num), set())
            if set(listed_roots) != actual_roots:
                errors.append(
                    f"{s_meta['file']} {ref} roots_arabic korpusla uyumsuz: "
                    f"listed={sorted(set(listed_roots))}, corpus={sorted(actual_roots)}"
                )
            for lr in listed_roots:
                if lr not in locked_roots:
                    errors.append(f"{s_meta['file']} {ref} kilitli olmayan kök içeriyor: {lr}")
            surah_unique_roots.update(actual_roots)

            tr_meal = item.get('meal_turkish', '')
            if not tr_meal.strip():
                errors.append(f"{s_meta['file']} {ref} meal_turkish boş")
            if flat.get(ref) != tr_meal:
                errors.append(f"quran_meal.json ayahs_flat[{ref}] uyumsuz")
            if '(' in tr_meal or ')' in tr_meal:
                errors.append(f"{s_meta['file']} {ref} meal_turkish Kural 13 (parantez yasağı) ihlali içeriyor")
            m_hits = find_forbidden_terms(tr_meal)
            if m_hits:
                errors.append(f"{s_meta['file']} {ref} meal_turkish yasaklı terim içeriyor: {sorted(set(m_hits))}")
            m_anach = anachronism_re.findall(tr_meal)
            if m_anach:
                errors.append(f"{s_meta['file']} {ref} meal_turkish 21. yüzyıl jargonu içeriyor: {sorted(set(m_anach))}")
            tr_low = tr_meal.replace('İ', 'i').replace('I', 'ı').lower()
            m_circ = circular_re.findall(tr_low)
            if m_circ:
                errors.append(f"{s_meta['file']} {ref} meal_turkish döngüsel terim içeriyor: {sorted(set(m_circ))}")
            for cr_re, cr_root, cr_label in CROSS_ROOT_GUARDS:
                if cr_root not in actual_roots and cr_re.search(tr_low):
                    errors.append(
                        f"{s_meta['file']} {ref} meal_turkish Kural 14 Çapraz Kök Kilidi ihlali: "
                        f"'{cr_label}' ({cr_root} kökü bu ayette geçmiyor)"
                    )
            for lw_re, lw_label in LOANWORD_GUARDS:
                if lw_re.search(tr_low):
                    errors.append(
                        f"{s_meta['file']} {ref} meal_turkish Kural 14 Arı Türkçe ihlali: '{lw_label}'"
                    )
            for audit_field in ('council_notes', 'audit_stage_1', 'audit_stage_2'):
                if not item.get(audit_field, '').strip():
                    errors.append(f"{s_meta['file']} {ref} zorunlu İki Kademeli Denetim alanı boş: {audit_field}")

        if doc_meta.get('unique_roots_count') != len(surah_unique_roots):
            errors.append(
                f"{s_meta['file']} unique_roots_count ({doc_meta.get('unique_roots_count')}) "
                f"korpusla ({len(surah_unique_roots)}) uyumsuz"
            )

    if set(flat.keys()) != expected_flat_refs:
        errors.append("quran_meal.json ayahs_flat anahtarları sure dosyalarıyla birebir örtüşmüyor")

    for meta_label, meta_obj in (('meal_index.json', meal_index.get('meta', {})), ('quran_meal.json', quran_meal.get('meta', {}))):
        if meta_obj.get('completed_surahs_count') != actual_completed_surahs:
            errors.append(
                f"{meta_label} completed_surahs_count ({meta_obj.get('completed_surahs_count')}) "
                f"gerçek değerle ({actual_completed_surahs}) uyumsuz"
            )
        if meta_obj.get('completed_ayahs_count') != actual_completed_ayahs:
            errors.append(
                f"{meta_label} completed_ayahs_count ({meta_obj.get('completed_ayahs_count')}) "
                f"gerçek değerle ({actual_completed_ayahs}) uyumsuz"
            )
        if meta_obj.get('total_surahs') != 114 or meta_obj.get('total_ayahs') != 6236:
            errors.append(f"{meta_label} total_surahs/total_ayahs (114/6236) hatalı")

    # Tek dosya DENETIM_NOTLARI.md ve web uyumlu audit_notes.json senkronizasyon kontrolü
    from build_meal import build_audit_notes_json, render_audit_notes_markdown
    loaded_for_audit = []
    for s_key in sorted(index_surahs.keys(), key=lambda x: int(x)):
        s_meta = index_surahs[s_key]
        if s_key in qm_surahs:
            loaded_for_audit.append((int(s_key), s_meta['file'], qm_surahs[s_key]))

    audit_notes_path = os.path.join(meal_dir, 'DENETIM_NOTLARI.md')
    if not os.path.exists(audit_notes_path):
        errors.append("data/meal/DENETIM_NOTLARI.md eksik (python3 tools/build_meal.py çalıştırılmalı)")
    else:
        expected_md = render_audit_notes_markdown(loaded_for_audit, actual_completed_surahs, actual_completed_ayahs)
        with open(audit_notes_path, 'r', encoding='utf-8') as af:
            actual_md = af.read()
        if actual_md != expected_md:
            errors.append("data/meal/DENETIM_NOTLARI.md güncel değil (python3 tools/build_meal.py ile yenilenmeli)")

    audit_notes_json_path = os.path.join(meal_dir, 'audit_notes.json')
    if not os.path.exists(audit_notes_json_path):
        errors.append("data/meal/audit_notes.json eksik (python3 tools/build_meal.py çalıştırılmalı)")
    else:
        shared_meta = {
            'title': "Sıfır Önyargılı Mesânî Kur'an Meali (Tabula Rasa Faz 2)",
            'version': '1.0',
            'completed_surahs_count': actual_completed_surahs,
            'completed_ayahs_count': actual_completed_ayahs,
            'total_surahs': 114,
            'total_ayahs': 6236,
        }
        expected_audit_json = build_audit_notes_json(loaded_for_audit, shared_meta)
        with open(audit_notes_json_path, 'r', encoding='utf-8') as ajf:
            actual_audit_json = json.load(ajf)
        if actual_audit_json != expected_audit_json:
            errors.append("data/meal/audit_notes.json güncel değil (python3 tools/build_meal.py ile yenilenmeli)")

    # phrase_glossary.json bütünlük ve kök kilidi kontrolü
    glossary_path = os.path.join(meal_dir, 'phrase_glossary.json')
    if os.path.exists(glossary_path):
        with open(glossary_path, 'r', encoding='utf-8') as gf:
            glossary = json.load(gf)
        for g_root in glossary.get('roots', {}).keys():
            if g_root not in locked_roots:
                errors.append(f"phrase_glossary.json kilitli olmayan kök içeriyor: {g_root}")
        for phr_ar, phr_meta in glossary.get('phrases', {}).items():
            phr_tr = phr_meta.get('turkish', '')
            p_hits = find_forbidden_terms(phr_tr)
            if p_hits:
                errors.append(f"phrase_glossary.json[{phr_ar}] yasaklı terim içeriyor: {sorted(set(p_hits))}")

    meal_summary = f", Faz 2 meal ({actual_completed_surahs}/114 tam sure, {actual_completed_ayahs}/6236 ayet)"
    return errors, meal_summary


if __name__ == '__main__':
    raise SystemExit(verify_all(strict_kavramlar='--strict-kavramlar' in sys.argv[1:]))
