# Chambers of Animesh Rastogi

Multipage website built with Vite, GSAP, Lenis and three.js.

## Run it

```bash
npm install
npm run dev       # http://localhost:5175
npm run build     # production build in dist/
npm run preview   # serve dist/ on http://localhost:4175
```

`npm run dev` and `npm run build` first run `npm run pages`, which generates every HTML page.

## Where things live

| What | Where |
| --- | --- |
| All copy (practice areas, FAQs, forums, values, knowledge series) | `src/content.mjs` |
| Insight articles | `BLOG/*.md` (one file per article; order, tags and image in `blogMeta` in `src/content.mjs`) |
| Page templates | `scripts/build-pages.mjs` |
| Styles | `src/style.css` |
| Animation | `src/main.js` and `src/particles.js` (hero) |
| Logo marks and lettering | `src/marks.js`, generated from `LOGO/ANIMESH RASTOGI.pdf` by `python -I scripts/extract-logo.py` |
| Images | `public/images/*.webp` |

Brand colours and fonts come from `brand-template.css` (the client's brand configuration): deep green `#224b46`, ink `#172c29`, stone `#d6d2c7`, paper `#eceae3`, with General Sans and Recia from Fontshare. Bronze `#a88a63` comes from the identity proposal.

## Adding photos

Photos are shown in a green duotone. To add one:

```bash
python -I scripts/duotone.py "PHOTOS/portrait.jpg" portrait 1600
```

This writes `public/images/portrait.webp`. The founder portrait slots on the home and About pages currently show the AR monogram until a portrait is supplied.

## Motion

- **Loader:** the AR mark morphs through all three identity directions (serif, striped, peak) while the counter runs. It plays once per visit.
- **Page transition:** a green arrowhead, the peak of the mark, rises through the screen.
- **Hero:** about 7,000 particles gather into the peak mark, move away from the pointer, and fall into a ledger grid on scroll.
- **Home sections:**
  - The statement is "redacted", and the bars lift as you scroll.
  - The values marquee speeds up with your scrolling.
  - The practice panels expand on hover.
  - Forum rows rule themselves in, and the counters roll like an odometer.
  - The six advantages turn on a 3D drum.
  - The purpose lines come into focus one at a time.
- **Insights and series lists:** an image follows the cursor.
- **Series pages:** the introduction slides are pinned and scroll sideways.
- **Footer:** the letters of "Let's talk" rise towards the cursor.

## Knowledge series

The series introductions come from `Content/introduction to series .docx`. The document offers several versions of each introduction; the site uses one per series, recorded as `option` in `src/content.mjs`:

| Series | Version used |
| --- | --- |
| Drafting Essentials | Option 2 |
| Courtroom Practice | Option 1 |
| Judicial Insights | Option 4 |
| Appellate & Trial Advocacy | Option 2 |
| Civil & Criminal Litigation | Option 2 |

The "What the series covers" list comes from the same series' slide 4. For Judicial Insights, Appellate & Trial Advocacy and Civil & Criminal Litigation, the chosen version has no bullet list on slide 4, so the list comes from another version of the same series.

## Open items for the client

- Phone, email, chambers address and a form endpoint (`site` in `src/content.mjs`). Empty values are hidden. Until an endpoint is set, the contact form shows a message instead of sending.
- Founder portrait and other photographs.
- Name to use. The identity proposal says "Chambers of Animesh Rastogi"; the old template said "Rastogi & Associates".
- Which logo direction is final. The site uses the peak mark as the main logo and morphs through all three.
- Claims taken from the template to confirm: "15+ years of combined experience". The ten practice areas come from the Diligent Lawyers site at the client's request; chartered-accountant and financial-advisory services were removed (2026-12-08).
- The three cheque-bounce articles were written from their outlines in the template. Check the case citations before publishing.
