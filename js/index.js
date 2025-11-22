// Mobile navbar toggle
const burgerBtn = document.getElementById("burgerBtn");
const navLinks = document.getElementById("navLinks");

if (burgerBtn && navLinks) {
  burgerBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

// Smooth scroll for same-page anchors
document.querySelectorAll("a[href^='#']").forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href").slice(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      e.preventDefault();
      window.scrollTo({
        top: targetEl.offsetTop - 70,
        behavior: "smooth",
      });
      navLinks?.classList.remove("show");
    }
  });
});

// Optional: simple reveal animation when scrolling
const revealSections = document.querySelectorAll(".ab-section, .ab-cta");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

revealSections.forEach((sec) => observer.observe(sec));

