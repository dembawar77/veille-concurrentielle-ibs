// AddCompetitorModal.jsx — Modal pour ajouter un concurrent custom
import { useState } from 'react'

const EMOJIS = ['🏢', '🍶', '🥤', '🍺', '💧', '🧃', '🫙', '⚡', '🌍', '🔴']

export default function AddCompetitorModal({ onAdd, onClose }) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [selectedEmoji, setSelectedEmoji] = useState('🏢')

  const handleSubmit = () => {
    if (!name.trim()) return
    onAdd({
      id: Date.now(),
      name: name.trim(),
      category: category.trim() || 'Boissons',
      description: description.trim() || `Concurrent sur le marché sénégalais.`,
      emoji: selectedEmoji,
    })
    onClose()
  }

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.8)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 200,
    }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="animate-fade-in" style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '32px',
        width: '420px',
      }}>
        <div style={{
          fontFamily: 'Bebas Neue',
          fontSize: '24px',
          letterSpacing: '2px',
          marginBottom: '24px',
          color: 'var(--text-primary)',
        }}>
          NOUVEAU CONCURRENT
        </div>

        {/* Emoji picker */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontFamily: 'JetBrains Mono', fontSize: '10px', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
            ICÔNE
          </label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {EMOJIS.map(e => (
              <button key={e}
                onClick={() => setSelectedEmoji(e)}
                style={{
                  width: '36px', height: '36px',
                  fontSize: '20px',
                  background: selectedEmoji === e ? 'var(--accent-dim)' : 'var(--bg-secondary)',
                  border: `1px solid ${selectedEmoji === e ? 'var(--accent)' : 'var(--border)'}`,
                  borderRadius: '6px',
                  cursor: 'pointer',
                }}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        {/* Fields */}
        {[
          { label: 'NOM DU CONCURRENT *', value: name, setter: setName, placeholder: 'ex: Castel Sénégal' },
          { label: 'CATÉGORIE', value: category, setter: setCategory, placeholder: 'ex: Brasserie' },
          { label: 'DESCRIPTION', value: description, setter: setDescription, placeholder: 'ex: Groupe international...' },
        ].map(({ label, value, setter, placeholder }) => (
          <div key={label} style={{ marginBottom: '16px' }}>
            <label style={{ fontFamily: 'JetBrains Mono', fontSize: '10px', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
              {label}
            </label>
            <input
              value={value}
              onChange={e => setter(e.target.value)}
              placeholder={placeholder}
              style={{
                width: '100%', padding: '10px 12px',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border)',
                borderRadius: '6px',
                color: 'var(--text-primary)',
                fontSize: '13px',
                fontFamily: 'DM Sans',
                outline: 'none',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
            />
          </div>
        ))}

        {/* Actions */}
        <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
          <button
            onClick={onClose}
            style={{
              flex: 1, padding: '10px',
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              color: 'var(--text-secondary)',
              fontFamily: 'JetBrains Mono',
              fontSize: '11px',
              cursor: 'pointer',
            }}
          >
            ANNULER
          </button>
          <button
            onClick={handleSubmit}
            disabled={!name.trim()}
            style={{
              flex: 2, padding: '10px',
              background: name.trim() ? 'var(--accent)' : 'var(--border)',
              border: 'none',
              borderRadius: '6px',
              color: '#fff',
              fontFamily: 'JetBrains Mono',
              fontSize: '11px',
              cursor: name.trim() ? 'pointer' : 'not-allowed',
            }}
          >
            + AJOUTER
          </button>
        </div>
      </div>
    </div>
  )
}
