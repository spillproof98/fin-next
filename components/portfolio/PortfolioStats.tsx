import { formatINR } from "@/lib/format";

export default function PortfolioStats({
  investment,
  gain,
}: {
  investment: number;
  gain: number;
}) {
  return (
    <div className="grid grid-cols-3 gap-6 text-sm">
      <div>
        <p className="text-gray-500">Invested</p>
        <p className="font-semibold text-gray-900">
          {formatINR(investment)}
        </p>
      </div>

      <div>
        <p className="text-gray-500">Overall P/L</p>
        <p
          className={`font-semibold ${
            gain >= 0 ? "text-green-600" : "text-red-500"
          }`}
        >
          {formatINR(gain)}
        </p>
      </div>

      <div>
        <p className="text-gray-500">Returns %</p>
        <p
          className={`font-semibold ${
            gain >= 0 ? "text-green-600" : "text-red-500"
          }`}
        >
          {investment > 0 ? ((gain / investment) * 100).toFixed(2) : "0.00"}%
        </p>
      </div>
    </div>
  );
}
