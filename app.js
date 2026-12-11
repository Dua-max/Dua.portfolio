/* =========================================================
   PORTFOLIO INTERACTIONS
   1) Add your portrait path in PORTRAIT_PATH.
   2) Add a real form endpoint in FORM_ENDPOINT to receive messages.
========================================================= */
const PORTRAIT_PATH = "assets/images/dua-profile.webp";
const FORM_ENDPOINT = ""; // Example: your Formspree endpoint URL

const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = [...document.querySelectorAll(".nav-link")];
const navDiamond = document.getElementById("navDiamond");
const progressBar = document.getElementById("progressBar");
const backToTop = document.getElementById("backToTop");
const form = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("portfolio-theme", theme);
  const night = theme === "night";
  themeIcon.textContent = night ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", night ? "Switch to day mode" : "Switch to night mode");
  document.querySelector('meta[name="theme-color"]').content = night ? "#293126" : "#C5C598";
}
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "night" || savedTheme === "day") setTheme(savedTheme);
themeToggle.addEventListener("click", () => setTheme(root.dataset.theme === "night" ? "day" : "night"));

function closeMenu() {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  document.body.classList.remove("menu-open");
}
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  navLinks.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
});
navItems.forEach(link => link.addEventListener("click", closeMenu));

function moveDiamond(activeLink) {
  if (!activeLink || window.innerWidth <= 680) return;
  const navRect = navLinks.getBoundingClientRect();
  const linkRect = activeLink.getBoundingClientRect();
  navDiamond.style.left = `${linkRect.left - navRect.left + linkRect.width / 2}px`;
}
const sections = navItems.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const active = navItems.find(link => link.getAttribute("href") === `#${entry.target.id}`);
      navItems.forEach(link => link.classList.toggle("active", link === active));
      moveDiamond(active);
    }
  });
}, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
sections.forEach(section => sectionObserver.observe(section));
window.addEventListener("load", () => moveDiamond(document.querySelector(".nav-link.active")));
window.addEventListener("resize", () => moveDiamond(document.querySelector(".nav-link.active")));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

function updateScrollUI() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  progressBar.style.width = `${progress}%`;
  backToTop.classList.toggle("visible", window.scrollY > 500);
  const timeline = document.getElementById("timeline");
  const fill = document.getElementById("timelineFill");
  if (timeline && fill) {
    const rect = timeline.getBoundingClientRect();
    const amount = Math.min(1, Math.max(0, (window.innerHeight * .72 - rect.top) / rect.height));
    fill.style.height = `${amount * 100}%`;
  }
}
window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Use the real portrait already included with this portfolio.
if (PORTRAIT_PATH) {
  const img = document.getElementById("portraitImage");
  img.src = PORTRAIT_PATH;
  img.addEventListener("error", () => img.removeAttribute("src"));
}

// Social profile links remain intentionally unconfigured until real URLs are supplied.
document.querySelectorAll("[data-placeholder-link]").forEach(link => {
  link.addEventListener("click", event => event.preventDefault());
});

document.getElementById("year").textContent = new Date().getFullYear();

function showFeedback(message, type) {
  feedback.textContent = message;
  feedback.className = `form-feedback ${type || ""}`;
}
form.addEventListener("submit", async event => {
  event.preventDefault();
  if (!form.reportValidity()) {
    showFeedback("Please complete all required fields with a valid email address.", "error");
    return;
  }
  const data = Object.fromEntries(new FormData(form).entries());
  if (!FORM_ENDPOINT) {
    showFeedback("Your form is validated, but no message was sent. Connect a form endpoint in app.js to enable delivery.", "error");
    return;
  }
  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  submit.textContent = "Sending…";
  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error("Submission failed");
    form.reset();
    showFeedback("Thank you! Your message has been submitted successfully.", "success");
  } catch (error) {
    showFeedback("Something went wrong. Your message was not sent. Please try again later.", "error");
  } finally {
    submit.disabled = false;
    submit.innerHTML = 'Send Message <span>↗</span>';
  }
});
