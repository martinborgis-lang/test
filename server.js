const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// ============================================
// DONNÉES MOCK - Portfolios
// ============================================
// À terme, ces données proviendront du serveur MCP Database

const mockPortfolios = [
  {
    id: 1,
    name: 'Portfolio A',
    strategy: 'Balanced Growth',
    totalValue: 250000,
    currency: 'EUR',
    positions: [
      { id: 1, name: 'Apple Inc.', assetClass: 'Actions', quantity: 100, value: 50000 },
      { id: 2, name: 'Microsoft Corp.', assetClass: 'Actions', quantity: 80, value: 60000 },
      { id: 3, name: 'Obligations US 10Y', assetClass: 'Obligations', quantity: 500, value: 80000 },
      { id: 4, name: 'ETF S&P 500', assetClass: 'Actions', quantity: 200, value: 40000 },
      { id: 5, name: 'Obligations Corp AAA', assetClass: 'Obligations', quantity: 200, value: 20000 }
    ]
  },
  {
    id: 2,
    name: 'Portfolio B',
    strategy: 'Conservative Income',
    totalValue: 500000,
    currency: 'EUR',
    positions: [
      { id: 6, name: 'Obligations Allemagne 5Y', assetClass: 'Obligations', quantity: 1000, value: 300000 },
      { id: 7, name: 'Fonds Monétaire', assetClass: 'Obligations', quantity: 500, value: 150000 },
      { id: 8, name: 'Actions Dividendes', assetClass: 'Actions', quantity: 300, value: 50000 }
    ]
  },
  {
    id: 3,
    name: 'Portfolio C',
    strategy: 'Aggressive Growth',
    totalValue: 180000,
    currency: 'EUR',
    positions: [
      { id: 9, name: 'Tesla Inc.', assetClass: 'Actions', quantity: 50, value: 30000 },
      { id: 10, name: 'NVIDIA Corp.', assetClass: 'Actions', quantity: 40, value: 35000 },
      { id: 11, name: 'ETF Tech NASDAQ', assetClass: 'Actions', quantity: 150, value: 45000 },
      { id: 12, name: 'Amazon.com', assetClass: 'Actions', quantity: 60, value: 40000 },
      { id: 13, name: 'Alphabet Inc.', assetClass: 'Actions', quantity: 50, value: 20000 },
      { id: 14, name: 'Meta Platforms', assetClass: 'Actions', quantity: 30, value: 8000 },
      { id: 15, name: 'Obligations Convertibles', assetClass: 'Obligations', quantity: 20, value: 2000 }
    ]
  }
];

// ============================================
// ROUTES API
// ============================================

// GET /api/portfolios - Retourne la liste des portfolios
app.get('/api/portfolios', (req, res) => {
  // Retourne uniquement les infos de base (sans les positions)
  const portfoliosSummary = mockPortfolios.map(p => ({
    id: p.id,
    name: p.name,
    strategy: p.strategy,
    totalValue: p.totalValue,
    currency: p.currency,
    positionsCount: p.positions.length
  }));

  res.json(portfoliosSummary);
});

// GET /api/portfolio/:id - Retourne les détails complets d'un portfolio
app.get('/api/portfolio/:id', (req, res) => {
  const portfolioId = parseInt(req.params.id);
  const portfolio = mockPortfolios.find(p => p.id === portfolioId);

  if (!portfolio) {
    return res.status(404).json({ error: 'Portfolio non trouvé' });
  }

  res.json(portfolio);
});

// GET /api/allocation/:id - Calcule l'allocation par asset class
app.get('/api/allocation/:id', (req, res) => {
  const portfolioId = parseInt(req.params.id);
  const portfolio = mockPortfolios.find(p => p.id === portfolioId);

  if (!portfolio) {
    return res.status(404).json({ error: 'Portfolio non trouvé' });
  }

  // Calcul de l'allocation par classe d'actif
  const allocation = {};

  portfolio.positions.forEach(position => {
    if (!allocation[position.assetClass]) {
      allocation[position.assetClass] = {
        value: 0,
        percentage: 0
      };
    }
    allocation[position.assetClass].value += position.value;
  });

  // Calcul des pourcentages
  Object.keys(allocation).forEach(assetClass => {
    allocation[assetClass].percentage =
      Math.round((allocation[assetClass].value / portfolio.totalValue) * 100 * 100) / 100;
  });

  res.json({
    portfolioId: portfolio.id,
    portfolioName: portfolio.name,
    totalValue: portfolio.totalValue,
    allocation: allocation
  });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚀 Portfolio Viewer Server lancé sur http://localhost:${PORT}`);
  console.log(`📊 API disponible:`);
  console.log(`   - GET /api/portfolios`);
  console.log(`   - GET /api/portfolio/:id`);
  console.log(`   - GET /api/allocation/:id`);
  console.log(`\n💡 Développé avec Claude Code + MCP Database`);
});
