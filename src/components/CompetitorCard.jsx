// CompetitorCard.jsx — Carte d'un concurrent dans la grille
import { getThreatColor, getThreatChipClass } from '../utils/api'

export default function CompetitorCard({ competitor, onAnalyze, isLoading, hasData }) {
  const { name, category, emoji, description, cachedScore, cachedNiveau } = competitor

  const threatColor = cachedScore ? getThreatColor(cachedScore) : 'var(--border)'

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: `1px solid ${hasData ? threatColor + '40' : 'var(--border)'}`,
        borderRadius: '8px',
        padding: '20px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'var(--bg-card-hover)'
        e.currentTarget.style.borderColor = hasData ? threatColor + '80' : '#3a3a3a'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'var(--bg-card)'
        e.currentTarget.style.borderColor = hasData ? threatColor + '40' : 'var(--border)'
      }}
    >
      {/* Accent line top si analysé */}
      {hasData && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
          background: threatColor,
        }} />
      )}

      {/* Loading scanner */}
      {isLoading && (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          <div className="scanner-line" />
        </div>
      )}

      {/* Header card */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            fontSize: '28px', lineHeight: 1,
            filter: isLoading ? 'grayscale(1) opacity(0.5)' : 'none',
            transition: 'filter 0.3s',
          }}>
            {emoji}
          </div>
          <div>
            <div style={{
              fontFamily: 'Bebas Neue',
              fontSize: '22px',
              letterSpacing: '1.5px',
              color: 'var(--text-primary)',
              lineHeight: 1,
            }}>
              {name}
            </div>
            <div style={{
              fontFamily: 'JetBrains Mono',
              fontSize: '10px',
              color: 'var(--text-muted)',
              marginTop: '2px',
            }}>
              {category}
            </div>
          </div>
        </div>

        {/* Score badge */}
        {cachedScore && !isLoading && (
          <div style={{
            fontFamily: 'Bebas Neue',
            fontSize: '28px',
            color: threatColor,
            lineHeight: 1,
          }}>
            {cachedScore}<span style={{ fontSize: '14px', opacity: 0.5 }}>/10</span>
          </div>
        )}
      </div>

      {/* Description */}
      <p style={{
        fontSize: '12px',
        color: 'var(--text-secondary)',
        lineHeight: 1.5,
        marginBottom: '16px',
      }}>
        {description}
      </p>

      {/* Threat bar */}
      {cachedScore && (
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
            <span style={{ fontFamily: 'JetBrains Mono', fontSize: '9px', color: 'var(--text-muted)' }}>
              MENACE
            </span>
            <span className={`chip ${getThreatChipClass(cachedNiveau)}`}>
              {cachedNiveau}
            </span>
          </div>
          <div className="threat-bar">
            <div
              className="threat-fill"
              style={{ width: `${cachedScore * 10}%`, background: threatColor }}
            />
          </div>
        </div>
      )}

      {/* CTA Button */}
      <button
        onClick={() => onAnalyze(competitor)}
        disabled={isLoading}
        style={{
          width: '100%',
          padding: '8px',
          background: isLoading ? 'var(--accent-dim)' : hasData ? 'transparent' : 'var(--accent)',
          border: `1px solid ${hasData ? 'var(--border)' : 'var(--accent)'}`,
          borderRadius: '4px',
          color: hasData ? 'var(--text-secondary)' : '#fff',
          fontFamily: 'JetBrains Mono',
          fontSize: '11px',
          letterSpacing: '0.08em',
          cursor: isLoading ? 'wait' : 'pointer',
          transition: 'all 0.2s',
        }}
        onMouseEnter={e => {
          if (!isLoading) {
            e.currentTarget.style.background = 'var(--accent)'
            e.currentTarget.style.color = '#fff'
            e.currentTarget.style.borderColor = 'var(--accent)'
          }
        }}
        onMouseLeave={e => {
          if (!isLoading) {
            e.currentTarget.style.background = hasData ? 'transparent' : 'var(--accent)'
            e.currentTarget.style.color = hasData ? 'var(--text-secondary)' : '#fff'
            e.currentTarget.style.borderColor = hasData ? 'var(--border)' : 'var(--accent)'
          }
        }}
      >
        {isLoading ? '⟳ ANALYSE EN COURS...' : hasData ? '↻ ACTUALISER' : '▶ LANCER L\'ANALYSE'}
      </button>
    </div>
  )
}
