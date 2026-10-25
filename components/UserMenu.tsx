'use client'

import { useSession, signIn, signOut } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { useState, useRef, useEffect } from 'react'

export default function UserMenu() {
  const { data: session, status } = useSession()
  const t = useTranslations('Nav')
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  if (status === 'loading') {
    return (
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          background: '#e5e7eb',
        }}
      />
    )
  }

  if (!session) {
    return (
      <button
        onClick={() => signIn('google')}
        className="btn btn-dark"
        style={{ padding: '10px 18px', fontSize: 14 }}
      >
        {t('login')}
      </button>
    )
  }

  // تحديد ما إذا كان المستخدم أدمن
  const isAdmin = session.user?.role === 'ADMIN'

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(!open)}
        aria-label="User menu"
        style={{
          border: 'none',
          background: 'transparent',
          cursor: 'pointer',
          padding: 0,
        }}
      >
        {session.user?.image ? (
          <img
            src={session.user.image}
            alt={session.user.name ?? 'User'}
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              border: '2px solid #e5e7eb',
              objectFit: 'cover',
            }}
          />
        ) : (
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: '#2563eb',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 500,
            }}
          >
            {session.user?.name?.[0]?.toUpperCase() ?? '?'}
          </div>
        )}
      </button>

      {open && (
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: '100%',
            marginTop: 8,
            width: 200,
            background: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: 8,
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            zIndex: 50,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '10px 14px',
              borderBottom: '1px solid #f3f4f6',
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: 13,
                fontWeight: 600,
                color: '#111827',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {session.user?.name}
            </p>
            <p
              style={{
                margin: 0,
                fontSize: 11,
                color: '#6b7280',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {session.user?.email}
            </p>
          </div>

          {/* رابط لوحة التحكم يظهر فقط للأدمن */}
          {isAdmin && (
            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              style={{
                display: 'block',
                padding: '10px 14px',
                fontSize: 13,
                color: '#374151',
                textDecoration: 'none',
              }}
            >
              {t('dashboard')}
            </Link>
          )}

          <button
            onClick={() => {
              setOpen(false)
              signOut({ callbackUrl: '/' })
            }}
            style={{
              display: 'block',
              width: '100%',
              textAlign: 'left',
              padding: '10px 14px',
              fontSize: 13,
              color: '#dc2626',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            {t('logout')}
          </button>
        </div>
      )}
    </div>
  )
}