import type { AyahWordMatch, AyahWordToken, ParticlesMapData } from '../types/corpus';

export interface MealWordInfo {
  index: number;
  word_uthmani: string;
  word_rasm: string;
  is_pause_mark: boolean;
  kind: 'root' | 'particle' | 'proper_name' | 'muqattaat' | 'functional' | 'unknown';
  title: string;
  category_label: string;
  short_meaning: string;
  detail_note?: string;
  root?: string;
  root_latin?: string;
  slug?: string | null;
  lemma?: string;
  pos?: string;
  literal_irab?: string;
}

interface FunctionalLexiconEntry {
  category: string;
  title: string;
  meaning: string;
}

/**
 * Normalize Arabic surface forms for reliable matching against rootless particles,
 * proper names, and common functional words (pronouns, relatives, negations).
 */
export function normalizeArabicWordForLookup(raw: string): string {
  return raw
    .replace(/[\u064B-\u065F\u0640\u0670\u06D6-\u06ED\u0610-\u061A\u06E5\u06E6]/g, '')
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\u0621-\u064A]/g, '')
    .trim();
}

const COMMON_FUNCTIONAL_WORDS: Record<string, FunctionalLexiconEntry> = {
  في: { category: 'Harf-i Cer', title: 'fî (في)', meaning: 'İçinde, zarfiyet, kapsama alanı belirtir.' },
  من: { category: 'Harf-i Cer / Edat', title: 'min / men (مِن / مَن)', meaning: 'Başlangıç noktası ("-den/-dan") veya "kim / o kimse" anlamı verir.' },
  الي: { category: 'Harf-i Cer', title: 'ilâ (إلى)', meaning: 'Yönelme ve varış hedefi ("-e/-a doğru") bildirir.' },
  علي: { category: 'Harf-i Cer', title: 'alâ (على)', meaning: 'Üzerinde olma, üstünlük veya sorumluluk yükü ("üzerine") bildirir.' },
  عن: { category: 'Harf-i Cer', title: 'an (عن)', meaning: 'Bir kaynaktan ayrılma, uzaklaşma veya hakkında olma bildirir.' },
  حتي: { category: 'Edat', title: 'hattâ (حتى)', meaning: 'Sınır ve varış noktası ("-inceye değin / ta ki") belirtir.' },
  ان: { category: 'Pekiştirme / Koşul Edatı', title: 'inne / en / in (إنّ / أن / إن)', meaning: 'Vurgulu kesinlik ("kuşkusuz"), bağlama veya koşul ("ise") bildirir.' },
  انما: { category: 'Sınırlama Edatı', title: 'innemâ (إنّما)', meaning: 'Hükmü tek noktaya odaklar ("yalnızca / ancak").' },
  لا: { category: 'Olumsuzlama Edatı', title: 'lâ (لا)', meaning: 'Olumsuzlama veya yasaklama ("yoktur / yapma") bildirir.' },
  ما: { category: 'İlgi / Olumsuzlama Edatı', title: 'mâ (ما)', meaning: 'Bağlama göre "olan şey / ne / değildir" anlamı taşır.' },
  لم: { category: 'Olumsuzlama Edatı', title: 'lem (لم)', meaning: 'Geçmiş zamanda kesin olumsuzlama ("-madı / -medi") bildirir.' },
  لن: { category: 'Olumsuzlama Edatı', title: 'len (لن)', meaning: 'Gelecek zamanda kesin olumsuzlama ("kesinlikle -mayacak") bildirir.' },
  الا: { category: 'İstisna Edatı', title: 'illâ (إلّا)', meaning: 'İstisna ve tahsis ("dışında / yalnızca") bildirir.' },
  او: { category: 'Bağlaç', title: 'ev (أو)', meaning: 'Seçenek ve alternatif ("ya da") bağlacıdır.' },
  ثم: { category: 'Bağlaç', title: 'sümme (ثم)', meaning: 'Zaman aralığı ve aşama sırası ("sonra / ardından") bildirir.' },
  بل: { category: 'Düzeltme Bağlacı', title: 'bel (بل)', meaning: 'Önceki yargıyı düzeltip gerçeğe çevirir ("hayır / tersine").' },
  قد: { category: 'Pekiştirme Edatı', title: 'kad (قد)', meaning: 'Geçmişte gerçekleşmiş kesinlik, geniş zamanda olasılık vurgular.' },
  لكن: { category: 'Karşıtlık Bağlacı', title: 'lâkin (لكن)', meaning: 'Önceki yargıyı dengeleyen karşıtlık ("ancak / buna karşılık") bildirir.' },
  اذا: { category: 'Zaman / Koşul Edatı', title: 'izâ (إذا)', meaning: 'Kesin gerçekleşecek zaman veya koşul ("-dığında / zaman") bildirir.' },
  اذ: { category: 'Zaman Edatı', title: 'iz (إذ)', meaning: 'Geçmişteki belirli bir anı ("o vakit / hani") hatırlatır.' },
  لو: { category: 'Varsayım Edatı', title: 'lev (لو)', meaning: 'Gerçekleşmemiş koşul ve varsayım ("olsaydı") kurar.' },
  لولا: { category: 'Koşul Edatı', title: 'levlâ (لولا)', meaning: '"Olmasaydı" veya teşvik sorusu ("neden olmasın") anlamı verir.' },
  الذي: { category: 'İlgi Zamiri', title: 'ellezî (الّذي)', meaning: 'Tekil eril ilgi zamiri ("o kimse / o şey ki").' },
  التي: { category: 'İlgi Zamiri', title: 'elletî (الّتي)', meaning: 'Tekil dişil ilgi zamiri ("o kimse / o şey").' },
  الذين: { category: 'İlgi Zamiri', title: 'ellezîne (الّذين)', meaning: 'Çoğul ilgi zamiri ("... yapanlar / o kimseler").' },
  اللاتي: { category: 'İlgi Zamiri', title: 'ellâtî (الّلاتي)', meaning: 'Çoğul dişil ilgi zamiri ("... olan kadınlar").' },
  هو: { category: 'Kişi Zamiri', title: 'hüve (هو)', meaning: 'Üçüncü tekil eril kişi zamiri ("O").' },
  هي: { category: 'Kişi Zamiri', title: 'hiye (هي)', meaning: 'Üçüncü tekil dişil kişi zamiri ("O").' },
  هم: { category: 'Kişi Zamiri', title: 'hüm (هم)', meaning: 'Üçüncü çoğul kişi zamiri ("Onlar").' },
  هن: { category: 'Kişi Zamiri', title: 'hünne (هنّ)', meaning: 'Üçüncü çoğul dişil kişi zamiri ("Onlar").' },
  انت: { category: 'Kişi Zamiri', title: 'ente / enti (أنت)', meaning: 'İkinci tekil kişi zamiri ("Sen").' },
  انتم: { category: 'Kişi Zamiri', title: 'entüm (أنتم)', meaning: 'İkinci çoğul kişi zamiri ("Siz / Sizler").' },
  نحن: { category: 'Kişi Zamiri', title: 'nahnü (نحن)', meaning: 'Birinci çoğul kişi zamiri ("Biz").' },
  انا: { category: 'Kişi Zamiri', title: 'ene (أنا)', meaning: 'Birinci tekil kişi zamiri ("Ben").' },
  اياك: { category: 'Ayrık Nesne Zamiri', title: 'iyyâke (إيّاك)', meaning: 'Öne alınmış tahsis zamiri ("Yalnızca sana / yalnızca seni").' },
  ذلك: { category: 'İşaret Zamiri', title: 'zâlike (ذلك)', meaning: 'Uzak ve yüce işaret zamiri ("işte o / bu").' },
  تلك: { category: 'İşaret Zamiri', title: 'tilke (تلك)', meaning: 'Dişil/çoğul işaret zamiri ("işte bunlar / şunlar").' },
  هذا: { category: 'İşaret Zamiri', title: 'hâzâ (هذا)', meaning: 'Yakın eril işaret zamiri ("bu").' },
  هذه: { category: 'İşaret Zamiri', title: 'hâzihî (هذه)', meaning: 'Yakın dişil işaret zamiri ("bu").' },
  اوليك: { category: 'İşaret Zamiri', title: 'ülâike (أولئك)', meaning: 'Çoğul işaret zamiri ("işte onlar").' },
  هولا: { category: 'İşaret Zamiri', title: 'hâulâi (هؤلاء)', meaning: 'Yakın çoğul işaret zamiri ("işte bunlar").' },
  يا: { category: 'Seslenme Edatı', title: 'yâ (يا)', meaning: 'Doğrudan seslenme ve dikkat toplama ("Ey!").' },
  يايها: { category: 'Seslenme Kalıbı', title: 'yâ eyyühâ (يا أيّها)', meaning: 'Topluluğa güçlü hitap kalıbı ("Ey ... olanlar!").' },
  هل: { category: 'Soru Edatı', title: 'hel (هل)', meaning: 'Evet/hayır sorusu ("-mı / -mi").' },
  لعل: { category: 'Umut / Amaç Edatı', title: 'lealle (لعلّ)', meaning: 'Amaç ve beklenti ("böylece / umulur") bildirir.' },
  لعلكم: { category: 'Umut / Amaç Edatı', title: 'lealleküm (لعلّكم)', meaning: '"Böylece siz ... olasınız" amaç ve beklenti kalıbı.' },
  لعلهم: { category: 'Umut / Amaç Edatı', title: 'leallehüm (لعلّهم)', meaning: '"Böylece onlar ... olalar" amaç ve beklenti kalıbı.' },
  له: { category: 'Edat + Zamir', title: 'lehû (له)', meaning: '"Ona / Onundur / Onun için" aidiyet ve yönelim.' },
  لهم: { category: 'Edat + Zamir', title: 'lehüm (لهم)', meaning: '"Onlara / Onlar için" aidiyet ve yönelim.' },
  لكم: { category: 'Edat + Zamir', title: 'leküm (لكم)', meaning: '"Size / Sizin için" aidiyet ve yönelim.' },
  لنا: { category: 'Edat + Zamir', title: 'lenâ (لنا)', meaning: '"Bize / Bizim için" aidiyet ve yönelim.' },
  فيه: { category: 'Harf-i Cer + Zamir', title: 'fîhi (فيه)', meaning: '"Onun içinde / onda" zarfiyet bildirir.' },
  فيها: { category: 'Harf-i Cer + Zamir', title: 'fîhâ (فيها)', meaning: '"Orada / onun içinde" zarfiyet bildirir.' },
  منه: { category: 'Harf-i Cer + Zamir', title: 'minhü (منه)', meaning: '"Ondan" kaynak/ayrılma bildirir.' },
  منهم: { category: 'Harf-i Cer + Zamir', title: 'minhüm (منهم)', meaning: '"Onlardan / içlerinden" kaynak/bölüm bildirir.' },
  منكم: { category: 'Harf-i Cer + Zamir', title: 'minküm (منكم)', meaning: '"Sizden / içinizden" kaynak/bölüm bildirir.' },
  به: { category: 'Harf-i Cer + Zamir', title: 'bihî (به)', meaning: '"Onunla / ona" araç veya bağlanma bildirir.' },
  بهم: { category: 'Harf-i Cer + Zamir', title: 'bihim (بهم)', meaning: '"Onlarla / onlara" araç veya bağlanma bildirir.' },
  عليهم: { category: 'Harf-i Cer + Zamir', title: 'aleyhim (عليهم)', meaning: '"Onların üzerine / onlara" yönelim veya yükümlülük bildirir.' },
  عليكم: { category: 'Harf-i Cer + Zamir', title: 'aleyküm (عليكم)', meaning: '"Sizin üzerinize / size" yönelim veya yükümlülük bildirir.' },
  عليه: { category: 'Harf-i Cer + Zamir', title: 'aleyhi (عليه)', meaning: '"Onun üzerine / ona" yönelim veya yükümlülük bildirir.' },
  اليه: { category: 'Harf-i Cer + Zamir', title: 'ileyhi (إليه)', meaning: '"Ona doğru / ona" varış yönelimi.' },
  اليهم: { category: 'Harf-i Cer + Zamir', title: 'ileyhim (إليهم)', meaning: '"Onlara doğru / onlara" varış yönelimi.' },
  اليك: { category: 'Harf-i Cer + Zamir', title: 'ileyke (إليك)', meaning: '"Sana doğru / sana" varış yönelimi.' },
  اليكم: { category: 'Harf-i Cer + Zamir', title: 'ileyküm (إليكم)', meaning: '"Size doğru / size" varış yönelimi.' },
  عنهم: { category: 'Harf-i Cer + Zamir', title: 'anhüm (عنهم)', meaning: '"Onlardan / onların üzerinden" ayrılma.' },
  انهم: { category: 'Edat + Zamir', title: 'innehüm (إنّهم)', meaning: '"Kuşkusuz onlar" vurgulu bildirim.' },
  انه: { category: 'Edat + Zamir', title: 'innehû (إنّه)', meaning: '"Kuşkusuz o" vurgulu bildirim.' },
  انكم: { category: 'Edat + Zamir', title: 'inneküm (إنّكم)', meaning: '"Kuşkusuz siz" vurgulu bildirim.' },
  اننا: { category: 'Edat + Zamir', title: 'innenâ (إنّنا)', meaning: '"Kuşkusuz biz" vurgulu bildirim.' },
  انك: { category: 'Edat + Zamir', title: 'inneke (إنّك)', meaning: '"Kuşkusuz sen" vurgulu bildirim.' },
  اني: { category: 'Edat + Zamir', title: 'innî (إنّي)', meaning: '"Kuşkusuz ben" vurgulu bildirim.' },
  فان: { category: 'Bağlaç + Edat', title: 'fe-in / fe-inne (فإن / فإنّ)', meaning: '"Öyleyse eğer / kuşkusuz" sonuç bağlantısı.' },
  وان: { category: 'Bağlaç + Edat', title: 've-in / ve-inne (وإن / وإنّ)', meaning: '"Ve eğer / ve kuşkusuz" bağlantısı.' },
  وما: { category: 'Bağlaç + Edat', title: 've-mâ (وما)', meaning: '"Ve ... olmayan / ve ne ki" bağlantısı.' },
  ولا: { category: 'Bağlaç + Olumsuzlama', title: 've-lâ (ولا)', meaning: '"Ve ... değil / ne de" olumsuzlama bağlacı.' },
  فلا: { category: 'Bağlaç + Olumsuzlama', title: 'fe-lâ (فلا)', meaning: '"Öyleyse ... değil / artık ... yapma" sonuç yasağı.' },
  فمن: { category: 'Bağlaç + Zamir', title: 'fe-men (فمن)', meaning: '"Artık kim ... ise" koşul bağlantısı.' },
  ومن: { category: 'Bağlaç + Zamir', title: 've-men / ve-min (ومن)', meaning: '"Ve kim ... ise" veya "ve ...-den" bağlantısı.' },
  بما: { category: 'Harf-i Cer + Edat', title: 'bi-mâ (بما)', meaning: '"... sebebiyle / ... olan şeyle" araç ve neden bağlacı.' },
  مما: { category: 'Harf-i Cer + Edat', title: 'mimmâ (ممّا)', meaning: '"... olan şeylerden" bölüm ve kaynak bağlacı.' },
  فيما: { category: 'Harf-i Cer + Edat', title: 'fîmâ (فيما)', meaning: '"... konusunda / içinde" alan bağlacı.' },
  لما: { category: 'Zaman / Edat', title: 'lemmâ / limâ (لمّا / لما)', meaning: '"-dığı zaman / henüz değil" veya "... için".' },
  كما: { category: 'Benzetme Edatı', title: 'kemâ (كما)', meaning: '"... gibi / tıpkı ... biçimde" benzetme bağlacı.' },
  كذلك: { category: 'Benzetme Kalıbı', title: 'kezâlike (كذلك)', meaning: '"İşte böylece" karşılaştırmalı sonuç kalıbı.' },
  لله: { category: 'Harf-i Cer + Özel Ad', title: 'lillâhi (لِلّهِ)', meaning: '"Allah\'a özgüdür / Allah içindir" aidiyet ve yöneliş.' },
  بالله: { category: 'Harf-i Cer + Özel Ad', title: 'billâhi (بِاللّهِ)', meaning: '"Allah\'a / Allah ile" güven ve dayanak bağı.' },
};

function candidateVariants(norm: string): string[] {
  const out = [norm];
  // Strip leading conjunction/preposition single-letter prefixes (و، ف، ب، ل، ك، أ)
  if (norm.length >= 3 && /^[وفبلكا]/.test(norm)) {
    out.push(norm.slice(1));
  }
  if (norm.length >= 4 && /^(ول|وب|فل|فب|ال)/.test(norm)) {
    out.push(norm.slice(2));
  }
  return out;
}

/**
 * Resolve a single non-root Arabic word against the v3.1 ParticlesMapData and
 * built-in functional Arabic lexicon so every clicked word in Faz 2 Meal has
 * a concise, accurate linguistic card.
 */
export function resolveNonRootWord(
  wordUthmani: string,
  wordRasm: string,
  index: number,
  particles: ParticlesMapData
): MealWordInfo {
  const norm = normalizeArabicWordForLookup(wordUthmani);
  const variants = candidateVariants(norm);

  // 1. Check Huruf-u Muqattaat first (exact match on surah opening initials)
  if (particles.huruf_muqattaat) {
    for (const combo of particles.huruf_muqattaat.combinations) {
      if (normalizeArabicWordForLookup(combo.arabic) === norm) {
        return {
          index,
          word_uthmani: wordUthmani,
          word_rasm: wordRasm,
          is_pause_mark: false,
          kind: 'muqattaat',
          title: `Hurûf-u Mukattaa (${combo.arabic})`,
          category_label: 'Köksüz Katman · Hurûf-u Mukattaa',
          short_meaning: particles.huruf_muqattaat.tabula_rasa_rule,
          detail_note: `Kur'an'da ${combo.occurrences} kez geçer (${combo.refs.slice(0, 4).join(', ')}).`,
        };
      }
    }
  }

  // 2. Check Proper Names (v3.1)
  for (const pn of particles.proper_names) {
    const pnNorm = normalizeArabicWordForLookup(pn.arabic);
    const lemmas = (pn.corpus_lemmas ?? []).map(normalizeArabicWordForLookup);
    if (variants.some((v) => v === pnNorm || lemmas.includes(v))) {
      return {
        index,
        word_uthmani: wordUthmani,
        word_rasm: wordRasm,
        is_pause_mark: false,
        kind: 'proper_name',
        title: pn.arabic,
        category_label: 'Köksüz Katman · Özel İsim',
        short_meaning: pn.core_meaning,
        detail_note: pn.etymology,
      };
    }
  }

  // 3. Check Rootless Concepts (v3.1)
  for (const rc of particles.rootless_concepts) {
    const rcNorm = normalizeArabicWordForLookup(rc.arabic);
    const lemmas = (rc.corpus_lemmas ?? []).map(normalizeArabicWordForLookup);
    if (variants.some((v) => v === rcNorm || lemmas.includes(v))) {
      return {
        index,
        word_uthmani: wordUthmani,
        word_rasm: wordRasm,
        is_pause_mark: false,
        kind: 'particle',
        title: rc.arabic,
        category_label: 'Köksüz Katman · Kavram',
        short_meaning: rc.core_meaning,
        detail_note: rc.etymology,
      };
    }
  }

  // 4. Check Prepositions (v3.1)
  for (const prep of particles.prepositions) {
    const prepAr = normalizeArabicWordForLookup(prep.arabic.split(/[(\s/]+/)[0] ?? prep.arabic);
    if (prepAr && (norm === prepAr || (prepAr.length >= 2 && variants.includes(prepAr)))) {
      return {
        index,
        word_uthmani: wordUthmani,
        word_rasm: wordRasm,
        is_pause_mark: false,
        kind: 'particle',
        title: prep.latin ? `${prep.arabic} (${prep.latin})` : prep.arabic,
        category_label: 'Köksüz Katman · Harf-i Cer / Edat',
        short_meaning: prep.core_vector,
        detail_note: prep.mechanical_function,
      };
    }
  }

  // 5. Disambiguate إِنَّا ("Kuşkusuz biz") from أَنَا ("Ben") before diacritic-folded lookup
  if (
    (norm === 'انا' || norm === 'وانا' || norm === 'فانا') &&
    (/(?:^|[وف][\u064B-\u065F]*)إِ?نّ/.test(wordUthmani) || /نَّ[اآ]/.test(wordUthmani))
  ) {
    return {
      index,
      word_uthmani: wordUthmani,
      word_rasm: wordRasm,
      is_pause_mark: false,
      kind: 'functional',
      title: 'innâ (إنّا)',
      category_label: 'Edat + Zamir',
      short_meaning: '"Kuşkusuz biz" vurgulu bildirim.',
    };
  }

  // 6. Check Functional Lexicon (pronouns, relatives, compound prepositions, negations)
  for (const v of variants) {
    const hit = COMMON_FUNCTIONAL_WORDS[v];
    if (hit) {
      return {
        index,
        word_uthmani: wordUthmani,
        word_rasm: wordRasm,
        is_pause_mark: false,
        kind: 'functional',
        title: hit.title,
        category_label: hit.category,
        short_meaning: hit.meaning,
      };
    }
  }

  return {
    index,
    word_uthmani: wordUthmani,
    word_rasm: wordRasm,
    is_pause_mark: false,
    kind: 'unknown',
    title: wordUthmani,
    category_label: 'Yapısal / Bağlamsal Kelime',
    short_meaning:
      'Bu kelime ayette bağlamsal veya yapısal (edat/zamir/eklemeli) görev üstlenir. Ayet Masasında tüm ayet dokusuyla birlikte inceleyebilirsiniz.',
  };
}

/**
 * Convert aligned AyahWordToken[] (from alignAyahWords) into MealWordInfo[]
 * combining locked root dossiers with v3.1 rootless/particle lookups.
 */
export function buildMealWordInfos(
  tokens: AyahWordToken[],
  rasmWords: string[],
  particles: ParticlesMapData
): MealWordInfo[] {
  let rasmCursor = 0;
  return tokens.map((tok) => {
    if (tok.isPauseMark) {
      return {
        index: tok.index,
        word_uthmani: tok.text,
        word_rasm: tok.text,
        is_pause_mark: true,
        kind: 'unknown',
        title: tok.text,
        category_label: 'Vakıf İşareti',
        short_meaning: 'Tilavet durak işareti.',
      };
    }

    const rasmFallback = rasmWords[rasmCursor] ?? tok.text;
    rasmCursor += 1;

    if (tok.match) {
      const m: AyahWordMatch = tok.match;
      const conceptClean = m.concept_name.split('(')[0].trim();
      const shortMeaning =
        m.contextual_meaning ||
        m.target_word_literal_irab ||
        m.unified_core_mechanism ||
        m.physical_core ||
        conceptClean;
      const detailNote =
        m.physical_core && m.physical_core !== shortMeaning
          ? `Fiziksel çekirdek: ${m.physical_core}`
          : m.unified_core_mechanism && m.unified_core_mechanism !== shortMeaning
            ? m.unified_core_mechanism
            : undefined;

      return {
        index: tok.index,
        word_uthmani: tok.text,
        word_rasm: m.target_word_rasm || rasmFallback,
        is_pause_mark: false,
        kind: 'root',
        title: conceptClean,
        category_label: `Mühürlü Kök · ${m.root} (${m.root_latin})`,
        short_meaning: shortMeaning,
        detail_note: detailNote,
        root: m.root,
        root_latin: m.root_latin,
        slug: m.slug,
        lemma: m.lemma,
        pos: m.pos,
        literal_irab: m.target_word_literal_irab,
      };
    }

    return resolveNonRootWord(tok.text, rasmFallback, tok.index, particles);
  });
}
