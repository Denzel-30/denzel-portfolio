# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

Denzel's UX/product designer portfolio: a single-page Next.js 16 site exported as static HTML and served from Cloudflare Workers static assets.

## Commands

```bash
npm run dev          # local dev server, http://localhost:3000
npm run build        # static export to ./out (output: "export", trailingSlash: true)
npm run lint         # ESLint flat config (next core-web-vitals + typescript)
npx tsc --noEmit     # type check
npm run preview      # serve ./out locally (closest to production)
npx wrangler deploy  # upload ./out to Cloudflare (npm run deploy = build + deploy)
```

There is no test suite. Verify changes by building and screenshotting the page with Playwright at phone and desktop widths, including `prefers-reduced-motion: reduce`.

Asset scripts (sharp, run from the repo root):
- `node scripts/hero-images.mjs <src>` → `public/images/hero/bust-{640,960,1440,2000}.{avif,webp,jpg}`
- `node scripts/about-photo.mjs <src>` → `public/images/about/denzel-{640,1080}.webp`
- `node scripts/favicon.mjs <rounded.svg> <square.svg>` → `src/app/favicon.ico`, `src/app/apple-icon.png` (`src/app/icon.svg` is served as is). The chosen mark is a dark capital D cut from an ember gradient tile; avoid a lowercase "d." (reads as another brand's logo).

## Hard constraints

- Static only: no backend, API routes, server actions, database or CMS. Anything that needs a server breaks `output: "export"`. Images are unoptimized (`next/image` does no resizing), so ship pre-sized assets.
- Free only: ask before adding any dependency or service with a paid tier.
- Content: never invent metrics, research, testimonials or clients. Missing content uses visible `[bracketed]` placeholders; the only ones left are the `[Project A]`/`[Project B]` cards, which Denzel chose to keep until real projects exist. About has no bio text by Denzel's choice; don't add one or a placeholder for it.
- Wayfare (the one real case study): Denzel asked that it never be called a concept or "concept project", and that no copy counts its screens or steps ("three screens", "Step 1 of 3", "nine artboards"), so it doesn't read as a small project. Low-fi alternatives are "directions". Per Denzel (Dec 2026), Wayfare copy reads as a real project: don't add "self-initiated", "fictional", "never shipped", "reconstruction" or "no data" disclaimers, and keep every text block to 1-2 short sentences. Still no invented metrics: only design facts (five fields to book, unchanged total); no field counts for the old flow. Year is 2025.
- No class or id names starting with `ad-`/`ad_` or containing `banner`, `sponsor`, `promo`: ad blockers (EasyList) hide them. The How I adapt icons were renamed from `ad-*` to `gly-*` for this reason.
- SVG gradients on perfectly horizontal or vertical lines need `gradientUnits="userSpaceOnUse"`; the default bounding-box units have zero height/width and render nothing (seen on the How I use AI "Final call" connector).

## Architecture

- `src/app/page.tsx` composes the one page from section components in order: Hero, Work, Process ("How I design"), Adapt ("How I adapt"), AiUse ("How I use AI"), About, Contact. Each lives in `src/components/<section>/`.
- `src/app/layout.tsx` mounts global client singletons: `SmoothScroll`, `Starfield`, `AnimPause`, plus fonts (Manrope, Fraunces italic via `next/font`), metadata and OG tags.
- Copy and data live in `src/content/*.ts` (projects, process steps, adapt rows, AI tabs, about/links), not in components. Case studies are currently rendered from `projects.ts` in a side panel (`work/CasePanel.tsx`); `src/content/case-studies/` is reserved for future MDX.
- Styling: Tailwind v4 with no config file. Design tokens (colors, type scale, `3xl`/`4xl` breakpoints at 1800/2300px) are in `src/app/globals.css` under `@theme`; Tailwind is wired through `@tailwindcss/turbopack` in `next.config.ts`. Bespoke animation CSS also lives in `globals.css`. Ember gradient (`#ff6a1a → #ff3d7f`) with white text (`--color-on-ember`).

### Scroll and motion system

These pieces depend on each other; change one with the others in mind.

- `SmoothScroll.tsx` runs Lenis (exposed as `window.__lenis`), drives `ScrollTrigger.update`, and "settles" the page when the wheel stops: onto section tops, onto snap points registered by pinned sections, or centring non-pinned sections below the 88px nav. Off on touch-only devices and with reduced motion.
- `src/lib/snap.ts` is the registry: pinned sequences call `registerSnap(key, fn)` to add their step positions. Do not use ScrollTrigger's own `snap` (it fights Lenis).
- GSAP is used via `useGSAP` + `gsap.matchMedia()`; desktop scroll sequences are gated on `(min-width: 1024px) and (prefers-reduced-motion: no-preference)`. Process pins and steps through its art.
- Motion (`motion/react`) handles element-level effects such as `Reveal.tsx` (lighter, no blur, on coarse pointers).
- `AnimPause.tsx` adds `.anim-off` to any `[data-anim]` element that is off screen, pausing its CSS loops. Mark new looping artwork with `data-anim`.
- Every animation needs a `prefers-reduced-motion` fallback (CSS `@media` blocks or `useReducedMotion`).
- Work is an accordion, one project open at a time (`work/WorkCard.tsx`: `WorkPanel` desktop, `WorkRow` below lg). Desktop pins and scroll steps the open panel (snap points per step); a click jumps to a panel, clicking the open one opens the case study. Only `flex-grow` (100 vs 0, so grows never sum below 1 mid-transition), the track's `margin-left` (same clock as `flex-grow`; a transform drifts from it under load) and grid rows animate; the cover and open-state text are sized to `--open-w` (container units) so nothing reflows inside a panel. Desktop shows at most 4 panels (`V` in `Work.tsx`); with more, the track slides by whole panels to keep the open one and its neighbours (or the focused one) in view, so clicking the last visible panel reveals the next, and the pin length is capped at ~3.3 screens.

### Wayfare case study

- Assets in `public/images/work/wayfare/`: `cover.webp` (1600x1000), `before-{1,2}.png`, `after-{1,2,3}.png` (780x1688, blue redesign), `concepts.png` (low-fi sheet, heading "Three directions..."), `hifi.png` (design system sheet titled "Design System"), `icons/c-*.svg` (card, PayPal, Apple Pay, iDEAL logos from SVG Repo).
- The After row starts with a live prototype, then the static screens. `ScreenRow` renders it when a row has `prototype: { id: "wayfare", ... }`, lazy-loaded with `next/dynamic` (`ssr: false`).
- `work/wayfare/WayfarePrototype.tsx` plays the three screens in a loop with a tap on each call to action. Motion drives step changes and the tap; the screens' own CSS keyframes run inside. Per Denzel: autoplay and loop always, no Pause/Play or step buttons (the static screens are the still reference). With reduced motion it still loops, as a plain crossfade with no slide, tap or keyframes. It rests while off screen (`useInView`). Geist is loaded there via `next/font` with `preload: false`.
- `work/wayfare/screens.ts` (markup) and `wayfare-proto.css` were generated from the Claude Design canvas artboards After 1-3 (https://claude.ai/artifact/35u47ALu8chb5Kg4igRKP2). Every class is prefixed `wf-` and all CSS is scoped under `.wfp`, keyframes `wfp-*`: unprefixed names collided with Tailwind utilities (a `.ring` class drew a box-shadow square). Keep the prefix on any edit; ids and `for` attributes are stripped and the stage is `inert`.
- Case study has no outbound links now; the canvas and design system appear as the single `hifi.png` figure in Key decisions.
- Footer is just the copyright on the left and Back to top on the right (no Manila clock).

### Meets Matcha case study

- Screens in `public/images/work/meetsmatcha/` were captured from the running site at 390px and 1280px with sample orders, inquiries and matcha-list entries, then converted to webp (780px phone, 1600px desktop).
- The Order ahead row leads with a coded prototype, as Wayfare and Truline do: `work/meetsmatcha/screens.ts` (markup) and `mm-proto.css`, authored from the live screens with colours from meetsmatcha `tokens.css` and the `#EDAF50` yellow from its `site.css`. Classes are prefixed `mm-`, CSS is scoped under `.mmp`, keyframes `mmp-*`; keep the prefix on any edit. `MeetsMatchaPrototype.tsx` plays the six screens (home, menu, cart, pickup details, pay, confirmed) in a loop with a tap on the first five calls to action, rests off screen, and crossfades with no slide, tap or scroll under reduced motion. The home screen is a full landing page that scrolls itself: one CSS animation on `.mm-scroll`, with `--sy` the distance, `--sd` the duration and `--sdelay` the rest before it starts. `--sy` must equal 844 minus the content height, or the scroll overshoots into blank page; measure it in the browser after changing that screen, and move the step's `TAP` with it. Assets in `public/images/work/meetsmatcha/proto/`; the payment QR there is a drawn pattern, decorative only.
- The home screen is the whole landing page, authored against the live site measured at 390px: hero 743, marquee 80, and each section's own height, colour and type scale, with the real copy (the headline is `tagline` from site.json, “More than a drink. It’s a pause.” — not the `index.html` placeholder, which is what shows before the JSON loads). It carries the site's own motion: the hero photo settles from a 1.16 zoom and drifts, the title's words rise from their masks, lead, buttons and the glass product card follow, the marquee loops, the manifesto's words light up, the stats roll, and every section rises as it arrives. The page scrolls itself in one continuous sweep: `mmp-scroll` eases up to speed over its first 8%, holds it, then eases to a stop on the footer, each ramp carrying 229px. Change that page and three numbers must be redone together: the final `translateY`, which is 844 minus the content height; every reveal's delay, solved from the curve for the moment its section's top crosses 90% of 844; and `HOLD[0]` with the home step's `TAP`, measured in the browser.

### SameStack case study

- The prototype is the real site, not a rebuild: `public/demos/samestack/` is a copy of `dist/` from the samestack repo, shown in an iframe at 390x844. `work/samestack/SameStackPrototype.tsx` only scrolls, taps and reloads it to loop; stops are found by selector (`STOPS`), so check those if the site's markup changes. It rests off screen, and under reduced motion cuts between stops with a fade.
- The copy differs from `dist/` in five ways; redo them when copying again: `glide` and `feathers` are webp, `robots` is noindex, the og/twitter tags are removed, the scrollbar is hidden, and `resetDemos()` in `app.js` clears `#p1 .wait` instead of `.wait` (which broke the approval panel's labels).
- Screens in `public/images/work/samestack/` were captured from that copy at 390x844 and 1440x900. Names and figures in the demos are sample data. `services-first-version.webp` is the dropped three-layer services section.

### Coffee Run case study

- The game is Denzel's, live at https://coffeerungame.pages.dev (repo `Denzel-30/Coffee-run`, all in `public/index.html`). Every screen in `public/images/work/coffeerun/` is the real game drawn by the scripts in `films/coffee-run/`; progress and scores are sample data.
- Show only the Macchiato, which is his own model. Other cars in the game carry restricted licences (Black Coffee is CC BY-NC, Ristretto is personal use only).
- Earlier iterations come from two of his artifacts: `early-car.webp` from "Porsche 911 Turbo S, new design for review" and `early-street.webp` (levels 0, 2 and 6) from "Six Prompts Later". `films/coffee-run/scene.cjs` draws both.
- `caseStudy[].video` renders `work/CaseVideo.tsx`: a video with sound and the browser's controls, never autoplayed. It is fetched on screen and played from a blob for the same Safari reason as `CoverFilm`.

### Cover films

- `project.film` lays a silent looping MP4 over the case panel's cover (`work/CoverFilm.tsx`). The cover image stays underneath: it is the still for reduced motion and while the film loads.
- `project.cardFilm` is a 960px copy (under 1 MB) for the open Works card. Only the open card on screen plays, it rests while a case study is open, and nothing downloads before it is needed. `CoverFilm` fetches the file and plays it from a blob, because iOS Safari needs byte ranges and Cloudflare static assets answer them with a plain 200; don't put the MP4 path straight on the `<video>`. On desktop, film cards put their labels on dark chips because the films are pale.
- Sources are HyperFrames compositions in `films/<project>/` (1600x1000, 60 fps, GSAP on one paused timeline). `films/<project>/render.sh` collects assets from `public/`, renders (about 3 minutes for SameStack), then `grade.sh` grades and writes `public/images/work/<project>/film.mp4`. HyperFrames runs through `npx`, so it is not a dependency.
- Look, per Denzel: an Apple event film on a pale studio ground (SameStack `#f5f5f7`, Meets Matcha cream `#fefaf2`): soft shadows, black type, short lines, colour only from the product. Films tell one story from start to end, bring every piece back for a recap, and close on the logo. He turned down a dark cut, a fast hard-cut one, a phone scrolling the site, and more than one bird logo in the ending.
- Films show the real product: SameStack's messages, tasks, workflow and approval, and its icons, come from `public/demos/samestack/`. Meets Matcha's bowl is the live site's own loader (`loader()` in its `app.js`, moves from `loader-motion.js`) with the classes renamed `b-*`; its drinks are cut from `desktop-home-menu.webp` by pixel position in `prepare.sh`, and the chat messages are sample text.
- Films start and end on the plain ground so the loop has no seam. Denzel approves each project's film before the next one starts; SameStack's is approved.

## Deployment

Cloudflare Workers Builds deploys from the `claude/project-thread-429are` branch on push (live at https://denzelescoto.site); `wrangler.jsonc` serves `./out` with the 404 page. Ask Denzel before pushing to the deploy branch or running `wrangler deploy`.

Workflow that has worked: commit on a feature branch, push, open a PR into `claude/project-thread-429are` (from Claude Code use `gh api repos/Denzel-30/denzel-portfolio/pulls`, GraphQL is blocked), then merge with `gh api -X PUT .../pulls/<n>/merge -f merge_method=squash` only after Denzel says "merge" for that PR. The deploy shows as the `Workers Builds: denzel-portfolio` check run on the merge commit and takes about a minute.
