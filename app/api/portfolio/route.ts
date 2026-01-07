import { NextResponse } from "next/server"
import holdingsData from "@/constants/holdings.json"
import { getCMP } from "@/services/yahoo.service"
import { getGoogleMetrics } from "@/services/google.service"
import {
  calculateHolding,
  calculatePortfolioPercent,
} from "@/services/calculations.service"
import type { Holding, RawHolding } from "@/lib/types"

export async function GET() {
  const rawHoldings = holdingsData as RawHolding[]

  const enriched: Holding[] = await Promise.all(
    rawHoldings.map(async (h) => {
      const [cmp, google] = await Promise.all([
        getCMP(h.symbol),
        getGoogleMetrics(h.bseCode),
      ])

      return calculateHolding({
        ...h,
        cmp: cmp ?? h.buyPrice,
        pe: google?.pe ?? null,
        earnings: google?.earnings ?? null,
      })
    })
  )

  const totalInvestment = enriched.reduce(
    (sum, h) => sum + h.investment,
    0
  )

  const finalHoldings: Holding[] = enriched.map((h) => ({
    ...h,
    portfolioPercent: calculatePortfolioPercent(h, totalInvestment),
  }))

  return NextResponse.json({
    holdings: finalHoldings,
    totalInvestment,
    updatedAt: Date.now(),
  })
}
