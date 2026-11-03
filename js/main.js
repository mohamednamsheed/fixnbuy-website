/* =========================================================
   FIXNBUY — Main script
   Mobile menu, scroll reveal, footer year, and the optional
   hooks that read js/config.js (all inactive by default).
   ========================================================= */

(function () {
  "use strict";

  var config = window.FIXNBUY_CONFIG || {};

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");

  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900) setMenu(false);
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealEls.length) {
    if ("IntersectionObserver" in window && !reduceMotion) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Contact details from config (shown only when filled in) ---------- */
  var contact = config.contact || {};
  document.querySelectorAll("[data-contact]").forEach(function (el) {
    var key = el.getAttribute("data-contact");
    var value = contact[key];
    if (!value) return; // keep the placeholder text
    if (key === "email") {
      var a = document.createElement("a");
      a.href = "mailto:" + value;
      a.textContent = value;
      el.replaceChildren(a);
      el.classList.remove("placeholder");
    } else {
      el.textContent = value;
      el.classList.remove("placeholder");
    }
  });

  /* ---------- Legal links from config (shown only when filled in) ---------- */
  var legal = config.legal || {};
  document.querySelectorAll("[data-legal]").forEach(function (el) {
    var url = legal[el.getAttribute("data-legal")];
    if (url) {
      el.setAttribute("href", url);
      el.hidden = false;
    }
  });

  /* ---------- Future WhatsApp hook (INACTIVE until config.whatsapp.enabled is true) ----------
     Any element with data-whatsapp-cta becomes a link once the business number
     and click-to-chat base are configured in js/config.js. */
  var wa = config.whatsapp || {};
  if (wa.enabled && wa.businessNumber && wa.clickToChatBase) {
    var href = wa.clickToChatBase.replace(/\/+$/, "") + "/" + encodeURIComponent(wa.businessNumber) +
      (wa.prefilledMessage ? "?text=" + encodeURIComponent(wa.prefilledMessage) : "");
    document.querySelectorAll("[data-whatsapp-cta]").forEach(function (el) {
      el.setAttribute("href", href);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });
  }
})();
