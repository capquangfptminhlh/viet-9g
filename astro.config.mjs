import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import rehypeNormalizeInternalLinks from './src/markdown/rehype-normalize-internal-links.mjs';
import { readFileSync } from 'node:fs';

// Record significant editorial changes only. Builds and crawls are not edits.
const revisions = new Map(Object.entries(JSON.parse(
  readFileSync(new URL('./data/page-revisions.json', import.meta.url), 'utf8')
)));

// https://astro.build/config
export default defineConfig({
  site: 'https://www.tracuugoicuoc.com',
  output: 'static',
  trailingSlash: 'never',
  markdown: {
    rehypePlugins: [rehypeNormalizeInternalLinks],
  },
  integrations: [
    react(),
    sitemap({
      filter: (page) => new URL(page).pathname !== '/404',
      serialize(item) {
        const lastmod = revisions.get(decodeURIComponent(new URL(item.url).pathname));
        return lastmod ? { ...item, lastmod } : item;
      },
    })
  ],
  vite: {
    plugins: [
      tailwindcss()
    ]
  }
});
