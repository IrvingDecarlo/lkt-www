import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildHeadTags,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE_PATH,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SITE_ORIGIN,
  TWITTER_CARD,
  type HeadTag,
} from './pageMeta';
import { SITE_NAME } from './pageTitle';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

function content(tags: HeadTag[], key: 'name' | 'property', value: string): string {
  const tag = tags.find((entry) => entry.kind === 'meta' && entry.attributes[key] === value);
  expect(tag, `${key}=${value}`).toBeDefined();
  return tag!.attributes.content ?? '';
}

describe('buildHeadTags', () => {
  it('uses the site placeholders when props are omitted', () => {
    const tags = buildHeadTags();

    expect(tags.find((tag) => tag.kind === 'title')?.text).toBe(SITE_NAME);
    expect(content(tags, 'name', 'description')).toBe(DEFAULT_DESCRIPTION);
    expect(content(tags, 'name', 'description')).toBe(
      'Lunakyte is an independent studio working with AI openly to build software and games people genuinely enjoy and trust.',
    );

    const canonical = tags.find((tag) => tag.kind === 'link');
    expect(canonical?.attributes).toEqual({
      rel: 'canonical',
      href: `${SITE_ORIGIN}/`,
    });

    expect(content(tags, 'property', 'og:title')).toBe('Lunakyte');
    expect(content(tags, 'property', 'og:description')).toBe(DEFAULT_DESCRIPTION);
    expect(content(tags, 'property', 'og:type')).toBe('website');
    expect(content(tags, 'property', 'og:url')).toBe(`${SITE_ORIGIN}/`);
    expect(content(tags, 'property', 'og:image')).toBe(`${SITE_ORIGIN}${DEFAULT_OG_IMAGE_PATH}`);
    expect(content(tags, 'property', 'og:image:width')).toBe(String(OG_IMAGE_WIDTH));
    expect(content(tags, 'property', 'og:image:height')).toBe(String(OG_IMAGE_HEIGHT));
    expect(OG_IMAGE_WIDTH).toBe(1200);
    expect(OG_IMAGE_HEIGHT).toBe(630);
    expect(content(tags, 'property', 'og:image:alt')).toBe('Lunakyte');

    expect(content(tags, 'name', 'twitter:card')).toBe(TWITTER_CARD);
    expect(content(tags, 'name', 'twitter:card')).toBe('summary_large_image');
    expect(content(tags, 'name', 'twitter:title')).toBe('Lunakyte');
    expect(content(tags, 'name', 'twitter:description')).toBe(DEFAULT_DESCRIPTION);
    expect(content(tags, 'name', 'twitter:image')).toBe(`${SITE_ORIGIN}/lunakyte-og-1200x630.png`);
    expect(content(tags, 'name', 'twitter:image:alt')).toBe('Lunakyte');
  });

  it('treats blank title, description, and image alt as missing', () => {
    const tags = buildHeadTags({
      title: '   ',
      description: '\n\t',
      imageAlt: '',
    });

    expect(tags.find((tag) => tag.kind === 'title')?.text).toBe('Lunakyte');
    expect(content(tags, 'name', 'description')).toBe(DEFAULT_DESCRIPTION);
    expect(content(tags, 'property', 'og:image:alt')).toBe('Lunakyte');
  });

  it('builds a page title, description, and canonical path', () => {
    const tags = buildHeadTags({
      title: '  Page not found  ',
      description: 'Lost in the night sky.\nThis page does not exist.',
      pathname: '/404',
      imageAlt: 'Night sky placeholder',
      type: 'article',
    });

    expect(tags.find((tag) => tag.kind === 'title')?.text).toBe('Page not found · Lunakyte');
    expect(content(tags, 'property', 'og:title')).toBe('Page not found · Lunakyte');
    expect(content(tags, 'name', 'description')).toBe(
      'Lost in the night sky. This page does not exist.',
    );
    expect(content(tags, 'property', 'og:type')).toBe('article');
    expect(content(tags, 'property', 'og:url')).toBe(`${SITE_ORIGIN}/404`);
    expect(tags.find((tag) => tag.kind === 'link')?.attributes.href).toBe(`${SITE_ORIGIN}/404`);
    expect(content(tags, 'property', 'og:image:alt')).toBe('Night sky placeholder');
    expect(content(tags, 'name', 'twitter:image:alt')).toBe('Night sky placeholder');
  });

  it('canonicalizes the trailing-slash 404 path the build passes', () => {
    const tags = buildHeadTags({ pathname: '/404/' });

    expect(tags.find((tag) => tag.kind === 'link')?.attributes.href).toBe(`${SITE_ORIGIN}/404`);
    expect(content(tags, 'property', 'og:url')).toBe(`${SITE_ORIGIN}/404`);
  });

  it('resolves the site origin from a URL and a trailing-slash string', () => {
    const fromUrl = buildHeadTags({ site: new URL('https://lunakyte.com/'), pathname: '/' });
    const fromString = buildHeadTags({ site: 'https://lunakyte.com/', pathname: '/coming-soon' });

    expect(fromUrl.find((tag) => tag.kind === 'link')?.attributes.href).toBe(`${SITE_ORIGIN}/`);
    expect(fromString.find((tag) => tag.kind === 'link')?.attributes.href).toBe(
      `${SITE_ORIGIN}/coming-soon`,
    );
  });

  it('keeps same-origin absolute URLs and drops fragments and credentials', () => {
    const tags = buildHeadTags({
      pathname: 'https://user:secret@lunakyte.com/about#intro',
    });

    expect(tags.find((tag) => tag.kind === 'link')?.attributes.href).toBe(`${SITE_ORIGIN}/about`);
  });

  it('refuses a canonical URL on another origin', () => {
    for (const pathname of ['https://evil.example/phish', '//evil.example/phish', 'javascript:alert(1)']) {
      const tags = buildHeadTags({ pathname });
      expect(tags.find((tag) => tag.kind === 'link')?.attributes.href).toBe(`${SITE_ORIGIN}/`);
    }
  });

  it('keeps an exact document title instead of suffixing the site name', () => {
    const tags = buildHeadTags({
      title: 'Lunakyte · Where ideas take flight',
      exactTitle: true,
    });

    expect(tags.find((tag) => tag.kind === 'title')?.text).toBe('Lunakyte · Where ideas take flight');
    expect(content(tags, 'property', 'og:title')).toBe('Lunakyte · Where ideas take flight');
    expect(content(tags, 'name', 'twitter:title')).toBe('Lunakyte · Where ideas take flight');
  });

  it('resolves a site-relative image and accepts an absolute https image', () => {
    const relative = buildHeadTags({ image: 'lunakyte-og-1200x630.png' });
    const absolute = buildHeadTags({ image: 'https://cdn.example/social.jpg#x' });

    expect(content(relative, 'property', 'og:image')).toBe(`${SITE_ORIGIN}/lunakyte-og-1200x630.png`);
    expect(content(absolute, 'property', 'og:image')).toBe('https://cdn.example/social.jpg');
    expect(content(absolute, 'name', 'twitter:image')).toBe('https://cdn.example/social.jpg');
  });

  it('drops credentials from a social image URL', () => {
    const tags = buildHeadTags({
      image: 'https://user:secret@cdn.example/social.jpg#x',
    });

    expect(content(tags, 'property', 'og:image')).toBe('https://cdn.example/social.jpg');
    expect(content(tags, 'name', 'twitter:image')).toBe('https://cdn.example/social.jpg');
  });

  it('falls back when the image URL is not http(s)', () => {
    const tags = buildHeadTags({ image: 'javascript:alert(1)' });
    expect(content(tags, 'property', 'og:image')).toBe(`${SITE_ORIGIN}${DEFAULT_OG_IMAGE_PATH}`);
  });

  it('matches the site origin configured for Astro', () => {
    const config = readFileSync(resolve(root, 'astro.config.mjs'), 'utf8');
    expect(config).toContain(`site: '${SITE_ORIGIN}'`);
  });
});
