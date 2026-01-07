import type { RawHolding, Holding } from "@/lib/types";

export function calculateHolding(
  h: RawHolding & {
    cmp: number;
    pe?: number | null;
    earnings?: number | null;
  }
): Holding {
  const investment = h.buyPrice * h.qty;
  const presentValue = h.cmp * h.qty;
  const gainLoss = presentValue - investment;

  return {
    ...h,
    investment,
    presentValue,
    gainLoss,
    portfolioPercent: 0,
  };
}

export function calculatePortfolioPercent(
  h: Holding,
  totalInvestment: number
) {
  if (totalInvestment === 0) return 0;
  return (h.investment / totalInvestment) * 100;
}
