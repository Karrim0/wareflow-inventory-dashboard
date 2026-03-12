import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Pages that don't require authentication
const publicPages = [
  '/auth/login',
  '/auth/register',
  '/auth/forgot-password',
  '/demo',
  '/api/v1/auth/login',
  '/api/v1/auth/register',
]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if the page is public
  const isPublic = publicPages.some(page => pathname.startsWith(page))

  if (isPublic) {
    return NextResponse.next()
  }

  // Check for access token in cookies
  const accessToken = request.cookies.get('accessToken')?.value

  // If no token and not a public page, redirect to login
  if (!accessToken && !isPublic) {
    // Only redirect for page routes, not API routes
    if (!pathname.startsWith('/api')) {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
