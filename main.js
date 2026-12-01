/* ==========================================================================
   CSI205TC Personal Portfolio Interactivity (XJTLUCSGO.github.io)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Dark / Light Theme Persistence
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const root = document.documentElement;

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    if (themeIcon) {
      themeIcon.innerHTML = theme === "dark" ? "&#9728;" : "&#9790;";
    }
    localStorage.setItem("portfolio-theme", theme);
  };

  const savedTheme = localStorage.getItem("portfolio-theme") || "light";
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  // 3. Project Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const visible = filter === "all" || category === filter;
        card.classList.toggle("hidden", !visible);
      });
    });
  });

  // 4. Scroll-Spy Active Nav Link
  const sections = document.querySelectorAll("section[id]");
  const navAnchors = document.querySelectorAll(".nav-link");

  const updateActiveLink = () => {
    let currentId = "about";
    sections.forEach((sec) => {
      const top = sec.getBoundingClientRect().top;
      if (top <= 140) {
        currentId = sec.id;
      }
    });
    navAnchors.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
    });
  };
  window.addEventListener("scroll", updateActiveLink, { passive: true });

  // 5. Client-Side Network & Page Load Diagnostics
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("diagHost", window.location.hostname || "local-file");
  setText("diagProto", window.location.protocol.replace(":", "").toUpperCase());
  setText("diagSecure", window.isSecureContext ? "TLS / Secure Context" : "Local / Non-HTTPS");

  window.addEventListener("load", () => {
    const navEntries = performance.getEntriesByType("navigation");
    if (navEntries && navEntries.length > 0) {
      const dur = Math.round(navEntries[0].loadEventEnd || performance.now());
      setText("diagLoad", `${dur} ms`);
    } else {
      setText("diagLoad", `${Math.round(performance.now())} ms`);
    }
  });

  // Footer year
  setText("year", String(new Date().getFullYear()));
});
