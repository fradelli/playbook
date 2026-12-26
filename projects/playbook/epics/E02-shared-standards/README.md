# PB-E02 — Shared standards

## Expected outcome

`standards/` holds the architecture, organization, code, documentation, writing, and delivery rules shared by every project, grouped into general rules and stack profiles.

## Context

Kaizen holds the most recent rules (design, architecture, documentation, pull requests), and Suna should adopt them when it resumes. Kaizen is a full-stack Next.js monorepo with Server Actions and no separate backend; Suna has a Next.js frontend and a separate NestJS API with a generated client. The common principles are shared; stack-specific rules live in profiles.

## Scope

- Inventory of Kaizen rules.
- Stack profiles.
- Migration of the general rules.
- Writing standard for rules, documents, and tasks, and its application to open tasks.
- Progressive web app rules for offline behavior, service workers, and push.
- Glossary, and writing rules for stories and tasks.
- Branch prefix per agent.
- Review method and finding format for pull requests.
- Rules for React forms built with react-hook-form and Zod.
- Local workspace layout for checkouts, manual worktrees, and local files.
- Product business rules, kept only in the playbook under `projects/<project>/business-rules/`.

## Out of scope

- Moving the business rules of a product; each project moves its own.
- Rewriting project code to follow the standards; those are project tasks.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| PB-E02-T01 | PB-E00-T01 | Each Kaizen rule classified as general, profile, or Kaizen-only |
| PB-E02-T02 | PB-E02-T01 | `standards/profiles/` describes each stack |
| PB-E02-T03 | PB-E02-T02 | `standards/general/`, `frontend/`, and `backend/` hold the shared rules |
| PB-E02-T04 | PB-E00-T04 | `standards/general/writing.md` exists and `roadmap:check` enforces it |
| PB-E02-T05 | PB-E02-T04 | Every open task follows the writing standard |
| PB-E02-T06 | KZ-E14-T01 | `standards/general/progressive-web-apps.md` holds the offline, service worker, and push rules |
| PB-E02-T07 | PB-E02-T04 | `standards/general/branches-and-releases.md` defines branches, environments, promotion, hotfix, and changelog for apps |
| PB-E02-T08 | PB-E02-T07 | Task branches start with `claude/` or `codex/`, after the agent that creates them |
| PB-E02-T09 | — | `standards/general/pull-request-review.md` defines the review order, finding format, and severities |
| PB-E02-T10 | — | Each Portuguese document is moved to its project or translated, and the playbook holds no Portuguese prose |
| PB-E02-T11 | — | `standards/frontend/react-hook-form.md` defines the provider, schema, field, step form, and test rules |
| PB-E02-T12 | — | `standards/general/playbook-integration.md` places each project's checkouts and manual worktrees in one project folder |
| PB-E02-T13 | — | Business rules of every product live in `projects/<project>/business-rules/` of the playbook |
| PB-E02-T14 | — | Every business rule follows one template, and `roadmap:check` enforces it |
| PB-E02-T15 | — | The workspace root holds only the project folders, and a finished task leaves no temporary files |
| PB-E02-T16 | — | `standards/frontend/component-reuse.md` and the `reuse-components` skill make every delivery look for an existing component before creating one |
| PB-E02-T17 | — | `standards/general/playbook-integration.md` lists `fradelli/dotnet-kaizen-api` and places its checkout in `kz/` |
| PB-E02-T18 | — | `docs/glossary/glossary.yaml`, the rules W-1 to W-12, and the `review-wording` skill give new stories and tasks one word per meaning |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every required task is `DONE`.
- [ ] Each project declares its stack profile.
- [ ] The next eligible epic is identified.
