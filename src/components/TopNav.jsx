import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo'

const NAV = [
  { label: 'Book',     to: '/' },
  { label: 'Schedule', to: '/schedule' },
  { label: 'Fares',    to: '/fares' },
  { label: 'About',    to: '/about' },
  { label: 'Contact',  to: '/contact' },
]

export default function TopNav({ dark = false, compact = false }) {
  const { pathname } = useLocation()

  const active = NAV.find(n => n.to === pathname)?.label
    ?? (pathname.startsWith('/result') || pathname.startsWith('/seat') || pathname.startsWith('/checkout') || pathname.startsWith('/confirm') ? 'Book' : null)

  const c = dark ? 'var(--cream)' : 'var(--ink)'
  const m = dark ? 'rgba(242,235,221,0.55)' : 'var(--muted)'
  const border = dark ? 'rgba(242,235,221,0.15)' : 'var(--rule)'

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: compact ? '14px 28px' : '22px 48px',
      borderBottom: `1px solid ${border}`,
      color: c,
    }}>
      <Logo size={compact ? 14 : 16} color={c} tagline={!compact} />
      <nav style={{ display: 'flex', gap: 28 }}>
        {NAV.map(({ label, to }) => (
          <Link
            key={label}
            to={to}
            className="mono"
            style={{
              fontSize: 10,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: label === active ? c : m,
              borderBottom: label === active ? `1px solid ${c}` : '1px solid transparent',
              paddingBottom: 4,
              textDecoration: 'none',
              transition: 'color 0.15s',
            }}
          >
            {label}
          </Link>
        ))}
      </nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <span className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', color: m }}>EN · FR</span>
        <button
          className="mono"
          style={{ fontSize: 10, letterSpacing: '0.18em', background: 'none', border: 'none', color: c, cursor: 'pointer', padding: 0 }}
        >
          SIGN IN
        </button>
      </div>
    </div>
  )
}
