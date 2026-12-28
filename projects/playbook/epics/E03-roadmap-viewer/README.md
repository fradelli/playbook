# PB-E03 — Roadmap viewer

## Expected outcome

The interactive roadmap viewer built in Kaizen (`KZ-E00-T10` and `KZ-E00-T11`) reads every project from this repository and shows the standards in its documents tab and a map of each project by area and phase.

## Scope

- Move the generator and the page from Kaizen.
- Read `projects/*` and `standards/`.
- Show the Fradelli logo in the tab and the header.
- Show each project as a map of areas by phase.
- Take style values from the tokens of a pinned design system release.
- Draw icons with Lucide, as the design system asks.
- Reload open pages when the viewer code changes.
- Open the viewer from another computer in the local network, on request.
- Define the operational viewer contract without prototypes.
- Use the components of the design system.
- Show operational conditions, contextual prompts, and task dependencies.
- Recover live snapshots after invalid edits and server restarts.
- Show the business rules of each project.
- Show the brand kit and the design system of each project.

## Out of scope

- Changing status from the page.
- Publishing the page.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| PB-E03-T01 | PB-E01-T01, PB-E01-T02 | `npm run roadmap:view` builds the viewer for every project |
| PB-E03-T02 | PB-E03-T01 | The viewer shows the Fradelli FDLL logo instead of the Kaizen icons |
| PB-E03-T03 | PB-E03-T01 | A map tab shows each project by area and phase, with linked epics and prerequisites on pointer |
| PB-E03-T04 | PB-E03-T01 | The viewer uses the `@fradelli/ui` tokens of a pinned release, and a weekly job reports a newer release |
| PB-E03-T05 | PB-E03-T01 | The viewer draws its icons with Lucide, without installed packages |
| PB-E03-T06 | PB-E03-T01 | Open pages follow changes to the viewer code and the commit, without a manual reload or restart, and `--host` opens the viewer to the local network |
| PB-E03-T07 | PB-E03-T03 | The operational viewer has an approved behavior contract and implementation task sequence |
| PB-E03-T08 | PB-E03-T07, DS-E01-T06, DS-E02-T09, DS-E02-T10, DS-E02-T11, DS-E02-T12 | Every viewer component, the tooltip included, comes from `@fradelli/ui` |

| PB-E03-T09 | PB-E03-T07 | Task eligibility, ranking, and dependency impact use one deterministic domain implementation. |
| PB-E03-T10 | PB-E03-T09 | Validated operational conditions explain why each task can start or finish. |
| PB-E03-T11 | PB-E03-T10 | Each task produces a Portuguese harness prompt that matches its verified action context. |
| PB-E03-T12 | PB-E03-T08, PB-E03-T11 | The maintainer can identify active work, next work, and required actions and copy a task prompt from the React interface. |
| PB-E03-T13 | PB-E03-T12 | The maintainer can inspect task prerequisites and dependents without losing the operational context. |
| PB-E03-T14 | PB-E03-T13 | Open viewers converge on valid local changes and explain stale data, disconnections, and required recovery actions. |
| PB-E03-T15 | PB-E03-T12 | Color in the viewer marks only status, priority, focus, and project, and the header tabs show no scroll bar. |
| PB-E03-T16 | DS-E02-T13 | The viewer runs on `@fradelli/ui@0.10.0` and takes the Blocked badge, glass tooltip, info button, and document prose from it. |
| PB-E03-T17 | — | Readers browse guidance by purpose, read skills and agents, and copy skill prompts. |
| PB-E03-T18 | — | The map shows which epics are done, under way and how far, or not started. |
| PB-E03-T19 | — | Tooltips let the map and page behind them show through a glass background. |
| PB-E03-T20 | PB-E02-T14 | The viewer lists each project's business rules by area and opens a rule by its ID. |
| PB-E03-T21 | — | Each project page shows its summary, its brand kit, and the design system it declares. |
| PB-E03-T22 | — | Suna and Kaizen show the preferred kit first and let viewers choose and download Vivid. |

Status lives only in the project `README.md`.

## Closing criteria

- [x] Every required task is `DONE`.
- [x] Kaizen no longer carries the viewer.
- [x] The next eligible epic is identified.
