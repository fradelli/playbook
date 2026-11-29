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
- Design a visual map for developers.
- Use the components of the design system.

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
| PB-E03-T07 | PB-E03-T03 | The maintainer approves the design of a visual map with the next tasks and what they do |
| PB-E03-T08 | PB-E03-T07, DS-E01-T06, Maintainer approves the React rewrite | Every viewer component, the tooltip included, comes from `@fradelli/ui` |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every required task is `DONE`.
- [ ] Kaizen no longer carries the viewer.
- [ ] The next eligible epic is identified.
