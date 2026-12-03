// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// ─────────────────────────────────────────────────────────────────────────────
// DEPLOYMENT TARGET (see PROJECT_PLAN.md §6)
//
// The repo is `max-nishibuchi/about-me`, so GitHub Pages treats it as a
// *project site* served under a sub-path named after the repo:
//     https://max-nishibuchi.github.io/about-me/
// If the repo is renamed again, `base` must match the new repo name, or every
// CSS/JS file 404s on the live site.
//
// When the URL is finalized (custom domain, or a user-site rename), update the
// two lines below — it's a one-line change each:
//   - custom domain:  site: 'https://yourdomain.com',  base: '/'
//   - user site:      site: 'https://<user>.github.io', base: '/'
// ─────────────────────────────────────────────────────────────────────────────
export default defineConfig({
  site: 'https://max-nishibuchi.github.io',
  base: '/about-me',
  // sitemap-index.xml lists every page for search engines (submit it in Search Console)
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
