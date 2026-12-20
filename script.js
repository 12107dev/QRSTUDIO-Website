(function () {
  "use strict";
  var cfg = window.QRSTUDIO_CONFIG || {};
  var doc = document;

  /* ---- configuration -> DOM ---- */
  doc.querySelectorAll("[data-download]").forEach(function (a) {
    if (cfg.downloadUrl) { a.setAttribute("href", cfg.downloadUrl); }
  });
  doc.querySelectorAll("[data-version]").forEach(function (el) {
    if (cfg.version) { el.textContent = cfg.version; }
  });
  doc.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
  var contact = doc.getElementById("contact-slot");
  if (contact) {
    if (cfg.contactEmail) {
      var a = doc.createElement("a");
      a.href = "mailto:" + cfg.contactEmail;
      a.textContent = cfg.contactEmail;
      contact.textContent = "";
      contact.appendChild(a);
    } else {
      contact.textContent = "Contact details will be added here.";
    }
  }

  /* ---- mobile navigation ---- */
  var toggle = doc.getElementById("nav-toggle");
  var menu = doc.getElementById("nav-menu");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("open", open);
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) { setMenu(false); }
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { setMenu(false); }
    });
  }

  /* ---- header shadow on scroll ---- */
  var header = doc.querySelector(".site-header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- reveal on scroll ---- */
  var items = doc.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- screenshot lightbox ---- */
  var dlg = doc.getElementById("lightbox");
  if (dlg && typeof dlg.showModal === "function") {
    var img = dlg.querySelector("img");
    var cap = dlg.querySelector("figcaption");
    doc.querySelectorAll("[data-shot]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var src = btn.querySelector("img");
        img.src = src.currentSrc || src.src;
        img.alt = src.alt;
        cap.textContent = btn.getAttribute("data-caption") || "";
        dlg.showModal();
      });
    });
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg || e.target.closest("[data-close]")) { dlg.close(); }
    });
  } else {
    /* browsers without <dialog>: open the image itself */
    doc.querySelectorAll("[data-shot]").forEach(function (btn) {
      btn.addEventListener("click", function () { window.open(btn.querySelector("img").src, "_blank", "noopener"); });
    });
  }
})();
