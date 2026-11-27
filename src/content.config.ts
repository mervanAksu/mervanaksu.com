import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every Markdown file in src/content/writeups becomes a write-up.
// Files whose name starts with "_" (like _TEMPLATE.md) are ignored.
const writeups = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/writeups' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    // MITRE ATT&CK technique IDs covered by this write-up, e.g. ["T1110"].
    // They light up the matching cells of the coverage map on the home page.
    attack: z.array(z.string()).default([]),
    // Case summary box at the top of the post (all optional).
    scenario: z.string().optional(),
    dataSources: z.string().optional(),
    verdict: z.string().optional(),
    // Link to the copy on Medium, once imported there.
    medium: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writeups };
