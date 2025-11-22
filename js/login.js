const LOGIN_URL = "http://localhost:8080/api/users/login";

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const bodyData = {
    email: document.getElementById("email").value.trim(),
    password: document.getElementById("password").value.trim(),
  };

  try {
    const response = await fetch(LOGIN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bodyData),
    });

    const data = await response.json();

    if (response.ok) {
      // Store logged-in user data
      localStorage.setItem("user", JSON.stringify(data));

      alert("Login Successful!");
      window.location.href = "dashboard.html";
    } else {
      document.getElementById("errorMsg").innerText =
        data || "Invalid email or password!";
    }
  } catch (error) {
    document.getElementById("errorMsg").innerText = "Server error. Try again!";
  }
});
