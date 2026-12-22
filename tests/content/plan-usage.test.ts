import { describe, expect, it } from 'vitest';
import { getPackageRoutes } from '../../src/data/package-routes';
import { packageSummary } from '../../src/data/package-page';
import { reviewedBasis } from '../../src/lib/reviewed-cost';
import { supportsUsage, comparePeriods } from '../../src/lib/period-cost';

const plans = getPackageRoutes(undefined, new Date('2026-12-21T07:00:00Z'));
const get = (code: string) => plans.find(p => p.code === code)!;
const rows = plans.filter(p => p.category === 'data').map(p => reviewedBasis(p)!);

describe('Daily usage and prepaid limits', () => {
  it('never borrows allowance from the next day or the next period', () => {
    const sd90 = reviewedBasis(get('SD90'))!;
    expect(supportsUsage(sd90, 1, 1501)).toBe(false);
    expect(supportsUsage(sd90, 31, 1500)).toBe(true);
    const week = reviewedBasis(get('ST30K'))!;
    expect(supportsUsage(week, 2, 3500)).toBe(true);
    expect(supportsUsage(week, 3, 3500)).toBe(false);
    expect(supportsUsage(week, 8, 1100)).toBe(false);
    expect(supportsUsage(week, 8, 1000)).toBe(true);
  });

  it('compares total costs only for plans that cover the required usage', () => {
    const options = (days: number, mb: number) =>
      comparePeriods(rows.filter(p => supportsUsage(p, days, mb)), days, 70000);
    expect(options(1, 500)[0].code).toBe('ST5K');
    expect(options(1, 800)[0].code).toBe('5G10');
    expect(options(30, 2000)[0]).toMatchObject({code:'SD100', balance:-30000});
    expect(options(30, 100000)).toEqual([]);
    for (const n of [NaN, -1, Infinity, 0.5]) expect(options(1, n)).toEqual([]);
  });

  it('only includes evidenced cutoff and billing conditions in search summaries', () => {
    const day = get('ST5K'), month = get('SD90');
    expect(packageSummary(day).description).toContain('500 MB đến 24 giờ của ngày đăng ký');
    expect(packageSummary({...day, benefits:[]}).lead).not.toContain('24 giờ');
    expect(packageSummary(month).description).toContain('Thuê bao trả sau tính theo tháng');
    expect(packageSummary({...month, eligibility:[]}).lead).not.toContain('trả sau');
    for (const plan of plans) {
      const summary = packageSummary(plan);
      expect(summary.title).toContain(plan.code);
      expect(summary.lead).toContain(plan.dataLimit);
      expect(summary.lead).toContain(plan.priceVnd.toLocaleString('vi-VN'));
    }
  });
});
