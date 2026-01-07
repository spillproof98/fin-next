import { create } from "zustand";
import type { Holding, PortfolioApiResponse } from "@/lib/types";

type PortfolioState = {
  holdings: Holding[];
  totalInvestment: number;
  updatedAt: number | null;
  loading: boolean;

  fetchPortfolio: () => Promise<void>;
};

export const usePortfolioStore = create<PortfolioState>((set) => ({
  holdings: [],
  totalInvestment: 0,
  updatedAt: null,
  loading: false,

  fetchPortfolio: async () => {
    try {
      set({ loading: true });

      const res = await fetch("/api/portfolio");
      const data: PortfolioApiResponse = await res.json();

      set({
        holdings: data.holdings,
        totalInvestment: data.totalInvestment,
        updatedAt: data.updatedAt,
        loading: false,
      });
    } catch (err) {
      console.error("Portfolio fetch error:", err);
      set({ loading: false });
    }
  },
}));
