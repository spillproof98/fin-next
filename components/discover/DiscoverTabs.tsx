'use client'

import { useState } from 'react'
import GainersList from './GainersList'
import LosersList from './LosersList'

export default function DiscoverTabs() {
  const [tab, setTab] = useState<'gainers' | 'losers'>('gainers')

  return (
    <div>
      {/* Tabs */}
      <div className="flex bg-gray-100 rounded-xl p-1 mb-5">
        <button
          onClick={() => setTab('gainers')}
          className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition
            ${
              tab === 'gainers'
                ? 'bg-white shadow text-green-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
        >
          Gainers
        </button>

        <button
          onClick={() => setTab('losers')}
          className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition
            ${
              tab === 'losers'
                ? 'bg-white shadow text-red-500'
                : 'text-gray-500 hover:text-gray-700'
            }`}
        >
          Losers
        </button>
      </div>

      {tab === 'gainers' ? <GainersList /> : <LosersList />}
    </div>
  )
}
