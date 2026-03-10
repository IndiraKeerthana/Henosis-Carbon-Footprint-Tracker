const express = require('express');
const cors = require('cors');
const path = require('path');
const {
  calculateIndividual,
  calculateIndustry,
  calculateQuick,
  TRANSPORT,
  FUEL,
  RAW_MATERIALS,
  INDUSTRY_SECTORS,
} = require('./services/calculator');
const {
  getInsights,
  getRecommendations,
  getIndustryRecommendations,
  getBenchmarks,
} = require('./services/insights');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Henosis Pro API' });
});

// Emission factors (for frontend)
app.get('/api/factors', (req, res) => {
  res.json({
    transport: TRANSPORT,
    fuel: FUEL,
    rawMaterials: RAW_MATERIALS,
    industrySectors: INDUSTRY_SECTORS,
  });
});

// Benchmarks
app.get('/api/benchmarks', (req, res) => {
  res.json(getBenchmarks());
});

// Individual footprint
app.post('/api/calculate/individual', (req, res) => {
  try {
    const result = calculateIndividual(req.body);
    const insights = getInsights(result);
    const recommendations = getRecommendations(result);
    res.json({
      success: true,
      result,
      insights,
      recommendations,
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({ success: false, error: err.message });
  }
});

// Industry footprint
app.post('/api/calculate/industry', (req, res) => {
  try {
    const result = calculateIndustry(req.body);
    const recommendations = getIndustryRecommendations(result);
    res.json({
      success: true,
      result,
      recommendations,
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({ success: false, error: err.message });
  }
});

// Quick calculation (legacy)
app.post('/api/calculate/quick', (req, res) => {
  try {
    const result = calculateQuick(req.body);
    const insights = getInsights(result);
    const recommendations = getRecommendations(result);
    res.json({
      success: true,
      result,
      insights,
      recommendations,
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({ success: false, error: err.message });
  }
});

// SPA fallback - serve pro page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'pro.html'));
});

app.listen(PORT, () => {
  console.log(`Henosis Pro API running at http://localhost:${PORT}`);
});
