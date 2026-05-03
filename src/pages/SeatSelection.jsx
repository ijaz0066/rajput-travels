import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopNav from '../components/TopNav'
import SeatPlan from '../components/SeatPlan'
import Stepper from '../components/Stepper'
import { useBooking } from '../BookingContext'

const SEAT_INFO = {
  window: new Set(['1A','2A','3A','4A','5A','6A','7A','8A','9A','10A','11A','12A','1D','2D','3D','4D','5D','6D','7D','8D','9D','10D','11D','12D']),
}

function seatDesc(id) {
  if (!id) return ''
  const row = parseInt(id)
  const col = id.slice(-1)
  const side = (col === 'A' || col === 'D') ? 'Window' : 'Aisle'
  const sideLabel = col === 'A' ? 'left side' : col === 'D' ? 'right side' : col === 'B' ? 'left aisle' : 'right aisle'
  return `${side} · ${sideLabel} · row ${row}`
}

export default function SeatSelection() {
  const navigate = useNavigate()
  const { booking, update } = useBooking()
  const [seat, setSeat] = useState(booking.seat || '8A')

  const dep = booking.departure || { dep: '10:30', arr: '17:00', price: 45 }

  function handleContinue() {
    update({ seat })
    navigate('/checkout')
  }

  const fare = dep.price || 45
  const tax = Math.round(fare * 0.13 * 100) / 100
  const total = (fare + tax).toFixed(2)

  return (
    <div style={{ background: 'var(--paper)', color: 'var(--ink)', minHeight: '100vh' }}>
      <TopNav compact />
      <Stepper current={1} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', minHeight: 720 }}>
        <div style={{ padding: '40px 48px' }}>
          <div className="eyebrow" style={{ marginBottom: 8 }}>STEP 02 · COACH C-202 · 24 OF 48 SEATS AVAILABLE</div>
          <h2 className="serif" style={{ fontSize: 40, margin: '0 0 8px', fontWeight: 500 }}>Choose your seat</h2>
          <p className="serif" style={{ fontSize: 17, color: 'var(--muted)', maxWidth: 540, margin: '0 0 28px' }}>
            Window seats on the left side overlook the lake between Coburg and Kingston.
          </p>

          <div style={{ display: 'flex', gap: 48, alignItems: 'flex-start' }}>
            <SeatPlan size="lg" selectedSeat={seat} onSelect={setSeat} />

            <div style={{ flex: 1 }}>
              <div className="serif" style={{ fontSize: 22, fontWeight: 600, marginBottom: 14 }}>Legend</div>
              {[
                ['Available', 'var(--paper)', 'var(--ink)'],
                ['Selected',  'var(--accent)', 'var(--accent)'],
                ['Occupied',  'var(--ink)',    'var(--ink)'],
              ].map(([l, bg, b]) => (
                <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                  <div style={{ width: 22, height: 22, background: bg, border: `1px solid ${b}`, flexShrink: 0 }} />
                  <span className="serif" style={{ fontSize: 15 }}>{l}</span>
                </div>
              ))}

              <div style={{ borderTop: '1px solid var(--rule)', marginTop: 24, paddingTop: 18 }}>
                <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)', marginBottom: 10 }}>YOUR SELECTION</div>
                {seat ? (
                  <>
                    <div className="serif" style={{ fontSize: 32, fontWeight: 600 }}>Seat {seat}</div>
                    <div className="serif" style={{ fontSize: 16, color: 'var(--muted)', marginTop: 4 }}>{seatDesc(seat)}</div>
                  </>
                ) : (
                  <div className="serif" style={{ fontSize: 18, color: 'var(--muted)' }}>Tap a seat to select</div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Trip summary sidebar */}
        <div style={{ padding: '40px 36px', borderLeft: '1px solid var(--rule)', background: 'var(--cream)' }}>
          <div className="mono" style={{ fontSize: 9, letterSpacing: '0.2em', color: 'var(--muted)' }}>YOUR JOURNEY</div>
          <div style={{ marginTop: 14 }}>
            <div className="serif" style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.1 }}>Toronto<br />→ Montréal</div>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--muted)', marginTop: 8 }}>SAT 09 MAY · COACH C-202</div>
          </div>
          <div style={{ height: 1, background: 'var(--rule)', margin: '20px 0' }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>DEPART</span>
              <div className="mono tnum" style={{ fontSize: 26, fontWeight: 500, marginTop: 4 }}>{dep.dep}</div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>UNION STATION</div>
            </div>
            <div style={{ flex: 1, paddingTop: 32, position: 'relative' }}>
              <div style={{ height: 1, background: 'var(--rule)', margin: '0 12px' }} />
              <div className="mono" style={{
                position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)',
                fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)', whiteSpace: 'nowrap',
              }}>6h 30m</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>ARRIVE</span>
              <div className="mono tnum" style={{ fontSize: 26, fontWeight: 500, marginTop: 4 }}>{dep.arr}</div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>BERRI-UQAM</div>
            </div>
          </div>

          <div className="stub" style={{ margin: '28px 0' }} />

          {[
            ['Fare', `$${fare}.00`],
            ['Seat reservation', 'Included'],
            ['Booking fee', '$0.00'],
            [`Taxes (HST)`, `$${tax.toFixed(2)}`],
          ].map(([l, v]) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: 14 }}>
              <span className="serif" style={{ color: 'var(--muted)' }}>{l}</span>
              <span className="mono tnum">{v}</span>
            </div>
          ))}

          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 0', borderTop: '1px solid var(--ink)', marginTop: 8 }}>
            <span className="serif" style={{ fontSize: 18, fontWeight: 600 }}>Total</span>
            <span className="serif tnum" style={{ fontSize: 26, fontWeight: 600 }}>${total}</span>
          </div>

          <button
            className="btn btn-fill"
            style={{ width: '100%', justifyContent: 'center', marginTop: 16, padding: '16px 0' }}
            onClick={handleContinue}
            disabled={!seat}
          >
            Continue to passenger →
          </button>
        </div>
      </div>
    </div>
  )
}
