// Shared components for Rajput Travels mockups.
// All components exported to window for cross-file access.

const Logo = ({ size = 18, color = 'currentColor', tagline = true }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10, color }}>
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
  </div>
);

const TopNav = ({ active = 'Book', dark = false, compact = false }) => {
  const items = ['Book', 'Schedule', 'Fares', 'About', 'Contact'];
  const c = dark ? 'var(--cream)' : 'var(--ink)';
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: compact ? '14px 28px' : '22px 48px',
      borderBottom: `1px solid ${dark ? 'rgba(242,235,221,0.15)' : 'var(--rule)'}`,
      color: c,
    }}>
      <Logo size={compact ? 14 : 16} color={c} tagline={!compact} />
      <nav style={{ display: 'flex', gap: 28 }}>
        {items.map((it) => (
          <span key={it} className="mono" style={{
            fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase',
            color: it === active ? c : (dark ? 'rgba(242,235,221,0.55)' : 'var(--muted)'),
            borderBottom: it === active ? `1px solid ${c}` : '1px solid transparent',
            paddingBottom: 4,
          }}>{it}</span>
        ))}
      </nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <span className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', color: dark ? 'rgba(242,235,221,0.55)' : 'var(--muted)' }}>EN · FR</span>
        <span className="mono" style={{ fontSize: 10, letterSpacing: '0.18em' }}>SIGN IN</span>
      </div>
    </div>
  );
};

const Footer = ({ dark = false }) => {
  const c = dark ? 'var(--cream)' : 'var(--ink)';
  const m = dark ? 'rgba(242,235,221,0.55)' : 'var(--muted)';
  return (
    <div style={{
      padding: '32px 48px 24px',
      borderTop: `1px solid ${dark ? 'rgba(242,235,221,0.15)' : 'var(--rule)'}`,
      color: c,
      display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 32, alignItems: 'start'
    }}>
      <div>
        <Logo size={14} color={c} />
        <p className="serif" style={{ fontSize: 15, lineHeight: 1.5, marginTop: 18, color: m, maxWidth: 280 }}>
          Two cities. One road.<br />Run on time, since 2014.
        </p>
      </div>
      {[
        ['Travel', ['Book a seat', 'Schedule', 'Fares', 'Stops & terminals']],
        ['Company', ['About', 'Press', 'Careers', 'Sustainability']],
        ['Help', ['Contact', 'FAQ', 'Refunds', 'Lost & found']],
      ].map(([title, links]) => (
        <div key={title}>
          <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: m, marginBottom: 14 }}>{title}</div>
          {links.map((l) => (
            <div key={l} className="serif" style={{ fontSize: 15, marginBottom: 6 }}>{l}</div>
          ))}
        </div>
      ))}
      <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'space-between',
        borderTop: `1px solid ${dark ? 'rgba(242,235,221,0.15)' : 'var(--rule)'}`, paddingTop: 16, marginTop: 8 }}>
        <span className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: m }}>© 2026 RAJPUT TRAVELS INC.</span>
        <span className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: m }}>ON · QC · CANADA</span>
      </div>
    </div>
  );
};

// Ticket stub motif — used to break sections
const TicketRule = ({ label, dark = false }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 14,
    color: dark ? 'rgba(242,235,221,0.6)' : 'var(--muted)',
    margin: '0',
  }}>
    <span className="mono" style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase' }}>{label}</span>
    <div style={{ flex: 1, height: 1, background: dark ? 'rgba(242,235,221,0.18)' : 'var(--rule)' }} />
  </div>
);

// Mobile frame helper — minimal phone outline (no chrome)
const MobileShell = ({ children, dark = false }) => (
  <div style={{
    width: '100%', height: '100%',
    background: dark ? 'var(--ink)' : 'var(--paper)',
    color: dark ? 'var(--cream)' : 'var(--ink)',
    overflow: 'hidden',
    display: 'flex', flexDirection: 'column',
    fontFamily: "'Geist', sans-serif",
    position: 'relative',
  }}>
    {/* status bar */}
    <div style={{
      display: 'flex', justifyContent: 'space-between',
      padding: '14px 22px 6px',
      fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
      color: dark ? 'rgba(242,235,221,0.7)' : 'var(--ink)',
    }}>
      <span>9:41</span>
      <span>● ● ●</span>
    </div>
    {children}
  </div>
);

// Bus icon — minimal
const BusIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 40 24" fill="none">
    <rect x="0.5" y="0.5" width="33" height="19" stroke={color} strokeWidth="1" rx="1" />
    <line x1="6" y1="0.5" x2="6" y2="19.5" stroke={color} strokeWidth="0.5" />
    <line x1="14" y1="0.5" x2="14" y2="19.5" stroke={color} strokeWidth="0.5" />
    <line x1="22" y1="0.5" x2="22" y2="19.5" stroke={color} strokeWidth="0.5" />
    <line x1="30" y1="0.5" x2="30" y2="19.5" stroke={color} strokeWidth="0.5" />
    <rect x="33" y="4" width="6" height="11" stroke={color} strokeWidth="1" />
    <circle cx="9" cy="22" r="2" fill={color} />
    <circle cx="28" cy="22" r="2" fill={color} />
  </svg>
);

// Route tag — TO ↔ MTL
const RouteTag = ({ from = 'YTO', to = 'YMQ', dark = false, large = false }) => (
  <div className="mono tnum" style={{
    display: 'inline-flex', alignItems: 'center', gap: 8,
    fontSize: large ? 13 : 10,
    letterSpacing: '0.16em',
    color: dark ? 'var(--cream)' : 'var(--ink)',
  }}>
    <span>{from}</span>
    <svg width="20" height="6" viewBox="0 0 20 6"><path d="M0 3 H17 M14 1 L17 3 L14 5" stroke="currentColor" strokeWidth="0.8" fill="none" /></svg>
    <span>{to}</span>
  </div>
);

Object.assign(window, { Logo, TopNav, Footer, TicketRule, MobileShell, BusIcon, RouteTag });
