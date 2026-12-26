import { describe, expect, it } from 'vitest';
import { candidate, draftDirectory } from '../../scripts/draft-candidate.mjs';

describe('draft preview isolation', () => {
  const doc = '---\ntitle: "One: example"\ndescription: Example\ndate: 2026-01-01\nillustration: /images/guides/example.svg\n---\nBody';
  const owner = 'Canonical đề xuất: /posts/example';
  it('binds a draft to one route and one local illustration', () => {
    expect(candidate(doc,owner).path).toBe('/posts/example');
    expect(candidate(doc,owner.replace('/posts','https://www.tracuugoicuoc.com/posts')).slug).toBe('example');
  });
  it('rejects mismatched assets, ambiguous paths and traversal', () => {
    expect(()=>candidate(doc.replace('example.svg','other.svg'),owner)).toThrow();
    for (const value of ['',owner+'\n'+owner,owner+'/../x',owner+'?x']) {
      expect(()=>candidate(doc,value)).toThrow();
    }
  });
  it('never combines scheduled slots', () => {
    const dir='docs/editorial-drafts/2026-01-01-07';
    expect(draftDirectory([dir+'/article.md',dir+'/research.md'])).toBe(dir);
    expect(()=>draftDirectory([dir+'/article.md',dir.replace('-07','-13')+'/article.md'])).toThrow();
    expect(()=>draftDirectory(['docs/editorial-drafts/../other'])).toThrow();
  });
});
