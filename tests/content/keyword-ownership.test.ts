import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import corpus from '../../src/data/guide-search-index.json';
import intents from '../../src/data/topic-intents.json';
import { guideSearch, plainText } from '../../src/lib/guide-search';

// These editorial CSVs have one record per line. Reasons and questions can contain commas.
function rows(file: string) {
  const csv = readFileSync('.website-os/evidence/' + file + '.csv', 'utf8').trim().split(/\r?\n/);
  const fields = csv.shift()!.split(',');
  return csv.map(line => {
    const cells = [...(',' + line).matchAll(/,(?:"((?:[^"]|"")*)"|([^,]*))/g)]
      .map(m => (m[1] ?? m[2]).replace(/""/g, '"'));
    expect(cells.length, line).toBe(fields.length);
    return Object.fromEntries(fields.map((key, i) => [key, cells[i]]));
  }).filter(row => row.status !== 'HOLD');
}

describe('Published keyword ownership', () => {
  const owners = rows('url-ownership-map');
  const keywords = rows('keyword-intent-map');
  const find = guideSearch(corpus);
  const base = 'https://www.tracuugoicuoc.com';
  const targets = new Set(corpus.map(item => base + item.path.split('#')[0]));

  it('assigns every searchable page a unique cluster, primary query and matching canonical URL', () => {
    expect(new Set(owners.map(x => x.target_url))).toEqual(targets);
    expect(new Set(keywords.map(x => x.target_url))).toEqual(targets);
    expect(owners).toHaveLength(targets.size);
    expect(keywords).toHaveLength(targets.size);
    expect(new Set(keywords.map(x => plainText(x.keyword))).size).toBe(targets.size);
    expect(new Set(keywords.map(x => x.cluster_id)).size).toBe(targets.size);
    for (const {target_url, primary_intent, cluster_id} of keywords) {
      expect(owners.find(x => x.target_url === target_url)).toMatchObject({
        primary_intent, cluster_id, canonical_owner: 'YES', indexability: 'INDEXABLE'
      });
    }
  });

  it('finds the assigned URL through every mapped query, including unaccented forms', () => {
    const assignments = new Map<string, string>();
    for (const row of keywords) {
      const terms = row.query_pattern.split(' | ').map(plainText);
      expect(terms).toContain(plainText(row.keyword));
      for (const q of terms) {
        expect(q).not.toBe('');
        expect(assignments.get(q) ?? row.target_url, q).toBe(row.target_url);
        assignments.set(q, row.target_url);
        expect(find(q).map(x => base + x.path.split('#')[0]), q).toContain(row.target_url);
      }
    }
  });

  it('puts the right topic first for each primary and supporting query', () => {
    for (const topic of intents) {
      const path = '/tin-tuc/' + topic.id;
      const terms = [topic.keyword, ...topic.secondary];
      expect(keywords.find(x => x.target_url === base + path)?.query_pattern).toBe(terms.join(' | '));
      for (const q of terms) expect(find(q)[0]?.path, q).toBe(path);
    }
  });
});
