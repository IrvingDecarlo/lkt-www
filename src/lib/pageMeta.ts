import { HOME_DESCRIPTION, OG_IMAGE_PATH } from './siteCopy';
import { buildPageTitle } from './pageTitle';

/** Canonical origin. Must match `site` in `astro.config.mjs`. */
export const SITE_ORIGIN = 'https://lunakyte.com';

/** Default description. The home page copy, used when a page omits one. */
export const DEFAULT_DESCRIPTION = HOME_DESCRIPTION;

/** Site-rooted path of the 1200×630 social image. */
export const DEFAULT_OG_IMAGE_PATH = OG_IMAGE_PATH;

export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export const DEFAULT_OG_TYPE = 'website';
export const TWITTER_CARD = 'summary_large_image';

export interface PageMetaInput {
  /** Page title. Blank values use the site name alone. */
  title?: string | null;
  /**
   * When true, `title` is the full document title and is not suffixed
   * with the site name.
   */
  exactTitle?: boolean;
  /** Meta description. Blank values use the site description. */
  description?: string | null;
  /** Site origin, or an Astro `site` URL. Defaults to https://lunakyte.com. */
  site?: string | URL | null;
  /** Path, or an absolute URL on the same origin. Defaults to `/`. */
  pathname?: string | null;
  /** Social image path or absolute http(s) URL. Defaults to the 1200×630 image. */
  image?: string | null;
  /** Alt text for the social image. Defaults to the document title. */
  imageAlt?: string | null;
  /** Open Graph type. Defaults to `website`. */
  type?: string | null;
}

export interface HeadTag {
  kind: 'title' | 'meta' | 'link';
  text?: string;
  attributes: Record<string, string>;
}

/**
 * Builds the document title, description, canonical URL, Open Graph tags,
 * and Twitter card for one page. Callers pass page props; omitted values
 * fall back to the site description and social image.
 */
export function buildHeadTags(input: PageMetaInput = {}): HeadTag[] {
  const title = buildPageTitle(input.title, input.exactTitle === true);
  const description = cleanText(input.description, DEFAULT_DESCRIPTION);
  const origin = siteOrigin(input.site);
  const url = canonicalUrl(origin, input.pathname);
  const image = socialImageUrl(origin, input.image);
  const imageAlt = cleanText(input.imageAlt, title);
  const type = cleanText(input.type, DEFAULT_OG_TYPE);

  return [
    { kind: 'title', text: title, attributes: {} },
    { kind: 'meta', attributes: { name: 'description', content: description } },
    { kind: 'link', attributes: { rel: 'canonical', href: url } },
    { kind: 'meta', attributes: { property: 'og:title', content: title } },
    { kind: 'meta', attributes: { property: 'og:description', content: description } },
    { kind: 'meta', attributes: { property: 'og:type', content: type } },
    { kind: 'meta', attributes: { property: 'og:url', content: url } },
    { kind: 'meta', attributes: { property: 'og:image', content: image } },
    {
      kind: 'meta',
      attributes: { property: 'og:image:width', content: String(OG_IMAGE_WIDTH) },
    },
    {
      kind: 'meta',
      attributes: { property: 'og:image:height', content: String(OG_IMAGE_HEIGHT) },
    },
    { kind: 'meta', attributes: { property: 'og:image:alt', content: imageAlt } },
    { kind: 'meta', attributes: { name: 'twitter:card', content: TWITTER_CARD } },
    { kind: 'meta', attributes: { name: 'twitter:title', content: title } },
    { kind: 'meta', attributes: { name: 'twitter:description', content: description } },
    { kind: 'meta', attributes: { name: 'twitter:image', content: image } },
    { kind: 'meta', attributes: { name: 'twitter:image:alt', content: imageAlt } },
  ];
}

function cleanText(value: string | null | undefined, fallback: string): string {
  const collapsed = value?.replace(/\s+/g, ' ').trim() ?? '';
  return collapsed.length > 0 ? collapsed : fallback;
}

function siteOrigin(site?: string | URL | null): string {
  if (site instanceof URL) {
    return site.origin;
  }
  if (typeof site === 'string' && site.trim().length > 0) {
    try {
      return new URL(site.trim()).origin;
    } catch {
      return SITE_ORIGIN;
    }
  }
  return SITE_ORIGIN;
}

function canonicalUrl(origin: string, pathname?: string | null): string {
  const fallback = `${origin}/`;
  const raw = pathname?.trim() || '/';
  let url: URL;
  try {
    url = new URL(raw, fallback);
  } catch {
    return fallback;
  }
  if (url.origin !== origin || (url.protocol !== 'https:' && url.protocol !== 'http:')) {
    return fallback;
  }
  url.username = '';
  url.password = '';
  url.hash = '';
  // Astro's pathname for src/pages/404.astro is `/404/`, and `/404/` redirects
  // to `/404`. Keep the trailing slash only on the site root.
  if (url.pathname.length > 1) {
    url.pathname = url.pathname.replace(/\/+$/, '');
  }
  return url.href;
}

function socialImageUrl(origin: string, image?: string | null): string {
  const fallback = new URL(DEFAULT_OG_IMAGE_PATH, `${origin}/`).href;
  const raw = image?.trim() ?? '';
  if (raw.length === 0) {
    return fallback;
  }
  try {
    const url = new URL(raw, `${origin}/`);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      return fallback;
    }
    url.username = '';
    url.password = '';
    url.hash = '';
    return url.href;
  } catch {
    return fallback;
  }
}
