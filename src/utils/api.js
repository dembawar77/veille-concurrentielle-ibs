// ============================================================
// api.js — Intégration OpenRouter (Qwen3-Coder-480B gratuit)
// ============================================================
// 1. Créer un compte sur https://openrouter.ai
// 2. Aller dans Keys → Create Key
// 3. Copier la clé dans .env : VITE_OPENROUTER_API_KEY=sk-or-v1-...
// ============================================================

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'
const MODEL = 'qwen/qwen3-235b-a22b:free'

const SYSTEM_PROMPT = `Tu es un expert senior en intelligence concurrentielle, 
spécialisé dans le secteur des boissons et FMCG en Afrique de l'Ouest, 
particulièrement au Sénégal. Tu travailles pour IBS (Industrie des Boissons du Sénégal), 
l'embouteilleur officiel Coca-Cola au Sénégal, Guinée, Mali et Mauritanie.

Tes analyses sont précises, stratégiques, et orientées actions.
Tu réponds TOUJOURS et UNIQUEMENT en JSON valide. 
Jamais de markdown, jamais de backticks, jamais de texte avant ou après le JSON.`

const USER_PROMPT = (competitorName) => `
Analyse détaillée du concurrent "${competitorName}" sur le marché sénégalais des boissons.

Réponds UNIQUEMENT avec ce JSON exact (pas de texte avant ou après) :
{
  "profil": "Description en 2-3 phrases. Fondation, positionnement, présence au Sénégal.",
  "produits_phares": ["Produit 1", "Produit 2", "Produit 3", "Produit 4"],
  "positionnement": "Comment la marque se positionne dans l'esprit du consommateur sénégalais.",
  "presence_digitale": {
    "facebook": "Description de l'activité Facebook : fréquence, type de contenu, nb abonnés estimé",
    "instagram": "Description Instagram",
    "autres": "TikTok, YouTube, WhatsApp Business ou autre"
  },
  "campagnes_recentes": [
    "Campagne ou activation récente 1",
    "Campagne ou activation récente 2",
    "Campagne ou activation récente 3"
  ],
  "forces": [
    "Force stratégique 1",
    "Force stratégique 2",
    "Force stratégique 3"
  ],
  "faiblesses": [
    "Faiblesse ou vulnérabilité 1",
    "Faiblesse ou vulnérabilité 2"
  ],
  "opportunites_ibs": [
    "Opportunité concrète pour IBS face à ce concurrent 1",
    "Opportunité concrète pour IBS face à ce concurrent 2",
    "Opportunité concrète pour IBS face à ce concurrent 3"
  ],
  "score_menace": 7,
  "niveau_menace": "ÉLEVÉ",
  "recommandation_strategique": "Conseil stratégique prioritaire en 2-3 phrases pour IBS face à ce concurrent."
}

Note: score_menace est un entier de 1 (faible) à 10 (critique).
niveau_menace est: FAIBLE, MODÉRÉ, ÉLEVÉ, ou CRITIQUE.
`

// Fonction principale d'analyse
export async function analyzeCompetitor(competitorName) {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY

  if (!apiKey || apiKey === 'sk-or-v1-XXXXXXXXXXXXXXXXXXXXXXXXXX') {
    throw new Error('CLE_MANQUANTE')
  }

  const response = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://veille-ibs.sn',
      'X-Title': 'IBS Veille Concurrentielle',
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: USER_PROMPT(competitorName) },
      ],
      max_tokens: 1200,
      temperature: 0.2, // Faible = plus factuel, moins créatif
    }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error?.message || `Erreur API: ${response.status}`)
  }

  const data = await response.json()
  const content = data.choices?.[0]?.message?.content

  if (!content) throw new Error('Réponse vide de l\'API')

  // Nettoyage : retirer éventuels backticks markdown
  const cleaned = content.replace(/```json|```/g, '').trim()

  try {
    return JSON.parse(cleaned)
  } catch {
    throw new Error('Réponse JSON invalide. Réessaie.')
  }
}

// Couleur selon le score de menace
export function getThreatColor(score) {
  if (score >= 8) return '#e30613'   // Rouge critique
  if (score >= 6) return '#f5a623'   // Orange élevé
  if (score >= 4) return '#4a9eff'   // Bleu modéré
  return '#00d084'                    // Vert faible
}

// Label badge selon niveau
export function getThreatChipClass(niveau) {
  const map = {
    'CRITIQUE': 'chip-red',
    'ÉLEVÉ': 'chip-yellow',
    'MODÉRÉ': 'chip-blue',
    'FAIBLE': 'chip-green',
  }
  return map[niveau] || 'chip-gray'
}
