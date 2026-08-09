const { readJson, writeJson } = require('../utils/fileHandler');

// Medicines that ALWAYS require 2–8°C
const coldStorageMedicines = [
  "insulin", "vaccine", "rabies vaccine", "tetanus vaccine",
  "insulin pen", "insulin vial", "growth hormone", "biologicals",
  "erythropoietin", "hepatitis vaccine", "polio vaccine",
  "eye drops", "calcitonin", "interferon"
];

// Detect cold storage medicine
function isColdStorageMedicine(name) {
  return coldStorageMedicines.some(m =>
    name.toLowerCase().includes(m)
  );
}

// Calculate days to expiry
function computeDaysLeft(expiryDate) {
  try {
    const today = new Date();
    const exp = new Date(expiryDate);
    const diff = exp - today;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  } catch {
    return null;
  }
}

// LIST
function listMedicines(req, res) {
  const meds = readJson("medicines.json", []);

  // Add expiry info dynamically
  meds.forEach(m => {
    m.daysLeft = computeDaysLeft(m.expiry);
  });

  res.json({ ok: true, medicines: meds });
}

// ADD
function addMedicine(req, res) {
  const meds = readJson("medicines.json", []);
  const { name, expiry, quantity, dosage } = req.body;

  const id = meds.length ? Math.max(...meds.map(m => m.id)) + 1 : 1;

  const newMed = {
    id,
    name,
    expiry,
    quantity,
    dosage,
    requiresColdStorage: isColdStorageMedicine(name)
  };

  meds.push(newMed);
  writeJson("medicines.json", meds);

  res.json({ ok: true, medicine: newMed });
}

// DELETE
function deleteMedicine(req, res) {
  const id = Number(req.params.id);
  let meds = readJson("medicines.json", []);
  meds = meds.filter(m => m.id !== id);
  writeJson("medicines.json", meds);

  res.json({ ok: true });
}
function listColdMedicines(req, res) {
  const meds = readJson("medicines.json", []);
  const cold = meds.filter(m => m.requiresColdStorage);
  res.json({ ok: true, coldMedicines: cold });
}


module.exports = {
  listMedicines,
  addMedicine,
  deleteMedicine,
  listColdMedicines
};
