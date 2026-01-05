# 📊 Portfolio Viewer

Application web minimaliste pour visualiser des portfolios financiers.

## 🎯 Description

Portfolio Viewer est une application de gestion de patrimoine simplifiée qui permet de consulter et d'analyser des portfolios d'investissement. L'application affiche les informations clés de chaque portfolio, leurs positions et l'allocation d'actifs.

**Développé avec Claude Code + MCP Database**

## ✨ Fonctionnalités

- 📋 Vue d'ensemble de tous les portfolios
- 🔍 Détails complets pour chaque portfolio
- 📊 Calcul automatique de l'allocation par classe d'actif
- 💼 Visualisation des positions individuelles
- 🎨 Interface élégante avec design professionnel
- 📱 Design responsive (mobile-friendly)

## 🚀 Démarrage rapide

### Installation

```bash
npm install
```

### Lancement de l'application

```bash
npm start
```

L'application sera disponible sur : **http://localhost:3000**

## 📡 API Endpoints

Le serveur expose 3 endpoints REST:

### 1. Liste des portfolios
```
GET /api/portfolios
```
Retourne la liste de tous les portfolios avec leurs informations de base.

**Exemple de réponse:**
```json
[
  {
    "id": 1,
    "name": "Portfolio A",
    "strategy": "Balanced Growth",
    "totalValue": 250000,
    "currency": "EUR",
    "positionsCount": 5
  }
]
```

### 2. Détails d'un portfolio
```
GET /api/portfolio/:id
```
Retourne les détails complets d'un portfolio, incluant toutes ses positions.

**Exemple de réponse:**
```json
{
  "id": 1,
  "name": "Portfolio A",
  "strategy": "Balanced Growth",
  "totalValue": 250000,
  "currency": "EUR",
  "positions": [
    {
      "id": 1,
      "name": "Apple Inc.",
      "assetClass": "Actions",
      "quantity": 100,
      "value": 50000
    }
  ]
}
```

### 3. Allocation d'actifs
```
GET /api/allocation/:id
```
Calcule et retourne l'allocation par classe d'actif pour un portfolio.

**Exemple de réponse:**
```json
{
  "portfolioId": 1,
  "portfolioName": "Portfolio A",
  "totalValue": 250000,
  "allocation": {
    "Actions": {
      "value": 150000,
      "percentage": 60
    },
    "Obligations": {
      "value": 100000,
      "percentage": 40
    }
  }
}
```

## 🗂️ Structure du projet

```
portfolio-viewer/
├── server.js              # Backend Node.js + Express
├── package.json           # Configuration et dépendances
├── README.md              # Documentation
├── .gitignore            # Fichiers à ignorer par Git
└── public/
    ├── index.html        # Interface utilisateur
    └── styles.css        # Styles CSS
```

## 📦 Données

Actuellement, l'application utilise des **données mock** définies directement dans `server.js`.

### Portfolios de démonstration :
- **Portfolio A** - Balanced Growth (250k EUR, 5 positions)
- **Portfolio B** - Conservative Income (500k EUR, 3 positions)
- **Portfolio C** - Aggressive Growth (180k EUR, 7 positions)

> **Note:** Le backend est conçu pour s'intégrer facilement avec un serveur MCP Database. Les données mock seront remplacées par des appels à la base de données MCP dans une prochaine version.

## 🛠️ Technologies utilisées

- **Backend:** Node.js, Express.js
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **API:** REST
- **Design:** CSS moderne avec gradients et animations

## 🎨 Design

L'interface utilise une palette de couleurs inspirée du secteur Wealth Management :
- Bleu marine (`#1e3a5f`) - Confiance et stabilité
- Or (`#d4af37`) - Richesse et excellence
- Dégradés modernes pour un aspect professionnel

## 📝 Licence

MIT

## 👨‍💻 Développement

Ce projet a été développé avec **Claude Code** en utilisant l'architecture **MCP (Model Context Protocol)** pour la connexion aux données.

---

**Made with ❤️ using Claude Code + MCP Database**
