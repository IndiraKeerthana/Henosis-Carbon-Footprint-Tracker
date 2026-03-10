/**
 * Emission factors (kg CO2e per unit) - IPCC & EPA-derived
 * Based on existing C logic, expanded for industry sectors
 */

const TRANSPORT = {
  car: 2.31,           // kg CO2 per mile
  bus: 0.89,           // kg CO2 per mile
  train: 0.41,         // kg CO2 per mile
  plane: 0.53,         // kg CO2 per mile (short-haul)
  planeLong: 0.25,     // kg CO2 per mile (long-haul)
  motorcycle: 0.21,    // kg CO2 per mile
  bicycle: 0,          // zero direct emissions
  walk: 0,
  ev: 0.05,            // kg CO2 per mile (electric, grid mix)
};

const FUEL = {
  gasoline: 2.31,      // kg CO2 per liter
  diesel: 2.68,        // kg CO2 per liter
  naturalGas: 2.0,     // kg CO2 per m³
  coal: 2.42,          // kg CO2 per kg
  lpg: 1.51,           // kg CO2 per liter
};

const RAW_MATERIALS = {
  steel: 1.85,         // kg CO2 per kg
  cement: 0.93,        // kg CO2 per kg
  plastic: 3.5,        // kg CO2 per kg
  aluminum: 11.46,     // kg CO2 per kg
  paper: 0.93,         // kg CO2 per kg
  general: 3.0,        // kg CO2 per kg (from C code)
};

const ENERGY = {
  electricity: 0.475,  // kg CO2 per kWh (global avg grid)
  electricityRenewable: 0.05,
};

const LIFESTYLE = {
  meatPerKg: 27,       // kg CO2 per kg beef
  dairyPerL: 3.2,
  vegPerKg: 2.0,
  flightsShort: 250,   // kg CO2 per short flight
  flightsLong: 1000,   // kg CO2 per long flight
};

const INDUSTRY_SECTORS = {
  manufacturing: { factor: 0.35, label: 'Manufacturing' },
  energy: { factor: 0.52, label: 'Energy & Utilities' },
  transport: { factor: 0.24, label: 'Transportation & Logistics' },
  construction: { factor: 0.28, label: 'Construction' },
  agriculture: { factor: 0.12, label: 'Agriculture' },
  retail: { factor: 0.08, label: 'Retail & Commerce' },
  technology: { factor: 0.06, label: 'Technology' },
  healthcare: { factor: 0.10, label: 'Healthcare' },
  food: { factor: 0.22, label: 'Food & Beverage' },
};

const TREE_SEQUESTRATION = 22.0; // kg CO2 per tree per year

module.exports = {
  TRANSPORT,
  FUEL,
  RAW_MATERIALS,
  ENERGY,
  LIFESTYLE,
  INDUSTRY_SECTORS,
  TREE_SEQUESTRATION,
};
