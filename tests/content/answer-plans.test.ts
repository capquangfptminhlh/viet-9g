import { describe, expect, it } from 'vitest';
import { getPackageRoutes } from '../../src/data/package-routes';
import answers from '../../src/data/practical-answers.json';
import { createAnswerLinker } from '../../src/lib/answer-plans';

const offers = getPackageRoutes(undefined, new Date('2026-12-21T07:00:00Z'));
const link = createAnswerLinker(offers);

describe('Plan links in practical answers', () => {
  it('preserves punctuation, case and adjacent codes, linking each distinct offer once', () => {
    const text = 'So sánh sd90, 6SD90/12SD90 với SD90. Xem 5G10 và 5G20.';
    const parts = link(text, '/goi-cuoc/data');
    expect(parts.map(p => p.text).join('')).toBe(text);
    expect(parts.filter(p => p.href)).toEqual([
      { text: 'sd90', href: '/goi-cuoc/sd90' },
      { text: '6SD90', href: '/goi-cuoc/6sd90' },
      { text: '12SD90', href: '/goi-cuoc/12sd90' },
      { text: '5G10', href: '/goi-cuoc/5g10' },
      { text: '5G20', href: '/goi-cuoc/5g20' },
    ]);
  });

  it('does not substitute another code, split a URL or link to the current page', () => {
    const text = 'SD90, 5G160N, 36SD90, 5G10X, SD120_2, ốSD90 và https://www.viettel.vn/vx/di-dong/goi-data/5G10';
    expect(link(text, '/goi-cuoc/sd90/')).toEqual([{ text }]);
  });

  it('keeps the original wording when routes have expired or lack matching evidence', () => {
    const plan = offers.find(p => p.code === 'SD90')!;
    const expired = getPackageRoutes(undefined, new Date(plan.priceValidUntil));
    const text = 'Xem gói SD90.';
    for (const plans of [expired, [], [{ ...plan, priceVnd: plan.priceVnd + 1 }]]) {
      expect(createAnswerLinker(plans)(text, '/goi-cuoc/data')).toEqual([{ text }]);
    }
  });

  it('covers the known answer inventory without changing text or repeating links', () => {
    const paths = new Map(offers.map(plan => [plan.code, '/goi-cuoc/' + plan.id]));
    const covered = new Set<string>();
    for (const { id, path, answer } of answers) {
      const parts = link(answer, path);
      expect(parts.map(p => p.text).join(''), id).toBe(answer);
      const mentioned = new Set(answer.split(/[^\p{L}\p{M}\p{N}_]+/u).map(word => word.toUpperCase())
        .filter(code => paths.has(code) && paths.get(code) !== path));
      const links = parts.filter(p => p.href);
      expect(links.map(p => p.href), id).toEqual([...mentioned].map(code => paths.get(code)));
      if (links.length) covered.add(id);
    }
    expect(covered.size).toBeGreaterThanOrEqual(62);
  });
});
