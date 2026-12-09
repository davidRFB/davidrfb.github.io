import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      kind: z.enum(['product', 'research', 'lab']),
      order: z.number(),
      role: z.string(),
      period: z.string(),
      url: z.string().url().optional(),
      urlLabel: z.string().optional(),
      repo: z.string().url().optional(),
      stack: z.array(z.string()),
      highlights: z.array(z.string()),
      image: image().optional(),
      imageAlt: z.string().optional(),
      // Shown instead of a screenshot when there's no public product to capture.
      stat: z.object({ value: z.string(), label: z.string() }).optional(),
    }),
});

const writing = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/writing' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      description: z.string(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      featured: z.boolean().default(false),
      series: z.string().optional(),
    }),
});

export const collections = { work, writing };
