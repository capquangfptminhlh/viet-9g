import { describe, expect, it } from 'vitest';
import { getPackageRoutes } from '../../src/data/package-routes';
import { costCsv, planCitation, reviewedBasis } from '../../src/lib/reviewed-cost';

const site = new URL('https://www.tracuugoicuoc.com');
const offers = getPackageRoutes(undefined, new Date('2026-12-21T07:00:00Z'));
const sd90 = offers.find(x => x.code === 'SD90')!;

describe('Cost table and citations', () => {
  it('keeps date, quota and exact source with every reviewed public offer', () => {
    expect(offers).toHaveLength(38);
    for (const plan of offers) {
      const row = reviewedBasis(plan)!;
      expect(row, plan.code).toMatchObject({
        code: plan.code, quota: plan.dataLimit, source: plan.sourceUrl, checkedVN: '21/12/2026',
      });
      const citation = planCitation(row, site);
      expect(citation.endsWith(site.origin + '/goi-cuoc/' + plan.id)).toBe(true);
      expect(citation).not.toMatch(/sms:|[?#]/i);
    }
  });

  it('rejects unsupported changes, ambiguous quotas and out-of-window evidence', () => {
    for (const change of [
      { priceVnd: sd90.priceVnd + 1 }, { durationDays: sd90.durationDays + 1 },
      { code: '=SD90' }, { dataLimit: '' }, { dataPerDay: '' }, { dataAllowance: sd90.dataLimit },
      { sourceUrl: sd90.sourceUrl + '?x' }, { priceValidUntil: sd90.updatedAt },
    ]) expect(reviewedBasis({ ...sd90, ...change })).toBeNull();
  });

  it('keeps the expiry or billing condition with a quote even outside its page', () => {
    const st5k = reviewedBasis(offers.find(x => x.code === 'ST5K')!)!;
    const monthly = reviewedBasis(sd90)!;
    const dayText = planCitation(st5k, site);
    const monthText = planCitation(monthly, site);
    expect(dayText).toContain('5.000 đồng, gồm 500 MB');
    expect(dayText).toContain('24 giờ của ngày đăng ký');
    expect(dayText).toContain('22 giờ thì còn khoảng 2 giờ');
    expect(monthText).toContain('90.000 đồng, gồm 1,5 GB/ngày');
    expect(monthText).toContain('30 ngày áp dụng cho thuê bao trả trước');
    expect(monthText).toContain('Thuê bao trả sau tính theo tháng');
    expect(monthText).not.toContain('24 giờ');
    for (const row of [st5k, monthly]) {
      const citation = planCitation(row, site);
      expect(citation).toContain(row.checkedVN);
      expect(citation).toContain(row.source);
      expect(citation).toContain(row.cycleNote!);
    }
  });

  it('does not infer a condition from a plan code, duration or a different offer', () => {
    const st5k = offers.find(x => x.code === 'ST5K')!;
    const noExpiry = reviewedBasis({ ...st5k, benefits: [] })!;
    const noBilling = reviewedBasis({ ...sd90, eligibility: [] })!;
    const other = reviewedBasis(offers.find(x => x.code === 'SD100')!)!;
    for (const row of [noExpiry, noBilling, other]) {
      expect(row.cycleNote).toBeUndefined();
      expect(planCitation(row, site)).not.toMatch(/24 giờ|trả sau/);
    }
  });

  it('exports rounded full and half-use costs for both daily and shared allowances', () => {
    expect(costCsv([], site)).toBe('');
    const daily = reviewedBasis(sd90)!;
    const shared = reviewedBasis(offers.find(x => x.code === 'ST5K')!)!;
    const csv = costCsv([daily, shared], site);
    expect(csv.startsWith('\uFEFF')).toBe(true);
    const lines = csv.trimEnd().split('\r\n');
    expect(lines).toHaveLength(3);
    expect(lines[1]).toContain('"1,5 GB/ngày","3000","2000","4000"');
    expect(lines[2]).toContain('"500 MB","5000","10000","20000"');
    expect(lines[2]).toContain(shared.source);
    expect(lines[2]).toContain(site.origin + shared.path);
    expect(lines[0]).toContain('"Điều kiện thời hạn","Nguồn Viettel"');
    for (const [i, row] of [daily, shared].entries()) {
      expect(lines[i+1].endsWith(`"${row.cycleNote}","${row.source}","${site.origin + row.path}"`)).toBe(true);
    }
    expect(csv).not.toMatch(/sms:/i);
  });
});
