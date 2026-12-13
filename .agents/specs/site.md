# Lunakyte website

## Purpose

Lunakyte's public website (lunakyte.com). It is also Lunakyte's entry for Grok for Builders.

## What exists now

Static Astro site (`output: 'static'`) published from `dist/` on Cloudflare Pages. The home page is one screen of four sections, then a footer:

1. Intro. Wordmark, tagline, night sky, moon and kite, stars.
2. Mission, then How we work (three cards).
3. Projects. Games and Software tabs. Games shows Men at Arms. Software is one muted line. See [the projects decision](../history/2026-12-13-projects-section.md).
4. Team. Irving Decarlo and eight AI agents, each agent labeled "AI agent". Quill's role is Research. Iris's role is Visual Design. Lyra is Audio Design. The roster change is in [the team roster decision](../history/2026-12-12-team-roster.md). The research agent's name is in [the Quill decision](../history/2026-12-12-research-agent-quill.md).

Copy, the roster, and the motion rules are in [the site-build decision](../history/2026-12-05-site-build.md). Iris's tokens live in `src/styles/tokens.css`.

### Design tokens

Tokens are CSS custom properties in `src/styles/tokens.css`:

- Night `#05031a` and `#0e0848`, indigo `#1c0e9e`
- Moon `#f4f2ff`, halo `#8f86ff`
- Text `#f3f1ff`, muted `#cfcaff`
- Heading family Cormorant Garamond, body family Inter

`src/styles/global.css` imports that file and declares the faces. `src/styles/site.css` is the page layout. Family names in the token file have to match the `@font-face` rules.

### Fonts

Cormorant Garamond (500, 500 italic, 600) and Inter (400) are self-hosted. `global.css` points at the Latin woff2 files from the `@fontsource` packages and sets `font-display: swap`. Pages do not request Google Fonts or any other font CDN. See [the font decision](../history/2026-12-05-self-hosted-fonts.md).

### SEO and link previews

`BaseLayout` renders the document title, meta description, canonical URL, Open Graph tags (`og:title`, `og:description`, `og:type`, `og:url`, `og:image` at 1200×630), and a Twitter `summary_large_image` card. Tag values come from `buildHeadTags` in `src/lib/pageMeta.ts`.

Home page:

- Title: `Lunakyte · Where ideas take flight` (exact, not suffixed again)
- Description: `Lunakyte is an independent studio working with AI openly to build software and games people genuinely enjoy and trust.`
- Image: `public/lunakyte-og-1200x630.png`

The canonical origin is `https://lunakyte.com` (`site` in `astro.config.mjs`, and the default in the meta util). A page title is shown as `{title} · Lunakyte`, unless the page asks for an exact title.

### Cloudflare

`public/_headers` sets a content security policy with no `unsafe-inline`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, a restrictive `Permissions-Policy`, `frame-ancestors 'none'` with `X-Frame-Options: DENY`, and `Cache-Control: public, max-age=31536000, immutable` for `/_astro/*`. Styles and the motion script stay in those hashed files. `build.inlineStylesheets` is `never`, and `vite.build.assetsInlineLimit` is `0`, so a small script is not written into the HTML. See [the CSP decision](../history/2026-12-05-content-security-policy.md) and [the site-build decision](../history/2026-12-05-site-build.md).

Cloudflare Web Analytics is an external script at the end of `BaseLayout` (`is:inline`, so Astro does not bundle it). It is on every page that uses the layout, including the 404.

### 404

`src/pages/404.astro` builds `404.html`. It uses the base layout and the night-sky styling, says "Lost in the night sky. This page doesn't exist.", and links "Back to home".

### Motion

The intro is pinned for one viewport. Scrolling that viewport fades it and slides the wordmark up; the moon moves less. Sections fade up 16px over 600ms as they enter. Only transform and opacity animate.

`global.css` turns on smooth scrolling. Under `prefers-reduced-motion: reduce` it shortens animation and transition durations and turns smooth scrolling off. The intro is the exception: it crossfades on opacity over 300ms, with no slide and no parallax, and sections appear without moving.
