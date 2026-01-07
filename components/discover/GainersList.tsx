'use client'

import { useEffect, useState } from 'react'

type Item = {
  name: string
  price: number | null
  change: number
}

export default function GainersList() {
  const [list, setList] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    try {
      const res = await fetch('/api/market/movers', { cache: 'no-store' })
      const data = await res.json()
      setList(data.gainers || [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    const id = setInterval(load, 15000)
    return () => clearInterval(id)
  }, [])

  if (loading)
    return (
      <div className="text-sm text-gray-400 text-center py-6">
        Loading market data…
      </div>
    )

  return (
    <div className="space-y-3">
      {list.map((s) => (
        <div
          key={s.name}
          className="flex items-center justify-between
            bg-gray-50 hover:bg-gray-100 transition
            rounded-xl px-4 py-3"
        >
          <div>
            <p className="font-medium text-gray-900">
              {s.name}
            </p>
            <p className="text-xs text-gray-500">
              ₹ {s.price?.toFixed(2) ?? '--'}
            </p>
          </div>

          <div className="flex items-center gap-1 text-green-600 font-semibold">
            ▲ {s.change.toFixed(2)}%
          </div>
        </div>
      ))}
    </div>
  )
}
