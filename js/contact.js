// Check login
const loggedUser = JSON.parse(localStorage.getItem("user"));
if (!loggedUser) {
  alert("Please login to access Contact Page");
  window.location.href = "login.html";
}

// Form handler
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill all fields!");
    return;
  }

  alert("Your message has been sent successfully!");
  document.getElementById("contactForm").reset();
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("user");
  window.location.href = "login.html";
});
