import type { APIContext } from 'astro';
import { postsFeed } from '../../lib/feed';
export const GET = (context: APIContext) => postsFeed(context);
