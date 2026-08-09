const { readJson, writeJson } = require('../utils/fileHandler');

function getSettings(req, res) {
  const settings = readJson('settings.json', { safeMin: 2, safeMax: 8, updateIntervalSec: 15 });
  res.json({ ok: true, settings });
}

function updateSettings(req, res) {
  const body = req.body;
  const settings = Object.assign(readJson('settings.json', {}), body);
  writeJson('settings.json', settings);
  res.json({ ok: true, settings });
}

module.exports = { getSettings, updateSettings };
