import { getCollection, type CollectionEntry } from 'astro:content';
import { termSlug } from './site';

export type Post = CollectionEntry<'posts'>;
export type Work = CollectionEntry<'works'>;

/** Published posts, newest first. Drafts show only in `astro dev`. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getWorks(): Promise<Work[]> {
  const works = await getCollection('works');
  return works.sort((a, b) => a.data.title.localeCompare(b.data.title, 'ca'));
}

/** Posts that discuss a given work. */
export async function postsForWork(workId: string): Promise<Post[]> {
  return (await getPosts()).filter((p) => p.data.works.some((w) => w.id === workId));
}

/** Every term in a taxonomy with its posts, sorted by name. */
export async function getTerms(field: 'tags' | 'categories') {
  const map = new Map<string, { label: string; slug: string; posts: Post[] }>();
  for (const post of await getPosts()) {
    for (const label of post.data[field]) {
      const slug = termSlug(label);
      const entry = map.get(slug) ?? { label, slug, posts: [] };
      entry.posts.push(post);
      map.set(slug, entry);
    }
  }
  return [...map.values()].sort((a, b) => a.label.localeCompare(b.label, 'ca'));
}

export function readingMinutes(body = ''): number {
  const words = body.replace(/<[^>]+>|import .*\n/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
