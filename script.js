/* Carbon footprint calculator - matches carbon_footprint_calc.c logic */
const TRANSPORT_CAR = 2.31;  // kg CO2 per mile
const TRANSPORT_BUS = 0.89;  // kg CO2 per mile
const FUEL_FACTOR = 2.31;    // kg CO2 per liter
const RAW_MATERIAL_FACTOR = 3.0; // kg CO2 per kg
const TREE_RATE = 22.0;      // kg CO2 per tree per year

function calculateEmissions() {
  const distance = parseFloat(document.getElementById('distance').value) || 0;
  const mode = document.getElementById('transport-mode').value;
  const fuelConsumed = parseFloat(document.getElementById('fuel-consumed').value) || 0;
  const rawMaterialUsed = parseFloat(document.getElementById('raw-material-used').value) || 0;

  const transportFactor = mode === 'C' ? TRANSPORT_CAR : TRANSPORT_BUS;
  const transportEmissions = distance * transportFactor;
  const fuelEmissions = fuelConsumed * FUEL_FACTOR;
  const rawMaterialEmissions = rawMaterialUsed * RAW_MATERIAL_FACTOR;
  const totalEmissions = transportEmissions + fuelEmissions + rawMaterialEmissions;
  const treesNeeded = Math.ceil(totalEmissions / TREE_RATE);

  document.getElementById('transport-emissions').textContent =
    'Transportation Emissions: ' + transportEmissions.toFixed(2) + ' kg CO2';
  document.getElementById('fuel-emissions').textContent =
    'Fuel Emissions: ' + fuelEmissions.toFixed(2) + ' kg CO2';
  document.getElementById('raw-material-emissions').textContent =
    'Raw Material Emissions: ' + rawMaterialEmissions.toFixed(2) + ' kg CO2';
  document.getElementById('total-emissions').textContent =
    'Total Carbon Footprint: ' + totalEmissions.toFixed(2) + ' kg CO2';
  document.getElementById('trees-needed').textContent =
    'Plant approximately ' + treesNeeded + ' trees to offset.';

  document.getElementById('results').classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('calculator-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      calculateEmissions();
    });
  }
});
