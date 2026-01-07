import type { GoogleMetrics } from "@/lib/types";

export async function fetchGoogleMetrics(
  googleSymbol: string
): Promise<GoogleMetrics> {
  try {
    const url = `https://www.google.com/finance/quote/${googleSymbol}`;

    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
      cache: "no-store",
    });

    const html = await res.text();


    const peMatch = html.match(/"PE_RATIO"[^0-9]*([\d.]+)/);
    const earningsMatch = html.match(/"EARNINGS_PER_SHARE"[^0-9]*([\d.]+)/);

    return {
      pe: peMatch ? Number(peMatch[1]) : null,
      earnings: earningsMatch ? Number(earningsMatch[1]) : null,
    };
  } catch (err) {
    console.error("Google scrape error:", err);
    return { pe: null, earnings: null };
  }
}
