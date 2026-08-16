const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");

function setExpanded(isExpanded) {
  navToggle?.setAttribute("aria-expanded", String(isExpanded));
  if (!nav) return;
  nav.style.display = isExpanded ? "flex" : "";
}

navToggle?.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  setExpanded(!expanded);
});

document.querySelectorAll('#site-nav a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => setExpanded(false));
});

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const quoteForm = document.getElementById("quote-form");
const statusEl = document.getElementById("quote-status");

quoteForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (statusEl) {
    statusEl.textContent =
      "Thanks! This is a demo form. Next step: connect it to email/CRM or a backend.";
  }
  quoteForm.reset();
});

