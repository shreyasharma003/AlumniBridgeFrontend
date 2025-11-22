// Temporary mock data — replace with API call later
const alumniData = {
  name: "Rahul Sharma",
  email: "rahul.sharma@microsoft.com",
  batch: "2019",
  course: "Computer Science",
  company: "Microsoft",
  skills: "Java, Spring Boot, React, Azure",
  linkedin: "https://www.linkedin.com/in/sample",
  photo: "../assets/default-user.jpg",
};

// Load data into UI
document.getElementById("alumniName").innerText = alumniData.name;
document.getElementById("alumniEmail").innerText = alumniData.email;
document.getElementById("alumniBatch").innerText = `Batch: ${alumniData.batch}`;
document.getElementById(
  "alumniCourse"
).innerText = `Course: ${alumniData.course}`;
document.getElementById("alumniCompany").innerText = alumniData.company;
document.getElementById("alumniSkills").innerText = alumniData.skills;
document.getElementById("alumniLinkedIn").href = alumniData.linkedin;
document.getElementById("alumniPhoto").src = alumniData.photo;

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("user");
  window.location.href = "login.html";
});
