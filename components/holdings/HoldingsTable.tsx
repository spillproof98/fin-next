"use client";

import { useState } from "react";
import SectorGroup from "./SectorGroup";
import SearchBox from "../discover/SearchBox";
import type { Holding } from "@/lib/types";

export default function HoldingsTable({
  holdings,
}: {
  holdings: Holding[];
}) {
  const [search, setSearch] = useState("");

  const filtered = holdings.filter((h) => {
    const q = search.toLowerCase();
    return (
      h.name.toLowerCase().includes(q) ||
      h.sector.toLowerCase().includes(q) ||
      h.bseCode.toLowerCase().includes(q)
    );
  });

  const grouped = filtered.reduce<Record<string, Holding[]>>((acc, h) => {
    if (!acc[h.sector]) acc[h.sector] = [];
    acc[h.sector].push(h);
    return acc;
  }, {});

  return (
    <div className="bg-white rounded-3xl shadow-md overflow-hidden">

      <div className="px-6 py-5 border-b flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Holdings
        </h3>

        <div className="w-full md:w-64">
          <SearchBox value={search} onChange={setSearch} />
        </div>
      </div>

      <div className="hidden md:grid grid-cols-[2.2fr_repeat(10,1fr)] gap-3 px-6 py-3 text-xs font-semibold text-gray-500 bg-gray-50">
        <div>Stock</div>
        <div className="text-right">Buy</div>
        <div className="text-right">Qty</div>
        <div className="text-right">Invested</div>
        <div className="text-right">%</div>
        <div className="text-center">Exch</div>
        <div className="text-right">CMP</div>
        <div className="text-right">Value</div>
        <div className="text-right">P/L</div>
        <div className="text-right">P/E</div>
        <div className="text-right">EPS</div>
      </div>

      <div>
        {Object.entries(grouped)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([sector, list]) => (
            <SectorGroup
              key={sector}
              sector={sector}
              holdings={list}
            />
          ))}

        {filtered.length === 0 && (
          <div className="px-6 py-12 text-center text-sm text-gray-500">
            No stocks found
          </div>
        )}
      </div>
    </div>
  );
}
