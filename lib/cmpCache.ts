const cache = new Map<string, { price: number; time: number }>()
const TTL = 60_000 // 1 minute

export function getCachedCMP(symbol: string) {
  const item = cache.get(symbol)
  if (!item) return null
  if (Date.now() - item.time > TTL) {
    cache.delete(symbol)
    return null
  }
  return item.price
}

export function setCachedCMP(symbol: string, price: number) {
  cache.set(symbol, { price, time: Date.now() })
}
