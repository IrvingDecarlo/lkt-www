/** Verbatim public copy for lunakyte.com. */

export const HOME_TITLE = 'Lunakyte · Where ideas take flight';

export const HOME_DESCRIPTION =
  'Lunakyte is an independent studio working with AI openly to build software and games people genuinely enjoy and trust.';

/** Site-rooted path of the 1200×630 link-preview image. */
export const OG_IMAGE_PATH = '/lunakyte-og-1200x630.png';

export const OG_IMAGE_ALT = 'Lunakyte wordmark and a kite crossing a moon on a night sky';

export const WORDMARK = 'LUNAKYTE';

/** Period matches the mockup and the link-preview image. */
export const TAGLINE = 'Where ideas take flight.';

export const MISSION_EYEBROW = 'Mission';
export const MISSION_HEADING = 'Our mission';
export const MISSION_QUOTE =
  'Working with AI openly to turn ambitious ideas into software and games people genuinely enjoy and trust.';
export const MISSION_BODY =
  "We're an independent studio with a long-term focus on game development. We're starting with focused software products, and we share our progress as we build.";

export const WORK_HEADING = 'How we work';

export interface Principle {
  title: string;
  body: string;
}

export const principles: readonly Principle[] = [
  {
    title: 'Transparency',
    body: 'We label AI-made work, credit everyone who builds with us by name and role, and are honest when something breaks.',
  },
  {
    title: 'Innovation',
    body: "We embrace new technology to make ideas possible that weren't feasible before.",
  },
  {
    title: 'Well-being',
    body: 'We care for everyone who builds with us and everyone who enjoys what we make. Our work should earn your time and trust, never take it.',
  },
];

export const TEAM_EYEBROW = 'Team';
export const TEAM_HEADING = 'The team';
export const TEAM_BODY =
  'Lunakyte is one founder working alongside a team of AI agents. The agents run on Grok Bot and write our code with Grok Build. Each one is credited by name and role, and labeled as AI.';

export const PROJECTS_HEADING = 'Projects';
export const PROJECTS_TAB_GAMES = 'Games';
export const PROJECTS_TAB_SOFTWARE = 'Software';

/** The tab that is selected when the page loads. */
export const PROJECTS_DEFAULT_TAB = PROJECTS_TAB_GAMES;

/** Non-breaking space before the dash, so the title does not split into "Men at Arms" / "- Mercenaries". */
export const PROJECT_TITLE = 'Men at Arms\u00a0- Mercenaries';
export const PROJECT_BLURB =
  'A turn-based tactics game about leading a company of mercenaries across grid battlefields.';
export const PROJECT_TAG = 'In development';
export const PROJECT_ALT =
  "Men at Arms gameplay: a Shieldbearer's move and threat range on a grassy battlefield.";
export const PROJECTS_SOFTWARE_EMPTY = 'Our first software products are on the way.';

export const FOOTER_CREDIT =
  'Built by people and AI, together, with Grok Bot and Grok Build.';
export const FOOTER_COPYRIGHT = '© 2026 Lunakyte';
export const FOOTER_X_LABEL = '@Lunakyte';
export const FOOTER_X_URL = 'https://x.com/Lunakyte';

/** The footer sentence, in reading order, with the layout's separators. */
export const FOOTER_LINE = `${FOOTER_CREDIT} · ${FOOTER_COPYRIGHT} · X: ${FOOTER_X_LABEL}`;

export const NOT_FOUND_TITLE = 'Page not found';
export const NOT_FOUND_HEADING = "Lost in the night sky. This page doesn't exist.";
export const NOT_FOUND_DESCRIPTION = "Lost in the night sky. This page doesn't exist.";
export const NOT_FOUND_LINK = 'Back to home';
