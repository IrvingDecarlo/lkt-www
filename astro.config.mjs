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
  vite: {
    build: {
      // Vite's default (4096) inlines a small page script into the HTML.
      // script-src is 'self' only, so the script has to be its own file.
      // The same limit would inline a small SVG as a data: URL, which
      // img-src 'self' would also block.
      assetsInlineLimit: 0,
      // Lightning CSS folds `animation-timeline` into the `animation`
      // shorthand. Chrome drops that shorthand and the scroll intro
      // never runs. Targeting Chrome 111 keeps the longhands, which
      // current Chrome does apply. The site does not need older CSS.
      cssTarget: 'chrome111',
    },
  },
});
