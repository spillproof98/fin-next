import { NextRequest, NextResponse } from 'next/server'

export function middleware(req: NextRequest) {
  const token = req.cookies.get('fin-next-auth')
  const isLogin = req.nextUrl.pathname.startsWith('/login')

  if (!token && !isLogin) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  if (token && isLogin) {
    return NextResponse.redirect(new URL('/dashboard', req.url))
  }
}

export const config = {
  matcher: ['/dashboard/:path*', '/login'],
}
