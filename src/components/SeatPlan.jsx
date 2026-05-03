export default function SeatPlan({ size = 'lg', selectedSeat, onSelect }) {
  const occupied = new Set(['1A','2B','4C','5D','7A','9B','10D','13C','15A','16D'])
  const cols = ['A', 'B', '', 'C', 'D']
  const rows = Array.from({ length: 12 }, (_, i) => i + 1)
  const cell = size === 'lg' ? 36 : 26

  return (
    <div style={{ display: 'inline-block', border: '1px solid var(--ink)', padding: 22, background: 'var(--paper)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <span className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>FRONT</span>
        <svg width="20" height="20" viewBox="0 0 20 20">
          <circle cx="10" cy="10" r="6" stroke="var(--ink)" fill="none" />
          <path d="M10 4 V10 L14 12" stroke="var(--ink)" />
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(5, ${cell}px)`, gap: 6 }}>
        {rows.map(row => cols.map((c, ci) => {
          if (c === '') return <div key={`${row}-aisle`} />
          const id = `${row}${c}`
          const isOcc = occupied.has(id)
          const isSel = selectedSeat === id
          return (
            <div
              key={id}
              onClick={() => !isOcc && onSelect && onSelect(id)}
              style={{
                width: cell,
                height: cell,
                border: '1px solid var(--ink)',
                background: isSel ? 'var(--accent)' : isOcc ? 'var(--ink)' : 'var(--paper)',
                color: isSel || isOcc ? 'var(--cream)' : 'var(--ink)',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: cell > 30 ? 10 : 8,
                letterSpacing: '0.06em',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: isOcc ? 0.55 : 1,
                cursor: isOcc ? 'default' : 'pointer',
                transition: 'background 0.1s',
              }}
            >
              {id}
            </div>
          )
        }))}
      </div>

      <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between' }}>
        <span className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>REAR</span>
        <span className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--muted)' }}>WC</span>
      </div>
    </div>
  )
}
