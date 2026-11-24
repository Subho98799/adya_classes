# Adya Classes — design record

## Concept card

```
Idea:        The site is a marked exam sheet. Cool paper, black ink, one red pen,
             one highlighter. Every section is an annotation on the same page.
Metaphor:    The moment a corrected paper comes back and the student finally sees
             where the marks were lost.
Signature:   The doubt desk: the visitor types the thing they are stuck on and the
             page names the mentor who explains that exact thing, live.
Emotion:     Relief, not hype. "Someone actually looked at my paper."
Motion verb: mark and settle. The page is written on, then comes to rest.
```

### Why this concept

The old build read as generic AI output: warm cream, terracotta, a centred hero, a
static underline, and three equal cards. The subject's own material is stronger. A
tuition centre lives on marked paper, margins, ticks and corrections. That gives the
page a real texture, a reason for red, and a way to make every section feel authored
rather than assembled.

The doubt desk turns the metaphor into the product: instead of a lead form, the first
interaction is the visitor's actual problem. It matches on subject keywords, shows a
specific mentor with a reason, and carries that choice into the booking sheet.

### Genericness test

What a generic model would produce for this brief: cream + serif + terracotta, centred
hero, decorative underline, three tutor cards with circular photos, icon-in-a-circle
trust points, and a pale quotation mark. What ships instead:

- Cool paper and true black ink, with one signal red and one highlighter yellow.
- A poster hero with authored line breaks: "The chapter / finally / clicks."
- The pen circle and highlighter swipe are part of the hero artwork and are drawn in.
- Tutors are a filterable index with expandable rows, not cards.
- Stories are one large quote with a ledger-style result, not a testimonial grid.
- Parents is a forest-green docket with numbered rows and a rotating stamp.
- The booking form is a paper request sheet with a "RECEIVED" stamp on submit.

## Art direction

```text
Paper        #F5F6F2  cool exam paper
Paper 2      #EBEDE6  recessed band (method, booking)
Card         #FCFCF8  sheet surface
Ink          #101110  near-black, body and rules
Ink 2        #33362F  secondary body
Muted        #5F635A  captions, metadata
Line         #D6D9CF  hairline
Line strong  #B6BBAC  stronger rule, empty states
Pen          #E23A16  signal red: marks, circles, errors, progress
Pen deep     #B02A0C  small red labels, 6.1:1 on paper
Highlighter  #DDF247  hero swipe, selected chips, stamps
Forest       #0D3A2C  parents section
Forest muted #A9C6B7  body copy on forest
Night        #0B0C0B  full-screen menu, footer
Paper dark   #F2F3EC  text on dark
```

**Contrast decision.** The pen red is ~4.0:1 on paper, so it is used for 2px rules,
circles, arrows, large display numerals and marks, not for small body copy. Small red
labels use `--pen-deep` (~6.1:1). Muted text is 5.3:1 on paper. On forest, body copy
uses `--forest-muted`, not the highlighter.

**Type.** Fraunces (display, 500, italic emphasis), Plus Jakarta Sans (body and forms),
JetBrains Mono (eyebrows, labels, data, stamps). The hero is
`clamp(3.3rem, 1.1rem + 8.4vw, 8.2rem)` at 0.86 leading, `-0.045em`; section heads
`clamp(2.3rem, 1.1rem + 4.5vw, 4.9rem)`; body 16–18px at 1.6; mono labels 9–11px with
wide tracking. Headlines balance; paragraphs pretty-wrap.

**Grid.** 12 columns, max 1560px, gutter `clamp(1.15rem, 0.5rem + 3.4vw, 4rem)`,
section padding `clamp(4rem, 2.4rem + 5.4vw, 8.5rem)`. Hero 7/5; doubt 5/7; method is a
three-step rail with a drawn rule; tutors are a full-width index; parents 6/6; stories
8/4 with a ledger column; booking 4/8 with a sticky intro. Asymmetry comes from spans,
not stray offsets.

**Shape.** Square corners everywhere; no pills and no soft cards. Circles are reserved
for the pen stroke, the arrow button, stamp marks and grid dots. Shadows are offset
paper: flat blocks a few pixels to the right and down, never blurred. One photograph
(the marked chemistry notebook in the hero), used as evidence rather than decoration.

**Motion language.** `mark and settle`:

- Hero: masked lines rise, the highlighter swipes across "finally", the red pen draws
  the circle around "clicks.", the tape and stamp land last (~1.9s total).
- Scroll: reveals at 90% viewport, a horizontal rule draws across the method section,
  counters run once. The city ticker is a CSS marquee: it loops without JavaScript,
  pauses on hover, and is the page's idle motion.
- Chrome: scroll progress bar, header steps aside on the way down and returns on the
  way up, parent stamp rotates slowly, tutor rows expand with a grid-row transition,
  story changes slide out and in along the direction of travel (swipe on touch), the
  form's Received stamp lands on success.
- Input: the doubt desk matches on every keystroke; tutor filters reset the open row.

**Reduced motion.** `prefers-reduced-motion: reduce` skips Lenis and every GSAP
entrance/scroll state, leaves all content visible, sets counters to their final values,
and holds the ticker and stamp still. Native scrolling and focus outlines remain.

## Section rhythm

```text
HEADER      sticky paper bar, wordmark, index nav, WhatsApp, demo button,
            progress hairline; full-screen night menu on phones and tablets
HERO        poster split: authored headline left, marked notebook right,
            highlighter + pen circle, trust line, hero caption
TICKER      black band of localities and claims; the page's idle motion
DOUBT DESK  type a doubt, live mentor match, one-click demo request
METHOD      sand band, three-step rail with a drawn rule
TUTORS      filter by city and subject, expandable mentor index
PARENTS     forest docket, numbered checks, rotating 48-hour stamp
STORIES     one quote + result ledger, tabs, prev/next, counters
BOOK        request sheet with grouped fields, ticks and a stamp on submit
FAQ         sticky heading, hairline accordion
FOOTER      giant wordmark, city list, index, contact
```

## QA record

- `tsc --noEmit`, ESLint and a clean `next build` pass.
- Desktop (1440×900) and mobile (390×844) full-page and section screenshots reviewed.
- Doubt desk: "electrostatics" matches Rohan Verma; CTA prefills the tutor and lands on
  the form. Tutor row expands when the + itself is clicked, and closes on a second
  click. Empty form submit focuses the first invalid field; a full submit produces the
  confirmation, Received stamp and correct WhatsApp message.
- Stories: next, previous, tabs, a left swipe and the left/right arrow keys all change
  the quote and counter; the sidebar resets to x=0 after a slide. The stage is focusable
  and labelled as a carousel for keyboard users.
- Ticker: CSS `ticker-scroll` runs at 26s, moves with JavaScript disabled, and is
  disabled under reduced motion. Carousel buttons still change stories under reduced
  motion, without the slide.
- Dev preview: Next 16 blocks dev resources from unlisted origins, and Turbopack will
  not hydrate without its HMR socket. `allowedDevOrigins` in `next.config.ts` lists
  `localhost`, `127.0.0.1` and the current LAN address (`10.100.108.208`). If the LAN IP
  changes, add it there or the preview renders but every control stays dead.
- Menu opens, traps focus, closes on Escape and on navigation, and restores body scroll.
- Skip link appears on focus. No console or page errors in the tested flows.
- Reduced-motion page renders fully with no transforms, no ticker and final counters.
- Local mobile-emulation LCP measured at ~260 ms against the production build. This is a
  local lab number, not a field measurement.

## Known placeholders

- WhatsApp `+91 90000 00000`, email `hello@adyaclasses.in`
- Tutor names, degrees, quotes and localities (fictional demo set)
- Stories and score jumps (fictional)
- Metrics: 420+ families, 4.9/5, eight cities listed against seven in one stat
- Site URL `https://adyaclasses.in`
- Aadhaar / address verification wording: confirm with the centre before publishing
