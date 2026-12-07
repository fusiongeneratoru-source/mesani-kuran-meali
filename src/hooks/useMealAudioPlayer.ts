import { useCallback, useEffect, useRef, useState } from 'react';
import {
  buildAyahSpokenText,
  buildQuranCompletedAnnouncement,
  buildSurahIntroAnnouncement,
  buildSurahTransitionAnnouncement,
  getNextNarrationStep,
  getPrevNarrationStep,
  type GeminiVoiceName,
  type NarrationEngine,
} from '../lib/audioNarration';
import type { MealSurahDetail } from '../types/corpus';

export type NarrationStatus = 'idle' | 'loading' | 'announcing' | 'playing' | 'paused' | 'error';

export interface ActiveNarrationTrack {
  surah: number;
  surahName: string;
  ayah: number;
  totalAyahs: number;
  ref: string;
  announcement: string | null;
}

interface UseMealAudioPlayerOptions {
  currentSurahDetail: MealSurahDetail | null;
  orderedSurahNumbers?: readonly number[];
  onSyncSurahAndAyah: (surah: number, ayah: number) => void;
}

const MAX_CLIENT_AUDIO_CACHE = 24;

export function useMealAudioPlayer({
  currentSurahDetail,
  orderedSurahNumbers,
  onSyncSurahAndAyah,
}: UseMealAudioPlayerOptions) {
  const [status, setStatus] = useState<NarrationStatus>('idle');
  const [engine, setEngine] = useState<NarrationEngine>('gemini');
  const [geminiAvailable, setGeminiAvailable] = useState<boolean>(true);
  const [voice, setVoice] = useState<GeminiVoiceName>('Charon');
  const [speed, setSpeed] = useState<number>(1);
  const [autoAdvanceSurah, setAutoAdvanceSurah] = useState<boolean>(true);
  const [includeAyahNumber, setIncludeAyahNumber] = useState<boolean>(false);
  const [track, setTrack] = useState<ActiveNarrationTrack | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const sessionIdRef = useRef(0);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const surahCacheRef = useRef<Map<number, MealSurahDetail>>(new Map());
  const audioBlobCacheRef = useRef<Map<string, string>>(new Map());
  const inFlightFetchRef = useRef<Map<string, Promise<string>>>(new Map());

  // Latest settings refs so continuous playback picks up live changes smoothly
  const engineRef = useRef(engine);
  const voiceRef = useRef(voice);
  const speedRef = useRef(speed);
  const autoAdvanceRef = useRef(autoAdvanceSurah);
  const includeAyahNumRef = useRef(includeAyahNumber);
  const onSyncRef = useRef(onSyncSurahAndAyah);
  const orderedSurahsRef = useRef(orderedSurahNumbers);

  engineRef.current = engine;
  voiceRef.current = voice;
  speedRef.current = speed;
  autoAdvanceRef.current = autoAdvanceSurah;
  includeAyahNumRef.current = includeAyahNumber;
  onSyncRef.current = onSyncSurahAndAyah;
  orderedSurahsRef.current = orderedSurahNumbers;

  useEffect(() => {
    if (currentSurahDetail) {
      surahCacheRef.current.set(currentSurahDetail.surah, currentSurahDetail);
    }
  }, [currentSurahDetail]);

  // Check if Gemini TTS is configured on the server
  useEffect(() => {
    let active = true;
    fetch('/api/tts/status')
      .then((r) => (r.ok ? r.json() : { geminiAvailable: false }))
      .then((data: { geminiAvailable?: boolean; archiveAvailable?: boolean }) => {
        if (!active) return;
        const avail = Boolean(data.geminiAvailable || data.archiveAvailable);
        setGeminiAvailable(avail);
        if (!avail) setEngine('browser');
      })
      .catch(() => {
        if (!active) return;
        setGeminiAvailable(false);
        setEngine('browser');
      });
    return () => {
      active = false;
    };
  }, []);

  // Update playback rate live when speed changes
  useEffect(() => {
    if (audioElRef.current) {
      audioElRef.current.playbackRate = speed;
    }
  }, [speed]);

  const cleanupCurrentPlayback = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    if (audioElRef.current) {
      audioElRef.current.onended = null;
      audioElRef.current.onerror = null;
      audioElRef.current.pause();
      audioElRef.current.src = '';
      audioElRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      sessionIdRef.current += 1;
      cleanupCurrentPlayback();
      for (const url of audioBlobCacheRef.current.values()) {
        URL.revokeObjectURL(url);
      }
      audioBlobCacheRef.current.clear();
    };
  }, [cleanupCurrentPlayback]);

  const fetchSurahData = useCallback(async (surahNum: number): Promise<MealSurahDetail> => {
    const cached = surahCacheRef.current.get(surahNum);
    if (cached) return cached;
    const res = await fetch(`/api/meal/${surahNum}`);
    const json = (await res.json()) as MealSurahDetail & { error?: string };
    if (!res.ok || !Array.isArray(json.ayahs)) {
      throw new Error(json.error || `${surahNum}. sure meali yüklenemedi.`);
    }
    surahCacheRef.current.set(surahNum, json);
    return json;
  }, []);

  const fetchGeminiAudioUrl = useCallback(
    async (
      text: string,
      kind: 'ayah' | 'announcement',
      signal?: AbortSignal,
      ayahRef?: string
    ): Promise<string> => {
      const includeNum = includeAyahNumRef.current;
      const cacheKey = `${voiceRef.current}|${kind}|${ayahRef ?? ''}|${includeNum ? '1' : '0'}|${text}`;
      const existing = audioBlobCacheRef.current.get(cacheKey);
      if (existing) {
        audioBlobCacheRef.current.delete(cacheKey);
        audioBlobCacheRef.current.set(cacheKey, existing);
        return existing;
      }

      const pending = inFlightFetchRef.current.get(cacheKey);
      if (pending) return pending;

      const reqPromise = (async () => {
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text,
            voice: voiceRef.current,
            kind,
            ref: kind === 'ayah' ? ayahRef : undefined,
            includeAyahNumber: kind === 'ayah' ? includeNum : false,
          }),
          signal,
        });
        if (!res.ok) {
          let errMsg = 'Seslendirme üretilemedi.';
          try {
            const j = (await res.json()) as { error?: string };
            if (j.error) errMsg = j.error;
          } catch {
            // ignore
          }
          throw new Error(errMsg);
        }
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        if (audioBlobCacheRef.current.size >= MAX_CLIENT_AUDIO_CACHE) {
          const oldest = audioBlobCacheRef.current.keys().next().value;
          if (oldest) {
            const oldUrl = audioBlobCacheRef.current.get(oldest);
            if (oldUrl) URL.revokeObjectURL(oldUrl);
            audioBlobCacheRef.current.delete(oldest);
          }
        }
        audioBlobCacheRef.current.set(cacheKey, url);
        return url;
      })();

      inFlightFetchRef.current.set(cacheKey, reqPromise);
      try {
        return await reqPromise;
      } finally {
        inFlightFetchRef.current.delete(cacheKey);
      }
    },
    []
  );

  const playBrowserSpeech = useCallback(
    (text: string, sessionId: number): Promise<void> => {
      return new Promise((resolve, reject) => {
        if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
          reject(new Error('Bu tarayıcı yerleşik seslendirmeyi desteklemiyor.'));
          return;
        }
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'tr-TR';
        utterance.rate = speedRef.current;

        const voices = window.speechSynthesis.getVoices();
        const trVoice =
          voices.find((v) => v.lang.toLowerCase() === 'tr-tr') ??
          voices.find((v) => v.lang.toLowerCase().startsWith('tr')) ??
          voices.find((v) => v.name.toLowerCase().includes('turkish') || v.name.toLowerCase().includes('türkçe'));
        if (trVoice) utterance.voice = trVoice;

        utterance.onend = () => {
          if (sessionIdRef.current !== sessionId) return;
          resolve();
        };
        utterance.onerror = (ev) => {
          if (sessionIdRef.current !== sessionId) return;
          if (ev.error === 'canceled' || ev.error === 'interrupted') {
            resolve();
            return;
          }
          reject(
            new Error(
              'Tarayıcıda Türkçe seslendirme motoru başlatılamadı. Cihazınızda sistem seslerinin etkin olduğundan emin olun.'
            )
          );
        };

        window.speechSynthesis.speak(utterance);
      });
    },
    []
  );

  const playGeminiAudio = useCallback(
    async (
      text: string,
      kind: 'ayah' | 'announcement',
      sessionId: number,
      ayahRef?: string
    ): Promise<void> => {
      const controller = new AbortController();
      abortRef.current = controller;
      const url = await fetchGeminiAudioUrl(text, kind, controller.signal, ayahRef);
      if (sessionIdRef.current !== sessionId) return;

      await new Promise<void>((resolve, reject) => {
        const audio = new Audio(url);
        audio.playbackRate = speedRef.current;
        audioElRef.current = audio;

        audio.onended = () => {
          if (sessionIdRef.current !== sessionId) return;
          resolve();
        };
        audio.onerror = () => {
          if (sessionIdRef.current !== sessionId) return;
          reject(new Error('Ses dosyası oynatılamadı.'));
        };

        audio.play().catch((err) => {
          if (sessionIdRef.current !== sessionId) return;
          reject(
            new Error(
              err instanceof Error
                ? `Ses oynatma engellendi: ${err.message}`
                : 'Tarayıcı ses oynatmayı engelledi.'
            )
          );
        });
      });
    },
    [fetchGeminiAudioUrl]
  );

  const speakSegment = useCallback(
    async (
      text: string,
      kind: 'ayah' | 'announcement',
      sessionId: number,
      ayahRef?: string
    ): Promise<void> => {
      if (!text.trim() || sessionIdRef.current !== sessionId) return;
      if (engineRef.current === 'gemini') {
        await playGeminiAudio(text, kind, sessionId, ayahRef);
      } else {
        await playBrowserSpeech(text, sessionId);
      }
    },
    [playBrowserSpeech, playGeminiAudio]
  );

  const prefetchNextAyah = useCallback(
    (surahDetail: MealSurahDetail, currentAyahNum: number) => {
      if (engineRef.current !== 'gemini') return;
      const nextStep = getNextNarrationStep(
        surahDetail.surah,
        currentAyahNum,
        surahDetail.ayah_count,
        autoAdvanceRef.current,
        114,
        orderedSurahsRef.current
      );
      if (nextStep.kind === 'ayah') {
        const nextEntry = surahDetail.ayahs.find((a) => a.ayah === nextStep.ayah);
        if (nextEntry) {
          const spoken = buildAyahSpokenText(
            nextEntry.ayah,
            nextEntry.meal_turkish,
            includeAyahNumRef.current
          );
          void fetchGeminiAudioUrl(spoken, 'ayah', undefined, nextEntry.ref).catch(() => {});
        }
      } else if (nextStep.kind === 'surah_transition') {
        void fetchSurahData(nextStep.toSurah)
          .then((nextSurah) => {
            const transitionText = buildSurahTransitionAnnouncement(
              surahDetail.name,
              nextSurah.surah,
              nextSurah.name,
              nextSurah.ayah_count
            );
            void fetchGeminiAudioUrl(transitionText, 'announcement').catch(() => {});
          })
          .catch(() => {});
      }
    },
    [fetchGeminiAudioUrl, fetchSurahData]
  );

  const runPlaybackLoop = useCallback(
    async (startSurah: number, startAyah: number, announceInitialSurah: boolean) => {
      sessionIdRef.current += 1;
      const sessionId = sessionIdRef.current;
      cleanupCurrentPlayback();
      setErrorMessage(null);

      let curSurahNum = startSurah;
      let curAyahNum = startAyah;
      let pendingAnnouncement: string | null = null;
      let isFirstIteration = true;

      try {
        while (sessionIdRef.current === sessionId) {
          setStatus('loading');
          const surahDetail = await fetchSurahData(curSurahNum);
          if (sessionIdRef.current !== sessionId) return;

          const ayahEntry =
            surahDetail.ayahs.find((a) => a.ayah === curAyahNum) ?? surahDetail.ayahs[0];
          if (!ayahEntry) break;
          curAyahNum = ayahEntry.ayah;

          // Sync UI to current surah & ayah
          onSyncRef.current(surahDetail.surah, curAyahNum);

          // Optional intro announcement when starting at ayah 1 or when explicitly requested
          if (isFirstIteration && announceInitialSurah) {
            pendingAnnouncement = buildSurahIntroAnnouncement(
              surahDetail.surah,
              surahDetail.name,
              surahDetail.ayah_count
            );
          }
          isFirstIteration = false;

          // Speak surah intro / transition announcement if queued
          if (pendingAnnouncement) {
            setTrack({
              surah: surahDetail.surah,
              surahName: surahDetail.name,
              ayah: curAyahNum,
              totalAyahs: surahDetail.ayah_count,
              ref: ayahEntry.ref,
              announcement: pendingAnnouncement,
            });
            setStatus('announcing');
            // Prefetch first ayah while announcement plays!
            if (engineRef.current === 'gemini') {
              const firstSpoken = buildAyahSpokenText(
                ayahEntry.ayah,
                ayahEntry.meal_turkish,
                includeAyahNumRef.current
              );
              void fetchGeminiAudioUrl(firstSpoken, 'ayah', undefined, ayahEntry.ref).catch(() => {});
            }
            await speakSegment(pendingAnnouncement, 'announcement', sessionId);
            pendingAnnouncement = null;
            if (sessionIdRef.current !== sessionId) return;
          }

          // Speak the current ayah
          setTrack({
            surah: surahDetail.surah,
            surahName: surahDetail.name,
            ayah: curAyahNum,
            totalAyahs: surahDetail.ayah_count,
            ref: ayahEntry.ref,
            announcement: null,
          });
          setStatus('playing');

          // Prefetch next ayah / surah transition in background
          prefetchNextAyah(surahDetail, curAyahNum);

          const spokenText = buildAyahSpokenText(
            ayahEntry.ayah,
            ayahEntry.meal_turkish,
            includeAyahNumRef.current
          );
          await speakSegment(spokenText, 'ayah', sessionId, ayahEntry.ref);
          if (sessionIdRef.current !== sessionId) return;

          // Determine next step in continuous queue
          const nextStep = getNextNarrationStep(
            surahDetail.surah,
            curAyahNum,
            surahDetail.ayah_count,
            autoAdvanceRef.current,
            114,
            orderedSurahsRef.current
          );

          if (nextStep.kind === 'ayah') {
            curAyahNum = nextStep.ayah;
            continue;
          }

          if (nextStep.kind === 'surah_transition') {
            const nextSurahDetail = await fetchSurahData(nextStep.toSurah);
            if (sessionIdRef.current !== sessionId) return;
            pendingAnnouncement = buildSurahTransitionAnnouncement(
              surahDetail.name,
              nextSurahDetail.surah,
              nextSurahDetail.name,
              nextSurahDetail.ayah_count
            );
            curSurahNum = nextSurahDetail.surah;
            curAyahNum = 1;
            continue;
          }

          // Completed!
          if (nextStep.reason === 'quran_end') {
            const closing = buildQuranCompletedAnnouncement(surahDetail.name);
            setTrack({
              surah: surahDetail.surah,
              surahName: surahDetail.name,
              ayah: curAyahNum,
              totalAyahs: surahDetail.ayah_count,
              ref: ayahEntry.ref,
              announcement: closing,
            });
            setStatus('announcing');
            await speakSegment(closing, 'announcement', sessionId);
          }
          break;
        }

        if (sessionIdRef.current === sessionId) {
          setStatus('idle');
          setTrack(null);
        }
      } catch (err) {
        if (sessionIdRef.current !== sessionId) return;
        if (err instanceof DOMException && err.name === 'AbortError') return;
        const msg =
          err instanceof Error ? err.message : 'Seslendirme sırasında beklenmeyen bir hata oluştu.';
        setErrorMessage(msg);
        setStatus('error');
      }
    },
    [cleanupCurrentPlayback, fetchGeminiAudioUrl, fetchSurahData, prefetchNextAyah, speakSegment]
  );

  const startFromAyah = useCallback(
    (surahNum: number, ayahNum: number, announceIntro = ayahNum === 1) => {
      void runPlaybackLoop(surahNum, ayahNum, announceIntro);
    },
    [runPlaybackLoop]
  );

  const stop = useCallback(() => {
    sessionIdRef.current += 1;
    cleanupCurrentPlayback();
    setStatus('idle');
    setTrack(null);
    setErrorMessage(null);
  }, [cleanupCurrentPlayback]);

  const togglePauseResume = useCallback(() => {
    if (status === 'playing' || status === 'announcing') {
      if (engineRef.current === 'gemini' && audioElRef.current) {
        audioElRef.current.pause();
        setStatus('paused');
      } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.pause();
        setStatus('paused');
      }
      return;
    }
    if (status === 'paused') {
      if (engineRef.current === 'gemini' && audioElRef.current) {
        void audioElRef.current.play();
        setStatus(track?.announcement ? 'announcing' : 'playing');
      } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.resume();
        setStatus(track?.announcement ? 'announcing' : 'playing');
      }
    }
  }, [status, track]);

  const skipNext = useCallback(() => {
    if (!track) return;
    const step = getNextNarrationStep(
      track.surah,
      track.ayah,
      track.totalAyahs,
      autoAdvanceRef.current,
      114,
      orderedSurahsRef.current
    );
    if (step.kind === 'ayah') {
      void runPlaybackLoop(step.surah, step.ayah, false);
    } else if (step.kind === 'surah_transition') {
      void runPlaybackLoop(step.toSurah, 1, true);
    } else {
      stop();
    }
  }, [runPlaybackLoop, stop, track]);

  const skipPrev = useCallback(async () => {
    if (!track) return;
    let prevCount: number | undefined;
    const order = orderedSurahsRef.current;
    const prevSurahTarget =
      order && order.length > 0
        ? (() => {
            const idx = order.indexOf(track.surah);
            return idx > 0 ? order[idx - 1] : null;
          })()
        : track.surah > 1
          ? track.surah - 1
          : null;

    if (track.ayah === 1 && prevSurahTarget) {
      try {
        const prevDoc = await fetchSurahData(prevSurahTarget);
        prevCount = prevDoc.ayah_count;
      } catch {
        return;
      }
    }
    const step = getPrevNarrationStep(track.surah, track.ayah, prevCount, order);
    if (step.kind === 'ayah') {
      void runPlaybackLoop(step.surah, step.ayah, false);
    } else if (step.kind === 'surah_prev') {
      void runPlaybackLoop(step.toSurah, step.ayah, false);
    }
  }, [fetchSurahData, runPlaybackLoop, track]);

  const switchToBrowserAndRetry = useCallback(() => {
    setEngine('browser');
    engineRef.current = 'browser';
    setErrorMessage(null);
    if (track) {
      void runPlaybackLoop(track.surah, track.ayah, Boolean(track.announcement));
    }
  }, [runPlaybackLoop, track]);

  return {
    status,
    engine,
    setEngine,
    geminiAvailable,
    voice,
    setVoice,
    speed,
    setSpeed,
    autoAdvanceSurah,
    setAutoAdvanceSurah,
    includeAyahNumber,
    setIncludeAyahNumber,
    track,
    errorMessage,
    startFromAyah,
    togglePauseResume,
    stop,
    skipNext,
    skipPrev,
    switchToBrowserAndRetry,
  };
}
