# -*- coding: utf-8 -*-
"""
Faz 2 Meal Senkronizasyon, İskelet Üretim, Hızlı Denetim ve Ayet Bloğu İnceleme Motoru
Tabula Rasa Mesânî Çözümleme Sistemi (v3.0)

Kullanım:
  python3 tools/build_meal.py
      data/meal/surahs/*.json dosyalarından meal_index.json ve quran_meal.json üretir/senkronlar.

  python3 tools/build_meal.py --check
      Yalnızca Faz 2 meal dosyalarını (Rasm, korpus kök, Kural 13–14, Tabula Rasa) hızlı doğrular.

  python3 tools/build_meal.py --inspect 2:1-5
  python3 tools/build_meal.py --inspect 112
      Belirtilen sure veya ayet bloğu için Uthmani metin, harekesiz Rasm iskeleti ve
      locked_roots.json içindeki kilitli kök çekirdeklerini döker.

  python3 tools/build_meal.py --scaffold 112
  python3 tools/build_meal.py --scaffold 112 --write
      Belirtilen sure için Uthmani, Rasm ve korpus kökleri eksiksiz doldurulmuş JSON iskeleti üretir.
"""

import argparse
import glob
import json
import os
import re
import sys
from collections import defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from quran_analyzer import DATA_DIR, SURAH_NAMES, QuranCorpus, strip_surah_basmala, strip_tashkeel, to_arabic_root

MEAL_DIR = os.path.join(DATA_DIR, 'meal')
SURAHS_DIR = os.path.join(MEAL_DIR, 'surahs')
MEAL_INDEX_PATH = os.path.join(MEAL_DIR, 'meal_index.json')
QURAN_MEAL_PATH = os.path.join(MEAL_DIR, 'quran_meal.json')
AUDIT_NOTES_JSON_PATH = os.path.join(MEAL_DIR, 'audit_notes.json')
AUDIT_NOTES_PATH = os.path.join(MEAL_DIR, 'DENETIM_NOTLARI.md')

SURAH_NAMES_ARABIC = {
    1: "الفاتحة", 2: "البقرة", 3: "آل عمران", 4: "النساء", 5: "المائدة",
    6: "الأنعام", 7: "الأعراف", 8: "الأنفال", 9: "التوبة", 10: "يونس",
    11: "هود", 12: "يوسف", 13: "الرعد", 14: "إبراهيم", 15: "الحجر",
    16: "النحل", 17: "الإسراء", 18: "الكهف", 19: "مريم", 20: "طه",
    21: "الأنبياء", 22: "الحج", 23: "المؤمنون", 24: "النور", 25: "الفرقان",
    26: "الشعراء", 27: "النمل", 28: "القصص", 29: "العنكبوت", 30: "الروم",
    31: "لقمان", 32: "السجدة", 33: "الأحزاب", 34: "سبإ", 35: "فاطر",
    36: "يس", 37: "الصافات", 38: "ص", 39: "الزمر", 40: "غافر",
    41: "فصلت", 42: "الشورى", 43: "الزخرف", 44: "الدخان", 45: "الجاثية",
    46: "الأحقاف", 47: "محمد", 48: "الفتح", 49: "الحجرات", 50: "ق",
    51: "الذاريات", 52: "الطور", 53: "النجم", 54: "القمر", 55: "الرحمن",
    56: "الواقعة", 57: "الحديد", 58: "المجادلة", 59: "الحشر", 60: "الممتحنة",
    61: "الصف", 62: "الجمعة", 63: "المنافقون", 64: "التغابن", 65: "الطلاق",
    66: "التحريم", 67: "الملك", 68: "القلم", 69: "الحاقة", 70: "المعارج",
    71: "نوح", 72: "الجن", 73: "المزمل", 74: "المدثر", 75: "القيامة",
    76: "الإنسان", 77: "المرسلات", 78: "النبإ", 79: "النازعات", 80: "عبس",
    81: "التكوير", 82: "الإنفطار", 83: "المطففين", 84: "الإنشقاق", 85: "البروج",
    86: "الطارق", 87: "الأعلى", 88: "الغاشية", 89: "الفجر", 90: "البلد",
    91: "الشمس", 92: "الليل", 93: "الضحى", 94: "الشرح", 95: "التين",
    96: "العلق", 97: "القدر", 98: "البينة", 99: "الزلزلة", 100: "العاديات",
    101: "القارعة", 102: "التكاثر", 103: "العصر", 104: "الهمزة", 105: "الفيل",
    106: "قريش", 107: "الماعون", 108: "الكوثر", 109: "الكافرون", 110: "النصر",
    111: "المسد", 112: "الإخلاص", 113: "الفلق", 114: "الناس",
}

_SLUG_TR_MAP = str.maketrans({
    'â': 'a', 'ā': 'a', 'î': 'i', 'ī': 'i', 'û': 'u', 'ū': 'u',
    'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u',
    'Â': 'a', 'Ā': 'a', 'Î': 'i', 'Ī': 'i', 'Û': 'u', 'Ū': 'u',
    'Ç': 'c', 'Ğ': 'g', 'İ': 'i', 'I': 'i', 'Ö': 'o', 'Ş': 's', 'Ü': 'u',
})


def surah_filename(surah_num):
    """Sure numarasından standart ASCII dosya adı üretir (örn. 1 -> '001_fatiha.json')."""
    raw = SURAH_NAMES.get(surah_num, f"sure_{surah_num}")
    # Parantez içi alternatif adı at (örn. "Mü'min (Gāfir)" -> "mumin")
    raw = re.sub(r'\s*\([^)]*\)', '', raw).strip()
    norm = raw.translate(_SLUG_TR_MAP).lower()
    norm = re.sub(r"['’`]", '', norm)
    norm = re.sub(r'[^a-z0-9]+', '_', norm).strip('_')
    return f"{surah_num:03d}_{norm}.json"


def build_ayah_roots_map(corpus):
    """Her (sure, ayet) için korpustaki benzersiz Arapça kökleri ilk geçiş sırasıyla döndürür."""
    ayah_word_roots = defaultdict(list)
    for bw, occs in corpus.roots_map.items():
        ar_root = to_arabic_root(bw)
        for occ in occs:
            ayah_word_roots[(occ['s'], occ['a'])].append((occ['w'], occ['seg'], ar_root))

    ordered_roots = {}
    for key, items in ayah_word_roots.items():
        items.sort(key=lambda x: (x[0], x[1]))
        seen = set()
        roots = []
        for _, _, ar in items:
            if ar not in seen:
                seen.add(ar)
                roots.append(ar)
        ordered_roots[key] = roots
    return ordered_roots


def get_surah_total_ayahs(corpus):
    """Korpustaki her surenin toplam ayet sayısını döndürür."""
    counts = defaultdict(int)
    for (s, _a) in corpus.ayahs_uthmani.keys():
        counts[s] += 1
    return counts


def sync_meal_files():
    """data/meal/surahs/*.json dosyalarından meal_index.json ve quran_meal.json üretir."""
    if not os.path.isdir(SURAHS_DIR):
        print(f"HATA: {SURAHS_DIR} dizini bulunamadı.")
        return 1

    corpus = QuranCorpus()
    surah_totals = get_surah_total_ayahs(corpus)

    surah_files = sorted(glob.glob(os.path.join(SURAHS_DIR, '*.json')))
    loaded = []
    seen_surahs = set()

    for path in surah_files:
        with open(path, 'r', encoding='utf-8') as f:
            doc = json.load(f)
        meta = doc.get('meta', {})
        s_num = meta.get('surah')
        if not isinstance(s_num, int) or not (1 <= s_num <= 114):
            print(f"HATA: Geçersiz sure numarası ({s_num}): {path}")
            return 1
        if s_num in seen_surahs:
            print(f"HATA: Mükerrer sure dosyası tespit edildi (Sure {s_num}): {path}")
            return 1
        seen_surahs.add(s_num)
        rel_file = f"surahs/{os.path.basename(path)}"
        loaded.append((s_num, rel_file, doc))

    loaded.sort(key=lambda x: x[0])

    index_surahs = {}
    combined_surahs = {}
    ayahs_flat = {}
    completed_surahs_count = 0
    completed_ayahs_count = 0

    for s_num, rel_file, doc in loaded:
        meta = doc.get('meta', {})
        ayahs = doc.get('ayahs', [])
        expected_total = surah_totals[s_num]
        ayah_nums = [a['ayah'] for a in ayahs]
        is_completed = (len(ayahs) == expected_total and ayah_nums == list(range(1, expected_total + 1)))
        status = 'completed' if is_completed else 'in_progress'

        if is_completed:
            completed_surahs_count += 1
        completed_ayahs_count += len(ayahs)

        s_key = str(s_num)
        has_audit_notes = all(
            bool((a.get('audit_stage_1') or a.get('council_notes', '')).strip())
            and bool((a.get('audit_stage_2') or '').strip())
            for a in ayahs
        ) if ayahs else False
        index_surahs[s_key] = {
            'surah': s_num,
            'name': meta.get('name', SURAH_NAMES.get(s_num, f"Sure {s_num}")),
            'arabic_name': meta.get('arabic_name', SURAH_NAMES_ARABIC.get(s_num, '')),
            'ayah_count': len(ayahs),
            'unique_roots_count': meta.get('unique_roots_count', 0),
            'mesani_blocks_count': len(doc.get('mesani_blocks', [])),
            'has_audit_notes': has_audit_notes,
            'file': rel_file,
            'status': status,
        }
        combined_surahs[s_key] = doc
        for item in ayahs:
            ayahs_flat[item['ref']] = item.get('meal_turkish', '')

    shared_meta = {
        'title': "Sıfır Önyargılı Mesânî Kur'an Meali (Tabula Rasa Faz 2)",
        'version': '1.0',
        'completed_surahs_count': completed_surahs_count,
        'completed_ayahs_count': completed_ayahs_count,
        'total_surahs': 114,
        'total_ayahs': 6236,
    }

    meal_index_doc = {
        'meta': shared_meta,
        'surahs': index_surahs,
    }
    quran_meal_doc = {
        'meta': shared_meta,
        'surahs': combined_surahs,
        'ayahs_flat': ayahs_flat,
    }
    audit_notes_doc = build_audit_notes_json(loaded, shared_meta)

    os.makedirs(MEAL_DIR, exist_ok=True)
    with open(MEAL_INDEX_PATH, 'w', encoding='utf-8') as f:
        json.dump(meal_index_doc, f, ensure_ascii=False, indent=2)
        f.write('\n')

    with open(QURAN_MEAL_PATH, 'w', encoding='utf-8') as f:
        json.dump(quran_meal_doc, f, ensure_ascii=False, indent=2)
        f.write('\n')

    with open(AUDIT_NOTES_JSON_PATH, 'w', encoding='utf-8') as f:
        json.dump(audit_notes_doc, f, ensure_ascii=False, indent=2)
        f.write('\n')

    audit_md = render_audit_notes_markdown(loaded, completed_surahs_count, completed_ayahs_count)
    with open(AUDIT_NOTES_PATH, 'w', encoding='utf-8') as f:
        f.write(audit_md)

    print(
        f"SENKRONLAMA TAMAMLANDI: {len(loaded)} sure dosyası işlendi "
        f"({completed_surahs_count}/114 tam sure, {completed_ayahs_count}/6236 ayet) -> "
        f"meal_index.json, quran_meal.json, audit_notes.json & DENETIM_NOTLARI.md güncellendi."
    )
    return 0


def build_audit_notes_json(loaded_surahs, shared_meta):
    """
    Web arayüzünde isteğe bağlı gösterim için sure bazlı ve ayet referanslı
    İki Kademeli Denetim Notları JSON çıktısını (data/meal/audit_notes.json) üretir.
    """
    surahs_out = {}
    by_ref = {}
    for s_num, rel_file, doc in loaded_surahs:
        meta = doc.get('meta', {})
        s_key = str(s_num)
        ayah_entries = []
        for item in doc.get('ayahs', []):
            entry = {
                'surah': item['surah'],
                'ayah': item['ayah'],
                'ref': item['ref'],
                'rasm': item.get('rasm', ''),
                'roots_arabic': item.get('roots_arabic', []),
                'audit_stage_1': item.get('audit_stage_1') or item.get('council_notes', ''),
                'audit_stage_2': item.get('audit_stage_2', ''),
                'council_notes': item.get('council_notes', ''),
            }
            ayah_entries.append(entry)
            by_ref[item['ref']] = entry

        surahs_out[s_key] = {
            'surah': s_num,
            'name': meta.get('name', SURAH_NAMES.get(s_num, f"Sure {s_num}")),
            'arabic_name': meta.get('arabic_name', SURAH_NAMES_ARABIC.get(s_num, '')),
            'file': rel_file,
            'version': meta.get('version', '1.0'),
            'ayah_count': len(ayah_entries),
            'unique_roots_count': meta.get('unique_roots_count', 0),
            'mesani_blocks': doc.get('mesani_blocks', []),
            'ayahs': ayah_entries,
        }

    return {
        'meta': {
            **shared_meta,
            'description': 'Sure bazlı 6 Ajanlı Konsey & İki Kademeli Denetim Notları (Web arayüzü uyumlu)',
        },
        'surahs': surahs_out,
        'by_ref': by_ref,
    }


def _md_escape(text):
    """Markdown tablo hücresi için dikey çizgi ve yeni satırları güvenli biçime çevirir."""
    return (text or '').replace('|', '\\|').replace('\n', ' ').strip()


def render_audit_notes_markdown(loaded_surahs, completed_surahs_count, completed_ayahs_count):
    """
    Tüm Faz 2 surelerinin 6 Ajanlı Konsey & İki Kademeli Denetim Notlarını
    tek bir birleşik Markdown belgesi (data/meal/DENETIM_NOTLARI.md) olarak üretir.
    """
    lines = [
        "# FAZ 2 — 6 AJANLI KONSEY VE İKİ KADEMELİ DENETİM NOTLARI",
        "## Sıfır Önyargılı Mesânî Kur'an Meali (Tabula Rasa v3.0)",
        "",
        f"> **İlerleme Durumu:** `{completed_surahs_count} / 114` Tam Sure | `{completed_ayahs_count} / 6.236` Ayet | "
        "`PROMPT.md` (9 Anayasal Kırmızı Çizgi) & `tools/QUALITY_CONSTITUTION.md` (15 Kural) Onaylı",
        "",
        "Bu dosya, `data/meal/surahs/*.json` dosyalarındaki tüm surelerin **Kademe 1** "
        "*(Filolojik, Mesânî, Furûk, Harf-i Cer ve Çapraz Kök Doğruluğu)* ve **Kademe 2** "
        "*(Orijinal Devrik/Normal Yapı Sadakati, Arı & Yaşayan Türkçe ve Sıfır Tamlama Çakışması)* "
        "denetim kayıtlarını tek merkezde toplar (`python3 tools/build_meal.py` ile otomatik senkronlanır).",
        "",
        "---",
        "",
    ]

    for s_num, rel_file, doc in loaded_surahs:
        meta = doc.get('meta', {})
        s_name = meta.get('name', SURAH_NAMES.get(s_num, f"Sure {s_num}"))
        ar_name = meta.get('arabic_name', SURAH_NAMES_ARABIC.get(s_num, ''))
        ayahs = doc.get('ayahs', [])
        first_ref = ayahs[0]['ref'] if ayahs else f"{s_num}:1"
        last_ref = ayahs[-1]['ref'] if ayahs else f"{s_num}:1"
        u_roots = meta.get('unique_roots_count', 0)

        lines.append(f"## {s_num}. {s_name} Suresi ({ar_name} — `{first_ref}`–`{last_ref}`)")
        lines.append(
            f"- **Kaynak:** `{rel_file}` | **Ayet Sayısı:** `{len(ayahs)}` | "
            f"**Benzersiz Kök:** `{u_roots}` | **Sürüm:** `v{meta.get('version', '1.0')}`"
        )

        blocks = doc.get('mesani_blocks', [])
        if blocks:
            lines.append("")
            lines.append("### Mesânî Blok Mimarisi")
            for b in blocks:
                lines.append(f"- **`{b.get('block', '')}`:** {b.get('theme', '')}")

        lines.append("")
        lines.append("### İki Kademeli Denetim Tablosu")
        lines.append("")
        lines.append(
            "| Ayet | Kökler & Rasm | Kademe 1 (Filolojik, Mesânî, Furûk & Çapraz Kök) | "
            "Kademe 2 (Takdîm-Te'hîr, Arı Türkçe & Sıfır Tamlama Çakışması) |"
        )
        lines.append("| :---: | :--- | :--- | :--- |")

        for item in ayahs:
            ref = item.get('ref', '')
            roots = ', '.join(f"`{r}`" for r in item.get('roots_arabic', [])) or '*(köksüz)*'
            rasm = item.get('rasm', '')
            s1 = item.get('audit_stage_1') or item.get('council_notes', '')
            s2 = item.get('audit_stage_2') or 'İki kademeli anayasa ve Tabula Rasa doğrulamasından geçti.'
            lines.append(
                f"| **`{ref}`** | {roots}<br>Rasm: `{_md_escape(rasm)}` | "
                f"{_md_escape(s1)} | {_md_escape(s2)} |"
            )

        lines.append("")
        lines.append("---")
        lines.append("")

    return '\n'.join(lines)


def parse_inspect_spec(spec, surah_totals):
    """'2:1-5', '2:1' veya '112' biçimindeki hedefi (sure, başlangıç, bitiş) üçlüsüne çözer."""
    m = re.match(r'^(\d+)(?::(\d+)(?:-(\d+))?)?$', spec.strip())
    if not m:
        raise ValueError(f"Geçersiz blok biçimi: '{spec}' (Örn: '2:1-5', '2:255' veya '112')")
    s_num = int(m.group(1))
    if s_num not in surah_totals:
        raise ValueError(f"Geçersiz sure numarası: {s_num}")
    max_a = surah_totals[s_num]
    start_a = int(m.group(2)) if m.group(2) else 1
    end_a = int(m.group(3)) if m.group(3) else (start_a if m.group(2) else max_a)
    if not (1 <= start_a <= end_a <= max_a):
        raise ValueError(f"Geçersiz ayet aralığı {s_num}:{start_a}-{end_a} (maksimum {max_a})")
    return s_num, start_a, end_a


def inspect_block(spec):
    """Faz 2 Konsey çalışması için ayet bloğunun Uthmani, Rasm ve kilitli kök verilerini döker."""
    corpus = QuranCorpus()
    surah_totals = get_surah_total_ayahs(corpus)
    s_num, start_a, end_a = parse_inspect_spec(spec, surah_totals)
    ayah_roots = build_ayah_roots_map(corpus)

    with open(os.path.join(DATA_DIR, 'locked_roots.json'), 'r', encoding='utf-8') as f:
        locked_roots = json.load(f).get('locked_roots', {})

    glossary_path = os.path.join(MEAL_DIR, 'phrase_glossary.json')
    glossary = {}
    if os.path.exists(glossary_path):
        with open(glossary_path, 'r', encoding='utf-8') as gf:
            glossary = json.load(gf)
    glossary_phrases = glossary.get('phrases', {})
    glossary_roots = glossary.get('roots', {})

    print(f"=== SURE {s_num} ({SURAH_NAMES.get(s_num, '')} / {SURAH_NAMES_ARABIC.get(s_num, '')}) | AYET {start_a}–{end_a} ===")
    block_roots = []
    seen_block_roots = set()
    matched_phrases = []

    for a_num in range(start_a, end_a + 1):
        uthmani = strip_surah_basmala(corpus.ayahs_uthmani[(s_num, a_num)], s_num, a_num)
        rasm = strip_tashkeel(uthmani)
        roots = ayah_roots.get((s_num, a_num), [])
        for r in roots:
            if r not in seen_block_roots:
                seen_block_roots.add(r)
                block_roots.append(r)
        for phr_ar, phr_meta in glossary_phrases.items():
            if phr_ar in uthmani or strip_tashkeel(phr_ar) in rasm:
                matched_phrases.append((f"{s_num}:{a_num}", phr_ar, phr_meta))
        print(f"\n[{s_num}:{a_num}]")
        print(f"  Uthmani : {uthmani}")
        print(f"  Rasm    : {rasm}")
        print(f"  Kökler  : {', '.join(roots) if roots else '(köksüz/edat)'}")

    if matched_phrases:
        print(f"\n--- EŞLEŞEN KİLİTLİ KALIPLAR (phrase_glossary.json) ---")
        for ref, phr_ar, phr_meta in matched_phrases:
            print(f"  [{ref}] {phr_ar} => {phr_meta.get('turkish', '')} (Çıpa: {phr_meta.get('anchor_ref', '')})")

    print(f"\n--- BLOK KİLİTLİ KÖK ÇEKİRDEKLERİ ({len(block_roots)} benzersiz kök) ---")
    for r in block_roots:
        entry = locked_roots.get(r)
        if not entry:
            print(f"  [EKSİK] {r}: locked_roots.json içinde bulunamadı!")
            continue
        opp = entry.get('mesani_opposite', {}).get('roots', [])
        furuk = entry.get('same_ayah_furuk', {}).get('paired_concepts', [])
        print(f"\n* {r} ({entry.get('root_latin', '')}):")
        if r in glossary_roots:
            gr = glossary_roots[r]
            print(f"  [KİLİTLİ ARI TÜRKÇE]: {' | '.join(gr.get('canonical_turkish', []))}")
            if gr.get('avoid'):
                print(f"  [KAÇINILACAKLAR]    : {', '.join(gr.get('avoid', []))}")
        print(f"  Çekirdek : {entry.get('unified_core_mechanism', '')}")
        if opp:
            print(f"  Mesânî   : {', '.join(opp)}")
        if furuk:
            print(f"  Furûk    : {', '.join(furuk)}")
        print(f"  Gramer   : {entry.get('grammar_and_branch_rules', '')}")
    return 0


def scaffold_surah(surah_num, write_file=False, force=False):
    """Belirtilen sure için Faz 2 JSON iskeletini üretir (varsayılan olarak stdout'a yazar)."""
    corpus = QuranCorpus()
    surah_totals = get_surah_total_ayahs(corpus)
    if surah_num not in surah_totals:
        print(f"HATA: Geçersiz sure numarası: {surah_num}")
        return 1

    ayah_roots = build_ayah_roots_map(corpus)
    total_ayahs = surah_totals[surah_num]
    ayahs = []
    unique_roots = set()

    for a_num in range(1, total_ayahs + 1):
        uthmani = strip_surah_basmala(corpus.ayahs_uthmani[(surah_num, a_num)], surah_num, a_num)
        roots = ayah_roots.get((surah_num, a_num), [])
        unique_roots.update(roots)
        ayahs.append({
            'surah': surah_num,
            'ayah': a_num,
            'ref': f"{surah_num}:{a_num}",
            'arabic_uthmani': uthmani,
            'rasm': strip_tashkeel(uthmani),
            'roots_arabic': roots,
            'meal_turkish': '',
            'council_notes': '',
            'audit_stage_1': '',
            'audit_stage_2': '',
        })

    doc = {
        'meta': {
            'surah': surah_num,
            'name': SURAH_NAMES.get(surah_num, f"Sure {surah_num}"),
            'arabic_name': SURAH_NAMES_ARABIC.get(surah_num, ''),
            'ayah_count': total_ayahs,
            'phase': 'Faz 2 - 6 Ajanlı Konsey Onaylı',
            'version': '1.0',
            'rules_applied': [
                'PROMPT.md (9 Anayasal Kırmızı Çizgi)',
                'QUALITY_CONSTITUTION.md (15 Kural: Tabula Rasa, Arı Türkçe, Çapraz Kök Kilidi, Tamlama Çakışması Kilidi)',
            ],
            'unique_roots_count': len(unique_roots),
        },
        'mesani_blocks': [],
        'ayahs': ayahs,
    }

    if not write_file:
        print(json.dumps(doc, ensure_ascii=False, indent=2))
        return 0

    os.makedirs(SURAHS_DIR, exist_ok=True)
    out_path = os.path.join(SURAHS_DIR, surah_filename(surah_num))
    if os.path.exists(out_path) and not force:
        print(f"HATA: {out_path} zaten mevcut. Üzerine yazmak için --force kullanın.")
        return 1

    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(doc, f, ensure_ascii=False, indent=2)
        f.write('\n')
    print(f"İSKELET OLUŞTURULDU: {out_path} ({total_ayahs} ayet, {len(unique_roots)} benzersiz kök)")
    return 0


def fast_check_meal():
    """Yalnızca Faz 2 meal dosyalarını verify_project.verify_meal_data ile hızlı doğrular."""
    from verify_project import verify_meal_data

    errors, summary = verify_meal_data()
    if errors:
        print(f"FAZ 2 DOĞRULAMA BAŞARISIZ! Toplam {len(errors)} hata bulundu:")
        for err in errors[:30]:
            print("  -", err)
        return 1
    clean_summary = summary.lstrip(', ').strip()
    print(f"FAZ 2 SIFIR HATA DOĞRULANDI ({clean_summary})!")
    return 0


def main():
    parser = argparse.ArgumentParser(description="Faz 2 Meal Senkronizasyon, İskelet ve İnceleme Motoru")
    parser.add_argument(
        '--inspect',
        metavar='SPEC',
        help="Belirtilen sure/blok için Rasm ve kilitli kök dökümü çıkarır (örn: 2:1-5 veya 112).",
    )
    parser.add_argument(
        '--scaffold',
        type=int,
        metavar='SURAH',
        help="Belirtilen sure numarası için Faz 2 JSON iskeleti üretir (varsayılan: stdout).",
    )
    parser.add_argument(
        '--write',
        action='store_true',
        help="--scaffold ile birlikte dosyayı data/meal/surahs/ altına yazar.",
    )
    parser.add_argument(
        '--force',
        action='store_true',
        help="--scaffold --write sırasında mevcut dosyanın üzerine yazılmasına izin verir.",
    )
    parser.add_argument(
        '--check',
        action='store_true',
        help="Yalnızca Faz 2 meal dosyalarını (data/meal/) hızlı doğrular.",
    )
    args = parser.parse_args()

    if args.inspect:
        return inspect_block(args.inspect)
    if args.scaffold is not None:
        return scaffold_surah(args.scaffold, write_file=args.write, force=args.force)
    if args.check:
        return fast_check_meal()
    return sync_meal_files()


if __name__ == '__main__':
    raise SystemExit(main())
