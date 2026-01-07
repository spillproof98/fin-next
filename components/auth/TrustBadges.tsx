export default function TrustBadges() {
  return (
    <div className="flex justify-between gap-2 mt-6 text-xs text-gray-600">
      <div className="flex items-center gap-1 bg-gray-50 border rounded-lg px-2 py-1">
        ⚖️ <span>F.I.U. Registered</span>
      </div>

      <div className="flex items-center gap-1 bg-gray-50 border rounded-lg px-2 py-1">
        🛡️ <span>Insured Funds</span>
      </div>

      <div className="flex items-center gap-1 bg-gray-50 border rounded-lg px-2 py-1">
        ⭐ <span>30L+ Users</span>
      </div>
    </div>
  )
}
