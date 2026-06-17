# Axiler Web — Next.js

Next.js conversion of the Axiler / Athena static HTML marketing site. The original design, styles, and page content are preserved.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

| Route | Original file |
|-------|---------------|
| `/` | `index.html` |
| `/feature` | `feature.html` |
| `/pricing` | `pricing.html` |
| `/about-us` | `about-us.html` |
| `/blog` | `blog.html` |
| `/blog/detail` | `detail_blog.html` |
| `/contact` | `contact.html` |
| `/privacy-policy` | `privacy-policy.html` |
| `/terms-condition` | `terms-condition.html` |
| `/refund-policy` | `refund-policy.html` |

## Project structure

- `src/app/` — Next.js App Router pages
- `src/components/` — Shared Nav, Footer, layout shell, client effects
- `src/content/` — Page HTML content (generated from original HTML)
- `public/images/` — Static assets
- `convert-to-nextjs.py` — Re-run to regenerate content from parent HTML files

## Re-syncing from HTML

If you edit the original HTML files in the parent folder:

```bash
cd ..
python3 convert-to-nextjs.py
```

This updates `src/content/*.ts` and `src/app/globals.css`.

## Scripts

- `npm run dev` — Development server
- `npm run build` — Production build
- `npm run start` — Start production server
