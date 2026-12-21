import { describe, expect, it } from 'vitest';
import { getPackageRoutes } from '../../src/data/package-routes';
import { allowanceGroups, oldPeriodAnchors, planSections } from '../../src/lib/plan-navigation';

const plans = getPackageRoutes(undefined, new Date('2026-12-21T05:00:00Z'))
  .sort((a,b) => a.durationDays - b.durationDays || a.priceVnd - b.priceVnd);

describe('Plan directory', () => {
  it('keeps every public offer in exactly one group, without changing the verified offer', () => {
    const sections = planSections(plans);
    expect(plans.length).toBeGreaterThan(0);
    expect(sections.flatMap(section => section.plans)).toEqual(plans);
    for (const [id, days] of [['goi-ngay', [1,3,5]], ['goi-tuan', [7]], ['goi-thang', [30]],
      ['goi-dai-ky', [90,180]], ['goi-nam', [360]]] as const) {
      const group = sections.find(s => s.id === id);
      expect(group?.daysLabel).toBe(days.join(', ') + ' ngày');
      expect(group?.plans).toEqual(plans.filter(p => days.some(d => p.durationDays === d)));
    }
  });

  it('skips empty groups and never calls invalid or longer cycles a 360-day offer', () => {
    expect(planSections([])).toEqual([]);
    const subset = [0, -1, 1.5, 14, 365].map(durationDays => ({...plans[0],durationDays}));
    expect(planSections(subset).map(s => s.id)).toEqual(['goi-duoi-thang','goi-tren-360-ngay']);
  });

  it('keeps the original section links on the first matching package', () => {
    const anchors = oldPeriodAnchors(plans);
    expect(plans.filter(p => anchors.has(p.id)).map(p => [p.durationDays,anchors.get(p.id)]))
      .toEqual([[1,'ky-1'],[3,'ky-2'],[30,'ky-3'],[90,'ky-4']]);
    expect(oldPeriodAnchors(plans.filter(p => p.durationDays === 360)).values().next().value).toBe('ky-4');
  });

  it('never mixes a single allowance and a daily quota, even for equal numbers', () => {
    const groups = allowanceGroups(plans);
    expect(groups.find(g => g.label === '6 GB')?.matches.map(p => p.code)).toEqual(['5G10','5G20']);
    expect(groups.flatMap(g => g.matches).every(p => !p.dataPerDay && p.dataAllowance)).toBe(true);
    expect(allowanceGroups(plans.filter(p => Boolean(p.dataPerDay)))).toEqual([]);
  });
});
