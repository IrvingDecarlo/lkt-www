# Decision: Add a Projects section

- Date: 2026-12-13
- Status: accepted
- Decided for WEB-1

## Context

The home page went from How we work straight to the team. WEB-1 asks for Games and Software categories, with Men at Arms under Games, and asks that the sections already on the page stay as they are.

## Decision

A `#projects` section sits after How we work and before the team. Games is selected in the markup. Its card reuses the night panel (`--night-700`), the violet border (`--halo`), the heading face, and the status pill. The screenshot is two committed WebPs, 1280×720 and 640×360, in `src/assets/projects/`. The debug text stays in frame. The card is at most 560px wide; the grid already wraps further cards into two or three columns. Software is one centred line and no card. The page has no nav, so there is no new link.

## Consequences

The copy lives in `src/lib/siteCopy.ts`. `src/lib/projects.test.ts` checks the wording, the tab order, and the image sizes. Tabs switch with a small script that only toggles attributes, so the content-security policy stays as it is.
