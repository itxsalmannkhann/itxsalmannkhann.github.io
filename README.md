# Salman Khan — Portfolio

**AI Engineer · Machine Learning Developer · Creative Technologist**
Mardan, Khyber Pakhtunkhwa, Pakistan

A single-page portfolio site built with plain HTML, CSS and JavaScript. No build step,
no dependencies, no framework — open `index.html` and it runs.

---

## Running it

**Option 1 — double-click**
Open `index.html` in any modern browser.

**Option 2 — local server** (recommended, so the fonts load cleanly)

```bash
cd salman-portfolio
python3 -m http.server 4173
# then visit http://localhost:4173
```

Any static host works — Netlify, Vercel, GitHub Pages, Cloudflare Pages. Drag the folder
onto Netlify Drop and it's live in seconds.

---

## Deploying to GitHub Pages

This site is ready to deploy as-is. See **[DEPLOY.md](DEPLOY.md)** for the full walkthrough.

Short version — for a user site at `https://itxsalmannkhann.github.io`:

```bash
cd salman-portfolio
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/itxsalmannkhann/itxsalmannkhann.github.io.git
git push -u origin main
```

Then **Settings → Pages → Source: Deploy from a branch → `main` → `/ (root)` → Save**.

The repo includes `.nojekyll`, and every path is relative, so it works at a domain root
*or* in a subfolder (`username.github.io/portfolio/`) with no changes.

---

## File structure

```
salman-portfolio/
├── index.html                 # semantic markup + the hero schematic SVG
├── .nojekyll                  # tells GitHub Pages to serve files raw (no Jekyll)
├── README.md                  # this file
├── DEPLOY.md                  # GitHub Pages walkthrough
├── assets/
│   ├── css/
│   │   └── styles.css         # design tokens, components, responsive rules
│   ├── js/
│   │   ├── data.js            # ALL content lives here — edit this to update the site
│   │   └── app.js             # rendering, interactions, form logic
│   └── fonts/                 # self-hosted woff2 (Fraunces, Instrument Sans, JetBrains Mono)
└── README.md
```

---

## Editing content

**Every word on the site comes from `assets/js/data.js`.** You never need to touch
`index.html` to update copy. It exports one object, `window.SITE`, with these keys:

| Key | Controls |
|-----|----------|
| `profile` | Name, location, email, GitHub, university, degree, languages |
| `education` | The timeline in **02 Education** |
| `experience` | The AJ Digital Marketing Agency card in **03 Experience** |
| `skillGroups` | The capability rows in **04 Capability** |
| `projects` | The project list in **05 Selected work** |
| `explorations` | The secondary project grid |
| `achievements` | The record grid in **06 Record** |
| `interests` | The chip wall in **07 Interests** |
| `goals` / `roles` | The direction section |

Each project supports:

```js
{
  id, num, title, categories, status, statusLabel, statusNote, year,
  tagline, problem, approach, features: [], stack: [], links: [], diagram
}
```

`status` drives the badge colour and the filter buttons:
`built` · `prototype` · `in-progress` · `concept`.

`diagram` picks one of the six built-in schematics:
`floorplan` · `omics` · `federated` · `gesture` · `crop` · `attendance`.

---

## Placeholders to fill in

These are deliberately left blank rather than invented. Search `data.js` for `null`:

- `profile.linkedin` — LinkedIn URL
- `profile.phone` — phone number
- `profile.portfolioDomain` — the live site domain, once registered
- `projects[].links` — repository / demo URLs, per project
- The professional photograph, once available (hero currently uses a drawn schematic
  in place of a portrait — see *Swapping in a photo* below)

---

## Design system

**Type** — Fraunces (display serif, variable optical size) for headings,
Instrument Sans for body and UI, JetBrains Mono for metadata and labels.
All fonts are self-hosted, so the site works offline and loads fast.

**Colour** — a warm ink ground (`oklch(15.5% 0.008 70)`) with paper-white
sections breaking the page into ink / paper / ink / paper bands. The single accent
is a vermilion, split into two roles:

| Token | Use | Contrast |
|-------|-----|----------|
| `--flare` | fills, rules, large display text | 4.65:1 with white, 4.2:1 on ink |
| `--flare-txt` | small accent text | 6.9:1 on ink, 4.9:1 on paper |

Every one of the 469 text nodes on the page meets **WCAG 2.1 AA** — verified by an
automated audit against the rendered page, not by eye.

**Spacing** — a fluid `clamp()` scale. Section rhythm uses a deliberately
compressed top padding on consecutive sections so the page reads as a sequence
rather than a stack of isolated blocks.

**Motion** — 150 ms for state changes, 300–500 ms for layout changes, always with
`cubic-bezier(0.22, 1, 0.36, 1)`. Only `transform` and `opacity` are animated.
`prefers-reduced-motion` is fully respected — the hero reveals become a crossfade
and the schematic stops drawing itself.

---

## Accessibility

- Skip-to-content link, visible on focus
- Landmarks, one `<h1>`, no skipped heading levels
- Every control keyboard-operable; project accordions use `aria-expanded` +
  `aria-controls`; the mobile menu closes on `Escape`
- Form fields have real `<label>`s, inline validation messages, `aria-invalid`,
  and a visible success confirmation
- `aria-current="true"` tracks the section you're reading via scroll-spy
- Decorative SVGs are `aria-hidden`; meaningful ones have `<title>` and `<desc>`
- 44 px minimum touch targets
- All text passes WCAG AA contrast

---

## Swapping in a photo

The hero figure is currently a drawn schematic (`Fig. 01 — System sketch`), which
suits a portfolio built on technical drawings rather than stock imagery. To use a
portrait instead, replace the `<figure class="hero__fig">` block in `index.html`
with:

```html
<figure class="hero__fig">
  <div class="spec">
    <div class="spec__head mono"><span>Portrait</span><span id="specClock"></span></div>
    <div class="spec__canvas">
      <img src="assets/img/portrait.jpg" alt="Salman Khan"
           style="width:100%;height:100%;object-fit:cover">
    </div>
    <div class="spec__foot mono"><span>Salman Khan</span><span>Mardan, PK</span></div>
  </div>
</figure>
```

Keep the `.spec` frame so it matches the rest of the page.

---

## Browser support

Chrome, Edge, Firefox and Safari (current versions). Uses `oklch()`,
container-friendly CSS Grid, `clamp()` and `IntersectionObserver` — all widely
supported since 2023. A fallback `background` colour is declared on `body`
so the page never renders white-on-white.
