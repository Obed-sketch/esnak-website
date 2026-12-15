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
   header/nav → hero → three pillars → open source → learn → about →
   contact → footer. Notice how anchor links (`href="#pillars"`) jump to
   elements with matching `id` attributes.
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
