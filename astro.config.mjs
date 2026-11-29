// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// ─────────────────────────────────────────────────────────────────────────────
// DEPLOYMENT TARGET (see PROJECT_PLAN.md §6)
//
// This repo is owned by the GitHub account `windowtothewest`, so GitHub Pages
// treats it as a *project site* served under a sub-path:
//     https://windowtothewest.github.io/max-nishibuchi.github.io/
//
// When the URL is finalized (custom domain, or a user-site rename), update the
// two lines below — it's a one-line change each:
//   - custom domain:  site: 'https://yourdomain.com',  base: '/'
//   - user site:      site: 'https://<user>.github.io', base: '/'
// ─────────────────────────────────────────────────────────────────────────────
export default defineConfig({
  site: 'https://windowtothewest.github.io',
  base: '/max-nishibuchi.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
});
