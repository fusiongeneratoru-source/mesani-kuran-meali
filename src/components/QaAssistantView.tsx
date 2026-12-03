import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RefreshCw, RotateCcw, Send, X } from 'lucide-react';
import { FormattedText } from './FormattedText';
import {
  AI_PROVIDERS,
  getProviderSpec,
  type AiModelOption,
  type AiProviderId,
} from '../lib/aiProviders';
import type { QaExplanationLevel, QaMessage, QaSourceRoot } from '../types/corpus';

interface QaAssistantViewProps {
  messages: QaMessage[];
  onMessagesChange: React.Dispatch<React.SetStateAction<QaMessage[]>>;
  scopedRoot: { slug: string; root: string; concept_name: string } | null;
  onClearScope: () => void;
  onSelectRoot: (slug: string) => void;
  level: QaExplanationLevel;
  onLevelChange: (level: QaExplanationLevel) => void;
  provider: AiProviderId;
  model: string;
  onProviderChange: (provider: AiProviderId, defaultModel: string) => void;
  onModelChange: (model: string) => void;
}

const LEVEL_OPTIONS: Array<{ id: QaExplanationLevel; label: string; hint: string }> = [
  { id: 'plain', label: 'Sade / Günlük Dil', hint: 'Somut benzetmelerle kolay anlatım' },
  { id: 'summary', label: 'Örnekli Özet', hint: '3 madde ve çarpıcı ayetlerle kısa özet' },
  { id: 'academic', label: 'Derin Filoloji', hint: 'Sözlükler, Sami dilleri ve tam Mesânî' },
];

const QUICK_FOLLOWUPS = [
  'Bunu günlük hayattan somut bir benzetmeyle çok sade anlatır mısın?',
  'Bu konuyu en çarpıcı 3 ayet örneğiyle kısaca özetler misin?',
  'Zıt kutbu (Mesânî) ve yakın kavramlarla (Furûk) farkını maddeler hâlinde netleştirir misin?',
];

const STARTER_QUESTIONS = [
  'Fâtiha Suresi (1:1–7) Türkçe Mealinde ر-ح-م ve د-ي-ن kökleri nasıl çevrildi?',
  'Küfür (ك-ف-ر) ile şükür (ش-ك-ر) arasındaki Çift Yönlü Mesânî zıtlığı nasıl çalışır?',
  '76:3 ayetinde geçen mühürlü kökleri ve bağlamını analiz eder misin?',
  'Hurûf-u Mukattaa (Elif-Lâm-Mîm, Hâ-Mîm) konusunda Tabula Rasa ilkesi nedir?',
];

/**
 * Renders structured assistant prose (paragraphs, headings, bullet items) using FormattedText
 * so Arabic roots and emphasized phrases render cleanly without raw markdown markers.
 */
const StructuredAnswerBody: React.FC<{ content: string }> = ({ content }) => {
  const blocks = content
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="space-y-3.5 text-base leading-[1.75] text-stone-800 dark:text-stone-200">
      {blocks.map((block, idx) => {
        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);

        // Markdown heading line
        if (lines.length === 1 && /^#{1,3}\s+/.test(lines[0])) {
          const title = lines[0].replace(/^#{1,3}\s+/, '');
          return (
            <h3 key={idx} className="pt-2 font-serif text-lg font-semibold text-stone-950 dark:text-stone-50">
              <FormattedText text={title} />
            </h3>
          );
        }

        // Bullet or numbered list block
        const isList = lines.every((l) => /^([-*•]|\d+[.)])\s+/.test(l));
        if (isList) {
          return (
            <ul key={idx} className="space-y-2 pl-5 list-disc marker:text-stone-400">
              {lines.map((line, li) => (
                <li key={li} className="leading-relaxed">
                  <FormattedText text={line.replace(/^([-*•]|\d+[.)])\s+/, '')} />
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="max-w-prose whitespace-pre-line">
            <FormattedText text={block} />
          </p>
        );
      })}
    </div>
  );
};

export const QaAssistantView: React.FC<QaAssistantViewProps> = ({
  messages,
  onMessagesChange,
  scopedRoot,
  onClearScope,
  onSelectRoot,
  level,
  onLevelChange,
  provider,
  model,
  onProviderChange,
  onModelChange,
}) => {
  const [input, setInput] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const activeProviderSpec = getProviderSpec(provider);
  const [availableModels, setAvailableModels] = useState<AiModelOption[]>(activeProviderSpec.models);
  const [modelsLoading, setModelsLoading] = useState(false);
  const [modelsNote, setModelsNote] = useState<string | null>(null);

  const loadModelsForProvider = useCallback(
    async (targetProvider: AiProviderId, currentModel: string) => {
      const spec = getProviderSpec(targetProvider);
      setModelsLoading(true);
      try {
        const res = await fetch(`/api/qa/models?provider=${encodeURIComponent(targetProvider)}`);
        if (!res.ok) throw new Error('Model listesi alınamadı');
        const data = (await res.json()) as {
          models?: AiModelOption[];
          note?: string;
        };
        const nextModels =
          Array.isArray(data.models) && data.models.length > 0 ? data.models : spec.models;
        setAvailableModels(nextModels);
        setModelsNote(typeof data.note === 'string' ? data.note : null);
        if (!nextModels.some((m) => m.id === currentModel) && nextModels[0]) {
          onModelChange(nextModels[0].id);
        }
      } catch {
        setAvailableModels(spec.models);
        setModelsNote(null);
      } finally {
        setModelsLoading(false);
      }
    },
    [onModelChange]
  );

  useEffect(() => {
    void loadModelsForProvider(provider, model);
    // Re-fetch live models whenever the selected provider changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [provider]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isStreaming]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const submitQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question) {
      setValidationError('Göndermeden önce bir soru yazın.');
      return;
    }
    if (isStreaming) return;

    setValidationError(null);
    setInput('');

    const userMsgId = `u-${Date.now()}`;
    const assistantMsgId = `a-${Date.now() + 1}`;

    const historySnapshot = messages
      .filter((m) => !m.error && m.content.trim().length > 0)
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));

    onMessagesChange((prev) => [
      ...prev,
      { id: userMsgId, role: 'user', content: question },
      { id: assistantMsgId, role: 'assistant', content: '', level },
    ]);

    setIsStreaming(true);
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch('/api/qa/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          history: historySnapshot,
          activeRootSlug: scopedRoot?.slug ?? null,
          level,
          provider,
          model,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const errBody = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(errBody?.error || 'Soru gönderilirken bir hata oluştu.');
      }

      if (!response.body) {
        throw new Error('Yanıt akışı başlatılamadı.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';
      let currentEvent = 'message';

      const handleParsedEvent = (eventType: string, rawData: string) => {
        try {
          const parsed = JSON.parse(rawData) as {
            text?: string;
            sources?: QaSourceRoot[];
            error?: string;
          };
          if (eventType === 'chunk' && typeof parsed.text === 'string') {
            onMessagesChange((prev) =>
              prev.map((m) =>
                m.id === assistantMsgId ? { ...m, content: m.content + parsed.text } : m
              )
            );
          } else if (eventType === 'done') {
            onMessagesChange((prev) =>
              prev.map((m) =>
                m.id === assistantMsgId ? { ...m, sources: parsed.sources ?? [] } : m
              )
            );
          } else if (eventType === 'error') {
            onMessagesChange((prev) =>
              prev.map((m) =>
                m.id === assistantMsgId
                  ? {
                      ...m,
                      content: parsed.error || 'Yanıt oluşturulurken bir hata oluştu.',
                      error: true,
                    }
                  : m
              )
            );
          }
        } catch {
          // Ignore incomplete JSON line
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const parts = buffer.split('\n\n');
        buffer = parts.pop() ?? '';

        for (const frame of parts) {
          const frameLines = frame.split('\n');
          currentEvent = 'message';
          const dataLines: string[] = [];
          for (const line of frameLines) {
            if (line.startsWith('event:')) {
              currentEvent = line.slice(6).trim();
            } else if (line.startsWith('data:')) {
              dataLines.push(line.slice(5).trim());
            }
          }
          if (dataLines.length > 0) {
            handleParsedEvent(currentEvent, dataLines.join('\n'));
          }
        }
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      const message =
        err instanceof Error ? err.message : 'Yapay zeka servisiyle bağlantı kurulamadı.';
      onMessagesChange((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId ? { ...m, content: message, error: true } : m
        )
      );
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitQuestion(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void submitQuestion(input);
    }
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setIsStreaming(false);
    setValidationError(null);
    onMessagesChange([]);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Editorial Header */}
      <header className="pb-8 border-b border-stone-200 dark:border-stone-800">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-stone-500 dark:text-stone-400">
              Arşiv Destekli Yapay Zeka Danışmanı
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-stone-950 dark:text-stone-50 sm:text-4xl">
              Kök, Mesânî ve Ayet Soru-Cevap
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              Sorularınız doğrudan %100 tamamlanan 1.642 mühürlü kök dosyası, 114 tam sure ayet
              dökümü, Köksüz Katman v3.1 ve Türkçe Meal denetim notları taranarak yanıtlanır.
            </p>
          </div>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 self-start rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3.5 py-2 text-xs font-medium text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500 hover:text-stone-950 dark:hover:text-stone-50 whitespace-nowrap shrink-0 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Sohbeti Temizle
            </button>
          )}
        </div>

        {/* Explanation Depth Selector */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-stone-500 dark:text-stone-400">Anlatım Düzeyi:</span>
            <div
              role="group"
              aria-label="Yanıt anlatım düzeyi"
              className="inline-flex flex-wrap items-center rounded-md border border-stone-200 dark:border-stone-800 bg-[#F2EFE8] dark:bg-[#24211D] p-1"
            >
              {LEVEL_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onLevelChange(opt.id)}
                  aria-pressed={level === opt.id}
                  className={`rounded px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    level === opt.id
                      ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <span className="text-xs text-stone-500 dark:text-stone-400">
            {LEVEL_OPTIONS.find((o) => o.id === level)?.hint}
          </span>
        </div>

        {/* Multi-Provider & Live Model Selector (Server-side proxy with Settings > Secrets keys) */}
        <div className="mt-4 rounded-lg border border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-[#1C1A17]/85 px-3.5 py-2.5 space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label
                htmlFor="qa-provider-select"
                className="text-xs font-medium text-stone-500 dark:text-stone-400 whitespace-nowrap"
              >
                Sağlayıcı:
              </label>
              <select
                id="qa-provider-select"
                data-testid="qa-provider-select"
                value={provider}
                onChange={(e) => {
                  const nextId = e.target.value as AiProviderId;
                  const spec = getProviderSpec(nextId);
                  onProviderChange(nextId, spec.defaultModel);
                }}
                className="rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-2.5 py-1.5 text-xs font-medium text-stone-900 dark:text-stone-100 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
              >
                {AI_PROVIDERS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="qa-model-select"
                className="text-xs font-medium text-stone-500 dark:text-stone-400 whitespace-nowrap"
              >
                Model:
              </label>
              <select
                id="qa-model-select"
                data-testid="qa-model-select"
                value={model}
                disabled={modelsLoading}
                onChange={(e) => onModelChange(e.target.value)}
                className="max-w-[260px] rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-2.5 py-1.5 text-xs font-medium text-stone-900 dark:text-stone-100 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none disabled:opacity-60"
              >
                {availableModels.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => void loadModelsForProvider(provider, model)}
                disabled={modelsLoading}
                data-testid="qa-refresh-models-btn"
                title="Sağlayıcıdan canlı dil modellerini yeniden yükle"
                className="inline-flex items-center gap-1 rounded-md border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] px-2 py-1.5 text-xs font-medium text-stone-700 dark:text-stone-300 hover:border-stone-300 dark:hover:border-stone-600 hover:text-stone-950 dark:hover:text-stone-50 disabled:opacity-50 transition-colors"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${modelsLoading ? 'animate-spin' : ''}`} />
                <span>Modelleri Yenile</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
            <span data-testid="qa-models-note">
              {modelsLoading
                ? 'Dil modelleri kontrol ediliyor...'
                : modelsNote || activeProviderSpec.description}
            </span>
            <span>
              Sunucu anahtarı:{' '}
              <code className="font-mono text-stone-700 dark:text-stone-300">{activeProviderSpec.envVar}</code>
              {activeProviderSpec.baseUrlEnvVar && (
                <>
                  {' · '}
                  <code className="font-mono text-stone-700 dark:text-stone-300">
                    {activeProviderSpec.baseUrlEnvVar}
                  </code>
                </>
              )}
            </span>
          </div>
        </div>

        {/* Optional Scoped Root Banner */}
        {scopedRoot && (
          <div className="mt-5 flex items-center justify-between gap-4 rounded-md border border-[#1E3A8A]/25 dark:border-[#7AA2F7]/35 bg-white dark:bg-[#1C1A17] px-4 py-3 text-sm">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-xs font-medium uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Odak Kök:
              </span>
              <span dir="rtl" lang="ar" className="font-arabic text-xl font-bold text-[#1E3A8A] dark:text-[#7AA2F7]">
                {scopedRoot.root}
              </span>
              <span className="font-serif font-semibold text-stone-900 dark:text-stone-100">
                {scopedRoot.concept_name}
              </span>
            </div>
            <button
              type="button"
              onClick={onClearScope}
              aria-label="Odak kökü kaldır"
              className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 whitespace-nowrap shrink-0"
            >
              <X className="h-3.5 w-3.5" />
              Tüm Arşive Genişlet
            </button>
          </div>
        )}
      </header>

      {/* Starter Questions when conversation is empty */}
      {messages.length === 0 ? (
        <section aria-labelledby="starter-questions-heading" className="py-10">
          <h2
            id="starter-questions-heading"
            className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400"
          >
            Örnek Araştırma Soruları
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(scopedRoot
              ? [
                  `${scopedRoot.root} kökünün fiziksel çekirdeği ve tüm ayetlerde çalışan tek mekanizması nedir?`,
                  `${scopedRoot.root} kökünün Mesânî zıtları nelerdir ve ters-anlam testi nasıl işler?`,
                  `${scopedRoot.root} kökünün aynı ayet içi Furûk ayrımları ve Sözlükler Hakem Masası kararı nedir?`,
                  `${scopedRoot.root} kökünün bab ve harf-i cer kurallarına göre başlıca türevlerini özetler misin?`,
                ]
              : STARTER_QUESTIONS
            ).map((q) => (
              <button
                key={q}
                type="button"
                disabled={isStreaming}
                onClick={() => void submitQuestion(q)}
                className="group rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-4 text-left text-sm leading-relaxed text-stone-800 dark:text-stone-200 transition-colors hover:border-[#1E3A8A]/50 dark:hover:border-[#7AA2F7]/60 hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] disabled:opacity-50"
              >
                <FormattedText text={q} />
              </button>
            ))}
          </div>
        </section>
      ) : (
        /* Conversation Thread */
        <section aria-label="Soru ve cevap geçmişi" className="py-8 space-y-8">
          {messages.map((msg, msgIdx) => {
            const isLastAssistant =
              msg.role === 'assistant' && msgIdx === messages.length - 1 && !msg.error && !isStreaming;
            const levelLabel = msg.level
              ? LEVEL_OPTIONS.find((o) => o.id === msg.level)?.label
              : null;

            return (
              <div
                key={msg.id}
                className={
                  msg.role === 'user'
                    ? 'border-b border-stone-200/80 dark:border-stone-800/80 pb-6'
                    : 'rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-6'
                }
              >
                <div className="mb-2.5 flex items-baseline justify-between gap-2 text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                  <span>{msg.role === 'user' ? 'Soru' : 'Tabula Rasa Danışmanı'}</span>
                  {msg.role === 'assistant' && levelLabel && (
                    <span className="font-normal normal-case tracking-normal text-stone-400 dark:text-stone-500">
                      {levelLabel}
                    </span>
                  )}
                </div>

                {msg.role === 'user' ? (
                  <p className="font-serif text-lg font-medium leading-snug text-stone-950 dark:text-stone-50">
                    <FormattedText text={msg.content} />
                  </p>
                ) : msg.error ? (
                  <div
                    role="alert"
                    className="rounded-md border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/50 p-4 text-sm text-red-900 dark:text-red-300"
                  >
                    {msg.content}
                  </div>
                ) : msg.content.length === 0 ? (
                  <p className="text-sm text-stone-500 dark:text-stone-400">Arşiv dosyaları taranıyor ve yanıt hazırlanıyor...</p>
                ) : (
                  <>
                    <StructuredAnswerBody content={msg.content} />

                    {msg.sources && msg.sources.length > 0 && (
                      <div className="mt-6 border-t border-stone-200/80 dark:border-stone-800/80 pt-4">
                        <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                          Kullanılan Arşiv Kaynakları
                        </h3>
                        <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2">
                          {msg.sources.map((src) => (
                            <button
                              key={src.slug}
                              type="button"
                              onClick={() => onSelectRoot(src.slug)}
                              className="inline-flex items-baseline gap-1.5 text-sm text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                            >
                              <span dir="rtl" lang="ar" className="font-arabic text-lg font-bold">
                                {src.root}
                              </span>
                              <span className="font-medium">
                                {src.concept_name.split('(')[0].trim()}
                              </span>
                              <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
                                ({src.root_latin})
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 self-center" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {isLastAssistant && msg.content.length > 0 && (
                      <div className="mt-5 border-t border-stone-100 dark:border-stone-800/70 pt-4">
                        <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                          Hızlı takip soruları:
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {QUICK_FOLLOWUPS.map((promptText) => (
                            <button
                              key={promptText}
                              type="button"
                              onClick={() => void submitQuestion(promptText)}
                              className="rounded border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] px-3 py-1.5 text-left text-xs text-stone-700 dark:text-stone-300 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
                            >
                              {promptText}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
          <div ref={bottomRef} />
        </section>
      )}

      {/* Question Composer */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-4 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] p-4 focus-within:border-[#1E3A8A] dark:focus-within:border-[#7AA2F7] focus-within:ring-2 focus-within:ring-[#1E3A8A]/15"
      >
        <label htmlFor="qa-question-input" className="sr-only">
          Arşive sorunuzu yazın
        </label>
        <textarea
          id="qa-question-input"
          rows={3}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            if (validationError) setValidationError(null);
          }}
          onKeyDown={handleKeyDown}
          disabled={isStreaming}
          placeholder="Örn: Secde (س-ج-د) ve istikbâr (ك-ب-ر) arasındaki Mesânî zıtlığını ayetlerle açıkla..."
          className="w-full resize-none border-0 bg-transparent text-sm leading-relaxed text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:outline-none disabled:opacity-60"
        />

        {validationError && (
          <p role="alert" className="mt-2 text-xs font-medium text-red-700 dark:text-red-400">
            {validationError}
          </p>
        )}

        <div className="mt-3 flex items-center justify-between gap-4 border-t border-stone-100 dark:border-stone-800/70 pt-3">
          <span className="text-xs text-stone-500 dark:text-stone-400">
            Göndermek için Enter · Yeni satır için Shift+Enter
          </span>
          <button
            type="submit"
            disabled={isStreaming}
            className="inline-flex items-center gap-2 rounded-md bg-stone-900 dark:bg-stone-100 px-4 py-2 text-xs font-semibold text-[#F9F7F2] dark:text-stone-950 hover:bg-[#1E3A8A] dark:hover:bg-[#3B68D4] dark:hover:text-white disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            <Send className="h-3.5 w-3.5" />
            {isStreaming ? 'Yanıtlanıyor...' : 'Soru Gönder'}
          </button>
        </div>
      </form>
    </div>
  );
};
