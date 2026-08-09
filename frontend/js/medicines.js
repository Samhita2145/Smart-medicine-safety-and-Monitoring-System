const API_URL = "http://localhost:5000/api/medicines";

document.getElementById("addMedForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("medName").value;
  const expiry = document.getElementById("medExpiry").value;
  const quantity = document.getElementById("medQty").value;
  const dosage = document.getElementById("medDosage").value;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, expiry, quantity, dosage })
  });

  loadMedicines();
  e.target.reset();
});

async function loadMedicines() {
  const res = await fetch(API_URL);
  const data = await res.json();
  const list = document.getElementById("medList");
  list.innerHTML = "";

  data.medicines.forEach(med => {
    let rowClass = "safe-row";
    let expiryLabel = "--";

    if (med.daysLeft !== null) {
      if (med.daysLeft < 0) {
        rowClass = "expired-row";
        expiryLabel = `${med.expiry} <br> <small>(Expired)</small>`;
      }
      else if (med.daysLeft <= 30) {
        rowClass = "expiring-row";
        expiryLabel = `${med.expiry} <br> <small>(${med.daysLeft} days left)</small>`;
      }
      else {
        expiryLabel = `${med.expiry} <br> <small>(${med.daysLeft} days left)</small>`;
      }
    }

    const tr = document.createElement("tr");
    tr.className = rowClass;

    tr.innerHTML = `
      <td>${med.name}</td>
      <td>${med.dosage}</td>
      <td>${med.quantity}</td>
      <td>
        ${med.requiresColdStorage
          ? `<span class="tag cold">YES</span>`
          : `<span class="tag safe">NO</span>`}
      </td>
      <td>${expiryLabel}</td>
      <td>
        <button class="deleteBtn" onclick="deleteMed(${med.id})">Delete</button>
      </td>
    `;

    list.appendChild(tr);
  });
}

async function deleteMed(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadMedicines();
}

function logout() {
  sessionStorage.clear();
  window.location.href = "login.html";
}

// Load medicines on page open
loadMedicines();
