/* ==========================================================================
   ESNAK — js/main.js
   --------------------------------------------------------------------------
   JavaScript adds BEHAVIOUR to the page. This file does three small jobs:
     1. Mobile menu open/close
     2. Scroll-reveal animation (sections fade in as you scroll)
     3. Automatic copyright year in the footer

   The whole file is wrapped in an IIFE — an immediately-invoked function
   expression: (function () { ... })();
   That keeps our variables private so they can't clash with anything else.
   "use strict" turns on stricter error checking — good habit, always use it.
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     JOB 1 — Mobile menu
     We find the button and the link list by their id attributes
     (document.getElementById), then listen for "click" events.
     classList.toggle adds the class if missing, removes it if present.
     The .open class is what the CSS uses to expand the dropdown.
     We also update aria-expanded so screen readers announce the state.
     ------------------------------------------------------------------------ */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var isOpen = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    /* Close the menu after tapping a link, so it doesn't cover the
       section the visitor just jumped to. */
    links.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ------------------------------------------------------------------------
     JOB 2 — Scroll-reveal animation
     IntersectionObserver is a built-in browser API that tells us when an
     element enters the visible screen area — much better than checking
     scroll position manually.

     Important detail: we add "js-reveal-ready" to <html> FIRST. The CSS
     only hides .reveal elements when that class exists. So if JavaScript
     fails or is disabled, visitors still see all content. Progressive
     enhancement: content first, animation as a bonus.
     ------------------------------------------------------------------------ */
  var revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealItems.length > 0) {
    document.documentElement.classList.add("js-reveal-ready");

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // animate once, then stop watching
        }
      });
    }, { threshold: 0.12 }); // trigger when 12% of the element is visible

    revealItems.forEach(function (item) { observer.observe(item); });
  }

  /* ------------------------------------------------------------------------
     JOB 3 — Copyright year
     new Date().getFullYear() returns the current year (e.g. 2026), so the
     footer never shows a stale year.
     ------------------------------------------------------------------------ */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
