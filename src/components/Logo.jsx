import { Link } from 'react-router-dom'

export default function Logo({ size = 18, color = 'currentColor', tagline = true }) {
  return (
    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, color, textDecoration: 'none' }}>
      <svg width={size + 4} height={size + 4} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="11" stroke={color} strokeWidth="1" />
        <path d="M12 1 V23 M1 12 H23" stroke={color} strokeWidth="0.5" />
        <circle cx="12" cy="12" r="3.5" fill={color} />
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span className="serif" style={{ fontSize: size, fontWeight: 600, letterSpacing: '-0.01em' }}>
          Rajput Travels
        </span>
        {tagline && (
          <span className="mono" style={{ fontSize: 8, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 4 }}>
            Est. 2014 · Toronto · Montréal
          </span>
        )}
      </div>
    </Link>
  )
}
