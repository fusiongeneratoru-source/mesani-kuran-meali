import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AI_PROVIDERS,
  parseAnthropicSseDataLine,
  parseOpenAiSseDataLine,
  parseProviderModelsResponse,
  resolveProviderAndModel,
  validateOpenAiCompatibleBaseUrl,
} from './aiProviders';

test('AI_PROVIDERS covers all 9 providers including openai-compatible with distinct env vars', () => {
  assert.equal(AI_PROVIDERS.length, 9);
  const envVars = new Set(AI_PROVIDERS.map((p) => p.envVar));
  assert.equal(envVars.size, 9);
  assert.ok(AI_PROVIDERS.some((p) => p.id === 'openai-compatible'));
});

test('resolveProviderAndModel enforces Gemini allowlist and permits safe live models on other providers', () => {
  const validOpenAi = resolveProviderAndModel('openai', 'gpt-4.1-mini');
  assert.equal(validOpenAi.provider.id, 'openai');
  assert.equal(validOpenAi.model, 'gpt-4.1-mini');

  const customCompat = resolveProviderAndModel('openai-compatible', 'meta-llama/Llama-3.3-70B-Instruct');
  assert.equal(customCompat.provider.id, 'openai-compatible');
  assert.equal(customCompat.model, 'meta-llama/Llama-3.3-70B-Instruct');

  // Deprecated Gemini model is rejected and falls back cleanly to default model
  const deprecatedGemini = resolveProviderAndModel('gemini', 'gemini-1.5-pro');
  assert.equal(deprecatedGemini.provider.id, 'gemini');
  assert.equal(deprecatedGemini.model, 'gemini-4-hydrogen');

  // Unknown provider falls back cleanly to Gemini
  const unknownProvider = resolveProviderAndModel('custom-evil-host', 'foo');
  assert.equal(unknownProvider.provider.id, 'gemini');
  assert.equal(unknownProvider.model, 'gemini-4-hydrogen');
});

test('validateOpenAiCompatibleBaseUrl accepts clean HTTPS URLs and blocks HTTP/private/metadata hosts', () => {
  const ok1 = validateOpenAiCompatibleBaseUrl('https://api.together.xyz/v1/chat/completions');
  assert.equal(ok1.ok, true);
  if (ok1.ok) assert.equal(ok1.baseUrl, 'https://api.together.xyz/v1');

  const ok2 = validateOpenAiCompatibleBaseUrl('https://api.perplexity.ai/');
  assert.equal(ok2.ok, true);
  if (ok2.ok) assert.equal(ok2.baseUrl, 'https://api.perplexity.ai');

  assert.equal(validateOpenAiCompatibleBaseUrl('http://api.together.xyz/v1').ok, false);
  assert.equal(validateOpenAiCompatibleBaseUrl('https://127.0.0.1:8080/v1').ok, false);
  assert.equal(validateOpenAiCompatibleBaseUrl('https://localhost/v1').ok, false);
  assert.equal(validateOpenAiCompatibleBaseUrl('https://169.254.169.254/latest').ok, false);
  assert.equal(validateOpenAiCompatibleBaseUrl('https://192.168.1.10/v1').ok, false);
  assert.equal(validateOpenAiCompatibleBaseUrl('https://user:pass@api.example.com/v1').ok, false);
});

test('parseProviderModelsResponse extracts sorted language models from OpenAI and Anthropic payloads', () => {
  const openaiModels = parseProviderModelsResponse('openai-compatible', {
    data: [
      { id: 'text-embedding-3-large' },
      { id: 'gpt-4o' },
      { id: 'whisper-1' },
      { id: 'gpt-4o-mini' },
    ],
  });
  assert.deepEqual(
    openaiModels.map((m) => m.id),
    ['gpt-4o', 'gpt-4o-mini']
  );

  const claudeModels = parseProviderModelsResponse('anthropic', {
    data: [
      { id: 'claude-sonnet-4-20250514', display_name: 'Claude Sonnet 4' },
      { id: 'claude-3-5-haiku-20241022', display_name: 'Claude 3.5 Haiku' },
    ],
  });
  assert.equal(claudeModels.length, 2);
  assert.equal(claudeModels[0].id, 'claude-3-5-haiku-20241022');
  assert.equal(claudeModels[1].label, 'Claude Sonnet 4');
});

test('parseOpenAiSseDataLine extracts delta content and ignores DONE/malformed lines', () => {
  assert.equal(
    parseOpenAiSseDataLine('{"choices":[{"delta":{"content":"Merhaba"}}]}'),
    'Merhaba'
  );
  assert.equal(parseOpenAiSseDataLine('[DONE]'), '');
  assert.equal(parseOpenAiSseDataLine('{bad json'), '');
});

test('parseAnthropicSseDataLine extracts content_block_delta text cleanly', () => {
  assert.equal(
    parseAnthropicSseDataLine(
      '{"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"Kök analizi"}}'
    ),
    'Kök analizi'
  );
  assert.equal(parseAnthropicSseDataLine('{"type":"message_stop"}'), '');
  assert.equal(parseAnthropicSseDataLine('{bad json'), '');
});
