import type { Holding } from '@/lib/types'
import { formatINR } from '@/lib/format'

export default function SectorSummary({
  sector,
  holdings,
  open,
}: {
  sector: string
  holdings: Holding[]
  open: boolean
}) {
  const investment = holdings.reduce((s, h) => s + h.investment, 0)
  const value = holdings.reduce((s, h) => s + h.presentValue, 0)
  const gain = value - investment

  return (
    <div
      className="
        flex items-center justify-between
        px-6 py-4
        bg-gray-50 hover:bg-gray-100 transition
        border-t
      "
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        <span
          className="
            text-xs text-gray-500
            transition-transform
          "
          style={{ transform: open ? 'rotate(0deg)' : 'rotate(-90deg)' }}
        >
          ▼
        </span>

        <div>
          <p className="font-semibold text-gray-900 leading-tight">
            {sector}
          </p>
          <p className="text-xs text-gray-500">
            {holdings.length} stocks
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="text-right">
        <p className="text-sm font-semibold text-gray-900">
          {formatINR(value)}
        </p>

        <p
          className={`text-xs ${
            gain >= 0 ? 'text-green-600' : 'text-red-500'
          }`}
        >
          {gain >= 0 ? '+' : ''}
          {formatINR(gain)}
        </p>
      </div>
    </div>
  )
}
