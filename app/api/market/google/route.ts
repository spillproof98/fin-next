import { NextResponse } from 'next/server'
import { fetchGoogleMetrics } from '@/lib/google'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const symbol = searchParams.get('symbol')

  if (!symbol) {
    return NextResponse.json({ error: 'Symbol required' }, { status: 400 })
  }

  const data = await fetchGoogleMetrics(symbol)
  return NextResponse.json(data)
}
