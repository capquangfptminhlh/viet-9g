import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import rehypeNormalizeInternalLinks from './src/markdown/rehype-normalize-internal-links.mjs';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { sitemapEntry } from './src/lib/page-revision.mjs';

// Read the same dates visitors and crawlers receive, including for new articles.
let outputDir;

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
    {
      name: 'rendered-page-dates',
      hooks: { 'astro:build:done': ({ dir }) => { outputDir = fileURLToPath(dir); } }
    },
    sitemap({
      filter: (page) => new URL(page).pathname !== '/404',
      serialize(item) {
        const path = decodeURIComponent(new URL(item.url).pathname);
        if (path.includes('\\') || path.split('/').includes('..')) throw new Error('Invalid sitemap path');
        const page = readFileSync(join(outputDir, path.slice(1), 'index.html'), 'utf8');
        return sitemapEntry(item, page);
      },
    })
  ],
  vite: {
    plugins: [
      tailwindcss()
    ]
  }
});
