/* ==========================================================================
   Kelash Portfolio | Main JavaScript
   This file controls interactions only. Edit portfolio text and project links
   in index.html. Keep this file unchanged unless you want to change behaviour.
   ========================================================================== */

/* 1. Small helper: select one element */
const $ = (selector) => document.querySelector(selector);

/* 2. Typing animation in the hero section */
const typedText = $("#typed");

if (typedText) {
  const roles = (typedText.dataset.roles || "")
    .split("|")
    .filter((role) => role.trim());

  let roleIndex = 0;
  let letterIndex = 0;
  let isDeleting = false;

  function typeRole() {
    if (!roles.length) return;

    const currentRole = roles[roleIndex];
    typedText.textContent = currentRole.slice(0, letterIndex);

    if (!isDeleting && letterIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(typeRole, 1400);
      return;
    }

    if (isDeleting && letterIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }

    letterIndex += isDeleting ? -1 : 1;
    setTimeout(typeRole, isDeleting ? 35 : 75);
  }

  typeRole();
}

/* 3. Scroll reveal, skill bars and number counters */
const revealElements = document.querySelectorAll(".rv");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const element = entry.target;
      element.classList.add("in");

      // Animate skill progress bars.
      element.querySelectorAll("[data-w]").forEach((bar) => {
        bar.style.width = `${bar.dataset.w}%`;
      });

      // Count numbers up to their target values.
      element.querySelectorAll("[data-n]").forEach((counter) => {
        const target = Number(counter.dataset.n);
        const suffix = counter.dataset.s || "";
        let current = 0;
        const steps = 40;
        const increment = target / steps;

        const timer = setInterval(() => {
          current += increment;

          if (current >= target) {
            current = target;
            clearInterval(timer);
          }

          const value = Number.isInteger(target)
            ? Math.round(current)
            : current.toFixed(1);

          counter.textContent = `${value}${suffix}`;
        }, 30);
      });

      observer.unobserve(element);
    });
  }, { threshold: 0.15 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  // Older browsers: show content without scroll animation.
  revealElements.forEach((element) => element.classList.add("in"));
}

/* 4. Certificate image popup */
const lightbox = $("#lb");

document.querySelectorAll(".cert").forEach((card) => {
  card.addEventListener("click", () => {
    if (!lightbox) return;

    const image = card.querySelector("img");
    const title = card.querySelector("b");
    const subtitle = card.querySelector("span");

    if (!image) return;

    const popupImage = document.createElement("img");
    popupImage.src = image.getAttribute("src");
    popupImage.alt = image.alt;

    const popupContainer = $("#lbph");
    if (popupContainer) {
      popupContainer.replaceChildren(popupImage);
    }

    if ($("#lbt")) $("#lbt").textContent = title?.textContent || "";
    if ($("#lbs")) $("#lbs").textContent = subtitle?.textContent || "";

    lightbox.classList.add("on");
  });
});

if (lightbox) {
  lightbox.addEventListener("click", () => lightbox.classList.remove("on"));
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox) {
    lightbox.classList.remove("on");
  }
});

/* 5. Mobile navigation menu */
const menuButton = $("#menu");
const navigationLinks = $("#links");

if (menuButton && navigationLinks) {
  menuButton.addEventListener("click", () => {
    navigationLinks.classList.toggle("open");
  });
}

document.querySelectorAll(".links a").forEach((link) => {
  link.addEventListener("click", () => navigationLinks?.classList.remove("open"));
});

/* 6. Highlight the navigation link for the visible section */
const sections = [...document.querySelectorAll("main section")];
const navLinks = [...document.querySelectorAll(".links a")];

function updateActiveNavigation() {
  let activeSection = sections[0]?.id || "";

  sections.forEach((section) => {
    if (section.getBoundingClientRect().top < window.innerHeight * 0.4) {
      activeSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("on", link.getAttribute("href") === `#${activeSection}`);
  });
}

window.addEventListener("scroll", updateActiveNavigation, { passive: true });
updateActiveNavigation();

/* 7. Light/dark theme button */
const themeButton = $("#theme");

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const root = document.documentElement;
    const currentTheme = root.dataset.theme || "light";
    root.dataset.theme = currentTheme === "dark" ? "light" : "dark";
  });
}

/* 8. Project buttons
   Every project link is stored in its own data-link attribute in index.html.
   This script copies that URL into href, so the buttons work when clicked.
*/
document.querySelectorAll("#projects .pc a[data-link]").forEach((link) => {
  const url = link.dataset.link?.trim();

  if (!url) {
    link.removeAttribute("href");
    link.classList.add("disabled");
    link.setAttribute("aria-disabled", "true");
    return;
  }

  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

/* 9. Try alternate image file extensions if an image cannot be loaded */
const imageExtensions = ["jpg", "jpeg", "png", "webp"];

document.querySelectorAll("img").forEach((image) => {
  image.addEventListener("error", () => {
    const source = image.getAttribute("src") || "";
    const match = source.match(/^(.*)\.(\w+)$/);

    if (!match) return;

    const triedExtensions = (image.dataset.tried || match[2].toLowerCase())
      .split(",");
    const nextExtension = imageExtensions.find(
      (extension) => !triedExtensions.includes(extension)
    );

    if (!nextExtension) return;

    triedExtensions.push(nextExtension);
    image.dataset.tried = triedExtensions.join(",");
    image.src = `${match[1]}.${nextExtension}`;
  });
});

/* 10. Project filters (All / HTML / CSS / JavaScript) */
const filterButtons = document.querySelectorAll(".fl");
const projectCards = document.querySelectorAll("#projects .pc");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.toggle("on", item === button));

    const selectedFilter = button.dataset.f.toLowerCase();

    projectCards.forEach((card) => {
      const cardTags = [...card.querySelectorAll(".tg span")].map((tag) =>
        tag.textContent.trim().toLowerCase()
      );

      const shouldHide =
        selectedFilter !== "all" && !cardTags.includes(selectedFilter);

      card.classList.toggle("off", shouldHide);
    });
  });
});
