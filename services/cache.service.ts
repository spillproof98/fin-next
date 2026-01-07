type CacheEntry<T> = {
  value: T
  expiry: number
}

const cache = new Map<string, CacheEntry<unknown>>()

export function getCache<T>(key: string): T | null {
  const entry = cache.get(key)

  if (!entry) return null

  if (Date.now() > entry.expiry) {
    cache.delete(key)
    return null
  }

  return entry.value as T
}

export function setCache<T>(key: string, value: T, ttlMs: number) {
  const entry: CacheEntry<T> = {
    value,
    expiry: Date.now() + ttlMs,
  }

  cache.set(key, entry as CacheEntry<unknown>)
}
