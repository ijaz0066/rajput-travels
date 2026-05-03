// Booking flow — search results, seat selection, checkout, confirmation.
// Each desktop screen targets 1440 wide.

// ─────────────────────────────────────────────────
// Search Results
// ─────────────────────────────────────────────────
const SearchResults = () => (
  <div className="rt-paper">
    <TopNav active="Book" compact />
    {/* Trip summary header */}
    <div style={{ padding: '24px 48px', borderBottom: '1px solid var(--rule)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--cream)' }}>
      <div style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
        <div>
          <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>FROM</div>
          <div className="serif" style={{ fontSize: 26, fontWeight: 600 }}>Toronto Union</div>
        </div>
        <svg width="32" height="14" viewBox="0 0 32 14"><path d="M0 7 H26 M22 2 L26 7 L22 12" stroke="var(--ink)" strokeWidth="1" fill="none" /></svg>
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
          <div className="serif" style={{ fontSize: 18 }}>1 adult</div>
        </div>
      </div>
      <button className="btn">Edit search</button>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 0 }}>
      {/* Filters */}
      <div style={{ padding: '32px 28px', borderRight: '1px solid var(--rule)', minHeight: 600 }}>
        <div className="mono" style={{ fontSize: 9, letterSpacing: '0.2em', color: 'var(--muted)', marginBottom: 18 }}>FILTER</div>
        {[
          ['Departure window', ['Early (06:00 — 10:00)', 'Midday (10:00 — 14:00)', 'Afternoon (14:00 — 18:00)', 'Evening (18:00 — 23:00)']],
          ['Coach amenities', ['Wifi', 'Power outlet', 'Reclining seat', 'Quiet zone']],
          ['Stops', ['Direct', 'One stop (Kingston)']],
        ].map(([title, items]) => (
          <div key={title} style={{ marginBottom: 28 }}>
            <div className="serif" style={{ fontSize: 17, fontWeight: 600, marginBottom: 12 }}>{title}</div>
            {items.map((it, i) => (
              <div key={it} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0', fontSize: 13 }}>
                <div style={{ width: 12, height: 12, border: '1px solid var(--ink)', background: i === 0 ? 'var(--ink)' : 'transparent' }} />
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

      {/* Results list */}
      <div style={{ padding: '32px 48px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24 }}>
          <h2 className="serif" style={{ fontSize: 30, margin: 0, fontWeight: 500 }}>Six departures available</h2>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.16em', color: 'var(--muted)' }}>SORT · DEPARTURE TIME ▾</span>
        </div>

        {[
          { dep: '06:30', arr: '13:00', dur: '6h 30m', price: 39, seats: 12, dir: 'Direct' },
          { dep: '08:30', arr: '15:00', dur: '6h 30m', price: 39, seats: 4, dir: 'Direct', tag: 'ALMOST FULL' },
          { dep: '10:30', arr: '17:00', dur: '6h 30m', price: 45, seats: 24, dir: 'Direct', tag: 'RECOMMENDED' },
          { dep: '12:30', arr: '19:30', dur: '7h 00m', price: 45, seats: 18, dir: 'Stops in Kingston' },
          { dep: '14:30', arr: '21:00', dur: '6h 30m', price: 49, seats: 28, dir: 'Direct' },
          { dep: '16:30', arr: '23:00', dur: '6h 30m', price: 49, seats: 32, dir: 'Direct' },
        ].map((r, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '1fr 1.6fr 200px 160px',
            padding: '24px 0', borderTop: i === 0 ? '1px solid var(--ink)' : '1px solid var(--rule)',
            alignItems: 'center', gap: 32,
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                <span className="mono tnum" style={{ fontSize: 28, fontWeight: 500 }}>{r.dep}</span>
                <span className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>YTO</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '6px 0' }}>
                <div style={{ width: 1, height: 14, background: 'var(--rule)', marginLeft: 5 }} />
                <span className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--muted)' }}>{r.dur} · {r.dir.toUpperCase()}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                <span className="mono tnum" style={{ fontSize: 28, fontWeight: 500 }}>{r.arr}</span>
                <span className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>YMQ</span>
              </div>
            </div>

            <div>
              <div className="serif" style={{ fontSize: 18, marginBottom: 6 }}>Coach C-{200 + i} · Driver J. Singh</div>
              <div style={{ display: 'flex', gap: 14, color: 'var(--muted)' }}>
                {['Wifi', 'Power', 'Reclining', 'Toilet'].map((a) => (
                  <span key={a} className="mono" style={{ fontSize: 10, letterSpacing: '0.14em' }}>{a.toUpperCase()}</span>
                ))}
              </div>
              {r.tag && (
                <div className="mono" style={{ display: 'inline-block', marginTop: 10, fontSize: 9, letterSpacing: '0.18em',
                  color: r.tag.includes('FULL') ? 'var(--accent)' : 'var(--sage)',
                  border: `1px solid ${r.tag.includes('FULL') ? 'var(--accent)' : 'var(--sage)'}`,
                  padding: '3px 8px' }}>{r.tag}</div>
              )}
            </div>

            <div style={{ textAlign: 'right' }}>
              <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>FROM</div>
              <div className="serif tnum" style={{ fontSize: 36, fontWeight: 600 }}>${r.price}</div>
              <div className="mono tnum" style={{ fontSize: 10, color: 'var(--muted)' }}>{r.seats} SEATS LEFT</div>
            </div>

            <button className="btn btn-fill" style={{ justifyContent: 'center' }}>Select →</button>
          </div>
        ))}
      </div>
    </div>
    <Footer />
  </div>
);

// ─────────────────────────────────────────────────
// Seat Selection
// ─────────────────────────────────────────────────
const SeatPlan = ({ size = 'lg' }) => {
  const occupied = new Set(['1A','2B','4C','5D','7A','9B','10D','13C','15A','16D']);
  const selected = new Set(['8A']);
  const cols = ['A', 'B', '', 'C', 'D'];
  const rows = Array.from({length: 12}, (_, i) => i + 1);
  const cell = size === 'lg' ? 36 : 26;
  return (
    <div style={{ display: 'inline-block', border: '1px solid var(--ink)', padding: 22, background: 'var(--paper)' }}>
      {/* Driver/front cap */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <span className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>FRONT</span>
        <svg width="20" height="20" viewBox="0 0 20 20"><circle cx="10" cy="10" r="6" stroke="var(--ink)" fill="none" /><path d="M10 4 V10 L14 12" stroke="var(--ink)" /></svg>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(5, ${cell}px)`, gap: 6 }}>
        {rows.map((row) => cols.map((c, ci) => {
          if (c === '') return <div key={`${row}-aisle`} />;
          const id = `${row}${c}`;
          const isOcc = occupied.has(id);
          const isSel = selected.has(id);
          return (
            <div key={id} style={{
              width: cell, height: cell,
              border: '1px solid var(--ink)',
              background: isSel ? 'var(--accent)' : isOcc ? 'var(--ink)' : 'var(--paper)',
              color: isSel ? 'var(--cream)' : isOcc ? 'var(--cream)' : 'var(--ink)',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: cell > 30 ? 10 : 8, letterSpacing: '0.06em',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              opacity: isOcc ? 0.55 : 1,
            }}>{id}</div>
          );
        }))}
      </div>
      <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between' }}>
        <span className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>REAR</span>
        <span className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>WC</span>
      </div>
    </div>
  );
};

const SeatSelection = () => (
  <div className="rt-paper">
    <TopNav active="Book" compact />
    {/* Stepper */}
    <div style={{ padding: '14px 48px', borderBottom: '1px solid var(--rule)', display: 'flex', gap: 36 }}>
      {['Search', 'Choose seat', 'Passenger', 'Payment', 'Confirmation'].map((s, i) => (
        <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="mono tnum" style={{
            width: 22, height: 22, border: '1px solid var(--ink)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 10,
            background: i === 1 ? 'var(--ink)' : i < 1 ? 'var(--ink)' : 'transparent',
            color: i <= 1 ? 'var(--cream)' : 'var(--ink)',
          }}>{i + 1}</span>
          <span className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: i === 1 ? 'var(--ink)' : 'var(--muted)' }}>{s.toUpperCase()}</span>
        </div>
      ))}
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 0, minHeight: 720 }}>
      <div style={{ padding: '40px 48px' }}>
        <div className="eyebrow" style={{ marginBottom: 8 }}>STEP 02 · COACH C-202 · 24 OF 48 SEATS AVAILABLE</div>
        <h2 className="serif" style={{ fontSize: 40, margin: '0 0 8px', fontWeight: 500 }}>Choose your seat</h2>
        <p className="serif" style={{ fontSize: 17, color: 'var(--muted)', maxWidth: 540, margin: '0 0 28px' }}>
          Window seats on the left side overlook the lake between Coburg and Kingston.
        </p>

        <div style={{ display: 'flex', gap: 48, alignItems: 'flex-start' }}>
          <SeatPlan />
          <div style={{ flex: 1 }}>
            <div className="serif" style={{ fontSize: 22, fontWeight: 600, marginBottom: 14 }}>Legend</div>
            {[
              ['Available', 'var(--paper)', 'var(--ink)'],
              ['Selected', 'var(--accent)', 'var(--accent)'],
              ['Occupied', 'var(--ink)', 'var(--ink)'],
            ].map(([l, bg, b]) => (
              <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                <div style={{ width: 22, height: 22, background: bg, border: `1px solid ${b}` }} />
                <span className="serif" style={{ fontSize: 15 }}>{l}</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid var(--rule)', marginTop: 24, paddingTop: 18 }}>
              <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)', marginBottom: 10 }}>YOUR SELECTION</div>
              <div className="serif" style={{ fontSize: 32, fontWeight: 600 }}>Seat 8A</div>
              <div className="serif" style={{ fontSize: 16, color: 'var(--muted)', marginTop: 4 }}>Window · left side · row 8</div>
            </div>
          </div>
        </div>
      </div>

      {/* Trip summary */}
      <div style={{ padding: '40px 36px', borderLeft: '1px solid var(--rule)', background: 'var(--cream)' }}>
        <div className="mono" style={{ fontSize: 9, letterSpacing: '0.2em', color: 'var(--muted)' }}>YOUR JOURNEY</div>
        <div style={{ marginTop: 14 }}>
          <div className="serif" style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.1 }}>Toronto<br/>→ Montréal</div>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--muted)', marginTop: 8 }}>SAT 09 MAY · COACH C-202</div>
        </div>
        <div className="hairline" style={{ margin: '20px 0', height: 1, background: 'var(--rule)' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <span className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>DEPART</span>
            <div className="mono tnum" style={{ fontSize: 26, fontWeight: 500, marginTop: 4 }}>10:30</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>UNION STATION</div>
          </div>
          <div style={{ flex: 1, paddingTop: 32, position: 'relative' }}>
            <div style={{ height: 1, background: 'var(--rule)', margin: '0 12px' }} />
            <div className="mono" style={{ position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)', fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>6h 30m</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>ARRIVE</span>
            <div className="mono tnum" style={{ fontSize: 26, fontWeight: 500, marginTop: 4 }}>17:00</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>BERRI-UQAM</div>
          </div>
        </div>

        <div className="stub" style={{ margin: '28px 0' }} />

        {[
          ['Fare', '$45.00'],
          ['Seat reservation', 'Included'],
          ['Booking fee', '$0.00'],
          ['Taxes (HST)', '$5.85'],
        ].map(([l, v]) => (
          <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: 14 }}>
            <span className="serif" style={{ color: 'var(--muted)' }}>{l}</span>
            <span className="mono tnum">{v}</span>
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 0', borderTop: '1px solid var(--ink)', marginTop: 8 }}>
          <span className="serif" style={{ fontSize: 18, fontWeight: 600 }}>Total</span>
          <span className="serif tnum" style={{ fontSize: 26, fontWeight: 600 }}>$50.85</span>
        </div>
        <button className="btn btn-fill" style={{ width: '100%', justifyContent: 'center', marginTop: 16, padding: '16px 0' }}>Continue to passenger →</button>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────
// Checkout
// ─────────────────────────────────────────────────
const Checkout = () => (
  <div className="rt-paper">
    <TopNav active="Book" compact />
    <div style={{ padding: '14px 48px', borderBottom: '1px solid var(--rule)', display: 'flex', gap: 36 }}>
      {['Search', 'Choose seat', 'Passenger', 'Payment', 'Confirmation'].map((s, i) => (
        <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="mono tnum" style={{
            width: 22, height: 22, border: '1px solid var(--ink)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10,
            background: i <= 3 ? 'var(--ink)' : 'transparent', color: i <= 3 ? 'var(--cream)' : 'var(--ink)',
          }}>{i + 1}</span>
          <span className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: i === 3 ? 'var(--ink)' : 'var(--muted)' }}>{s.toUpperCase()}</span>
        </div>
      ))}
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', minHeight: 720 }}>
      <div style={{ padding: '48px 56px' }}>
        <h2 className="serif" style={{ fontSize: 40, margin: 0, fontWeight: 500 }}>Passenger & payment</h2>
        <p className="serif" style={{ fontSize: 17, color: 'var(--muted)', margin: '8px 0 36px' }}>We don't add fees. The price below is the price you pay.</p>

        <div className="eyebrow" style={{ marginBottom: 14 }}>PASSENGER · 1 OF 1</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 36 }}>
          {[
            ['First name', 'Aarav'],
            ['Last name', 'Rajput'],
            ['Email', 'aarav@example.com'],
            ['Mobile', '+1 416 555 0142'],
            ['Date of birth', '14 March 1992'],
            ['Government ID', 'Not required'],
          ].map(([l, v]) => (
            <div key={l} style={{ borderBottom: '1px solid var(--ink)', paddingBottom: 8 }}>
              <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>{l}</div>
              <div className="serif" style={{ fontSize: 22, marginTop: 4 }}>{v}</div>
            </div>
          ))}
        </div>

        <div className="eyebrow" style={{ marginBottom: 14 }}>PAYMENT</div>
        <div style={{ border: '1px solid var(--ink)', padding: 24 }}>
          <div style={{ display: 'flex', gap: 24, marginBottom: 24 }}>
            {['Card', 'Apple Pay', 'Interac'].map((m, i) => (
              <div key={m} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 14, height: 14, borderRadius: '50%', border: '1px solid var(--ink)', background: i === 0 ? 'var(--ink)' : 'transparent', position: 'relative' }} />
                <span className="serif" style={{ fontSize: 16 }}>{m}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 20 }}>
            {[['Card number', '•••• •••• •••• 4242'], ['Expiry', '08 / 28'], ['CVC', '•••']].map(([l, v]) => (
              <div key={l} style={{ borderBottom: '1px solid var(--rule)', paddingBottom: 8 }}>
                <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>{l}</div>
                <div className="mono tnum" style={{ fontSize: 17, marginTop: 4 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 28, display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <div style={{ width: 14, height: 14, border: '1px solid var(--ink)', background: 'var(--ink)', marginTop: 4 }} />
          <p className="serif" style={{ fontSize: 14, color: 'var(--muted)', margin: 0, maxWidth: 460 }}>
            Free cancellation up to 24 hours before departure. After that, your fare becomes a credit toward any future ride.
          </p>
        </div>

        <button className="btn btn-accent" style={{ marginTop: 32, padding: '18px 36px', fontSize: 13 }}>Pay $50.85 and confirm seat →</button>
      </div>

      <div style={{ padding: '48px 36px', borderLeft: '1px solid var(--rule)', background: 'var(--cream)' }}>
        <div className="mono" style={{ fontSize: 9, letterSpacing: '0.2em', color: 'var(--muted)' }}>ORDER SUMMARY</div>
        <div className="serif" style={{ fontSize: 26, fontWeight: 600, marginTop: 14 }}>Toronto → Montréal</div>
        <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--muted)', marginTop: 6 }}>SAT 09 MAY · 10:30 · COACH C-202</div>

        <div className="stub" style={{ margin: '20px 0' }} />

        {[['Seat', '8A — window'], ['Passenger', 'A. Rajput'], ['Reference', 'RT-2H7K9P']].map(([l, v]) => (
          <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 14 }}>
            <span className="serif" style={{ color: 'var(--muted)' }}>{l}</span>
            <span className="serif">{v}</span>
          </div>
        ))}

        <div className="hairline" style={{ margin: '20px 0', height: 1, background: 'var(--rule)' }} />

        {[['Adult fare', '$45.00'], ['Booking fee', '$0.00'], ['Taxes (HST)', '$5.85']].map(([l, v]) => (
          <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 14 }}>
            <span className="serif" style={{ color: 'var(--muted)' }}>{l}</span>
            <span className="mono tnum">{v}</span>
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 0', borderTop: '1px solid var(--ink)', marginTop: 8 }}>
          <span className="serif" style={{ fontSize: 18, fontWeight: 600 }}>Total due</span>
          <span className="serif tnum" style={{ fontSize: 28, fontWeight: 600 }}>$50.85</span>
        </div>

        <div style={{ marginTop: 24, padding: 16, background: 'var(--paper)', border: '1px solid var(--rule)' }}>
          <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--accent)' }}>● ON-TIME GUARANTEE</div>
          <p className="serif" style={{ fontSize: 14, color: 'var(--ink-2)', margin: '8px 0 0', lineHeight: 1.45 }}>
            If we depart more than 15 minutes late, your next ride is on us.
          </p>
        </div>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────
// Confirmation
// ─────────────────────────────────────────────────
const Confirmation = () => (
  <div className="rt-cream">
    <TopNav active="Book" compact />
    <div style={{ padding: '64px 48px 48px', textAlign: 'center' }}>
      <div className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', color: 'var(--accent)', marginBottom: 18 }}>● BOOKING CONFIRMED · RT-2H7K9P</div>
      <h1 className="serif" style={{ fontSize: 72, lineHeight: 1, margin: 0, fontWeight: 500, letterSpacing: '-0.02em' }}>
        We'll see you<br />Saturday at <em style={{ fontWeight: 400 }}>10:30.</em>
      </h1>
      <p className="serif" style={{ fontSize: 18, color: 'var(--ink-2)', maxWidth: 540, margin: '24px auto 0' }}>
        A copy of your ticket has been sent to <span style={{ borderBottom: '1px solid var(--ink)' }}>aarav@example.com</span>. You can also save it to Apple Wallet below.
      </p>
    </div>

    <div style={{ padding: '0 48px 64px', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: 720, position: 'relative', filter: 'drop-shadow(0 12px 32px rgba(0,0,0,0.08))' }}>
        <div style={{ background: 'var(--paper)', border: '1px solid var(--ink)' }}>
          <div style={{ display: 'flex' }}>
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
                  <div className="mono tnum" style={{ fontSize: 11, color: 'var(--muted)', marginTop: 8 }}>10:30 · GATE B</div>
                </div>
                <svg width="60" height="20" viewBox="0 0 60 20"><path d="M0 10 H54 M48 4 L54 10 L48 16" stroke="var(--ink)" strokeWidth="1" fill="none" /></svg>
                <div style={{ textAlign: 'right' }}>
                  <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>TO</div>
                  <div className="serif" style={{ fontSize: 44, fontWeight: 600, lineHeight: 1, marginTop: 8 }}>YMQ</div>
                  <div className="serif" style={{ fontSize: 16, marginTop: 4 }}>Montréal Berri</div>
                  <div className="mono tnum" style={{ fontSize: 11, color: 'var(--muted)', marginTop: 8 }}>17:00</div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
                {[['PASSENGER', 'A. Rajput'], ['DATE', 'Sat 09 May'], ['SEAT', '8A'], ['COACH', 'C-202']].map(([l, v]) => (
                  <div key={l}>
                    <div className="mono" style={{ fontSize: 8, letterSpacing: '0.18em', color: 'var(--muted)' }}>{l}</div>
                    <div className="serif" style={{ fontSize: 18, marginTop: 4, fontWeight: 500 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ width: 200, padding: '32px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: 9, letterSpacing: '0.2em', color: 'var(--muted)' }}>STUB</span>
              <div style={{ width: 110, height: 110, background:
                'repeating-linear-gradient(0deg, var(--ink) 0 4px, transparent 4px 8px), repeating-linear-gradient(90deg, var(--ink) 0 4px, transparent 4px 8px)',
                opacity: 0.85 }} />
              <div style={{ textAlign: 'center' }}>
                <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>REF</div>
                <div className="mono tnum" style={{ fontSize: 16, fontWeight: 500, marginTop: 4 }}>RT-2H7K9P</div>
              </div>
            </div>
          </div>
        </div>
        <div className="mono" style={{ position: 'absolute', top: -10, left: 32, background: 'var(--cream)', padding: '2px 10px', fontSize: 9, letterSpacing: '0.22em', color: 'var(--accent)', border: '1px solid var(--accent)' }}>CONFIRMED</div>
      </div>
    </div>

    <div style={{ padding: '0 48px 72px', display: 'flex', justifyContent: 'center', gap: 14 }}>
      <button className="btn btn-fill">Add to Apple Wallet</button>
      <button className="btn">Download PDF</button>
      <button className="btn">Add to calendar</button>
    </div>

    <div style={{ padding: '0 48px 72px' }}>
      <div className="hairline-b" style={{ paddingBottom: 14, marginBottom: 32 }}>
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
);

// ─────────────────────────────────────────────────
// Mobile booking flow — seat + confirmation
// ─────────────────────────────────────────────────
const SeatMobile = () => (
  <MobileShell>
    <div style={{ padding: '8px 22px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span className="mono" style={{ fontSize: 11 }}>← Back</span>
      <span className="mono" style={{ fontSize: 10, letterSpacing: '0.18em' }}>STEP 2 / 5</span>
    </div>
    <div style={{ flex: 1, padding: '16px 22px', overflow: 'hidden' }}>
      <div className="eyebrow" style={{ marginBottom: 6 }}>COACH C-202 · 24 SEATS</div>
      <h2 className="serif" style={{ fontSize: 32, margin: 0, fontWeight: 500, lineHeight: 1.05 }}>Choose<br />your seat</h2>
      <div style={{ marginTop: 18, display: 'flex', justifyContent: 'center' }}>
        <SeatPlan size="sm" />
      </div>
      <div style={{ marginTop: 18, padding: 14, border: '1px solid var(--ink)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>SELECTED</div>
          <div className="serif" style={{ fontSize: 22, fontWeight: 600, marginTop: 2 }}>Seat 8A · Window</div>
        </div>
        <div className="serif tnum" style={{ fontSize: 24, fontWeight: 600 }}>$45</div>
      </div>
      <button className="btn btn-fill" style={{ width: '100%', justifyContent: 'center', marginTop: 14, padding: '16px 0' }}>Continue →</button>
    </div>
  </MobileShell>
);

const ConfirmMobile = () => (
  <MobileShell>
    <div style={{ padding: '8px 22px 12px', display: 'flex', justifyContent: 'space-between' }}>
      <Logo size={11} tagline={false} />
      <span className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', color: 'var(--accent)' }}>● CONFIRMED</span>
    </div>
    <div style={{ flex: 1, padding: '16px 22px', overflow: 'hidden' }}>
      <h2 className="serif" style={{ fontSize: 30, margin: 0, fontWeight: 500, lineHeight: 1.05 }}>See you<br />Saturday<br />at <em style={{ fontWeight: 400 }}>10:30.</em></h2>
      <p className="serif" style={{ fontSize: 14, color: 'var(--muted)', marginTop: 14, marginBottom: 0 }}>Ticket emailed to aarav@example.com</p>

      <div style={{ marginTop: 22, border: '1px solid var(--ink)', padding: 18, background: 'var(--paper)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
          <span className="mono" style={{ fontSize: 9, letterSpacing: '0.18em' }}>BOARDING PASS</span>
          <span className="mono tnum" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>RT-2H7K9P</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 8 }}>
          <div>
            <div className="serif" style={{ fontSize: 28, fontWeight: 600, lineHeight: 1 }}>YTO</div>
            <div className="mono tnum" style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>10:30</div>
          </div>
          <svg width="30" height="10" viewBox="0 0 30 10"><path d="M0 5 H26 M22 1 L26 5 L22 9" stroke="var(--ink)" strokeWidth="1" fill="none" /></svg>
          <div style={{ textAlign: 'right' }}>
            <div className="serif" style={{ fontSize: 28, fontWeight: 600, lineHeight: 1 }}>YMQ</div>
            <div className="mono tnum" style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>17:00</div>
          </div>
        </div>
        <div className="stub" style={{ margin: '16px 0' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {[['SEAT', '8A'], ['DATE', '09 MAY'], ['COACH', 'C-202']].map(([l, v]) => (
            <div key={l}>
              <div className="mono" style={{ fontSize: 8, letterSpacing: '0.18em', color: 'var(--muted)' }}>{l}</div>
              <div className="serif" style={{ fontSize: 16, fontWeight: 500 }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 1, alignItems: 'flex-end', height: 26, marginTop: 14 }}>
          {Array.from({length: 40}).map((_, i) => (
            <div key={i} style={{ width: 2, height: `${30 + (i*7%70)}%`, background: 'var(--ink)' }} />
          ))}
        </div>
      </div>

      <button className="btn btn-fill" style={{ width: '100%', justifyContent: 'center', marginTop: 14, padding: '14px 0' }}>Add to Apple Wallet</button>
    </div>
  </MobileShell>
);

Object.assign(window, { SearchResults, SeatSelection, Checkout, Confirmation, SeatMobile, ConfirmMobile });
