---
id: KZ-E06-T53
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T31]
---

# Add original images to the exercise picker filters

## Objective

Help users recognize each muscle group and piece of equipment when they filter exercises in the program editor.

## Inputs

- `fradelli/playbook: projects/kaizen/epics/E06-training-execution/T31-add-training-plan-editor.md` — "Expected behavior" defines the exercise picker and how its filters work.
- `data/catalogs/exercicios.json` — use the muscle groups that appear in the picker.
- `data/catalogs/equipamentos.json` — match each equipment option to its catalog ID.

## Deliverables

- Original Kaizen mascot illustrations and equipment images in a new `public/exercise-filters/` folder.
- Illustrated filter rows in the exercise picker delivered by KZ-E06-T31, with tests for image selection and accessible labels.

## Subtasks

- [ ] List the filter options in the picker and confirm the Kaizen mascot reference before drawing.
- [ ] Illustrate each muscle group on the mascot with a contrasting accent over the target area.
- [ ] Create an original image of each piece of equipment and match it to the corresponding row.
- [ ] Keep each visible label and selection state accessible when images are unavailable.

## Validation

- Compare the images with the filter options on narrow and wide screens. Check the highlighted area and each equipment image against its label.
- Block image loading and use a keyboard and screen reader to select and clear options in each filter. Check the names, selection states and exercise results.

## Acceptance criteria

- [ ] Visual review confirms that each muscle-group row shows the Kaizen mascot with the correct group highlighted in a contrasting color.
- [ ] Visual review confirms that each equipment row shows an original image of the corresponding equipment.
- [ ] With images blocked, each option retains a visible label and a screen reader announces its name once and reports its selection state.
- [ ] Selecting and clearing options returns the same exercises with and without images.

## Out of scope

Images of individual exercises and changes to the filtering rules.

## Result

Not started.
