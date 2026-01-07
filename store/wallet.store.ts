'use client'

import { create } from 'zustand'

type WalletState = {
  balance: number
  investedCash: number
  deposit: (amount: number) => void
  reset: () => void
}

export const useWalletStore = create<WalletState>((set) => ({
  balance: 25000,
  investedCash: 0,

  deposit: (amount) =>
    set((s) => ({
      balance: s.balance + amount,
      investedCash: s.investedCash + amount,
    })),

  reset: () => set({ balance: 0, investedCash: 0 }),
}))
