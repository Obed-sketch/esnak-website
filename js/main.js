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
     7. Free interactive training (phishing & information privacy)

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
    /* One place that sets menu state, so the panel class, the ARIA
       attributes and the page scroll lock can never disagree. */
    function setMenu(isOpen) {
      links.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      /* Lock background scroll while open; the panel itself scrolls. */
      document.body.classList.toggle("nav-open", isOpen);
      if (isOpen) { links.scrollTop = 0; } /* always start at the top */
    }
    function menuIsOpen() { return links.classList.contains("open"); }

    toggle.addEventListener("click", function () {
      setMenu(!menuIsOpen());
    });

    /* Close after tapping a link, so the panel doesn't cover the
       section the visitor just jumped to. */
    links.addEventListener("click", function (event) {
      if (event.target.closest("a")) { setMenu(false); }
    });

    /* Close on Escape and return focus to the button. */
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuIsOpen()) {
        setMenu(false);
        toggle.focus();
      }
    });

    /* Close when tapping anywhere outside the header nav. */
    document.addEventListener("click", function (event) {
      if (menuIsOpen() && !event.target.closest(".site-header")) {
        setMenu(false);
      }
    });

    /* If the screen grows past the mobile breakpoint (rotate/resize),
       reset to the desktop state so no scroll lock lingers. */
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860 && menuIsOpen()) { setMenu(false); }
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

  /* ------------------------------------------------------------------------
     JOB 7 — Free interactive training: Phishing & Information Privacy

     INPUT -> OUTPUT LEARNING: the visitor reads a scenario (input),
     chooses an action, and the page immediately responds (output) with
     whether it was safest, why, and a real-world lesson. Ten steps,
     scored live, ending in a grade + completion card.

     PRIVACY BY DESIGN: there is no fetch() in this job. Answers and the
     optional certificate name exist only in this tab's memory. Refresh
     the page and they are gone. That is the privacy lesson, practised.

     HOW THE DATA WORKS: TRAINING_STEPS is an array of plain objects.
     Each step has a scenario, a question, options, the index(es) of the
     safest option(s), feedback, and an optional real-case note.
     type "single" = radio buttons (pick one);
     type "multi"  = checkboxes (select all that apply, exact set wins).
     To add a lesson later, copy one object and edit the words — the
     engine below does the rest.
     ------------------------------------------------------------------------ */
  var TRAINING_STEPS = [
    {
      category: "Spot the phish",
      title: "The payroll emergency",
      scenario: "From: payroll@city-payroll-secure.example\nSubject: URGENT — direct deposit will fail today\n\n\"We detected a problem with your bank details. Confirm them within 2 hours or your pay will be delayed. Click here and sign in with your work password.\"\n\nThe link goes to city-payroll-secure.example, a domain you have never seen.",
      question: "What is the safest response?",
      type: "single",
      options: [
        "Click quickly — payroll problems cannot wait",
        "Reply asking if the email is real",
        "Do not click. Contact payroll through a known internal number or portal you open yourself",
        "Forward it to coworkers so they can check first"
      ],
      answer: [2],
      feedback: "Urgency plus a lookalike domain plus a password request is a classic credential phish. Replying only talks to the attacker. Go around the message: use contact details and portals you already trust, and report the email to IT/security.",
      caseNote: "Real-world tie-in: Texas school districts including Manor ISD ($2.3M) and Crowley ISD (~$2M) lost millions after staff acted on convincing payment emails."
    },
    {
      category: "Spot the phish",
      title: "Find every red flag",
      scenario: "From: superintendent.office@district-mail.example\nSubject: Confidential — gift cards for staff awards\n\n\"I am in a meeting and cannot talk. Buy $900 in gift cards now, photograph the codes, and email them to me. Do not tell anyone — this is a surprise. I will reimburse you today.\"",
      question: "Select ALL the red flags in this message.",
      type: "multi",
      options: [
        "Secrecy: \"do not tell anyone\"",
        "Unusual payment method: gift-card codes by email",
        "Authority pressure from a senior leader",
        "It mentions staff awards, which schools sometimes give",
        "Urgency with no way to verify by voice"
      ],
      answer: [0, 1, 2, 4],
      feedback: "Four red flags: secrecy, gift cards, authority pressure, and urgency that blocks verification. The award story is just the costume. Any request that mixes secrecy + unusual payment + hurry gets verified through a known channel first.",
      caseNote: "Gift-card and wire requests from 'executives' are a long-running business-email-compromise pattern — the secrecy is there to stop the one phone call that would expose it."
    },
    {
      category: "Payment fraud",
      title: "The vendor changed banks",
      scenario: "You process payments for a school district. Inside a real email thread with a construction vendor, a new message says:\n\n\"Please update our remittance bank account before today's $184,000 payment. New routing and account numbers are attached. The old account is closed, so paying it will delay the project.\"\n\nThe signature and invoice number look right.",
      question: "What do you do before paying?",
      type: "single",
      options: [
        "Pay the new account — the thread and invoice number match",
        "Email the sender to confirm the new numbers",
        "Pause the payment and call the vendor on the phone number already on file, then require a second approver",
        "Pay half to each account to reduce the risk"
      ],
      answer: [2],
      feedback: "Thread hijacking means real threads carry fake instructions, so matching details prove nothing. Callback to a known number plus dual approval is the control that breaks bank-change fraud. Splitting the payment still sends half to a criminal.",
      caseNote: "This is the exact pattern behind multi-million-dollar Texas ISD losses — and why Esnak's toolkit starts with vendor_verification.py."
    },
    {
      category: "Spot the phish",
      title: "The invoice attachment",
      scenario: "An email from a new supplier address says \"Invoice attached — payment overdue\" with a file named Invoice_1042.zip. A coworker says, \"Just open it, we need to know what we owe.\"",
      question: "Safest move?",
      type: "single",
      options: [
        "Open it — invoices are routine",
        "Do not open it. Check whether the supplier and invoice exist in your finance system, and report the email",
        "Open it on your phone instead of your work computer",
        "Reply asking them to resend it as a PDF, then open that"
      ],
      answer: [1],
      feedback: "Unexpected compressed attachments are a common malware delivery method, and phones are not a safe sandbox. Verify the debt in the system of record, not from the attachment. A resent PDF from the same untrusted sender proves nothing.",
      caseNote: "Rule of thumb: the finance system tells you what you owe; an email attachment never does."
    },
    {
      category: "Passwords & MFA",
      title: "One password everywhere",
      scenario: "A staff member uses the same memorable password for work email, personal shopping, and a hobby forum. The forum is breached and its password list is sold online.",
      question: "What best protects the work account now?",
      type: "single",
      options: [
        "Change only the forum password",
        "Add a number to the same password everywhere",
        "Use a unique password per account (a password manager helps) plus MFA on work email",
        "Write the password down and keep it under the keyboard"
      ],
      answer: [2],
      feedback: "Attackers replay breached passwords against work email automatically — called credential stuffing. Unique passwords contain the damage to one site, and MFA means a stolen password alone is not enough.",
      caseNote: "A password manager turns 'unique everywhere' from impossible to automatic; passkeys and authenticator apps beat SMS codes where available."
    },
    {
      category: "Passwords & MFA",
      title: "The midnight approval push",
      scenario: "At 11:40 p.m. your phone buzzes: \"Approve sign-in?\" You are in bed and did not try to sign in. A second push arrives, then a third.",
      question: "What should you do?",
      type: "single",
      options: [
        "Approve one so the buzzing stops",
        "Deny it, then report it and change your password — someone likely has it",
        "Ignore it and go back to sleep; pushes expire",
        "Approve, then quickly sign out everywhere"
      ],
      answer: [1],
      feedback: "Repeated pushes you did not start — MFA fatigue — usually mean an attacker already has your password and is begging you to open the second door. Deny, report, and change the password. Never approve a sign-in you did not initiate.",
      caseNote: "Attackers count on tired people tapping Approve. One denial plus a report can stop a full account takeover."
    },
    {
      category: "Information privacy",
      title: "The helpful spreadsheet",
      scenario: "A colleague asks you to email a spreadsheet of 2,000 residents — names, addresses, dates of birth and service notes — to their personal email so they can \"finish the report at home tonight.\"",
      question: "Safest response?",
      type: "single",
      options: [
        "Send it — they are a trusted coworker with a deadline",
        "Send only half the rows to reduce exposure",
        "Refuse the personal-email route; share only the fields the report needs, through the approved secure system, with access logged",
        "Password-protect the file and email the password in the same thread"
      ],
      answer: [2],
      feedback: "Personal email removes access control, logging and retention — and a password in the same thread protects nothing. Data minimization (only needed fields) plus approved channels is the privacy habit: collect, use and share the minimum necessary.",
      caseNote: "For government and school staff, one forwarded spreadsheet can become a public-records, breach-notification and trust problem all at once."
    },
    {
      category: "Information privacy",
      title: "What the internet can piece together",
      scenario: "Your organization posts staff photos with full names and roles, vendor payment schedules, and 'meet the finance team' bios. An attacker is preparing a bank-change scam against your office.",
      question: "Which public detail helps the attacker most — and should be limited?",
      type: "single",
      options: [
        "The organization's general mission statement",
        "Who approves payments, when payment runs happen, and which vendors are paid",
        "The public holiday opening hours",
        "The main switchboard phone number"
      ],
      answer: [1],
      feedback: "Names, approvers, payment timing and vendor lists let a fraudster craft a perfectly timed, perfectly addressed lie. Public information is not harmless information — review what your pages reveal about money movement and decision-makers.",
      caseNote: "This is why Esnak's own site publishes research and proof, but no phone numbers, payment details or internal process maps."
    },
    {
      category: "Deepfakes & approval",
      title: "The director's voice",
      scenario: "You receive a call that sounds exactly like your finance director: \"I'm travelling. Wire the deposit to the new account in my email within the hour — don't loop in the usual approver, they're on leave.\"",
      question: "What is the safest response?",
      type: "single",
      options: [
        "Wire it — you recognized the voice",
        "Ask the caller a question only the director would know, then wire it",
        "Stop, call the director back on their known number, use the team's code word, and keep dual approval",
        "Wire a small test amount first"
      ],
      answer: [2],
      feedback: "AI voice cloning needs only seconds of audio, so 'it sounded like them' is no longer proof. Callback to a known number, a pre-agreed code word, and dual approval — with no exceptions for travel or leave — defeat voice deepfakes. Test payments still fund criminals.",
      caseNote: "Deepfake detections rose sharply in 2026 reporting; Esnak's payment_policy.py builds the code-word and escalation habit into the workflow."
    },
    {
      category: "Final scenario",
      title: "Everything at once",
      scenario: "Friday, 4:45 p.m. An email in a vendor thread requests a bank change for Monday's large payment. Minutes later a 'vendor rep' calls to rush you, and a coworker suggests emailing the vendor file — including tax IDs — to a personal address to 'sort it over the weekend.'",
      question: "What is the strongest sequence?",
      type: "single",
      options: [
        "Update the bank details, take the call as confirmation, and send the file",
        "Pause the change, verify by callback to the number on file, keep data in approved systems, involve a second approver, and report the pressure attempt",
        "Delay everything silently until Monday and hope it resolves",
        "Pay to the old account immediately to beat the deadline"
      ],
      answer: [1],
      feedback: "Pressure + bank change + data movement is the full attack in one scene. Pause, verify outside the message, protect the data, add a second pair of eyes, and report — that sequence is the whole lesson in one move.",
      caseNote: "Fraudsters love Friday afternoons and holiday weekends, when approvers are away and 'just this once' sounds reasonable. Process is the protection."
    }
  ];

  /* Grade bands for the final score. Kept as a tiny pure function so it
     can be unit-tested without a browser (see README validation notes). */
  function trainingGrade(score, total) {
    var pct = total ? score / total : 0;
    if (pct >= 0.9) return { label: "Fraud Spotter", message: "Excellent — you verified before trusting, every time. Your team needs people like you on the payment run." };
    if (pct >= 0.7) return { label: "Careful Defender", message: "Strong instincts. Review the steps you missed and the habits below — small pauses stop big losses." };
    if (pct >= 0.5) return { label: "Getting Safer", message: "You caught the obvious traps. The convincing ones need one habit: verify outside the message, every time." };
    return { label: "Keep Practising", message: "These scams are designed to fool busy people — that is the point. Restart the lesson and watch for urgency, secrecy and unusual payment requests." };
  }

  /* Exact-set check: the learner's chosen indexes must match the safest
     set exactly (order does not matter). Pure function = easy to test. */
  function trainingIsCorrect(chosen, answer) {
    if (chosen.length !== answer.length) return false;
    return answer.every(function (i) { return chosen.indexOf(i) !== -1; });
  }

  /* A tiny session object holds lesson state (step, score, answered).
     Keeping state separate from the DOM makes navigation/scoring logic
     testable in Node with a fake document. */
  function createTrainingSession(steps) {
    return {
      steps: steps, index: 0, score: 0, answered: false, finished: false,
      current: function () { return this.steps[this.index]; },
      answer: function (chosen) {
        if (this.answered || this.finished) return null;
        var ok = trainingIsCorrect(chosen, this.current().answer);
        this.answered = true;
        if (ok) this.score += 1;
        return ok;
      },
      next: function () {
        if (!this.answered) return false;
        if (this.index >= this.steps.length - 1) { this.finished = true; return true; }
        this.index += 1; this.answered = false; return true;
      },
      restart: function () {
        this.index = 0; this.score = 0; this.answered = false; this.finished = false;
      }
    };
  }

  /* Expose the pure logic for tests/learning. Harmless in production:
     it contains only the lesson questions already visible on the page. */
  if (typeof window !== "undefined") {
    window.EsnakFreeTraining = {
      steps: TRAINING_STEPS,
      grade: trainingGrade,
      isCorrect: trainingIsCorrect,
      createSession: createTrainingSession
    };
  }

  /* ---- DOM wiring: render steps, handle input, show output. ---- */
  var ftStart = document.getElementById("ft-start");
  var ftQuiz = document.getElementById("ft-quiz");
  var ftResults = document.getElementById("ft-results");

  if (ftStart && ftQuiz && ftResults) {
    var session = createTrainingSession(TRAINING_STEPS);
    var timerId = null, startedAt = 0;

    var el = function (id) { return document.getElementById(id); };
    var stepCount = el("ft-step-count"), scoreEl = el("ft-score"),
        timerEl = el("ft-timer"), progress = el("ft-progress"),
        progressBar = el("ft-progress-bar"), category = el("ft-category"),
        title = el("ft-title"), scenario = el("ft-scenario"),
        question = el("ft-question"), optionsBox = el("ft-options"),
        form = el("ft-form"), status = el("ft-status"),
        checkBtn = el("ft-check-btn"), feedback = el("ft-feedback"),
        feedbackTitle = el("ft-feedback-title"),
        feedbackBody = el("ft-feedback-body"),
        feedbackCase = el("ft-feedback-case"), nextBtn = el("ft-next-btn");

    function fmtTime(ms) {
      var s = Math.floor(ms / 1000);
      return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
    }
    function startTimer() {
      startedAt = Date.now();
      timerEl.textContent = "0:00";
      clearInterval(timerId);
      timerId = setInterval(function () {
        timerEl.textContent = fmtTime(Date.now() - startedAt);
      }, 1000);
    }

    /* Render one step: scenario text, then radio/checkbox options built
       with createElement + textContent (never innerHTML with lesson data,
       so text can never be interpreted as markup). */
    function renderStep() {
      var step = session.current();
      var total = session.steps.length;
      stepCount.textContent = "Step " + (session.index + 1) + " of " + total;
      scoreEl.textContent = "Score: " + session.score + " / " + total;
      var pct = Math.round((session.index / total) * 100);
      progressBar.style.width = pct + "%";
      progress.setAttribute("aria-valuenow", String(pct));
      category.textContent = step.category;
      title.textContent = step.title;
      scenario.textContent = step.scenario;
      question.textContent = step.question +
        (step.type === "multi" ? " (select all that apply)" : "");
      optionsBox.innerHTML = "";
      step.options.forEach(function (text, i) {
        var label = document.createElement("label");
        label.className = "training-option";
        var input = document.createElement("input");
        input.type = step.type === "multi" ? "checkbox" : "radio";
        input.name = "ft-answer";
        input.value = String(i);
        var span = document.createElement("span");
        span.textContent = text;
        label.appendChild(input);
        label.appendChild(span);
        optionsBox.appendChild(label);
      });
      status.textContent = ""; status.className = "form-status";
      feedback.hidden = true;
      checkBtn.hidden = false;
      title.focus(); /* move keyboard/screen-reader focus to the new step */
    }

    function showResults() {
      clearInterval(timerId);
      ftQuiz.hidden = true;
      ftResults.hidden = false;
      var total = session.steps.length;
      var grade = trainingGrade(session.score, total);
      el("ft-result-title").textContent = grade.label;
      el("ft-final-score").textContent =
        session.score + " / " + total + "  ·  " + fmtTime(Date.now() - startedAt);
      el("ft-result-message").textContent = grade.message;
      var today = new Date().toLocaleDateString("en-US",
        { year: "numeric", month: "long", day: "numeric" });
      el("ft-cert-meta").textContent =
        "Score " + session.score + "/" + total + " · " + grade.label + " · " + today;
      el("ft-result-title").focus();
    }

    el("ft-start-btn").addEventListener("click", function () {
      session.restart();
      ftStart.hidden = true;
      ftResults.hidden = true;
      ftQuiz.hidden = false;
      startTimer();
      renderStep();
    });

    /* Input -> output: grade the answer, lock the options, colour the
       safest choice, and explain why before allowing Next. */
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (session.answered) return;
      var chosen = [];
      optionsBox.querySelectorAll("input:checked").forEach(function (input) {
        chosen.push(parseInt(input.value, 10));
      });
      if (chosen.length === 0) {
        status.textContent = "Choose an answer first — trust your instincts, then check.";
        status.className = "form-status err";
        return;
      }
      var step = session.current();
      var ok = session.answer(chosen);
      scoreEl.textContent = "Score: " + session.score + " / " + session.steps.length;
      optionsBox.querySelectorAll(".training-option").forEach(function (label, i) {
        var input = label.querySelector("input");
        input.disabled = true;
        if (step.answer.indexOf(i) !== -1) label.classList.add("is-correct");
        else if (chosen.indexOf(i) !== -1) label.classList.add("is-wrong");
      });
      feedbackTitle.textContent = ok ? "✓ Safest choice" : "✗ That is what the fraudster hopes";
      feedbackBody.textContent = step.feedback;
      feedbackCase.textContent = step.caseNote || "";
      feedback.classList.toggle("wrong", !ok);
      feedback.hidden = false;
      checkBtn.hidden = true;
      nextBtn.textContent =
        session.index >= session.steps.length - 1 ? "See my result" : "Next step";
      nextBtn.focus();
    });

    nextBtn.addEventListener("click", function () {
      if (!session.next()) return;
      if (session.finished) {
        progressBar.style.width = "100%";
        progress.setAttribute("aria-valuenow", "100");
        showResults();
      } else {
        renderStep();
      }
    });

    /* Optional certificate name: textContent only, never sent anywhere. */
    el("ft-name").addEventListener("input", function (event) {
      var name = event.target.value.trim();
      el("ft-cert-name").textContent = name || "A careful defender";
    });

    el("ft-print-btn").addEventListener("click", function () { window.print(); });

    el("ft-restart-btn").addEventListener("click", function () {
      session.restart();
      el("ft-name").value = "";
      el("ft-cert-name").textContent = "A careful defender";
      ftResults.hidden = true;
      ftQuiz.hidden = false;
      startTimer();
      renderStep();
    });
  }
})();
