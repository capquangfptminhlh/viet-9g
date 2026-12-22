import { describe, expect, it } from 'vitest';
import { latestRevision, sitemapEntry } from '../../src/lib/page-revision.mjs';
import revisions from '../../data/page-revisions.json';

const item = { url: 'https://www.tracuugoicuoc.com/posts/m%E1%BA%A1ng' };
const page = (date?: string) => '<head><link rel="canonical" href="' + item.url + '">' +
  '<meta name="robots" content="index,follow">' +
  (date ? '<meta property="article:modified_time" content="' + date + '">' : '') +
  '</head><body>Ưu đãi đến 2099-01-01</body>';

describe('Dates and canonical URLs in the public sitemap', () => {
  it('keeps a later editorial revision independent of the original publication or price check', () => {
    const reviewed = '2026-12-17T18:33:49.235Z';
    expect(latestRevision(undefined, reviewed, '2026-12-22')).toBe('2026-12-22');
    expect(latestRevision('2026-08-12', reviewed, '2026-12-17')).toBe(reviewed);
    expect(latestRevision('2026-12-21', undefined)).toBe('2026-12-21');
    expect(latestRevision()).toBeUndefined();
  });

  it('allows dated new pages and does not invent dates for undated pages', () => {
    const revision = '2026-12-19T10:00:00.000Z';
    expect(sitemapEntry(item, page(revision))).toEqual({ ...item, lastmod: revision });
    expect(sitemapEntry(item, page())).toEqual(item);
    expect(sitemapEntry(item, page().replace('m%E1%BA%A1ng', 'mạng'))).toEqual(item);
  });

  it('rejects invalid dates, duplicate canonical links and excluded pages', () => {
    for (const invalid of ['2026-02-30', '2026-02-29', '2025-13-01', 'today']) {
      expect(() => latestRevision(invalid)).toThrow();
    }
    for (const invalid of [
      page().replace('index,follow', 'noindex,follow'), page().replace('index,follow', 'none'),
      page().replace('/posts/', '/old/'), page().replace('canonical', 'alternate'),
      page().replace('</head>', '<link rel="canonical" href="' + item.url + '"></head>')
    ]) expect(() => sitemapEntry(item, invalid)).toThrow();
  });

  it('stores dated changes against canonical paths only', () => {
    for (const [key, date] of Object.entries(revisions)) {
      expect(key).toMatch(/^\/(?!\/)[^?#\s]*$/u);
      expect(key === '/' || !key.endsWith('/')).toBe(true);
      expect(latestRevision(date)).toBe(date);
    }
  });
});
