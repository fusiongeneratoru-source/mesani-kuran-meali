import { getCorpusIndex, getTefsirOverview, getTefsirSurah } from '../src/server/corpusStore';
import { canonicalArabicRoot } from '../src/lib/corpusParser';
import { HURUF_MUQATTAAT_OPENINGS } from '../src/lib/hurufMuqattaatStats';
import { MUSHAF_SURAH_ORDER, REVELATION_SURAH_ORDER } from '../src/lib/revelationOrder';

const BANNED_LEAK_RX =
  /\b(Kural\s+\d+|Faz\s+[123]|Konsey|meal_auditor|audit_stage_[12]|Japon Balığı|fabrika ayarı|yazılım|algoritma)\b/i;

const LEXICON_LEAK_RX =
  /(?:Mekâyîs|Lisânü['’]?l-Arab|Râgıb|İbn\s+Fâris|el-Ayn|Müfredât|\bBDB\b|\bCAD\b|\bCAL\b|Strong\s*H\d+)/u;

const DISMISSIVE_HURUF_RX =
  /(?:uydurma|kehanet|şifre\s+uydurul|gizli\s+şifre|batıl|saçma)/i;

const RAW_MARKDOWN_RX = /(?:\*\*|__|(?<![\p{L}\d])\*[^*\n]+\*(?![\p{L}\d]))/u;

function hasUnbalancedParensOrQuotes(text: string): boolean {
  const openParen = (text.match(/\(/g) || []).length;
  const closeParen = (text.match(/\)/g) || []).length;
  if (openParen !== closeParen) return true;

  const straightDouble = (text.match(/"/g) || []).length;
  if (straightDouble % 2 !== 0) return true;

  const openCurly = (text.match(/“/g) || []).length;
  const closeCurly = (text.match(/”/g) || []).length;
  if (openCurly !== closeCurly) return true;

  return false;
}

async function main() {
  const idx = await getCorpusIndex();
  const overview = await getTefsirOverview();

  const errors: string[] = [];
  if (overview.total_surahs !== 114) {
    errors.push(`Expected 114 surahs in overview, got ${overview.total_surahs}`);
  }

  const expectedHurufRefs = new Set(HURUF_MUQATTAAT_OPENINGS.map((o) => o.ref));
  const verifiedHurufRefs = new Set<string>();

  let totalAyahsChecked = 0;
  let totalCrossRefsChecked = 0;
  let totalFirstRevRoots = 0;

  // Verify unbroken Mushaf (1 -> 114) and Revelation (96 -> 110) chains + every ayah in BOTH modes!
  for (let s = 1; s <= 114; s++) {
    const mushaf = await getTefsirSurah(s, 'mushaf');
    const rev = await getTefsirSurah(s, 'revelation');
    const meal = idx.mealSurahDetails.get(s);

    if (!mushaf || !rev || !meal) {
      errors.push(`Missing surah ${s}`);
      continue;
    }

    if (mushaf.ayahs.length !== meal.ayahs.length || rev.ayahs.length !== meal.ayahs.length) {
      errors.push(
        `Surah ${s} ayah count mismatch: mushaf=${mushaf.ayahs.length}, rev=${rev.ayahs.length}, meal=${meal.ayahs.length}`
      );
    }

    if (mushaf.active_intro === rev.active_intro) {
      errors.push(`Surah ${s} Standart and İniş intros are identical!`);
    }

    // Check neighbor chain integrity
    const mIdx = MUSHAF_SURAH_ORDER.indexOf(s);
    const expectedMPrev = mIdx > 0 ? MUSHAF_SURAH_ORDER[mIdx - 1] : null;
    const expectedMNext = mIdx < 113 ? MUSHAF_SURAH_ORDER[mIdx + 1] : null;
    if ((mushaf.prev_surah?.surah ?? null) !== expectedMPrev) {
      errors.push(`Surah ${s} mushaf prev mismatch`);
    }
    if ((mushaf.next_surah?.surah ?? null) !== expectedMNext) {
      errors.push(`Surah ${s} mushaf next mismatch`);
    }

    const rIdx = REVELATION_SURAH_ORDER.indexOf(s);
    const expectedRPrev = rIdx > 0 ? REVELATION_SURAH_ORDER[rIdx - 1] : null;
    const expectedRNext = rIdx < 113 ? REVELATION_SURAH_ORDER[rIdx + 1] : null;
    if ((rev.prev_surah?.surah ?? null) !== expectedRPrev) {
      errors.push(`Surah ${s} revelation prev mismatch`);
    }
    if ((rev.next_surah?.surah ?? null) !== expectedRNext) {
      errors.push(`Surah ${s} revelation next mismatch`);
    }

    // Check surah-level text for meta, lexicon, and markdown leaks
    const surahTexts = [
      mushaf.ozet_sade,
      mushaf.active_intro,
      rev.active_intro,
      ...mushaf.temel_ilkeler,
    ];
    for (const st of surahTexts) {
      if (BANNED_LEAK_RX.test(st)) {
        errors.push(`Surah ${s} intro/ilkeler contains banned meta/tech jargon`);
      }
      const lexMatch = st.match(LEXICON_LEAK_RX);
      if (lexMatch) {
        errors.push(`Surah ${s} intro/ilkeler leaks classical lexicon citation "${lexMatch[0]}"`);
      }
      if (RAW_MARKDOWN_RX.test(st)) {
        errors.push(`Surah ${s} intro/ilkeler contains raw markdown: ${st.slice(0, 80)}`);
      }
    }

    totalFirstRevRoots += rev.first_revelation_roots_count;

    for (let i = 0; i < meal.ayahs.length; i++) {
      const mAyah = mushaf.ayahs[i];
      const rAyah = rev.ayahs[i];
      const origAyah = meal.ayahs[i];
      totalAyahsChecked += 1;

      // 1. Exact sealed Meal fidelity (Zero contradiction)
      if (mAyah.meal_turkish !== origAyah.meal_turkish || rAyah.meal_turkish !== origAyah.meal_turkish) {
        errors.push(`Meal mismatch on ${origAyah.ref}`);
      }

      // 2. Non-empty beginner prose & distinct dual-lens commentary
      if (!mAyah.sade_anlatim.trim() || !rAyah.sade_anlatim.trim()) {
        errors.push(`Empty sade_anlatim on ${origAyah.ref}`);
      }
      if (mAyah.active_lens.commentary === rAyah.active_lens.commentary) {
        errors.push(`Identical Standart & İniş commentary on ${origAyah.ref}`);
      }

      // 3. Hurûf-u Mukattaa coverage & respectful two-sided check (all 30 openings!)
      if (expectedHurufRefs.has(origAyah.ref)) {
        const h = mAyah.huruf_muqattaat_tefsiri;
        if (!h) {
          errors.push(`Missing huruf_muqattaat_tefsiri on ${origAyah.ref}`);
        } else {
          verifiedHurufRefs.add(origAyah.ref);
          const hurufAllText = [
            mAyah.sade_anlatim,
            h.ortak_zemin,
            h.klasik_ve_ihtiyatli_yaklasim,
            h.yapisal_ve_istatistiksel_yaklasim,
            h.denge_notu,
          ].join(' ');
          const dismissive = hurufAllText.match(DISMISSIVE_HURUF_RX);
          if (dismissive) {
            errors.push(`Dismissive Hurûf-u Mukattaa wording "${dismissive[0]}" on ${origAyah.ref}`);
          }
          if (h.total_surah_letters <= 0 || h.opening_letters_total <= 0) {
            errors.push(`Missing Rasm-ı Osmânî letter stats in huruf_muqattaat_tefsiri on ${origAyah.ref}`);
          }
          if (h.revelation_opening_rank < 1 || h.revelation_opening_rank > 29) {
            errors.push(`Invalid revelation_opening_rank ${h.revelation_opening_rank} on ${origAyah.ref}`);
          }
        }
      } else if (mAyah.huruf_muqattaat_tefsiri) {
        errors.push(`Unexpected huruf_muqattaat_tefsiri on non-opening ayah ${origAyah.ref}`);
      }

      // 4. Zero leaked meta-jargon, lexicon citations, raw markdown across ALL fields
      const specialFields = mAyah.ozel_aciklama
        ? [
            mAyah.ozel_aciklama.title,
            mAyah.ozel_aciklama.intro,
            mAyah.ozel_aciklama.summary_note,
            ...mAyah.ozel_aciklama.key_points.flatMap((kp) => [kp.label, kp.explanation]),
            ...mAyah.ozel_aciklama.perspectives.flatMap((p) => [p.heading, p.body]),
          ]
        : [];
      const allFields = [
        mAyah.sade_anlatim,
        mAyah.active_lens.commentary,
        rAyah.active_lens.commentary,
        ...specialFields,
        ...mAyah.kok_analizi.flatMap((k) => [k.somut_kok, k.tek_cekirdek, k.ayetteki_rolu]),
        ...mAyah.yapisal_ogeler.map((y) => y.explanation),
        ...mAyah.ayni_ayet_furuk.map((f) => f.explanation),
      ];
      for (const fieldText of allFields) {
        const leakMatch = fieldText.match(BANNED_LEAK_RX);
        if (leakMatch) {
          errors.push(`Banned jargon "${leakMatch[0]}" leaked on ${origAyah.ref}`);
        }
        const lexMatch = fieldText.match(LEXICON_LEAK_RX);
        if (lexMatch) {
          errors.push(`Lexicon citation "${lexMatch[0]}" leaked on ${origAyah.ref}: ${fieldText.slice(0, 90)}`);
        }
        if (RAW_MARKDOWN_RX.test(fieldText)) {
          errors.push(`Raw markdown leaked on ${origAyah.ref}: ${fieldText.slice(0, 90)}`);
        }
      }

      // 5. Balanced quotes & parentheses in sade_anlatim, ozel_aciklama, and yapisal_ogeler
      if (hasUnbalancedParensOrQuotes(mAyah.sade_anlatim)) {
        errors.push(`Unbalanced parens/quotes in sade_anlatim on ${origAyah.ref}: ${mAyah.sade_anlatim.slice(0, 120)}`);
      }
      for (const sf of specialFields) {
        if (hasUnbalancedParensOrQuotes(sf)) {
          errors.push(`Unbalanced parens/quotes in ozel_aciklama on ${origAyah.ref}: ${sf.slice(0, 120)}`);
        }
      }
      for (const y of mAyah.yapisal_ogeler) {
        if (hasUnbalancedParensOrQuotes(y.explanation)) {
          errors.push(`Unbalanced parens/quotes in yapisal_ogeler (${y.word}) on ${origAyah.ref}: ${y.explanation}`);
        }
      }

      // 6. No duplicate identical Furûk explanations on the same ayah
      if (mAyah.ayni_ayet_furuk.length > 1) {
        const seenFuruk = new Set<string>();
        for (const f of mAyah.ayni_ayet_furuk) {
          const k = f.explanation.slice(0, 80).toLocaleLowerCase('tr-TR');
          if (seenFuruk.has(k)) {
            errors.push(`Duplicate Furûk explanation on ${origAyah.ref}`);
          }
          seenFuruk.add(k);
        }
      }

      // 7. Every cross-reference must point to a real ayah containing that exact root!
      for (const proof of [...mAyah.dogrulama_ayetleri, ...rAyah.dogrulama_ayetleri]) {
        totalCrossRefsChecked += 1;
        const targetMeal = idx.mealAyahByRef.get(proof.ref);
        if (!targetMeal || !proof.meal_turkish.trim()) {
          errors.push(`Broken cross-ref ${proof.ref} cited from ${origAyah.ref}`);
          continue;
        }
        const proofCanon = canonicalArabicRoot(proof.root_arabic);
        const targetHasRoot = (targetMeal.roots_arabic || []).some(
          (r) => canonicalArabicRoot(r) === proofCanon
        );
        if (!targetHasRoot) {
          const occs = idx.ayahByRef.get(proof.ref) ?? [];
          const hasInOccs = occs.some((o) => canonicalArabicRoot(o.root) === proofCanon);
          if (!hasInOccs) {
            errors.push(
              `Cross-ref ${proof.ref} cited for root ${proof.root_arabic} from ${origAyah.ref}, but root not found in ${proof.ref}`
            );
          }
        }
      }
    }
  }

  if (verifiedHurufRefs.size !== 30) {
    errors.push(`Expected 30 verified Hurûf-u Mukattaa openings, got ${verifiedHurufRefs.size}`);
  }

  console.log(
    JSON.stringify(
      {
        surahs_audited: 114,
        ayahs_audited_each_mode: totalAyahsChecked,
        total_dual_mode_ayah_entries: totalAyahsChecked * 2,
        huruf_muqattaat_openings_verified: verifiedHurufRefs.size,
        total_cross_refs_verified: totalCrossRefsChecked,
        total_first_revelation_roots_accounted: totalFirstRevRoots,
        errors_count: errors.length,
        sample_errors: errors.slice(0, 20),
      },
      null,
      2
    )
  );

  if (errors.length > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
