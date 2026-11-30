---
name: preview
description: Run the local Astro dev server and visually verify the portfolio site before committing. Use when asked to preview, run, serve, or check how the site looks locally.
---

# Preview & Verify

The local development loop for this Astro portfolio.

## 1. Serve locally

Run the dev server (hot-reloads on save):

```bash
npm run dev
```

It serves at http://localhost:4321. If that port is busy Astro picks another —
read the URL it prints.

> ⚠️ **Verify visuals against the BUILT output, not the dev server.** Astro's dev
> server uses Tailwind's on-demand JIT; a freshly-added page can render with
> missing styles on its *first* load (fixes on reload). For trustworthy screenshots
> and CSS checks, build and preview the real output:
>
> ```bash
> npm run build && npm run preview
> ```
>
> The deployed site always matches `npm run build`, never the transient dev state.

## 2. Verify the change

1. Confirm the dev server compiled with **no errors** in its output.
2. Load the page and check the change visually (take a screenshot if possible).
   For a new page or a CSS/layout change, verify against `npm run preview` (built).
3. **Timeline:** scroll down and confirm milestones animate into view as they
   enter the viewport.
4. **Responsive:** check a narrow (mobile) viewport — the layout must not break.
5. **Accessibility:** with `prefers-reduced-motion` enabled, animations should be
   skipped, not broken.

## 3. Before committing

Always run a production build — it catches errors the dev server tolerates:

```bash
npm run build
```

A clean build is **required** before pushing, because GitHub Actions runs the
exact same build to deploy. If `npm run build` fails, the live deploy will fail.

## 4. Deploy

Push to `main`. The workflow at `.github/workflows/deploy.yml` builds and
publishes to GitHub Pages automatically (~1–2 min). No manual deploy step.
