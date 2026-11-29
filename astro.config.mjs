// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';

// Live domain (used for canonical URLs, sitemap and SEO tags)
const SITE_URL = 'https://lawnsbyjames.com.au';

export default defineConfig({
  site: SITE_URL,
  // Pages are static by default. Only /api/book runs on the server (see src/pages/api/book.ts).
  output: 'static',
  // Runs as a small Node server on Railway (npm start)
  adapter: node({ mode: 'standalone' }),
  integrations: [sitemap()],
});
