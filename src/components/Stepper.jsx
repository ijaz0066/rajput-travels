const STEPS = ['Search', 'Choose seat', 'Passenger', 'Payment', 'Confirmation']

export default function Stepper({ current }) {
  return (
    <div style={{ padding: '14px 48px', borderBottom: '1px solid var(--rule)', display: 'flex', gap: 36 }}>
      {STEPS.map((s, i) => (
        <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="mono tnum" style={{
            width: 22, height: 22,
            border: '1px solid var(--ink)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 10,
            background: i <= current ? 'var(--ink)' : 'transparent',
            color: i <= current ? 'var(--cream)' : 'var(--ink)',
          }}>{i + 1}</span>
          <span className="mono" style={{
            fontSize: 10,
            letterSpacing: '0.16em',
            color: i === current ? 'var(--ink)' : 'var(--muted)',
          }}>{s.toUpperCase()}</span>
        </div>
      ))}
    </div>
  )
}
