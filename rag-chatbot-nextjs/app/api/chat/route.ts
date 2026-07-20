import { openai } from '@ai-sdk/openai';
import { streamText, convertToModelMessages, type UIMessage } from 'ai';
import { retrieve } from '@/lib/retrieve';

export const runtime = 'nodejs';
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const last = messages.at(-1);
  const question = last?.parts.find((p) => p.type === 'text')?.text ?? '';

  const chunks = await retrieve(question);
  const context = chunks
    .map((c, i) => `[${i + 1}] (${c.source})\n${c.content}`)
    .join('\n\n');

  const result = streamText({
    model: openai('gpt-5.6'),
    abortSignal: req.signal,
    system: [
      'You answer using ONLY the context below.',
      'If the context does not contain the answer, say you do not know.',
      'Cite sources inline with their bracket numbers, e.g. [1].',
      '',
      context || '(no relevant context found)',
    ].join('\n'),
    messages: convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse({
    messageMetadata: () => ({ sources: chunks.map((c) => c.source) }),
    onError: (error) => {
      console.error('[chat] stream error', error);
      return 'The assistant is temporarily unavailable. Please retry.';
    },
  });
}
