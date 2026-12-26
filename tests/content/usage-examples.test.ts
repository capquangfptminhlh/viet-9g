import { describe, expect, it } from 'vitest';
import { getPackageRoutes } from '../../src/data/package-routes';
import { examples, usageExample } from '../../src/lib/usage-examples';

const plans = getPackageRoutes(undefined, new Date('2026-12-26T17:00:00Z'));
const path = '/goi-cuoc/st5k-1-ngay';

describe('Reader scenarios based on verified prepaid offers', () => {
  it('compares complete terms and tests the busiest day separately from the budget', () => {
    const rows = usageExample(path, plans)!.rows;
    expect(rows[0]).toMatchObject({ code: 'ST5K', count: 2, total: 10000, enough: false });
    expect(rows[1]).toMatchObject({ code: 'ST15K', count: 1, total: 15000, enough: true });
  });
  it('requires both offers with matching proof and a known page', () => {
    expect(usageExample(path, [])).toBeNull();
    expect(usageExample(path, plans.filter(p => p.code !== 'ST5K'))).toBeNull();
    expect(usageExample(path, plans.map(p => p.code === 'ST15K' ? { ...p, priceVnd: 1 } : p))).toBeNull();
    expect(usageExample('toString', plans)).toBeNull();
    expect(usageExample('/goi-cuoc', plans)).toBeNull();
  });
  it('uses two different available data plans for each example', () => {
    for (const key of Object.keys(examples)) {
      const test = usageExample(key, plans)!;
      expect(new Set(test.rows.map(r => r.code)).size).toBe(2);
      expect(test.rows.some(row => row.enough)).toBe(true);
      expect(test.peak).toBeGreaterThanOrEqual(test.ordinary);
    }
  });
  it('charges for the entire last term even when the reader only needs part of it', () => {
    const w = usageExample('/posts/goi-4g-viettel-50k-70k-mot-thang', plans)!.rows;
    expect(w[0]).toMatchObject({ code: '5G70', count: 5, total: 350000, unused: 5 });
    expect(w[1]).toMatchObject({ code: 'SD90', balance: -20000, enough: true });
  });
});
