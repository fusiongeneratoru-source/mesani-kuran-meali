import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';
import {
  buildAyahAudioRelativePath,
  GEMINI_TTS_VOICES,
  getGeminiVoiceOption,
  parseAyahRefForAudio,
  type GeminiVoiceName,
} from '../lib/audioNarration';

export const ALLOWED_TTS_VOICES = ['Charon', 'Fenrir', 'Kore', 'Zephyr'] as const;
export type AllowedTtsVoice = GeminiVoiceName;

const TTS_MODEL = 'gemini-3.8-flash-lite-tts';
const MAX_CACHE_ENTRIES = 120;
const audioCache = new Map<string, { buffer: Buffer; mimeType: string }>();

export const AUDIO_ARCHIVE_DIR = path.resolve(process.cwd(), 'data', 'audio');

const ARCHIVE_EXT_MIME: Array<{ ext: 'mp3' | 'ogg' | 'wav'; mimeType: string }> = [
  { ext: 'mp3', mimeType: 'audio/mpeg' },
  { ext: 'ogg', mimeType: 'audio/ogg' },
  { ext: 'wav', mimeType: 'audio/wav' },
];

let cachedTtsClient: GoogleGenAI | null = null;
let cachedApiKey = '';

function getTtsClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim() || '';
  if (!apiKey) {
    throw new TtsApiError(
      503,
      'Gemini seslendirme anahtarı yapılandırılmamış. Ayarlar > Secrets üzerinden GEMINI_API_KEY ekleyebilir veya Tarayıcı Sesi modunu kullanabilirsiniz.'
    );
  }
  if (!cachedTtsClient || cachedApiKey !== apiKey) {
    // speechMetadata and speechConfig require v1beta on @google/genai >= 3.0
    cachedTtsClient = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    cachedApiKey = apiKey;
  }
  return cachedTtsClient;
}

export class TtsApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function isGeminiTtsConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

export function normalizeVoice(raw: unknown): AllowedTtsVoice {
  if (typeof raw === 'string' && (ALLOWED_TTS_VOICES as readonly string[]).includes(raw)) {
    return raw as AllowedTtsVoice;
  }
  return 'Charon';
}

function resolveSafeArchivePath(relPath: string): string | null {
  const full = path.resolve(AUDIO_ARCHIVE_DIR, relPath);
  if (!full.startsWith(AUDIO_ARCHIVE_DIR + path.sep)) return null;
  return full;
}

/**
 * Converts a 24kHz mono WAV buffer to compact MP3 (64 kbps) using ffmpeg/libmp3lame.
 * Returns null if ffmpeg is unavailable so callers can gracefully fall back to WAV.
 */
export async function convertWavToMp3(wavBuffer: Buffer): Promise<Buffer | null> {
  return new Promise((resolve) => {
    const child = spawn(
      'ffmpeg',
      [
        '-hide_banner',
        '-loglevel',
        'error',
        '-f',
        'wav',
        '-i',
        'pipe:0',
        '-codec:a',
        'libmp3lame',
        '-b:a',
        '64k',
        '-ar',
        '24000',
        '-ac',
        '1',
        '-f',
        'mp3',
        'pipe:1',
      ],
      { stdio: ['pipe', 'pipe', 'ignore'] }
    );

    const chunks: Buffer[] = [];
    let settled = false;
    const finish = (res: Buffer | null) => {
      if (!settled) {
        settled = true;
        resolve(res);
      }
    };

    child.stdout.on('data', (chunk: Buffer) => chunks.push(chunk));
    child.on('error', () => finish(null));
    child.on('close', (code) => {
      if (code === 0 && chunks.length > 0) {
        finish(Buffer.concat(chunks));
      } else {
        finish(null);
      }
    });

    child.stdin.on('error', () => finish(null));
    child.stdin.end(wavBuffer);
  });
}

export async function readArchivedAyahAudio(
  voice: AllowedTtsVoice,
  surah: number,
  ayah: number
): Promise<{ buffer: Buffer; mimeType: string; filePath: string } | null> {
  for (const { ext, mimeType } of ARCHIVE_EXT_MIME) {
    const rel = buildAyahAudioRelativePath(voice, surah, ayah, ext);
    const full = resolveSafeArchivePath(rel);
    if (!full) continue;
    try {
      const buffer = await fs.readFile(full);
      if (buffer.length >= 44) {
        return { buffer, mimeType, filePath: full };
      }
    } catch {
      // Not present in archive
    }
  }
  return null;
}

export async function saveArchivedAyahAudio(
  voice: AllowedTtsVoice,
  surah: number,
  ayah: number,
  audioBuffer: Buffer,
  ext: 'mp3' | 'wav' = 'mp3'
): Promise<string | null> {
  const rel = buildAyahAudioRelativePath(voice, surah, ayah, ext);
  const full = resolveSafeArchivePath(rel);
  if (!full) return null;
  try {
    await fs.mkdir(path.dirname(full), { recursive: true });
    const tmp = `${full}.${process.pid}.${Date.now()}.tmp`;
    await fs.writeFile(tmp, audioBuffer);
    await fs.rename(tmp, full);
    return full;
  } catch {
    return null;
  }
}

export async function getAudioArchiveStatus(): Promise<{
  archiveAvailable: boolean;
  totalArchiveClips: number;
  byVoice: Record<AllowedTtsVoice, number>;
}> {
  const byVoice: Record<AllowedTtsVoice, number> = {
    Charon: 0,
    Fenrir: 0,
    Kore: 0,
    Zephyr: 0,
  };
  let totalArchiveClips = 0;

  for (const voice of ALLOWED_TTS_VOICES) {
    const voiceDir = path.join(AUDIO_ARCHIVE_DIR, voice);
    let surahDirs: string[] = [];
    try {
      surahDirs = await fs.readdir(voiceDir);
    } catch {
      continue;
    }
    for (const sDir of surahDirs) {
      if (!/^\d{3}$/.test(sDir)) continue;
      try {
        const files = await fs.readdir(path.join(voiceDir, sDir));
        const audioFiles = files.filter((f) => /\.(wav|mp3|ogg)$/i.test(f));
        byVoice[voice] += audioFiles.length;
        totalArchiveClips += audioFiles.length;
      } catch {
        // ignore unreadable dir
      }
    }
  }

  return {
    archiveAvailable: totalArchiveClips > 0,
    totalArchiveClips,
    byVoice,
  };
}

export async function synthesizeTurkishSpeech(params: {
  text: string;
  voice?: unknown;
  kind?: 'ayah' | 'announcement';
  ref?: unknown;
  includeAyahNumber?: boolean;
  persistToArchive?: boolean;
}): Promise<{
  wavBuffer: Buffer;
  mimeType: string;
  cached: boolean;
  source: 'archive' | 'cache' | 'gemini';
  voice: AllowedTtsVoice;
}> {
  const cleanedText = params.text.trim();
  if (!cleanedText) {
    throw new TtsApiError(400, 'Seslendirilecek metin boş olamaz.');
  }
  if (cleanedText.length > 2400) {
    throw new TtsApiError(400, 'Seslendirilecek metin çok uzun (en fazla 2400 karakter).');
  }

  const voice = normalizeVoice(params.voice);
  const voiceOption = getGeminiVoiceOption(voice);
  const kind = params.kind === 'announcement' ? 'announcement' : 'ayah';
  const parsedRef = kind === 'ayah' && !params.includeAyahNumber ? parseAyahRefForAudio(params.ref) : null;

  // 1. Check permanent per-ayah audio archive on disk first (instant & zero API cost)
  if (parsedRef) {
    const archived = await readArchivedAyahAudio(voice, parsedRef.surah, parsedRef.ayah);
    if (archived) {
      return {
        wavBuffer: archived.buffer,
        mimeType: archived.mimeType,
        cached: true,
        source: 'archive',
        voice,
      };
    }
  }

  const style = kind === 'announcement' ? voiceOption.announcementStyle : voiceOption.ayahStyle;

  const cacheKey = crypto
    .createHash('sha1')
    .update(`${TTS_MODEL}|${voice}|${kind}|${cleanedText}`)
    .digest('hex');

  // 2. Check in-memory LRU cache
  const hit = audioCache.get(cacheKey);
  if (hit) {
    audioCache.delete(cacheKey);
    audioCache.set(cacheKey, hit);
    return { wavBuffer: hit.buffer, mimeType: hit.mimeType, cached: true, source: 'cache', voice };
  }

  // 3. Synthesize live via Gemini 3.8 TTS
  const ttsAi = getTtsClient();

  try {
    const response = await ttsAi.models.generateContent({
      model: TTS_MODEL,
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: cleanedText,
              speechMetadata: {
                style,
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voice },
          },
        },
      },
    });

    const base64Audio =
      response.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)?.inlineData?.data;

    if (!base64Audio) {
      throw new TtsApiError(502, 'Ses verisi üretilemedi. Lütfen tekrar deneyin.');
    }

    const rawWavBuffer = Buffer.from(base64Audio, 'base64');
    if (rawWavBuffer.length < 44) {
      throw new TtsApiError(502, 'Geçersiz ses çıktısı alındı.');
    }

    // Encode to compact 64 kbps mono MP3 via ffmpeg/libmp3lame (falls back to WAV if unavailable)
    const mp3Buffer = await convertWavToMp3(rawWavBuffer);
    const outBuffer = mp3Buffer ?? rawWavBuffer;
    const outExt: 'mp3' | 'wav' = mp3Buffer ? 'mp3' : 'wav';
    const outMime = mp3Buffer ? 'audio/mpeg' : 'audio/wav';

    // Save per-ayah clip to persistent disk archive so future plays are instant
    if (parsedRef && params.persistToArchive !== false) {
      await saveArchivedAyahAudio(voice, parsedRef.surah, parsedRef.ayah, outBuffer, outExt);
    }

    if (audioCache.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = audioCache.keys().next().value;
      if (oldestKey) audioCache.delete(oldestKey);
    }
    audioCache.set(cacheKey, { buffer: outBuffer, mimeType: outMime });

    return { wavBuffer: outBuffer, mimeType: outMime, cached: false, source: 'gemini', voice };
  } catch (err) {
    if (err instanceof TtsApiError) throw err;
    const msg = err instanceof Error ? err.message : String(err);
    const statusMatch = msg.match(/\b(400|401|403|404|429|500|503)\b/);
    const status = statusMatch ? Number(statusMatch[1]) : 502;
    if (status === 429) {
      throw new TtsApiError(
        429,
        'Gemini seslendirme kotası geçici olarak doldu. Kısa süre sonra deneyebilir veya Tarayıcı Sesi moduna geçebilirsiniz.'
      );
    }
    if (status === 401 || status === 403) {
      throw new TtsApiError(
        status,
        'Gemini seslendirme yetkisi doğrulanamadı. Ayarlar > Secrets panelinden anahtarınızı kontrol edebilir veya Tarayıcı Sesi moduna geçebilirsiniz.'
      );
    }
    throw new TtsApiError(status, `Seslendirme oluşturulamadı: ${msg.slice(0, 180)}`);
  }
}

export { GEMINI_TTS_VOICES };
