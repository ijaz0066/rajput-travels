import TopNav from '../components/TopNav'
import Footer from '../components/Footer'

const TOR_MTL = [
  ['06:30', '13:00', '6h 30m', 'Direct',              'Daily',       'C-204', 'On time'],
  ['08:30', '15:00', '6h 30m', 'Direct',              'Daily',       'C-118', 'On time'],
  ['10:30', '17:00', '6h 30m', 'Direct',              'Daily',       'C-202', 'On time'],
  ['12:30', '19:30', '7h 00m', 'Stops in Kingston',   'Mon — Fri',   'C-117', 'On time'],
  ['14:30', '21:00', '6h 30m', 'Direct',              'Daily',       'C-205', 'On time'],
  ['16:30', '23:00', '6h 30m', 'Direct',              'Daily',       'C-119', 'On time'],
  ['18:30', '01:00', '6h 30m', 'Overnight',           'Fri, Sat',    'C-220', 'New'],
]

const MTL_TOR = [
  ['07:30', '14:00', '6h 30m', 'Direct',              'Daily',       'C-201', null],
  ['09:30', '16:00', '6h 30m', 'Direct',              'Daily',       'C-115', null],
  ['11:30', '18:00', '6h 30m', 'Direct',              'Daily',       'C-203', null],
  ['13:30', '20:30', '7h 00m', 'Stops in Kingston',   'Mon — Fri',   'C-114', null],
  ['15:30', '22:00', '6h 30m', 'Direct',              'Daily',       'C-206', null],
  ['17:30', '00:00', '6h 30m', 'Direct',              'Daily',       'C-120', null],
]

const COLS = '110px 110px 110px 1.4fr 1fr 110px 100px'

function Table({ rows, dir }) {
  return (
    <div style={{ marginBottom: 64 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18 }}>
        <h3 className="serif" style={{ fontSize: 32, margin: 0, fontWeight: 500 }}>{dir}</h3>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.16em', color: 'var(--muted)' }}>
          {rows.length} DEPARTURES
        </span>
      </div>
      <div style={{ borderTop: '2px solid var(--ink)', borderBottom: '1px solid var(--ink)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: COLS, padding: '12px 0', borderBottom: '1px solid var(--ink)' }}>
          {['DEPART', 'ARRIVE', 'DURATION', 'NOTES', 'OPERATING DAYS', 'COACH', 'STATUS'].map(h => (
            <span key={h} className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>{h}</span>
          ))}
        </div>
        {rows.map((r, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: COLS,
            padding: '18px 0', borderBottom: '1px dashed var(--rule)', alignItems: 'center',
          }}>
            <span className="mono tnum" style={{ fontSize: 22, fontWeight: 500 }}>{r[0]}</span>
            <span className="mono tnum" style={{ fontSize: 16, color: 'var(--muted)' }}>{r[1]}</span>
            <span className="mono tnum" style={{ fontSize: 13, color: 'var(--muted)' }}>{r[2]}</span>
            <span className="serif" style={{ fontSize: 17 }}>{r[3]}</span>
            <span className="serif" style={{ fontSize: 15, color: 'var(--muted)' }}>{r[4]}</span>
            <span className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>{r[5]}</span>
            {r[6] && (
              <span className="mono" style={{
                fontSize: 9, letterSpacing: '0.16em',
                color: r[6] === 'New' ? 'var(--accent)' : 'var(--sage)',
              }}>● {r[6].toUpperCase()}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Schedule() {
  return (
    <div style={{ background: 'var(--paper)', color: 'var(--ink)', minHeight: '100vh' }}>
      <TopNav />

      {/* Header */}
      <div style={{
        padding: '64px 48px 32px',
        borderBottom: '1px solid var(--rule)',
        display: 'grid', gridTemplateColumns: '1.4fr 1fr',
        gap: 48, alignItems: 'end',
      }}>
        <div>
          <div className="eyebrow">SCHEDULE · 2026 SEASON · EFFECTIVE 01 JAN</div>
          <h1 className="serif" style={{ fontSize: 76, lineHeight: 0.98, margin: '12px 0 0', fontWeight: 500, letterSpacing: '-0.02em' }}>
            The same departures,<br />
            <em style={{ fontWeight: 400 }}>365</em> days a year.
          </h1>
        </div>
        <p className="serif" style={{ fontSize: 17, lineHeight: 1.55, color: 'var(--ink-2)', margin: 0 }}>
          We publish our timetable in January and we don't change it. Holidays included. The only addition for 2026 is the Friday-Saturday overnight, which leaves Toronto at 18:30 and arrives in Montréal at 01:00.
        </p>
      </div>

      {/* Filter bar */}
      <div style={{ padding: '48px 48px 32px', display: 'flex', gap: 24, borderBottom: '1px solid var(--rule)' }}>
        {[['Direction', 'Toronto → Montréal'], ['Date', 'Saturday, 09 May 2026'], ['Display', 'All departures']].map(([l, v]) => (
          <div key={l} style={{ flex: 1, padding: '14px 20px', border: '1px solid var(--ink)' }}>
            <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>{l}</div>
            <div className="serif" style={{ fontSize: 19, marginTop: 4 }}>{v}</div>
          </div>
        ))}
      </div>

      {/* Tables */}
      <div style={{ padding: '56px 48px' }}>
        <Table rows={TOR_MTL} dir="Toronto → Montréal" />
        <Table rows={MTL_TOR} dir="Montréal → Toronto" />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, padding: '32px 0', borderTop: '1px solid var(--ink)' }}>
          {[
            ['Boarding', 'Boarding opens 15 minutes before departure. We stop accepting passengers 2 minutes before.'],
            ['Stops', 'Most coaches run direct. Midday departures stop in Kingston (15 min) for tea and a leg-stretch.'],
            ['Holidays', 'Operating on Christmas Day, New Year\'s Day, and every other day. The 06:30 has not missed a date since 2014.'],
          ].map(([t, b]) => (
            <div key={t}>
              <div className="serif" style={{ fontSize: 20, fontWeight: 600, marginBottom: 6 }}>{t}</div>
              <p className="serif" style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.5, margin: 0 }}>{b}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}
