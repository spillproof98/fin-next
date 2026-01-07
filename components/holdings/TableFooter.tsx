import { formatINR } from "@/lib/format";

export default function TableFooter({ total }: { total: number }) {
  return (
    <div className="px-6 py-4 text-right font-semibold bg-gray-50 border-t">
      Total Portfolio Value: {formatINR(total)}
    </div>
  );
}
