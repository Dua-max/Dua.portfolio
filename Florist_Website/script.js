// =========================
// FLORIST WEBSITE JAVASCRIPT
// =========================

document.addEventListener("DOMContentLoaded", function () {

  // Navbar active link
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.forEach(function (item) {
        item.classList.remove("active");
      });

      this.classList.add("active");

      // Close Bootstrap mobile menu after clicking a link
      const navbarCollapse = document.querySelector("#mainNav");

      if (navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });

  // Wishlist heart buttons
  const heartButtons = document.querySelectorAll(".heart-btn");

  heartButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const icon = this.querySelector("i");

      icon.classList.toggle("fa-regular");
      icon.classList.toggle("fa-solid");

      if (icon.classList.contains("fa-solid")) {
        this.setAttribute("aria-label", "Remove from wishlist");
      } else {
        this.setAttribute("aria-label", "Add to wishlist");
      }
    });
  });

  // Contact form demo
  const contactForm = document.querySelector("#contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      alert("Thank you! Your message has been received.");

      contactForm.reset();
    });
  }

});
