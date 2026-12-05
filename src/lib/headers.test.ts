import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const headers = readFileSync(resolve(root, 'public/_headers'), 'utf8');

function directive(policy: string, name: string): string {
  const part = policy
    .split(';')
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith(`${name} `) || entry === name);
  expect(part, name).toBeDefined();
  return part ?? '';
}

describe('public/_headers', () => {
  const policyLine = headers
    .split('\n')
    .find((line) => line.trimStart().startsWith('Content-Security-Policy:'));

  it('sets the Cloudflare Pages security headers', () => {
    expect(headers).toContain('X-Content-Type-Options: nosniff');
    expect(headers).toContain('Referrer-Policy: strict-origin-when-cross-origin');
    expect(headers).toContain('X-Frame-Options: DENY');
    expect(headers).toMatch(/Permissions-Policy: \S+/);
    expect(headers).toContain('camera=()');
    expect(headers).toContain('microphone=()');
    expect(headers).toContain('geolocation=()');
  });

  it('allows only self plus the Cloudflare analytics hosts', () => {
    expect(policyLine).toBeDefined();
    const policy = policyLine!.split(':').slice(1).join(':').trim();

    expect(directive(policy, 'default-src')).toBe("default-src 'self'");
    expect(directive(policy, 'script-src')).toBe(
      "script-src 'self' https://static.cloudflareinsights.com",
    );
    expect(directive(policy, 'style-src')).toBe("style-src 'self'");
    expect(directive(policy, 'font-src')).toBe("font-src 'self'");
    expect(directive(policy, 'img-src')).toBe("img-src 'self'");
    expect(directive(policy, 'connect-src')).toBe(
      "connect-src 'self' https://cloudflareinsights.com",
    );
    expect(directive(policy, 'frame-ancestors')).toBe("frame-ancestors 'none'");
    expect(policy).not.toContain('unsafe-inline');
    expect(policy).not.toContain('unsafe-eval');
  });

  it('keeps Astro from inlining styles or small scripts into the HTML', () => {
    const config = readFileSync(resolve(root, 'astro.config.mjs'), 'utf8');
    expect(config).toContain("inlineStylesheets: 'never'");
    expect(config).toMatch(/assetsInlineLimit:\s*0/);
    expect(config).toContain("cssTarget: 'chrome111'");
  });

  it('caches hashed Astro assets for a year and marks them immutable', () => {
    expect(headers).toMatch(
      /\/_astro\/\*\s+Cache-Control: public, max-age=31536000, immutable/,
    );
  });
});
