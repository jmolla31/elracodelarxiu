import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Articles: long-form writing about the archive. */
const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    author: z.string().optional(),
    tags: z.array(z.string()).default([]),
    categories: z.array(z.string()).default([]),
    /** Image shown in lists and social previews. Path under /public. */
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    /** Works from the archive that this article discusses. */
    works: z.array(reference('works')).default([]),
    toc: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

/** Works (obres): catalogue entries for scores held or studied by the archive. */
const works = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    composer: z.string(),
    composerYears: z.string().optional(),
    genre: z.string(),
    /** Free text, because archive dates are often approximate ("1909", "c. 1920"). */
    dated: z.string().optional(),
    dedication: z.string().optional(),
    /** What the archive holds: original, copy, parts… */
    holding: z.string().optional(),
    summary: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    recordings: z
      .array(
        z.object({
          title: z.string(),
          youtube: z.string().optional(),
          note: z.string().optional(),
        }),
      )
      .default([]),
  }),
});

/** Standalone pages (about, suggest changes). */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
});

export const collections = { posts, works, pages };
