import TopNav from '../components/TopNav'
import Footer from '../components/Footer'

const STATS = [
  ['12',      'Coaches in service'],
  ['94.6%',   'On-time departure rate'],
  ['181,402', 'Passengers carried'],
  ['0',       'Passenger injuries'],
]

const TIMELINE = [
  ['2014', 'One used MCI coach. Mississauga garage. First trip Toronto → Montréal on 04 March, six passengers.'],
  ['2017', 'Second coach. Hired our first non-family driver, Joginder Singh, who still drives the 06:30.'],
  ['2019', 'Five coaches. Daily service in both directions. Moved into our current garage on Dixie Road.'],
  ['2022', 'Switched the entire fleet to the same model coach so any mechanic can fix any bus.'],
  ['2025', 'Twelve coaches. 94.6% on-time. Began work on a Toronto–Ottawa route, scheduled for autumn 2026.'],
]

export default function About() {
  return (
    <div style={{ background: 'var(--cream)', color: 'var(--ink)', minHeight: '100vh' }}>
      <TopNav />

      {/* Header */}
      <div style={{ padding: '80px 48px 64px', borderBottom: '1px solid var(--rule)' }}>
        <div className="eyebrow">ABOUT · EST. 2014</div>
        <h1 className="serif" style={{ fontSize: 92, lineHeight: 0.96, margin: '16px 0 0', fontWeight: 500, letterSpacing: '-0.02em', maxWidth: 1100 }}>
          We bought one used coach<br />in <em style={{ fontWeight: 400 }}>2014.</em> Now we run twelve.
        </h1>
      </div>

      {/* Story */}
      <div style={{ padding: '64px 48px', display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 64 }}>
        <div>
          <div className="ph" style={{ width: '100%', height: 460 }}>
            PHOTO · GARAGE INTERIOR<br />MISSISSAUGA, 2024
          </div>
          <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)', marginTop: 12, textAlign: 'right' }}>
            FIG. 02 — THE FIRST COACH, RESTORED
          </div>
        </div>
        <div>
          <div className="serif" style={{ fontSize: 28, lineHeight: 1.4, fontWeight: 500, color: 'var(--ink)' }}>
            Rajput Travels was started by Devraj Rajput in a leased garage in Mississauga, with one second-hand MCI coach and a wife who answered the phone.
          </div>
          <p className="serif" style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--ink-2)', marginTop: 24 }}>
            Twelve years on, we are still family-run. Our drivers are full-time staff, paid by the year and not the trip. Our mechanics work in the same garage we started in. We have grown by replacing one coach a year and never by raising prices.
          </p>
          <p className="serif" style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--ink-2)', marginTop: 16 }}>
            We do not run flash sales because we do not need them. We do not surge prices because we know what the road costs. We carry roughly 180,000 passengers between Toronto and Montréal each year, and we intend to carry the next 180,000 the same way.
          </p>
        </div>
      </div>

      {/* Stats band */}
      <div style={{ padding: '64px 48px', background: 'var(--ink)', color: 'var(--cream)' }}>
        <div className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', color: 'rgba(242,235,221,0.5)', marginBottom: 32 }}>
          BY THE NUMBERS · 2025
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 48 }}>
          {STATS.map(([n, l]) => (
            <div key={l}>
              <div className="serif tnum" style={{ fontSize: 80, fontWeight: 500, lineHeight: 1, letterSpacing: '-0.03em' }}>{n}</div>
              <div className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', color: 'rgba(242,235,221,0.65)', marginTop: 12 }}>
                {l.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div style={{ padding: '72px 48px' }}>
        <div className="eyebrow" style={{ marginBottom: 18 }}>TIMELINE</div>
        <div style={{ borderTop: '1px solid var(--ink)' }}>
          {TIMELINE.map((r, i) => (
            <div key={i} style={{
              display: 'grid', gridTemplateColumns: '120px 1fr',
              padding: '24px 0', borderBottom: '1px solid var(--rule)',
              gap: 32, alignItems: 'baseline',
            }}>
              <span className="serif tnum" style={{ fontSize: 36, fontWeight: 600 }}>{r[0]}</span>
              <p className="serif" style={{ fontSize: 18, lineHeight: 1.5, color: 'var(--ink-2)', margin: 0 }}>{r[1]}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pull quote */}
      <div style={{ padding: '32px 48px 80px' }}>
        <div className="serif" style={{
          fontSize: 44, lineHeight: 1.25, fontWeight: 400,
          fontStyle: 'italic', maxWidth: 1000, color: 'var(--ink)',
        }}>
          "A bus company is a promise to be somewhere at a certain hour. Our only job is to keep it."
        </div>
        <div className="mono" style={{ fontSize: 10, letterSpacing: '0.2em', color: 'var(--muted)', marginTop: 24 }}>
          — DEVRAJ RAJPUT, FOUNDER
        </div>
      </div>

      <Footer />
    </div>
  )
}
