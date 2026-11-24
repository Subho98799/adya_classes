# Adya Classes

Marketing site for Adya Classes, a 1-on-1 home tuition service across Jharkhand.
The design is built around a marked answer sheet: warm paper, ruled margins and a
terracotta pen mark. See [DESIGN.md](./DESIGN.md) for the concept, art direction and
the decisions taken during QA.

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS 4 imported in `src/app/globals.css`, with the page itself written as
  hand-authored CSS against design tokens
- `next/font` for Fraunces, Plus Jakarta Sans and JetBrains Mono

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm start       # serve the production build
npm run lint    # eslint
npx tsc --noEmit
```

## Structure

```text
src/app/            layout, page, 404, robots, sitemap, fonts, global styles
src/components/     Header, Hero, QueryForm, Tutors, Stories, Faq, Footer, icons
src/data/site.ts    all copy, tutors, stories, FAQs and contact details
public/             hero photo, OG card
art/                source SVG for the hero answer sheet
.candidates/        scratch scripts used to raster the artwork and take previews
```

The hero image is generated from `art/hero-desk.svg`. Re-raster it with:

```bash
node .candidates/raster.mjs
```

This writes a 1400x1750 `public/hero-desk.webp` with the artwork filling the canvas.

## Content to replace before publishing

The copy ships with a fictional demo set. Replace the placeholders listed at the end
of [DESIGN.md](./DESIGN.md): WhatsApp number, email, tutor names and quotes,
testimonials, metrics and the site URL in `src/data/site.ts`.
