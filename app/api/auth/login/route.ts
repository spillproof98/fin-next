import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { phone } = await req.json()

  if (!phone || !/^\d{10}$/.test(phone)) {
    return NextResponse.json(
      { error: 'Invalid phone number' },
      { status: 400 }
    )
  }

  const res = NextResponse.json({ success: true })

  res.cookies.set({
    name: 'fin-next-auth',
    value: phone,
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
  })

  return res
}
