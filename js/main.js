/* ==========================================================================
   Maloka Botanical Café & Roastery — Interactive Scripts
   - Accessible Mobile Hamburger Navigation Toggle
   - Sticky Header Scroll Shadow
   - Menu Category Filtering
   - Contact & Reservation Form Validation
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* 1. Sticky Header Scroll Elevation */
  const header = document.querySelector(".site-header");
  if (header) {
    const updateHeaderShadow = () => {
      header.classList.toggle("scrolled", window.scrollY > 12);
    };
    updateHeaderShadow();
    window.addEventListener("scroll", updateHeaderShadow, { passive: true });
  }

  /* 2. Mobile Hamburger Navigation Toggle */
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.querySelector(".primary-nav");

  if (navToggle && primaryNav) {
    const closeMenu = () => {
      navToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      primaryNav.classList.toggle("is-open", !isOpen);
    });

    // Close drawer when a navigation link is clicked
    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Close drawer on Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    // Close drawer when resizing back to desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) {
        closeMenu();
      }
    });
  }

  /* 3. Menu Page Category Filter */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuCards = document.querySelectorAll(".menu-item-card");

  if (filterButtons.length > 0 && menuCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selectedCategory = button.dataset.filter;

        filterButtons.forEach((btn) => {
          btn.classList.remove("active");
          btn.setAttribute("aria-pressed", "false");
        });
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        menuCards.forEach((card) => {
          const itemCategory = card.dataset.category;
          const matches =
            selectedCategory === "all" || itemCategory === selectedCategory;
          card.classList.toggle("is-hidden", !matches);
        });
      });
    });
  }

  /* 4. Contact / Reservation Form Validation & Feedback */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = contactForm.querySelector("#full-name")?.value.trim();
      const email = contactForm.querySelector("#email")?.value.trim();
      const topic = contactForm.querySelector("#topic")?.value;
      const message = contactForm.querySelector("#message")?.value.trim();

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !emailPattern.test(email) || !message) {
        formStatus.textContent =
          "Please fill in your name, a valid email address, and a short message before sending.";
        formStatus.className = "form-status show error";
        return;
      }

      formStatus.textContent = `Thank you, ${name}! Your ${topic.toLowerCase()} request has been received. Our team at Maloka will reply to ${email} within 24 hours.`;
      formStatus.className = "form-status show success";
      contactForm.reset();
    });
  }
});
