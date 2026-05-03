// Homepage variations + mobile homepage.
// Desktop: 1440 wide. Mobile: 390 wide.

// ─────────────────────────────────────────────────
// Variation A — Editorial poster
// Big serif headline, asymmetric grid, photo right
// ─────────────────────────────────────────────────
const HomeA = () => (
  <div className="rt-paper">
    <TopNav active="Book" />
    <div style={{ padding: '0 48px' }}>
      {/* Hero */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 48, padding: '64px 0 48px', borderBottom: '1px solid var(--rule)' }}>
        <div>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', color: 'var(--muted)', marginBottom: 32 }}>
            № 014 — TORONTO ⇌ MONTRÉAL
          </div>
          <h1 className="serif" style={{ fontSize: 92, lineHeight: 0.96, margin: 0, fontWeight: 500, letterSpacing: '-0.02em' }}>
            Two cities,<br />
            <em style={{ fontWeight: 400 }}>one quiet</em><br />
            road between.
          </h1>
          <p className="serif" style={{ fontSize: 20, lineHeight: 1.5, marginTop: 28, maxWidth: 460, color: 'var(--ink-2)' }}>
            A coach line run with the precision of a railway and the patience of a long Canadian highway. Departures every two hours, fares from $39.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 36 }}>
            <button className="btn btn-fill">Find a seat <span>→</span></button>
            <button className="btn">View schedule</button>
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

      {/* Search bar — full width below hero */}
      <div style={{ padding: '32px 0', borderBottom: '1px solid var(--rule)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr auto', gap: 0, alignItems: 'end' }}>
          {[
            ['From', 'Toronto, ON'],
            ['To', 'Montréal, QC'],
            ['Departure', 'Sat, 09 May'],
            ['Passengers', '1 adult'],
          ].map(([l, v], i) => (
            <div key={l} className="field" style={{ padding: '12px 24px', borderRight: i < 3 ? '1px solid var(--rule)' : 'none', borderLeft: i === 0 ? '1px solid var(--rule)' : 'none' }}>
              <label>{l}</label>
              <span className="serif val">{v}</span>
            </div>
          ))}
          <button className="btn btn-accent" style={{ height: 64, padding: '0 28px' }}>Search →</button>
        </div>
      </div>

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
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.16em', color: 'var(--muted)' }}>VIEW FULL SCHEDULE →</span>
        </div>
        <div style={{ borderTop: '1px solid var(--ink)' }}>
          {[
            ['06:30', '13:00', 'YTO → YMQ', '$39', '12 seats'],
            ['08:30', '15:00', 'YTO → YMQ', '$39', '4 seats'],
            ['10:30', '17:00', 'YTO → YMQ', '$45', '24 seats'],
            ['12:30', '19:00', 'YTO → YMQ', '$45', 'Sold out', true],
            ['14:30', '21:00', 'YTO → YMQ', '$49', '18 seats'],
          ].map((row, i) => (
            <div key={i} style={{
              display: 'grid', gridTemplateColumns: '120px 120px 1fr 120px 140px 80px',
              padding: '20px 0', borderBottom: '1px solid var(--rule)', alignItems: 'center',
              opacity: row[5] ? 0.4 : 1,
            }}>
              <span className="mono tnum" style={{ fontSize: 22, fontWeight: 500 }}>{row[0]}</span>
              <span className="mono tnum" style={{ fontSize: 14, color: 'var(--muted)' }}>↓ {row[1]}</span>
              <span className="serif" style={{ fontSize: 20 }}>Toronto Union → Montréal Berri</span>
              <span className="mono tnum" style={{ fontSize: 14, color: 'var(--muted)' }}>{row[2]}</span>
              <span className="serif" style={{ fontSize: 22, fontWeight: 600, color: row[5] ? 'var(--muted)' : 'var(--ink)' }}>{row[3]}</span>
              <span className="mono" style={{ fontSize: 11, letterSpacing: '0.14em', color: row[5] ? 'var(--muted)' : 'var(--accent)', textAlign: 'right' }}>{row[4]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    <Footer />
  </div>
);

// ─────────────────────────────────────────────────
// Variation B — Departure board / timetable
// Type-led, dark hero, scheduled feel
// ─────────────────────────────────────────────────
const HomeB = () => (
  <div className="rt-paper">
    <TopNav active="Book" />
    {/* Dark departure-board hero */}
    <div style={{ background: 'var(--ink)', color: 'var(--cream)', padding: '56px 48px 48px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 48 }}>
        <div className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', color: 'rgba(242,235,221,0.55)' }}>
          DEPARTURE BOARD · 09 MAY · 09:14 EDT
        </div>
        <div className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', color: 'rgba(242,235,221,0.55)' }}>
          ROUTE 014 · TORONTO ⇌ MONTRÉAL
        </div>
      </div>
      <h1 className="serif" style={{ fontSize: 120, lineHeight: 0.92, margin: 0, fontWeight: 500, letterSpacing: '-0.03em' }}>
        Booked.<br />
        <span style={{ color: 'rgba(242,235,221,0.4)' }}>Boarded.</span> <span style={{ fontStyle: 'italic', fontWeight: 400 }}>On time.</span>
      </h1>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 56, paddingTop: 24, borderTop: '1px solid rgba(242,235,221,0.2)' }}>
        <p className="serif" style={{ fontSize: 18, lineHeight: 1.5, maxWidth: 380, color: 'rgba(242,235,221,0.75)' }}>
          A scheduled coach service between two cities. Quiet seats, working wifi, and a driver who has done this run for a decade.
        </p>
        <div className="mono tnum" style={{ fontSize: 11, letterSpacing: '0.16em', color: 'rgba(242,235,221,0.7)', textAlign: 'right' }}>
          14 DEPARTURES DAILY<br />
          365 DAYS A YEAR<br />
          $39 ONE-WAY · NO FEES
        </div>
      </div>
    </div>

    {/* Search panel — sits half over the dark band */}
    <div style={{ padding: '0 48px', marginTop: -36 }}>
      <div style={{ background: 'var(--paper)', border: '1px solid var(--ink)', padding: 4 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr auto', alignItems: 'stretch' }}>
          {[
            ['Origin', 'Toronto Union'],
            ['Destination', 'Montréal Berri'],
            ['Date', 'Sat, 09 May 2026'],
            ['Travellers', '1 adult · 0 child'],
          ].map(([l, v], i) => (
            <div key={l} className="field" style={{ padding: '18px 22px', borderRight: i < 3 ? '1px solid var(--rule)' : 'none' }}>
              <label>{l}</label>
              <span className="serif val">{v}</span>
            </div>
          ))}
          <button className="btn btn-accent" style={{ padding: '0 36px', borderRadius: 0 }}>Search seats →</button>
        </div>
      </div>
    </div>

    {/* Live board */}
    <div style={{ padding: '64px 48px 48px' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 24 }}>
        <h2 className="serif" style={{ fontSize: 36, margin: 0, fontWeight: 500 }}>Today's board</h2>
        <span className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', color: 'var(--muted)' }}>● LIVE · UPDATED 09:14</span>
      </div>
      <div style={{ borderTop: '2px solid var(--ink)', borderBottom: '1px solid var(--ink)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '90px 90px 1fr 100px 110px 100px 100px', padding: '10px 0', borderBottom: '1px solid var(--ink)' }}>
          {['DEP', 'ARR', 'ROUTE', 'COACH', 'STATUS', 'FARE', 'SEATS'].map((h) => (
            <span key={h} className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>{h}</span>
          ))}
        </div>
        {[
          ['06:30', '13:00', 'Toronto Union → Montréal Berri', 'C-204', 'Departed', '$39', '—'],
          ['08:30', '15:00', 'Toronto Union → Montréal Berri', 'C-118', 'Boarding', '$39', '4'],
          ['10:30', '17:00', 'Toronto Union → Montréal Berri', 'C-202', 'On time', '$45', '24'],
          ['12:30', '19:00', 'Toronto Union → Montréal Berri', 'C-117', 'On time', '$45', '0'],
          ['14:30', '21:00', 'Toronto Union → Montréal Berri', 'C-205', 'On time', '$49', '18'],
          ['16:30', '23:00', 'Toronto Union → Montréal Berri', 'C-119', 'On time', '$49', '32'],
          ['07:30', '14:00', 'Montréal Berri → Toronto Union', 'C-201', 'Departed', '$39', '—'],
        ].map((r, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '90px 90px 1fr 100px 110px 100px 100px',
            padding: '14px 0', borderBottom: '1px dashed var(--rule)', alignItems: 'center',
          }}>
            <span className="mono tnum" style={{ fontSize: 18, fontWeight: 500 }}>{r[0]}</span>
            <span className="mono tnum" style={{ fontSize: 14, color: 'var(--muted)' }}>{r[1]}</span>
            <span className="serif" style={{ fontSize: 18 }}>{r[2]}</span>
            <span className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>{r[3]}</span>
            <span className="mono" style={{ fontSize: 11, letterSpacing: '0.14em',
              color: r[4] === 'On time' ? 'var(--sage)' : r[4] === 'Boarding' ? 'var(--accent)' : 'var(--muted)' }}>
              ● {r[4].toUpperCase()}
            </span>
            <span className="mono tnum" style={{ fontSize: 14, fontWeight: 500 }}>{r[5]}</span>
            <span className="mono tnum" style={{ fontSize: 12, color: r[6] === '0' ? 'var(--accent)' : 'var(--muted)' }}>{r[6] === '0' ? 'SOLD OUT' : r[6]}</span>
          </div>
        ))}
      </div>
    </div>
    <Footer />
  </div>
);

// ─────────────────────────────────────────────────
// Variation C — Ticket-stub
// A printed ticket as the hero. Most "classic".
// ─────────────────────────────────────────────────
const HomeC = () => (
  <div className="rt-cream">
    <TopNav active="Book" />
    <div style={{ padding: '64px 48px 48px' }}>
      <div className="eyebrow" style={{ marginBottom: 16 }}>EST. 2014 · ONTARIO & QUÉBEC</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 540px', gap: 56, alignItems: 'center' }}>
        <div>
          <h1 className="serif" style={{ fontSize: 80, lineHeight: 1.0, margin: 0, fontWeight: 500, letterSpacing: '-0.02em' }}>
            The 6:30 to<br />
            <em style={{ fontWeight: 400 }}>Montréal</em><br />
            still leaves at 6:30.
          </h1>
          <p className="serif" style={{ fontSize: 19, lineHeight: 1.55, marginTop: 28, color: 'var(--ink-2)', maxWidth: 460 }}>
            Twelve years on the same two roads. We don't run flash sales, we don't oversell, and we don't add fees at checkout. Just the bus, on time.
          </p>
          <div style={{ marginTop: 36, display: 'flex', alignItems: 'center', gap: 20 }}>
            <button className="btn btn-fill">Book a seat — $39 →</button>
            <span className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', color: 'var(--muted)' }}>NEXT DEPARTURE 10:30</span>
          </div>
        </div>

        {/* The ticket */}
        <div style={{ position: 'relative', filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.06))' }}>
          <div style={{ background: 'var(--paper)', border: '1px solid var(--ink)', padding: '28px 32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <Logo size={13} tagline={false} />
              <span className="mono" style={{ fontSize: 9, letterSpacing: '0.2em', color: 'var(--muted)' }}>COACH TICKET · 014</span>
            </div>
            <div style={{ height: 1, background: 'var(--ink)', margin: '12px 0 20px' }} />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <div>
                <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>FROM</div>
                <div className="serif" style={{ fontSize: 38, fontWeight: 600, lineHeight: 1, marginTop: 6 }}>Toronto</div>
                <div className="mono tnum" style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>UNION · YTO · 06:30</div>
              </div>
              <svg width="40" height="20" viewBox="0 0 40 20"><path d="M0 10 H34 M28 4 L34 10 L28 16" stroke="var(--ink)" strokeWidth="1" fill="none" /></svg>
              <div style={{ textAlign: 'right' }}>
                <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>TO</div>
                <div className="serif" style={{ fontSize: 38, fontWeight: 600, lineHeight: 1, marginTop: 6 }}>Montréal</div>
                <div className="mono tnum" style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>BERRI · YMQ · 13:00</div>
              </div>
            </div>

            <div className="stub" />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, padding: '16px 0 4px' }}>
              {[['DATE', 'Sat 09 May'], ['SEAT', '14A · Window'], ['COACH', 'C-204'], ['FARE', '$39.00']].map(([l, v]) => (
                <div key={l}>
                  <div className="mono" style={{ fontSize: 8, letterSpacing: '0.18em', color: 'var(--muted)' }}>{l}</div>
                  <div className="serif" style={{ fontSize: 15, marginTop: 4, fontWeight: 500 }}>{v}</div>
                </div>
              ))}
            </div>

            {/* Stub barcode */}
            <div style={{ display: 'flex', gap: 1, alignItems: 'flex-end', height: 28, marginTop: 18 }}>
              {Array.from({length: 60}).map((_, i) => (
                <div key={i} style={{ width: 2, height: `${30 + (i*7%70)}%`, background: 'var(--ink)' }} />
              ))}
            </div>
          </div>
          <div className="mono" style={{
            position: 'absolute', top: -10, right: 24, background: 'var(--cream)',
            padding: '2px 10px', fontSize: 9, letterSpacing: '0.22em', color: 'var(--accent)',
            border: '1px solid var(--accent)',
          }}>SAMPLE</div>
        </div>
      </div>

      {/* Inline search */}
      <div style={{ marginTop: 72, padding: '20px 0', borderTop: '1px solid var(--ink)', borderBottom: '1px solid var(--ink)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr auto', gap: 0, alignItems: 'center' }}>
          {[['From', 'Toronto, ON'], ['To', 'Montréal, QC'], ['Departure', 'Sat, 09 May'], ['Return', 'Optional']].map(([l, v], i) => (
            <div key={l} style={{ padding: '0 24px', borderRight: i < 3 ? '1px solid var(--rule)' : 'none' }}>
              <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>{l}</div>
              <div className="serif" style={{ fontSize: 22, marginTop: 4 }}>{v}</div>
            </div>
          ))}
          <button className="btn btn-accent" style={{ padding: '14px 28px' }}>Search →</button>
        </div>
      </div>

      {/* Editorial blocks */}
      <div style={{ padding: '72px 0', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 40 }}>
        {[
          ['I.', 'Punctual', 'In 2025, 94.6% of our coaches departed within five minutes of their scheduled time. We measure ourselves against the railway, not the highway.'],
          ['II.', 'Honest', 'One fare per route, set in January and held all year. No demand pricing, no sale events, no resort fee at checkout.'],
          ['III.', 'Patient', 'A six-and-a-half-hour ride between Toronto and Montréal, with one stop in Kingston for tea and a cigarette. The same it has always been.'],
        ].map(([n, t, b]) => (
          <div key={n}>
            <div className="serif" style={{ fontSize: 32, fontStyle: 'italic', color: 'var(--accent)', marginBottom: 16, fontWeight: 400 }}>{n}</div>
            <div className="serif" style={{ fontSize: 28, marginBottom: 12, fontWeight: 600 }}>{t}</div>
            <p className="serif" style={{ fontSize: 16, lineHeight: 1.55, color: 'var(--ink-2)', margin: 0 }}>{b}</p>
          </div>
        ))}
      </div>
    </div>
    <Footer />
  </div>
);

// ─────────────────────────────────────────────────
// Mobile homepage — single canonical version
// ─────────────────────────────────────────────────
const HomeMobile = () => (
  <MobileShell>
    <div style={{ padding: '8px 22px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Logo size={12} tagline={false} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {[1,2,3].map(i => <div key={i} style={{ width: 18, height: 1, background: 'var(--ink)' }} />)}
      </div>
    </div>
    <div style={{ flex: 1, padding: '16px 22px', overflow: 'hidden' }}>
      <div className="mono" style={{ fontSize: 9, letterSpacing: '0.2em', color: 'var(--muted)', marginBottom: 14 }}>
        № 014 — TORONTO ⇌ MONTRÉAL
      </div>
      <h1 className="serif" style={{ fontSize: 44, lineHeight: 0.98, margin: 0, fontWeight: 500, letterSpacing: '-0.02em' }}>
        Two cities,<br /><em style={{ fontWeight: 400 }}>one quiet</em><br />road between.
      </h1>

      <div style={{ marginTop: 24, border: '1px solid var(--ink)', background: 'var(--paper)' }}>
        {[['From', 'Toronto, ON'], ['To', 'Montréal, QC'], ['Date', 'Sat, 09 May'], ['Travellers', '1 adult']].map(([l, v], i) => (
          <div key={l} style={{ padding: '12px 16px', borderBottom: i < 3 ? '1px solid var(--rule)' : 'none' }}>
            <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>{l}</div>
            <div className="serif" style={{ fontSize: 18, marginTop: 2 }}>{v}</div>
          </div>
        ))}
      </div>
      <button className="btn btn-accent" style={{ width: '100%', justifyContent: 'center', marginTop: 12, padding: '16px 0' }}>Search seats →</button>

      <div style={{ marginTop: 28 }}>
        <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)', marginBottom: 12 }}>NEXT DEPARTURES</div>
        <div style={{ borderTop: '1px solid var(--ink)' }}>
          {[['10:30', '$45', '24 seats'], ['12:30', '$45', 'Sold out', true], ['14:30', '$49', '18 seats']].map((r, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '60px 1fr auto', padding: '12px 0', borderBottom: '1px solid var(--rule)', opacity: r[3] ? 0.4 : 1 }}>
              <span className="mono tnum" style={{ fontSize: 18, fontWeight: 500 }}>{r[0]}</span>
              <span className="serif" style={{ fontSize: 15 }}>YTO → YMQ</span>
              <span className="serif" style={{ fontSize: 16, fontWeight: 600 }}>{r[1]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </MobileShell>
);

Object.assign(window, { HomeA, HomeB, HomeC, HomeMobile });
