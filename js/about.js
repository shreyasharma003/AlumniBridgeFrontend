// Redirect if not logged in
const user = JSON.parse(localStorage.getItem("user"));
if (!user) {
  alert("Please login first!");
  window.location.href = "login.html";
}

// Logout functionality
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("user");
  window.location.href = "login.html";
});
