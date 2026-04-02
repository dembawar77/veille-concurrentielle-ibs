// AnalysisPanel.jsx — Panneau d'analyse détaillée d'un concurrent
import { getThreatColor, getThreatChipClass } from '../utils/api'

function Section({ title, children }) {
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: '8px',
      padding: '20px',
    }}>
      <div style={{
        fontFamily: 'JetBrains Mono',
        fontSize: '10px',
        color: 'var(--text-muted)',
        letterSpacing: '0.12em',
        marginBottom: '12px',
        textTransform: 'uppercase',
      }}>
        {title}
      </div>
      {children}
    </div>
  )
}

function ListItems({ items, dotColor = 'var(--accent)' }) {
  return (
    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {items.map((item, i) => (
        <li key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
          <span style={{ color: dotColor, marginTop: '4px', flexShrink: 0 }}>▸</span>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function AnalysisPanel({ competitor, data, onClose }) {
  if (!data) return null

  const threatColor = getThreatColor(data.score_menace)
  const timestamp = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="animate-fade-in" style={{
      background: 'var(--bg-secondary)',
      border: '1px solid var(--border)',
      borderRadius: '12px',
      overflow: 'hidden',
    }}>
      {/* Panel header */}
      <div style={{
        padding: '20px 24px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg-card)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderTop: `3px solid ${threatColor}`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ fontSize: '32px' }}>{competitor.emoji}</span>
          <div>
            <div style={{
              fontFamily: 'Bebas Neue',
              fontSize: '28px',
              letterSpacing: '2px',
              color: 'var(--text-primary)',
              lineHeight: 1,
            }}>
              {competitor.name}
            </div>
            <div style={{
              fontFamily: 'JetBrains Mono',
              fontSize: '10px',
              color: 'var(--text-muted)',
            }}>
              RAPPORT GÉNÉRÉ À {timestamp} · QWEN3-CODER-480B
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Score */}
          <div style={{ textAlign: 'right' }}>
            <div style={{
              fontFamily: 'Bebas Neue',
              fontSize: '40px',
              color: threatColor,
              lineHeight: 1,
            }}>
              {data.score_menace}<span style={{ fontSize: '20px', opacity: 0.4 }}>/10</span>
            </div>
            <span className={`chip ${getThreatChipClass(data.niveau_menace)}`}>
              {data.niveau_menace}
            </span>
          </div>

          {/* Close */}
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: '4px',
              color: 'var(--text-muted)',
              padding: '6px 12px',
              cursor: 'pointer',
              fontFamily: 'JetBrains Mono',
              fontSize: '11px',
            }}
          >
            ✕ FERMER
          </button>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

        {/* Profil */}
        <Section title="📋 Profil">
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            {data.profil}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '12px' }}>
            {data.produits_phares.map((p, i) => (
              <span key={i} className="chip chip-gray">{p}</span>
            ))}
          </div>
        </Section>

        {/* Positionnement + Présence digitale */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Section title="🎯 Positionnement">
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {data.positionnement}
            </p>
          </Section>

          <Section title="📱 Présence Digitale">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {Object.entries(data.presence_digitale).map(([platform, desc]) => (
                <div key={platform}>
                  <span style={{ fontFamily: 'JetBrains Mono', fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    {platform}
                  </span>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>{desc}</p>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* Forces / Faiblesses */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Section title="💪 Forces">
            <ListItems items={data.forces} dotColor="var(--green)" />
          </Section>
          <Section title="⚠️ Faiblesses">
            <ListItems items={data.faiblesses} dotColor="var(--yellow)" />
          </Section>
        </div>

        {/* Campagnes récentes */}
        <Section title="📣 Campagnes & Activations Récentes">
          <ListItems items={data.campagnes_recentes} dotColor="var(--blue)" />
        </Section>

        {/* Opportunités IBS */}
        <Section title="🚀 Opportunités pour IBS">
          <ListItems items={data.opportunites_ibs} dotColor="var(--accent)" />
        </Section>

        {/* Recommandation stratégique */}
        <div style={{
          background: 'var(--accent-dim)',
          border: '1px solid rgba(227,6,19,0.2)',
          borderRadius: '8px',
          padding: '20px',
          borderLeft: '3px solid var(--accent)',
        }}>
          <div style={{
            fontFamily: 'JetBrains Mono',
            fontSize: '10px',
            color: 'var(--accent)',
            letterSpacing: '0.12em',
            marginBottom: '8px',
          }}>
            ⚡ RECOMMANDATION STRATÉGIQUE IBS
          </div>
          <p style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: 1.7 }}>
            {data.recommandation_strategique}
          </p>
        </div>

      </div>
    </div>
  )
}
