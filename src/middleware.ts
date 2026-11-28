import { NextResponse, type NextRequest } from 'next/server'

import { defaultLocale, isLocale } from '@/i18n/config'

// Chinese (the default) is served from the unprefixed URLs the site has always
// used, so `/about` is rewritten internally to `/zh/about`. English is served
// from `/en/...`. A literal `/zh/...` URL is redirected to its canonical form.
// The resolved locale travels on an `x-locale` request header for routes that
// receive no params (not-found.tsx).
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (
    pathname === `/${defaultLocale}` ||
    pathname.startsWith(`/${defaultLocale}/`)
  ) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(defaultLocale.length + 1) || '/'
    return NextResponse.redirect(url, 308)
  }

  const [, first = ''] = pathname.split('/')
  const requestHeaders = new Headers(request.headers)

  if (isLocale(first)) {
    requestHeaders.set('x-locale', first)
    return NextResponse.next({ request: { headers: requestHeaders } })
  }

  requestHeaders.set('x-locale', defaultLocale)
  const url = request.nextUrl.clone()
  url.pathname = `/${defaultLocale}${pathname}`
  return NextResponse.rewrite(url, { request: { headers: requestHeaders } })
}

export const config = {
  // Skip API routes, Next internals, the RSS feed and any file with an extension.
  matcher: ['/((?!api|_next|feed\\.xml|.*\\..*).*)'],
}
