import { describe, expect, it } from 'vitest';
import { getPackageRoutes } from '../../src/data/package-routes';
import { comparePeriods, supportsUsage } from '../../src/lib/period-cost';
import { reviewedBasis } from '../../src/lib/reviewed-cost';

const rows = getPackageRoutes(undefined, new Date('2026-12-26T17:00:00Z'))
  .filter(plan => plan.category === 'data')
  .flatMap(plan => reviewedBasis(plan) ?? []);
const week = rows.find(row => row.code === 'ST30K')!;

describe('One unusually busy day in a prepaid data estimate', () => {
  it('keeps the old uniform usage calculation for an absent or equal peak', () => {
    expect(supportsUsage(week, 7, 1000)).toBe(true);
    expect(supportsUsage(week, 7, 1000, 1000)).toBe(true);
    expect(supportsUsage(week, 7, 1001)).toBe(false);
  });

  it('replaces one ordinary day in the longest used period, including partial periods', () => {
    expect(supportsUsage(week, 3, 1000, 5000)).toBe(true);
    expect(supportsUsage(week, 3, 1000, 5001)).toBe(false);
    expect(supportsUsage(week, 8, 500, 4000)).toBe(true);
    expect(supportsUsage(week, 8, 500, 4001)).toBe(false);
    expect(supportsUsage(week, 1, 0, 7000)).toBe(true);
    expect(supportsUsage(week, 1, 0, 7001)).toBe(false);
  });

  it('requires the daily allowance to cover the busiest day before comparing prices', () => {
    const cheapest = (peak?: number) =>
      comparePeriods(rows.filter(row => supportsUsage(row, 30, 1000, peak)), 30, 90000)[0];
    expect(cheapest()).toMatchObject({ code: 'SD90', balance: 0 });
    expect(cheapest(1500)).toMatchObject({ code: 'SD90', balance: 0 });
    expect(cheapest(2000)).toMatchObject({ code: 'SD100', balance: -10000 });
  });

  it('rejects invalid or contradictory peak values', () => {
    for (const peak of [NaN, Infinity, -1, 999, 1000.5, 100001]) {
      expect(supportsUsage(week, 1, 1000, peak)).toBe(false);
    }
  });
});
