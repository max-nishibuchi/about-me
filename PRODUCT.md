# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Anyone who wants to learn about Max Nishibuchi professionally and get in touch:
researchers and collaborators, technical hiring managers, and recruiters. It is an
overall professional portfolio, not solely a recruiting tool, but it must stay
friendly to a recruiter's fast skim (who he is, what he has done, how to reach him).

Max is currently looking for Machine Learning Engineer and Research Engineer roles and
is open to consulting (his own words, on the Contact page).

## Product Purpose

A professional portfolio for George M. "Max" Nishibuchi, a researcher and engineer in
deep learning for chemistry, materials science, and high-performance computing.
Visitors learn who he is, follow the arc and depth of his work through projects,
papers and figures, and contact him. Success: a visitor leaves knowing what he does
and how to reach him, and a researcher can get straight to the papers.

## Positioning

The site shows the actual research record rather than a pitch: each project sits
beside the paper it produced, with real figures from the work, in Max's own
first-person voice. The arc is his alone: DFT studies of infrared-transparent
ceramics at Purdue, neuromorphic cybersecurity at Quantum Ventura, then
foundation-model forcefields and quantum chemistry at Microsoft Quantum.

## Operating Context

- Static site on GitHub Pages: https://max-nishibuchi.github.io/about-me/ (final address,
  decided 2026-12-02; Google Search Console verified).
- Astro + Tailwind CSS v4 + GSAP; built and deployed by GitHub Actions on push to main.
- Visitors arrive from name searches, LinkedIn, Google Scholar and GitHub, on desktop
  and phone.
- The owner is not a web developer and reviews changes visually; Claude implements.

## Capabilities and Constraints

- Pages: Home (hero, about, experience timeline), Publications, Contact, 404.
- The timeline is data-driven (`src/content/timeline/*.md`, `src/data/institutions.yaml`),
  grouped by institution, most recent first. Projects can carry paper side cards pulled
  from `src/data/publications.yaml`; figures open full size in a lightbox.
- Light and dark mode: follows the device, with a toggle in the top bar; the choice is
  remembered.
- Scroll-driven timeline animation; all motion respects `prefers-reduced-motion`.
- Name variants, profile links and search metadata live in `src/data/person.ts`; the
  Google verification meta tag must stay.
- No CV is published on the site (owner's decision, 2026-12-02).
- Static only: no server code, forms, accounts or databases.

## Brand Commitments

- Name: Max Nishibuchi; publishes as George M. Nishibuchi.
- The owner's wording is binding: do not rewrite his text. Moving or shortening it
  requires his approval first.
- No em dashes anywhere in site copy.
- Visual direction from the owner: the current dark template reads as "obviously AI
  generated" and he wants something warmer and more homely. He first asked for a
  cardboard, LittleBigPlanet-like craft look, then (2026-12-02) withdrew it as "a little
  too amateurish for my profile". Binding now: a professional look whose style and
  animation hold a first-time visitor's attention.
- Must keep: the timeline grouped by employer with papers beside their projects; the
  light/dark toggle; a scroll animation on the timeline (its redesign can come later).

## Evidence on Hand

- Headshot: `public/about/my_face.jpg`.
- Research figure: `public/timeline/CaLaS-figure.png` (DFT defect configurations).
- Six publications in `src/data/publications.yaml`, four with links.
- Timeline entries (`src/content/timeline/`) and institution summaries, in the owner's
  words.
- About text (`src/components/About.astro`), including personal details he chose to
  share: born in Japan, powerlifting, learning languages, hedgehogs, hiking.
- Absent, not to be fabricated: CV (intentionally unpublished), molecular dynamics clips
  (supported, none yet), per-project code links, testimonials, metrics beyond those in
  his text.

## Product Principles

1. Show the work, not a pitch: real papers, real figures, his own words.
2. Quick to skim, rewarding to read in depth.
3. Feels made by a person, not generated.
4. Honest claims: never overstate venues, author roles or results.

## Accessibility & Inclusion

Respect `prefers-reduced-motion` for every animation; keep keyboard focus visible; both
light and dark modes must stay readable.
