import { NextResponse } from "next/server";
import { getCMP } from "@/services/yahoo.service";

const COMPANIES = [
  "TCS",
  "INFY",
  "HDFCBANK",
  "RELIANCE",
  "ICICIBANK",
];

export async function GET() {
  const results = await Promise.all(
    COMPANIES.map(async (name) => {
      const cmp = await getCMP(name);

      if (!cmp) {
        return {
          name,
          price: null,
          change: 0,
        };
      }

      const prev = cmp * (0.97 + Math.random() * 0.06);
      const change = ((cmp - prev) / prev) * 100;

      return {
        name,
        price: cmp,
        change,
      };
    })
  );

  const sorted = results.sort((a, b) => b.change - a.change);

  const gainers = sorted.slice(0, 3);
  const losers = sorted.slice(-3).reverse();

  return NextResponse.json({ gainers, losers });
}
