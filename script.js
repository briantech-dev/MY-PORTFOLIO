
const WHATSAPP_NUMBER = "254110890377";

// Set current copyright year automatically
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation toggle
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Close mobile menu when a link is clicked
document.querySelectorAll("#nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

// Contact form handling (opens WhatsApp with pre-filled message)
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const text = encodeURIComponent(
    `Hello Brian,\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  );

  const whatsappUrl = `https://wa.me/254110890377?text=${text}`;

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  formStatus.textContent = "Opening WhatsApp with your message...";
  contactForm.reset();
});







