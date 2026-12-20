import { defineCollection, z } from 'astro:content';

const postsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    date: z.date().optional(),
    pubDate: z.coerce.date().optional(),
    illustration: z.string().regex(/^\/images\/guides\/[a-z0-9-]+\.svg$/).optional(),
    updatedDate: z.coerce.date().optional(),
  }).transform(data => ({ ...data, date: data.date ?? data.pubDate })),
});

export const collections = {
  'posts': postsCollection,
};
