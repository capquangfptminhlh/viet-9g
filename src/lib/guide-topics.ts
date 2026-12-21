import catalog from '../data/guide-topics.json';
import { guideRedirects } from '../data/guide-redirects.mjs';

export type GuideTopic = Readonly<{
  id: string;
  label: string;
  description: string;
  featured: readonly string[];
}>;

// Featured guides already belong to their topic. List each remaining slug once in "other".
const bySlug = new Map<string, GuideTopic>();
export const guideTopics: readonly GuideTopic[] = catalog.topics.map(({ other, ...topic }) => {
  for (const slug of [...topic.featured, ...other]) {
    if (bySlug.has(slug)) throw new Error(`Duplicate guide topic assignment: ${slug}`);
    bySlug.set(slug, topic);
  }
  return topic;
});

for (const [alias, primary] of Object.entries(guideRedirects)) {
  const topic = bySlug.get(primary);
  if (topic) bySlug.set(alias, topic);
}

const fallback = guideTopics.find(topic => topic.id === catalog.fallback);
if (!fallback) throw new Error('Missing default guide topic');

// Keep a new article in the listing even if its editorial group is still pending.
export const topicFor = (slug: string): GuideTopic => bySlug.get(slug) ?? fallback;
