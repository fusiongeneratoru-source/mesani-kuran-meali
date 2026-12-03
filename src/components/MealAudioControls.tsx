import React from 'react';
import {
  Loader2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
} from 'lucide-react';
import {
  GEMINI_TTS_VOICES,
  NARRATION_SPEEDS,
  type GeminiVoiceName,
  type NarrationEngine,
} from '../lib/audioNarration';
import type { ActiveNarrationTrack, NarrationStatus } from '../hooks/useMealAudioPlayer';

interface MealAudioBarProps {
  surahNumber: number;
  surahName: string;
  ayahCount: number;
  status: NarrationStatus;
  engine: NarrationEngine;
  onChangeEngine: (engine: NarrationEngine) => void;
  geminiAvailable: boolean;
  voice: GeminiVoiceName;
  onChangeVoice: (voice: GeminiVoiceName) => void;
  speed: number;
  onChangeSpeed: (speed: number) => void;
  autoAdvanceSurah: boolean;
  onToggleAutoAdvance: (next: boolean) => void;
  includeAyahNumber: boolean;
  onToggleIncludeAyahNumber: (next: boolean) => void;
  track: ActiveNarrationTrack | null;
  errorMessage: string | null;
  onStartSurah: () => void;
  onTogglePauseResume: () => void;
  onStop: () => void;
  onSkipPrev: () => void;
  onSkipNext: () => void;
  onSwitchToBrowserAndRetry: () => void;
}

export function MealAudioBar({
  surahNumber,
  surahName,
  ayahCount,
  status,
  engine,
  onChangeEngine,
  geminiAvailable,
  voice,
  onChangeVoice,
  speed,
  onChangeSpeed,
  autoAdvanceSurah,
  onToggleAutoAdvance,
  includeAyahNumber,
  onToggleIncludeAyahNumber,
  track,
  errorMessage,
  onStartSurah,
  onTogglePauseResume,
  onStop,
  onSkipPrev,
  onSkipNext,
  onSwitchToBrowserAndRetry,
}: MealAudioBarProps) {
  const isActive = status === 'playing' || status === 'announcing' || status === 'loading';
  const isPaused = status === 'paused';
  const hasSession = isActive || isPaused || Boolean(track);

  return (
    <section
      aria-label="Türkçe sesli meal oynatıcı"
      data-testid="meal-audio-bar"
      className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-4 space-y-3"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Play/Pause/Stop & Navigation */}
        <div className="flex flex-wrap items-center gap-2">
          {!hasSession ? (
            <button
              type="button"
              data-testid="audio-start-surah-btn"
              onClick={onStartSurah}
              className="inline-flex items-center gap-2 rounded-md bg-stone-900 dark:bg-stone-100 px-3.5 py-2 text-xs font-semibold text-[#F9F7F2] dark:text-stone-950 hover:bg-[#1E3A8A] dark:hover:bg-[#3B68D4] dark:hover:text-white transition-colors"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>
                {surahNumber}. {surahName} Suresinden Sesli Başlat
              </span>
            </button>
          ) : (
            <>
              <button
                type="button"
                data-testid="audio-pause-resume-btn"
                onClick={onTogglePauseResume}
                disabled={status === 'loading'}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1E3A8A] dark:bg-[#2A4B8D] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-95 disabled:opacity-60 transition-opacity"
              >
                {status === 'loading' ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : isPaused ? (
                  <Play className="h-3.5 w-3.5 fill-current" />
                ) : (
                  <Pause className="h-3.5 w-3.5" />
                )}
                <span>
                  {status === 'loading'
                    ? 'Ses hazırlanıyor...'
                    : isPaused
                      ? 'Devam Et'
                      : 'Duraklat'}
                </span>
              </button>

              <button
                type="button"
                onClick={onSkipPrev}
                aria-label="Önceki ayete geç"
                data-testid="audio-prev-ayah-btn"
                className="inline-flex items-center justify-center rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#181613] p-2 text-stone-700 dark:text-stone-300 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
              >
                <SkipBack className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={onSkipNext}
                aria-label="Sonraki ayete geç"
                data-testid="audio-next-ayah-btn"
                className="inline-flex items-center justify-center rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#181613] p-2 text-stone-700 dark:text-stone-300 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
              >
                <SkipForward className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={onStop}
                aria-label="Seslendirmeyi durdur"
                data-testid="audio-stop-btn"
                className="inline-flex items-center gap-1 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#181613] px-2.5 py-2 text-xs font-medium text-stone-700 dark:text-stone-300 hover:border-red-400 dark:hover:border-red-500 hover:text-red-700 dark:hover:text-red-400 transition-colors"
              >
                <Square className="h-3 w-3 fill-current" />
                <span>Durdur</span>
              </button>
            </>
          )}

          {!hasSession && (
            <span className="text-xs text-stone-500 dark:text-stone-400">
              {ayahCount} ayet · Dilediğiniz ayetteki <strong className="font-medium text-stone-700 dark:text-stone-300">Dinle</strong> düğmesinden de başlatabilirsiniz
            </span>
          )}
        </div>

        {/* Right: Engine, Voice, Speed */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Engine toggle */}
          <div
            role="group"
            aria-label="Seslendirme motoru"
            className="inline-flex rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] p-0.5"
          >
            <button
              type="button"
              disabled={!geminiAvailable}
              data-testid="audio-engine-gemini"
              onClick={() => onChangeEngine('gemini')}
              title={
                geminiAvailable
                  ? 'Doğal Türkçe yapay zeka seslendirmesi (Gemini TTS)'
                  : 'Gemini seslendirme anahtarı sunucuda etkin değil'
              }
              className={`rounded px-2.5 py-1 font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                engine === 'gemini'
                  ? 'bg-stone-900 dark:bg-stone-100 text-[#F9F7F2] dark:text-stone-950'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
              }`}
            >
              Doğal Ses
            </button>
            <button
              type="button"
              data-testid="audio-engine-browser"
              onClick={() => onChangeEngine('browser')}
              title="Anlık ve çevrimdışı tarayıcı Türkçe sesi"
              className={`rounded px-2.5 py-1 font-medium transition-colors ${
                engine === 'browser'
                  ? 'bg-stone-900 dark:bg-stone-100 text-[#F9F7F2] dark:text-stone-950'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
              }`}
            >
              Tarayıcı Sesi
            </button>
          </div>

          {engine === 'gemini' && geminiAvailable && (
            <label className="inline-flex items-center gap-1.5 text-stone-600 dark:text-stone-400">
              <span className="sr-only">Okuyucu sesi</span>
              <select
                aria-label="Okuyucu sesi"
                data-testid="audio-voice-select"
                value={voice}
                onChange={(e) => onChangeVoice(e.target.value as GeminiVoiceName)}
                className="rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] px-2 py-1.5 text-xs font-medium text-stone-800 dark:text-stone-200 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
              >
                <optgroup label="Erkek Sesler (2)">
                  {GEMINI_TTS_VOICES.filter((v) => v.gender === 'male').map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Kadın Sesler (2)">
                  {GEMINI_TTS_VOICES.filter((v) => v.gender === 'female').map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label}
                    </option>
                  ))}
                </optgroup>
              </select>
            </label>
          )}

          {/* Speed selector */}
          <label className="inline-flex items-center gap-1 text-stone-600 dark:text-stone-400">
            <span className="sr-only">Okuma hızı</span>
            <select
              aria-label="Okuma hızı"
              data-testid="audio-speed-select"
              value={String(speed)}
              onChange={(e) => onChangeSpeed(Number(e.target.value))}
              className="rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] px-2 py-1.5 font-mono text-xs font-medium text-stone-800 dark:text-stone-200 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
            >
              {NARRATION_SPEEDS.map((sp) => (
                <option key={sp} value={sp}>
                  {sp === 1 ? '1.0x' : `${sp}x`}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Continuous & Ayah Number Preferences + Live Track Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 dark:border-stone-800/80 pt-3 text-xs">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-stone-600 dark:text-stone-400">
          <label className="inline-flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              data-testid="audio-auto-advance-checkbox"
              checked={autoAdvanceSurah}
              onChange={(e) => onToggleAutoAdvance(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-stone-300 dark:border-stone-600 accent-[#1E3A8A]"
            />
            <span>Sure bitince bilgilendirme ile sıradaki sureye geç (114. sureye kadar)</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              data-testid="audio-include-ayah-num-checkbox"
              checked={includeAyahNumber}
              onChange={(e) => onToggleIncludeAyahNumber(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-stone-300 dark:border-stone-600 accent-[#1E3A8A]"
            />
            <span>Ayet numarasını sesli oku</span>
          </label>
        </div>

        {track && (
          <div
            data-testid="audio-live-status"
            className="inline-flex items-center gap-2 font-medium text-[#1E3A8A] dark:text-[#7AA2F7]"
          >
            <Volume2 className="h-3.5 w-3.5 shrink-0" />
            <span>
              {track.announcement
                ? track.announcement
                : `${track.surah}. ${track.surahName} · Ayet ${track.ayah}/${track.totalAyahs}`}
            </span>
          </div>
        )}
      </div>

      {/* Clear error banner with 1-click fallback to browser speech */}
      {errorMessage && (
        <div
          role="alert"
          data-testid="audio-error-banner"
          className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30 px-3.5 py-2.5 text-xs text-red-800 dark:text-red-300"
        >
          <span>{errorMessage}</span>
          {engine === 'gemini' && (
            <button
              type="button"
              onClick={onSwitchToBrowserAndRetry}
              className="rounded border border-red-300 dark:border-red-700 bg-white dark:bg-[#1C1A17] px-2.5 py-1 font-semibold text-red-800 dark:text-red-200 hover:bg-red-100 dark:hover:bg-red-900/40"
            >
              Tarayıcı Sesiyle Devam Et
            </button>
          )}
        </div>
      )}
    </section>
  );
}

interface MealAudioFloatingDockProps {
  status: NarrationStatus;
  track: ActiveNarrationTrack | null;
  onTogglePauseResume: () => void;
  onSkipNext: () => void;
  onStop: () => void;
}

export function MealAudioFloatingDock({
  status,
  track,
  onTogglePauseResume,
  onSkipNext,
  onStop,
}: MealAudioFloatingDockProps) {
  if (!track || status === 'idle' || status === 'error') return null;

  const isPaused = status === 'paused';

  return (
    <aside
      aria-label="Aktif seslendirme kontrolü"
      data-testid="audio-floating-dock"
      className="fixed bottom-4 left-4 z-40 max-w-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-white/95 dark:bg-[#1C1A17]/95 px-3.5 py-2.5 shadow-lg backdrop-blur-md"
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onTogglePauseResume}
          disabled={status === 'loading'}
          aria-label={isPaused ? 'Seslendirmeye devam et' : 'Seslendirmeyi duraklat'}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#1E3A8A] dark:bg-[#2A4B8D] text-white hover:opacity-95 disabled:opacity-60"
        >
          {status === 'loading' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : isPaused ? (
            <Play className="h-4 w-4 fill-current" />
          ) : (
            <Pause className="h-4 w-4" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold text-stone-950 dark:text-stone-50">
            {track.surah}. {track.surahName} Suresi · {track.ref}
          </p>
          <p className="truncate text-[11px] text-stone-500 dark:text-stone-400">
            {track.announcement
              ? track.announcement
              : status === 'loading'
                ? 'Ses hazırlanıyor...'
                : isPaused
                  ? 'Duraklatıldı'
                  : `Okunuyor (${track.ayah}/${track.totalAyahs})`}
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onSkipNext}
            aria-label="Sonraki ayete geç"
            className="rounded p-1.5 text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-950 dark:hover:text-stone-100"
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onStop}
            aria-label="Seslendirmeyi durdur"
            className="rounded p-1.5 text-stone-500 dark:text-stone-400 hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-red-700 dark:hover:text-red-400"
          >
            <Square className="h-3.5 w-3.5 fill-current" />
          </button>
        </div>
      </div>
    </aside>
  );
}
