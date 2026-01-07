import { fetchGoogleMetrics } from "@/lib/google";
import { getCache, setCache } from "./cache.service";
import type { GoogleMetrics } from "@/lib/types";

const TTL = 30_000;

export async function getGoogleMetrics(
  bseCode: string
): Promise<GoogleMetrics> {
  const googleSymbol = `BOM:${bseCode}`;
  const cacheKey = `google:${googleSymbol}`;

  const cached = getCache<GoogleMetrics>(cacheKey);
  if (cached) return cached;

  const data = await fetchGoogleMetrics(googleSymbol);

  setCache(cacheKey, data, TTL);

  return data;
}
