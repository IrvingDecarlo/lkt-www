# Lunakyte website

## Purpose

Lunakyte's public website (lunakyte.com). It is also Lunakyte's entry for Grok for Builders.

## What exists now

Static Astro site (`output: 'static'`) published from `dist/` on Cloudflare Pages. Content and visual design are still to be decided. The home page is a placeholder: the heading "Lunakyte, coming soon", on the night-sky background, in the heading face.

### Design tokens

Starter tokens live only in `src/styles/tokens.css`, as CSS custom properties:

- Night-sky gradient from `#05031a` to `#0e0848`
- Indigo `#1c0e9e`
- White text `#ffffff`
- Heading family Cormorant Garamond, body family Inter

`src/styles/global.css` imports that file and applies it. Replace `tokens.css` when the designer delivers final values. Family names there have to match the `@font-face` rules in `global.css`.

### Fonts

Cormorant Garamond (headings, weight 600) and Inter (body, weight 400) are self-hosted. `global.css` points at the Latin woff2 files from the `@fontsource` packages and sets `font-display: swap`. Pages do not request Google Fonts or any other font CDN. See [the font decision](../history/2026-12-05-self-hosted-fonts.md).

### SEO and link previews

`BaseLayout` renders the document title, meta description, canonical URL, Open Graph tags (`og:title`, `og:description`, `og:type`, `og:url`, `og:image` at 1200×630), and a Twitter `summary_large_image` card. Tag values come from `buildHeadTags` in `src/lib/pageMeta.ts`.

Defaults, until real copy exists:

- Title: `Lunakyte`
- Description: `Lunakyte, coming soon`
- Image: `public/og-placeholder.png` (a night-sky gradient with the word LUNAKYTE)

The canonical origin is `https://lunakyte.com` (`site` in `astro.config.mjs`, and the default in the meta util). A page title is shown as `{title} · Lunakyte`.

### Cloudflare

`public/_headers` sets a content security policy with no `unsafe-inline`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, a restrictive `Permissions-Policy`, `frame-ancestors 'none'` with `X-Frame-Options: DENY`, and `Cache-Control: public, max-age=31536000, immutable` for `/_astro/*`. Styles stay in those hashed files because `build.inlineStylesheets` is `never`. See [the CSP decision](../history/2026-12-05-content-security-policy.md).

Cloudflare Web Analytics is an external script at the end of `BaseLayout` (`is:inline`, so Astro does not bundle it). It is on every page that uses the layout, including the 404.

### 404

`src/pages/404.astro` builds `404.html`. It uses the base layout, says "Lost in the night sky. This page doesn't exist.", and links back to the home page.

### Motion

`global.css` turns on smooth scrolling. Under `prefers-reduced-motion: reduce` it shortens animation and transition durations and turns smooth scrolling off. That is groundwork for a later scroll intro. No intro is implemented yet.

### Placeholder icon

`public/favicon.ico` and `public/favicon.svg` are a night-sky crescent so browsers do not request a missing icon. They are placeholders, same as the social image.
