document.getElementById("loginForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorDiv = document.getElementById("error");

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (!data.ok) {
      errorDiv.textContent = "Invalid username or password";
      return;
    }

    sessionStorage.setItem("loggedIn", "true");
    sessionStorage.setItem("user", JSON.stringify(data.user));

    window.location.href = "index.html";
  } catch (err) {
    errorDiv.textContent = "Server error. Please try again later.";
  }
});
