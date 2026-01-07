export async function fetchPortfolio() {
  const res = await fetch('/api/portfolio', {
    cache: 'no-store',
  })

  if (!res.ok) throw new Error('Portfolio fetch failed')

  return res.json()
}
