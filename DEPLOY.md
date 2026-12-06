# Deploying to GitHub Pages

This site is static — no build step, no dependencies. It deploys as-is.

---

## Before you start

The site is already Pages-ready:

- All paths are **relative** (`assets/css/styles.css`, not `/assets/css/styles.css`)
- Fonts are **self-hosted** inside `assets/fonts/`
- No framework, no bundler, no server code
- `.nojekyll` is included, so GitHub serves files raw instead of running them through Jekyll

---

## Option A — User site (recommended)

Gives you the cleanest URL: `https://itxsalmannkhann.github.io`

The repository **must** be named exactly `itxsalmannkhann.github.io`.

```bash
# 1. Create the folder from your portfolio
cd /workspace/salman-portfolio

# 2. Initialise a git repo
git init
git add .
git commit -m "Portfolio site"

# 3. Point it at your repo (create the repo on GitHub first, empty, no README)
git branch -M main
git remote add origin https://github.com/itxsalmannkhann/itxsalmannkhann.github.io.git

# 4. Push
git push -u origin main
```

Then on GitHub:

**Settings → Pages → Source: Deploy from a branch → Branch: `main` → Folder: `/ (root)` → Save**

Wait 1–2 minutes. Your site is live at `https://itxsalmannkhann.github.io`.

---

## Option B — Project site

If you'd rather keep it in a normal repo (e.g. `portfolio`), the site lands at
`https://itxsalmannkhann.github.io/portfolio/`.

Everything works the same, because all paths are relative. Just do the same
push, then enable Pages the same way.

---

## Updating the site later

```bash
cd /workspace/salman-portfolio
# edit assets/js/data.js to change content
git add .
git commit -m "Update content"
git push
```

GitHub rebuilds automatically in about 30–60 seconds. Hard-refresh
(`Ctrl/Cmd + Shift + R`) if you don't see the change — the browser caches CSS and JS.

---

## Custom domain (optional)

If you own a domain:

1. **Settings → Pages → Custom domain** → enter `yourdomain.com` → Save
2. At your DNS provider, add these records:

| Type | Name | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `itxsalmannkhann.github.io` |

3. Tick **Enforce HTTPS** once the certificate is issued (can take up to 24 hours)

GitHub writes a `CNAME` file into your repo automatically — don't delete it.

---

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Page loads but no styling | CSS path wrong, or Pages not finished building | Check the Actions tab for build status |
| Fonts look like default serif/sans | Font files not pushed | `git status` — make sure `assets/fonts/` is tracked |
| 404 on the whole site | Branch/folder set wrong in Settings → Pages | Branch `main`, folder `/ (root)` |
| Change not appearing | Browser cache | Hard refresh, or open in a private window |
| Site shows README instead of the portfolio | `index.html` missing at repo root | Confirm `index.html` sits next to `.nojekyll` |

---

## What to check after it goes live

- [ ] Hero schematic animates on load
- [ ] PKT clock shows the right time
- [ ] All 6 project cards expand and their schematics draw
- [ ] Fonts render as Fraunces / Instrument Sans / JetBrains Mono
- [ ] Tab key moves through the page and the skip link appears first
- [ ] Site works on your phone

---

## Note on placeholders

`assets/js/data.js` currently has `null` for LinkedIn, phone, and project repo URLs.
Anything that is `null` is simply not rendered — nothing broken, no dead links.
Fill them in when you have them and push again.
