import { NextRequest, NextResponse } from 'next/server'
import { DEFAULT_LOCALE, isValidLocale, appLangToLocale } from '@/i18n/config'

// Paths that should NEVER be locale-prefixed
const EXCLUDED_PREFIXES = [
  '/admin',
  '/api',
  '/_next',
  '/next',
  '/fleet',
  '/images',
  '/posts',
  '/search',
  '/media',
]

const STATIC_FILE_REGEX = /\.[a-zA-Z0-9]+$/

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl
  const host = request.headers.get('host') || ''

  // Redirect www.vslrentcar.com -> vslrentcar.com (301)
  if (host.toLowerCase().startsWith('www.')) {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.host = host.replace(/^www\./i, '')
    redirectUrl.protocol = 'https:'
    return NextResponse.redirect(redirectUrl, 301)
  }

  // Redirect legacy Cyrillic car slug /cars/мерседес-с350 -> /cars/mercedes-benz-c350 (301)
  let decodedPathname = pathname
  try {
    decodedPathname = decodeURIComponent(pathname)
  } catch {}
  if (decodedPathname.includes('/cars/мерседес-с350')) {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.pathname = decodedPathname.replace('/cars/мерседес-с350', '/cars/mercedes-benz-c350')
    return NextResponse.redirect(redirectUrl, 301)
  }

  // Skip static assets, sitemaps, robots, favicon, admin, api, etc.
  if (
    EXCLUDED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)) ||
    STATIC_FILE_REGEX.test(pathname) ||
    pathname.startsWith('/pages-sitemap.xml') ||
    pathname.startsWith('/posts-sitemap.xml')
  ) {
    return NextResponse.next()
  }

  const segments = pathname.split('/')
  const firstSegment = segments[1]?.toLowerCase()

  // Legacy /ua/... -> 301 redirect to /uk/...
  if (firstSegment === 'ua') {
    const rest = segments.slice(2).join('/')
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.pathname = `/uk${rest ? `/${rest}` : ''}`
    return NextResponse.redirect(redirectUrl, 301)
  }

  // Already has a valid locale prefix: pass x-locale header to RootLayout
  if (isValidLocale(firstSegment)) {
    const requestHeaders = new Headers(request.headers)
    requestHeaders.set('x-locale', firstSegment)
    requestHeaders.set('x-pathname', pathname)
    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    })
  }

  // No locale prefix (e.g., '/', '/tbilisi', '/batumi', '/faq', etc.)
  // Support legacy ?lang=ru or ?l=ru query param for smooth transition
  const queryLang = searchParams.get('lang') || searchParams.get('l')
  const targetLocale = queryLang ? appLangToLocale(queryLang.toLowerCase()) : DEFAULT_LOCALE

  const redirectUrl = request.nextUrl.clone()
  redirectUrl.pathname = pathname === '/' ? `/${targetLocale}` : `/${targetLocale}${pathname}`
  if (queryLang) {
    redirectUrl.searchParams.delete('lang')
    redirectUrl.searchParams.delete('l')
  }

  // Permanent 308/301 redirect for SEO consolidation
  return NextResponse.redirect(redirectUrl, 301)
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
