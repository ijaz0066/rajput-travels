import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopNav from '../components/TopNav'
import Stepper from '../components/Stepper'
import { useBooking } from '../BookingContext'

export default function Checkout() {
  const navigate = useNavigate()
  const { booking, update } = useBooking()
  const [form, setForm] = useState({
    firstName: 'Aarav',
    lastName: 'Rajput',
    email: 'aarav@example.com',
    mobile: '+1 416 555 0142',
    dob: '14 March 1992',
  })
  const [payMethod, setPayMethod] = useState('Card')

  const dep = booking.departure || { dep: '10:30', arr: '17:00', price: 45 }
  const seat = booking.seat || '8A'
  const fare = dep.price || 45
  const tax = (fare * 0.13).toFixed(2)
  const total = (fare + parseFloat(tax)).toFixed(2)

  function handlePay(e) {
    e.preventDefault()
    update({ passenger: form })
    navigate('/confirmation')
  }

  return (
    <div style={{ background: 'var(--paper)', color: 'var(--ink)', minHeight: '100vh' }}>
      <TopNav compact />
      <Stepper current={3} />

      <form onSubmit={handlePay}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', minHeight: 720 }}>
          <div style={{ padding: '48px 56px' }}>
            <h2 className="serif" style={{ fontSize: 40, margin: 0, fontWeight: 500 }}>Passenger & payment</h2>
            <p className="serif" style={{ fontSize: 17, color: 'var(--muted)', margin: '8px 0 36px' }}>
              We don't add fees. The price below is the price you pay.
            </p>

            <div className="eyebrow" style={{ marginBottom: 14 }}>PASSENGER · 1 OF 1</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 36 }}>
              {[
                ['First name', 'firstName', form.firstName],
                ['Last name',  'lastName',  form.lastName],
                ['Email',      'email',     form.email],
                ['Mobile',     'mobile',    form.mobile],
                ['Date of birth', 'dob',   form.dob],
                ['Government ID', null,    'Not required'],
              ].map(([l, key, value]) => (
                <div key={l} style={{ borderBottom: '1px solid var(--ink)', paddingBottom: 8 }}>
                  <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>{l}</div>
                  {key ? (
                    <input
                      value={value}
                      onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                      className="serif"
                      style={{
                        border: 'none', background: 'transparent', outline: 'none',
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: 22, color: 'var(--ink)', padding: 0, width: '100%', marginTop: 4,
                      }}
                    />
                  ) : (
                    <div className="serif" style={{ fontSize: 22, marginTop: 4, color: 'var(--muted)' }}>{value}</div>
                  )}
                </div>
              ))}
            </div>

            <div className="eyebrow" style={{ marginBottom: 14 }}>PAYMENT</div>
            <div style={{ border: '1px solid var(--ink)', padding: 24 }}>
              <div style={{ display: 'flex', gap: 24, marginBottom: 24 }}>
                {['Card', 'Apple Pay', 'Interac'].map(m => (
                  <div key={m} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }} onClick={() => setPayMethod(m)}>
                    <div style={{
                      width: 14, height: 14, borderRadius: '50%',
                      border: '1px solid var(--ink)',
                      background: payMethod === m ? 'var(--ink)' : 'transparent',
                    }} />
                    <span className="serif" style={{ fontSize: 16 }}>{m}</span>
                  </div>
                ))}
              </div>
              {payMethod === 'Card' && (
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 20 }}>
                  {[['Card number', '•••• •••• •••• 4242'], ['Expiry', '08 / 28'], ['CVC', '•••']].map(([l, v]) => (
                    <div key={l} style={{ borderBottom: '1px solid var(--rule)', paddingBottom: 8 }}>
                      <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>{l}</div>
                      <div className="mono tnum" style={{ fontSize: 17, marginTop: 4 }}>{v}</div>
                    </div>
                  ))}
                </div>
              )}
              {payMethod !== 'Card' && (
                <div className="serif" style={{ fontSize: 16, color: 'var(--muted)', padding: '12px 0' }}>
                  {payMethod === 'Apple Pay' ? 'Confirm with Face ID or Touch ID.' : 'You will be redirected to Interac Online.'}
                </div>
              )}
            </div>

            <div style={{ marginTop: 28, display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <div style={{ width: 14, height: 14, border: '1px solid var(--ink)', background: 'var(--ink)', marginTop: 4, flexShrink: 0 }} />
              <p className="serif" style={{ fontSize: 14, color: 'var(--muted)', margin: 0, maxWidth: 460 }}>
                Free cancellation up to 24 hours before departure. After that, your fare becomes a credit toward any future ride.
              </p>
            </div>

            <button type="submit" className="btn btn-accent" style={{ marginTop: 32, padding: '18px 36px', fontSize: 13 }}>
              Pay ${total} and confirm seat →
            </button>
          </div>

          {/* Order summary */}
          <div style={{ padding: '48px 36px', borderLeft: '1px solid var(--rule)', background: 'var(--cream)' }}>
            <div className="mono" style={{ fontSize: 9, letterSpacing: '0.2em', color: 'var(--muted)' }}>ORDER SUMMARY</div>
            <div className="serif" style={{ fontSize: 26, fontWeight: 600, marginTop: 14 }}>Toronto → Montréal</div>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--muted)', marginTop: 6 }}>
              SAT 09 MAY · {dep.dep} · COACH C-202
            </div>

            <div className="stub" style={{ margin: '20px 0' }} />

            {[['Seat', `${seat} — window`], ['Passenger', `${form.firstName[0]}. ${form.lastName}`], ['Reference', 'RT-2H7K9P']].map(([l, v]) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 14 }}>
                <span className="serif" style={{ color: 'var(--muted)' }}>{l}</span>
                <span className="serif">{v}</span>
              </div>
            ))}

            <div style={{ height: 1, background: 'var(--rule)', margin: '20px 0' }} />

            {[['Adult fare', `$${fare}.00`], ['Booking fee', '$0.00'], [`Taxes (HST)`, `$${tax}`]].map(([l, v]) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 14 }}>
                <span className="serif" style={{ color: 'var(--muted)' }}>{l}</span>
                <span className="mono tnum">{v}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 0', borderTop: '1px solid var(--ink)', marginTop: 8 }}>
              <span className="serif" style={{ fontSize: 18, fontWeight: 600 }}>Total due</span>
              <span className="serif tnum" style={{ fontSize: 28, fontWeight: 600 }}>${total}</span>
            </div>

            <div style={{ marginTop: 24, padding: 16, background: 'var(--paper)', border: '1px solid var(--rule)' }}>
              <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--accent)' }}>● ON-TIME GUARANTEE</div>
              <p className="serif" style={{ fontSize: 14, color: 'var(--ink-2)', margin: '8px 0 0', lineHeight: 1.45 }}>
                If we depart more than 15 minutes late, your next ride is on us.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
