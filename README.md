# Kasbah Abdou

Website for **Kasbah Abdou**, a family guesthouse in Kelaat M'Gouna (Valley of Roses, Morocco), and **Abdou Trek**, its guided excursions in the valley and the Atlas.

**Live site:** https://abdoutrek.vercel.app

The site is in French. It is a static, single-page site: plain HTML, CSS and vanilla JavaScript, with no build step and no dependencies.

## Features

- One-page layout: the kasbah, rooms and bathrooms, booking, food, excursions and guide, photo gallery, reviews, contact
- Responsive design with a mobile menu, active-section highlighting in the nav and scroll reveal animations
- Photo gallery with category filters and a keyboard-friendly lightbox
- Responsive WebP images (480, 960 and 1440 px) with `srcset`
- Direct booking and contact via WhatsApp, phone and email
- SEO basics: meta tags, `sitemap.xml`, `robots.txt`, canonical redirect from the old `/kasbah` URL

## Project structure

```
.
├── index.html          # The whole site
├── css/styles.css      # Styles
├── js/main.js          # Menu, nav highlighting, reveal animations, gallery filters, lightbox
├── images/             # Optimised WebP images (480 / 960 / 1440 px)
│   ├── kasbah/         # House, garden, terraces
│   ├── chambres/       # Rooms and bathrooms
│   ├── cuisine/        # Food
│   └── ...
├── favicon.svg
├── kasbah.html         # Legacy URL, redirects to /
├── sitemap.xml
├── robots.txt
├── vercel.json         # Clean URLs, redirects, cache headers
├── docs/               # Photo inventory and audit (not deployed)
└── old-site/           # Archived previous version (not deployed)
```

## Running locally

No install needed. Open `index.html` in a browser, or serve the folder to get the same behaviour as production:

```bash
npx serve .
# or
python -m http.server 8000
```

## Images

Original photos are kept locally in `Abdoutrek/photos/` and are not committed (see `.gitignore`). The site only uses optimised copies in `images/`, each exported as WebP at three widths:

```
images/<category>/<name>-480.webp
images/<category>/<name>-960.webp
images/<category>/<name>-1440.webp
```

When adding a photo, export all three sizes and reference them through `srcset` in `index.html`. The photo audit and inventory are in [docs/inventaire-photos.md](docs/inventaire-photos.md).

## Deployment

The site is hosted on [Vercel](https://vercel.com) and deploys automatically on every push to `main`. The repository root is served as-is; `.vercelignore` excludes `docs/`, `old-site/`, `Abdoutrek/` and this README.

`vercel.json` configures:

- clean URLs (no `.html` extension)
- permanent redirects from `/kasbah` and `/kasbah.html` to `/`
- long-term caching for `images/`, shorter revalidated caching for `css/` and `js/`
