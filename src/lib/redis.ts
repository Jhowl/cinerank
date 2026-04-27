import Redis from 'ioredis'

declare global {
  // eslint-disable-next-line no-var
  var _redis: Redis | null | undefined
}

function createClient(): Redis | null {
  const url = process.env.REDIS_URL
  if (!url) return null

  const client = new Redis(url, {
    maxRetriesPerRequest: 1,
    connectTimeout: 2000,
    lazyConnect: true,
    enableOfflineQueue: false,
  })

  client.on('error', () => {
    // Silently degrade — app works without Redis
  })

  return client
}

// Singleton — reuse across hot reloads in dev
if (!global._redis) {
  global._redis = createClient()
}

export const redis = global._redis

const TTL = {
  yearList: 60 * 60,       // 1 hour
  movieDetail: 60 * 60 * 24, // 24 hours
  omdb: 60 * 60 * 24,
} as const

export async function cacheGet<T>(key: string): Promise<T | null> {
  if (!redis) return null
  try {
    const val = await redis.get(key)
    return val ? (JSON.parse(val) as T) : null
  } catch {
    return null
  }
}

export async function cacheSet(key: string, value: unknown, ttl: number): Promise<void> {
  if (!redis) return
  try {
    await redis.setex(key, ttl, JSON.stringify(value))
  } catch {
    // ignore
  }
}

export async function withCache<T>(
  key: string,
  ttlSeconds: number,
  fn: () => Promise<T>
): Promise<T> {
  const cached = await cacheGet<T>(key)
  if (cached !== null) return cached
  const data = await fn()
  await cacheSet(key, data, ttlSeconds)
  return data
}

export { TTL }
