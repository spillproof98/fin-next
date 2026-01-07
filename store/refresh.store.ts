import { create } from 'zustand'

type RefreshState = {
  tick: number
  refresh: () => void
}

export const useRefreshStore = create<RefreshState>((set) => ({
  tick: 0,
  refresh: () => set((s) => ({ tick: s.tick + 1 })),
}))
