import { NextResponse } from 'next/server'
import { fetchYahooCMP } from '@/lib/yahoo'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const symbol = searchParams.get('symbol')

  if (!symbol) {
    return NextResponse.json({ error: 'Symbol required' }, { status: 400 })
  }

  const cmp = await fetchYahooCMP(symbol)
  return NextResponse.json({ cmp })
}
