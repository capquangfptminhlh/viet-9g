import { describe, expect, it } from 'vitest';
import answers from '../../src/data/practical-answers.json';
import comparisons from '../../src/data/plan-comparisons.json';

describe('Practical answers and comparisons', () => {
  it('has distinct fragment identifiers, readable questions and safe references', () => {
    expect(new Set(answers.map(q=>q.id)).size).toBe(answers.length);
    expect(new Set(answers.map(q=>q.question)).size).toBe(answers.length);
    for (const q of answers) {
      expect(q.id).toMatch(/^giai-dap-\d+$/);
      expect(q.path).toMatch(/^\/(?!\/)[\p{L}\p{M}\d\-/]+$/u);
      expect(q.answer.length).toBeGreaterThan(100);
      for (const url of q.sources) expect(new URL(url).protocol).toBe('https:');
    }
  });
  it('includes both members of the previously unpaired offers', () => {
    for (const [a,b] of [['6sd100','12sd100'],['6sd150','12sd150'],['sd120','st150k']]) {
      expect(comparisons.some(({first,second})=> first==='/goi-cuoc/'+a && second==='/goi-cuoc/'+b)).toBe(true);
    }
  });
});
