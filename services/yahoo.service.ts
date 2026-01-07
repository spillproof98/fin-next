import { fetchYahooCMP } from "@/lib/yahoo";
import { getCache, setCache } from "./cache.service";

const TTL = 15_000;

export async function getCMP(
  companyName: string
): Promise<number | null> {
  const cacheKey = `yahoo:${companyName.toLowerCase()}`;

  const cached = getCache<number>(cacheKey);
  if (cached !== null) return cached;

  const cmp = await fetchYahooCMP(companyName);

  if (typeof cmp === "number") {
    setCache(cacheKey, cmp, TTL);
    return cmp;
  }

  return null;
}
