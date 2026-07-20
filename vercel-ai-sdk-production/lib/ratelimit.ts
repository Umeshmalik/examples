import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

// 20 requests / minute / user, sliding window.
// If Upstash env vars are absent (local dev), fall back to a no-op limiter so
// the demo runs out of the box. In production, always configure the real one.
const hasUpstash =
  !!process.env.UPSTASH_REDIS_REST_URL &&
  !!process.env.UPSTASH_REDIS_REST_TOKEN;

export const ratelimit = hasUpstash
  ? new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(20, '1 m'),
      analytics: true,
      prefix: 'chat',
    })
  : { limit: async (_id: string) => ({ success: true }) };
