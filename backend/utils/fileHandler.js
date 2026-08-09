const fs = require('fs');
const path = require('path');

function readJson(filename, fallback = {}) {
  const file = path.join(__dirname, '..', 'data', filename);
  try {
    if (!fs.existsSync(file)) {
      fs.writeFileSync(file, JSON.stringify(fallback, null, 2));
      return fallback;
    }
    const raw = fs.readFileSync(file);
    return JSON.parse(raw);
  } catch (err) {
    console.error('readJson error', err);
    return fallback;
  }
}

function writeJson(filename, data) {
  const file = path.join(__dirname, '..', 'data', filename);
  try {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
    return true;
  } catch (err) {
    console.error('writeJson error', err);
    return false;
  }
}

module.exports = { readJson, writeJson };
