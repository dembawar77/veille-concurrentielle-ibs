// App.jsx — Orchestrateur principal
import { useState } from 'react'
import Header from './components/Header'
import CompetitorCard from './components/CompetitorCard'
import AnalysisPanel from './components/AnalysisPanel'
import AddCompetitorModal from './components/AddCompetitorModal'
import { analyzeCompetitor } from './utils/api'

// ─── Concurrents pré-configurés pour le marché sénégalais ───────────────────
const DEFAULT_COMPETITORS = [
  {
    id: 1,
    name: 'Kirène',
    category: 'Eau minérale / Jus / Soft',
    emoji: '💧',
    description: 'Filiale de Danone. Leader de l\'eau minérale au Sénégal avec une forte présence en GMS et HoReCa.',
  },
  {
    id: 2,
    name: 'SOBOA',
    category: 'Brasserie / Boissons',
    emoji: '🍺',
    description: 'Société des Brasseries de l\'Ouest Africain. Producteur de Gazelle, Flag et boissons maltées.',
  },
  {
    id: 3,
    name: 'Pepsi Sénégal',
    category: 'Soft drinks',
    emoji: '🔵',
    description: 'Concurrent direct de Coca-Cola. Présence GMS et street retail sur le segment CSD.',
  },
  {
    id: 4,
    name: 'Nía',
    category: 'Jus naturels / Soft',
    emoji: '🌿',
    description: 'Marque locale de boissons à base de fruits. Positionnement santé et naturalité.',
  },
]

export default function App() {
  const [competitors, setCompetitors] = useState(DEFAULT_COMPETITORS)
  const [analyses, setAnalyses] = useState({})          // { id: data }
  const [loadingId, setLoadingId] = useState(null)
  const [selectedId, setSelectedId] = useState(null)
  const [error, setError] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [apiKeyInput, setApiKeyInput] = useState('')
  const [showApiConfig, setShowApiConfig] = useState(false)

  // Vérifie si la clé API est configurée
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY
  const isApiReady = apiKey && apiKey !== 'sk-or-v1-XXXXXXXXXXXXXXXXXXXXXXXXXX'

  const handleAnalyze = async (competitor) => {
    setError(null)
    setLoadingId(competitor.id)
    setSelectedId(null) // Cache l'ancien panel pendant le chargement

    try {
      const data = await analyzeCompetitor(competitor.name)

      // Mise en cache du score dans le competitor pour affichage carte
      setCompetitors(prev => prev.map(c =>
        c.id === competitor.id
          ? { ...c, cachedScore: data.score_menace, cachedNiveau: data.niveau_menace }
          : c
      ))

      setAnalyses(prev => ({ ...prev, [competitor.id]: data }))
      setSelectedId(competitor.id)
    } catch (err) {
      if (err.message === 'CLE_MANQUANTE') {
        setShowApiConfig(true)
      } else {
        setError(`Erreur lors de l'analyse de ${competitor.name} : ${err.message}`)
      }
    } finally {
      setLoadingId(null)
    }
  }

  const handleAddCompetitor = (newCompetitor) => {
    setCompetitors(prev => [...prev, newCompetitor])
  }

  const selectedCompetitor = competitors.find(c => c.id === selectedId)
  const selectedData = selectedId ? analyses[selectedId] : null

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Header />

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 24px' }}>

        {/* ─── Alerte clé API manquante ─── */}
        {!isApiReady && (
          <div style={{
            background: 'rgba(245,166,35,0.08)',
            border: '1px solid rgba(245,166,35,0.3)',
            borderRadius: '8px',
            padding: '16px 20px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: 'var(--yellow)', marginBottom: '4px' }}>
                ⚠ CLÉ API NON CONFIGURÉE
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                Configure ta clé OpenRouter dans le fichier <code style={{ fontFamily: 'JetBrains Mono', color: 'var(--text-primary)', fontSize: '12px' }}>.env</code> pour activer les analyses IA.
              </div>
            </div>
            <a
              href="https://openrouter.ai/keys"
              target="_blank"
              rel="noreferrer"
              style={{
                padding: '8px 16px',
                background: 'var(--yellow)',
                color: '#000',
                borderRadius: '4px',
                fontFamily: 'JetBrains Mono',
                fontSize: '11px',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              → OBTENIR UNE CLÉ
            </a>
          </div>
        )}

        {/* ─── Erreur générale ─── */}
        {error && (
          <div style={{
            background: 'var(--accent-dim)',
            border: '1px solid rgba(227,6,19,0.3)',
            borderRadius: '8px',
            padding: '12px 16px',
            marginBottom: '24px',
            fontFamily: 'JetBrains Mono',
            fontSize: '12px',
            color: 'var(--accent)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            ✕ {error}
            <button onClick={() => setError(null)} style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', fontSize: '16px' }}>×</button>
          </div>
        )}

        {/* ─── Stats bar ─── */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '24px',
        }}>
          <div style={{ display: 'flex', gap: '24px' }}>
            {[
              { label: 'CONCURRENTS', value: competitors.length },
              { label: 'ANALYSÉS', value: Object.keys(analyses).length },
              { label: 'EN ATTENTE', value: competitors.length - Object.keys(analyses).length },
            ].map(({ label, value }) => (
              <div key={label}>
                <div style={{ fontFamily: 'Bebas Neue', fontSize: '28px', color: 'var(--text-primary)', lineHeight: 1 }}>{value}</div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: '9px', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>{label}</div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            style={{
              padding: '10px 20px',
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              color: 'var(--text-secondary)',
              fontFamily: 'JetBrains Mono',
              fontSize: '11px',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--accent)'
              e.currentTarget.style.color = 'var(--accent)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text-secondary)'
            }}
          >
            + AJOUTER UN CONCURRENT
          </button>
        </div>

        {/* ─── Grille des concurrents ─── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '16px',
          marginBottom: '32px',
        }}>
          {competitors.map(competitor => (
            <CompetitorCard
              key={competitor.id}
              competitor={competitor}
              onAnalyze={handleAnalyze}
              isLoading={loadingId === competitor.id}
              hasData={!!analyses[competitor.id]}
            />
          ))}
        </div>

        {/* ─── Panel d'analyse ─── */}
        {selectedCompetitor && selectedData && (
          <AnalysisPanel
            competitor={selectedCompetitor}
            data={selectedData}
            onClose={() => setSelectedId(null)}
          />
        )}

        {/* ─── Loader central ─── */}
        {loadingId && !selectedData && (
          <div style={{
            textAlign: 'center',
            padding: '60px',
            fontFamily: 'JetBrains Mono',
            color: 'var(--text-muted)',
            fontSize: '12px',
          }}>
            <div style={{ fontSize: '32px', marginBottom: '16px' }}>⟳</div>
            ANALYSE EN COURS · QWEN3-CODER-480B
            <div style={{ marginTop: '8px', fontSize: '11px', color: 'var(--text-muted)', opacity: 0.6 }}>
              L'IA analyse {competitors.find(c => c.id === loadingId)?.name}...
            </div>
          </div>
        )}

      </main>

      {/* ─── Modal ajout concurrent ─── */}
      {showAddModal && (
        <AddCompetitorModal
          onAdd={handleAddCompetitor}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  )
}
