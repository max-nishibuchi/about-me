# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project Overview

A personal professional portfolio site for Max Nishibuchi — a researcher/engineer
in **deep learning for chemistry, materials science, and HPC** — built to support a
job search. The signature feature is an **animated, scroll-driven vertical timeline**
that tells the story of his research and career chronologically.

The owner is **not a web developer and does not want to learn** — Claude Code does
the implementation; the owner reviews the result visually. Favor clean, idiomatic,
well-structured code and a polished **modern tech / dark** aesthetic.

See `PROJECT_PLAN.md` for goals, roadmap, and design decisions.

## Tech Stack

- **Astro** (static output) — framework
- **Tailwind CSS v4** via `@tailwindcss/vite` — styling (CSS-first config in
  `src/styles/global.css` using `@theme`; there is no `tailwind.config.js`)
- **GSAP + ScrollTrigger** — timeline scroll animation (in a client `<script>`)
- **GitHub Pages** via GitHub Actions — hosting (static only; no backend, no secrets)

## Repository Structure

```
src/
  pages/index.astro        # home page
  layouts/BaseLayout.astro # <html> shell, fonts, meta
  components/
    Hero.astro             # dark hero with gradient glows
    Timeline.astro         # vertical timeline + GSAP animation
  content.config.ts        # content collection schema (timeline)
  content/timeline/*.md    # ONE milestone per file (the timeline's data)
  styles/global.css        # Tailwind entry + design tokens
public/                    # static assets served as-is (favicon, images, CV)
.github/workflows/deploy.yml  # build + deploy to Pages
.claude/skills/preview/       # local preview + verify workflow
```

## Core Conventions

- **Timeline is data-driven.** To add/edit a milestone, edit a file in
  `src/content/timeline/` — do NOT hardcode entries in `Timeline.astro`.
  Schema (see `src/content.config.ts`): `institution` (id in
  `src/data/institutions.yaml`), `start`/`end` ("YYYY" or "YYYY-MM"), `title`,
  `blurb`, optional `org`, `order`, `hideDate`, `concurrent`, `media`, `aside`.
  Groups sort most-recent-first; cards in a group by `start` desc (or `order`).
- **Side column (`aside`).** Cards shown to the right of a timeline card on wide
  screens (stacked below it on phones), for paper figures and links. Naming a
  `publication` (an id in `src/data/publications.yaml`) fills in its title,
  venue, year and "Read the paper" link; a typo in the id fails the build.
  ```yaml
  aside:
    - publication: nishibuchi-2023-cals   # or give `title:` instead
      image: timeline/fig.png             # under public/; click enlarges it
      alt: "..."
      caption: "..."                      # shown when enlarged
      description: "..."                  # card text (falls back to caption)
      links:                              # optional extra links
        - { label: "Code", url: "https://github.com/..." }
  ```
- **Timeline media (figures / MD clips).** Put files in `public/timeline/` and
  reference by path (no leading slash) in a milestone's `media` block:
  ```yaml
  media:
    type: image            # or: video
    src: timeline/fig.png  # under public/
    alt: "..."             # images only
    caption: "..."
    poster: timeline/thumb.jpg   # video only, optional
  ```
  Images → lazy `<img>`. Videos → `<video muted loop playsinline controls>` that
  autoplays only when `prefers-reduced-motion` is NOT set. Prefer MP4/WebM over GIF
  for MD trajectories (smaller, higher quality). Keep clips short — large binaries
  bloat the repo. (Static figures could later be upgraded to Astro's optimized
  `<Image>`; public/ is used now for uniform image+video handling.)
- **Design tokens** live in `src/styles/global.css` under `@theme`
  (`--color-bg`, `--color-surface`, `--color-accent`, `--font-display`, …).
  Tailwind generates matching utilities (`bg-surface`, `text-accent`, `font-display`).
- **Light/dark mode:** follows the device setting, plus a sun/moon toggle in the
  top bar (`ThemeToggle.astro`) whose choice is saved in localStorage (picking the
  device's own mode clears it). An inline script in `BaseLayout.astro` sets
  `<html data-theme="light|dark">` before first paint (no flash). Dark values are
  the `@theme` defaults; `:root[data-theme="light"]` in `global.css` overrides the
  same variables. So **only use token colors**: text is `text-fg` (headings) >
  `text-strong` > `text-body` > `text-muted`; hairlines are `border-fg/10` etc.
  Never `text-white`, `text-slate-*` or `bg-white/*` (they don't flip). For a
  one-off per-mode tweak use the `dark:` variant (it follows `data-theme`).
- **Accessibility:** always respect `prefers-reduced-motion` for any animation.
- **SEO / identity:** `src/data/person.ts` is the single source for the owner's
  name variants (Max Nishibuchi, George M. Nishibuchi, ...), summary and profile
  links. It feeds the default meta description, the schema.org `ProfilePage` /
  `Person` JSON-LD on the home page (`alternateName`, `sameAs`), the Contact page
  and the footer. `@astrojs/sitemap` writes `sitemap-index.xml`. Internal page
  links end in `/` to match the canonical URLs (avoids a redirect per click).
- **Base path:** the site currently deploys as a GitHub *project site* under a
  sub-path. `astro.config.mjs` sets `base`; reference public assets via
  `import.meta.env.BASE_URL`. This changes to `/` on a custom domain / user-site
  rename (see `astro.config.mjs` comment and `PROJECT_PLAN.md` §6).

## Development Loop

```bash
npm run dev     # local dev server at http://localhost:4321 (hot reload)
npm run build   # production build — MUST pass before pushing (CI runs the same)
```

Push to `main` → GitHub Actions builds and deploys automatically. Use the
`preview` skill (`.claude/skills/preview/`) for the verify-before-commit routine.
