# Project Plan: about-me

A professional personal site to showcase a research + industry career in deep
learning for chemistry/materials science and HPC. Built as a vehicle for both a
job search **and** for learning front-end + agentic development.

Live URL: https://max-nishibuchi.github.io/about-me/ (repo `max-nishibuchi/about-me`)

---

## 1. Goals

- **Primary:** a polished, credible portfolio for a job search.
- **Signature feature:** an animated, scroll-driven timeline that tells the story
  of my research interests and career chronologically.
- **Secondary (personal):** learn web development and agentic development by doing.

## 2. Platform constraints (GitHub Pages)

GitHub Pages is **static hosting only** — it serves files to the browser and never
runs server code. This is fine for everything here.

- ✅ HTML / CSS / client-side JavaScript, scroll animations, WebGL
- ✅ Fetching public APIs (CORS permitting), custom domain, free HTTPS
- ❌ Server-side code, databases, secret keys, form backends, auth

The scrolling timeline is **100% client-side**, so Pages is an ideal host.

## 3. Tech stack & architecture

**Decision: Astro + Tailwind CSS, built from scratch, deployed via GitHub Actions.**
Chosen for the best-looking result with zero expectation that the owner learns or
touches the code. Astro is static-first (ships near-zero JS → fast, professional),
component-based (clean for the agent to maintain), and ideal for content/portfolio
sites. Tailwind gives a cohesive, polished look quickly. Next.js was rejected as
React-heavy overkill for a static portfolio.

```
/
├── src/
│   ├── pages/index.astro       # home page
│   ├── layouts/                # shared page shells
│   ├── components/             # Hero, Timeline, ProjectCard, etc.
│   ├── content/                # content collections (schema-validated)
│   │   ├── timeline/           # one entry per career/research milestone
│   │   └── projects/
│   └── styles/global.css       # Tailwind entry
├── public/                     # static assets served as-is (img, favicon, CV)
├── astro.config.mjs
├── tailwind.config.*           # (or Tailwind v4 CSS-first config)
├── package.json
├── .github/workflows/deploy.yml   # build + publish to Pages
├── CLAUDE.md
├── README.md
├── PROJECT_PLAN.md
└── .claude/skills/preview/SKILL.md
```

**Core architectural principle:** timeline *content* lives in Astro content
collections (Markdown/JSON with a validated schema), separate from presentation.
To add a milestone, edit a content file — not components.

### Timeline animation approach

**GSAP + ScrollTrigger**, the industry standard for scroll-driven choreography,
loaded as an Astro island so JS only ships for that component. Respect
`prefers-reduced-motion` for accessibility.

## 4. Development loop

```
edit files → dev server (hot reload) → verify visually → commit → push → Actions builds & deploys → verify live
```

- **Preview:** `npm run dev` → http://localhost:4321 (Astro hot-reloads on save).
- **Verify:** look at it (screenshots); check the timeline animates on scroll.
- **Deploy:** push to `main`; a GitHub Actions workflow builds Astro and publishes
  to Pages in ~1–2 minutes.

This loop is captured as a project skill at `.claude/skills/preview/SKILL.md`.

## 5. Phased roadmap

- [ ] **Phase 0 — Scaffold:** fix `.gitignore` (Node/Astro-appropriate), rewrite
      `CLAUDE.md` for this project, scaffold the Astro + Tailwind project, add the
      GitHub Actions deploy workflow, enable Pages (source = GitHub Actions).
- [ ] **Phase 1 — Skeleton:** base layout, hero section, and a static
      (non-animated) timeline rendered from a content collection.
- [ ] **Phase 2 — The signature feature:** scroll-driven animation on the timeline.
- [ ] **Phase 3 — Content:** real milestones, bio, projects/publications, links.
- [ ] **Phase 4 — Polish:** responsive/mobile, dark mode, accessibility, performance.
- [ ] **Phase 5 — Extras (optional):** custom domain, project detail pages, blog.

## 6. Design decisions

- **Visual direction:** modern tech / dark — dark canvas, bold sans type,
  gradient/glow accents, crisp cards. Engineering-forward, contemporary.
- **Timeline orientation:** vertical — scroll down, milestones along a central
  spine, animating into view via GSAP ScrollTrigger.

### Still open (revisit later)
- Exact accent color(s) within the dark theme.
- How much bio/background to include (deferred by request).
