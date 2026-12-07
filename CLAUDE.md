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
- Content: never invent metrics, research, testimonials or clients. Missing content uses visible `[bracketed]` placeholders; concept projects are labelled as concepts. About has no bio text by Denzel's choice; don't add one or a placeholder for it.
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
- GSAP is used via `useGSAP` + `gsap.matchMedia()`; desktop scroll sequences are gated on `(min-width: 1024px) and (prefers-reduced-motion: no-preference)`. Work is a pinned horizontal track (`containerAnimation` for per-card effects); Process pins and steps through its art.
- Motion (`motion/react`) handles element-level effects such as `Reveal.tsx` (lighter, no blur, on coarse pointers).
- `AnimPause.tsx` adds `.anim-off` to any `[data-anim]` element that is off screen, pausing its CSS loops. Mark new looping artwork with `data-anim`.
- Every animation needs a `prefers-reduced-motion` fallback (CSS `@media` blocks or `useReducedMotion`).

## Deployment

Cloudflare Workers Builds deploys from a git branch on push; `wrangler.jsonc` serves `./out` with the 404 page. Ask Denzel before pushing to the deploy branch or running `wrangler deploy`.
