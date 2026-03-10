# Henosis Pro

**Carbon footprint intelligence platform** — analyzes emissions for individuals and industries, with data-driven insights and recommendations to reduce environmental impact.

1st Hackathon Participation — 2024 Hack4SDG | B.Tech 1st year

---

## Quick Start

```bash
npm install
npm start
```

Then open **http://localhost:3000** in your browser.

---

## Features

- **Individual calculator** — transport, fuel, energy, lifestyle, raw materials
- **Industry calculator** — by sector (manufacturing, energy, tech, etc.) with Scope 1/2/3 inputs
- **Data-driven insights** — identifies top emission sources and benchmarks
- **Recommendations** — actionable steps to reduce footprint
- **Tree offset** — approximate trees needed to sequester emissions

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/factors` | GET | Emission factors reference |
| `/api/calculate/individual` | POST | Individual footprint |
| `/api/calculate/industry` | POST | Industry footprint |
| `/api/calculate/quick` | POST | Legacy quick calculation |

## Pages (collaboration)

| URL | Description |
|-----|-------------|
| `/` | **Henosis Pro** — full dashboard (individual + industry) |
| `/calculator.html` | Transport & fuel calculator (from C logic) |
| `/quick.html` | Direct emissions (industry, transport, fuel, raw) |

All pages link to each other. `index.html` and `index1.html` (root) are for static/GitHub Pages deployment.

## Project Structure

```
├── server/           # Express backend
│   ├── index.js      # API routes
│   ├── data/         # Emission factors
│   └── services/     # Calculator & insights
├── public/
│   ├── pro.html      # Interactive Pro dashboard
│   ├── calculator.html
│   ├── quick.html
│   ├── styles.css
│   └── script.js
├── index.html        # Transport calc (static)
├── index1.html       # Quick calc (static)
├── styles.css
├── script.js
└── package.json
```
