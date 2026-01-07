import PortfolioStats from "./PortfolioStats";
import PortfolioDonut from "./PortfolioDonut";
import type { Holding } from "@/lib/types";
import { formatINR } from "@/lib/format";

export default function PortfolioSummary({
  holdings,
}: {
  holdings: Holding[];
}) {
  const totalValue = holdings.reduce((sum, h) => sum + h.presentValue, 0);
  const totalInvestment = holdings.reduce((sum, h) => sum + h.investment, 0);

  const gain = totalValue - totalInvestment;
  const gainPercent =
    totalInvestment > 0 ? (gain / totalInvestment) * 100 : 0;

  return (
    <div className="relative bg-gradient-to-br from-[#F1EDFF] to-[#D7CBFF] rounded-3xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center overflow-visible">

      <div className="z-10">
        <h2 className="text-sm text-gray-600 mb-1">
          Portfolio Value
        </h2>

        <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
          {formatINR(totalValue)}
        </div>

        <div
          className={`text-sm font-medium mb-5 ${
            gain >= 0 ? "text-green-600" : "text-red-500"
          }`}
        >
          {gain >= 0 ? "+" : ""}
          {formatINR(gain)} ({gainPercent.toFixed(2)}%)
        </div>

        <PortfolioStats investment={totalInvestment} gain={gain} />
      </div>

      <div className="relative w-full h-[180px] md:h-[200px] flex items-center justify-center z-10">
        <PortfolioDonut holdings={holdings} />
      </div>

      <div className="absolute -top-10 -right-10 w-72 h-72 bg-white/40 rounded-full blur-3xl"></div>
    </div>
  );
}
