const {
  TRANSPORT,
  FUEL,
  RAW_MATERIALS,
  ENERGY,
  LIFESTYLE,
  INDUSTRY_SECTORS,
  TREE_SEQUESTRATION,
} = require('../data/emissionFactors');

/**
 * Calculate transport emissions
 */
function calcTransport(distanceMiles, mode = 'car') {
  const factor = TRANSPORT[mode] ?? TRANSPORT.car;
  return distanceMiles * factor;
}

/**
 * Calculate fuel emissions
 */
function calcFuel(liters, type = 'gasoline') {
  const factor = FUEL[type] ?? FUEL.gasoline;
  return liters * factor;
}

/**
 * Calculate raw material emissions
 */
function calcRawMaterial(kg, material = 'general') {
  const factor = RAW_MATERIALS[material] ?? RAW_MATERIALS.general;
  return kg * factor;
}

/**
 * Calculate energy (electricity) emissions
 */
function calcEnergy(kWh, renewable = false) {
  const factor = renewable ? ENERGY.electricityRenewable : ENERGY.electricity;
  return kWh * factor;
}

/**
 * Individual footprint calculation
 */
function calculateIndividual(data) {
  const {
    transport = [],
    fuel = [],
    rawMaterials = [],
    energy = {},
    lifestyle = {},
  } = data;

  let transportTotal = 0;
  transport.forEach((t) => {
    transportTotal += calcTransport(t.distanceMiles || 0, t.mode || 'car');
  });

  let fuelTotal = 0;
  fuel.forEach((f) => {
    fuelTotal += calcFuel(f.liters || 0, f.type || 'gasoline');
  });

  let rawTotal = 0;
  rawMaterials.forEach((r) => {
    rawTotal += calcRawMaterial(r.kg || 0, r.material || 'general');
  });

  let energyTotal = 0;
  if (energy.kWh) {
    energyTotal = calcEnergy(energy.kWh, energy.renewable);
  }

  let lifestyleTotal = 0;
  if (lifestyle.meatKg) lifestyleTotal += lifestyle.meatKg * LIFESTYLE.meatPerKg;
  if (lifestyle.dairyL) lifestyleTotal += lifestyle.dairyL * LIFESTYLE.dairyPerL;
  if (lifestyle.flightsShort) lifestyleTotal += lifestyle.flightsShort * LIFESTYLE.flightsShort;
  if (lifestyle.flightsLong) lifestyleTotal += lifestyle.flightsLong * LIFESTYLE.flightsLong;

  const total =
    transportTotal + fuelTotal + rawTotal + energyTotal + lifestyleTotal;
  const treesNeeded = Math.ceil(total / TREE_SEQUESTRATION);

  return {
    breakdown: {
      transport: Math.round(transportTotal * 100) / 100,
      fuel: Math.round(fuelTotal * 100) / 100,
      rawMaterials: Math.round(rawTotal * 100) / 100,
      energy: Math.round(energyTotal * 100) / 100,
      lifestyle: Math.round(lifestyleTotal * 100) / 100,
    },
    total: Math.round(total * 100) / 100,
    treesNeeded,
    unit: 'kg CO2e',
  };
}

/**
 * Industry footprint calculation
 */
function calculateIndustry(data) {
  const {
    sector = 'manufacturing',
    directEmissions = 0, // kg CO2 already known
    transportEmissions = 0,
    fuelEmissions = 0,
    rawMaterialEmissions = 0,
    energyConsumption = 0, // kWh
    employees = 1,
    revenueUsd = 1,
  } = data;

  const sectorData = INDUSTRY_SECTORS[sector] ?? INDUSTRY_SECTORS.manufacturing;
  const energyEmissions = energyConsumption * ENERGY.electricity;
  const sectorIntensity = sectorData.factor;

  const total =
    directEmissions +
    transportEmissions +
    fuelEmissions +
    rawMaterialEmissions +
    energyEmissions;

  const perEmployee = employees > 0 ? total / employees : total;
  const perRevenue = revenueUsd > 0 ? (total / 1000) / (revenueUsd / 1000) : 0; // kg per $1000
  const treesNeeded = Math.ceil(total / TREE_SEQUESTRATION);

  return {
    breakdown: {
      direct: directEmissions,
      transport: transportEmissions,
      fuel: fuelEmissions,
      rawMaterials: rawMaterialEmissions,
      energy: Math.round(energyEmissions * 100) / 100,
    },
    total: Math.round(total * 100) / 100,
    treesNeeded,
    perEmployee: Math.round(perEmployee * 100) / 100,
    perRevenue: Math.round(perRevenue * 100) / 100,
    sector: sectorData.label,
    unit: 'kg CO2e',
  };
}

/**
 * Quick calculation (legacy compatibility)
 */
function calculateQuick(data) {
  const {
    industryEmissions = 0,
    transportEmissions = 0,
    fuelEmissions = 0,
    rawMaterialEmissions = 0,
  } = data;

  const total =
    industryEmissions + transportEmissions + fuelEmissions + rawMaterialEmissions;
  const treesNeeded = Math.ceil(total / TREE_SEQUESTRATION);

  return {
    total: Math.round(total * 100) / 100,
    treesNeeded,
    breakdown: {
      industry: industryEmissions,
      transport: transportEmissions,
      fuel: fuelEmissions,
      rawMaterials: rawMaterialEmissions,
    },
    unit: 'kg CO2e',
  };
}

module.exports = {
  calculateIndividual,
  calculateIndustry,
  calculateQuick,
  calcTransport,
  calcFuel,
  calcRawMaterial,
  TREE_SEQUESTRATION,
  TRANSPORT,
  FUEL,
  RAW_MATERIALS,
  INDUSTRY_SECTORS,
};
