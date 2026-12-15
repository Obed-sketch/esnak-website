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
├── css/
│   └── style.css               ← all styling: colours, layout, responsive rules
├── js/
│   └── main.js                 ← behaviour: mobile menu, scroll animation, year
├── assets/
│   └── el-paso-sunrise.jpg     ← hero image (Franklin Mountains sunrise)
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
   header/nav → hero → three pillars → open source → public sector →
   learn → about → contact → footer. Notice how anchor links
   (`href="#pillars"`) jump to elements with matching `id` attributes.
2. **`css/style.css`** — start with the `:root` design tokens (try changing
   `--accent` and reloading). Then see how flexbox lays out the nav, how
   CSS grid makes the card columns, and how the `@media` query at the
   bottom rebuilds the layout for phones.
3. **`js/main.js`** — three small jobs, each commented: mobile menu toggle,
   scroll-reveal with `IntersectionObserver`, and the automatic footer year.

**Run it locally:** just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Public sector section — research & sources

The **Public sector** section (`#public-sector` in `index.html`) shares
government-contracting research as education, not a sales pitch: how
vendor bank-change / invoice fraud hits cities, counties and school
districts, and which controls stop it (callback verification, dual
approval, email authentication — the same controls as the open-source
toolkit modules). It keeps the launching-soon framing: no prices, no
booking, no client claims.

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

Styling for the stat cards and sources list lives in `css/style.css`
(section 5b) — a good example of `repeat(auto-fit, minmax(...))` grid
columns that wrap automatically on smaller screens.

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
- Founder portfolio: https://obed-sketch.github.io
- YouTube channel: https://www.youtube.com/@ObedsCybersecurityChannel
