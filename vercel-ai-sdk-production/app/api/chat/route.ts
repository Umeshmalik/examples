import { openai } from '@ai-sdk/openai';
import {
  streamText,
  convertToModelMessages,
  tool,
  stepCountIs,
  type UIMessage,
} from 'ai';
import { z } from 'zod';
import { ratelimit } from '@/lib/ratelimit';
import { fetchWeather } from '@/lib/weather';

// Default to the Node runtime. Only move to 'edge' when you've *measured* a
// cold-start win for this specific route — Edge fights you the moment you need
// a DB client or a long generation.
export const runtime = 'nodejs';
export const maxDuration = 30;

export async function POST(req: Request) {
  // 1. Rate limit BEFORE calling the model, keyed on user id (IP fallback).
  const userId = req.headers.get('x-user-id') ?? 'anonymous';
  const { success } = await ratelimit.limit(userId);
  if (!success) {
    return new Response('Rate limit exceeded. Slow down.', { status: 429 });
  }

  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: openai('gpt-5.6'),
    messages: convertToModelMessages(messages),

    // 2. Propagate the abort. Without this, client "stop" is cosmetic and the
    //    provider keeps generating (and billing) in the background.
    abortSignal: req.signal,

    tools: {
      getWeather: tool({
        description: 'Get the current weather for a city.',
        inputSchema: z.object({
          city: z.string().describe('City name, e.g. "Berlin"'),
        }),
        execute: async ({ city }) => fetchWeather(city),
      }),
    },

    // 3. Bound the tool-calling loop. An uncapped loop is an uncapped bill.
    stopWhen: stepCountIs(5),

    // 4. Attribute cost per request. Log usage per user/feature.
    onFinish: ({ usage }) => {
      console.log('[chat] usage', { userId, usage });
    },
  });

  // 5. Log the real error server-side; return a safe, actionable message.
  return result.toUIMessageStreamResponse({
    onError: (error) => {
      console.error('[chat] stream error', error);
      return 'The model is temporarily unavailable. Please retry.';
    },
  });
}
