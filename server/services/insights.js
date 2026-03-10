/**
 * Data-driven insights and recommendations engine
 */

const { TREE_SEQUESTRATION } = require('../data/emissionFactors');

const RECOMMENDATIONS = {
  transport: [
    {
      id: 't1',
      category: 'transport',
      title: 'Switch to public transit',
      impact: 0.6,
      effort: 'medium',
      description: 'Replace 50% of car trips with bus/train to cut transport emissions by ~60%.',
    },
    {
      id: 't2',
      category: 'transport',
      title: 'Choose electric or hybrid vehicles',
      impact: 0.8,
      effort: 'high',
      description: 'Electric vehicles reduce transport emissions by up to 80% depending on grid mix.',
    },
    {
      id: 't3',
      category: 'transport',
      title: 'Carpool or rideshare',
      impact: 0.5,
      effort: 'low',
      description: 'Sharing rides halves per-person transport emissions.',
    },
    {
      id: 't4',
      category: 'transport',
      title: 'Reduce air travel',
      impact: 0.9,
      effort: 'medium',
      description: 'One long-haul flight can equal months of car use. Consider trains or video calls.',
    },
  ],
  fuel: [
    {
      id: 'f1',
      category: 'fuel',
      title: 'Improve vehicle efficiency',
      impact: 0.2,
      effort: 'low',
      description: 'Regular maintenance and proper tire pressure can reduce fuel use by ~15-20%.',
    },
    {
      id: 'f2',
      category: 'fuel',
      title: 'Switch to renewable energy sources',
      impact: 0.9,
      effort: 'high',
      description: 'Solar, wind, or biogas dramatically reduce fossil fuel emissions.',
    },
    {
      id: 'f3',
      category: 'fuel',
      title: 'Insulate buildings',
      impact: 0.3,
      effort: 'medium',
      description: 'Better insulation reduces heating/cooling fuel consumption significantly.',
    },
  ],
  energy: [
    {
      id: 'e1',
      category: 'energy',
      title: 'Switch to green electricity',
      impact: 0.9,
      effort: 'low',
      description: 'Many utilities offer renewable energy plans at similar cost.',
    },
    {
      id: 'e2',
      category: 'energy',
      title: 'Optimize HVAC and lighting',
      impact: 0.25,
      effort: 'medium',
      description: 'LED lights and smart thermostats can cut electricity use by 20-30%.',
    },
    {
      id: 'e3',
      category: 'energy',
      title: 'Install on-site solar',
      impact: 0.7,
      effort: 'high',
      description: 'Rooftop or ground solar reduces grid dependence and emissions.',
    },
  ],
  lifestyle: [
    {
      id: 'l1',
      category: 'lifestyle',
      title: 'Reduce meat consumption',
      impact: 0.5,
      effort: 'medium',
      description: 'Shifting to plant-based meals 2-3 times weekly cuts food emissions noticeably.',
    },
    {
      id: 'l2',
      category: 'lifestyle',
      title: 'Choose local and seasonal food',
      impact: 0.2,
      effort: 'low',
      description: 'Local produce reduces transport and refrigeration emissions.',
    },
  ],
  rawMaterials: [
    {
      id: 'r1',
      category: 'rawMaterials',
      title: 'Use recycled materials',
      impact: 0.4,
      effort: 'medium',
      description: 'Recycled steel, aluminum, and plastic have much lower embedded carbon.',
    },
    {
      id: 'r2',
      category: 'rawMaterials',
      title: 'Design for circularity',
      impact: 0.5,
      effort: 'high',
      description: 'Products designed for reuse and recycling reduce raw material demand.',
    },
  ],
};

function getBenchmarks() {
  return {
    individualAnnual: {
      globalAvg: 4000, // kg CO2e per capita
      usAvg: 15000,
      euAvg: 7000,
      indiaAvg: 2000,
      sustainable: 2000,
    },
    industry: {
      manufacturing: 0.35,
      tech: 0.06,
      energy: 0.52,
    },
  };
}

function getInsights(result) {
  const insights = [];
  const { breakdown, total } = result;

  if (!breakdown) return insights;

  const categories = Object.entries(breakdown).filter(([, v]) => v > 0);
  const topCategory = categories.sort((a, b) => b[1] - a[1])[0];

  if (topCategory) {
    const [cat, value] = topCategory;
    const pct = ((value / total) * 100).toFixed(0);
    insights.push({
      type: 'highlight',
      message: `${cat} accounts for ${pct}% of your footprint — focus reduction efforts here.`,
      category: cat,
    });
  }

  const annualAvg = 4000; // kg CO2e
  if (total > annualAvg) {
    insights.push({
      type: 'warning',
      message: `Your footprint exceeds the global average (~${annualAvg} kg/year). Consider the recommendations below.`,
    });
  } else if (total < 2000) {
    insights.push({
      type: 'positive',
      message: 'Your footprint is below the sustainable target. Keep it up!',
    });
  }

  return insights;
}

function getRecommendations(result, limit = 5) {
  const recs = [];
  const { breakdown } = result;
  if (!breakdown) return recs;

  const categoryOrder = Object.entries(breakdown)
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([c]) => c);

  const seen = new Set();
  for (const cat of categoryOrder) {
    const key = cat === 'rawMaterials' ? 'rawMaterials' : cat;
    const list = RECOMMENDATIONS[key] || [];
    for (const r of list) {
      if (!seen.has(r.id) && recs.length < limit) {
        recs.push(r);
        seen.add(r.id);
      }
    }
  }

  // Fill with general recs if needed
  const all = Object.values(RECOMMENDATIONS).flat();
  for (const r of all) {
    if (!seen.has(r.id) && recs.length < limit) {
      recs.push(r);
      seen.add(r.id);
    }
  }

  return recs.slice(0, limit);
}

function getIndustryRecommendations(result) {
  const recs = [
    {
      id: 'i1',
      title: 'Conduct a Scope 3 emissions audit',
      impact: 'high',
      description: 'Many emissions come from supply chain. Mapping Scope 3 unlocks reduction opportunities.',
    },
    {
      id: 'i2',
      title: 'Set science-based targets (SBTi)',
      impact: 'high',
      description: 'Align reduction targets with 1.5°C pathways for credibility and accountability.',
    },
    {
      id: 'i3',
      title: 'Invest in energy efficiency',
      impact: 'medium',
      description: 'Upgrading equipment and processes often yields fast paybacks and emission cuts.',
    },
    {
      id: 'i4',
      title: 'Procure renewable electricity',
      impact: 'high',
      description: 'PPAs and RECs can decarbonize operations significantly.',
    },
    {
      id: 'i5',
      title: 'Engage suppliers on emissions',
      impact: 'medium',
      description: 'Supplier sustainability programs reduce Scope 3 and reputational risk.',
    },
  ];
  return recs;
}

module.exports = {
  getInsights,
  getRecommendations,
  getIndustryRecommendations,
  getBenchmarks,
  RECOMMENDATIONS,
};
