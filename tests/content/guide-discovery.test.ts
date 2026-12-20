import { readFileSync, existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getPackageRoutes } from '../../src/data/package-routes';
import { getGuidePackageLinks, citesCurrentOffers } from '../../src/data/editorial-links';
import { articleInfo } from '../../src/lib/article-info';
import { resolveGuideLink } from '../../src/lib/guide-links';

const catalog = getPackageRoutes(undefined, new Date('2026-12-18T04:00:00Z'));

describe('Viettel guide navigation', () => {
  it('only offers short plans when a one-day option is actually available', () => {
    const slug = 'cách-đăng-ký-4g-viettel-1-ngày-siêu-tốc-giá-rẻ';
    const oneDay = catalog.filter(p => p.durationDays === 1);
    const links = getGuidePackageLinks(slug, catalog);
    expect(links.length).toBeGreaterThan(1);
    for (const link of links) expect(oneDay.some(p => link.href === '/goi-cuoc/' + p.id)).toBe(true);
    expect(getGuidePackageLinks(slug, [])).toEqual([]);
    expect(getGuidePackageLinks(slug, catalog.map(p => ({ ...p, durationDays: 30 })))).toEqual([]);
  });
  it('preserves the correct hub when an offer ages out', () => {
    const url = '/goi-cuoc/sd150#gia';
    expect(resolveGuideLink(url, new Set())).toBe('/goi-cuoc/data#gia');
    expect(resolveGuideLink(url, new Set(['sd150']))).toBe(url);
    expect(resolveGuideLink('/goi-cuoc/5g280b', new Set())).toBe('/goi-cuoc/combo');
    expect(resolveGuideLink('/goi-cuoc/5g', new Set())).toBe('/goi-cuoc/5g');
  });
  it('keeps historical warnings without inventing a publication date', () => {
    const archived = { slug: 'retired-plan', body: 'Thông tin 2024', data: {} };
    expect(articleInfo(archived).archive).toBe(true);
    const fresh = { ...archived, body: 'Thông số 100.000đ', data: { updatedDate: new Date('2026-12-18') } };
    expect(articleInfo(fresh).archive).toBe(false);
  });
  it('checks the Vietnamese calendar day, source URL and current offer for every citation', () => {
    const plan = catalog.find(p => p.code === 'SD120')!;
    const review = new Date('2026-12-18');
    const source = '[Viettel](' + plan.sourceUrl + ')';
    const offers = [{...plan, updatedAt: '2026-12-17T18:33:00Z'}];
    expect(citesCurrentOffers(source, review, offers)).toBe(true);
    expect(citesCurrentOffers(source, new Date('2026-12-17'), offers)).toBe(false);
    expect(citesCurrentOffers(source, undefined, offers)).toBe(false);
    expect(citesCurrentOffers(source, review, [])).toBe(false);
    expect(citesCurrentOffers(source + source.replace('SD120','SD120X'), review, offers)).toBe(false);
    expect(citesCurrentOffers('[x](/goi-cuoc/sd120)', review, offers)).toBe(false);
  });
  it('only retires verified duplicate addresses and keeps distinct SD guides', async () => {
    const { guideRedirects, isPrimaryGuide } = await import('../../src/data/guide-redirects.mjs');
    expect(Object.entries(guideRedirects)).toHaveLength(10);
    for (const [slug, target] of Object.entries(guideRedirects)) {
      expect(isPrimaryGuide({slug})).toBe(false);
      expect(isPrimaryGuide({slug: target})).toBe(true);
      expect(existsSync('src/content/posts/'+target+'.md')).toBe(true);
      expect(resolveGuideLink('/posts/'+slug+'/?ref=x', new Set())).toBe('/posts/'+target+'?ref=x');
      expect(readFileSync('src/content/posts/'+target+'.md','utf8')).toMatch(/https:\/\/[^) ]+viettel\.vn\//);
    }
    for (const n of ['06','07','08','09']) expect(isPrimaryGuide({slug: 'b4-review-'+n+'-b'})).toBe(true);
  });
});
