import { useNavigate } from 'react-router-dom'
import TopNav from '../components/TopNav'
import Footer from '../components/Footer'
import { useBooking } from '../BookingContext'

const RESULTS = [
  { dep: '06:30', arr: '13:00', dur: '6h 30m', price: 39, seats: 12, dir: 'Direct' },
  { dep: '08:30', arr: '15:00', dur: '6h 30m', price: 39, seats: 4,  dir: 'Direct', tag: 'ALMOST FULL' },
  { dep: '10:30', arr: '17:00', dur: '6h 30m', price: 45, seats: 24, dir: 'Direct', tag: 'RECOMMENDED' },
  { dep: '12:30', arr: '19:30', dur: '7h 00m', price: 45, seats: 18, dir: 'Stops in Kingston' },
  { dep: '14:30', arr: '21:00', dur: '6h 30m', price: 49, seats: 28, dir: 'Direct' },
  { dep: '16:30', arr: '23:00', dur: '6h 30m', price: 49, seats: 32, dir: 'Direct' },
]

const FILTERS = [
  ['Departure window', ['Early (06:00 — 10:00)', 'Midday (10:00 — 14:00)', 'Afternoon (14:00 — 18:00)', 'Evening (18:00 — 23:00)']],
  ['Coach amenities',  ['Wifi', 'Power outlet', 'Reclining seat', 'Quiet zone']],
  ['Stops',            ['Direct', 'One stop (Kingston)']],
]

export default function SearchResults() {
  const navigate = useNavigate()
  const { booking, update } = useBooking()

  function handleSelect(r) {
    update({ departure: r })
    navigate('/seat')
  }

  return (
    <div style={{ background: 'var(--paper)', color: 'var(--ink)', minHeight: '100vh' }}>
      <TopNav compact />

      {/* Trip summary */}
      <div style={{
        padding: '24px 48px',
        borderBottom: '1px solid var(--rule)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: 'var(--cream)',
      }}>
        <div style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
          <div>
            <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>FROM</div>
            <div className="serif" style={{ fontSize: 26, fontWeight: 600 }}>Toronto Union</div>
          </div>
          <svg width="32" height="14" viewBox="0 0 32 14">
            <path d="M0 7 H26 M22 2 L26 7 L22 12" stroke="var(--ink)" strokeWidth="1" fill="none" />
          </svg>
          <div>
            <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>TO</div>
            <div className="serif" style={{ fontSize: 26, fontWeight: 600 }}>Montréal Berri</div>
          </div>
          <div style={{ width: 1, height: 36, background: 'var(--rule)' }} />
          <div>
            <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>DATE</div>
            <div className="serif" style={{ fontSize: 18 }}>Saturday, 09 May 2026</div>
          </div>
          <div>
            <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>TRAVELLERS</div>
            <div className="serif" style={{ fontSize: 18 }}>{booking.passengers}</div>
          </div>
        </div>
        <button className="btn" onClick={() => navigate('/')}>Edit search</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr' }}>
        {/* Filters */}
        <div style={{ padding: '32px 28px', borderRight: '1px solid var(--rule)', minHeight: 600 }}>
          <div className="mono" style={{ fontSize: 9, letterSpacing: '0.2em', color: 'var(--muted)', marginBottom: 18 }}>FILTER</div>
          {FILTERS.map(([title, items]) => (
            <div key={title} style={{ marginBottom: 28 }}>
              <div className="serif" style={{ fontSize: 17, fontWeight: 600, marginBottom: 12 }}>{title}</div>
              {items.map((it, i) => (
                <div key={it} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0' }}>
                  <div style={{
                    width: 12, height: 12,
                    border: '1px solid var(--ink)',
                    background: i === 0 ? 'var(--ink)' : 'transparent',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }} />
                  <span className="serif" style={{ fontSize: 15 }}>{it}</span>
                </div>
              ))}
            </div>
          ))}

          <div style={{ marginTop: 24 }}>
            <div className="serif" style={{ fontSize: 17, fontWeight: 600, marginBottom: 12 }}>Price</div>
            <div style={{ height: 2, background: 'var(--ink)', position: 'relative', margin: '24px 0 8px' }}>
              <div style={{ position: 'absolute', left: 0, top: -5, width: 12, height: 12, background: 'var(--accent)', borderRadius: '50%' }} />
              <div style={{ position: 'absolute', right: 30, top: -5, width: 12, height: 12, background: 'var(--accent)', borderRadius: '50%' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span className="mono tnum" style={{ fontSize: 12 }}>$39</span>
              <span className="mono tnum" style={{ fontSize: 12 }}>$49</span>
            </div>
          </div>
        </div>

        {/* Results */}
        <div style={{ padding: '32px 48px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24 }}>
            <h2 className="serif" style={{ fontSize: 30, margin: 0, fontWeight: 500 }}>Six departures available</h2>
            <span className="mono" style={{ fontSize: 11, letterSpacing: '0.16em', color: 'var(--muted)' }}>SORT · DEPARTURE TIME ▾</span>
          </div>

          {RESULTS.map((r, i) => (
            <div
              key={i}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1.6fr 200px 160px',
                padding: '24px 0',
                borderTop: i === 0 ? '1px solid var(--ink)' : '1px solid var(--rule)',
                alignItems: 'center',
                gap: 32,
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                  <span className="mono tnum" style={{ fontSize: 28, fontWeight: 500 }}>{r.dep}</span>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>YTO</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '6px 0' }}>
                  <div style={{ width: 1, height: 14, background: 'var(--rule)', marginLeft: 5 }} />
                  <span className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--muted)' }}>
                    {r.dur} · {r.dir.toUpperCase()}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                  <span className="mono tnum" style={{ fontSize: 28, fontWeight: 500 }}>{r.arr}</span>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>YMQ</span>
                </div>
              </div>

              <div>
                <div className="serif" style={{ fontSize: 18, marginBottom: 6 }}>Coach C-{200 + i} · Driver J. Singh</div>
                <div style={{ display: 'flex', gap: 14, color: 'var(--muted)' }}>
                  {['Wifi', 'Power', 'Reclining', 'Toilet'].map(a => (
                    <span key={a} className="mono" style={{ fontSize: 10, letterSpacing: '0.14em' }}>{a.toUpperCase()}</span>
                  ))}
                </div>
                {r.tag && (
                  <div className="mono" style={{
                    display: 'inline-block', marginTop: 10,
                    fontSize: 9, letterSpacing: '0.18em',
                    color: r.tag.includes('FULL') ? 'var(--accent)' : 'var(--sage)',
                    border: `1px solid ${r.tag.includes('FULL') ? 'var(--accent)' : 'var(--sage)'}`,
                    padding: '3px 8px',
                  }}>{r.tag}</div>
                )}
              </div>

              <div style={{ textAlign: 'right' }}>
                <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>FROM</div>
                <div className="serif tnum" style={{ fontSize: 36, fontWeight: 600 }}>${r.price}</div>
                <div className="mono tnum" style={{ fontSize: 10, color: 'var(--muted)' }}>{r.seats} SEATS LEFT</div>
              </div>

              <button className="btn btn-fill" style={{ justifyContent: 'center' }} onClick={() => handleSelect(r)}>
                Select →
              </button>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}
