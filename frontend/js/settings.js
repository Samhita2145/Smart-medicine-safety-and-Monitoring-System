function logout() {
  sessionStorage.clear();
  window.location.href = "login.html";
}

async function loadSettings() {
  const res = await fetch("http://localhost:5000/api/settings");
  const data = await res.json();

  if (data.ok) {
    document.getElementById("safeMin").value = data.settings.safeMin;
    document.getElementById("safeMax").value = data.settings.safeMax;
    document.getElementById("updateInterval").value = data.settings.updateIntervalSec;
  }
}

document.getElementById("settingsForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const settings = {
    safeMin: Number(document.getElementById("safeMin").value),
    safeMax: Number(document.getElementById("safeMax").value),
    updateIntervalSec: Number(document.getElementById("updateInterval").value)
  };

  await fetch("http://localhost:5000/api/settings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(settings)
  });

  alert("Settings updated");
});

loadSettings();
