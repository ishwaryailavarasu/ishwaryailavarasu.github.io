const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-links a");
const yearElement = document.getElementById("year");

// Set current year automatically
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Mobile navigation menu
if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

// Close mobile menu when a navigation link is clicked
navItems.forEach((item) => {
  item.addEventListener("click", () => {
    if (navLinks) {
      navLinks.classList.remove("open");
    }

    if (menuButton) {
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
});

// Reveal animations while scrolling
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });
} else {
  // Fallback for older browsers
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}

// Highlight active navigation item while scrolling
const sections = document.querySelectorAll("main section[id]");

function updateActiveNav() {
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 130;

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id") || "";
    }
  });

  navItems.forEach((item) => {
    item.classList.remove("active");

    const href = item.getAttribute("href");

    if (href === `#${currentSection}`) {
      item.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveNav, {
  passive: true
});

updateActiveNav();
