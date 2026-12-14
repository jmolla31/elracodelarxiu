import type { APIContext } from 'astro';
import { postsFeed } from '../lib/feed';
// Same address as the Hugo feed, so existing subscribers keep working.
export const GET = (context: APIContext) => postsFeed(context);
