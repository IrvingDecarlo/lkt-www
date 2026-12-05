// @ts-check
import { defineConfig } from 'astro/config';

// Static HTML for Cloudflare Pages. Publish the `dist/` directory.
// https://docs.astro.build/en/guides/deploy/cloudflare/
export default defineConfig({
  site: 'https://lunakyte.com',
  output: 'static',
});
