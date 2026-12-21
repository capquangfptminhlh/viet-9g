import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import intents from '../../src/data/topic-intents.json';
import { guideSearch, plainText } from '../../src/lib/guide-search';
import { guideTopics } from '../../src/lib/guide-topics';

const terms = intents.flatMap(({ keyword, secondary }) => [keyword, ...secondary]);
const postSlugs = new Set(readdirSync('src/content/posts')
  .filter(file => file.endsWith('.md'))
  .map(file => plainText(file.slice(0, -3))));

describe('Guide topic intents', () => {
  it('matches each published topic once and gives it a distinct title and answer', () => {
    expect(intents.map(row => row.id).sort()).toEqual(guideTopics.map(topic => topic.id).sort());
    for (const key of ['title', 'question', 'answer'] as const) {
      const values = intents.map(row => plainText(row[key]));
      expect(values).not.toContain('');
      expect(new Set(values).size, key).toBe(intents.length);
    }
    for (const row of intents) {
      expect(plainText(row.title)).toContain(plainText(row.keyword));
      expect(row.question).toMatch(/\?$/);
      expect(row.steps.length).toBeGreaterThanOrEqual(2);
      expect(row.steps.map(plainText)).not.toContain('');
      expect(new Set(row.steps.map(plainText)).size).toBe(row.steps.length);
    }
  });

  it('keeps the primary and four supporting queries per topic distinct from post slugs', () => {
    for (const row of intents) expect(row.secondary, row.id).toHaveLength(4);
    expect(new Set(terms.map(plainText)).size).toBe(terms.length);
    for (const term of terms) {
      expect(plainText(term)).not.toBe('');
      expect(postSlugs.has(plainText(term)), term).toBe(false);
    }
  });

  it('resolves unaccented topic queries without returning a competing topic', () => {
    const links = intents.map(row => ({
      path: '/tin-tuc/' + row.id,
      label: row.title,
      terms: [row.keyword, ...row.secondary]
    }));
    const search = guideSearch(links);
    for (const link of links) {
      for (const term of link.terms) {
        expect(search(plainText(term)), term).toEqual([link]);
      }
    }
    expect(search('  ')).toEqual([]);
  });
});
