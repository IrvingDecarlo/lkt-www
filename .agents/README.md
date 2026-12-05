# Development rules

This file is the in-repo copy of Lunakyte's development process. The master copy is [Development Process](https://lunakyte.atlassian.net/wiki/spaces/LK/pages/1671169/Development+Process). If they disagree, the master copy wins; update this file to match it.

## Branches

- `main` is production.
- `dev` is preview.
- Auxiliary branches are named `{type}/{task-name}/{sub-task}` in kebab-case. The sub-task segment is always present.
- Branch types: `feat`, `fix`, `doc`, `chore`, `refactor`, `test`, `ci`, `perf`.
- Task branches open pull requests only to `dev`. `dev` merges to `main` after validation.
- Hotfix: branch off `main`, merge that hotfix branch into `main` first, then merge the same hotfix branch into `dev`.
- No squash. Merge commits only.
- No direct commits to `main` or `dev`.

## Continuous integration

CI runs unit tests (no end-to-end tests) on pull requests to `dev` and `main`. The GitHub Actions job is `test` (`.github/workflows/ci.yml`): install, `astro check`, unit tests, and build.

## Commits

Commit messages use `({TYPE}) {Title}` with an optional description. Types are uppercase. A parent/sub type is allowed.

```
(FEAT) Add the contact page

(FEAT/DOC) Document the contact form

(CHORE) Scaffold Astro project
```

## Definition of done

Acceptance criteria are met, and a reviewer subagent has reviewed the change with every flagged item fixed.

## Escalation

Escalate in this order: agent, then orchestrator, then team, then leadership. Minor adjustments are autonomous.

## Documentation

Code summaries, spec docs, and significant decisions go in `.agents/history/`. The current site spec stub is `.agents/specs/site.md`.

Test artifacts and scratch files go in `.agents/tmp/` only. That directory is gitignored.

## Agent models

Use the standard (non-fast) variant of the assigned model. MAX context is only for the orchestrator, or for a regular agent with orchestrator approval and a one-line reason in the task or pull request. Subagents never use MAX.
