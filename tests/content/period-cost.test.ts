import { describe, it, expect } from 'vitest';
import { comparePeriods, periodCost } from '../../src/lib/period-cost';
import { getPackageRoutes } from '../../src/data/package-routes';
import { reviewedBasis } from '../../src/lib/reviewed-cost';
import { guideSearch } from '../../src/lib/guide-search';
import index from '../../src/data/guide-search-index.json';
import revisions from '../../data/page-revisions.json';

const plans = getPackageRoutes(undefined, new Date('2026-12-21T07:00:00Z'))
  .map(reviewedBasis).flatMap(row=>row ? [row] : []);
const week = plans.find(p=>p.code==='5G70')!;
describe('Prepaid period comparisons', () => {
  it('uses whole periods, counting the unused days at the end', () => {
    expect(periodCost(week, 7, 70000)).toMatchObject({count:1,balance:0,unused:0});
    expect(periodCost(week, 8, 70000)).toMatchObject({count:2,balance:-70000,unused:6});
    expect(periodCost(week, 30, 70000)).toMatchObject({count:5,total:350000,unused:5});
    expect(comparePeriods(plans,30,70000)[0]).toMatchObject({code:'SD90',balance:-20000});
    expect(comparePeriods(plans,1,5000)[0]).toMatchObject({code:'ST5K',count:1});
  });
  it('rejects impossible periods, invalid prices and invalid budgets', () => {
    for (const value of [0, NaN, 1.2, -1, 366]) expect(periodCost(week,value,10000)).toBeNull();
    for (const value of [NaN, -10, 1.2, Infinity]) expect(periodCost(week,1,value)).toBeNull();
    expect(comparePeriods([], 30, 5000)).toEqual([]);
    expect(periodCost({...week, days:0},7,70000)).toBeNull();
    expect(periodCost({...week, price:0},7,70000)).toBeNull();
  });
  it('distinguishes a monthly budget from a similarly named short pass', () => {
    const search=guideSearch(index);
    expect(search('GÓI 4G VIETTEL 1 THÁNG 70K')[0].path).toContain('/posts/goi-4g-viettel-50k-70k-mot-thang');
    expect(search('goi 4g viettel 90k thang')[0].path).toBe('/goi-cuoc/sd90');
    expect(search('gói 4G Viettel 1 tháng')[0].path).toBe('/goi-cuoc/data#tinh-so-ngay');
  });
  it('records only canonical paths and ISO revision dates', () => {
    for(const [path,value] of Object.entries(revisions)) {
      expect(path).toMatch(/^\/(?!\/)[^?#\s]*$/);
      expect(new Date(value).toISOString().slice(0,10)).toBe(value);
    }
  });
});
