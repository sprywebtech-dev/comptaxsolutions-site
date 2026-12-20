import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', (p) => !p.data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const postPath = (p: Post) => `/${p.id}/`;

/** Plain text of a post's Markdown/MDX body (headings included), as the original's excerpts used. */
export function plainText(body = ''): string {
  return body
    .replace(/^import .*$/gm, '')
    .replace(/<[^>]+\/?>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_`>]/g, '')
    .replace(/^\s*[-+]\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Card excerpt: the first 225 characters of the text, then "...". */
export function excerpt(p: Post, length = 225): string {
  const text = plainText(p.body);
  return text.length > length ? `${text.slice(0, length).trimEnd()} ...` : text;
}

/** Blog index excerpt: the first `words` words of the text, then "…". */
export function wordExcerpt(p: Post, words = 30): string {
  const list = plainText(p.body).split(' ');
  return list.length > words ? `${list.slice(0, words).join(' ')}…` : list.join(' ');
}

/** Previous (older) and next (newer) posts, for the post footer. */
export async function adjacentPosts(p: Post): Promise<{ prev?: Post; next?: Post }> {
  const posts = await getPosts();
  const i = posts.findIndex((x) => x.id === p.id);
  return { prev: posts[i + 1], next: posts[i - 1] };
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' });
