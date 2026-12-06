/** Public site name, used as the document title when a page has none. */
export const SITE_NAME = 'Lunakyte';

/**
 * Builds the document `<title>`.
 *
 * A non-empty page title is shown first, then the site name. Blank input
 * (missing, empty, or whitespace) returns the site name alone.
 *
 * `exact` uses the trimmed title as the whole document title. The home page
 * needs "Lunakyte · Where ideas take flight", which already leads with the
 * site name, so the usual suffix would repeat it.
 */
export function buildPageTitle(pageTitle?: string | null, exact = false): string {
  const trimmed = pageTitle?.trim() ?? '';
  if (trimmed.length === 0) {
    return SITE_NAME;
  }
  if (exact) {
    return trimmed;
  }
  return `${trimmed} · ${SITE_NAME}`;
}
