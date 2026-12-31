---
id: KZ-E06-T56
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T49]
---

# Show highlighted muscle thumbnails in the exercise picker

## Objective

Add only a highlighted close-up beside each existing muscle filter option when users create a program, build a workout or add an exercise.

## Inputs

- `fradelli/playbook: projects/kaizen/epics/E06-training-execution/T31-add-training-plan-editor.md` — exercise picker in the program editor.
- `data/catalogs/exercicios.json` — group identifiers behind the filter options.
- `public/training-atlas/atlas.png` and `src/features/training/ui/lib/workout-muscle-atlas/regions.json` — graphite mascot texture and regions.

## Deliverables

- A group-to-region and framing map in `src/features/training/ui/lib/workout-muscle-atlas/`.
- Illustrated muscle rows in the shared picker and tests for coverage, selection and accessible names.

## Subtasks

- [x] Inventory the actual muscle filter choices and map each to its visible regions and best view.
- [x] Reuse the existing atlas to frame each target beside its label. Highlight only the target with a contrasting design system accent. Show the chest for pectorals, shoulder to elbow for biceps and the rear view for back muscles.
- [x] Preserve the row's selection indicator independently of the highlight. Keep the image decorative and the text usable on its own.

## Validation

Check all choices on mobile and desktop with both locales. Compare the filtered IDs before and after adding thumbnails. Block image loading and test keyboard selection, clearing and screen reader output.

## Acceptance criteria

- [x] A mapping test covers each selectable muscle group and rejects unknown region IDs.
- [x] Visual review confirms a readable, correctly highlighted close-up beside each label at 320 px, 390 px and desktop widths.
- [ ] Each label is announced once with its selection state. Filtering and clearing return identical results with images loaded or blocked.

## Out of scope

Equipment artwork belongs to KZ-E06-T55. Exclude exercise illustrations, new mascot designs and filtering rule changes.

## Result

Delivered on 2026-12-31 in [Kaizen PR #167](https://github.com/fradelli/nextjs-kaizen-app/pull/167) (`007ccc7`). All seven CI checks passed. The picker shows 16 muscle groups with 48 px atlas crops. Chrome checks covered 320, 360, 390 and 1366 px.

Closed at the owner’s request. Unchecked items reflect validation still outstanding, including a full screen reader pass with images blocked.
