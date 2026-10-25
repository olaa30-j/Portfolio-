'use client'

import { useLocale } from 'next-intl'
import { useRouter, usePathname } from '@/i18n/navigation'
import { useTransition } from 'react'

export default function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const [isPending, startTransition] = useTransition()

  const nextLocale = locale === 'ar' ? 'en' : 'ar'

  const switchLocale = () => {
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale })
    })
  }

  return (
    <button
      onClick={switchLocale}
      disabled={isPending}
      className="lang-switch"
      aria-label="Switch language"
    >
      {nextLocale === 'ar' ? 'العربية' : 'English'}
    </button>
  )
}