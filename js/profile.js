const API_BASE = "http://localhost:8080/api/users";

// 🔹 Get logged-in user from localStorage
function getLoggedInUser() {
  const stored = localStorage.getItem("user");
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

// 🔹 Save updated user in localStorage
function setLoggedInUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
}

// 🔹 Redirect to login if not logged in
const currentUser = getLoggedInUser();
if (!currentUser) {
  window.location.href = "login.html";
}

// ---------- Populate initial UI ----------
const nameEl = document.getElementById("displayName");
const roleEl = document.getElementById("displayRole");
const companyEl = document.getElementById("displayCompany");
const emailDisplayEl = document.getElementById("displayEmail");
const batchDisplayEl = document.getElementById("displayBatch");
const locationDisplayEl = document.getElementById("displayLocation");

const profileImagePreview = document.getElementById("profileImagePreview");

const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const roleInput = document.getElementById("role");
const batchYearInput = document.getElementById("batchYear");
const courseInput = document.getElementById("course");
const companyInput = document.getElementById("company");
const jobTitleInput = document.getElementById("jobTitle");
const skillsInput = document.getElementById("skills");
const linkedinInput = document.getElementById("linkedinUrl");
const bioInput = document.getElementById("bio");
const locationInput = document.getElementById("location");
const resumeInput = document.getElementById("resumeInput");
const resumeFileNameEl = document.getElementById("resumeFileName");

const profileMessageEl = document.getElementById("profileMessage");
const passwordMessageEl = document.getElementById("passwordMessage");

const profileForm = document.getElementById("profileForm");
const passwordForm = document.getElementById("passwordForm");
const cancelBtn = document.getElementById("cancelBtn");
const logoutBtn = document.getElementById("logoutBtn");
const deleteAccountBtn = document.getElementById("deleteAccountBtn");

// Tabs
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;

    tabButtons.forEach((b) => b.classList.remove("active"));
    tabContents.forEach((c) => c.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(target).classList.add("active");
  });
});

// ---------- Load latest user from backend ----------
async function fetchUserFromBackend() {
  try {
    const res = await fetch(`${API_BASE}/${currentUser.id}`);
    if (!res.ok) {
      console.warn("Could not refresh user from backend");
      return currentUser;
    }
    const updatedUser = await res.json();
    setLoggedInUser(updatedUser);
    return updatedUser;
  } catch (err) {
    console.error("Error fetching user", err);
    return currentUser;
  }
}

// ---------- Fill UI with user data ----------
function populateUI(user) {
  nameEl.textContent = user.name || "Your Name";
  roleEl.textContent = user.role || "Role";

  const companyText =
    (user.jobTitle ? user.jobTitle + " · " : "") +
    (user.company ? user.company : "");
  companyEl.textContent = companyText || "Add company / job info";

  emailDisplayEl.textContent = user.email || "-";
  batchDisplayEl.textContent = user.batchYear || "-";
  locationDisplayEl.textContent = user.location || "-";

  fullNameInput.value = user.name || "";
  emailInput.value = user.email || "";
  roleInput.value = user.role || "";
  batchYearInput.value = user.batchYear || "";
  courseInput.value = user.course || "";
  companyInput.value = user.company || "";
  jobTitleInput.value = user.jobTitle || "";
  skillsInput.value = user.skills || "";
  linkedinInput.value = user.linkedinUrl || "";
  bioInput.value = user.bio || "";
  locationInput.value = user.location || "";

  if (user.profileImageUrl) {
    profileImagePreview.src = user.profileImageUrl;
  }

  if (user.resumeUrl) {
    resumeFileNameEl.textContent = user.resumeUrl;
  }
}

// Initial load
fetchUserFromBackend().then(populateUI);

// ---------- Profile image preview (frontend only) ----------
document.getElementById("profileImageInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    profileImagePreview.src = reader.result;
    // 🔹 Abhi backend pe upload nahi kar rahe, so we don't send this.
    // Future: we can upload & store URL in profileImageUrl.
  };
  reader.readAsDataURL(file);
});

// ---------- Resume file label ----------
resumeInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  resumeFileNameEl.textContent = file ? file.name : "No file selected";
  // Future: we can upload & store file URL in resumeUrl
});

// ---------- Save Profile ----------
profileForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  profileMessageEl.textContent = "";
  profileMessageEl.className = "message";

  const payload = {
    id: currentUser.id,
    name: fullNameInput.value.trim(),
    email: currentUser.email, // safe
    role: currentUser.role,
    batchYear: batchYearInput.value ? Number(batchYearInput.value) : null,
    course: courseInput.value.trim() || null,
    company: companyInput.value.trim() || null,
    jobTitle: jobTitleInput.value.trim() || null,
    skills: skillsInput.value.trim() || null,
    linkedinUrl: linkedinInput.value.trim() || null,
    bio: bioInput.value.trim() || null,
    location: locationInput.value.trim() || null,
    profileImageUrl: currentUser.profileImageUrl || null,
    resumeUrl: currentUser.resumeUrl || null,
  };

  try {
    const res = await fetch(`${API_BASE}/${currentUser.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(errText || "Failed to update profile");
    }

    const updatedUser = await res.json();
    setLoggedInUser(updatedUser);
    populateUI(updatedUser);

    profileMessageEl.textContent = "Profile updated successfully!";
    profileMessageEl.classList.add("success");
  } catch (err) {
    profileMessageEl.textContent = err.message || "Error updating profile";
    profileMessageEl.classList.add("error");
  }
});

// Cancel -> back to dashboard
cancelBtn.addEventListener("click", () => {
  window.location.href = "dashboard.html";
});

// ---------- Change Password ----------
passwordForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  passwordMessageEl.textContent = "";
  passwordMessageEl.className = "message";

  const currentPassword = document.getElementById("currentPassword").value;
  const newPassword = document.getElementById("newPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (newPassword !== confirmPassword) {
    passwordMessageEl.textContent = "New passwords do not match!";
    passwordMessageEl.classList.add("error");
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/${currentUser.id}/password`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        currentPassword,
        newPassword,
      }),
    });

    const text = await res.text();

    if (!res.ok) {
      throw new Error(text || "Failed to update password");
    }

    passwordMessageEl.textContent = "Password updated successfully!";
    passwordMessageEl.classList.add("success");

    passwordForm.reset();
  } catch (err) {
    passwordMessageEl.textContent = err.message || "Error updating password";
    passwordMessageEl.classList.add("error");
  }
});

// ---------- Logout ----------
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("user");
  window.location.href = "login.html";
});

// ---------- Delete Account (frontend only for now) ----------
deleteAccountBtn.addEventListener("click", () => {
  const confirmed = confirm(
    "Are you sure you want to permanently delete your account?"
  );
  if (!confirmed) return;

  alert(
    "Backend delete API abhi implement nahi hua. Filhaal account sirf frontend se remove hoga."
  );
  localStorage.removeItem("user");
  window.location.href = "login.html";
});
