'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import LoginCard from '@/components/auth/LoginCard'

export default function LoginPage() {
  const [phone, setPhone] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async () => {
  setError('')

  if (!name.trim()) {
    setError('Enter your name')
    return
  }

  if (!/^\d{10}$/.test(phone)) {
    setError('Enter valid 10 digit mobile number')
    return
  }

  setLoading(true)

  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone }),
  })

  if (!res.ok) {
    const err = await res.json()
    setError(err.error || 'Login failed')
    setLoading(false)
    return
  }

  localStorage.setItem('fin-user', JSON.stringify({ name, phone }))

  setLoading(false)
  router.replace('/dashboard')
}


  return (
    <div className="min-h-screen bg-black/40 flex items-center justify-center">
      <LoginCard
        name={name}
        setName={setName}
        phone={phone}
        setPhone={setPhone}
        error={error}
        onSubmit={handleLogin}
        loading={loading}
      />
    </div>
  )
}
