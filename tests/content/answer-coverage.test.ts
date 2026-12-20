import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import groups from '../../src/data/guide-answers.json';
import comparisons from '../../src/data/plan-comparisons.json';
import provinces from '../../src/data/province-guides.json';

describe('Navigation from editorial answers', () => {
  it('keeps stable question anchors and links to first-party documents', () => {
    const answers = groups.flatMap(group => group.items);
    expect(answers.length).toBeGreaterThanOrEqual(90);
    expect(new Set(answers.map(item => item.id)).size).toBe(answers.length);
    expect(new Set(answers.map(item => item.q)).size).toBe(answers.length);
    for (const { q, a, path } of answers) {
      expect(q.endsWith('?') && a.trim().length > 50).toBe(true);
      expect(path).toMatch(/^\/(?!\/)[\p{L}\p{M}\d\-/#]*$/u);
    }
  });

  it('uses distinct comparisons with two different package links', () => {
    const pairs = new Set<string>();
    for (const {first, second, q, a} of comparisons) {
      expect(first).not.toBe(second);
      expect(q).toContain('?');
      expect(a).toMatch(/\d/);
      for (const url of [first,second]) expect(url).toMatch(/^\/goi-cuoc\/[a-z\d-]+$/);
      pairs.add([first,second].sort().join('|'));
    }
    expect(pairs.size).toBe(comparisons.length);
  });

  it('ties every province guide to one section in the lookup', () => {
    const template = readFileSync('src/data/tra-cuu-dia-phuong.html', 'utf8');
    const anchors = [...template.matchAll(/<section class="vn-card" id="([a-z0-9-]+)"/g)].map(m => m[1]);
    expect(provinces.map(p => p.slug).sort()).toEqual(anchors.sort());
    expect(new Set(provinces.map(p => p.body)).size).toBe(34);
  });
});
