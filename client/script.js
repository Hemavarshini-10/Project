const BASE_URL = "http://localhost:5000";

// ================= REGISTER =================
async function register() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });

  if (res.ok) {
    alert("Registered successfully!");
    window.location.href = "index.html";
  } else {
    alert("Registration failed");
  }
}

// ================= LOGIN =================
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
    window.location.href = "dashboard.html";
  } else {
    alert("Login failed");
  }
}

// ================= ADD SCORE =================
async function addScore() {
  const value = document.getElementById("score").value;
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/api/scores/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({ value })
  });

  if (res.ok) {
    loadScores();
  } else {
    alert("Failed to add score");
  }
}

// ================= GET SCORES =================
async function loadScores() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/api/scores`, {
    headers: {
      "Authorization": "Bearer " + token
    }
  });

  const data = await res.json();

  console.log("Scores:", data); // 🔥 debug

  const list = document.getElementById("scoreList");
  if (!list) return;

  list.innerHTML = "";

  data.forEach(score => {
const li = document.createElement("li");
li.style.background = "#334155";
li.style.margin = "10px";
li.style.padding = "10px";
li.style.borderRadius = "8px";

li.innerHTML = `
  <strong>Score:</strong> ${score.value}
`;

list.appendChild(li);
  });
}

// ================= LOAD CHARITIES =================
async function loadCharities() {
  const res = await fetch(`${BASE_URL}/api/charities`);
  const data = await res.json();

  const select = document.getElementById("charitySelect");
  if (!select) return;

  select.innerHTML = "";

  data.forEach(c => {
    const option = document.createElement("option");
    option.value = c._id;
    option.textContent = c.name;
    select.appendChild(option);
  });
}

// ================= SELECT CHARITY =================
async function selectCharity() {
  const token = localStorage.getItem("token");
  const charityId = document.getElementById("charitySelect").value;

  await fetch(`${BASE_URL}/api/charities/select`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({ charityId })
  });

  document.getElementById("selectedCharity").textContent = "Selected!";
}
function showUser() {
  const token = localStorage.getItem("token");

  if (token) {
    const payload = JSON.parse(atob(token.split('.')[1]));
    document.getElementById("username").textContent = "User ID: " + payload.id;
  }
}
async function subscribe(plan) {
  console.log("CLICKED:", plan); // 👈 ADD THIS

  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/api/subscription/subscribe`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({ plan })
  });

  console.log("STATUS:", res.status); // 👈 ADD

  const data = await res.json();
  console.log("RESPONSE:", data); // 👈 ADD

  document.getElementById("subStatus").textContent =
    "Subscribed to " + plan;
}
// ================= INIT =================
window.onload = () => {
  loadScores();
  loadCharities();
};