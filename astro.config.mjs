// @ts-check
import { defineConfig } from 'astro/config';

// Static HTML for Cloudflare Pages. Publish the `dist/` directory.
// https://docs.astro.build/en/guides/deploy/cloudflare/
export default defineConfig({
  site: 'https://lunakyte.com',
  output: 'static',
  build: {
    // `auto` inlines small stylesheets. An inline `<style>` would need
    // style-src 'unsafe-inline' in public/_headers. External /_astro CSS
    // stays on style-src 'self' and picks up the immutable cache rule.
    inlineStylesheets: 'never',
  },
});
