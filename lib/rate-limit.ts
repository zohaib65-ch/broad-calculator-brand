/**
 * Simple fixed-window, in-memory rate limiter.
 *
 * Note: memory is per server instance. On serverless platforms (e.g. Vercel)
 * each instance has its own counter, so this is a light deterrent, not a hard
 * guarantee. Swap in a shared store (e.g. Redis) if stronger limits are needed.
 */
interface Bucket {
  count: number;
  resetAt: number;
}

export interface RateLimiter {
  check: (key: string, now?: number) => { allowed: boolean; retryAfterMs: number };
}

export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }): RateLimiter {
  const buckets = new Map<string, Bucket>();

  return {
    check(key, now = Date.now()) {
      // Opportunistic cleanup keeps memory bounded.
      if (buckets.size > 5000) {
        for (const [bucketKey, bucket] of buckets) {
          if (bucket.resetAt <= now) buckets.delete(bucketKey);
        }
      }

      const bucket = buckets.get(key);
      if (!bucket || bucket.resetAt <= now) {
        buckets.set(key, { count: 1, resetAt: now + windowMs });
        return { allowed: true, retryAfterMs: 0 };
      }
      if (bucket.count >= limit) {
        return { allowed: false, retryAfterMs: bucket.resetAt - now };
      }
      bucket.count += 1;
      return { allowed: true, retryAfterMs: 0 };
    },
  };
}
