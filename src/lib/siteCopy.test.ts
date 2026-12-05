import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  FOOTER_LINE,
  HOME_DESCRIPTION,
  HOME_TITLE,
  MISSION_BODY,
  MISSION_QUOTE,
  NOT_FOUND_HEADING,
  NOT_FOUND_LINK,
  OG_IMAGE_PATH,
  TAGLINE,
  TEAM_BODY,
  WORDMARK,
  principles,
} from './siteCopy';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

describe('site copy', () => {
  it('uses the home title, description, and tagline verbatim', () => {
    expect(HOME_TITLE).toBe('Lunakyte · Where ideas take flight');
    expect(HOME_DESCRIPTION).toBe(
      'Lunakyte is an independent studio working with AI openly to build software and games people genuinely enjoy and trust.',
    );
    expect(WORDMARK).toBe('LUNAKYTE');
    expect(TAGLINE).toBe('Where ideas take flight.');
  });

  it('uses the mission, principles, and team introduction verbatim', () => {
    expect(MISSION_QUOTE).toBe(
      'Working with AI openly to turn ambitious ideas into software and games people genuinely enjoy and trust.',
    );
    expect(MISSION_BODY).toBe(
      "We're an independent studio with a long-term focus on game development. We're starting with focused software products, and we share our progress as we build.",
    );
    expect(principles.map((principle) => principle.title)).toEqual([
      'Transparency',
      'Innovation',
      'Well-being',
    ]);
    expect(principles[0]?.body).toBe(
      'We label AI-made work, credit everyone who builds with us by name and role, and are honest when something breaks.',
    );
    expect(principles[1]?.body).toBe(
      "We embrace new technology to make ideas possible that weren't feasible before.",
    );
    expect(principles[2]?.body).toBe(
      'We care for everyone who builds with us and everyone who enjoys what we make. Our work should earn your time and trust, never take it.',
    );
    expect(TEAM_BODY).toBe(
      'Lunakyte is one founder working alongside a team of AI agents. The agents run on Grok Bot and write our code with Grok Build. Each one is credited by name and role, and labeled as AI.',
    );
  });

  it('joins the footer into the published sentence and points at the X profile', () => {
    expect(FOOTER_LINE).toBe(
      'Built by people and AI, together, with Grok Bot and Grok Build. · © 2026 Lunakyte · X: @Lunakyte',
    );
  });

  it('keeps the 404 sentence and the link back home', () => {
    expect(NOT_FOUND_HEADING).toBe("Lost in the night sky. This page doesn't exist.");
    expect(NOT_FOUND_LINK).toBe('Back to home');
  });

  it('puts the wordmark class on the home heading', () => {
    const page = readFileSync(resolve(root, 'src/pages/index.astro'), 'utf8');
    expect(page).toContain('class="wordmark"');
    expect(page).toContain('{WORDMARK}');
    expect(page).toContain('labelFor');
  });

  it('ships a 1200×630 link-preview image at the public path', () => {
    expect(OG_IMAGE_PATH).toBe('/lunakyte-og-1200x630.png');
    const image = readFileSync(resolve(root, 'public/lunakyte-og-1200x630.png'));
    expect(image.readUInt32BE(16)).toBe(1200);
    expect(image.readUInt32BE(20)).toBe(630);
  });
});
