"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import type { Holding } from "@/lib/types";
import { formatINR } from "@/lib/format";

const COLORS = ["#7C3AED", "#4F46E5", "#06B6D4", "#10B981", "#F59E0B"];

export default function PortfolioDonut({ holdings }: { holdings: Holding[] }) {
  const sectorMap: Record<string, number> = {};

  holdings.forEach((h) => {
    sectorMap[h.sector] = (sectorMap[h.sector] || 0) + h.presentValue;
  });

  const data = Object.entries(sectorMap).map(([name, value]) => ({
    name,
    value,
  }));

  if (!data.length) return null;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          innerRadius="60%"
          outerRadius="80%"
          paddingAngle={3}
          stroke="none"
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip
          formatter={(v) =>
            v ? formatINR(Number(v)) : "—"
          }
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
