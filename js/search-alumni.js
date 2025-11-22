const USERS_API_URL = "http://localhost:8080/api/users";

let allUsers = [];
let filteredUsers = [];
let selectedUser = null;

// Guard: user must be logged in
function ensureLoggedIn() {
  const currentUser = localStorage.getItem("user");
  if (!currentUser) {
    window.location.href = "login.html";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  ensureLoggedIn();

  const searchInput = document.getElementById("searchInput");
  const roleFilter = document.getElementById("roleFilter");
  const sortBy = document.getElementById("sortBy");
  const statusMessage = document.getElementById("statusMessage");

  const modal = document.getElementById("alumniModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const viewProfileBtn = document.getElementById("viewProfileBtn");

  // Fetch all users from backend
  fetchUsers();

  searchInput.addEventListener("input", applyFilters);
  roleFilter.addEventListener("change", applyFilters);
  sortBy.addEventListener("change", applyFilters);

  // Modal buttons
  modalCloseBtn.addEventListener("click", () => hideModal());
  closeModalBtn.addEventListener("click", () => hideModal());

  viewProfileBtn.addEventListener("click", () => {
    if (selectedUser) {
      localStorage.setItem("selectedAlumni", JSON.stringify(selectedUser));
      window.location.href = "alumni-details.html";
    }
  });

  // Close modal on background click
  modal.addEventListener("click", (e) => {
    if (e.target === modal) hideModal();
  });

  async function fetchUsers() {
    try {
      statusMessage.textContent = "Loading alumni from server...";

      const res = await fetch(USERS_API_URL);
      if (!res.ok) {
        statusMessage.textContent = "Failed to load alumni. Try again later.";
        return;
      }

      allUsers = await res.json();
      if (!Array.isArray(allUsers)) {
        allUsers = [];
      }

      if (allUsers.length === 0) {
        statusMessage.textContent = "No users found in the system yet.";
      } else {
        statusMessage.textContent = `${allUsers.length} user(s) found. Use filters to narrow down.`;
      }

      applyFilters();
    } catch (err) {
      console.error("Error fetching users:", err);
      statusMessage.textContent = "Server error while fetching alumni.";
    }
  }

  function applyFilters() {
    const search = searchInput.value.trim().toLowerCase();
    const role = roleFilter.value.toLowerCase();
    const sortValue = sortBy.value;

    filteredUsers = allUsers.filter((u) => {
      const name = (u.name || "").toLowerCase();
      const email = (u.email || "").toLowerCase();
      const userRole = (u.role || "").toLowerCase();

      const matchesSearch =
        !search || name.includes(search) || email.includes(search);
      const matchesRole = !role || userRole === role;

      return matchesSearch && matchesRole;
    });

    // Sorting
    filteredUsers.sort((a, b) => {
      const nameA = (a.name || "").toLowerCase();
      const nameB = (b.name || "").toLowerCase();

      if (sortValue === "name-desc") {
        return nameB.localeCompare(nameA);
      }
      // default: asc
      return nameA.localeCompare(nameB);
    });

    renderAlumniGrid();
  }

  function renderAlumniGrid() {
    const grid = document.getElementById("alumniGrid");
    grid.innerHTML = "";

    if (filteredUsers.length === 0) {
      grid.innerHTML =
        '<p class="status-message">No alumni match your search yet.</p>';
      return;
    }

    filteredUsers.forEach((user) => {
      const card = document.createElement("article");
      card.className = "alumni-card";

      card.innerHTML = `
        <div>
          <div class="alumni-name">${escapeHtml(
            user.name || "Unknown User"
          )}</div>
          <div class="alumni-email">${escapeHtml(
            user.email || "No email listed"
          )}</div>
          <span class="role-chip">${escapeHtml(
            user.role ? user.role : "unknown"
          )}</span>
        </div>
        <div class="card-footer">
          <a href="#" class="view-link">Quick View</a>
          <span class="id-tag">ID: ${user.id ?? "-"}</span>
        </div>
      `;

      // Whole card clickable
      card.addEventListener("click", (e) => {
        e.preventDefault();
        openModal(user);
      });

      grid.appendChild(card);
    });
  }

  function openModal(user) {
    selectedUser = user;

    document.getElementById("modalName").textContent =
      user.name || "Unknown User";
    document.getElementById("modalEmail").textContent =
      user.email || "No email listed";
    document.getElementById("modalRole").textContent = user.role || "unknown";

    document.getElementById("alumniModal").classList.remove("hidden");
  }

  function hideModal() {
    selectedUser = null;
    document.getElementById("alumniModal").classList.add("hidden");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
});
