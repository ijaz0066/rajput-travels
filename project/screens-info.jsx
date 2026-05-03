// Info pages — Schedule, Fares, About, Contact/FAQ.

// ─────────────────────────────────────────────────
// Schedule (Bus timings)
// ─────────────────────────────────────────────────
const Schedule = () => {
  const tor2mtl = [
    ['06:30', '13:00', '6h 30m', 'Direct', 'Daily', 'C-204', 'On time'],
    ['08:30', '15:00', '6h 30m', 'Direct', 'Daily', 'C-118', 'On time'],
    ['10:30', '17:00', '6h 30m', 'Direct', 'Daily', 'C-202', 'On time'],
    ['12:30', '19:30', '7h 00m', 'Stops in Kingston', 'Mon — Fri', 'C-117', 'On time'],
    ['14:30', '21:00', '6h 30m', 'Direct', 'Daily', 'C-205', 'On time'],
    ['16:30', '23:00', '6h 30m', 'Direct', 'Daily', 'C-119', 'On time'],
    ['18:30', '01:00', '6h 30m', 'Overnight', 'Fri, Sat', 'C-220', 'New'],
  ];
  const mtl2tor = [
    ['07:30', '14:00', '6h 30m', 'Direct', 'Daily', 'C-201'],
    ['09:30', '16:00', '6h 30m', 'Direct', 'Daily', 'C-115'],
    ['11:30', '18:00', '6h 30m', 'Direct', 'Daily', 'C-203'],
    ['13:30', '20:30', '7h 00m', 'Stops in Kingston', 'Mon — Fri', 'C-114'],
    ['15:30', '22:00', '6h 30m', 'Direct', 'Daily', 'C-206'],
    ['17:30', '00:00', '6h 30m', 'Direct', 'Daily', 'C-120'],
  ];

  const Table = ({ rows, dir }) => (
    <div style={{ marginBottom: 64 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18 }}>
        <h3 className="serif" style={{ fontSize: 32, margin: 0, fontWeight: 500 }}>{dir}</h3>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.16em', color: 'var(--muted)' }}>{rows.length} DEPARTURES</span>
      </div>
      <div style={{ borderTop: '2px solid var(--ink)', borderBottom: '1px solid var(--ink)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '110px 110px 110px 1.4fr 1fr 110px 100px', padding: '12px 0', borderBottom: '1px solid var(--ink)' }}>
          {['DEPART', 'ARRIVE', 'DURATION', 'NOTES', 'OPERATING DAYS', 'COACH', 'STATUS'].map((h) => (
            <span key={h} className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>{h}</span>
          ))}
        </div>
        {rows.map((r, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '110px 110px 110px 1.4fr 1fr 110px 100px', padding: '18px 0', borderBottom: '1px dashed var(--rule)', alignItems: 'center' }}>
            <span className="mono tnum" style={{ fontSize: 22, fontWeight: 500 }}>{r[0]}</span>
            <span className="mono tnum" style={{ fontSize: 16, color: 'var(--muted)' }}>{r[1]}</span>
            <span className="mono tnum" style={{ fontSize: 13, color: 'var(--muted)' }}>{r[2]}</span>
            <span className="serif" style={{ fontSize: 17 }}>{r[3]}</span>
            <span className="serif" style={{ fontSize: 15, color: 'var(--muted)' }}>{r[4]}</span>
            <span className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>{r[5]}</span>
            {r[6] && (
              <span className="mono" style={{ fontSize: 9, letterSpacing: '0.16em', color: r[6] === 'New' ? 'var(--accent)' : 'var(--sage)' }}>● {r[6].toUpperCase()}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="rt-paper">
      <TopNav active="Schedule" />
      <div style={{ padding: '64px 48px 32px', borderBottom: '1px solid var(--rule)', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 48, alignItems: 'end' }}>
        <div>
          <div className="eyebrow">SCHEDULE · 2026 SEASON · EFFECTIVE 01 JAN</div>
          <h1 className="serif" style={{ fontSize: 80, lineHeight: 0.98, margin: '12px 0 0', fontWeight: 500, letterSpacing: '-0.02em' }}>
            The same departures,<br />
            <em style={{ fontWeight: 400 }}>365</em> days a year.
          </h1>
        </div>
        <p className="serif" style={{ fontSize: 17, lineHeight: 1.55, color: 'var(--ink-2)', margin: 0 }}>
          We publish our timetable in January and we don't change it. Holidays included. The only addition for 2026 is the Friday-Saturday overnight, which leaves Toronto at 18:30 and arrives in Montréal at 01:00.
        </p>
      </div>

      <div style={{ padding: '48px 48px 32px', display: 'flex', gap: 24, borderBottom: '1px solid var(--rule)' }}>
        {[['Direction', 'Toronto → Montréal'], ['Date', 'Saturday, 09 May 2026'], ['Display', 'All departures']].map(([l, v]) => (
          <div key={l} style={{ flex: 1, padding: '14px 20px', border: '1px solid var(--ink)' }}>
            <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>{l}</div>
            <div className="serif" style={{ fontSize: 19, marginTop: 4 }}>{v}</div>
          </div>
        ))}
      </div>

      <div style={{ padding: '56px 48px' }}>
        <Table rows={tor2mtl} dir="Toronto → Montréal" />
        <Table rows={mtl2tor} dir="Montréal → Toronto" />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 32, padding: '32px 0', borderTop: '1px solid var(--ink)' }}>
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
  );
};

// ─────────────────────────────────────────────────
// Fares
// ─────────────────────────────────────────────────
const Fares = () => (
  <div className="rt-paper">
    <TopNav active="Fares" />
    <div style={{ padding: '64px 48px 24px', borderBottom: '1px solid var(--rule)' }}>
      <div className="eyebrow">FARES · 2026 · ALL TAXES INCLUDED</div>
      <h1 className="serif" style={{ fontSize: 80, lineHeight: 1, margin: '12px 0 0', fontWeight: 500, letterSpacing: '-0.02em' }}>
        One price, set in <em style={{ fontWeight: 400 }}>January.</em>
      </h1>
      <p className="serif" style={{ fontSize: 18, color: 'var(--ink-2)', maxWidth: 640, marginTop: 18 }}>
        We don't run sales, surge our prices, or charge extra at the door. The fare you see today is the fare in February, July, and Christmas Eve.
      </p>
    </div>

    <div style={{ padding: '56px 48px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0 }}>
      {[
        { tag: 'STANDARD', name: 'Standard', price: 39, dep: 'Early & late departures',
          inc: ['Reserved seat (your choice)', 'Free wifi & power', 'One bag (23 kg) + carry-on', 'Free changes till 24h before'], best: false },
        { tag: 'PEAK', name: 'Peak', price: 45, dep: 'Midday & weekend',
          inc: ['Everything in Standard', 'Boarding 5 min earlier', 'Tea & water on the coach', 'Quiet zone (rows 1–4)'], best: true },
        { tag: 'PEAK PLUS', name: 'Peak Plus', price: 49, dep: 'Friday afternoons & overnight',
          inc: ['Everything in Peak', 'Window seat guaranteed', 'Two bags (46 kg total)', 'Priority boarding'], best: false },
      ].map((p) => (
        <div key={p.name} style={{
          padding: '40px 32px',
          border: '1px solid var(--ink)',
          borderRight: 'none',
          background: p.best ? 'var(--ink)' : 'var(--paper)',
          color: p.best ? 'var(--cream)' : 'var(--ink)',
          position: 'relative',
        }}>
          {p.best && (
            <span className="mono" style={{ position: 'absolute', top: -10, left: 32, background: 'var(--accent)', color: 'var(--cream)', padding: '3px 10px', fontSize: 9, letterSpacing: '0.2em' }}>
              MOST CHOSEN
            </span>
          )}
          <div className="mono" style={{ fontSize: 9, letterSpacing: '0.2em', color: p.best ? 'rgba(242,235,221,0.6)' : 'var(--muted)' }}>{p.tag}</div>
          <div className="serif" style={{ fontSize: 38, fontWeight: 600, marginTop: 14 }}>{p.name}</div>
          <div className="serif tnum" style={{ fontSize: 86, fontWeight: 500, lineHeight: 1, marginTop: 18, letterSpacing: '-0.03em' }}>
            ${p.price}
          </div>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: p.best ? 'rgba(242,235,221,0.6)' : 'var(--muted)', marginTop: 8 }}>ONE-WAY · TAX INCLUDED</div>
          <p className="serif" style={{ fontSize: 14, color: p.best ? 'rgba(242,235,221,0.7)' : 'var(--muted)', margin: '6px 0 24px' }}>{p.dep}</p>
          <div style={{ height: 1, background: p.best ? 'rgba(242,235,221,0.2)' : 'var(--rule)', marginBottom: 18 }} />
          {p.inc.map((it) => (
            <div key={it} className="serif" style={{ fontSize: 15, padding: '6px 0', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <span style={{ color: p.best ? 'var(--cream)' : 'var(--accent)' }}>—</span>
              <span>{it}</span>
            </div>
          ))}
          <button className="btn" style={{
            width: '100%', justifyContent: 'center', marginTop: 24,
            background: p.best ? 'var(--cream)' : 'var(--ink)',
            color: p.best ? 'var(--ink)' : 'var(--cream)',
            borderColor: p.best ? 'var(--cream)' : 'var(--ink)',
          }}>Choose {p.name} →</button>
        </div>
      ))}
      <div style={{ borderRight: '1px solid var(--ink)' }} />
    </div>

    {/* Add-ons */}
    <div style={{ padding: '32px 48px 64px' }}>
      <div className="eyebrow" style={{ marginBottom: 16 }}>EXTRAS · OPTIONAL</div>
      <div style={{ borderTop: '1px solid var(--ink)' }}>
        {[
          ['Extra bag (23 kg)', 'Add at booking or at the door — same price.', '$8'],
          ['Pet on board', 'In a carrier, under the seat. Limited to two per coach.', '$12'],
          ['Bicycle', 'Folded or boxed; loaded by the driver into the rear hold.', '$10'],
          ['Group of 6 or more', 'One booking, one invoice. Email groups@rajputtravels.ca', '−10%'],
          ['Student & senior', 'Year-round 15% off Standard fare. Bring an ID.', '−15%'],
        ].map(([t, b, p]) => (
          <div key={t} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 100px', padding: '20px 0', borderBottom: '1px solid var(--rule)', alignItems: 'center', gap: 24 }}>
            <span className="serif" style={{ fontSize: 20, fontWeight: 600 }}>{t}</span>
            <span className="serif" style={{ fontSize: 15, color: 'var(--muted)' }}>{b}</span>
            <span className="serif tnum" style={{ fontSize: 24, fontWeight: 600, textAlign: 'right' }}>{p}</span>
          </div>
        ))}
      </div>
    </div>
    <Footer />
  </div>
);

// ─────────────────────────────────────────────────
// About
// ─────────────────────────────────────────────────
const About = () => (
  <div className="rt-cream">
    <TopNav active="About" />
    <div style={{ padding: '80px 48px 64px', borderBottom: '1px solid var(--rule)' }}>
      <div className="eyebrow">ABOUT · EST. 2014</div>
      <h1 className="serif" style={{ fontSize: 96, lineHeight: 0.96, margin: '16px 0 0', fontWeight: 500, letterSpacing: '-0.02em', maxWidth: 1100 }}>
        We bought one used coach<br />in <em style={{ fontWeight: 400 }}>2014.</em> Now we run twelve.
      </h1>
    </div>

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
      <div className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', color: 'rgba(242,235,221,0.5)', marginBottom: 32 }}>BY THE NUMBERS · 2025</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 48 }}>
        {[
          ['12', 'Coaches in service'],
          ['94.6%', 'On-time departure rate'],
          ['181,402', 'Passengers carried'],
          ['0', 'Passenger injuries'],
        ].map(([n, l]) => (
          <div key={l}>
            <div className="serif tnum" style={{ fontSize: 80, fontWeight: 500, lineHeight: 1, letterSpacing: '-0.03em' }}>{n}</div>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', color: 'rgba(242,235,221,0.65)', marginTop: 12 }}>{l.toUpperCase()}</div>
          </div>
        ))}
      </div>
    </div>

    {/* Timeline */}
    <div style={{ padding: '72px 48px' }}>
      <div className="eyebrow" style={{ marginBottom: 18 }}>TIMELINE</div>
      <div style={{ borderTop: '1px solid var(--ink)' }}>
        {[
          ['2014', 'One used MCI coach. Mississauga garage. First trip Toronto → Montréal on 04 March, six passengers.'],
          ['2017', 'Second coach. Hired our first non-family driver, Joginder Singh, who still drives the 06:30.'],
          ['2019', 'Five coaches. Daily service in both directions. Moved into our current garage on Dixie Road.'],
          ['2022', 'Switched the entire fleet to the same model coach so any mechanic can fix any bus.'],
          ['2025', 'Twelve coaches. 94.6% on-time. Began work on a Toronto–Ottawa route, scheduled for autumn 2026.'],
        ].map((r, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '120px 1fr', padding: '24px 0', borderBottom: '1px solid var(--rule)', gap: 32, alignItems: 'baseline' }}>
            <span className="serif tnum" style={{ fontSize: 36, fontWeight: 600 }}>{r[0]}</span>
            <p className="serif" style={{ fontSize: 18, lineHeight: 1.5, color: 'var(--ink-2)', margin: 0 }}>{r[1]}</p>
          </div>
        ))}
      </div>
    </div>

    {/* Pull quote */}
    <div style={{ padding: '32px 48px 80px' }}>
      <div className="serif" style={{ fontSize: 44, lineHeight: 1.25, fontWeight: 400, fontStyle: 'italic', maxWidth: 1000, color: 'var(--ink)' }}>
        "A bus company is a promise to be somewhere at a certain hour. Our only job is to keep it."
      </div>
      <div className="mono" style={{ fontSize: 10, letterSpacing: '0.2em', color: 'var(--muted)', marginTop: 24 }}>— DEVRAJ RAJPUT, FOUNDER</div>
    </div>
    <Footer />
  </div>
);

// ─────────────────────────────────────────────────
// Contact / FAQ
// ─────────────────────────────────────────────────
const Contact = () => (
  <div className="rt-paper">
    <TopNav active="Contact" />
    <div style={{ padding: '72px 48px 32px', borderBottom: '1px solid var(--rule)', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 48, alignItems: 'end' }}>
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

    <div style={{ padding: '56px 48px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 32, borderBottom: '1px solid var(--rule)' }}>
      {[
        ['Telephone', '+1 (905) 555 0142', 'Mon — Sun · 06:00 — 23:00 ET'],
        ['Email', 'hello@rajputtravels.ca', 'Reply within 4 hours, always.'],
        ['Garage & office', '2840 Dixie Road, Mississauga', 'Drop in for lost & found, 09:00 — 17:00.'],
      ].map(([t, b, c]) => (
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
          {[['Your name', 'Aarav Rajput'], ['Email', 'aarav@example.com']].map(([l, v]) => (
            <div key={l} style={{ borderBottom: '1px solid var(--ink)', paddingBottom: 8 }}>
              <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>{l}</div>
              <div className="serif" style={{ fontSize: 22, marginTop: 4 }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24, borderBottom: '1px solid var(--ink)', paddingBottom: 8 }}>
          <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>Subject</div>
          <div className="serif" style={{ fontSize: 22, marginTop: 4 }}>Question about Friday overnight</div>
        </div>
        <div style={{ marginTop: 24, borderBottom: '1px solid var(--ink)', paddingBottom: 8, minHeight: 140 }}>
          <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>Message</div>
          <div className="serif" style={{ fontSize: 18, marginTop: 6, lineHeight: 1.5, color: 'var(--ink-2)' }}>
            I'd like to take the 18:30 overnight on Friday and return Sunday afternoon. Are bicycles allowed on the overnight, or should I plan to ship mine separately?
          </div>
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
        {[
          ['Can I change my booking?', 'Yes, free of charge up to 24 hours before departure. After that it becomes a credit toward any future ride within twelve months.'],
          ['Do you sell return tickets at a discount?', 'No. Two one-way tickets cost the same as a return ticket. We find this simpler for everyone.'],
          ['Is there wifi on board?', 'Yes, on every coach. It is reliable as far as Belleville and patchy through the Thousand Islands. Power outlets at every seat.'],
          ['What\'s your luggage allowance?', 'One checked bag up to 23 kg and one carry-on, free. Additional bags are $8 each.'],
          ['Do you operate on holidays?', 'Yes, every day of the year, including Christmas Day and New Year\'s Day. Holiday timetables match Sunday timetables.'],
          ['Where is the bus on the day?', 'The day before, you receive a text with a live tracking link. The link is good until you arrive.'],
        ].map(([q, a], i) => (
          <details key={i} open={i === 0} style={{ borderBottom: '1px solid var(--rule)', padding: '24px 0' }}>
            <summary style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', listStyle: 'none' }}>
              <span className="serif" style={{ fontSize: 22, fontWeight: 600 }}>{q}</span>
              <span className="mono" style={{ fontSize: 18 }}>{i === 0 ? '−' : '+'}</span>
            </summary>
            <p className="serif" style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--muted)', marginTop: 14, marginBottom: 0, maxWidth: 760 }}>{a}</p>
          </details>
        ))}
      </div>
    </div>
    <Footer />
  </div>
);

Object.assign(window, { Schedule, Fares, About, Contact });
