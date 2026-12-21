import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { guideRedirects, isPrimaryGuide } from '../../src/data/guide-redirects.mjs';
import catalog from '../../src/data/guide-topics.json';
import { guideTopics, topicFor } from '../../src/lib/guide-topics';

const posts = readdirSync('src/content/posts')
  .filter(file => file.endsWith('.md'))
  .map(file => file.slice(0, -3))
  .filter(slug => isPrimaryGuide({ slug }));

describe('Guide topics', () => {
  it('offers distinct, linkable topics and two to four primary guides per topic', () => {
    expect(new Set(guideTopics.map(topic => topic.id)).size).toBe(guideTopics.length);
    expect(new Set(guideTopics.map(topic => topic.label)).size).toBe(guideTopics.length);
    for (const topic of guideTopics) {
      expect(topic.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(topic.label.trim()).not.toBe('');
      expect(topic.description.trim()).not.toBe('');
      expect(topic.featured.length).toBeGreaterThanOrEqual(2);
      expect(topic.featured.length).toBeLessThanOrEqual(4);
      for (const slug of topic.featured) {
        expect(posts).toContain(slug);
        expect(topicFor(slug)).toBe(topic);
      }
    }
  });

  it('avoids duplicate or stale assignments and keeps every published guide reachable', () => {
    const seen = new Map<string, string>();
    for (const group of catalog.topics) {
      for (const slug of [...group.featured, ...group.other]) {
        expect(seen.has(slug), slug).toBe(false);
        expect(posts, slug).toContain(slug);
        seen.set(slug, group.id);
      }
    }
    for (const slug of posts) {
      expect(topicFor(slug).id, slug).toBe(seen.get(slug) ?? catalog.fallback);
    }
  });

  it('keeps aliases in their primary topic without listing them as separate guides', () => {
    for (const [alias, primary] of Object.entries(guideRedirects)) {
      expect(topicFor(alias)).toBe(topicFor(primary));
    }
  });

  it('keeps future guides discoverable until an editor assigns a topic', () => {
    const fallback = guideTopics.find(group => group.id === catalog.fallback);
    expect(fallback).toBeDefined();
    for (const missing of ['future-guide', '', '__proto__', 'constructor']) {
      expect(topicFor(missing)).toBe(fallback);
    }
  });
});
