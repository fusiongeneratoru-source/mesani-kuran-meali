import fs from 'node:fs/promises';
import path from 'node:path';
import {
  AI_STUDIO_TTS_URL,
  buildSurahTtsScript,
  formatSurahScriptAsTxt,
  GEMINI_38_TTS_MODEL,
  RECOMMENDED_QURAN_VOICES,
  TTS_EMOTION_PROFILES,
  type RawMealAyahInput,
  type SurahTtsScript,
  type TtsEmotionId,
  type TtsImpactLevel,
} from '../src/lib/ttsScriptBuilder';

interface RawMealJson {
  meta: {
    title: string;
    version: string;
    total_surahs: number;
    total_ayahs: number;
  };
  surahs: Record<
    string,
    {
      meta: {
        surah?: number;
        name?: string;
        name_tr?: string;
        arabic_name?: string;
        name_ar?: string;
        ayah_count?: number;
      };
      ayahs: Array<{
        surah: number;
        ayah: number;
        ref: string;
        meal_turkish: string;
        roots_arabic?: string[];
      }>;
    }
  >;
}

interface MealIndexJson {
  surahs: Record<
    string,
    {
      surah: number;
      name: string;
      arabic_name?: string;
      file: string;
    }
  >;
}

const MEDENI_SURAHS = new Set<number>([
  2, 3, 4, 5, 8, 9, 13, 22, 24, 33, 47, 48, 49, 55, 57, 58, 59, 60, 61, 62, 63,
  64, 65, 66, 76, 98, 99, 110,
]);

function fallbackSlug(surahNum: number, name: string): string {
  const ascii = name
    .replace(/[İIı]/g, 'i')
    .replace(/[Çç]/g, 'c')
    .replace(/[Ğğ]/g, 'g')
    .replace(/[Öö]/g, 'o')
    .replace(/[Şş]/g, 's')
    .replace(/[Üü]/g, 'u')
    .replace(/[Ââ]/g, 'a')
    .replace(/[Îî]/g, 'i')
    .replace(/[Ûû]/g, 'u')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return `${String(surahNum).padStart(3, '0')}_${ascii || 'sure'}`;
}

function stripTtsTags(text: string): string {
  return text
    .replace(/<(short pause|long pause|breath)>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildReadmeContent(stats: {
  totalSurahs: number;
  totalAyahs: number;
  totalChunks: number;
  emotionCounts: Record<TtsEmotionId, number>;
  impactCounts: Record<TtsImpactLevel, number>;
}): string {
  const lines: string[] = [];
  lines.push('================================================================================');
  lines.push("GEMINI 3.8 FLASH TTS — KUR'AN MEALİ SESLENDİRME REHBERİ (6.236 AYET)");
  lines.push('================================================================================');
  lines.push('');
  lines.push(`AI Studio Linki : ${AI_STUDIO_TTS_URL}`);
  lines.push(`Model           : ${GEMINI_38_TTS_MODEL}`);
  lines.push(`Kapsam          : ${stats.totalSurahs} Sure · ${stats.totalAyahs} Ayet · ${stats.totalChunks} AI Studio Parçası`);
  lines.push('');
  lines.push('1) ÖNERİLEN 2 SES (1 ERKEK + 1 KADIN)');
  lines.push('--------------------------------------------------------------------------------');
  lines.push(
    `• ERKEK : ${RECOMMENDED_QURAN_VOICES.male.voice_name} (Alternatif: ${RECOMMENDED_QURAN_VOICES.male.alternative_voice})`
  );
  lines.push(`  Karakter : ${RECOMMENDED_QURAN_VOICES.male.character_tr}`);
  lines.push(
    `• KADIN : ${RECOMMENDED_QURAN_VOICES.female.voice_name} (Alternatif: ${RECOMMENDED_QURAN_VOICES.female.alternative_voice})`
  );
  lines.push(`  Karakter : ${RECOMMENDED_QURAN_VOICES.female.character_tr}`);
  lines.push('');
  lines.push('2) GOOGLE AI STUDIO KULLANIM ADIMLARI');
  lines.push('--------------------------------------------------------------------------------');
  lines.push('1. Yukarıdaki AI Studio linkini açın ve "Single-speaker audio" modunda kalın.');
  lines.push('2. Speaker menüsünden Erkek için "Charon", Kadın için "Sulafat" sesini seçin.');
  lines.push('3. İlgili sure dosyasını açın (ör. surahs/001_fatiha.txt).');
  lines.push('4. Parçadaki [STYLE - ERKEK] veya [STYLE - KADIN] satırını AI Studio\'daki');
  lines.push('   "Style" kutusuna yapıştırın.');
  lines.push('   ÖNEMLİ: Style talimatını asla ana metin kutusuna yapıştırmayın; aksi halde');
  lines.push('   model İngilizce talimatı sesli okur.');
  lines.push('5. [YAPIŞTIRILACAK METİN] altındaki metni ana metin kutusuna doğrudan yapıştırıp');
  lines.push('   "Run" butonuna basın ve çıktıyı indirin.');
  lines.push('6. Metinlerde yalnızca Gemini 3.8 Flash TTS uyumlu, Kur\'an vakarını koruyan');
  lines.push('   açılı parantez etiketleri (<breath>, <short pause>, <long pause>) vardır.');
  lines.push('   Mealdeki hiçbir Türkçe kelime değiştirilmemiştir (%100 birebir).');
  lines.push('7. Her ayet arasında <long pause> bırakıldığı için uzun ses dosyaları daha sonra');
  lines.push('   sessizlik tespiti (ffmpeg silencedetect) ile ayet ayet otomatik bölünebilir.');
  lines.push('');
  lines.push('3) DOSYA YAPISI');
  lines.push('--------------------------------------------------------------------------------');
  lines.push('• quran_meal_tts_all_6236.json        : Tüm 114 sure / 6.236 ayet için tam JSON');
  lines.push('                                        (ayet bazlı duygu, etki, Style ve tts_text)');
  lines.push('• quran_meal_tts_all_copy_paste.txt   : Tüm 114 sure tek büyük yapıştırma TXT\'si');
  lines.push('• surahs/001_fatiha.txt .. 114_nas.txt: Sure sure ayrılmış hazır yapıştırma TXT\'leri');
  lines.push('');
  lines.push('4) DUYGU TONU DAĞILIMI (6.236 AYET)');
  lines.push('--------------------------------------------------------------------------------');
  for (const profile of Object.values(TTS_EMOTION_PROFILES)) {
    const count = stats.emotionCounts[profile.id] ?? 0;
    const pct = ((count / stats.totalAyahs) * 100).toFixed(1);
    lines.push(
      `• ${profile.id.padEnd(16)} : ${String(count).padStart(4)} ayet (%${pct.padStart(4)}) — ${profile.label_tr}`
    );
    lines.push(`  Ton: ${profile.tone_tr}`);
  }
  lines.push('');
  lines.push('5) VURGU / ETKİ SEVİYESİ DAĞILIMI');
  lines.push('--------------------------------------------------------------------------------');
  lines.push(`• cok_vurucu : ${stats.impactCounts.cok_vurucu} ayet`);
  lines.push(`• vurgulu    : ${stats.impactCounts.vurgulu} ayet`);
  lines.push(`• normal     : ${stats.impactCounts.normal} ayet`);
  lines.push('');
  return lines.join('\n');
}

async function main() {
  const rootDir = process.cwd();
  const mealPath = path.resolve(rootDir, 'data', 'meal', 'quran_meal.json');
  const indexPath = path.resolve(rootDir, 'data', 'meal', 'meal_index.json');
  const outDir = path.resolve(rootDir, 'data', 'tts_scripts');
  const surahsOutDir = path.resolve(outDir, 'surahs');

  const [mealRaw, indexRaw] = await Promise.all([
    fs.readFile(mealPath, 'utf8'),
    fs.readFile(indexPath, 'utf8'),
  ]);
  const mealJson = JSON.parse(mealRaw) as RawMealJson;
  const indexJson = JSON.parse(indexRaw) as MealIndexJson;

  await fs.mkdir(surahsOutDir, { recursive: true });

  const surahNumbers = Object.keys(mealJson.surahs)
    .map((k) => Number.parseInt(k, 10))
    .filter((n) => Number.isInteger(n))
    .sort((a, b) => a - b);

  if (surahNumbers.length !== 114) {
    throw new Error(`Expected 114 surahs, found ${surahNumbers.length}`);
  }

  const surahScripts: SurahTtsScript[] = [];
  const allTxtSections: string[] = [];

  const emotionCounts: Record<TtsEmotionId, number> = {
    besmele_acilis: 0,
    yemin_vurgulu: 0,
    uyari_celal: 0,
    rahmet_mujde: 0,
    dua_yakaris: 0,
    soru_tefekkur: 0,
    kissa_anlati: 0,
    hukum_ogut: 0,
  };
  const impactCounts: Record<TtsImpactLevel, number> = {
    normal: 0,
    vurgulu: 0,
    cok_vurucu: 0,
  };

  let totalAyahs = 0;
  let totalChunks = 0;

  for (const surahNum of surahNumbers) {
    const rawSurah = mealJson.surahs[String(surahNum)];
    const indexEntry = indexJson.surahs[String(surahNum)];
    const revelation = MEDENI_SURAHS.has(surahNum) ? 'Medenî' : 'Mekkî';

    const ayahsInput: RawMealAyahInput[] = rawSurah.ayahs
      .slice()
      .sort((a, b) => a.ayah - b.ayah)
      .map((a) => ({
        surah: a.surah,
        ayah: a.ayah,
        ref: a.ref || `${surahNum}:${a.ayah}`,
        meal_turkish: a.meal_turkish,
        roots_arabic: a.roots_arabic,
      }));

    const surahName =
      indexEntry?.name || rawSurah.meta?.name || rawSurah.meta?.name_tr || `Sure ${surahNum}`;
    const surahArabicName =
      indexEntry?.arabic_name || rawSurah.meta?.arabic_name || rawSurah.meta?.name_ar || '';

    const script = buildSurahTtsScript(
      {
        surah: surahNum,
        name: surahName,
        arabic_name: surahArabicName,
        revelation,
        ayahs: ayahsInput,
      },
      5000,
      420
    );

    // 100% verbatim fidelity audit for every ayah
    for (const entry of script.ayahs) {
      const expected = entry.meal_turkish.trim().replace(/\s+/g, ' ');
      const reconstructed = stripTtsTags(entry.tts_text);
      if (reconstructed !== expected) {
        throw new Error(
          `Verbatim mismatch at ${entry.ref}:\nExpected: ${expected}\nGot     : ${reconstructed}`
        );
      }
      emotionCounts[entry.emotion] += 1;
      impactCounts[entry.impact_level] += 1;
      totalAyahs += 1;
    }

    totalChunks += script.ai_studio_chunks.length;
    surahScripts.push(script);

    const surahTxt = formatSurahScriptAsTxt(script);
    allTxtSections.push(surahTxt);

    const slugFromIndex = indexEntry?.file
      ? path.basename(indexEntry.file, '.json')
      : fallbackSlug(surahNum, surahName);
    const surahTxtPath = path.resolve(surahsOutDir, `${slugFromIndex}.txt`);
    await fs.writeFile(surahTxtPath, surahTxt, 'utf8');
  }

  const readmeContent = buildReadmeContent({
    totalSurahs: surahScripts.length,
    totalAyahs,
    totalChunks,
    emotionCounts,
    impactCounts,
  });

  const combinedJsonPayload = {
    meta: {
      title: "Tabula Rasa Kur'an Meali — Gemini 3.8 Flash TTS Seslendirme Paketi",
      source_meal: mealJson.meta.title,
      model: GEMINI_38_TTS_MODEL,
      ai_studio_url: AI_STUDIO_TTS_URL,
      generated_at: new Date().toISOString(),
      total_surahs: surahScripts.length,
      total_ayahs: totalAyahs,
      total_ai_studio_chunks: totalChunks,
      verbatim_verified: true,
      allowed_inline_tags: ['<breath>', '<short pause>', '<long pause>'],
      usage_note_tr:
        'style_male veya style_female metnini AI Studio Style kutusuna; paste_text (veya tek ayet için tts_text) metnini ana metin kutusuna yapıştırın.',
      emotion_distribution: emotionCounts,
      impact_distribution: impactCounts,
    },
    voices: RECOMMENDED_QURAN_VOICES,
    emotion_profiles: TTS_EMOTION_PROFILES,
    surahs: surahScripts,
  };

  const combinedTxtContent = [
    readmeContent,
    '',
    '################################################################################',
    'TÜM 114 SURE — AI STUDIO HAZIR YAPIŞTIRMA METİNLERİ',
    '################################################################################',
    '',
    ...allTxtSections,
  ].join('\n');

  const readmePath = path.resolve(outDir, 'README_AI_STUDIO_KULLANIM.txt');
  const jsonPath = path.resolve(outDir, 'quran_meal_tts_all_6236.json');
  const txtPath = path.resolve(outDir, 'quran_meal_tts_all_copy_paste.txt');

  await Promise.all([
    fs.writeFile(readmePath, readmeContent, 'utf8'),
    fs.writeFile(jsonPath, JSON.stringify(combinedJsonPayload, null, 2), 'utf8'),
    fs.writeFile(txtPath, combinedTxtContent, 'utf8'),
  ]);

  const [jsonStat, txtStat] = await Promise.all([fs.stat(jsonPath), fs.stat(txtPath)]);

  console.log('=== GEMINI 3.8 FLASH TTS EXPORT COMPLETE ===');
  console.log(`Surahs : ${surahScripts.length}`);
  console.log(`Ayahs  : ${totalAyahs} (100% verbatim verified)`);
  console.log(`Chunks : ${totalChunks}`);
  console.log(`JSON   : ${(jsonStat.size / (1024 * 1024)).toFixed(2)} MB -> data/tts_scripts/quran_meal_tts_all_6236.json`);
  console.log(`TXT    : ${(txtStat.size / (1024 * 1024)).toFixed(2)} MB -> data/tts_scripts/quran_meal_tts_all_copy_paste.txt`);
  console.log('Emotion distribution:', emotionCounts);
  console.log('Impact distribution :', impactCounts);
}

main().catch((err) => {
  console.error('Export failed:', err);
  process.exit(1);
});
