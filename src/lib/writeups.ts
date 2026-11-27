import { getCollection } from 'astro:content';

/** Published write-ups (drafts hidden in production), newest first. */
export async function getWriteups() {
  const all = await getCollection('writeups', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/** Rough reading time from the raw Markdown body. */
export const readingTime = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 220));
