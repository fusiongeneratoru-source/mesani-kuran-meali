import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import {
  compareRoots,
  getAyahWorkbench,
  getCorpusIndex,
  getLearningPaths,
  getMealAyahsByRefs,
  getMealAyahWords,
  getMealGlossary,
  getMealOverview,
  getMealSurah,
  getOverview,
  getRootConceptGraph,
  getRootDossier,
  getTefsirOverview,
  getTefsirRules,
  getTefsirSurah,
  queryMesaniPairs,
  queryRoots,
  searchAyahs,
  searchMealAyahs,
  searchTefsir,
} from './src/server/corpusStore';
import {
  fetchProviderLiveModels,
  getServerProvidersCatalog,
  QaApiError,
  streamQaAnswer,
  type QaChatTurn,
} from './src/server/geminiClient';
import {
  GEMINI_TTS_VOICES,
  getAudioArchiveStatus,
  isGeminiTtsConfigured,
  normalizeVoice,
  readArchivedAyahAudio,
  synthesizeTurkishSpeech,
  TtsApiError,
} from './src/server/ttsService';
import { DEFAULT_AI_PROVIDER } from './src/lib/aiProviders';
import type { RootSortKey } from './src/lib/corpusParser';
import type { QaExplanationLevel, TefsirMode } from './src/types/corpus';

const PORT = Number(process.env.PORT || 3000);
const HOST = '0.0.0.0';
const IS_PROD = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/overview', async (_req, res) => {
    try {
      const overview = await getOverview();
      res.json(overview);
    } catch (err) {
      console.error('Overview error:', err);
      res.status(500).json({ error: 'Arşiv özeti yüklenemedi.' });
    }
  });

  app.get('/api/roots', async (req, res) => {
    try {
      const q = typeof req.query.q === 'string' ? req.query.q : '';
      const stage = typeof req.query.stage === 'string' ? req.query.stage : 'all';
      const sortRaw = typeof req.query.sort === 'string' ? req.query.sort : 'rank';
      const validSorts: RootSortKey[] = ['rank', 'frequency', 'ayahs', 'alpha'];
      const sort: RootSortKey = validSorts.includes(sortRaw as RootSortKey)
        ? (sortRaw as RootSortKey)
        : 'rank';
      const page = Number.parseInt(String(req.query.page ?? '1'), 10) || 1;
      const limit = Number.parseInt(String(req.query.limit ?? '30'), 10) || 30;

      const data = await queryRoots({ q, stage, sort, page, limit });
      res.json(data);
    } catch (err) {
      console.error('Roots query error:', err);
      res.status(500).json({ error: 'Kök listesi sorgulanamadı.' });
    }
  });

  app.get('/api/roots/compare', async (req, res) => {
    try {
      const left = typeof req.query.left === 'string' ? req.query.left.trim() : '';
      const right = typeof req.query.right === 'string' ? req.query.right.trim() : '';
      if (!/^[a-zA-Z0-9_$-]+$/.test(left) || !/^[a-zA-Z0-9_$-]+$/.test(right)) {
        res.status(400).json({ error: 'Karşılaştırma için geçerli iki kök seçin.' });
        return;
      }
      const comparison = await compareRoots(left, right);
      if (!comparison) {
        res.status(404).json({ error: 'Seçilen köklerden biri arşivde bulunamadı.' });
        return;
      }
      res.json(comparison);
    } catch (err) {
      console.error('Compare roots error:', err);
      res.status(500).json({ error: 'Kök karşılaştırması yüklenemedi.' });
    }
  });

  app.get('/api/roots/:slug/graph', async (req, res) => {
    try {
      const slug = req.params.slug;
      if (!/^[a-zA-Z0-9_$-]+$/.test(slug)) {
        res.status(400).json({ error: 'Geçersiz kök kimliği.' });
        return;
      }
      const graph = await getRootConceptGraph(slug);
      if (!graph) {
        res.status(404).json({ error: 'Kavram haritası için kök bulunamadı.' });
        return;
      }
      res.json(graph);
    } catch (err) {
      console.error('Concept graph error:', err);
      res.status(500).json({ error: 'Kavram haritası oluşturulamadı.' });
    }
  });

  app.get('/api/roots/:slug', async (req, res) => {
    try {
      const slug = req.params.slug;
      if (!/^[a-zA-Z0-9_$-]+$/.test(slug)) {
        res.status(400).json({ error: 'Geçersiz kök kimliği.' });
        return;
      }
      const ayahQuery = typeof req.query.ayahQ === 'string' ? req.query.ayahQ : '';
      const surahRaw = Number.parseInt(String(req.query.surah ?? ''), 10);
      const surah = Number.isFinite(surahRaw) && surahRaw > 0 ? surahRaw : null;
      const page = Number.parseInt(String(req.query.page ?? '1'), 10) || 1;
      const limit = Number.parseInt(String(req.query.limit ?? '20'), 10) || 20;

      const dossier = await getRootDossier(slug, { ayahQuery, surah, page, limit });
      if (!dossier) {
        res.status(404).json({ error: 'Kök dosyası bulunamadı.' });
        return;
      }
      res.json(dossier);
    } catch (err) {
      console.error('Dossier error:', err);
      res.status(500).json({ error: 'Kök dosyası okunamadı.' });
    }
  });

  app.get('/api/mesani', async (req, res) => {
    try {
      const q = typeof req.query.q === 'string' ? req.query.q : '';
      const page = Number.parseInt(String(req.query.page ?? '1'), 10) || 1;
      const limit = Number.parseInt(String(req.query.limit ?? '24'), 10) || 24;
      const result = await queryMesaniPairs(q, page, limit);
      res.json(result);
    } catch (err) {
      console.error('Mesani error:', err);
      res.status(500).json({ error: 'Mesânî zıtlık ağı yüklenemedi.' });
    }
  });

  app.get('/api/particles', async (_req, res) => {
    try {
      const idx = await getCorpusIndex();
      res.json(idx.particles);
    } catch (err) {
      console.error('Particles error:', err);
      res.status(500).json({ error: 'Edat ve harf-i cer haritası yüklenemedi.' });
    }
  });

  app.get('/api/stages', async (_req, res) => {
    try {
      const idx = await getCorpusIndex();
      res.json({ stages: idx.stages });
    } catch (err) {
      console.error('Stages error:', err);
      res.status(500).json({ error: 'Etap indeksleri yüklenemedi.' });
    }
  });

  app.get('/api/meal', async (_req, res) => {
    try {
      const meal = await getMealOverview();
      res.json(meal);
    } catch (err) {
      console.error('Meal overview error:', err);
      res.status(500).json({ error: 'Faz 2 Meal indeksi yüklenemedi.' });
    }
  });

  app.get('/api/meal/search', async (req, res) => {
    try {
      const q = typeof req.query.q === 'string' ? req.query.q : '';
      const limit = Number.parseInt(String(req.query.limit ?? '40'), 10) || 40;
      const result = await searchMealAyahs(q, limit);
      res.json(result);
    } catch (err) {
      console.error('Meal search error:', err);
      res.status(500).json({ error: 'Faz 2 Meal araması sırasında hata oluştu.' });
    }
  });

  app.get('/api/meal/glossary', async (_req, res) => {
    try {
      const glossary = await getMealGlossary();
      res.json(glossary);
    } catch (err) {
      console.error('Meal glossary error:', err);
      res.status(500).json({ error: 'Arı Türkçe kök ve kalıp hafızası yüklenemedi.' });
    }
  });

  app.get('/api/meal/refs', async (req, res) => {
    try {
      const rawRefs = typeof req.query.refs === 'string' ? req.query.refs : '';
      const refs = rawRefs
        .split(',')
        .map((r) => r.trim())
        .filter((r) => /^\d{1,3}:\d{1,3}$/.test(r))
        .slice(0, 30);
      const items = await getMealAyahsByRefs(refs);
      res.json({ items });
    } catch (err) {
      console.error('Meal refs error:', err);
      res.status(500).json({ error: 'Örnek ayet mealleri yüklenemedi.' });
    }
  });

  app.get('/api/meal/export/all', async (_req, res) => {
    try {
      const combinedPath = path.resolve(process.cwd(), 'data', 'meal', 'quran_meal.json');
      const raw = await fs.readFile(combinedPath, 'utf8');
      const dateStamp = new Date().toISOString().slice(0, 10);
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="tabula-rasa-tum-kuran-meali-${dateStamp}.json"`
      );
      res.send(raw);
    } catch (err) {
      console.error('Meal export all error:', err);
      res.status(500).json({ error: 'Tüm Kur\'an meali JSON dosyası dışa aktarılamadı.' });
    }
  });

  app.get('/api/meal/export/selected', async (req, res) => {
    try {
      const rawParam = typeof req.query.surahs === 'string' ? req.query.surahs : '';
      const parsedNums = Array.from(
        new Set(
          rawParam
            .split(',')
            .map((part) => Number.parseInt(part.trim(), 10))
            .filter((n) => Number.isInteger(n) && n >= 1 && n <= 114)
        )
      ).sort((a, b) => a - b);

      if (parsedNums.length === 0) {
        res.status(400).json({ error: 'Lütfen dışa aktarmak için en az bir sure seçin (1-114).' });
        return;
      }

      const surahsDir = path.resolve(process.cwd(), 'data', 'meal', 'surahs');
      const files = await fs.readdir(surahsDir);
      const surahPayloads: unknown[] = [];

      for (const surahNum of parsedNums) {
        const prefix = `${String(surahNum).padStart(3, '0')}_`;
        const matched = files.find((f) => f.startsWith(prefix) && f.endsWith('.json'));
        if (!matched) continue;
        const targetPath = path.resolve(surahsDir, matched);
        if (!targetPath.startsWith(surahsDir + path.sep)) continue;
        const raw = await fs.readFile(targetPath, 'utf8');
        surahPayloads.push(JSON.parse(raw));
      }

      if (surahPayloads.length === 0) {
        res.status(404).json({ error: 'Seçilen sureler için JSON dosyası bulunamadı.' });
        return;
      }

      const bundle = {
        format: 'tabula-rasa-selected-surahs-meal',
        version: '3.0',
        exportedAt: new Date().toISOString(),
        selectedSurahs: parsedNums,
        surahCount: surahPayloads.length,
        surahs: surahPayloads,
      };

      const dateStamp = new Date().toISOString().slice(0, 10);
      const fileLabel =
        parsedNums.length === 1
          ? `tabula-rasa-sure-${String(parsedNums[0]).padStart(3, '0')}.json`
          : `tabula-rasa-secili-${parsedNums.length}-sure-${dateStamp}.json`;

      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="${fileLabel}"`);
      res.send(JSON.stringify(bundle, null, 2));
    } catch (err) {
      console.error('Meal export selected error:', err);
      res.status(500).json({ error: 'Seçili surelerin JSON dosyası oluşturulamadı.' });
    }
  });

  app.get('/api/meal/:surah/json', async (req, res) => {
    try {
      const surahNum = Number.parseInt(req.params.surah, 10);
      if (!Number.isInteger(surahNum) || surahNum < 1 || surahNum > 114) {
        res.status(400).json({ error: 'Geçerli bir sure numarası (1-114) girin.' });
        return;
      }
      const surahsDir = path.resolve(process.cwd(), 'data', 'meal', 'surahs');
      const prefix = `${String(surahNum).padStart(3, '0')}_`;
      const files = await fs.readdir(surahsDir);
      const matched = files.find((f) => f.startsWith(prefix) && f.endsWith('.json'));
      if (!matched) {
        res.status(404).json({ error: `${surahNum}. sure için JSON dosyası bulunamadı.` });
        return;
      }
      const targetPath = path.resolve(surahsDir, matched);
      if (!targetPath.startsWith(surahsDir + path.sep)) {
        res.status(400).json({ error: 'Geçersiz dosya yolu.' });
        return;
      }
      const raw = await fs.readFile(targetPath, 'utf8');
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="${matched}"`);
      res.send(raw);
    } catch (err) {
      console.error('Meal surah JSON download error:', err);
      res.status(500).json({ error: 'Sure JSON dosyası indirilemedi.' });
    }
  });

  app.get('/api/meal/:surah', async (req, res) => {
    try {
      const surahNum = Number.parseInt(req.params.surah, 10);
      if (!Number.isInteger(surahNum) || surahNum < 1 || surahNum > 114) {
        res.status(400).json({ error: 'Geçerli bir sure numarası (1-114) girin.' });
        return;
      }
      const detail = await getMealSurah(surahNum);
      if (!detail) {
        res.status(404).json({ error: `${surahNum}. sure için Faz 2 meali henüz yayınlanmamış.` });
        return;
      }
      res.json(detail);
    } catch (err) {
      console.error('Meal surah error:', err);
      res.status(500).json({ error: 'Sure meali yüklenemedi.' });
    }
  });

  app.get('/api/tefsir', async (_req, res) => {
    try {
      const overview = await getTefsirOverview();
      res.json(overview);
    } catch (err) {
      console.error('Tefsir overview error:', err);
      res.status(500).json({ error: 'Tefsir dizini yüklenemedi.' });
    }
  });

  app.get('/api/tefsir/rules', async (_req, res) => {
    try {
      const rules = await getTefsirRules();
      res.json(rules);
    } catch (err) {
      console.error('Tefsir rules error:', err);
      res.status(500).json({ error: 'Tefsir ilkeleri yüklenemedi.' });
    }
  });

  app.get('/api/tefsir/search', async (req, res) => {
    try {
      const q = typeof req.query.q === 'string' ? req.query.q : '';
      const mode: TefsirMode = req.query.mode === 'revelation' ? 'revelation' : 'mushaf';
      const limit = Number.parseInt(String(req.query.limit ?? '30'), 10) || 30;
      const result = await searchTefsir(q, mode, limit);
      res.json(result);
    } catch (err) {
      console.error('Tefsir search error:', err);
      res.status(500).json({ error: 'Tefsir araması sırasında hata oluştu.' });
    }
  });

  app.get('/api/tefsir/:surah', async (req, res) => {
    try {
      const surahNum = Number.parseInt(req.params.surah, 10);
      if (!Number.isInteger(surahNum) || surahNum < 1 || surahNum > 114) {
        res.status(400).json({ error: 'Geçerli bir sure numarası (1-114) girin.' });
        return;
      }
      const mode: TefsirMode = req.query.mode === 'revelation' ? 'revelation' : 'mushaf';
      const detail = await getTefsirSurah(surahNum, mode);
      if (!detail) {
        res.status(404).json({ error: `${surahNum}. sure için tefsir bulunamadı.` });
        return;
      }
      res.json(detail);
    } catch (err) {
      console.error('Tefsir surah error:', err);
      res.status(500).json({ error: 'Sure tefsiri yüklenemedi.' });
    }
  });

  app.get('/api/ayahs/search', async (req, res) => {
    try {
      const q = typeof req.query.q === 'string' ? req.query.q : '';
      const limit = Number.parseInt(String(req.query.limit ?? '40'), 10) || 40;
      const result = await searchAyahs(q, Math.min(Math.max(limit, 1), 100));
      res.json(result);
    } catch (err) {
      console.error('Ayah search error:', err);
      res.status(500).json({ error: 'Ayet taraması sırasında hata oluştu.' });
    }
  });

  app.get('/api/ayahs/workbench', async (req, res) => {
    try {
      const ref = typeof req.query.ref === 'string' && req.query.ref.trim() ? req.query.ref : '76:3';
      const data = await getAyahWorkbench(ref);
      if (!data) {
        res.status(404).json({
          error: `"${ref}" için indekslenmiş ayet kaydı bulunamadı. Örn. 76:3 veya 2:152 deneyin.`,
        });
        return;
      }
      res.json(data);
    } catch (err) {
      console.error('Ayah workbench error:', err);
      res.status(500).json({ error: 'Ayet çözümleme masası yüklenemedi.' });
    }
  });

  app.get('/api/ayahs/words', async (req, res) => {
    try {
      const ref = typeof req.query.ref === 'string' ? req.query.ref.trim() : '';
      if (!/^\d{1,3}:\d{1,3}$/.test(ref)) {
        res.status(400).json({ error: 'Geçerli bir ayet referansı girin (örn. 2:255).' });
        return;
      }
      const data = await getMealAyahWords(ref);
      if (!data) {
        res.status(404).json({ error: `"${ref}" için kelime analizi bulunamadı.` });
        return;
      }
      res.json(data);
    } catch (err) {
      console.error('Ayah words error:', err);
      res.status(500).json({ error: 'Ayet kelime anlamları yüklenemedi.' });
    }
  });

  app.get('/api/tts/status', async (_req, res) => {
    try {
      const archive = await getAudioArchiveStatus();
      res.json({
        geminiAvailable: isGeminiTtsConfigured(),
        archiveAvailable: archive.archiveAvailable,
        totalArchiveClips: archive.totalArchiveClips,
        byVoice: archive.byVoice,
        voices: GEMINI_TTS_VOICES.map((v) => ({
          id: v.id,
          gender: v.gender,
          label: v.label,
          description: v.description,
        })),
      });
    } catch (err) {
      console.error('TTS status error:', err);
      res.json({
        geminiAvailable: isGeminiTtsConfigured(),
        archiveAvailable: false,
        totalArchiveClips: 0,
        byVoice: { Charon: 0, Fenrir: 0, Kore: 0, Zephyr: 0 },
      });
    }
  });

  app.get('/api/tts/scripts/readme', async (_req, res) => {
    try {
      const targetPath = path.resolve(process.cwd(), 'data', 'tts_scripts', 'README_AI_STUDIO_KULLANIM.txt');
      const raw = await fs.readFile(targetPath, 'utf8');
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="README_AI_STUDIO_KULLANIM.txt"');
      res.send(raw);
    } catch (err) {
      console.error('TTS scripts readme error:', err);
      res.status(404).json({ error: 'TTS kullanım rehberi bulunamadı.' });
    }
  });

  app.get('/api/tts/scripts/json', async (_req, res) => {
    try {
      const targetPath = path.resolve(process.cwd(), 'data', 'tts_scripts', 'quran_meal_tts_all_6236.json');
      const raw = await fs.readFile(targetPath, 'utf8');
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="quran_meal_tts_all_6236.json"');
      res.send(raw);
    } catch (err) {
      console.error('TTS scripts JSON error:', err);
      res.status(404).json({ error: 'TTS JSON dosyası bulunamadı.' });
    }
  });

  app.get('/api/tts/scripts/txt', async (_req, res) => {
    try {
      const targetPath = path.resolve(process.cwd(), 'data', 'tts_scripts', 'quran_meal_tts_all_copy_paste.txt');
      const raw = await fs.readFile(targetPath, 'utf8');
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="quran_meal_tts_all_copy_paste.txt"');
      res.send(raw);
    } catch (err) {
      console.error('TTS scripts TXT error:', err);
      res.status(404).json({ error: 'TTS TXT dosyası bulunamadı.' });
    }
  });

  app.get('/api/tts/scripts/surah/:surah', async (req, res) => {
    try {
      const surahNum = Number.parseInt(req.params.surah, 10);
      if (!Number.isInteger(surahNum) || surahNum < 1 || surahNum > 114) {
        res.status(400).json({ error: 'Geçerli bir sure numarası (1-114) girin.' });
        return;
      }
      const surahsDir = path.resolve(process.cwd(), 'data', 'tts_scripts', 'surahs');
      const prefix = `${String(surahNum).padStart(3, '0')}_`;
      const files = await fs.readdir(surahsDir);
      const matched = files.find((f) => f.startsWith(prefix) && f.endsWith('.txt'));
      if (!matched) {
        res.status(404).json({ error: `${surahNum}. sure için TTS TXT dosyası bulunamadı.` });
        return;
      }
      const targetPath = path.resolve(surahsDir, matched);
      if (!targetPath.startsWith(surahsDir + path.sep)) {
        res.status(400).json({ error: 'Geçersiz dosya yolu.' });
        return;
      }
      const raw = await fs.readFile(targetPath, 'utf8');
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="${matched}"`);
      res.send(raw);
    } catch (err) {
      console.error('TTS surah TXT download error:', err);
      res.status(500).json({ error: 'Sure TTS TXT dosyası indirilemedi.' });
    }
  });

  app.get('/api/tts/ayah/:voice/:surah/:ayah', async (req, res) => {
    const voice = normalizeVoice(req.params.voice);
    const surah = Number.parseInt(req.params.surah, 10);
    const ayah = Number.parseInt(req.params.ayah, 10);
    if (!Number.isInteger(surah) || surah < 1 || surah > 114 || !Number.isInteger(ayah) || ayah < 1 || ayah > 286) {
      res.status(400).json({ error: 'Geçersiz sure veya ayet numarası.' });
      return;
    }

    const archived = await readArchivedAyahAudio(voice, surah, ayah);
    if (!archived) {
      res.status(404).json({ error: `${surah}:${ayah} (${voice}) için hazır ses dosyası bulunamadı.` });
      return;
    }

    res.setHeader('Content-Type', archived.mimeType);
    res.setHeader('Content-Length', String(archived.buffer.length));
    res.setHeader('X-TTS-Source', 'archive');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(archived.buffer);
  });

  app.post('/api/tts', async (req, res) => {
    const body = (req.body ?? {}) as {
      text?: unknown;
      voice?: unknown;
      kind?: unknown;
      ref?: unknown;
      includeAyahNumber?: unknown;
    };
    const text = typeof body.text === 'string' ? body.text : '';
    const kind = body.kind === 'announcement' ? 'announcement' : 'ayah';

    try {
      const { wavBuffer, mimeType, cached, source } = await synthesizeTurkishSpeech({
        text,
        voice: body.voice,
        kind,
        ref: body.ref,
        includeAyahNumber: Boolean(body.includeAyahNumber),
      });
      res.setHeader('Content-Type', mimeType);
      res.setHeader('Content-Length', String(wavBuffer.length));
      res.setHeader('X-TTS-Cache', cached ? 'HIT' : 'MISS');
      res.setHeader('X-TTS-Source', source);
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.send(wavBuffer);
    } catch (err) {
      const status = err instanceof TtsApiError ? err.status : 500;
      const message =
        err instanceof Error ? err.message : 'Seslendirme sırasında bir hata oluştu.';
      console.error('TTS error:', message);
      res.status(status).json({ error: message });
    }
  });

  app.get('/api/learning-paths', async (_req, res) => {
    try {
      const paths = await getLearningPaths();
      res.json({ paths });
    } catch (err) {
      console.error('Learning paths error:', err);
      res.status(500).json({ error: 'Öğrenme rotaları yüklenemedi.' });
    }
  });

  app.get('/api/qa/providers', (_req, res) => {
    res.json({
      defaultProvider: DEFAULT_AI_PROVIDER,
      providers: getServerProvidersCatalog(),
    });
  });

  app.get('/api/qa/models', async (req, res) => {
    try {
      const provider = typeof req.query.provider === 'string' ? req.query.provider : DEFAULT_AI_PROVIDER;
      const result = await fetchProviderLiveModels(provider);
      res.json(result);
    } catch (err) {
      console.error('QA models error:', err instanceof Error ? err.message : String(err));
      res.status(500).json({ error: 'Model listesi alınamadı.' });
    }
  });

  app.post('/api/qa/ask', async (req, res) => {
    const body = (req.body ?? {}) as {
      question?: unknown;
      history?: unknown;
      activeRootSlug?: unknown;
      level?: unknown;
      provider?: unknown;
      model?: unknown;
    };

    const question = typeof body.question === 'string' ? body.question.trim() : '';
    if (!question) {
      res.status(400).json({ error: 'Lütfen bir soru yazın.' });
      return;
    }
    if (question.length > 2000) {
      res.status(400).json({ error: 'Soru en fazla 2.000 karakter olabilir.' });
      return;
    }

    const activeRootSlug =
      typeof body.activeRootSlug === 'string' && /^[a-zA-Z0-9_$-]+$/.test(body.activeRootSlug)
        ? body.activeRootSlug
        : null;

    const history: QaChatTurn[] = Array.isArray(body.history)
      ? body.history
          .filter(
            (item): item is QaChatTurn =>
              Boolean(item) &&
              typeof item === 'object' &&
              ((item as QaChatTurn).role === 'user' || (item as QaChatTurn).role === 'assistant') &&
              typeof (item as QaChatTurn).content === 'string'
          )
          .slice(-8)
      : [];

    const validLevels: QaExplanationLevel[] = ['plain', 'summary', 'academic'];
    const level: QaExplanationLevel =
      typeof body.level === 'string' && validLevels.includes(body.level as QaExplanationLevel)
        ? (body.level as QaExplanationLevel)
        : 'plain';

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    const abortController = new AbortController();
    req.on('close', () => {
      abortController.abort();
    });

    const sendEvent = (event: string, payload: unknown) => {
      if (!res.writableEnded) {
        res.write(`event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`);
      }
    };

    try {
      const { sources, providerId, model } = await streamQaAnswer({
        question,
        history,
        activeRootSlug,
        level,
        provider: body.provider,
        model: body.model,
        signal: abortController.signal,
        onChunk: (delta) => {
          sendEvent('chunk', { text: delta });
        },
      });
      sendEvent('done', { sources, provider: providerId, model });
      res.end();
    } catch (err) {
      const status = err instanceof QaApiError ? err.status : 500;
      const message =
        err instanceof Error ? err.message : 'Yapay zeka yanıtı oluşturulurken bir hata oluştu.';
      console.error('QA ask error:', message);
      sendEvent('error', { status, error: message });
      res.end();
    }
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Tabula Rasa server listening on http://${HOST}:${PORT}`);
    // Warm up corpus index asynchronously after binding port 3000
    getCorpusIndex()
      .then((idx) => {
        console.log(
          `Corpus index ready: ${idx.roots.length} concepts, ${idx.ayahRecords.length} ayah occurrences, ${idx.stages.length} stages`
        );
      })
      .catch((err) => console.error('Corpus warmup failed:', err));
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
