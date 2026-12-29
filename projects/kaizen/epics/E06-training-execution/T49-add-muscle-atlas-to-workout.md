---
id: KZ-E06-T49
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Add the muscle atlas to the workout

## Objective

Let users see which muscle groups they have worked during a structured workout and review the same distribution before saving it.

## Context

The owner approved the first release of the workout atlas. The supplied Kaizen atlas v1 contains the front and back illustrations and a region catalog. The colors summarize recorded work. They do not measure muscle activation, fatigue, or recovery.

## Inputs

- `src/app/workout/activity/training-workout-detail/training-workout-detail.tsx` — shared detail for direct and intercepted navigation.
- `src/features/training/ui/components/training-day-page/components/training-activity-card/training-activity-card.tsx` — active draft, timer, totals and main workout.
- `src/features/training/ui/components/training-day-page/components/training-activity-completion-dialog/training-activity-completion-dialog.tsx` — draft snapshot and save flow.
- `src/features/training/application/training-dto.ts` — exercise identities and prescribed measures.
- `src/features/training/domain/training-set-execution.rules.ts` — valid measures and the existing calculation of volume in kilograms.
- `docs/product/telas/guia-de-estilo.md` and `docs/product/telas/componentes-shadcn.md` — workout and dialog patterns.
- Owner-supplied `v1/atlas/frente.svg`, `v1/atlas/costas.svg` and `v1/atlas/regioes.json` — approved illustration and region identifiers.

## Expected behavior

- Show both views near the top of the dedicated workout while it runs or pauses. Keep the timer and first exercise accessible. Reuse the same summary in the completion dialog before the feedback fields.
- Count a valid working set in the main workout when the user confirms the set or completes the exercise. Count it once when both apply. Exclude warm-up sets and skipped exercises. Reopening the exercise removes only contributions that relied on completion.
- Add one equivalent set per primary group and half per secondary group. Use the larger weight once if the same group has two roles. Both sides and multiple regions of one group share the same count.
- Use a fixed intensity scale across the workout. Provide text totals, coverage and an explanation of the weights. Identify valid entries that still need confirmation. Keep unknown exercises out of the colored results and report the gap.
- Derive the map from the current draft and the completion snapshot. Reuse local assets. If an image fails, keep the numbers, editing, draft recovery and saving available.

## Deliverables

- The workout card and completion dialog listed above, with a shared atlas display, bundled assets, exercise mapping and tests under `src/features/training/` or the application asset directory.
- Localized labels in `messages/en.json` and `messages/pt-BR.json`.
- Updated component evidence in `docs/product/telas/componentes-shadcn.md` and a delivery entry in `CHANGELOG.md`.

## Subtasks

- [x] Match stable exercise identifiers to muscle groups and check each visible region against the atlas catalog.
- [x] Derive the weighted summary from the existing working sets and cover changes to the draft in tests.
- [x] Reuse the display and its text alternative in both locations.
- [ ] Check both entry routes, small screens, keyboard access, recovery and the existing save flow.

## Validation

- Run `pnpm run ci` with the documented disposable test database. Run `git diff --check` and inspect the diff for sensitive data.
- Use focused tests for confirmation, completion, edits, removal, missing mappings and repeated exercise identifiers.
- Inspect both routes in a phone and desktop browser. Check the completion dialog with and without unfinished exercises. Verify that a missing illustration leaves the form usable.

## Acceptance criteria

- [ ] A browser check shows the front and back views in the dedicated running and paused workout on both routes.
- [x] Unit tests show that two confirmed sets add two equivalent sets to a primary group and one to a secondary group.
- [x] Unit tests exclude warm-ups, invalid measures, skipped exercises and duplicate contributions.
- [x] Draft tests reproduce the expected distribution after editing, removing, reopening and restoring sets.
- [x] A test with an unmapped exercise shows partial coverage without assigning it to a muscle.
- [ ] A browser check shows the same breakdown at completion without changing the totals in kilograms, feedback, unfinished-exercise warning or saving behavior.
- [x] Keyboard and narrow-screen checks show readable text totals and reachable actions when the illustration is unavailable.

## Out of scope

The program editor, monthly reports, recommendations, changes to persistence, public plans, standalone warm-ups, retrospective records and feedback corrections stay outside this task.

## Result

Delivered on 2026-12-29 in [Kaizen PR #160](https://github.com/fradelli/nextjs-kaizen-app/pull/160) (`25e8533`), with every CI job green. The Fradelli review of the final commit had no blocking finding. During the workout, two thumbnails beside the totals open the full map in a dialog, as the owner chose.

The browser checks used synthetic data on a temporary page. They covered a partly finished workout at 320, 390, and 1366 px, and a paused workout, an unmapped exercise, and a missing image at 320 px.

The owner closed the task with these checks not run, so their items stay unchecked:

- Both real workout routes with a database.
- Saving a workout in the browser, draft recovery after a reload, and the unfinished-exercise warning.
