# Decision: Strict content security policy, no unsafe-inline

- Date: 2026-12-05
- Status: accepted
- Decided for the site groundwork task

## Context

Cloudflare Pages needs a content security policy that allows only `'self'`, plus `https://static.cloudflareinsights.com` for scripts and `https://cloudflareinsights.com` for connections. The analytics beacon is loaded from the first host and sends to `https://cloudflareinsights.com/cdn-cgi/rum`. It does not use `eval`.

Astro's default `build.inlineStylesheets: 'auto'` inlines a small stylesheet as a `<style>` element. That element is blocked unless `style-src` includes `'unsafe-inline'` or a hash of the exact CSS.

## Decision

Set `build.inlineStylesheets` to `'never'` in `astro.config.mjs`. Production CSS is a hashed file under `/_astro/`, covered by `style-src 'self'` and by the immutable cache rule on `/_astro/*`.

`public/_headers` then uses:

- `default-src 'self'`
- `script-src 'self' https://static.cloudflareinsights.com`
- `style-src 'self'`, `img-src 'self'`, `font-src 'self'`
- `connect-src 'self' https://cloudflareinsights.com`
- `frame-ancestors 'none'`, plus `X-Frame-Options: DENY`
- `frame-src 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`

The analytics tag in `BaseLayout` is `is:inline`, so Astro leaves the external `src` alone and does not bundle the beacon. There is no inline script to allow. `'unsafe-inline'` and `'unsafe-eval'` are not in the policy.

## Alternatives considered

- `style-src 'unsafe-inline'`, keeping Astro's automatic inlining. That would allow any inline style, which is wider than this site needs.
- A hash of the inlined stylesheet in `_headers`. The hash changes whenever the CSS changes, so the static headers file would have to be rewritten on every style edit. External hashed CSS does not need that.

## Consequences

- A future inline script or style (View Transitions, an island bootstrap, or `is:inline` style) will not run until `_headers` gains a hash for that exact source. Do not add `'unsafe-inline'` to make it run.
- The dev toolbar is not part of the static build, so it does not affect this policy.
