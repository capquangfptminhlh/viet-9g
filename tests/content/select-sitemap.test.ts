import { expect, it } from 'vitest';
import { selectSitemap } from '../../scripts/select-sitemap.mjs';

const start = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
const sd90 = '<url><loc>https://www.tracuugoicuoc.com/goi-cuoc/sd90</loc><lastmod>2026-12-27</lastmod></url>';
const guide = '<url><loc>https://www.tracuugoicuoc.com/posts/%C4%91</loc></url>';
const xml = start + sd90 + guide + '</urlset>';

it('preserves generated dates and encoded URLs, omitting retired paths', () => {
  expect(selectSitemap(xml, ['/old', '/goi-cuoc/sd90'])).toBe(start + sd90 + '</urlset>');
  expect(selectSitemap(xml, ['/posts/%C4%91'])).toBe(start + guide + '</urlset>');
  expect(selectSitemap(xml, ['/old'])).toBeNull();
});

it('rejects ambiguous, duplicate or noncanonical input', () => {
  const selected = ['/goi-cuoc/sd90'];
  expect(() => selectSitemap(xml, [...selected, ...selected])).toThrow();
  expect(() => selectSitemap(xml.replace(guide, sd90), selected)).toThrow();
  expect(() => selectSitemap(xml.replace('www.tracuugoicuoc.com', 'example.org'), selected)).toThrow();
  expect(() => selectSitemap(xml.replace('<url>', '<url broken>'), selected)).toThrow();
});
