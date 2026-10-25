'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import LanguageSwitcher from './LanguageSwitcher'
import UserMenu from './UserMenu'

export default function Nav() {
  const t = useTranslations('Nav')

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Link href="/" className="logo" aria-label="ola Hale, home">
          <i /> ola.dev
        </Link>

        <nav className="nav-links" aria-label="Primary">
          <a href="#work">{t('work')}</a>
          <a href="#proof">{t('proof')}</a>
          <a href="#stack">{t('stack')}</a>
          <a href="#journey">{t('journey')}</a>
          <a href="#reviews">{t('reviews')}</a>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <LanguageSwitcher />
          <a
            href="#contact"
            className="btn btn-dark"
            style={{ padding: '10px 18px', fontSize: 14 }}
          >
            {t('startProject')}
          </a>
          <UserMenu />
        </div>
      </div>
    </header>
  )
}