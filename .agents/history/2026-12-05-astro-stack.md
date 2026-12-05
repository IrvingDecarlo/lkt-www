# Decision: Astro, TypeScript, and Vitest

- Date: 2026-12-05
- Status: accepted
- Approved by: Irving Decarlo

## Context

lunakyte.com is Lunakyte's public website and its entry for Grok for Builders. The site needs static hosting on Cloudflare Pages, good defaults for a marketing site, and logic that CI can unit-test.

## Decision

Use Astro with TypeScript (strict) and Vitest. Emit a static site (`output: 'static'`) and publish `dist/` on Cloudflare Pages.

## Alternatives considered

- Plain HTML. Shared layout and head markup would be copied on every page, and there would be little application logic to unit-test.
- A Vue SPA. A client-rendered app is heavier and worse for SEO on a marketing site.

## Consequences

- Pages are static HTML by default. Vue islands remain possible later for interactive parts, without turning the site into a SPA.
- Unit tests run in Vitest. End-to-end tests are out of scope.
- Node.js 26 (Active LTS), currently 26.14.0, is pinned in `.nvmrc` and `engines`.
- `npm run check` uses `@astrojs/check`, which peers TypeScript 5 or 6. The project uses TypeScript 6.0.3 so the checker stays inside that range. TypeScript 7 is the current npm `latest` and is not used until the checker accepts it.
