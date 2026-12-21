import { describe, expect, it } from 'vitest';
import { dailyGB, matchesPlan, availableAnswer } from '../../src/lib/plan-match';
import { hasCurrentReview } from '../../src/lib/plan-review';
import { getPackageRoutes } from '../../src/data/package-routes';
import sales from '../../src/data/plan-answers.json';
import proof from '../../src/data/plan-source-review.json';

const offer = { priceVnd: 90000, durationDays: 30, dataPerDay: '1,5 GB/ngày' };
const options = { budget: 90000, days: 30, daily: 1.5 };
const verified = getPackageRoutes(undefined,new Date('2026-12-21T05:00:00Z'));
const active = new Set(verified.map(x=>x.sourceUrl));
describe('Plan matching',()=>{
  it('keeps exact and inclusive bounds',()=>{
    expect(matchesPlan(offer,options)).toBe(true);
    expect(matchesPlan(offer,{days:0,budget:0,daily:0})).toBe(true);
    for (const change of [{days:7},{budget:70000},{daily:2}]) {
      expect(matchesPlan(offer,{...options,...change})).toBe(false);
    }
  });
  it('never turns a shared allowance into a daily promise',()=>{
    expect(dailyGB('1.5 GB/ngày')).toBe(1.5);
    expect(dailyGB('7 GB')).toBeNull();
    expect(matchesPlan({...offer,dataPerDay:undefined},options)).toBe(false);
    expect(matchesPlan({...offer,dataPerDay:undefined},{...options,daily:0})).toBe(true);
  });
  it('excludes expired or untrusted supporting offers',()=>{
    expect(sales.every(x=>availableAnswer(x.sources,active))).toBe(true);
    expect(availableAnswer([verified[0].sourceUrl],new Set())).toBe(false);
    expect(availableAnswer([],active)).toBe(false);
    expect(availableAnswer(['https://viettel.vn.example.com/goi-data/SD90'],active)).toBe(false);
  });
  it('requires the matching reviewed guide and a current offer for each citation',()=>{
    const g=proof.guides.find(x=>x.codes.length>1)!;
    const sources=g.codes.map(c=>verified.find(p=>p.code===c)!.sourceUrl);
    expect(hasCurrentReview(g.slug,sources,verified)).toBe(true);
    expect(hasCurrentReview(g.slug,sources,[])).toBe(false);
    expect(hasCurrentReview(g.slug,sources.slice(1),verified)).toBe(false);
    expect(hasCurrentReview('unknown',sources,verified)).toBe(false);
  });
});
