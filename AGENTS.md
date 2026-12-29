# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Project Overview

Personal portfolio with a terminal aesthetic. Content is in Russian. Single-page scrollable layout: Hero (name, role, bio, contacts) → Awards (certificates open in a lightbox) → Skills (three plain grouped rows) → Projects (reading column + index rail) → footer with contacts.

House rule: **no decoration for decoration's sake**. Flat surfaces, one accent (`--accent`) reserved for links/focus/active state, no glyph set (no `//`, `❯`, badges, chrome bars), no autoplaying motion. If a change adds a new visual device, justify it in `DESIGN_REVIEW.md` instead of shipping it.

Design rules live in `DESIGN_REVIEW.md` — read it before changing anything visual.

## Commands

- `npm run dev` - Vite dev server on `0.0.0.0:5173` (served from `/`, so preview proxies work)
- `npm run build` - TypeScript check + production build to `dist/`
- `npm run lint` - ESLint
- `npm test` - Vitest (jsdom); `npm run coverage`
- `npm run preview` - serve the production build

## Architecture

**Stack**: React 19 + TypeScript (ES2023) + Vite 8, plain CSS with custom properties.

**Key patterns**:
- No routing — one scrollable page; section anchors (`#about`, `#awards`, `#skills`, `#projects`, project ids) are the navigation. The app reads `location.hash` on mount so deep links work.
- Static data in `src/data/` (`projects.ts`, `awards.ts`, `skills.ts`) — no API calls, no backend.
- State: React Context for the lightbox (`LightboxContext.tsx`, holds a gallery + index for ‹ › paging), component-local state elsewhere.
- Motion: CSS transitions + IntersectionObserver reveals (`RevealSection`). Every animation is disabled by the global `prefers-reduced-motion` guard; JS smooth-scroll goes through `src/utils/motion.ts`.

**Styling**: all tokens (colors, type scale 13→28px, spacing, `--tap: 44px`, `--measure: 68ch`) are declared once in `src/styles/variables.css`. Components must use tokens — raw hex/rgba outside `variables.css` is a bug. Contrast pairs were verified (WCAG AA): don't add new text colors without checking.

**Assets**: `src/utils/resolveAsset.ts` resolves paths against Vite's `BASE_URL` (`/about-me/` in prod, `/` in dev). Public files live in `public/assets/`.
- Animated demo webp files are large; each has a `*-poster.webp` first frame that renders inline (`poster` in `projects.ts`), the animation loads only when the lightbox opens. Never autoplay them inline.
- Every project image declares `width`/`height` — keep them accurate, they prevent CLS.

**Deployment**: GitHub Pages via `.github/workflows/deploy.yml` on push to `main`.

## File Organization

```
src/
  components/   # All React components (no co-located styles)
  data/         # Static content definitions
  styles/       # variables.css, layout.css, styles/components/*
  utils/        # resolveAsset.ts, motion.ts
public/
  assets/       # Images, icons, og.png, ASCII diagram .txt files
```

## Commits

Use conventional commits format, keep messages short:

```
<type>(<scope>): <description>
```

Types: `feat`, `fix`, `refactor`, `style`, `chore`, `docs`, `ci`

Examples:
- `feat(hero): add terminal window chrome`
- `fix(assets): resolve paths relative to BASE_URL`
- `ci(deploy): add GitHub Pages workflow`

## Skills

`.claude/skills/` holds vendored agent skills (see `.claude/skills/README.md`).

**`ui-ux-pro-max`** — use it whenever a task changes how the site looks, feels, moves, or is interacted with: new sections, color/typography/spacing decisions, layout, animation, accessibility, chart styling, UI review. Skip it for pure logic, build, or CI work.

```bash
cd .claude/skills/ui-ux-pro-max
python3 scripts/search.py "<query>" --domain ux          # ux|style|color|typography|chart|landing|product|icons|gsap|react
python3 scripts/search.py "<query>" --stack react         # stack: react (this repo)
python3 scripts/search.py "<product> <keywords>" --design-system
```

Query with one dominant intent and 2–5 terms; read `SKILL.md` for the full workflow and `references/quick-reference.md` for every UX rule. Results are recommendations — they never override the terminal aesthetic, the token system, and the 4.5:1 contrast floor this site is built around.
