---
id: DS-E02-T12
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Export the complete Lucide catalog

## Objective

Make every icon of the pinned `lucide-react` version available from `@fradelli/ui/lucide-icons`.

## Context

- The entry exports only `Trash2`. The package already depends on `lucide-react` 1.71.0.
- The roadmap viewer needs `ArrowLeft`, `ArrowRight`, `Check`, `ChevronDown`, `ChevronRight`, `ExternalLink`, and `X`. Kaizen imports icons directly from `lucide-react`.
- A Vite 8 production bundle with eight icons has 6,201 bytes with named exports and 6,200 bytes with `export *`, measured on 2026-12-01. The effect in Next.js is unknown.
- `export *` also exposes `icons`, a map that references every icon.

## Decisions

- 2026-12-01, maintainer: export the complete Lucide catalog now.
- 2026-12-01, maintainer: DS-E02-T09 and DS-E02-T12 run at the same time.

## Inputs

- `src/lucide-icons/index.ts` — current entry.
- `docs/decisions/0006-mira-component-recipes.md` — Lucide for new recipes.
- `docs/governance/iconography.md` — whole file: the catalog contract and the rule against runtime lookup.
- `src/stories/foundations/Icons.stories.tsx` — icon stories.
- `fixtures/next-consumer/app/client-icons.tsx` and `scripts/test-icon-next-fixture.mjs` — Next.js icon check.

## Deliverables

- `src/lucide-icons/index.ts` with `export * from "lucide-react"`.
- `src/lucide-icons/lucide-icons.test.tsx`, which imports the seven viewer icons and `Trash2` from the entry.
- A Lucide story in `src/stories/foundations/Icons.stories.tsx` with the seven viewer icons.
- A Lucide section in `docs/governance/iconography.md`: named imports only, no `icons` map or namespace lookup, and the SemVer rule for a Lucide upgrade.
- `fixtures/next-consumer/app/client-icons.tsx` importing Lucide icons from the entry, and the bundle result in `Result`.
- A minor Changeset.

## Subtasks

- [ ] Replace the entry and add the test.
- [ ] Compare the client JavaScript of the Next.js fixture with named exports and with `export *`.
- [ ] Add the story and the governance section.
- [ ] Stop and ask the maintainer when the Next.js bundle includes icons that the fixture does not import.

## Validation

- `npm run ci` passes, including `pack:check` and `fixtures:next`.
- The Lucide story at 390 and 320 px has no horizontal page scroll.

## Acceptance criteria

- [ ] The packed entry and its declarations export the seven viewer icons, `Trash2`, and every other name that `lucide-react` exports, except `default`.
- [ ] The Next.js client JavaScript has no icon that the fixture does not import.
- [ ] `docs/governance/iconography.md` forbids the `icons` map and namespace lookup for Lucide.
- [ ] `package.json` and the generated Phosphor files are unchanged.
- [ ] The pull request changes only the files of "Deliverables", and `scripts/test-icon-next-fixture.mjs` when the check needs it.

## Out of scope

- Removing Phosphor, which belongs to DS-E03-T12.
- One subpath or one wrapper for each Lucide icon.
- Changing the icon imports of Kaizen or Suna.

## Risks

- A Lucide upgrade can remove a public name. The pinned version and the governance section make the removal an explicit breaking change review.

## Result

Not started.
