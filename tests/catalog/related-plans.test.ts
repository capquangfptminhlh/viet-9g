import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import DynamicPostPage from '../../src/components/DynamicPostPage';
import { getPackageRoutes } from '../../src/data/package-routes';
import { planComparison } from '../../src/lib/related-plans';
import { reviewedBasis } from '../../src/lib/reviewed-cost';

const date = new Date('2026-12-21T07:00:00Z');
const plans = getPackageRoutes(undefined, date);
const get = (code: string) => plans.find(p => p.code === code)!;

describe('Comparisons for prepaid package pages', () => {
  afterEach(() => { vi.useRealTimers(); });

  it('keeps every alternative in the same category and exact period, independent of catalog order', () => {
    expect(plans).toHaveLength(38);
    for (const plan of plans) {
      const comparison = planComparison(plan, plans)!;
      expect(comparison.hub?.matches(plan)).toBe(true);
      expect(planComparison(plan, [...plans].reverse())).toEqual(comparison);
      const eligible = plans.filter(item => item.id !== plan.id &&
        item.category === plan.category && item.durationDays === plan.durationDays);
      expect(comparison.alternatives).toHaveLength(Math.min(3, eligible.length));
      for (const choice of comparison.alternatives) {
        const other = eligible.find(item => item.code === choice.code)!;
        expect(choice).toMatchObject({ ...reviewedBasis(other), difference: other.priceVnd - plan.priceVnd });
      }
    }
    expect(planComparison(get('5G10'), plans)?.hub?.slug).toBe('data');
    expect(planComparison(get('3T5G160'), plans)?.hub?.slug).toBe('chu-ky-dai');
    expect(planComparison(get('5G280B'), plans)?.hub?.slug).toBe('combo');
  });

  it('prefers nearby prices and does not substitute monthly offers for a day pass', () => {
    const only = planComparison(get('ST5K'), plans)!.alternatives;
    expect(only).toHaveLength(1);
    expect(only[0]).toMatchObject({ code: '5G10', difference: 5000, days: 1, daily: null });
    expect(planComparison(get('5G10'), plans)?.alternatives[0].difference).toBe(-5000);
    expect(planComparison(get('SD90'), plans)?.alternatives[0]).toMatchObject({
      code: 'SD100', difference: 10000, days: 30, daily: 2,
    });
    expect(planComparison(get('5G50'), plans)?.alternatives).toEqual([]);
  });

  it('withholds comparisons if the plan is absent or the price, source or expiry fails review', () => {
    const current = get('ST5K');
    const other = get('5G10');
    expect(planComparison(current, [other])).toBeNull();
    expect(planComparison({ ...current, priceVnd: 1 }, plans)).toBeNull();
    for (const invalid of [
      { ...other, id: '../other' },
      { ...other, status: 'hold' as const },
      { ...other, sourceUrl: 'https://example.org/5G10' },
      { ...other, priceVnd: 1 },
      { ...other, priceValidUntil: other.updatedAt },
    ]) {
      expect(planComparison(current, [current, invalid])?.alternatives).toEqual([]);
    }
  });

  it('renders the allowance unit, signed price comparison, review date and a valid parent link', () => {
    vi.useFakeTimers();
    vi.setSystemTime(date);
    const render = (code: string) => renderToStaticMarkup(createElement(DynamicPostPage, { pkg: get(code) }))
      .split('aria-labelledby="goi-lien-quan"')[1].split('</section>')[0];
    const daily = render('ST5K');
    expect(daily).toContain('500 MB cả kỳ');
    expect(daily).toContain('6 GB cả kỳ');
    expect(daily).toContain('Cao hơn 5.000đ');
    expect(daily).toContain(reviewedBasis(get('5G10'))!.checkedVN);
    expect(daily).toContain('href="/goi-cuoc/data"');
    expect(daily).not.toContain('href="/goi-cuoc/sd90"');
    expect(render('5G10')).toContain('Thấp hơn 5.000đ');
    expect(render('SD90')).toContain('2 GB/ngày');
    expect(render('ST120K')).toContain('Cùng giá');
    const single = render('5G50');
    expect(single).toContain('href="/goi-cuoc/combo"');
    expect(single).not.toContain('data-related-plan');
  });
});
