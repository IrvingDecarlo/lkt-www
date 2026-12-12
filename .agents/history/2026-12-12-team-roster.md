# Decision: Rename Iris's role and add Lyra

- Date: 2026-12-12
- Status: accepted
- Decided for the team roster

## Context

The team section credited Irving Decarlo and seven AI agents. Iris's role was "Art & Design". The grid was four columns, which filled two rows of eight cards. A ninth card in that grid would sit alone on the last row.

## Decision

Iris's role is "Visual Design". Lyra is the eighth agent, credited last, as Audio Design, labeled "AI agent". Her portrait is `src/assets/team/Lyra.png`, a 512×512 RGBA PNG on the same night disc and violet ring as the other portraits, and `index.astro` passes it through `Picture` the same way.

Above the 760px breakpoint the team grid is three columns, so nine cards are three full rows on tablet and desktop. Phones stay at two columns. When the count is odd, the last card is centered at the width of one column.

## Consequences

The credit order and the "AI agent" labels stay unit-tested in `src/lib/team.test.ts`. The site spec counts eight agents. Tokens and the wordmark credit still name Iris as the author of the design spec; that is not her role title.
