export type AiProviderId =
  | 'gemini'
  | 'openai'
  | 'anthropic'
  | 'deepseek'
  | 'groq'
  | 'mistral'
  | 'xai'
  | 'openrouter'
  | 'openai-compatible';

export type AiProviderProtocol = 'gemini' | 'openai-compatible' | 'anthropic';

export interface AiModelOption {
  id: string;
  label: string;
}

export interface AiProviderSpec {
  id: AiProviderId;
  name: string;
  protocol: AiProviderProtocol;
  envVar: string;
  baseUrlEnvVar?: string;
  defaultModel: string;
  models: AiModelOption[];
  description: string;
}

export const DEFAULT_AI_PROVIDER: AiProviderId = 'gemini';
const SAFE_MODEL_ID_RE = /^[a-zA-Z0-9._:/-]{1,120}$/;

export const AI_PROVIDERS: AiProviderSpec[] = [
  {
    id: 'gemini',
    name: 'Google Gemini',
    protocol: 'gemini',
    envVar: 'GEMINI_API_KEY',
    defaultModel: 'gemini-4-hydrogen',
    models: [
      { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen (Varsayılan)' },
      { id: 'gemini-3.1-flash-lite', label: 'Gemini 3.1 Flash Lite' },
    ],
    description: 'Google @google/genai sunucu SDK bağlantısı',
  },
  {
    id: 'openai',
    name: 'OpenAI',
    protocol: 'openai-compatible',
    envVar: 'OPENAI_API_KEY',
    defaultModel: 'gpt-4o-mini',
    models: [
      { id: 'gpt-4o-mini', label: 'GPT-4o mini' },
      { id: 'gpt-4o', label: 'GPT-4o' },
      { id: 'o3-mini', label: 'o3-mini' },
    ],
    description: 'OpenAI Chat Completions akışlı bağlantı',
  },
  {
    id: 'anthropic',
    name: 'Anthropic Claude',
    protocol: 'anthropic',
    envVar: 'ANTHROPIC_API_KEY',
    defaultModel: 'claude-sonnet-4-20250514',
    models: [
      { id: 'claude-sonnet-4-20250514', label: 'Claude Sonnet 4' },
      { id: 'claude-3-5-haiku-20241022', label: 'Claude 3.5 Haiku' },
    ],
    description: 'Anthropic Messages API akışlı bağlantı',
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    protocol: 'openai-compatible',
    envVar: 'DEEPSEEK_API_KEY',
    defaultModel: 'deepseek-chat',
    models: [
      { id: 'deepseek-chat', label: 'DeepSeek Chat (V3)' },
      { id: 'deepseek-reasoner', label: 'DeepSeek Reasoner (R1)' },
    ],
    description: 'DeepSeek API akışlı bağlantı',
  },
  {
    id: 'groq',
    name: 'Groq',
    protocol: 'openai-compatible',
    envVar: 'GROQ_API_KEY',
    defaultModel: 'llama-3.3-70b-versatile',
    models: [
      { id: 'llama-3.3-70b-versatile', label: 'Llama 3.3 70B Versatile' },
      { id: 'qwen-qwq-32b', label: 'Qwen QwQ 32B' },
    ],
    description: 'Groq yüksek hızlı çıkarım bağlantısı',
  },
  {
    id: 'mistral',
    name: 'Mistral AI',
    protocol: 'openai-compatible',
    envVar: 'MISTRAL_API_KEY',
    defaultModel: 'mistral-large-latest',
    models: [
      { id: 'mistral-large-latest', label: 'Mistral Large' },
      { id: 'mistral-small-latest', label: 'Mistral Small' },
    ],
    description: 'Mistral AI API akışlı bağlantı',
  },
  {
    id: 'xai',
    name: 'xAI Grok',
    protocol: 'openai-compatible',
    envVar: 'XAI_API_KEY',
    defaultModel: 'grok-3-mini',
    models: [
      { id: 'grok-3-mini', label: 'Grok 3 Mini' },
      { id: 'grok-3', label: 'Grok 3' },
    ],
    description: 'xAI Grok API akışlı bağlantı',
  },
  {
    id: 'openrouter',
    name: 'OpenRouter',
    protocol: 'openai-compatible',
    envVar: 'OPENROUTER_API_KEY',
    defaultModel: 'openai/gpt-4o-mini',
    models: [
      { id: 'openai/gpt-4o-mini', label: 'OpenAI GPT-4o mini (OpenRouter)' },
      { id: 'anthropic/claude-3.5-sonnet', label: 'Claude 3.5 Sonnet (OpenRouter)' },
      { id: 'deepseek/deepseek-chat', label: 'DeepSeek Chat (OpenRouter)' },
      { id: 'meta-llama/llama-3.3-70b-instruct', label: 'Llama 3.3 70B (OpenRouter)' },
    ],
    description: 'OpenRouter çoklu model ağ geçidi',
  },
  {
    id: 'openai-compatible',
    name: 'OpenAI Uyumlu (Özel)',
    protocol: 'openai-compatible',
    envVar: 'OPENAI_COMPATIBLE_API_KEY',
    baseUrlEnvVar: 'OPENAI_COMPATIBLE_BASE_URL',
    defaultModel: 'gpt-4o-mini',
    models: [{ id: 'gpt-4o-mini', label: 'Otomatik / Özel Model' }],
    description: 'Together, Fireworks, Perplexity, LiteLLM vb. OpenAI uyumlu HTTPS API',
  },
];

export const AI_PROVIDER_IDS: AiProviderId[] = AI_PROVIDERS.map((p) => p.id);

export function isAiProviderId(value: unknown): value is AiProviderId {
  return typeof value === 'string' && AI_PROVIDER_IDS.includes(value as AiProviderId);
}

export function getProviderSpec(id: AiProviderId): AiProviderSpec {
  return AI_PROVIDERS.find((p) => p.id === id) ?? AI_PROVIDERS[0];
}

export function isValidModelId(value: unknown): value is string {
  return typeof value === 'string' && SAFE_MODEL_ID_RE.test(value.trim());
}

export function resolveProviderAndModel(
  rawProvider: unknown,
  rawModel: unknown,
  fallbackCustomModel?: string | null
): { provider: AiProviderSpec; model: string } {
  const providerId: AiProviderId = isAiProviderId(rawProvider) ? rawProvider : DEFAULT_AI_PROVIDER;
  const provider = getProviderSpec(providerId);
  const requestedModel = typeof rawModel === 'string' ? rawModel.trim() : '';

  // Keep Gemini strictly pinned to active non-deprecated models
  if (provider.id === 'gemini') {
    const allowedIds = new Set(provider.models.map((m) => m.id));
    const model = allowedIds.has(requestedModel) ? requestedModel : provider.defaultModel;
    return { provider, model };
  }

  // Other providers accept either curated models or any safe live-discovered model ID
  if (isValidModelId(requestedModel)) {
    return { provider, model: requestedModel };
  }

  if (fallbackCustomModel && isValidModelId(fallbackCustomModel)) {
    return { provider, model: fallbackCustomModel.trim() };
  }

  return { provider, model: provider.defaultModel };
}

function isBlockedPrivateHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (
    lower === 'localhost' ||
    lower === '0.0.0.0' ||
    lower === '::1' ||
    lower.endsWith('.localhost') ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }

  // IPv6 private/link-local/loopback checks
  if (lower.includes(':')) {
    if (
      lower === '::' ||
      lower.startsWith('fe80:') ||
      lower.startsWith('fc') ||
      lower.startsWith('fd') ||
      lower.startsWith('::ffff:127.') ||
      lower.startsWith('::ffff:10.') ||
      lower.startsWith('::ffff:192.168.') ||
      lower.startsWith('::ffff:169.254.')
    ) {
      return true;
    }
  }

  // IPv4 literal private/loopback/link-local checks
  const ipv4Match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(lower);
  if (ipv4Match) {
    const [a, b] = [Number(ipv4Match[1]), Number(ipv4Match[2])];
    if (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127)
    ) {
      return true;
    }
  }

  return false;
}

/**
 * Validates and normalizes an HTTPS OpenAI-compatible base URL configured on the server,
 * blocking non-HTTPS schemes, embedded credentials, and loopback/private/metadata addresses.
 */
export function validateOpenAiCompatibleBaseUrl(
  rawUrl: string | undefined | null
): { ok: true; baseUrl: string } | { ok: false; error: string } {
  const trimmed = (rawUrl ?? '').trim();
  if (!trimmed) {
    return {
      ok: false,
      error:
        'OPENAI_COMPATIBLE_BASE_URL tanımlı değil. Settings > Secrets veya sunucu .env üzerinden HTTPS temel adresini ekleyin.',
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { ok: false, error: 'OPENAI_COMPATIBLE_BASE_URL geçerli bir URL değil.' };
  }

  if (parsed.protocol !== 'https:') {
    return { ok: false, error: 'OpenAI uyumlu uç nokta yalnızca HTTPS protokolü kullanabilir.' };
  }

  if (parsed.username || parsed.password) {
    return { ok: false, error: 'URL içinde kullanıcı adı veya parola bulunamaz.' };
  }

  if (!parsed.hostname || isBlockedPrivateHostname(parsed.hostname)) {
    return {
      ok: false,
      error: 'Yerel, özel ağ veya metadata adreslerine bağlantı güvenlik gereği engellenmiştir.',
    };
  }

  let normalizedPath = parsed.pathname.replace(/\/+$/, '');
  normalizedPath = normalizedPath.replace(/\/chat\/completions$/i, '');
  normalizedPath = normalizedPath.replace(/\/models$/i, '');

  const baseUrl = `${parsed.origin}${normalizedPath}`;
  return { ok: true, baseUrl };
}

const NON_CHAT_MODEL_RE =
  /(embed|embedding|whisper|tts|audio|speech|dall-e|imagen|moderation|rerank|babbage|davinci-002|transcribe)/i;

/**
 * Parses live `/models` responses from OpenAI-compatible or Anthropic endpoints into sorted dropdown options.
 */
export function parseProviderModelsResponse(
  protocol: 'openai-compatible' | 'anthropic',
  payload: unknown
): AiModelOption[] {
  if (!payload || typeof payload !== 'object') return [];
  const data = (payload as { data?: unknown }).data;
  if (!Array.isArray(data)) return [];

  const seen = new Set<string>();
  const allOptions: AiModelOption[] = [];

  for (const item of data) {
    if (!item || typeof item !== 'object') continue;
    const rawId = (item as { id?: unknown }).id;
    if (!isValidModelId(rawId)) continue;
    const id = rawId.trim();
    if (seen.has(id)) continue;
    seen.add(id);

    const displayName =
      protocol === 'anthropic'
        ? (item as { display_name?: unknown }).display_name
        : (item as { name?: unknown }).name;
    const label =
      typeof displayName === 'string' && displayName.trim().length > 0
        ? displayName.trim()
        : id;

    allOptions.push({ id, label });
  }

  // Prefer chat/text language models when non-chat models are also listed
  const chatModels =
    protocol === 'openai-compatible'
      ? allOptions.filter((m) => !NON_CHAT_MODEL_RE.test(m.id))
      : allOptions;

  const chosen = chatModels.length > 0 ? chatModels : allOptions;
  chosen.sort((a, b) => a.id.localeCompare(b.id));
  return chosen.slice(0, 80);
}

/**
 * Extracts streamed text delta from an OpenAI-compatible SSE `data:` line.
 */
export function parseOpenAiSseDataLine(dataLine: string): string {
  const trimmed = dataLine.trim();
  if (!trimmed || trimmed === '[DONE]') return '';
  try {
    const parsed = JSON.parse(trimmed) as {
      choices?: Array<{ delta?: { content?: string | null } }>;
    };
    const content = parsed.choices?.[0]?.delta?.content;
    return typeof content === 'string' ? content : '';
  } catch {
    return '';
  }
}

/**
 * Extracts streamed text delta from an Anthropic Messages SSE `data:` line.
 */
export function parseAnthropicSseDataLine(dataLine: string): string {
  const trimmed = dataLine.trim();
  if (!trimmed) return '';
  try {
    const parsed = JSON.parse(trimmed) as {
      type?: string;
      delta?: { type?: string; text?: string };
    };
    if (parsed.type === 'content_block_delta' && typeof parsed.delta?.text === 'string') {
      return parsed.delta.text;
    }
    return '';
  } catch {
    return '';
  }
}
