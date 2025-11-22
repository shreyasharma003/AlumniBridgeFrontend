// Check login
const user = JSON.parse(localStorage.getItem("user"));
if (!user) {
  alert("Please login to access Search!");
  window.location.href = "login.html";
}

const backendURL = "http://localhost:8080/api/users";

// DOM elements
const resultsContainer = document.getElementById("resultsContainer");
const searchInput = document.getElementById("searchInput");

// Fetch all alumni
async function loadAlumni() {
  try {
    const response = await fetch(backendURL);
    const data = await response.json();

    // Filter only alumni role
    const alumniList = data.filter((u) => u.role === "alumni");

    displayResults(alumniList);

    // Add live search
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.toLowerCase();

      const filtered = alumniList.filter((a) =>
        a.name.toLowerCase().includes(query)
      );

      displayResults(filtered);
    });
  } catch (error) {
    console.error("Error loading alumni:", error);
  }
}

// Display cards
function displayResults(list) {
  resultsContainer.innerHTML = "";

  if (list.length === 0) {
    resultsContainer.innerHTML = `<p>No alumni found.</p>`;
    return;
  }

  list.forEach((a) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
            <h3>${a.name}</h3>
            <p><strong>Email:</strong> ${a.email}</p>
            <p><strong>Role:</strong> ${a.role}</p>
        `;

    resultsContainer.appendChild(card);
  });
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("user");
  window.location.href = "login.html";
});

// Load data on page open
loadAlumni();
