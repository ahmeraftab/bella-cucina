import { convertToModelMessages, streamText, type UIMessage } from 'ai';
import { google } from '@ai-sdk/google';
import type { NextRequest } from 'next/server';
import { buildSystemPrompt } from '@/lib/rag';
import {
  MAX_ASSISTANT_CHARS,
  MAX_BODY_BYTES,
  MAX_MESSAGES,
  MAX_MESSAGE_CHARS,
  MAX_OUTPUT_TOKENS,
  clientKey,
  isSameOrigin,
  jsonError,
  softRateLimit,
} from '@/lib/chat-guard';

export const maxDuration = 30;

/** Keep only text from user/assistant turns, cap their length and count, and rebuild clean messages. */
function sanitize(raw: unknown): UIMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const out: UIMessage[] = [];
  for (const item of raw.slice(-MAX_MESSAGES)) {
    const m = item as { role?: unknown; parts?: unknown };
    if (m?.role !== 'user' && m?.role !== 'assistant') continue;
    if (!Array.isArray(m.parts)) continue;
    const text = m.parts
      .filter((p): p is { type: 'text'; text: string } => (p as { type?: unknown })?.type === 'text' && typeof (p as { text?: unknown }).text === 'string')
      .map((p) => p.text)
      .join('')
      .trim();
    if (!text) continue;
    const limit = m.role === 'user' ? MAX_MESSAGE_CHARS : MAX_ASSISTANT_CHARS;
    if (m.role === 'user' && text.length > MAX_MESSAGE_CHARS) return null;
    out.push({
      id: `m${out.length}`,
      role: m.role,
      parts: [{ type: 'text', text: text.slice(0, limit) }],
    });
  }
  return out.length && out[out.length - 1].role === 'user' ? out : null;
}

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) return jsonError('Requests must come from this site.', 403);

  const wait = softRateLimit(clientKey(req));
  if (wait > 0) {
    return jsonError('Too many messages. Please wait a minute and try again.', 429, {
      'Retry-After': String(wait),
    });
  }

  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY && !process.env.GEMINI_API_KEY) {
    return jsonError('The concierge is not available right now.', 503);
  }

  if (Number(req.headers.get('content-length') ?? 0) > MAX_BODY_BYTES) {
    return jsonError('That message is too large.', 413);
  }

  let messages: UIMessage[] | null;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY_BYTES) return jsonError('That message is too large.', 413);
    messages = sanitize(JSON.parse(text).messages);
  } catch {
    return jsonError('Invalid request body', 400);
  }
  if (!messages) {
    return jsonError(`Please send a message of up to ${MAX_MESSAGE_CHARS} characters.`, 400);
  }

  try {
    const userText = messages.findLast((m) => m.role === 'user')?.parts
      .map((p) => (p.type === 'text' ? p.text : ''))
      .join('') ?? '';

    const systemPrompt = await buildSystemPrompt(userText);

    const result = streamText({
      model: google('gemini-2.5-flash'),
      system: systemPrompt,
      messages: await convertToModelMessages(messages),
      maxOutputTokens: MAX_OUTPUT_TOKENS,
      providerOptions: {
        google: { thinkingConfig: { thinkingBudget: 0 } },
      },
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    const msg = error instanceof Error ? error.message.toLowerCase() : '';
    if (msg.includes('429') || msg.includes('quota') || msg.includes('rate limit')) {
      return jsonError('Rate limit reached. Please wait a moment and try again.', 429, { 'Retry-After': '30' });
    }
    console.error('chat route failed');
    return jsonError('Something went wrong. Please try again.', 500);
  }
}
