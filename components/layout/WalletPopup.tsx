'use client'

import { useState } from 'react'
import { CreditCard, Banknote } from 'lucide-react'
import Modal from '@/components/ui/Modal'
import { useWalletStore } from '@/store/wallet.store'

export default function WalletPopup({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { balance, deposit } = useWalletStore()
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)

  const handleDeposit = async () => {
    const value = Number(amount)
    if (!value || value <= 0) return

    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    deposit(value)
    setAmount('')
    setLoading(false)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose}>
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
          <Banknote className="w-10 h-10 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-1">
          Wallet Balance
        </h3>
        <p className="text-purple-600 text-3xl font-black tracking-tight">
          ₹{balance.toLocaleString('en-IN')}
        </p>
      </div>

      <div className="space-y-4">
        <div className="
          relative group
          bg-gradient-to-r from-gray-50 to-gray-100
          border-2 border-dashed border-purple-200/50
          rounded-2xl p-4 text-center hover:border-purple-300/70
          transition-all duration-200 hover:shadow-md
        ">
          <CreditCard className="w-8 h-8 text-purple-500 mx-auto mb-2" />
          <p className="text-sm text-gray-600">
            Add Money via UPI/Card
          </p>
        </div>

        <div className="relative">
          <input
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="
              w-full bg-white/50 backdrop-blur-sm
              border-2 border-gray-200 rounded-2xl px-5 py-4
              text-2xl font-bold text-gray-900 text-right
              focus:outline-none focus:ring-4 focus:ring-purple-500/20
              focus:border-purple-500 placeholder-gray-400
              transition-all duration-200
            "
            disabled={loading}
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-500">
            INR
          </div>
        </div>

        <button
          onClick={handleDeposit}
          disabled={!amount || loading}
          className="
            w-full bg-gradient-to-r from-purple-600 to-indigo-600
            text-white rounded-2xl py-5 px-6 font-bold text-lg
            shadow-xl hover:shadow-2xl hover:from-purple-700 hover:to-indigo-700
            active:scale-95 transition-all duration-200
            disabled:from-gray-400 disabled:to-gray-500 disabled:shadow-none
            disabled:cursor-not-allowed flex items-center justify-center gap-2
          "
        >
          {loading ? (
            <>
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Processing...
            </>
          ) : (
            'Add Money'
          )}
        </button>

        <p className="text-xs text-gray-500 text-center">
          Demo wallet • No real payments processed
        </p>
      </div>
    </Modal>
  )
}
