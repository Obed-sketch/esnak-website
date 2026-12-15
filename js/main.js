/* ==========================================================================
   ESNAK — js/main.js
   --------------------------------------------------------------------------
   JavaScript adds BEHAVIOUR to the page. This file does four small jobs:
     1. Mobile menu open/close
     2. Scroll-reveal animation (sections fade in as you scroll)
     3. Automatic copyright year in the footer
     4. Contact form + chat bubble (message relay to the founder)
     5. Newsletter signup (Esnak Threat Brief)
     6. Free ALE risk calculator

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

  /* ------------------------------------------------------------------------
     JOB 4 — Contact form + chat bubble (message relay)

     HOW IT WORKS: this static page cannot send messages by itself, so the
     form POSTs JSON to a tiny relay — a free Cloudflare Worker that
     forwards each message to the founder's Telegram. The bot token lives
     ONLY in the Worker's secrets, never in this page (anyone can read
     page code, so a secret here would be stolen).

     ACTIVATION: replace the placeholder RELAY_URL below with the deployed
     Worker URL (steps in README.md, "Activating contact + analytics").
     Until then the forms validate normally and then honestly tell the
     visitor the channel is being connected — no fake "sent" message.
     ------------------------------------------------------------------------ */
  var RELAY_URL = "https://REPLACE-WITH-YOUR-WORKER.workers.dev/message";

  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  /* One wiring function serves both forms (contact section + chat panel):
     same fields, same validation, same relay. "source" tells the founder
     which form a message came through. */
  function wireMessageForm(formId, statusId, source) {
    var form = document.getElementById(formId);
    var status = document.getElementById(statusId);
    if (!form || !status) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault(); // stop the browser reloading the page
      var data = new FormData(form);
      var name = (data.get("name") || "").toString().trim();
      var email = (data.get("email") || "").toString().trim();
      var organization = (data.get("organization") || "").toString().trim();
      var message = (data.get("message") || "").toString().trim();
      var honeypot = (data.get("_honey") || "").toString();

      status.className = "form-status";
      if (!name || !message) {
        status.textContent = "Please add your name and a message.";
        status.classList.add("err");
        return;
      }
      if (!validEmail(email)) {
        status.textContent = "Please add a valid email so Esnak can reply.";
        status.classList.add("err");
        return;
      }
      if (RELAY_URL.indexOf("REPLACE-WITH-YOUR-WORKER") !== -1) {
        /* Relay not connected yet — be honest instead of pretending. */
        status.textContent = "The message channel is being connected — please follow the toolkit, books and channel links below, and check back soon.";
        status.classList.add("err");
        return;
      }

      var btn = form.querySelector("button[type=submit]");
      btn.disabled = true;
      status.textContent = "Sending…";

      fetch(RELAY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name, email: email, organization: organization,
          message: message, honeypot: honeypot, source: source
        })
      }).then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (body) {
          if (!res.ok || body.ok === false) throw new Error(body.error || ("HTTP " + res.status));
          form.reset();
          status.textContent = "Message sent — me daa se! Esnak will reply to your email.";
          status.classList.add("ok");
        });
      }).catch(function (err) {
        console.error("Message relay error:", err);
        status.textContent = "Sorry, that didn't go through. Please try again in a moment.";
        status.classList.add("err");
      }).finally(function () { btn.disabled = false; });
    });
  }

  wireMessageForm("contact-form", "cf-status", "esnak-website contact form");
  wireMessageForm("chat-form", "ch-status", "esnak-website chat bubble");

  /* Chat bubble open/close, with keyboard support: Escape closes, focus
     moves into the panel on open and back to the bubble on close. */
  var fab = document.getElementById("chat-fab");
  var panel = document.getElementById("chat-panel");
  var closeBtn = document.getElementById("chat-close");

  if (fab && panel && closeBtn) {
    var setOpen = function (open) {
      panel.classList.toggle("open", open);
      fab.setAttribute("aria-expanded", String(open));
      if (open) {
        var first = document.getElementById("ch-name");
        if (first) first.focus();
      } else {
        fab.focus();
      }
    };
    fab.addEventListener("click", function () {
      setOpen(!panel.classList.contains("open"));
    });
    closeBtn.addEventListener("click", function () { setOpen(false); });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && panel.classList.contains("open")) setOpen(false);
    });
  }

  /* ------------------------------------------------------------------------
     JOB 5 — Newsletter signup ("Esnak Threat Brief")
     Same relay + honest placeholder state as JOB 4; source=newsletter
     tells the founder these are subscribers, not messages.
     ------------------------------------------------------------------------ */
  document.querySelectorAll("form[data-newsletter]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = form.querySelector(".form-status");
      var data = new FormData(form);
      var email = (data.get("email") || "").toString().trim();
      var honeypot = (data.get("_honey") || "").toString();
      status.className = "form-status";
      if (!validEmail(email)) {
        status.textContent = "Please add a valid email address.";
        status.classList.add("err"); return;
      }
      if (RELAY_URL.indexOf("REPLACE-WITH-YOUR-WORKER") !== -1) {
        status.textContent = "The Threat Brief signup is being connected — check back soon.";
        status.classList.add("err"); return;
      }
      var btn = form.querySelector("button[type=submit]");
      btn.disabled = true; status.textContent = "Subscribing…";
      fetch(RELAY_URL, { method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Threat Brief subscriber", email: email,
          organization: "", message: "Subscribe to Esnak Threat Brief",
          honeypot: honeypot, source: "newsletter" })
      }).then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (body) {
          if (!res.ok || body.ok === false) throw new Error(body.error || ("HTTP " + res.status));
          form.reset();
          status.textContent = "Subscribed — me daa se! First brief lands next month.";
          status.classList.add("ok");
        });
      }).catch(function (err) {
        console.error("Newsletter relay error:", err);
        status.textContent = "Sorry, that didn't go through. Please try again.";
        status.classList.add("err");
      }).finally(function () { btn.disabled = false; });
    });
  });

  /* ------------------------------------------------------------------------
     JOB 6 — Free ALE calculator (pure browser math, nothing is sent)
     Mirrors ale_calculator.py in the open-source toolkit:
       SLE = asset value x exposure factor
       ALE = SLE x annual rate of occurrence
       net benefit = (ALE before - ALE after) - safeguard cost
     ------------------------------------------------------------------------ */
  var aleIds = ["ale-av","ale-ef","ale-aro","ale-cost","ale-ef2","ale-aro2"];
  var aleEls = aleIds.map(function (id) { return document.getElementById(id); });
  if (aleEls.every(Boolean)) {
    var money = function (n) {
      return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
    };
    var calcAle = function () {
      var v = aleEls.map(function (el) { return parseFloat(el.value); });
      var status = document.getElementById("ale-status");
      var bad = v.some(function (n) { return isNaN(n) || n < 0; }) || v[1] > 100 || v[4] > 100;
      if (bad) {
        status.textContent = "Please use numbers of 0 or more; exposure factors are percentages up to 100.";
        status.className = "form-status err"; return;
      }
      status.textContent = ""; status.className = "form-status";
      var sle = v[0] * v[1] / 100, ale = sle * v[2];
      var sle2 = v[0] * v[4] / 100, ale2 = sle2 * v[5];
      var removed = ale - ale2, net = removed - v[3];
      document.getElementById("out-sle").textContent = money(sle);
      document.getElementById("out-ale").textContent = money(ale) + " / year";
      document.getElementById("out-sle2").textContent = money(sle2);
      document.getElementById("out-ale2").textContent = money(ale2) + " / year";
      document.getElementById("out-removed").textContent = money(removed) + " / year";
      document.getElementById("out-net").textContent = money(net) + " / year";
    };
    aleEls.forEach(function (el) { el.addEventListener("input", calcAle); });
    calcAle(); // show the video example numbers on load
  }
})();
