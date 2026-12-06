import { describe, expect, it } from 'vitest';
import { buildPageTitle, SITE_NAME } from './pageTitle';

describe('buildPageTitle', () => {
  it('returns the site name when the page title is missing or blank', () => {
    expect(buildPageTitle()).toBe(SITE_NAME);
    expect(buildPageTitle(undefined)).toBe('Lunakyte');
    expect(buildPageTitle(null)).toBe('Lunakyte');
    expect(buildPageTitle('')).toBe('Lunakyte');
    expect(buildPageTitle('   ')).toBe('Lunakyte');
  });

  it('places a trimmed page title before the site name', () => {
    expect(buildPageTitle('Coming soon')).toBe('Coming soon · Lunakyte');
    expect(buildPageTitle('  About  ')).toBe('About · Lunakyte');
  });

  it('uses an exact title without appending the site name', () => {
    expect(buildPageTitle('Lunakyte · Where ideas take flight', true)).toBe(
      'Lunakyte · Where ideas take flight',
    );
    expect(buildPageTitle('  Lunakyte · Where ideas take flight  ', true)).toBe(
      'Lunakyte · Where ideas take flight',
    );
    expect(buildPageTitle('   ', true)).toBe('Lunakyte');
  });
});
