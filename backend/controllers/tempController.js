const fs = require("fs");
const path = require("path");

const historyFile = path.join(__dirname, "../data/tempHistory.json");

// Generate random 2–8 °C temperature
function simulateTemperature() {
  const rand = Math.random();

  // 70% of the time -> safe range (2–8°C)
  if (rand < 0.7) {
    return (Math.random() * 6 + 2).toFixed(1); // 2 to 8
  }

  // 15% of the time -> too cold (0 to 1.9°C)
  if (rand < 0.85) {
    return (Math.random() * 2).toFixed(1); // 0 to 2
  }

  // 15% of the time -> too hot (8.1 to 12°C)
  return (Math.random() * 4 + 8).toFixed(1); // 8 to 12
}


// GET CURRENT TEMP
exports.getCurrentTemperature = (req, res) => {
  const temp = Number(simulateTemperature());
  const time = new Date().toLocaleTimeString();

  // Save to history
  let history = [];
  try {
    history = JSON.parse(fs.readFileSync(historyFile, "utf8"));
  } catch (e) {}

  history.push({ temp, time });
  fs.writeFileSync(historyFile, JSON.stringify(history, null, 2));

  res.json({
    ok: true,
    temperature: temp,
    time: time
  });
};

// GET HISTORY
exports.getTemperatureHistory = (req, res) => {
  try {
    const history = JSON.parse(fs.readFileSync(historyFile, "utf8"));
    res.json(history);
  } catch (e) {
    res.json([]);
  }
};
