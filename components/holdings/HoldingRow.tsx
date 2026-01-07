import type { Holding } from "@/lib/types";

export default function HoldingRow({
  holding,
}: {
  holding: Holding;
}) {
  const gain = holding.gainLoss;

  return (
    <>
      <div className="hidden md:grid grid-cols-[2.2fr_repeat(10,1fr)] gap-3 px-6 py-3 text-sm items-center border-t hover:bg-gray-50 transition">

        <div className="font-medium text-gray-900 truncate">
          {holding.name}
        </div>

        <div className="text-right text-gray-700">
          ₹{holding.buyPrice.toFixed(0)}
        </div>

        <div className="text-right text-gray-700">
          {holding.qty}
        </div>

        <div className="text-right text-gray-700">
          ₹{holding.investment.toLocaleString("en-IN")}
        </div>

        <div className="text-right text-gray-600">
          {holding.portfolioPercent.toFixed(2)}%
        </div>

        <div className="text-center text-xs text-gray-500">
          {holding.bseCode}
        </div>

        <div className="text-right text-gray-700">
          ₹{holding.cmp.toFixed(2)}
        </div>

        <div className="text-right text-gray-700">
          ₹{holding.presentValue.toLocaleString("en-IN")}
        </div>

        <div
          className={`text-right font-semibold ${
            gain >= 0 ? "text-green-600" : "text-red-500"
          }`}
        >
          ₹{gain.toLocaleString("en-IN")}
        </div>

        <div className="text-right text-gray-600">
          {holding.pe != null ? holding.pe.toFixed(1) : "—"}
        </div>

        <div className="text-right text-gray-600">
          {holding.earnings != null ? holding.earnings.toFixed(1) : "—"}
        </div>
      </div>

      <div className="md:hidden border-t px-5 py-4 space-y-2">

        <div className="flex justify-between items-center">
          <p className="font-semibold text-gray-900">
            {holding.name}
          </p>

          <p
            className={`font-semibold ${
              gain >= 0 ? "text-green-600" : "text-red-500"
            }`}
          >
            ₹{gain.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-gray-600">

          <div>Buy: ₹{holding.buyPrice.toFixed(0)}</div>
          <div className="text-right">Qty: {holding.qty}</div>

          <div>Invested: ₹{holding.investment.toLocaleString("en-IN")}</div>
          <div className="text-right">
            Value: ₹{holding.presentValue.toLocaleString("en-IN")}
          </div>

          <div>CMP: ₹{holding.cmp.toFixed(2)}</div>
          <div className="text-right">
            P/L %: {holding.portfolioPercent.toFixed(2)}%
          </div>

        </div>
      </div>
    </>
  );
}
