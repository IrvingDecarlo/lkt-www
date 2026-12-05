/** Public site name, used as the document title when a page has none. */
export const SITE_NAME = 'Lunakyte';

/**
 * Builds the document `<title>`.
 *
 * A non-empty page title is shown first, then the site name. Blank input
 * (missing, empty, or whitespace) returns the site name alone.
 */
export function buildPageTitle(pageTitle?: string | null): string {
  const trimmed = pageTitle?.trim() ?? '';
  if (trimmed.length === 0) {
    return SITE_NAME;
  }
  return `${trimmed} · ${SITE_NAME}`;
}
