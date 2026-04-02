// Header.jsx — Barre de navigation principale
export default function Header({ lastUpdate }) {
  const now = new Date()
  const dateStr = now.toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  })

  return (
    <header style={{
      borderBottom: '1px solid var(--border)',
      padding: '0 32px',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: 'var(--bg-secondary)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      {/* Logo + titre */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{
          width: '32px', height: '32px',
          background: 'var(--accent)',
          borderRadius: '4px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'Bebas Neue', fontSize: '16px', color: '#fff', letterSpacing: '1px'
        }}>
          IBS
        </div>
        <div>
          <div style={{
            fontFamily: 'Bebas Neue',
            fontSize: '20px',
            letterSpacing: '2px',
            color: 'var(--text-primary)',
            lineHeight: 1,
          }}>
            VEILLE CONCURRENTIELLE
          </div>
          <div style={{
            fontFamily: 'JetBrains Mono',
            fontSize: '10px',
            color: 'var(--text-muted)',
            letterSpacing: '0.08em',
          }}>
            MARCHÉ SÉNÉGAL · BOISSONS & FMCG
          </div>
        </div>
      </div>

      {/* Date + status */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <div style={{
          fontFamily: 'JetBrains Mono',
          fontSize: '11px',
          color: 'var(--text-muted)',
        }}>
          {dateStr}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{
            width: '6px', height: '6px',
            borderRadius: '50%',
            background: 'var(--green)',
          }} className="animate-pulse-red" />
          <span style={{
            fontFamily: 'JetBrains Mono',
            fontSize: '11px',
            color: 'var(--green)',
          }}>
            ACTIF
          </span>
        </div>
      </div>
    </header>
  )
}
