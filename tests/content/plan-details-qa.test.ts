import { describe, it, expect } from 'vitest';
import { getPackageRoutes } from '../../src/data/package-routes';
import { planQuestions } from '../../src/lib/plan-details-qa';

const plans = getPackageRoutes(undefined, new Date('2026-12-21T06:00:00Z'));
const all = plans.flatMap(p=>planQuestions(p));
const find = (id:string) => all.filter(x=>x.id===id);
const examples = (code:string) => planQuestions(plans.find(p=>p.code===code)!);
describe('Plan details and usage',()=>{
  it('ties all examples to active offers and keeps anchors unique on each page',()=>{
    expect(plans).toHaveLength(38);
    expect(new Set(find('vi-du-su-dung').map(x=>x.question)).size).toBe(38);
    for(const p of plans) {
      const ids=planQuestions(p).map(x=>x.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(ids.includes('data-con-lai')).toBe(Boolean(p.dataPerDay));
      expect(ids.includes('noi-dung-tv360')).toBe(p.benefits.some(x=>x.includes('TV360')));
    }
  });
  it('distinguishes limited evidence from an entitlement',()=>{
    expect(find('data-con-lai')).toHaveLength(31);
    expect(find('data-ca-ky')).toHaveLength(5);
    expect(examples('5G40').find(x=>x.id==='data-ca-ky')?.answer).toContain('còn 13 GB cho 6 ngày sau');
    expect(find('data-con-lai').every(x=>x.answer.includes('chưa xác nhận cộng dồn'))).toBe(true);
    expect(find('noi-dung-tv360')).toHaveLength(23);
    expect(find('phut-goi')).toHaveLength(7);
    expect(find('imuzik-het-han')).toHaveLength(1);
    expect(examples('5G22').find(x=>x.id==='imuzik-het-han')?.answer).toContain('Chưa thấy nêu phí riêng');
    expect(examples('5GVS80').find(x=>x.id==='noi-dung-tv360')?.answer).toContain('Serie A');
    expect(examples('SD100').find(x=>x.id==='noi-dung-tv360')?.answer).not.toContain('Serie A');
  });
  it('does not attach examples to a changed price, term, quota, offer or unavailable entitlement',()=>{
    const plan = plans.find(x=>x.code==='SD100')!;
    for(const change of [{priceVnd:1},{durationDays:2},{dataLimit:'1 GB'},{code:'SD90'},{sourceUrl:'https://example.org/'},{benefits:[]}]){
      expect(planQuestions({...plan,...change})).toEqual([]);
    }
    expect(planQuestions({...plan,benefits:plan.benefits.filter(x=>!x.includes('TV360'))}).some(x=>x.id==='noi-dung-tv360')).toBe(false);
  });
});
