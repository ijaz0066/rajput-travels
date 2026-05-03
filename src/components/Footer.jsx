import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer({ dark = false }) {
  const c = dark ? 'var(--cream)' : 'var(--ink)'
  const m = dark ? 'rgba(242,235,221,0.55)' : 'var(--muted)'
  const border = dark ? 'rgba(242,235,221,0.15)' : 'var(--rule)'

  const links = [
    ['Travel',   [['Book a seat','/'],['Schedule','/schedule'],['Fares','/fares'],['Stops & terminals','#']]],
    ['Company',  [['About','/about'],['Press','#'],['Careers','#'],['Sustainability','#']]],
    ['Help',     [['Contact','/contact'],['FAQ','/contact'],['Refunds','#'],['Lost & found','#']]],
  ]

  return (
    <div style={{
      padding: '32px 48px 24px',
      borderTop: `1px solid ${border}`,
      color: c,
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr 1fr',
      gap: 32,
      alignItems: 'start',
    }}>
      <div>
        <Logo size={14} color={c} />
        <p className="serif" style={{ fontSize: 15, lineHeight: 1.5, marginTop: 18, color: m, maxWidth: 280 }}>
          Two cities. One road.<br />Run on time, since 2014.
        </p>
      </div>

      {links.map(([title, items]) => (
        <div key={title}>
          <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: m, marginBottom: 14 }}>{title}</div>
          {items.map(([label, to]) => (
            <div key={label} style={{ marginBottom: 6 }}>
              <Link to={to} className="serif" style={{ fontSize: 15, color: c, textDecoration: 'none', opacity: 0.85 }}>
                {label}
              </Link>
            </div>
          ))}
        </div>
      ))}

      <div style={{
        gridColumn: '1 / -1',
        display: 'flex',
        justifyContent: 'space-between',
        borderTop: `1px solid ${border}`,
        paddingTop: 16,
        marginTop: 8,
      }}>
        <span className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: m }}>© 2026 RAJPUT TRAVELS INC.</span>
        <span className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: m }}>ON · QC · CANADA</span>
      </div>
    </div>
  )
}
