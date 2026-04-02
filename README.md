# 🔍 IBS — Veille Concurrentielle

Application de veille concurrentielle IA pour le marché des boissons au Sénégal.  
Powered by **Qwen3-Coder-480B** via OpenRouter (gratuit).

---

## 🚀 Setup en 5 minutes

### 1. Cloner & installer
```bash
npm install
```

### 2. Configurer la clé API (GRATUITE)

1. Crée un compte sur [openrouter.ai](https://openrouter.ai)
2. Va dans **Keys** → **Create Key**
3. Copie la clé

```bash
# Crée un fichier .env à la racine du projet
cp .env.example .env
```

Ouvre `.env` et remplace la valeur :
```
VITE_OPENROUTER_API_KEY=sk-or-v1-TA_VRAIE_CLE_ICI
```

### 3. Lancer l'application
```bash
npm run dev
```

Ouvre [http://localhost:5173](http://localhost:5173)

---

## 🎯 Fonctionnalités

- **4 concurrents pré-configurés** : Kirène, SOBOA, Pepsi, Nía
- **Analyse IA complète** : Profil, produits, présence digitale, forces/faiblesses
- **Score de menace** : Notation automatique de 1 à 10
- **Opportunités IBS** : Recommandations stratégiques personnalisées
- **Ajout de concurrents** : Tracker n'importe quelle marque
- **Interface dark mode** : Design professionnel

---

## 🔧 Stack technique

| Outil | Usage |
|-------|-------|
| React 18 + Vite | Framework frontend |
| Tailwind CSS | Styling |
| OpenRouter | API Gateway gratuit |
| Qwen3-Coder-480B | Modèle IA (GRATUIT) |

---

## 📁 Structure du projet

```
src/
├── App.jsx                    # Orchestrateur principal
├── index.css                  # Variables CSS + styles globaux
├── main.jsx                   # Point d'entrée React
├── utils/
│   └── api.js                 # Intégration OpenRouter + prompts
└── components/
    ├── Header.jsx              # Barre de navigation
    ├── CompetitorCard.jsx      # Carte d'un concurrent
    ├── AnalysisPanel.jsx       # Rapport d'analyse détaillé
    └── AddCompetitorModal.jsx  # Modal ajout concurrent
```

---

## 💡 Pour aller plus loin

- [ ] Export PDF des rapports
- [ ] Historique des analyses (localStorage)
- [ ] Comparaison multi-concurrents
- [ ] Alertes sur nouveaux contenus (via RSS ou API sociales)
- [ ] Dashboard multi-marchés (SN + GN + ML + MR)

---

Développé pour **IBS — Industrie des Boissons du Sénégal** · Studio Eloise
