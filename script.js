const searchInput = document.querySelector("#destination-search");
const destinationCards = document.querySelectorAll(".destination-card");
const emptyMessage = document.querySelector("#empty-message");

searchInput.addEventListener("input", () => {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleCards = 0;

  destinationCards.forEach((card) => {
    const matches = card.dataset.name.toLowerCase().includes(searchTerm);
    card.hidden = !matches;
    if (matches) visibleCards += 1;
  });

  emptyMessage.hidden = visibleCards > 0;
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navLinks.classList.remove("is-open");
  });
});

const enquiryForm = document.querySelector("#enquiry-form");
const formMessage = document.querySelector("#form-message");
const fields = {
  name: document.querySelector("#name"),
  email: document.querySelector("#email"),
  destination: document.querySelector("#destination"),
};

function showError(field, message) {
  field.setAttribute("aria-invalid", message ? "true" : "false");
  document.querySelector(`#${field.id}-error`).textContent = message;
}

Object.values(fields).forEach((field) => {
  field.addEventListener("input", () => showError(field, ""));
  field.addEventListener("change", () => showError(field, ""));
});

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";

  const name = fields.name.value.trim();
  const email = fields.email.value.trim();
  const destination = fields.destination.value;
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  showError(fields.name, name ? "" : "Please enter your name.");
  showError(fields.email, emailIsValid ? "" : "Please enter a valid email address.");
  showError(fields.destination, destination ? "" : "Please choose a destination.");

  const firstInvalidField = Object.values(fields).find((field) => field.getAttribute("aria-invalid") === "true");
  if (firstInvalidField) {
    firstInvalidField.focus();
    return;
  }

  formMessage.textContent = `Thanks, ${name}! Your enquiry about ${destination} is ready. We’ll be in touch soon.`;
  enquiryForm.reset();
  Object.values(fields).forEach((field) => field.removeAttribute("aria-invalid"));
});
