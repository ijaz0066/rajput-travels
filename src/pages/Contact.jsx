import { useState } from 'react'
import TopNav from '../components/TopNav'
import Footer from '../components/Footer'

const CONTACT_INFO = [
  ['Telephone',      '+1 (905) 555 0142',           'Mon — Sun · 06:00 — 23:00 ET'],
  ['Email',          'hello@rajputtravels.ca',       'Reply within 4 hours, always.'],
  ['Garage & office','2840 Dixie Road, Mississauga', 'Drop in for lost & found, 09:00 — 17:00.'],
]

const FAQ = [
  ['Can I change my booking?',               'Yes, free of charge up to 24 hours before departure. After that it becomes a credit toward any future ride within twelve months.'],
  ['Do you sell return tickets at a discount?','No. Two one-way tickets cost the same as a return ticket. We find this simpler for everyone.'],
  ['Is there wifi on board?',                'Yes, on every coach. It is reliable as far as Belleville and patchy through the Thousand Islands. Power outlets at every seat.'],
  ["What's your luggage allowance?",         'One checked bag up to 23 kg and one carry-on, free. Additional bags are $8 each.'],
  ['Do you operate on holidays?',            'Yes, every day of the year, including Christmas Day and New Year\'s Day. Holiday timetables match Sunday timetables.'],
  ['Where is the bus on the day?',           'The day before, you receive a text with a live tracking link. The link is good until you arrive.'],
]

export default function Contact() {
  const [open, setOpen] = useState(0)
  const [form, setForm] = useState({ name: 'Aarav Rajput', email: 'aarav@example.com', subject: 'Question about Friday overnight', message: "I'd like to take the 18:30 overnight on Friday and return Sunday afternoon. Are bicycles allowed on the overnight, or should I plan to ship mine separately?" })

  return (
    <div style={{ background: 'var(--paper)', color: 'var(--ink)', minHeight: '100vh' }}>
      <TopNav />

      {/* Header */}
      <div style={{
        padding: '72px 48px 32px', borderBottom: '1px solid var(--rule)',
        display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 48, alignItems: 'end',
      }}>
        <div>
          <div className="eyebrow">CONTACT</div>
          <h1 className="serif" style={{ fontSize: 80, lineHeight: 1, margin: '12px 0 0', fontWeight: 500, letterSpacing: '-0.02em' }}>
            Talk to a person.<br />
            <em style={{ fontWeight: 400 }}>We answer.</em>
          </h1>
        </div>
        <p className="serif" style={{ fontSize: 17, lineHeight: 1.55, color: 'var(--ink-2)', margin: 0 }}>
          The number below rings in our Mississauga office between 06:00 and 23:00, every day of the year. After hours it rings the dispatcher on duty.
        </p>
      </div>

      {/* Contact details */}
      <div style={{ padding: '56px 48px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 32, borderBottom: '1px solid var(--rule)' }}>
        {CONTACT_INFO.map(([t, b, c]) => (
          <div key={t} style={{ borderTop: '2px solid var(--ink)', paddingTop: 18 }}>
            <div className="mono" style={{ fontSize: 9, letterSpacing: '0.2em', color: 'var(--muted)' }}>{t.toUpperCase()}</div>
            <div className="serif" style={{ fontSize: 28, fontWeight: 600, marginTop: 10, lineHeight: 1.2 }}>{b}</div>
            <div className="serif" style={{ fontSize: 15, color: 'var(--muted)', marginTop: 6 }}>{c}</div>
          </div>
        ))}
      </div>

      {/* Form + map */}
      <div style={{ padding: '56px 48px', display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 56 }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 18 }}>SEND A NOTE</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            {[['Your name', 'name', form.name], ['Email', 'email', form.email]].map(([l, k, v]) => (
              <div key={l} style={{ borderBottom: '1px solid var(--ink)', paddingBottom: 8 }}>
                <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>{l}</div>
                <input
                  value={v}
                  onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))}
                  className="serif"
                  style={{
                    border: 'none', background: 'transparent', outline: 'none',
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 22, color: 'var(--ink)', padding: 0, width: '100%', marginTop: 4,
                  }}
                />
              </div>
            ))}
          </div>

          <div style={{ marginTop: 24, borderBottom: '1px solid var(--ink)', paddingBottom: 8 }}>
            <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>Subject</div>
            <input
              value={form.subject}
              onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
              className="serif"
              style={{
                border: 'none', background: 'transparent', outline: 'none',
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 22, color: 'var(--ink)', padding: 0, width: '100%', marginTop: 4,
              }}
            />
          </div>

          <div style={{ marginTop: 24, borderBottom: '1px solid var(--ink)', paddingBottom: 8, minHeight: 140 }}>
            <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>Message</div>
            <textarea
              value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              className="serif"
              style={{
                border: 'none', background: 'transparent', outline: 'none',
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 18, color: 'var(--ink-2)', padding: 0, width: '100%',
                marginTop: 6, lineHeight: 1.5, resize: 'none', minHeight: 100,
              }}
            />
          </div>

          <button className="btn btn-fill" style={{ marginTop: 24 }}>Send message →</button>
        </div>

        <div>
          <div className="ph" style={{ width: '100%', height: 360 }}>
            MAP · MISSISSAUGA OFFICE<br />2840 DIXIE ROAD
          </div>
          <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[['Toronto Union', 'Bay & Front'], ['Montréal Berri', '1717 Berri']].map(([t, b]) => (
              <div key={t} style={{ borderTop: '1px solid var(--ink)', paddingTop: 10 }}>
                <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>STOP</div>
                <div className="serif" style={{ fontSize: 18, fontWeight: 600, marginTop: 4 }}>{t}</div>
                <div className="serif" style={{ fontSize: 13, color: 'var(--muted)' }}>{b}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div style={{ padding: '0 48px 80px' }}>
        <div className="eyebrow" style={{ marginBottom: 18 }}>FREQUENTLY ASKED</div>
        <div style={{ borderTop: '1px solid var(--ink)' }}>
          {FAQ.map(([q, a], i) => (
            <div
              key={i}
              style={{ borderBottom: '1px solid var(--rule)', padding: '24px 0' }}
            >
              <div
                style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  cursor: 'pointer',
                }}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <span className="serif" style={{ fontSize: 22, fontWeight: 600 }}>{q}</span>
                <span className="mono" style={{ fontSize: 18, color: 'var(--muted)', userSelect: 'none' }}>
                  {open === i ? '−' : '+'}
                </span>
              </div>
              {open === i && (
                <p className="serif" style={{
                  fontSize: 16, lineHeight: 1.6, color: 'var(--muted)',
                  marginTop: 14, marginBottom: 0, maxWidth: 760,
                }}>{a}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}
