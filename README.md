# lkt-www

Public website for [Lunakyte](https://lunakyte.com), and Lunakyte's entry for Grok for Builders. Static [Astro](https://astro.build/) site deployed to Cloudflare Pages (`dist/`).

The home page is the night-sky intro, mission, and team. Agent instructions are in [`.agents/README.md`](.agents/README.md). The site spec is [`.agents/specs/site.md`](.agents/specs/site.md).

## Setup

Node.js 26.14.0 (see `.nvmrc`).

```sh
npm install
npm run dev
```

The dev server starts at `http://localhost:4321`.

## Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Start the local dev server |
| `npm run check` | Type-check with `astro check` |
| `npm test` | Run unit tests (Vitest) |
| `npm run build` | Build the static site to `./dist/` |
| `npm run preview` | Preview the production build locally |
