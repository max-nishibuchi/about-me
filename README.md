# about-me

Personal portfolio site for Max Nishibuchi: deep learning for chemistry,
materials science, and HPC. Features an animated, scroll-driven career timeline.

The website itself was built with Claude, the text was written by me.

Built with **Astro + Tailwind CSS v4 + GSAP**, deployed to **GitHub Pages**.

## Develop

```bash
npm install     # first time only
npm run dev     # local dev server at http://localhost:4321
npm run build   # production build (CI runs this to deploy)
```

Push to `main` to deploy via GitHub Actions.

## Editing content

The timeline is data-driven. Add a milestone by creating a markdown file in
`src/content/timeline/` with `year`, `title`, `org`, and `blurb` frontmatter.

See [`PROJECT_PLAN.md`](PROJECT_PLAN.md) for the full plan and [`CLAUDE.md`](CLAUDE.md)
for development conventions.
