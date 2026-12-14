# El Racó de l'Arxiu

Website of the archive of the Unió Artística Musical d'Ontinyent: <https://elracodelarxiu.com>.
Built with [Astro](https://astro.build) and MDX, styled with the UAM brand guide (dark theme), hosted on Cloudflare Pages.

## Develop

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # static site + search index in dist/
npm run preview    # serve dist/ (search works here, not in dev)
npm run check      # type-check templates and content
```

Node 22 or newer.

## Content

| What | Where | Notes |
|---|---|---|
| Articles | `src/content/posts/*.mdx` | URL `/posts/<file name>/`. Frontmatter schema in `src/content.config.ts`. |
| Works (obres) | `src/content/works/*.md` | Catalogue entries: composer, genre, date, what the archive holds, recordings. URL `/obres/<file name>/`. |
| Pages | `src/content/pages/*.md` | About and Suggest changes. |
| Images, fonts | `public/` | Served from the site root, e.g. `/images/foo.jpg`. |
| Raw drafts | `source_docs/` | Turned into articles by the BlogEditor agent (`.github/agents/`). |

Link an article to the works it discusses with `works: ["work-id"]` in its frontmatter. The work page then lists the article, and the article links back to the work.

Embeds for MDX articles live in `src/components/embeds/`: `YouTube`, `Instagram`, `Figure`, `Audio`.

Adding a new kind of content (people, recordings, documents…) means adding a collection in `src/content.config.ts`, a folder under `src/content/`, and routes under `src/pages/`.

## Design

Tokens and rules come from the brand guide (`C:\Dev\brand-guide`, `AGENTS.md`): Weissenhof Grotesk only, only `h1` bold, gold `#c6b300` only for links, focus, metadata and rules. Global styles are in `src/styles/`. The five-line stave behind the home headline is the one decorative device; keep the rest quiet.

## Deploy

Cloudflare Pages project `elracodelarxiu`, production branch `master`; every other branch gets a preview at `https://<branch>.elracodelarxiu.pages.dev`.

Build settings:

- Build command: `npm run build`
- Output directory: `dist`
- Environment: `NODE_VERSION=22`

`public/_redirects` keeps the old Hugo addresses (pagination, per-tag feeds, `sitemap.xml`) working.
