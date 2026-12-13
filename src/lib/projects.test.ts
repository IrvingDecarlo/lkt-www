import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { nextTabIndex } from '../scripts/projectTabs';
import {
  PROJECT_ALT,
  PROJECT_BLURB,
  PROJECT_TAG,
  PROJECT_TITLE,
  PROJECTS_DEFAULT_TAB,
  PROJECTS_HEADING,
  PROJECTS_SOFTWARE_EMPTY,
  PROJECTS_TAB_GAMES,
  PROJECTS_TAB_SOFTWARE,
} from './siteCopy';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/** Width and height from a VP8, VP8L, or VP8X WebP. Chunks are even-padded. */
function webpSize(bytes: Buffer): { width: number; height: number } {
  if (bytes.toString('ascii', 0, 4) !== 'RIFF' || bytes.toString('ascii', 8, 12) !== 'WEBP') {
    throw new Error('not a webp');
  }
  let offset = 12;
  while (offset + 8 <= bytes.length) {
    const tag = bytes.toString('ascii', offset, offset + 4);
    const size = bytes.readUInt32LE(offset + 4);
    const payload = offset + 8;
    if (tag === 'VP8L') {
      if (bytes[payload] !== 0x2f) throw new Error('bad VP8L signature');
      const bits = bytes.readUInt32LE(payload + 1);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (tag === 'VP8 ') {
      return {
        width: bytes.readUInt16LE(payload + 6) & 0x3fff,
        height: bytes.readUInt16LE(payload + 8) & 0x3fff,
      };
    }
    if (tag === 'VP8X') {
      return {
        width: 1 + (bytes[payload + 4]! | (bytes[payload + 5]! << 8) | (bytes[payload + 6]! << 16)),
        height: 1 + (bytes[payload + 7]! | (bytes[payload + 8]! << 8) | (bytes[payload + 9]! << 16)),
      };
    }
    offset = payload + size + (size & 1);
  }
  throw new Error('webp has no dimension chunk');
}

describe('projects copy', () => {
  it('uses the heading, tabs, card, and software line verbatim', () => {
    expect(PROJECTS_HEADING).toBe('Projects');
    expect(PROJECTS_TAB_GAMES).toBe('Games');
    expect(PROJECTS_TAB_SOFTWARE).toBe('Software');
    expect(PROJECTS_DEFAULT_TAB).toBe('Games');
    expect(PROJECT_TITLE).toBe('Men at Arms\u00a0- Mercenaries');
    expect(PROJECT_TITLE.replace('\u00a0', ' ')).toBe('Men at Arms - Mercenaries');
    expect(PROJECT_BLURB).toBe(
      'A turn-based tactics game about leading a company of mercenaries across grid battlefields.',
    );
    expect(PROJECT_TAG).toBe('In development');
    expect(PROJECT_ALT).toBe(
      "Men at Arms gameplay: a Shieldbearer's move and threat range on a grassy battlefield.",
    );
    expect(PROJECTS_SOFTWARE_EMPTY).toBe('Our first software products are on the way.');
  });
});

describe('projects section', () => {
  const page = readFileSync(resolve(root, 'src/pages/index.astro'), 'utf8');
  const projectsAt = page.indexOf('id="projects"');
  const section = page.slice(projectsAt, page.indexOf('class="panel team-section"'));

  it('renders between the mission and the team, with both tabs and Games selected', () => {
    expect(projectsAt).toBeGreaterThan(page.indexOf('class="panel mission"'));
    expect(page.indexOf('class="panel team-section"')).toBeGreaterThan(projectsAt);
    expect(section).toContain('{PROJECTS_HEADING}');
    expect(section).toContain('role="tablist"');
    expect(section).toContain('{PROJECTS_TAB_GAMES}');
    expect(section).toContain('{PROJECTS_TAB_SOFTWARE}');
    expect(section).toContain('aria-selected="true"');
    expect(section).toContain('aria-selected="false"');
    expect(section.indexOf('aria-selected="true"')).toBeLessThan(section.indexOf('{PROJECTS_TAB_GAMES}'));
    expect(section.indexOf('{PROJECTS_TAB_GAMES}')).toBeLessThan(section.indexOf('aria-selected="false"'));
    expect(section.indexOf('aria-selected="false"')).toBeLessThan(
      section.indexOf('{PROJECTS_TAB_SOFTWARE}'),
    );
    expect(section).toContain('aria-controls="projects-panel-games"');
    expect(section).toContain('aria-controls="projects-panel-software"');
    expect(section).toContain('role="tabpanel"');
    expect(section).toContain('{PROJECT_TITLE}');
    expect(section).toContain('{PROJECT_BLURB}');
    expect(section).toContain('{PROJECT_TAG}');
    expect(section).toContain('{PROJECTS_SOFTWARE_EMPTY}');
    expect(section).not.toMatch(/<a[\s>]/);
    expect(section).toContain('id="projects-heading" data-reveal');
    expect(section).toContain('class="project-card" data-reveal');
    const tablist = section.slice(section.indexOf('role="tablist"'), section.indexOf('>', section.indexOf('role="tablist"')));
    const grid = section.slice(
      section.indexOf('class="projects-grid"'),
      section.indexOf('>', section.indexOf('class="projects-grid"')),
    );
    expect(tablist).not.toContain('data-reveal');
    expect(grid).not.toContain('data-reveal');
  });

  it('serves the 640 and 1280 screenshots with size, srcset, and lazy loading', () => {
    expect(section).toContain('srcset=');
    expect(section).toContain('640w');
    expect(section).toContain('1280w');
    expect(section).toContain('sizes=');
    expect(section).toContain('loading="lazy"');
    expect(section).toContain('alt={PROJECT_ALT}');
    expect(section).toContain('width={gameplay1280.width}');
    expect(section).toContain('height={gameplay1280.height}');

    const wide = webpSize(readFileSync(resolve(root, 'src/assets/projects/men-at-arms-1280.webp')));
    const narrow = webpSize(readFileSync(resolve(root, 'src/assets/projects/men-at-arms-640.webp')));
    expect(wide).toEqual({ width: 1280, height: 720 });
    expect(narrow).toEqual({ width: 640, height: 360 });
  });

  it('keeps one card at 560px and lets later cards share the row', () => {
    const css = readFileSync(resolve(root, 'src/styles/site.css'), 'utf8');
    expect(css).toContain('repeat(auto-fit, minmax(min(100%, 280px), 1fr))');
    expect(css).toContain('max-width: 560px');
    expect(css).not.toContain('image-rendering');
  });
});

describe('project tab keys', () => {
  it('moves with the arrows and jumps with Home and End', () => {
    expect(nextTabIndex(0, 2, 'ArrowRight')).toBe(1);
    expect(nextTabIndex(1, 2, 'ArrowRight')).toBe(0);
    expect(nextTabIndex(0, 2, 'ArrowLeft')).toBe(1);
    expect(nextTabIndex(1, 2, 'Home')).toBe(0);
    expect(nextTabIndex(0, 2, 'End')).toBe(1);
    expect(nextTabIndex(0, 2, 'Enter')).toBeNull();
  });

  it('does not write a style attribute', () => {
    const script = readFileSync(resolve(root, 'src/scripts/projectTabs.ts'), 'utf8');
    expect(script).not.toContain('.style');
  });
});
