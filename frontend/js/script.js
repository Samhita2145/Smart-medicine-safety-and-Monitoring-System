//--------------------------------------------------
// GLOBAL VARIABLES
//--------------------------------------------------
let safeMin = 2;
let safeMax = 8;
let updateInterval = 15000; // default 15 seconds

//--------------------------------------------------
// LOAD SETTINGS FROM BACKEND
//--------------------------------------------------
async function loadSettings() {
  try {
    const res = await fetch("http://localhost:5000/api/settings");
    const data = await res.json();

    safeMin = Number(data.settings.safeMin);
    safeMax = Number(data.settings.safeMax);
    updateInterval = Number(data.settings.updateIntervalSec) * 1000;

    console.log("Settings Loaded:", safeMin, safeMax, updateInterval);
  } catch (err) {
    console.error("Error loading settings:", err);
  }
}

//--------------------------------------------------
// LOGOUT FUNCTION
//--------------------------------------------------
document.getElementById("logoutBtn").onclick = () => {
  sessionStorage.clear();
  window.location.href = "login.html";
};

//--------------------------------------------------
// CREATE CHART
//--------------------------------------------------
let tempChart;

function createChart() {
  const ctx = document.getElementById("tempChart").getContext("2d");

  tempChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: [],
      datasets: [
        {
          label: "Temperature (°C)",
          data: [],
          pointBackgroundColor: [],
          pointBorderColor: [],
          borderWidth: 2,
          tension: 0.3,
          segment: {
            borderColor: ctx => {
              const i = ctx.p0DataIndex;
              const value = tempChart.data.datasets[0].data[i];
              return value >= safeMin && value <= safeMax ? "#0277bd" : "red";
            }
          }
        }
      ]
    },
    options: {
      responsive: true,
      scales: {
        y: { suggestedMin: 0, suggestedMax: 12 }
      }
    }
  });
}

//--------------------------------------------------
// FETCH CURRENT TEMPERATURE
//--------------------------------------------------
async function fetchCurrentTemperature() {
  try {
    const res = await fetch("http://localhost:5000/api/temperature/current");
    const data = await res.json();

    const temp = Number(data.temperature);
    const time = data.time;

    updateDashboard(temp);
    appendToChart(time, temp);
    checkColdMedicineRisk(temp);

  } catch (err) {
    console.error("Error fetching temperature:", err);
  }
}

//--------------------------------------------------
// UPDATE DASHBOARD UI
//--------------------------------------------------
function updateDashboard(temp) {
  document.getElementById("temp").textContent = temp + " °C";

  if (temp >= safeMin && temp <= safeMax) {
    document.getElementById("status").textContent = "Safe";
    document.getElementById("status").className = "status safe";
    document.getElementById("cooling").textContent = "OFF";
    document.getElementById("alerts").textContent = "Temperature Safe";
  } else {
    document.getElementById("status").textContent = "Unsafe";
    document.getElementById("status").className = "status unsafe";
    document.getElementById("cooling").textContent = "ON";
    document.getElementById("alerts").textContent =
      temp < safeMin ? "Too Cold!" : "Too Hot!";
  }
}

//--------------------------------------------------
// CHART UPDATE
//--------------------------------------------------
function appendToChart(time, temp) {
  tempChart.data.labels.push(time);
  tempChart.data.datasets[0].data.push(temp);

  const color = temp >= safeMin && temp <= safeMax ? "#0277bd" : "red";
  tempChart.data.datasets[0].pointBackgroundColor.push(color);
  tempChart.data.datasets[0].pointBorderColor.push(color);

  if (tempChart.data.labels.length > 50) {
    tempChart.data.labels.shift();
    tempChart.data.datasets[0].data.shift();
    tempChart.data.datasets[0].pointBackgroundColor.shift();
    tempChart.data.datasets[0].pointBorderColor.shift();
  }

  tempChart.update();
}

//--------------------------------------------------
// MEDICINE SAFETY CHECK (COLD STORAGE)
//--------------------------------------------------
async function checkColdMedicineRisk(temp) {
  try {
    const res = await fetch("http://localhost:5000/api/medicines/cold");
    const data = await res.json();

    const coldMeds = data.coldMedicines;
    const box = document.getElementById("medSafetyStatus");

    if (!coldMeds || coldMeds.length === 0) {
      box.innerHTML = "No Cold-Storage Medicines";
      return;
    }

    if (temp >= safeMin && temp <= safeMax) {
      box.innerHTML = `🟢 Safe (${coldMeds.length} meds)`;
    } else {
      box.innerHTML = `🔴 AT RISK! (${coldMeds.length} cold medicines)`;
      document.getElementById("alerts").innerHTML =
        `⚠️ <b>Cold-storage medicines at risk!</b>`;
    }

  } catch (err) {
    console.error("Cold medicine check failed:", err);
    document.getElementById("medSafetyStatus").innerHTML =
      "Error checking medicines";
  }
}

//--------------------------------------------------
// START SYSTEM
//--------------------------------------------------
(async () => {
  await loadSettings();
  createChart();
  await fetchCurrentTemperature();

  setInterval(fetchCurrentTemperature, updateInterval);
})();
