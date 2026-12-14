import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from './content';
import { SITE } from './site';

export async function postsFeed(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site!,
    trailingSlash: true,
    customData: `<language>${SITE.lang}</language>`,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/posts/${p.id}/`,
      categories: [...p.data.categories, ...p.data.tags],
      author: p.data.author,
    })),
  });
}
