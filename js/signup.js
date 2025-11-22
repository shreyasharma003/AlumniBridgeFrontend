const BASE_URL = "http://localhost:8080/api/users";

document.getElementById("signupForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const userData = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    password: document.getElementById("password").value.trim(),
    role: document.getElementById("role").value.trim(),
  };

  try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const result = await response.text();

    if (response.ok) {
      alert("Account created successfully!");
      window.location.href = "login.html";
    } else {
      document.getElementById("errorMsg").innerText = result;
    }
  } catch (err) {
    document.getElementById("errorMsg").innerText = "Server error. Try again!";
  }
});
