# vercel-ai-sdk-production

Runnable companion to **[Vercel AI SDK in Production](https://umesh-malik.com/blog/vercel-ai-sdk-production-guide)** — the production layer every tutorial skips: streaming, tool-calling with a step cap, aborting a generation (so you stop paying), error/retry UX, rate limiting, and per-request cost logging.

Targets **AI SDK 5** on **Next.js 15** (App Router).

## What's inside

| File | Production pattern it demonstrates |
|---|---|
| `app/api/chat/route.ts` | `abortSignal: req.signal`, `stopWhen: stepCountIs(5)`, `onFinish` usage logging, `onError` mapping, a `429` rate-limit gate |
| `app/page.tsx` | `useChat` with `stop`, `status`, `error`, `regenerate`; renders message `parts` |
| `lib/ratelimit.ts` | Per-user Upstash sliding-window limiter |
| `lib/weather.ts` | A stub tool `execute` so the demo runs with no third-party API |

## Run it

```bash
pnpm install
cp .env.example .env.local   # add OPENAI_API_KEY (and Upstash vars, optional)
pnpm dev
```

Open http://localhost:3000. Without Upstash env vars the limiter no-ops so you can try it immediately; add them to see real `429`s.

## The five things this exists to show

1. **Stop actually stops.** Click *Stop* mid-stream — the provider call is cancelled server-side via `req.signal`, not just hidden in the UI.
2. **Tool loops terminate.** `stopWhen: stepCountIs(5)` bounds multi-step tool calling.
3. **Failures are visible.** Kill your network and you get a retry button, not a frozen cursor.
4. **The route is gated.** A per-user rate limit returns `429` before any model call.
5. **Cost is attributable.** `onFinish` logs `usage` per request so you know who and what drove the bill.
