import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

export default createMiddleware(routing)

export const config = {
  // Exclude: static files (with extensions), api routes, _next, sitemap.xml,
  // robots.txt and the Open Graph image. These are App Router routes that
  // next-intl must NOT intercept: it would redirect them to /fr/… (404) — the
  // OG image was broken this way until 2026-12-17, so link previews had no image.
  matcher: ['/((?!api|_next|_vercel|sitemap\\.xml|robots\\.txt|opengraph-image|twitter-image|.*\\..*).*)'],
}
