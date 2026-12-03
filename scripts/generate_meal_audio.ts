import fs from 'node:fs/promises';
import path from 'node:path';
import {
  buildAyahAudioRelativePath,
  buildAyahSpokenText,
  GEMINI_TTS_VOICES,
  type GeminiVoiceName,
} from '../src/lib/audioNarration';
import {
  ALLOWED_TTS_VOICES,
  AUDIO_ARCHIVE_DIR,
  isGeminiTtsConfigured,
  readArchivedAyahAudio,
  synthesizeTurkishSpeech,
  TtsApiError,
} from '../src/server/ttsService';

interface QuranMealFile {
  surahs: Record<
    string,
    {
      meta: { surah: number; name: string; ayah_count: number };
      ayahs: Array<{ surah: number; ayah: number; ref: string; meal_turkish: string }>;
    }
  >;
}

function parseSurahSelection(raw: string | undefined): number[] {
  if (!raw || raw === 'all') {
    return Array.from({ length: 114 }, (_, i) => i + 1);
  }
  const set = new Set<number>();
  for (const part of raw.split(',')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const rangeMatch = trimmed.match(/^(\d{1,3})\s*-\s*(\d{1,3})$/);
    if (rangeMatch) {
      const start = Math.max(1, Number(rangeMatch[1]));
      const end = Math.min(114, Number(rangeMatch[2]));
      for (let s = start; s <= end; s++) set.add(s);
    } else {
      const n = Number.parseInt(trimmed, 10);
      if (Number.isInteger(n) && n >= 1 && n <= 114) set.add(n);
    }
  }
  return Array.from(set).sort((a, b) => a - b);
}

function parseVoiceSelection(raw: string | undefined): GeminiVoiceName[] {
  if (!raw || raw === 'all') {
    return [...ALLOWED_TTS_VOICES];
  }
  const selected = raw
    .split(',')
    .map((v) => v.trim())
    .filter((v): v is GeminiVoiceName =>
      (ALLOWED_TTS_VOICES as readonly string[]).includes(v)
    );
  return selected.length > 0 ? Array.from(new Set(selected)) : [...ALLOWED_TTS_VOICES];
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  const args = process.argv.slice(2);
  const getArg = (prefix: string) =>
    args.find((a) => a.startsWith(prefix))?.slice(prefix.length);

  const surahs = parseSurahSelection(getArg('--surahs='));
  const voices = parseVoiceSelection(getArg('--voices='));
  const delayMs = Math.max(200, Number.parseInt(getArg('--delay=') ?? '1200', 10) || 1200);
  const force = args.includes('--force');
  const dryRun = args.includes('--dry-run');

  if (!dryRun && !isGeminiTtsConfigured()) {
    console.error(
      'HATA: GEMINI_API_KEY tanımlı değil. Ses üretimi için ortam değişkeni olarak GEMINI_API_KEY tanımlayın.'
    );
    process.exit(1);
  }

  const mealPath = path.resolve(process.cwd(), 'data', 'meal', 'quran_meal.json');
  const raw = await fs.readFile(mealPath, 'utf8');
  const meal = JSON.parse(raw) as QuranMealFile;

  const jobs: Array<{
    voice: GeminiVoiceName;
    surah: number;
    surahName: string;
    ayah: number;
    ref: string;
    text: string;
  }> = [];

  for (const voice of voices) {
    for (const surahNum of surahs) {
      const sObj = meal.surahs[String(surahNum)];
      if (!sObj) continue;
      for (const a of sObj.ayahs) {
        const spoken = buildAyahSpokenText(a.ayah, a.meal_turkish, false);
        if (!spoken) continue;
        jobs.push({
          voice,
          surah: a.surah,
          surahName: sObj.meta.name,
          ayah: a.ayah,
          ref: a.ref,
          text: spoken,
        });
      }
    }
  }

  console.log(
    `Hazırlık: ${voices.length} ses (${voices.join(', ')}) × ${surahs.length} sure = ${jobs.length} ayet klibi.`
  );
  if (dryRun) {
    console.log('Dry-run modu: ilk 5 örnek yol:');
    for (const j of jobs.slice(0, 5)) {
      console.log(`  data/audio/${buildAyahAudioRelativePath(j.voice, j.surah, j.ayah, 'mp3')}`);
    }
    return;
  }

  await fs.mkdir(AUDIO_ARCHIVE_DIR, { recursive: true });

  let generated = 0;
  let skipped = 0;
  let failed = 0;

  for (let i = 0; i < jobs.length; i++) {
    const job = jobs[i];
    if (!force) {
      const existing = await readArchivedAyahAudio(job.voice, job.surah, job.ayah);
      if (existing) {
        skipped++;
        continue;
      }
    }

    let attempt = 0;
    let ok = false;
    while (attempt < 4 && !ok) {
      attempt++;
      try {
        await synthesizeTurkishSpeech({
          text: job.text,
          voice: job.voice,
          kind: 'ayah',
          ref: job.ref,
          includeAyahNumber: false,
          persistToArchive: true,
        });
        generated++;
        ok = true;
        if (generated % 10 === 0 || i === jobs.length - 1) {
          console.log(
            `[${i + 1}/${jobs.length}] ${job.voice} ${job.ref} (${job.surahName}) · üretilen=${generated}, atlanan=${skipped}, hata=${failed}`
          );
        }
      } catch (err) {
        const status = err instanceof TtsApiError ? err.status : 500;
        const msg = err instanceof Error ? err.message : String(err);
        if (status === 429 && attempt < 4) {
          const wait = delayMs * attempt * 3;
          console.warn(`429 kota uyarısı (${job.voice} ${job.ref}), ${wait}ms bekleniyor...`);
          await sleep(wait);
        } else if (attempt >= 4 || status === 401 || status === 403) {
          failed++;
          console.error(`Hata (${job.voice} ${job.ref}): ${msg}`);
          if (status === 401 || status === 403) process.exit(1);
          break;
        } else {
          await sleep(delayMs * attempt);
        }
      }
    }

    if (i < jobs.length - 1) {
      await sleep(delayMs);
    }
  }

  const manifest = {
    updatedAt: new Date().toISOString(),
    model: 'gemini-3.8-flash-lite-tts',
    format: 'audio/mpeg (MP3 64kbps 24kHz mono)',
    voices: GEMINI_TTS_VOICES.map((v) => ({
      id: v.id,
      gender: v.gender,
      label: v.label,
      description: v.description,
    })),
    lastRun: { surahs, voices, generated, skipped, failed },
  };
  await fs.writeFile(
    path.join(AUDIO_ARCHIVE_DIR, 'manifest.json'),
    JSON.stringify(manifest, null, 2) + '\n',
    'utf8'
  );

  console.log(`Tamamlandı: üretilen=${generated}, atlanan=${skipped}, hata=${failed}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
