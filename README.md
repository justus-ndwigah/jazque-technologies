# Jazque Technologies Website

Corporate website and service shop for **Jazque Technologies** — *Building Digital Solutions That Work.*
Plain HTML, CSS and JavaScript. No build step, no dependencies, no backend.

## Structure
```
index.html          Page structure (Home, Shop, Contact views, switched by URL hash)
css/styles.css      All styling (navy #0A1240, blue #0047E6, light and dark mode)
js/data.js          Content: products, projects, team, images  <- edit this most often
js/app.js           Rendering, cart, forms, routing
assets/             Logo, favicons (put your own images in assets/images/)
.github/workflows/  Automatic GitHub Pages deployment
```

## Run locally
```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Edit content
Open `js/data.js`:
- `PRODUCTS` – service packages and **placeholder prices (KES)**; confirm before launch.
- `WORK` – project names and descriptions. Descriptions are generic; replace with accurate ones.
- `TEAM` – currently team *departments* with stock photos. Replace with real people, and set `links:{website,linkedin,x}` to real `https://` profile URLs. Empty links fall back to the platform's home page.
- `PARTNERS` – logos in the scrolling partner strip. Add `{name, logo}`; delete the "Your logo here" dummies as you add real ones.
- `EMAIL` – the address that receives enquiries and order requests.

## Images
Photos load from `assets/images/` first and fall back to Unsplash. Run `bash scripts/download-images.sh` once to save the current stock photos into that folder, then commit them. (The deploy workflow also runs this script, which skips files that already exist, so your own photos are never overwritten.) Replace any file with your own photo (same filename), or point to a new path in `js/data.js`. The hero and "Our approach" photos are set in `index.html`. Images that fail to load are removed and leave a neutral placeholder.

## Deploy (GitHub Pages)
1. Push to the `main` branch.
2. In the repo go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The workflow publishes the site; the URL appears in the Actions run.

## Contribute
Create a branch, make a small change, open a pull request. See `CONTRIBUTING.md`.

## Security
This is a static site: no server, database, login or API keys. The contact form and cart open the visitor's email app. Never commit secrets. A Content Security Policy is set in `index.html` (scripts and styles from this site only; images from this site and Unsplash). Details in `SECURITY.md`.

## Not included yet
Online payments (e.g. M-Pesa), user accounts, a real client/testimonial section, per-page URLs, a sitemap and a social-share image (these need your final domain).
