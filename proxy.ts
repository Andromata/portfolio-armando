import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Skip API, Next internals, files with an extension and generated OG images
  // (they live under /[locale]/ and must not be redirected).
  matcher: '/((?!api|trpc|_next|_vercel|.*opengraph-image|.*\\..*).*)'
}
