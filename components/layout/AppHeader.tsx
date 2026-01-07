'use client'

import Image from 'next/image'
import { useState } from 'react'
import HeaderActions from './HeaderActions'
import WalletPopup from './WalletPopup'
import ProfilePopup from './ProfilePopup'
import { useWalletStore } from '@/store/wallet.store'

export default function AppHeader() {
  const { balance } = useWalletStore()
  const [walletOpen, setWalletOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <>
      <header className="bg-white shadow sticky top-0 z-50 border-b">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Image
            src="/logo/fin-next-logo.svg"
            alt="FinNext"
            width={180}
            height={66}
          />

          <div className="flex items-center gap-4">
            <div className="text-sm">
              Balance:{' '}
              <b>₹{balance.toLocaleString('en-IN')}</b>
            </div>

            <HeaderActions
              onWallet={() => {
                console.log('Wallet clicked')
                setWalletOpen(true)
                setProfileOpen(false)
              }}
              onProfile={() => {
                console.log('Profile clicked')
                setProfileOpen(true)
                setWalletOpen(false)
              }}
            />
          </div>
        </div>
      </header>

      {walletOpen && (
        <WalletPopup open={walletOpen} onClose={() => setWalletOpen(false)} />
      )}
      
      {profileOpen && (
        <ProfilePopup open={profileOpen} onClose={() => setProfileOpen(false)} />
      )}
    </>
  )
}
