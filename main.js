/* =========================================
   ARMEE PROD.
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. SELECT HTML ELEMENTS
========================================= */

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

const navigationItems = document.querySelectorAll(".nav-links a");

const revealElements = document.querySelectorAll(".reveal");

const heroMetal = document.querySelector(".hero-metal");

const yearElement = document.querySelector("#current-year");

const motionPreference = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);


/* =========================================
   2. MOBILE MENU
========================================= */

function closeMenu() {

  document.body.classList.remove("menu-open");

  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.setAttribute(
    "aria-label",
    "Open navigation menu"
  );

}


menuToggle.addEventListener("click", function () {

  const isOpen = document.body.classList.toggle(
    "menu-open"
  );

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menuToggle.setAttribute(
    "aria-label",
    isOpen
      ? "Close navigation menu"
      : "Open navigation menu"
  );

});


/* Close menu when a navigation link is clicked */

navigationItems.forEach(function (link) {

  link.addEventListener("click", closeMenu);

});


/* Close menu when Escape is pressed */

document.addEventListener("keydown", function (event) {

  if (event.key === "Escape") {
    closeMenu();
  }

});


/* Reset menu when switching to desktop */

window.addEventListener("resize", function () {

  if (window.innerWidth > 850) {
    closeMenu();
  }

});


/* =========================================
   3. SCROLL REVEAL ANIMATIONS
========================================= */

if (
  "IntersectionObserver" in window &&
  !motionPreference.matches
) {

  document.documentElement.classList.add("js-ready");

  const revealObserver = new IntersectionObserver(

    function (entries, observer) {

      entries.forEach(function (entry) {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },

    {
      threshold: 0.1,
      rootMargin: "0px 0px -30px 0px"
    }

  );


  revealElements.forEach(function (element) {

    revealObserver.observe(element);

  });

}


/* =========================================
   4. METALLIC HERO PARALLAX
========================================= */

let scrollTicking = false;


function updateMetalPosition() {

  if (!heroMetal || motionPreference.matches) {
    return;
  }

  const scrollPosition = window.scrollY;

  const movement = Math.min(scrollPosition * 0.12, 90);

  heroMetal.style.setProperty(
    "--metal-offset",
    `${movement}px`
  );

}


window.addEventListener(

  "scroll",

  function () {

    if (scrollTicking) {
      return;
    }

    scrollTicking = true;

    window.requestAnimationFrame(function () {

      updateMetalPosition();

      scrollTicking = false;

    });

  },

  { passive: true }

);


/* =========================================
   5. ACTIVE NAVIGATION
========================================= */

const pageSections = document.querySelectorAll(
  "main section[id]"
);


function updateActiveNavigation() {

  let currentSection = "home";

  pageSections.forEach(function (section) {

    const sectionTop =
      section.getBoundingClientRect().top;

    if (sectionTop <= 160) {

      currentSection = section.id;

    }

  });


  navigationItems.forEach(function (link) {

    const target = link.getAttribute("href");

    const isActive = target === `#${currentSection}`;

    link.classList.toggle("active", isActive);

    if (isActive) {

      link.setAttribute("aria-current", "location");

    } else {

      link.removeAttribute("aria-current");

    }

  });

}


window.addEventListener(
  "scroll",
  updateActiveNavigation,
  { passive: true }
);


/* =========================================
   6. AUTOMATIC COPYRIGHT YEAR
========================================= */

if (yearElement) {

  yearElement.textContent = new Date().getFullYear();

}


/* =========================================
   7. INITIALISE
========================================= */

updateActiveNavigation();

updateMetalPosition();