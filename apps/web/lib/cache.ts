// Cache layer with in-memory store + Redis-ready interface
// Drop-in replace with Redis by uncommenting the Redis block

interface CacheEntry {
  data: unknown;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry>();

export async function getCached<T>(key: string): Promise<T | null> {
  const entry = cache.get(key);
  if (!entry) return null;
  if (entry.expiresAt < Date.now()) {
    cache.delete(key);
    return null;
  }
  return entry.data as T;
}

export async function setCache(key: string, data: unknown, ttlSeconds: number = 3600): Promise<void> {
  cache.set(key, {
    data,
    expiresAt: Date.now() + ttlSeconds * 1000,
  });
  
  // Auto-evict oldest entries when cache grows beyond 1000 items
  if (cache.size > 1000) {
    const oldest = [...cache.entries()]
      .sort(([, a], [, b]) => a.expiresAt - b.expiresAt)
      .slice(0, 100);
    oldest.forEach(([k]) => cache.delete(k));
  }
}

export async function invalidateCache(pattern: string): Promise<void> {
  for (const key of cache.keys()) {
    if (key.includes(pattern)) cache.delete(key);
  }
}

// Redis-ready implementation (swap when Redis is available):
// import { Redis } from '@upstash/redis';
// const redis = new Redis({ url: process.env.REDIS_URL!, token: process.env.REDIS_TOKEN! });
// export const getCached = async <T>(key: string) => redis.get<T>(key);
// export const setCache = async (key: string, data: unknown, ttl: number) => redis.setex(key, ttl, data);
// export const invalidateCache = async (pattern: string) => { const keys = await redis.keys(pattern); if (keys.length) await redis.del(...keys); };
