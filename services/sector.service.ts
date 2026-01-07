import type { Holding } from '@/lib/types'

export function groupBySector(
  holdings: Holding[]
): Record<string, Holding[]> {
  return holdings.reduce<Record<string, Holding[]>>(
    (acc, h) => {
      acc[h.sector] = acc[h.sector] || []
      acc[h.sector].push(h)
      return acc
    },
    {}
  )
}

export function sectorTotals(holdings: Holding[]) {
  const investment = holdings.reduce(
    (s, h) => s + h.investment,
    0
  )

  const value = holdings.reduce(
    (s, h) => s + h.presentValue,
    0
  )

  return {
    investment,
    value,
    gain: value - investment,
  }
}
