// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://mervanaksu.com',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: {
    // Keep every stylesheet as an external file so the strict CSP
    // (style-src 'self') in public/staticwebapp.config.json works.
    inlineStylesheets: 'never',
  },
  markdown: {
    // Prism outputs CSS classes instead of inline styles (CSP-friendly).
    syntaxHighlight: 'prism',
  },
});
