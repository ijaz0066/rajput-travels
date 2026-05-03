import { useNavigate } from 'react-router-dom'
import TopNav from '../components/TopNav'
import Footer from '../components/Footer'

const TIERS = [
  {
    tag: 'STANDARD', name: 'Standard', price: 39,
    dep: 'Early & late departures',
    inc: ['Reserved seat (your choice)', 'Free wifi & power', 'One bag (23 kg) + carry-on', 'Free changes till 24h before'],
    best: false,
  },
  {
    tag: 'PEAK', name: 'Peak', price: 45,
    dep: 'Midday & weekend',
    inc: ['Everything in Standard', 'Boarding 5 min earlier', 'Tea & water on the coach', 'Quiet zone (rows 1–4)'],
    best: true,
  },
  {
    tag: 'PEAK PLUS', name: 'Peak Plus', price: 49,
    dep: 'Friday afternoons & overnight',
    inc: ['Everything in Peak', 'Window seat guaranteed', 'Two bags (46 kg total)', 'Priority boarding'],
    best: false,
  },
]

const EXTRAS = [
  ['Extra bag (23 kg)',      'Add at booking or at the door — same price.',                                '$8'],
  ['Pet on board',           'In a carrier, under the seat. Limited to two per coach.',                   '$12'],
  ['Bicycle',                'Folded or boxed; loaded by the driver into the rear hold.',                 '$10'],
  ['Group of 6 or more',     'One booking, one invoice. Email groups@rajputtravels.ca',                   '−10%'],
  ['Student & senior',       'Year-round 15% off Standard fare. Bring an ID.',                            '−15%'],
]

export default function Fares() {
  const navigate = useNavigate()

  return (
    <div style={{ background: 'var(--paper)', color: 'var(--ink)', minHeight: '100vh' }}>
      <TopNav />

      {/* Header */}
      <div style={{ padding: '64px 48px 24px', borderBottom: '1px solid var(--rule)' }}>
        <div className="eyebrow">FARES · 2026 · ALL TAXES INCLUDED</div>
        <h1 className="serif" style={{ fontSize: 80, lineHeight: 1, margin: '12px 0 0', fontWeight: 500, letterSpacing: '-0.02em' }}>
          One price, set in <em style={{ fontWeight: 400 }}>January.</em>
        </h1>
        <p className="serif" style={{ fontSize: 18, color: 'var(--ink-2)', maxWidth: 640, marginTop: 18 }}>
          We don't run sales, surge our prices, or charge extra at the door. The fare you see today is the fare in February, July, and Christmas Eve.
        </p>
      </div>

      {/* Tier cards */}
      <div style={{ padding: '56px 48px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0 }}>
        {TIERS.map((p) => (
          <div
            key={p.name}
            style={{
              padding: '40px 32px',
              border: '1px solid var(--ink)',
              borderRight: 'none',
              background: p.best ? 'var(--ink)' : 'var(--paper)',
              color: p.best ? 'var(--cream)' : 'var(--ink)',
              position: 'relative',
            }}
          >
            {p.best && (
              <span className="mono" style={{
                position: 'absolute', top: -10, left: 32,
                background: 'var(--accent)', color: 'var(--cream)',
                padding: '3px 10px', fontSize: 9, letterSpacing: '0.2em',
              }}>MOST CHOSEN</span>
            )}
            <div className="mono" style={{ fontSize: 9, letterSpacing: '0.2em', color: p.best ? 'rgba(242,235,221,0.6)' : 'var(--muted)' }}>
              {p.tag}
            </div>
            <div className="serif" style={{ fontSize: 38, fontWeight: 600, marginTop: 14 }}>{p.name}</div>
            <div className="serif tnum" style={{ fontSize: 86, fontWeight: 500, lineHeight: 1, marginTop: 18, letterSpacing: '-0.03em' }}>
              ${p.price}
            </div>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: p.best ? 'rgba(242,235,221,0.6)' : 'var(--muted)', marginTop: 8 }}>
              ONE-WAY · TAX INCLUDED
            </div>
            <p className="serif" style={{ fontSize: 14, color: p.best ? 'rgba(242,235,221,0.7)' : 'var(--muted)', margin: '6px 0 24px' }}>
              {p.dep}
            </p>
            <div style={{ height: 1, background: p.best ? 'rgba(242,235,221,0.2)' : 'var(--rule)', marginBottom: 18 }} />
            {p.inc.map(it => (
              <div key={it} className="serif" style={{ fontSize: 15, padding: '6px 0', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <span style={{ color: p.best ? 'var(--cream)' : 'var(--accent)' }}>—</span>
                <span>{it}</span>
              </div>
            ))}
            <button
              className="btn"
              style={{
                width: '100%', justifyContent: 'center', marginTop: 24,
                background: p.best ? 'var(--cream)' : 'var(--ink)',
                color: p.best ? 'var(--ink)' : 'var(--cream)',
                borderColor: p.best ? 'var(--cream)' : 'var(--ink)',
              }}
              onClick={() => navigate('/')}
            >
              Choose {p.name} →
            </button>
          </div>
        ))}
        <div style={{ borderRight: '1px solid var(--ink)' }} />
      </div>

      {/* Extras */}
      <div style={{ padding: '32px 48px 64px' }}>
        <div className="eyebrow" style={{ marginBottom: 16 }}>EXTRAS · OPTIONAL</div>
        <div style={{ borderTop: '1px solid var(--ink)' }}>
          {EXTRAS.map(([t, b, p]) => (
            <div key={t} style={{
              display: 'grid', gridTemplateColumns: '1fr 2fr 100px',
              padding: '20px 0', borderBottom: '1px solid var(--rule)',
              alignItems: 'center', gap: 24,
            }}>
              <span className="serif" style={{ fontSize: 20, fontWeight: 600 }}>{t}</span>
              <span className="serif" style={{ fontSize: 15, color: 'var(--muted)' }}>{b}</span>
              <span className="serif tnum" style={{ fontSize: 24, fontWeight: 600, textAlign: 'right' }}>{p}</span>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}
