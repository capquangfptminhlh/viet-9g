import {describe,expect,it} from 'vitest';
import {guideSearch} from '../../src/lib/guide-search';
import corpus from '../../src/data/guide-search-index.json';
import {prepaidBasis, costAtUsage} from '../../src/lib/plan-cost';
import {getPackageRoutes} from '../../src/data/package-routes';

const find=guideSearch(corpus);
const plans=getPackageRoutes(undefined,new Date('2026-12-21T07:00:00Z'));
describe('Lookup by intent and prepaid cost',()=>{
  it('finds every alternate wording, including unaccented Vietnamese',()=>{
    for(const row of corpus) for(const q of row.terms) {
      expect(find(q).some(r=>r.path===row.path),q).toBeTruthy();
    }
  });
  it('recognizes the difference between plan codes and respects complete terms',()=>{
    expect(find('v200b')[0].path).toBe('/goi-cuoc/combo#giai-dap-3009');
    expect(find('check DATA')[0].path).toContain('#giai-dap-3001');
    expect(find('5g150n')[0].path).toContain('5g135n-va-5g150n');
    expect(find('goi 4g viettel 100k 1 thang')[0]?.path).toBe('/posts/goi-4g-viettel-100k-mot-thang');
    expect(find('đăng ký 4g Viettel 100k 1 tháng')[0]?.path).toBe('/posts/goi-4g-viettel-100k-mot-thang');
    expect(find('  ')).toEqual([]);
    expect(find('5g15')).toEqual([]);
  });
  it('ignores external redirects or scripts in link sources',()=>{
    for (const path of ['//example.com','https://example.com','javascript:void(1)','/\\example.com']) {
      expect(guideSearch([{path,label:'gói',terms:[]}])('goi')).toEqual([]);
    }
  });
  it('uses the right units for all verified daily and shared data offers',()=>{
    expect(plans).toHaveLength(38);
    for(const plan of plans)expect(prepaidBasis(plan),plan.code).toBeTruthy();
    const get=(code:string)=>prepaidBasis(plans.find(p=>p.code===code)!);
    expect(get('ST5K')?.gb).toBe(0.5);
    expect(get('SD90')).toMatchObject({gb:45,perDay:3000});
    expect(get('5G40')?.gb).toBe(15);
  });
  it('computes actual usage without silently accepting impossible percentages',()=>{
    expect(costAtUsage(90000,45,50)).toEqual({used:22.5,perGB:4000});
    expect(costAtUsage(5000,0.5,100)?.perGB).toBe(10000);
    for(const x of [0,101,NaN])expect(costAtUsage(1,1,x)).toBeNull();
    expect(prepaidBasis({priceVnd:1000,durationDays:1,dataAllowance:'unknown'})).toBeNull();
  });
});
