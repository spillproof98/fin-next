'use client'

export default function HeaderActions({
  onWallet,
  onProfile,
}: {
  onWallet: () => void
  onProfile: () => void
}) {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={onWallet}
        className="
          relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500/10 to-indigo-500/10
          border border-purple-200/50 backdrop-blur-sm shadow-lg
          flex items-center justify-center text-purple-700 font-bold text-lg
          hover:from-purple-500/20 hover:to-indigo-500/20
          hover:shadow-xl hover:scale-105 active:scale-95
          transition-all duration-200 group
          focus:outline-none focus:ring-4 focus:ring-purple-500/30
          active:ring-4 active:ring-purple-500/50
        "
        title="Wallet"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        ₹
      </button>

      <button
        onClick={onProfile}
        className="
          relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600
          shadow-xl flex items-center justify-center font-bold text-white text-lg
          hover:from-purple-700 hover:to-indigo-700 hover:shadow-2xl
          hover:scale-105 active:scale-95 transition-all duration-200
          ring-2 ring-purple-500/30 hover:ring-purple-400/50
          focus:outline-none focus:ring-4 focus:ring-purple-500/50
        "
        title="Profile"
      >
        A
      </button>
    </div>
  )
}
