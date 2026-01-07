import yahooFinance from "yahoo-finance2"

const yahoo = yahooFinance

const cache = new Map<string, { price: number; time: number }>()
const TTL = 60_000

function getCached(symbol: string) {
  const item = cache.get(symbol)
  if (!item) return null
  if (Date.now() - item.time > TTL) {
    cache.delete(symbol)
    return null
  }
  return item.price
}

function setCached(symbol: string, price: number) {
  cache.set(symbol, { price, time: Date.now() })
}

export async function fetchYahooCMP(
  symbol: string
): Promise<number | null> {

  const cached = getCached(symbol)
  if (cached !== null) return cached

  try {
    const quote = await yahoo.quote(symbol)

    if (typeof quote?.regularMarketPrice === "number") {
      setCached(symbol, quote.regularMarketPrice)
      return quote.regularMarketPrice
    }

    return null
  } catch (err: any) {
    if (String(err?.message).includes("Too Many Requests")) {
      console.warn("Yahoo rate limit hit for:", symbol)
    } else {
      console.error("Yahoo error:", err)
    }
    return null
  }
}
