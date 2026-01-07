"use client";

import { useEffect, useState } from "react";
import PortfolioSummary from "@/components/portfolio/PortfolioSummary";
import HoldingsTable from "@/components/holdings/HoldingsTable";
import DiscoverPanel from "@/components/discover/DiscoverPanel";
import { useRefreshStore } from "@/store/refresh.store";
import type { PortfolioApiResponse } from "@/lib/types";

export default function DashboardPage() {
  const { tick, refresh } = useRefreshStore();

  const [data, setData] = useState<PortfolioApiResponse | null>(null);

  useEffect(() => {
    const load = async () => {
      const res = await fetch("/api/portfolio", {
        cache: "no-store",
      });

      const json: PortfolioApiResponse = await res.json();
      setData(json);
    };

    load();
  }, [tick]);

  useEffect(() => {
    const id = setInterval(refresh, 15000);
    return () => clearInterval(id);
  }, [refresh]);

  if (!data) return <div>Loading portfolio…</div>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-visible">
      {" "}
      {/* ← Add overflow-visible */}
      <div className="lg:col-span-8 space-y-6">
        <PortfolioSummary holdings={data.holdings} />
        <HoldingsTable holdings={data.holdings} />
      </div>
      <div className="lg:col-span-4">
        <DiscoverPanel />
      </div>
    </div>
  );
}
