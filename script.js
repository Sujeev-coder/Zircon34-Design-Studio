const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const heroImage = document.querySelector(".hero-media img");
const revealItems = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const portfolioItems = document.querySelectorAll(".portfolio-item");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxTitle = lightbox.querySelector("strong");
const lightboxLocation = lightbox.querySelector("span");
const lightboxClose = document.querySelector(".lightbox-close");
const contactForm = document.querySelector(".contact-form");

const setHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 20);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState);

const toggleMenu = () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.classList.toggle("is-active", !expanded);
  navLinks.classList.toggle("is-open", !expanded);
  document.body.classList.toggle("menu-open", !expanded);
};

menuToggle.addEventListener("click", toggleMenu);

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (navLinks.classList.contains("is-open")) {
      toggleMenu();
    }
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 45, 360)}ms`;
  revealObserver.observe(item);
});

const animateCounter = (element) => {
  const target = Number(element.dataset.target);
  const suffix = element.dataset.suffix || "";
  const isDecimal = String(target).includes(".");
  const duration = 1800;
  const startTime = performance.now();

  const updateValue = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = isDecimal ? (target * eased).toFixed(1) : Math.floor(target * eased);
    element.textContent = `${value}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(updateValue);
    } else {
      element.textContent = `${target}${suffix}`;
    }
  };

  requestAnimationFrame(updateValue);
};

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.7 });

counters.forEach((counter) => statsObserver.observe(counter));

const openLightbox = (item) => {
  const { title, location, image } = item.dataset;
  lightboxImage.src = image;
  lightboxImage.alt = title;
  lightboxTitle.textContent = title;
  lightboxLocation.textContent = location;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("menu-open");
};

const closeLightbox = () => {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
  document.body.classList.remove("menu-open");
};

portfolioItems.forEach((item) => {
  item.addEventListener("click", () => openLightbox(item));
});

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (navLinks.classList.contains("is-open")) {
      toggleMenu();
    }
    if (lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  }
});

window.addEventListener("scroll", () => {
  const offset = window.scrollY * 0.18;
  heroImage.style.transform = `scale(1.08) translateY(${offset}px)`;
}, { passive: true });

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = contactForm.querySelector("button");
  const originalLabel = button.textContent;
  button.textContent = "Inquiry Sent";
  button.disabled = true;

  setTimeout(() => {
    button.textContent = originalLabel;
    button.disabled = false;
    contactForm.reset();
  }, 1800);
});
