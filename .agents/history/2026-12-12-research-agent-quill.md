# Decision: Name the research agent Quill

- Date: 2026-12-12
- Status: accepted
- Decided for the team roster

## Context

Irving Decarlo authorized the public name of the research agent on lunakyte.com.

## Decision

The research agent is Quill. The role stays Research, and the card stays labeled "AI agent". The portrait file is `src/assets/team/Quill.png`, the same night-disc portrait, and `index.astro` still passes it through `Picture`. Credit order is unchanged. Other agents, roles, layout, styling, and branding are unchanged.

## Consequences

The roster unit test in `src/lib/team.test.ts` expects Quill in the Research slot. The homepage portrait map uses the same first-name key as the file stem.
