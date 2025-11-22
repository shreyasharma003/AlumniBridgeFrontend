// Check login
const loggedUser = JSON.parse(localStorage.getItem("user"));
if (!loggedUser) {
  alert("Please login to continue");
  window.location.href = "login.html";
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("user");
  window.location.href = "login.html";
});

// For now, clicking join shows message
document.querySelectorAll(".join-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("You have registered for this event!");
  });
});
