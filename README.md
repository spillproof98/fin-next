# fin-next – Dynamic Portfolio Dashboard

## Tech Stack
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Node.js (API routes)

## Features
- Mobile number login
- Live CMP from Yahoo Finance
- Fundamentals from Google Finance
- Excel-based holdings
- Sector-wise portfolio grouping
- Auto refresh every 15 seconds
- Fully responsive UI

## Setup
```bash
npm install
npm run dev

---

# 📄 `TECHNICAL_DOCUMENT.md`
**(Interview-critical)**

```md
# Technical Overview – fin-next

## Data Source
Holdings originate from an Excel file converted into JSON.
This JSON acts as the single source of truth.

## Market Data
- Yahoo Finance: Current Market Price (CMP)
- Google Finance: P/E ratio and earnings

Both are accessed via server-side scraping.

## Caching
To avoid rate limiting, responses are cached in memory for 15 seconds.

## Calculations
All calculations (investment, present value, gain/loss, portfolio percentage)
are done server-side.

## Performance
- Parallel API calls using Promise.all
- Memoized UI components
- Lightweight client state

## Security
- No API keys exposed
- Scraping happens only on the server
- Auth via HTTP-only cookies
