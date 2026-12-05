# Decision: Self-host Cormorant Garamond and Inter from @fontsource

- Date: 2026-12-05
- Status: accepted
- Decided for the site groundwork task

## Context

The site needs Cormorant Garamond for headings and Inter for body text, with `font-display: swap`, and must not request Google Fonts or any other font CDN.

## Decision

Depend on `@fontsource/cormorant-garamond` and `@fontsource/inter`. Declare the faces in `src/styles/global.css`, pointing only at the Latin woff2 files:

- Cormorant Garamond, weight 600, normal
- Inter, weight 400, normal

Each `@font-face` sets `font-display: swap` and the Latin `unicode-range`. Vite copies those files into `/_astro/` with hashed names. Family names live in `src/styles/tokens.css` so a later design pass can change them in one file, as long as the `@font-face` names stay in step.

## Alternatives considered

- Importing the package stylesheets (`@fontsource/inter/latin-400.css` and the Cormorant equivalent). That also sets `font-display: swap`, but each file lists a woff fallback after the woff2, so the build would publish both. Declaring the faces ourselves keeps font-display in our source and publishes only woff2.
- Downloading CSS from Google Fonts or another CDN at runtime. That is a third-party request on every page, which this site does not allow except for Cloudflare Web Analytics.

## Consequences

- The lockfile pins the font files. A package upgrade that moves those paths fails the build and `src/lib/selfHostedFonts.test.ts`.
- Only the weights the placeholder uses are downloaded. More weights can be added as further `@font-face` rules when the design needs them.
- Browsers that do not support woff2 fall back to the stacks in `tokens.css`. Current browsers support woff2.
