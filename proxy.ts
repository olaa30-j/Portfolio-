// proxy.ts
import createMiddleware from 'next-intl/middleware'
import { auth } from '@/auth'
import { routing } from '@/i18n/routing' // مسار ملف إعدادات next-intl الخاص بك
import { NextResponse, type NextRequest } from 'next/server'

const intlMiddleware = createMiddleware(routing)

export default async function proxy(request: NextRequest) {
  const intlResponse = intlMiddleware(request)
  if (intlResponse) return intlResponse

  const authResponse = await auth(request as any)
  
  if (authResponse) return authResponse

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
}