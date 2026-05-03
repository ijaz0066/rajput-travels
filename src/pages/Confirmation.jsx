import { useNavigate } from 'react-router-dom'
import TopNav from '../components/TopNav'
import Footer from '../components/Footer'
import Logo from '../components/Logo'
import { useBooking } from '../BookingContext'

export default function Confirmation() {
  const navigate = useNavigate()
  const { booking } = useBooking()
  const dep = booking.departure || { dep: '10:30', arr: '17:00', price: 45 }
  const seat = booking.seat || '8A'
  const passenger = booking.passenger || { firstName: 'Aarav', lastName: 'Rajput', email: 'aarav@example.com' }
  const name = `${passenger.firstName[0]}. ${passenger.lastName}`

  return (
    <div style={{ background: 'var(--cream)', color: 'var(--ink)', minHeight: '100vh' }}>
      <TopNav compact />

      {/* Hero */}
      <div style={{ padding: '64px 48px 48px', textAlign: 'center' }}>
        <div className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', color: 'var(--accent)', marginBottom: 18 }}>
          ● BOOKING CONFIRMED · RT-2H7K9P
        </div>
        <h1 className="serif" style={{ fontSize: 72, lineHeight: 1, margin: 0, fontWeight: 500, letterSpacing: '-0.02em' }}>
          We'll see you<br />Saturday at <em style={{ fontWeight: 400 }}>{dep.dep}.</em>
        </h1>
        <p className="serif" style={{ fontSize: 18, color: 'var(--ink-2)', maxWidth: 540, margin: '24px auto 0' }}>
          A copy of your ticket has been sent to{' '}
          <span style={{ borderBottom: '1px solid var(--ink)' }}>{passenger.email}</span>.
          You can also save it to Apple Wallet below.
        </p>
      </div>

      {/* Boarding pass */}
      <div style={{ padding: '0 48px 64px', display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: 720, position: 'relative', filter: 'drop-shadow(0 12px 32px rgba(0,0,0,0.08))' }}>
          <div style={{ background: 'var(--paper)', border: '1px solid var(--ink)' }}>
            <div style={{ display: 'flex' }}>
              {/* Main section */}
              <div style={{ flex: 1, padding: '32px 36px', borderRight: '2px dashed var(--rule)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                  <Logo size={14} tagline={false} />
                  <span className="mono" style={{ fontSize: 9, letterSpacing: '0.2em', color: 'var(--muted)' }}>BOARDING PASS · 014</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 20, marginBottom: 32 }}>
                  <div>
                    <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>FROM</div>
                    <div className="serif" style={{ fontSize: 44, fontWeight: 600, lineHeight: 1, marginTop: 8 }}>YTO</div>
                    <div className="serif" style={{ fontSize: 16, marginTop: 4 }}>Toronto Union</div>
                    <div className="mono tnum" style={{ fontSize: 11, color: 'var(--muted)', marginTop: 8 }}>{dep.dep} · GATE B</div>
                  </div>
                  <svg width="60" height="20" viewBox="0 0 60 20">
                    <path d="M0 10 H54 M48 4 L54 10 L48 16" stroke="var(--ink)" strokeWidth="1" fill="none" />
                  </svg>
                  <div style={{ textAlign: 'right' }}>
                    <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>TO</div>
                    <div className="serif" style={{ fontSize: 44, fontWeight: 600, lineHeight: 1, marginTop: 8 }}>YMQ</div>
                    <div className="serif" style={{ fontSize: 16, marginTop: 4 }}>Montréal Berri</div>
                    <div className="mono tnum" style={{ fontSize: 11, color: 'var(--muted)', marginTop: 8 }}>{dep.arr}</div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
                  {[['PASSENGER', name], ['DATE', 'Sat 09 May'], ['SEAT', seat], ['COACH', 'C-202']].map(([l, v]) => (
                    <div key={l}>
                      <div className="mono" style={{ fontSize: 8, letterSpacing: '0.18em', color: 'var(--muted)' }}>{l}</div>
                      <div className="serif" style={{ fontSize: 18, marginTop: 4, fontWeight: 500 }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stub */}
              <div style={{
                width: 200, padding: '32px 24px',
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <span className="mono" style={{ fontSize: 9, letterSpacing: '0.2em', color: 'var(--muted)' }}>STUB</span>
                <div style={{
                  width: 110, height: 110,
                  background: 'repeating-linear-gradient(0deg, var(--ink) 0 4px, transparent 4px 8px), repeating-linear-gradient(90deg, var(--ink) 0 4px, transparent 4px 8px)',
                  opacity: 0.85,
                }} />
                <div style={{ textAlign: 'center' }}>
                  <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>REF</div>
                  <div className="mono tnum" style={{ fontSize: 16, fontWeight: 500, marginTop: 4 }}>RT-2H7K9P</div>
                </div>
              </div>
            </div>
          </div>
          <div className="mono" style={{
            position: 'absolute', top: -10, left: 32,
            background: 'var(--cream)', padding: '2px 10px',
            fontSize: 9, letterSpacing: '0.22em', color: 'var(--accent)',
            border: '1px solid var(--accent)',
          }}>CONFIRMED</div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ padding: '0 48px 72px', display: 'flex', justifyContent: 'center', gap: 14 }}>
        <button className="btn btn-fill">Add to Apple Wallet</button>
        <button className="btn">Download PDF</button>
        <button className="btn">Add to calendar</button>
      </div>

      {/* Before you board */}
      <div style={{ padding: '0 48px 72px' }}>
        <div style={{ paddingBottom: 14, marginBottom: 32, borderBottom: '1px solid var(--rule)' }}>
          <div className="eyebrow">BEFORE YOU BOARD</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 36 }}>
          {[
            ['Arrive 15 min early', 'Boarding opens 15 minutes before departure at Gate B, Union Station bus terminal.'],
            ['One bag, one carry-on', 'Bags up to 23 kg are free. We label them at the door — no need to print anything.'],
            ['Free changes till Friday', 'Move your seat or your departure up to 24 hours before for no fee.'],
          ].map(([t, b]) => (
            <div key={t}>
              <div className="serif" style={{ fontSize: 22, fontWeight: 600, marginBottom: 8 }}>{t}</div>
              <p className="serif" style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.5, margin: 0 }}>{b}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}
