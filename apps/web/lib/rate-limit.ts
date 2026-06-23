// Rate limiting middleware with in-memory fallback
// In production, swap the store for Redis (Upstash/ioredis)

interface RateLimitConfig {
  interval: number;  // ms window
  maxRequests: number;
}

const store = new Map<string, { count: number; resetAt: number }>();

// Clean up expired entries every 60s
setInterval(() => {
  const now = Date.now();
  for (const [key, val] of store) {
    if (val.resetAt < now) store.delete(key);
  }
}, 60000);

export async function checkRateLimit(
  key: string,
  config: RateLimitConfig = { interval: 60000, maxRequests: 30 }
): Promise<{ allowed: boolean; remaining: number; resetAt: number }> {
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || entry.resetAt < now) {
    store.set(key, { count: 1, resetAt: now + config.interval });
    return { allowed: true, remaining: config.maxRequests - 1, resetAt: now + config.interval };
  }

  entry.count++;
  if (entry.count > config.maxRequests) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  }

  return { allowed: true, remaining: config.maxRequests - entry.count, resetAt: entry.resetAt };
}

export function getRateLimitKey(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  const ip = forwarded?.split(',')[0]?.trim() || 'unknown';
  const path = new URL(req.url).pathname;
  return `${ip}:${path}`;
}
