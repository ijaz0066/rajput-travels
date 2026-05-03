import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopNav from '../components/TopNav'
import Footer from '../components/Footer'
import { useBooking } from '../BookingContext'

const DEPARTURES = [
  ['06:30', '13:00', 'YTO → YMQ', '$39', '12 seats'],
  ['08:30', '15:00', 'YTO → YMQ', '$39', '4 seats'],
  ['10:30', '17:00', 'YTO → YMQ', '$45', '24 seats'],
  ['12:30', '19:00', 'YTO → YMQ', '$45', 'Sold out', true],
  ['14:30', '21:00', 'YTO → YMQ', '$49', '18 seats'],
]

export default function Home() {
  const navigate = useNavigate()
  const { booking, update } = useBooking()
  const [form, setForm] = useState({
    from: booking.from,
    to: booking.to,
    date: booking.date,
    passengers: booking.passengers,
  })

  function handleSearch(e) {
    e.preventDefault()
    update(form)
    navigate('/results')
  }

  return (
    <div style={{ background: 'var(--paper)', color: 'var(--ink)', minHeight: '100vh' }}>
      <TopNav />

      <div style={{ padding: '0 48px' }}>
        {/* Hero */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr',
          gap: 48,
          padding: '64px 0 48px',
          borderBottom: '1px solid var(--rule)',
        }}>
          <div>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', color: 'var(--muted)', marginBottom: 32 }}>
              № 014 — TORONTO ⇌ MONTRÉAL
            </div>
            <h1 className="serif" style={{ fontSize: 88, lineHeight: 0.96, margin: 0, fontWeight: 500, letterSpacing: '-0.02em' }}>
              Two cities,<br />
              <em style={{ fontWeight: 400 }}>one quiet</em><br />
              road between.
            </h1>
            <p className="serif" style={{ fontSize: 20, lineHeight: 1.5, marginTop: 28, maxWidth: 460, color: 'var(--ink-2)' }}>
              A coach line run with the precision of a railway and the patience of a long Canadian highway. Departures every two hours, fares from $39.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 36 }}>
              <button className="btn btn-fill" onClick={() => document.getElementById('search-bar').scrollIntoView({ behavior: 'smooth' })}>
                Find a seat <span>→</span>
              </button>
              <button className="btn" onClick={() => navigate('/schedule')}>View schedule</button>
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <div className="ph" style={{ width: '100%', height: 460 }}>
              PHOTO · COACH AT UNION STATION,<br />WINTER MORNING, 6:42 AM
            </div>
            <div className="mono" style={{
              position: 'absolute', bottom: -1, right: 0,
              background: 'var(--paper)', padding: '8px 12px',
              fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)',
              borderTop: '1px solid var(--rule)', borderLeft: '1px solid var(--rule)',
            }}>
              FIG. 01 — DEPARTURE
            </div>
          </div>
        </div>

        {/* Search bar */}
        <form id="search-bar" onSubmit={handleSearch} style={{ padding: '32px 0', borderBottom: '1px solid var(--rule)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr auto', gap: 0, alignItems: 'end' }}>
            {[
              ['From', 'from', form.from],
              ['To', 'to', form.to],
              ['Departure', 'date', form.date],
              ['Passengers', 'passengers', form.passengers],
            ].map(([label, key, value], i) => (
              <div
                key={label}
                className="field"
                style={{
                  padding: '12px 24px',
                  borderRight: i < 3 ? '1px solid var(--rule)' : 'none',
                  borderLeft: i === 0 ? '1px solid var(--rule)' : 'none',
                  borderTop: '1px solid var(--rule)',
                  borderBottom: '1px solid var(--rule)',
                }}
              >
                <label>{label}</label>
                <input
                  value={value}
                  onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                  className="serif val"
                  style={{
                    border: 'none', background: 'transparent', outline: 'none',
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 22, color: 'var(--ink)', padding: 0, width: '100%',
                  }}
                />
              </div>
            ))}
            <button type="submit" className="btn btn-accent" style={{ height: 64, padding: '0 28px' }}>
              Search →
            </button>
          </div>
        </form>

        {/* Promise band */}
        <div style={{ padding: '64px 0', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48, borderBottom: '1px solid var(--rule)' }}>
          {[
            ['On time, or it\'s on us', '94.6%', 'Departures within 5 minutes of schedule, measured 2025.', 'PUNCTUALITY'],
            ['One fare, no surprises', '$39', 'Toronto to Montréal, one way, taxes included. Same in February as in July.', 'TRANSPARENT FARE'],
            ['Six and a half hours', '6:30', 'Direct, with one rest stop in Kingston. Wifi, power, reclining seat.', 'JOURNEY TIME'],
          ].map(([title, big, body, tag]) => (
            <div key={title}>
              <div className="mono" style={{ fontSize: 9, letterSpacing: '0.22em', color: 'var(--accent)', marginBottom: 16 }}>{tag}</div>
              <div className="serif tnum" style={{ fontSize: 64, lineHeight: 1, marginBottom: 12, fontWeight: 500 }}>{big}</div>
              <div className="serif" style={{ fontSize: 22, marginBottom: 8, fontWeight: 600 }}>{title}</div>
              <p className="serif" style={{ fontSize: 15, lineHeight: 1.5, color: 'var(--muted)', margin: 0 }}>{body}</p>
            </div>
          ))}
        </div>

        {/* Today's departures */}
        <div style={{ padding: '64px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 32 }}>
            <div>
              <div className="eyebrow">Today · Saturday 09 May</div>
              <h2 className="serif" style={{ fontSize: 40, margin: '8px 0 0', fontWeight: 500 }}>Next departures</h2>
            </div>
            <button
              className="mono"
              onClick={() => navigate('/schedule')}
              style={{ fontSize: 11, letterSpacing: '0.16em', color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              VIEW FULL SCHEDULE →
            </button>
          </div>

          <div style={{ borderTop: '1px solid var(--ink)' }}>
            {DEPARTURES.map((row, i) => (
              <div
                key={i}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '120px 120px 1fr 120px 140px 80px',
                  padding: '20px 0',
                  borderBottom: '1px solid var(--rule)',
                  alignItems: 'center',
                  opacity: row[5] ? 0.4 : 1,
                }}
              >
                <span className="mono tnum" style={{ fontSize: 22, fontWeight: 500 }}>{row[0]}</span>
                <span className="mono tnum" style={{ fontSize: 14, color: 'var(--muted)' }}>↓ {row[1]}</span>
                <span className="serif" style={{ fontSize: 20 }}>Toronto Union → Montréal Berri</span>
                <span className="mono tnum" style={{ fontSize: 14, color: 'var(--muted)' }}>{row[2]}</span>
                <span className="serif" style={{ fontSize: 22, fontWeight: 600, color: row[5] ? 'var(--muted)' : 'var(--ink)' }}>{row[3]}</span>
                <span
                  className="mono"
                  style={{ fontSize: 11, letterSpacing: '0.14em', color: row[5] ? 'var(--muted)' : 'var(--accent)', textAlign: 'right' }}
                >
                  {row[4]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
