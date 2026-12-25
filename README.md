# Adya Classes

Marketing website for Adya Classes — home tuition and live online classes for Classes 1st to 12th in Sindri, Dhanbad and nearby Jharkhand.

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19
- Hand-authored CSS in `src/app/globals.css` (Tailwind CSS 4 is imported and used as the Turbopack CSS pipeline)
- `next/font`: Bricolage Grotesque (display), DM Sans (body), JetBrains Mono (labels)
- `hls.js` (loaded only after a gallery reel is tapped) for chunked HLS playback of the Instagram reels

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
src/components/     Header, Hero, Ticker, DoubtDesk, Method, Classroom, Tutors,
                    Stories, QueryForm, Faq, Footer, Motion, Logo, icons
src/data/site.ts    all copy, teachers, stories, FAQs and contact details
public/             logo, OG image and gallery media
public/gallery/     real photos and face-cam reels from @adya.classes
```

## Gallery reels

Reels live under `public/gallery/reels/<slug>/` as HLS playlists (`index.m3u8`) with 6-second MPEG-TS segments and a WebP poster. Nothing is downloaded until a visitor taps a reel; playback then fetches only the next few seconds as needed and pauses when the card scrolls out of view.

## Deployment

Fully static output on Vercel's free tier — no environment variables, API keys or server runtime needed. Gallery media is served locally with long-lived immutable caching. Build command `npm run build`, output handled by Next.js.
