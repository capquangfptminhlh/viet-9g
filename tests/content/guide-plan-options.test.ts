import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getGuidePackageLinks } from '../../src/data/editorial-links';
import { getPackageRoutes } from '../../src/data/package-routes';
import { guidePlanOptions } from '../../src/lib/guide-plan-options';

const offers = getPackageRoutes(undefined, new Date('2026-12-21T07:00:00Z'));
const slugs = readdirSync('src/content/posts')
  .filter(file => file.endsWith('.md')).map(file => file.slice(0, -3));

describe('Contextual comparisons on guides', () => {
  it('links to a reviewed detail page for every offer without repeating the guide shortcuts', () => {
    const destinations = new Set<string>();
    for (const slug of slugs) {
      const links = getGuidePackageLinks(slug, offers);
      for (const link of links) destinations.add(link.href);
      const section = guidePlanOptions(slug, offers);
      if (!section) continue;
      expect(new Set(section.plans.map(p => p.code)).size).toBe(section.plans.length);
      for (const p of section.plans) {
        const path = '/goi-cuoc/' + p.id;
        expect(links.map(l => l.href)).not.toContain(path);
        destinations.add(path);
      }
    }
    expect(offers.length).toBeGreaterThan(0);
    expect(destinations).toEqual(new Set(offers.map(p => '/goi-cuoc/' + p.id)));
  });

  it('suppresses the entire explanation when a comparison loses one side or evidence no longer matches', () => {
    const slug = 'đăng-ký-sd90-viettel';
    expect(guidePlanOptions(slug, offers)?.plans.map(p => p.code)).toEqual(['6SD90', '12SD90']);
    expect(guidePlanOptions(slug, offers.filter(p => p.code !== '6SD90'))).toBeNull();
    expect(guidePlanOptions(slug, offers.map(p => p.code === '6SD90' ? {...p, durationDays: 30} : p))).toBeNull();
    expect(guidePlanOptions(slug, [])).toBeNull();
    expect(guidePlanOptions('toString', offers)).toBeNull();
  });
});
