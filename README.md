# Esnak — Website

**Esnak provides cyber, intelligence and computing solutions.**

This repository is the Esnak brand/preview website: a single-page static site
built with plain HTML, CSS and JavaScript — no frameworks — so every line is
readable and learnable. It is hosted on GitHub Pages.

> **Status: launching soon.** This is a preview site. It shows what Esnak is
> building and links to public proof (open-source toolkit, books, channel).
> There are no prices, no checkout and no client offers here — services open
> at launch.

The hero image is a sunrise over the Franklin Mountains in El Paso, Texas,
where Esnak is being built.

---

## File structure

```
esnak-website/
├── index.html                  ← the one page: all content lives here
├── 404.html                    ← "page not found" page (GitHub Pages serves it)
├── sitemap.xml                 ← page list for search engines
├── robots.txt                  ← crawler instructions + sitemap pointer
├── css/
│   └── style.css               ← all styling: colours, layout, responsive rules
├── js/
│   └── main.js                 ← behaviour: menu, scroll animation, year,
│                                 contact form + chat bubble relay
├── assets/
│   ├── el-paso-sunrise.jpg             ← hero image (Franklin Mountains sunrise)
│   ├── book-ai-ml-cybersecurity.jpg    ← book cover (Publications)
│   ├── book-cybersecurity-theory.jpg   ← book cover (Publications)
│   └── book-econometrics.jpg           ← book cover (Publications)
├── README.md                   ← this file
└── .gitignore                  ← files Git should never track
```

The three-layer rule of the web:

| Layer | File | Job |
|---|---|---|
| **HTML** | `index.html` | Content and structure — *what* is on the page |
| **CSS** | `css/style.css` | Presentation — *how it looks* |
| **JavaScript** | `js/main.js` | Behaviour — *what it does* when you interact |

## Learning guide — read the code in this order

1. **`index.html`** — read top to bottom. Comments explain every section:
   header/nav → hero → three pillars → open source → research →
   publications → contact → footer. Notice how anchor links
   (`href="#pillars"`) jump to elements with matching `id` attributes.
2. **`css/style.css`** — start with the `:root` design tokens (try changing
   `--accent` and reloading). Then see how flexbox lays out the nav, how
   CSS grid makes the card columns, and how the `@media` query at the
   bottom rebuilds the layout for phones.
3. **`js/main.js`** — four small jobs, each commented: mobile menu toggle,
   scroll-reveal with `IntersectionObserver`, the automatic footer year,
   and the contact form + chat bubble message relay.

**Run it locally:** just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Research section — public-sector insights, agenda & sources

The **Research** section (`#public-sector` in `index.html` — the anchor
name is kept stable so old links keep working) shares
government-contracting research as education, not a sales pitch: how
vendor bank-change / invoice fraud hits cities, counties and school
districts, and which controls stop it (callback verification, dual
approval, email authentication — the same controls as the open-source
toolkit modules). A **Research agenda** block then names the four areas
Esnak studies in the open: payment-fraud defense, AI-agent payment
guardrails, prompt-injection defense, and AI compliance for public
agencies — each linked to public proof (toolkit, books, channel). The
section keeps the launching-soon framing: no prices, no booking, no
client claims.

Every number on the page is cited in the section's small-print sources
list. The sources are:

1. FBI IC3 2025 BEC losses ($3.047B) via CyberReviewed —
   https://cyberreviewed.com/research/business-email-compromise-statistics-2026/
2. 2026 AFP Payments Fraud and Control Survey (76%) via U.S. Bank —
   https://www.usbank.com/corporate-and-commercial-banking/insights/risk/mitigation/battling-payments-fraud.html
3. Manor ISD $2.3M loss (Trend Micro) —
   https://www.trendaisecurity.com/en/resources-insights/trendai-security-blog/texas-school-district-loses-2-3-million-to-phishing-scam-bec
4. Crowley ISD ~$2M loss (U.S. Attorney, N.D. Texas / DOJ) —
   https://www.justice.gov/usao-ndtx/pr/man-indicted-after-phishing-email-duped-crowley-isd-out-2-million
5. San Felipe Del Rio CISD >$2M loss (Education Week Market Brief) —
   https://marketbrief.edweek.org/regulation-policy/texas-district-bilked-for-2-million-in-email-scheme-feds-say/2020/09
6. Texas SB 1173 ($100k procurement threshold, 2025) —
   https://capitol.texas.gov/tlodocs/89R/billtext/html/SB01173F.htm
7. Y Combinator Requests for Startups, "AI for City Hall" —
   https://www.ycombinator.com/rfs.html
8. OMB M-16-21 Federal Source Code Policy —
   https://eregs.github.io/assets/pdf/m_16_21.pdf
9. Singh, M., "How Do You Test an AI System?", Built In (Dec 9, 2026) —
   https://builtin.com/articles/ai-testing-framework-engineers

An **AI assurance** block closes the Research section: why AI systems
(same input, different output) defeat traditional pass/fail testing, and
a five-stage continuous-evaluation loop — ground-truth benchmarking,
instruction-compliance testing, agent-to-agent evaluation, prompt
regression testing, continuous production monitoring — tied to Esnak's
prompt-injection defense, agent payment guardrails and trajectory
auditing. It paraphrases source 9 and is labelled a practitioner
framework / expert commentary: the article contains no statistics, so
it is never presented as empirical research.

Styling for the stat cards and sources list lives in `css/style.css`
(section 5b) — a good example of `repeat(auto-fit, minmax(...))` grid
columns that wrap automatically on smaller screens. The five-stage loop
cards (`.loop-grid`, section 5c) reuse the same wrapping trick on an
ordered list.

## Publications section

The **Publications** section (`#publications` in `index.html`) lists
Obed Mireku's three books with their covers, one-line descriptions and
Amazon links, followed by the YouTube channel as video publications:

- *AI & Machine Learning Algorithms in Cybersecurity* —
  https://www.amazon.com/dp/B0HSTM1VPD
- *Cybersecurity: Theory, Mathematics, and Engineering* —
  https://www.amazon.com/dp/B0HVQWG8SD
- *Applied & Theoretical Econometrics* — https://a.co/d/03yI7Dlb
- Video lessons: https://www.youtube.com/@ObedsCybersecurityChannel

Cover images in `assets/` are web-optimized copies (480px wide) of the
Kindle covers, so the page stays fast. In the CSS (section 5c),
`.book-cover` uses `aspect-ratio: 5 / 8` so all cover boxes match, and
flexbox pushes each Amazon link to the bottom of its card.

## Contact, chat, analytics, SEO — what was added & how to activate

**Contact form + "Message Esnak" chat bubble.** Both forms (Contact
section and the floating bubble) POST JSON to a relay — a free Cloudflare
Worker that forwards messages to the founder's Telegram, the same relay
planned for the portfolio site. Fields: name, email (for the reply),
organization (optional), message, plus an invisible honeypot that traps
spam bots. No phone number or email address is published anywhere.

*Activation (after the Telegram bot + Worker exist):* in `js/main.js`
(JOB 4), replace the placeholder `RELAY_URL`
(`https://REPLACE-WITH-YOUR-WORKER.workers.dev/message`) with the deployed
Worker URL. The Worker must allow CORS from
`https://obed-sketch.github.io` (and later `https://esnak.ai`). Until the
placeholder is replaced, the forms validate and then honestly tell the
visitor the channel is being connected — they never fake a "sent".

**Analytics (ready, disabled).** A GoatCounter snippet sits commented-out
in the `<head>` of `index.html`. GoatCounter is free for small sites and
privacy-friendly (no cookies). To enable: sign up at
https://www.goatcounter.com, pick a code, uncomment the script tag and
replace `YOURCODE` with the real code. Never invent a code.

**SEO & sharing.** Canonical URL, theme-color, Open Graph + Twitter card
tags (absolute hero-image URL, so shares show the sunrise banner), and
JSON-LD `Organization` structured data (name, slogan, founder, sameAs
links — deliberately no address or phone). Plus `sitemap.xml`,
`robots.txt`, and a branded `404.html`.

**Polish.** Skip-to-content link, visible keyboard focus rings, aria
labels/state on the chat dialog, hero image preloaded with width/height
set (no layout shift), system font stack (no web-font download delay).

**When esnak.ai is connected (planned Jan 15):** update the canonical
link, `og:url`, JSON-LD `url`, `sitemap.xml`, `robots.txt`, and the 404
home link (`/esnak-website/` → `/`) to the new domain, and add the
domain to the relay Worker's CORS allow-list.

## How GitHub Pages hosting works

GitHub Pages serves the files in this repository as a website, for free:

1. Push this folder to a GitHub repository (suggested name: `esnak-website`).
2. In the repo: **Settings → Pages → Build and deployment → Deploy from a
   branch**, choose the `main` branch and the `/ (root)` folder.
3. The site goes live at `https://obed-sketch.github.io/esnak-website/`.
4. Every push to `main` republishes the site automatically (usually within
   a minute or two).

Because the site is static (plain files), there is no server to maintain,
patch or pay for.

## The esnak.ai domain (later)

When the `esnak.ai` domain is purchased, it can point at this same site:

1. Add a file named **`CNAME`** in the repo root containing one line:
   `esnak.ai`  *(not added yet — the domain is not bought, and adding it
   early would break the github.io address)*
2. At the domain registrar, add DNS records pointing to GitHub Pages
   (an `ALIAS`/`ANAME` or four `A` records for the apex domain, plus a
   `CNAME` record for `www` → `obed-sketch.github.io`).
3. In **Settings → Pages**, enter the custom domain and enable
   **Enforce HTTPS** once the certificate is issued.

Until then, the site lives at the github.io address above.

## Image credit

`assets/el-paso-sunrise.jpg` — AI-generated sunrise over the Franklin
Mountains, created for Esnak (December 2026). Freely-licensed real sunrise
photographs of the Franklin Mountains were searched on Wikimedia Commons;
the available free photos were sunset/highway shots, so a generated sunrise
was used to match the intended scene. It can be swapped for a real
photograph later by replacing the file (keep the same filename).

## Links

- Open-source toolkit: https://github.com/Obed-sketch/Esnak-Payment-Fraud-Defense-Toolkit
- Author portfolio: https://obed-sketch.github.io
- YouTube channel: https://www.youtube.com/@ObedsCybersecurityChannel

## Insights hub, Threat Brief newsletter & free ALE tool (Built In-inspired)

- **Insights (#insights):** topic cards (Payment Fraud, AI Security &
  Assurance, Public Sector, Compliance & Frameworks) with category chips
  and date/read-time metadata, linking existing videos, toolkit, books
  and research sections — plus an expert-contributor profile card.
- **Esnak Threat Brief:** monthly newsletter signup in Insights + footer.
  Posts to the same relay as the contact form with `source: "newsletter"`;
  honest "being connected" state until `RELAY_URL` is activated.
- **Free ALE calculator (#free-tool):** pure in-browser JavaScript
  mirroring `ale_calculator.py` in the toolkit. Defaults reproduce the
  video example (AV $200,000, EF 60%, ARO 0.25, safeguard $12,000/yr,
  EF after 20%, ARO after 0.10 → SLE $120,000, ALE $30,000/yr, residual
  $4,000/yr, net benefit $14,000/yr). No data leaves the device.

## Training service (added Dec 15, 2026)

`#training` section after the three pillars: cybersecurity & intelligence
training for organizations — finance-team payment-fraud training, tabletop
exercises, AI-security awareness, CISSP/Security+ workforce upskilling,
executive briefings. Formats: on-site El Paso, virtual, half-day/full-day.
Audiences: municipal/county/school finance + IT teams, SMBs. Proof links:
books, YouTube channel, toolkit tabletop module, 200-question bank.
Launching-soon framing: no prices, no booking. Meta description and
JSON-LD (`description`, `knowsAbout`) updated to include training.

## Free interactive training — Phishing & Information Privacy (added Dec 15, 2026)

`#free-training` section after Training services: a free ~10-minute
interactive micro-lesson so customers can feel what Esnak training is
like before launch. Input → output design: the learner reads a scenario,
chooses an action, and immediately gets feedback (safest choice or not,
why, and a real-case tie-in) before the next step.

- **10 steps:** spot-the-phish emails (including a select-all red-flags
  step), vendor bank-change decision, invoice attachment, passwords/MFA,
  MFA-fatigue pushes, information-privacy scenarios (data minimization,
  public-records/social exposure for government staff), deepfake voice /
  code-word scenario, and a final combined scenario.
- **Module UI:** progress bar, step counter, live score, elapsed timer,
  instant feedback with safest answers highlighted, final score + grade
  (Fraud Spotter / Careful Defender / Getting Safer / Keep Practising),
  five takeaway habits, restart button, and a certificate-style
  completion card (optional name, save/print via print CSS).
- **Privacy by design:** pure JavaScript in `js/main.js` JOB 7 — no
  backend, no `fetch`, no account. Answers and the optional certificate
  name exist only in the browser tab's memory and are never sent or
  stored. Question data is a commented array (`TRAINING_STEPS`); add a
  lesson by copying one step object.
- **Testable logic:** scoring (`trainingIsCorrect`, exact-set for
  multi-select), grades (`trainingGrade`) and session navigation
  (`createTrainingSession`) are pure functions exposed as
  `window.EsnakFreeTraining` for Node harness tests.
- Launching-soon framing: the lesson is a taste; full organizational
  training opens at launch. No prices, no booking.
