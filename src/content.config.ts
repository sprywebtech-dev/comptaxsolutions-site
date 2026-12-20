import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Published articles (src/content/blog), served at /<slug>/ like the original WordPress posts.
// Use .mdx when a post needs a component (e.g. Figure).
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      metaTitle: z.string().optional(),
      description: z.string().optional(),
      draft: z.boolean().default(false),
      categories: z.array(z.object({ name: z.string(), slug: z.string() })).default([]),
      tags: z.array(z.string()).default([]),
      image: image(),
      imageAlt: z.string(),
    }),
});

export const collections = { blog };
