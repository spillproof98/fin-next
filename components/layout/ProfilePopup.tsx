'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { User, Phone, LogOut, Shield } from 'lucide-react'
import Modal from '@/components/ui/Modal'
import { useWalletStore } from '@/store/wallet.store'

type UserData = {
  name: string
  phone: string
}

export default function ProfilePopup({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const router = useRouter()
  const resetWallet = useWalletStore((s) => s.reset)

  const [user] = useState<UserData | null>(() => {
    if (typeof window === 'undefined') return null
    try {
      const raw = localStorage.getItem('fin-user')
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })

  const logout = async () => {
    onClose()
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
    } catch {}

    localStorage.removeItem('fin-user')
    resetWallet()
    router.replace('/login')
  }

  return (
    <Modal open={open} onClose={onClose}>
      <div className="text-center mb-8">
        <div
          className="
            w-24 h-24 bg-gradient-to-br from-purple-500 to-indigo-600
            rounded-3xl flex items-center justify-center mx-auto mb-4
            shadow-2xl border-4 border-white/50
          "
        >
          <User className="w-12 h-12 text-white" />
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mb-1">
          {user?.name ?? 'User'}
        </h3>

        <p className="text-lg text-gray-600 flex items-center justify-center gap-2">
          <Phone className="w-4 h-4" />
          {user?.phone ?? 'No phone'}
        </p>
      </div>

      <div className="space-y-3">
        <div
          className="
            w-full p-4 bg-gradient-to-r from-purple-50 to-indigo-50
            rounded-2xl border border-purple-200 flex items-center gap-3
          "
        >
          <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
            <Shield className="w-5 h-5 text-purple-600" />
          </div>

          <div>
            <p className="font-semibold text-gray-900">Verified Account</p>
            <p className="text-sm text-gray-600">2FA & Security Enabled</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="
            w-full bg-gradient-to-r from-red-500 to-red-600
            text-white rounded-2xl py-4 px-6 font-bold text-lg
            shadow-xl hover:shadow-2xl active:scale-95 transition-all
            flex items-center justify-center gap-3
          "
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </Modal>
  )
}
