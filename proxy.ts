// proxy.ts
import createMiddleware from 'next-intl/middleware'
import { auth } from '@/auth'
import { routing } from '@/i18n/routing'
import { NextResponse, type NextRequest } from 'next/server'

const intlMiddleware = createMiddleware(routing)

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const intlResponse = intlMiddleware(request)
  if (intlResponse) return intlResponse

  const pathnameWithoutLocale = pathname.replace(/^\/(ar|en)/, '')

  if (pathnameWithoutLocale.startsWith('/dashboard')) {
    const session = await auth()
    const role = (session?.user as { role?: string } | undefined)?.role

    if (!session?.user) {
      const locale = pathname.split('/')[1] || routing.defaultLocale
      return NextResponse.redirect(
        new URL(`/${locale}/login`, request.url)
      )
    }
    if (role !== 'ADMIN') {
      const locale = pathname.split('/')[1] || routing.defaultLocale
      return NextResponse.redirect(new URL(`/${locale}`, request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}