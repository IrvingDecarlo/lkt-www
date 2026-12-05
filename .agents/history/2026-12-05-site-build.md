# Decision: Build the lunakyte.com page on the groundwork

- Date: 2026-12-05
- Status: accepted
- Decided for the full site build

## Context

The groundwork on `dev` is a static Astro site: night-sky tokens, self-hosted Cormorant Garamond 600 and Inter 400, the head-tag util, a strict content security policy with no `unsafe-inline`, a 404, the Cloudflare analytics beacon, and a reduced-motion baseline. Iris's spec and mockups define the real page: intro, mission and how we work, team, footer.

## Decision

Ship that page from `src/pages/index.astro`, with copy and the team roster in `src/lib/siteCopy.ts` and `src/lib/team.ts` so the strings and the "AI agent" labels are unit-tested.

The home document title is `Lunakyte · Where ideas take flight`. `buildPageTitle` takes an `exact` flag so that title is not suffixed with the site name a second time. The default description and the default Open Graph image are the real ones (`public/lunakyte-og-1200x630.png`, 1200×630). The head util still turns those paths into absolute `https://lunakyte.com/...` URLs.

Tokens in `src/styles/tokens.css` are Iris's values. Three more Latin woff2 faces are self-hosted the same way as the original two: Cormorant Garamond 500, 500 italic, and the existing 600. Inter stays at 400.

Portraits live in `src/assets/team/` and are emitted by Astro's `Picture` component as AVIF and WebP, with width and height set and `loading="lazy"`. The moon and stars are the supplied SVGs. The moon is preloaded; the two faces used in the intro are preloaded.

The intro is a sticky first viewport. While that viewport scrolls, a CSS view timeline fades the intro and moves the wordmark `translateY(-30%)`. The moon moves `translateY(-8%)`, which is less distance than the wordmark, so it lags. Browsers without scroll timelines get the same transform and opacity from the Web Animations API in `src/scripts/motion.ts`. Sections fade up 16px over 600ms when they enter, by adding a class. `prefers-reduced-motion` drops the sticky travel and the slide. The intro then crossfades on opacity over 300ms, and sections do not move.

## Alternatives considered

- Inline the small motion script. Vite's default asset inline limit (4096 bytes) was doing that, and `script-src 'self'` blocks an inline module. `vite.build.assetsInlineLimit` is `0`, so the script is an external `/_astro/` file. The same limit would otherwise inline a small SVG as a `data:` URL, which `img-src 'self'` would block.
- Let Lightning CSS merge `animation-timeline` into the `animation` shorthand. Chrome drops that shorthand, so the intro never faded. `vite.build.cssTarget` is `chrome111`, which keeps the longhands Chrome does apply.
- Drive the fallback by writing `element.style`. That is an inline style and fails the policy. The Web Animations API does not write a style attribute.

## Consequences

- The reduced-motion baseline still shortens every animation to `0.01ms`. The intro crossfade is a more specific `300ms` transition on opacity, so it survives that rule. There is no slide and no parallax in that mode.
- The footer mark is the moon illustration at 28px. The brand-mark file the mockup referenced was not in the handoff.
- The founder card says "Human", from the mockup. Agents say "AI agent".
- The tagline includes the period used on the mockup and the link-preview image.
- Local Lighthouse on the production build, with the content security policy applied, scored Performance 99, Accessibility 100, Best Practices 96, SEO 100. The Best Practices deduction is the analytics beacon's CORS rejection of `http://127.0.0.1` with a port. That request is allowed by the policy. No content-security-policy console violation fired. On `https://lunakyte.com` the beacon's allow-list matches the origin.
- Pill text is 12px. The mockup uses 11px. 12px stays on the legible-type floor the SEO audit checks.
