// alumni_bridge_frontend/js/dashboard.js

const USERS_API = "http://localhost:8080/api/users";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Check if user is logged in
  const rawUser = localStorage.getItem("user");
  if (!rawUser) {
    // not logged in -> go to login page
    window.location.href = "login.html";
    return;
  }

  let user;
  try {
    user = JSON.parse(rawUser);
  } catch (e) {
    console.error("Error parsing user from localStorage", e);
    localStorage.removeItem("user");
    window.location.href = "login.html";
    return;
  }

  // 2. Fill user info on dashboard
  document.getElementById("userName").textContent = user.name || "Alumni";
  document.getElementById("userEmail").textContent = user.email || "-";
  document.getElementById("userRole").textContent = user.role || "student";

  // 3. Logout handler (this complements your logout.js; duplicate is harmless)
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("user");
      window.location.href = "login.html";
    });
  }

  // 4. Load live stats from backend
  loadNetworkStats();
});

async function loadNetworkStats() {
  const statusEl = document.getElementById("statsStatus");
  const totalUsersEl = document.getElementById("totalUsersValue");
  const totalAlumniEl = document.getElementById("totalAlumniValue");
  const totalStudentsEl = document.getElementById("totalStudentsValue");

  if (!statusEl || !totalUsersEl) return;

  try {
    statusEl.textContent = "Loading…";
    statusEl.style.background = "rgba(255, 209, 102, 0.18)";
    statusEl.style.color = "#ffe9a6";

    const res = await fetch(USERS_API);
    if (!res.ok) {
      throw new Error("Failed to fetch stats");
    }

    const users = await res.json();

    const totalUsers = users.length;
    const totalAlumni = users.filter(
      (u) => u.role?.toLowerCase() === "alumni"
    ).length;
    const totalStudents = users.filter(
      (u) => u.role?.toLowerCase() === "student"
    ).length;

    totalUsersEl.textContent = totalUsers;
    totalAlumniEl.textContent = totalAlumni;
    totalStudentsEl.textContent = totalStudents;

    statusEl.textContent = "Live";
    statusEl.style.background = "rgba(40, 199, 111, 0.18)";
    statusEl.style.color = "#c2ffdf";
  } catch (err) {
    console.error("Error loading stats:", err);
    statusEl.textContent = "Offline";
    statusEl.style.background = "rgba(255, 77, 90, 0.24)";
    statusEl.style.color = "#ffd6dd";
  }
}
