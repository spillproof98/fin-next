'use client'

import { useState } from 'react'
import SectorSummary from './SectorSummary'
import HoldingRow from './HoldingRow'
import type { Holding } from '@/lib/types'

export default function SectorGroup({
  sector,
  holdings,
}: {
  sector: string
  holdings: Holding[]
}) {
  const [open, setOpen] = useState(true)

  return (
    <div className="border-b last:border-b-0">

      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left focus:outline-none"
      >
        <SectorSummary
          sector={sector}
          holdings={holdings}
          open={open}
        />
      </button>

      {open && (
        <div>
          {holdings.map((h) => (
            <HoldingRow
              key={`${h.name}-${h.bseCode}`}
              holding={h}
            />
          ))}
        </div>
      )}
    </div>
  )
}
