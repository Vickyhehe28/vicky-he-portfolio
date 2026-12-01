import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'journal'>;

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('journal', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Each tag uses the colour of a nav item. */
export const tagColor: Record<Post['data']['tag'], 'tomato' | 'green' | 'cobalt'> = {
  process: 'tomato',
  updates: 'green',
  'photo diary': 'cobalt',
};

/** "NOV 2026" */
export const monthYear = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' }).toUpperCase();

/** Rough reading time from the markdown body (about 200 words a minute). */
export const readTime = (post: Post) => {
  const words = (post.body ?? '')
    .replace(/^(import|export) .*$/gm, '') // MDX imports
    .replace(/<[^>]+>/g, '') // components like <Image />
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '').split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
};

export const coverSrc = (post: Post) => post.data.cover?.src ?? post.data.coverSrc;
