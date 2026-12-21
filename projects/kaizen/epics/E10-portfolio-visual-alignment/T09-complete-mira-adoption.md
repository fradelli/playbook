---
id: KZ-E10-T09
epic: KZ-E10
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E10-T08]
---

# Complete the adoption of the Mira design system

## Objective

Complete the migration of Kaizen to the public exports of `@fradelli/ui`, preserving Kaizen's specific behavior, persistence, and composition.

## Authorization

Expansion authorized on 2026-11-13: research the official shadcn/ui composition, incorporate the necessary primitives into the design system, and install them in Kaizen for the persistent bar with a green indicator, preserving the bottom navigation.

Expansion authorized on 2026-12-15: standardize the screens with the design system so that each piece of interface has one form in the whole app, starting with the plan screens, and implement it now. The workout screen and the schedule are the reference and stay as they are.

## Decisions

Made by the owner on 2026-12-15, after reviewing before and after screenshots:

- The plans list has no visible title and opens on its search and cards. The plan page title is 24/32, and the 40 px marker centers on the title and the workout count. The same alignment holds wherever a marker sits beside a title and a line under it.
- Every section title of a page is 20/28; "Treinos do plano" and "Aquecimentos" use the same one.
- Cards that open a page lose the chevron; the whole card stays the link. Each card gets a "⋯" menu on the right. Until deletion exists, its only item is "Excluir", disabled, with "Em breve". This reverses the KZ-E06-T30 decision that plan and workout cards have no menu.
- Warm-ups get the rename pencil, like main workouts. This reverses the KZ-E06-T30 rule that warm-ups keep their names.
- Content pages share one column with 24 px between blocks; the app shell already pads the sides.
- The task count beside a schedule group name uses the name size and sits on its line.
- The warm and start buttons keep their colors but must be more vivid: [DS-E02-T17](../../../design-system/epics/E02-component-quality/T17-brighten-filled-button-tones.md). The missing caption token and the interactive Card state go to [DS-E02-T18](../../../design-system/epics/E02-component-quality/T18-add-caption-token-and-interactive-card.md); the Card surface on the page background is [DS-E02-T15](../../../design-system/epics/E02-component-quality/T15-add-card-background-surface.md).
- The schedule, its event cards, and their CSS Modules stay as they are in this task.

Made by the owner on 2026-12-20, after an audit of Kaizen's use of `@fradelli/ui`: the gaps found are Kaizen not using what the design system already offers, not missing components. The only real design system gap is the opt-in static motion attribute, [DS-E02-T16](../../../design-system/epics/E02-component-quality/T16-add-opt-in-static-motion.md). The design system moves `primary` and the focus ring from yellow to the light neutral, so the schedule card stops using the focus ring token for its selection; this is the one exception to keeping the schedule as it is.

## Inputs

- `docs/plans/design-system/MIRA-DESIGN-SYSTEM-MIGRATION-PLAN.md` — sequence, boundaries, and acceptance.
- `docs/product/telas/guia-de-estilo.md` — current visual contract.
- `docs/product/telas/componentes-shadcn.md` — inventory and evidence per flow.
- `src/features/training/ui/components/training-plan-list/`, `training-plan-view/`, and `training-plan-workout/` — the plan screens.
- `src/components/shared/` — shared composition.
- `docs/product/telas/agenda-padroes-visuais.md` — schedule geometry and interactions.
- `docs/architecture/TARGET-ARCHITECTURE.md` — sections Semântica e legibilidade do código; Boundaries; Organização dos componentes React; Server Components; Client Components; Organização do Prisma e configuração de banco; Migrations.
- `prisma/migrations/20261108010000_exercise_catalog/migration.sql` — local preparation.
- `package.json` and `pnpm-lock.yaml` — candidate actually consumed.

## Deliverables

- `package.json` and `pnpm-lock.yaml` with the validated candidate and, in the final delivery, the exact release.
- Components in `src/features/training/ui/`, `src/components/shared/`, and `src/features/foundations/` migrated according to the inventory.
- `docs/product/telas/componentes-shadcn.md` with real evidence and exceptions.
- `CHANGELOG.md` updated, and the task status synchronized in `fradelli/playbook: projects/kaizen/README.md` and `ACTIVE.md`.

## Subtasks

- [x] Review/apply the local migration, confirm the workspace and an accessible database.
- [x] Check the hash and exports and install the candidate with Select via pnpm.
- [x] Migrate and validate the first real form selector inside a Dialog.
- [x] Validate Field, Checkbox, submission, keyboard, and focus restoration in the consumers.
- [ ] Reconcile the inventory and the design system gaps.
- [x] Incorporate the Mira Item and the status indicator into the DS, install the candidate, and validate the floating bar without shifting content.
- [ ] Complete the executor, schedule, forms, and common routes in batches.
- [x] Standardize the plan screens and the common route states on shared pieces built on `@fradelli/ui` (2026-12-15).
- [ ] Promote the training components imported from inside another component (`TrainingExercise`, `WorkoutTotals`, `TrainingActivityCard`, `TrainingActivityEditorContent`, `TrainingActivityModal`, `InvalidTrainingDate`) and share the session section of the plan workout page and the workout screen, after KZ-E06-T29 and KZ-E11-T04 merge.
- [ ] Reconcile the schedule event cards and their CSS Modules with the Card recipe, with the schedule screenshots unchanged.
- [ ] Remove competing overrides and document the remaining local composition.
- [ ] Rebuild `LinkCard` on the design system `Item` rendered as the link, with its menu and editable title outside the link, instead of a `Card` styled as clickable.
- [ ] Move the full-screen workout overlay from a `DialogContent` overridden by CSS to `Sheet` with `side="bottom"`; ask the design system for a full-height `Sheet` only if 85 dvh does not fit.
- [ ] In `schedule-card.module.css`, stop using `--fd-color-focus-ring` for the selection background and the dashed border; use a surface or border token.
- [ ] In `training-exercise.module.css`, replace `var(--color-focus-ring)` with the `--fd-` focus token.
- [ ] Replace the fixed radius fallbacks (`4px`, `3px`, `2px`) and `--radius-sm` with the `--fd-radius-*` tokens.
- [ ] Replace the hand-made `<p role="alert">` errors with `FieldError` in forms and `Alert` elsewhere.
- [ ] After DS-E02-T16 ships, replace the `kaizen-static-motion` rule in `globals.css` with the design system attribute.
- [ ] Validate complete desktop/mobile journeys and final gates.
- [ ] After local review and the consolidated DS release (DS-E04-T01), consume that exact version. KZ-E10-T10 installs `0.9.0` first.

## Validation

- `pnpm db:status` and `pnpm workspace:ensure` pass.
- Real imports of the `@fradelli/ui` subpaths resolve.
- Tests of the changed forms and dialogs, lint, types, structure, translations, formatting, and build pass.
- Journeys pass in desktop and mobile Chromium.
- Final gates and package checks follow the migration plan; a tarball is not treated as a published release.

## Acceptance criteria

- [ ] Kaizen imports generic controls and their appearance only from the public subpaths of `@fradelli/ui`.
- [ ] Composition, domain rules, and submission contracts remain in Kaizen code, not in the package.
- [ ] `docs/product/telas/componentes-shadcn.md` records code, tests, browser, and physical-device limitations as separate evidence for each flow.
- [ ] No catalog or release item is marked complete in the inventory without linked proof.

## Result

Delivered locally, not published:

- 2026-11-13: catalog migration applied, 16 migrations up to date, workspace confirmed. Select candidate installed via pnpm, hash checked, real imports passed. Warm-up selector migrated, preserving serialization, suggestions, and drafts. Offline frozen install, build, lint, types, structure, translations, format, and roadmap governance passed; 21 form tests and 47 editor/card tests passed. At 1440×1000 and emulated 390×844: real submission, draft, Escape, focus, and geometry passed; Checkbox checked in foundations. Synthetic activities deleted through the UI, with deletion history preserved.
- 2026-11-13: floating bar with Mira Item, StatusIndicator, Lucide, and touch target, consumed from the `activity` candidate. Fixed layout with no reserved space; active/paused states and reduced motion passed at 1440, 390, and 320 px. DS: six targeted tests, four stories, build, and tarball passed. Kaizen: 21 bar/reconciliation tests, build, and static checks passed. Evidence and hash are in the inventory. The app ran locally on port 3100 from the production build; no publication or deploy.
- 2026-11-14: executor package (counting/volume rules, Mira Switch, responsive dialogs, header, table, consistent modal opening). Decisions and evidence: `docs/plans/design-system/AJUSTES-DO-EXECUTOR-MIRA.md`.

Open points:

- The native options popover intercepts clicks over the nested delete confirmation; keyboard deletion works. Do not declare the pointer delete flow approved.
- Executor fixes discussed separately: sides side by side, uniform background in the darkest tone, disabled load without focus, and counting by filled measures with ✓ exclusive to rest. The counting change is an approved functional change and needs its own review of contracts and regressions.
- Full migration, catalog, release, and the complete sets journey remain pending. Preserve the previous branch and changes without re-running DONE tasks.
