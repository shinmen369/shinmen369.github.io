# Chandra Thakuri — Trek Leader & Guide, Nepal

A personal website and travel journal for **Chandra Thakuri**, a government-certified
Nepal trek leader with 25+ years on Himalayan trails. Built with Next.js (Pages Router),
MDX content and Tailwind CSS v4.

**Live:** [https://shinmen369.github.io](https://shinmen369.github.io)

---

## Features

- **Home** — full-screen slideshow hero, quick-facts strip, featured treks, services,
  journal previews and a gallery mosaic
- **Treks** — 6 signature itineraries (`/treks/`) with detail pages
  (`/treks/[slug]/`): hero, quick-facts grid, day-by-day MDX itinerary, sticky
  highlights + CTA, prev/next navigation and related content
- **Journal** — 10 blog posts (`/blogs/`, `/blog/[slug]/`) rendered from MDX
- **Gallery** — masonry grid with lightbox (keyboard arrows, Esc, swipe support)
- **Search** — command palette (`⌘K` / `Ctrl+K` or `/`) plus a full `/search/`
  page with live filtering and type chips
- **Contact** — mailto-based inquiry form with trek pre-fill (`/contact/?trek=…`)
- **Design system** — parchment/forest/saffron palette, Fraunces + Inter via
  `next/font`, scroll-reveal animations, scroll progress bar, dark heroes
- **SEO** — per-page titles/canonicals/OG tags, `sitemap.xml`, `robots.txt`
- **Responsive** — verified at 390 px (iPhone) through desktop; no horizontal
  overflow, collapsible hamburger nav
- **Legacy URLs** — old `/travels/*`, `/travel/*`, `/blog1..blog10` paths redirect
  (server mode only — see [Deployment](#deployment))

## Tech stack

| Layer      | Choice                                          |
| ---------- | ----------------------------------------------- |
| Framework  | Next.js 15 (Pages Router)                       |
| Content    | MDX (`next-mdx-remote`, `gray-matter`, GFM)     |
| Styling    | Tailwind CSS v4 (`@theme` tokens)               |
| Icons      | lucide-react, react-icons                       |
| Fonts      | Fraunces + Inter via `next/font/google`         |
| Linting    | ESLint (`eslint-config-next`)                   |

## Project structure

```
├── pages/                  # Routes (Pages Router)
│   ├── index.js            # Home
│   ├── about.js  blogs.js  gallery.js  contact.js  search.js  404.js
│   ├── blog/[slug].js      # Journal post
│   └── treks/[slug].js     # Trek detail
├── blogs/*.mdx             # Blog posts (frontmatter + body)
├── treks/*.mdx             # Trek itineraries (frontmatter + body)
├── about.mdx               # About page body
├── components/             # Navbar, Footer, TrekCard, BlogCard, Slideshow,
│                           # SearchOverlay, Lightbox pieces, Reveal, Seo, …
├── data/
│   ├── site.json           # Name, bio, contact, socials, stats, services
│   ├── sliderImages.json   # Home hero slides
│   └── gallery.json        # Gallery photos
├── lib/
│   ├── content.js          # MDX loading helpers (getAll/getBySlug)
│   └── utils.js            # absoluteUrl(), cn(), formatting
├── scripts/
│   ├── generateSearchIndex.js  # → data/searchIndex.json
│   └── generateSitemap.js      # → public/sitemap.xml
├── styles/globals.css      # Tailwind v4 @theme design tokens
├── public/                 # Images, icon.svg, .nojekyll, robots.txt
└── next.config.mjs         # MDX, static export, page extensions
```

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

`predev`/`prebuild` hooks regenerate `data/searchIndex.json` and
`public/sitemap.xml` automatically.

Other scripts:

```bash
npm run build              # static export → out/  (see Deployment)
npm run lint               # ESLint
npm run generate-search-index
npm run generate-sitemap
```

## Content authoring

### Treks & blog posts

Add an `.mdx` file to `treks/` or `blogs/` — the filename becomes the URL slug.
Frontmatter drives the listing pages:

```mdx
---
title: "Everest Base Camp Trek"
date: "2025-01-10"
thumbnail: "/images/treks/everest.jpg"
excerpt: "Follow the Dudh Koshi to Everest Base Camp via Namche and Kala Patthar."
region: "Everest"
difficulty: "Challenging"
duration: "14 days"
maxAltitude: "5,545 m"
bestSeason: "Mar–May & Oct–Nov"
distance: "130 km"
highlights:
  - "Sunrise from Kala Patthar with Everest at your feet"
  - "Tengboche Monastery, framed by Ama Dablam"
---

## Overview

Body content here… headings, lists, tables (GFM), images and links all work.
```

Listing pages, the search index and the sitemap pick new files up on the next
build — no other registration needed.

Blog posts use the same pattern with their own fields:

```mdx
---
title: "Exploring the Beauty of Pokhara"
date: "2025-07-04"
excerpt: "Phewa Lake, Sarangkot sunrise, and the Annapurnas reflected in still water."
thumbnail: "/images/pokhara.jpg"
category: "Nature"
---

Post body…
```

### Site settings

`data/site.json` holds the name, tagline, contact details, social links, stats
and service cards. `data/sliderImages.json` and `data/gallery.json` control the
home slideshow and gallery.

### Images

Drop files in `public/images/` and reference them root-absolute
(`/images/…`). **Filenames must be lowercase** — Windows is case-insensitive but
the static host is not, and a mismatched case silently 404s in production.

## Environment variables

| Variable                | Purpose                                    | Default                            |
| ----------------------- | ------------------------------------------ | ---------------------------------- |
| `NEXT_PUBLIC_SITE_URL`  | Absolute origin for canonicals/OG/sitemap  | `https://shinmen369.github.io`     |

## Deployment

The repo carries **two deployment modes** on two branches:

### 1. `main` — static export → GitHub Pages (current, live)

`next.config.mjs` sets `output: "export"`, so `npm run build` emits a fully
static site into `out/`. On every push to `main`, the GitHub Actions workflow
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs
`npm ci && npm run build` and publishes `out/` to Pages
(**Settings → Pages → Source: GitHub Actions**).

- Site: `https://shinmen369.github.io`
- `public/.nojekyll` keeps GitHub's Jekyll pipeline from touching `_next/`
- `images.unoptimized: true` — no server-side image optimizer on static hosts
  (images are still lazy-loaded and sized correctly)
- Redirects are **not** supported in static export (404s instead)

### 2. `server-rendered` branch → any Node host (backup / future use)

Snapshot of the app **before** the static conversion. Includes the server-only
features dropped from `main`:

- `redirects()` for legacy URLs (`/travels/*`, `/travel/*`, `/blog1..blog10`)
- Server-side image optimization
- `npm start` (`next start`)

```bash
git checkout server-rendered
npm install
npm run build && npm start   # or deploy to Vercel / Netlify / a VPS
```

Set `NEXT_PUBLIC_SITE_URL` to your production domain on that branch so
canonicals and the sitemap point at the right origin.

## Verification checklist

- `npm run build` — 25 static pages, no lint errors
- Mobile QA at 390 px: no horizontal overflow on any route
- Live sweep: zero console errors, all images load, custom 404 works
- Image filename case verified exact for every tracked asset
