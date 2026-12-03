import crypto from 'node:crypto';
import { GoogleGenAI } from '@google/genai';

export const ALLOWED_TTS_VOICES = ['Kore', 'Charon', 'Zephyr', 'Puck', 'Fenrir'] as const;
export type AllowedTtsVoice = (typeof ALLOWED_TTS_VOICES)[number];

const TTS_MODEL = 'gemini-3.8-flash-lite-tts';
const MAX_CACHE_ENTRIES = 120;
const audioCache = new Map<string, Buffer>();

let cachedTtsClient: GoogleGenAI | null = null;
let cachedApiKey = '';

function getTtsClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim() || '';
  if (!apiKey) {
    throw new TtsApiError(
      503,
      'Gemini seslendirme anahtarı yapılandırılmamış. Tarayıcı seslendirmesini kullanabilirsiniz.'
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
  return 'Kore';
}

export async function synthesizeTurkishSpeech(params: {
  text: string;
  voice?: unknown;
  kind?: 'ayah' | 'announcement';
}): Promise<{ wavBuffer: Buffer; cached: boolean; voice: AllowedTtsVoice }> {
  const cleanedText = params.text.trim();
  if (!cleanedText) {
    throw new TtsApiError(400, 'Seslendirilecek metin boş olamaz.');
  }
  if (cleanedText.length > 2400) {
    throw new TtsApiError(400, 'Seslendirilecek metin çok uzun (en fazla 2400 karakter).');
  }

  const voice = normalizeVoice(params.voice);
  const style =
    params.kind === 'announcement'
      ? 'Sakin, duru, saygılı ve tane tane Türkçe sure başlığı duyurusu'
      : 'Sakin, ağırbaşlı, duru ve akıcı Türkçe Kur’an meali seslendirmesi';

  const cacheKey = crypto
    .createHash('sha1')
    .update(`${TTS_MODEL}|${voice}|${params.kind ?? 'ayah'}|${cleanedText}`)
    .digest('hex');

  const hit = audioCache.get(cacheKey);
  if (hit) {
    // Refresh LRU order
    audioCache.delete(cacheKey);
    audioCache.set(cacheKey, hit);
    return { wavBuffer: hit, cached: true, voice };
  }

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

    const wavBuffer = Buffer.from(base64Audio, 'base64');
    if (wavBuffer.length < 44) {
      throw new TtsApiError(502, 'Geçersiz ses çıktısı alındı.');
    }

    if (audioCache.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = audioCache.keys().next().value;
      if (oldestKey) audioCache.delete(oldestKey);
    }
    audioCache.set(cacheKey, wavBuffer);

    return { wavBuffer, cached: false, voice };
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
        'Gemini seslendirme yetkisi doğrulanamadı. Tarayıcı Sesi moduna geçebilirsiniz.'
      );
    }
    throw new TtsApiError(status, `Seslendirme oluşturulamadı: ${msg.slice(0, 180)}`);
  }
}
