export type RawHolding = {
  name: string
  symbol: string 
  sector: string
  buyPrice: number
  qty: number
  bseCode: string
}

export type Holding = RawHolding & {
  cmp: number
  investment: number
  presentValue: number
  gainLoss: number
  portfolioPercent: number
  pe?: number | null
  earnings?: number | null
}

export type GoogleMetrics = {
  pe: number | null
  earnings: number | null
}

export type PortfolioApiResponse = {
  holdings: Holding[]
  totalInvestment: number
  updatedAt: number
}
