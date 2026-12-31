# DS-E02 — Component quality

## Expected outcome

Existing components are accessible, consistent, and fully cataloged before and during the Mira migration.

## Scope

- Menu shortcut highlight.
- Accessible close labels.
- Dark variant and CSS layers.
- Semantic pastel tokens for ColorSwatch.
- Stories, naming, and visual regression.
- New form, selection, navigation, and display components from the Mira recipes.
- A distribution bar, as a recorded exception to the Mira recipes.
- The complete Lucide catalog.
- Improvements found by the roadmap viewer.
- Token and component gaps found by Kaizen.
- Primary and focus colors.
- One complete shade scale for every category color.
- Loading skeletons for the components that show loaded content.

## Out of scope

- Replacing custom components with Mira recipes; it belongs to DS-E03.

## Order

| Task                                                  | Depends on | Outcome                                     |
| ----------------------------------------------------- | ---------- | ------------------------------------------- |
| [DS-E02-T01](T01-fix-menu-shortcut-highlight.md)         | —          | Menu shortcuts highlight on focus           |
| [DS-E02-T02](T02-require-accessible-close-labels.md)     | —          | Close controls named by consumers           |
| [DS-E02-T03](T03-resolve-dark-variant-and-css-layers.md) | —          | Theme independent of the OS and layered CSS |
| [DS-E02-T04](T04-add-semantic-pastel-tokens.md)          | —          | ColorSwatch uses semantic tokens only       |
| [DS-E02-T05](T05-complete-stories-and-naming.md)         | —          | Every component cataloged consistently      |
| [DS-E02-T06](T06-evaluate-visual-regression.md)          | DS-E02-T05    | Visual regression decision recorded         |
| [DS-E02-T07](T07-lint-react-hooks-and-accessibility.md) | — | Hook and JSX accessibility rules in lint |
| [DS-E02-T08](T08-record-button-cursor-change.md) | — | Button cursor decided and announced |
| [DS-E02-T09](T09-add-form-and-selection-recipes.md) | — | Textarea, InputGroup, Combobox, Toggle, ToggleGroup, and ButtonGroup published |
| [DS-E02-T10](T10-add-navigation-and-display-recipes.md) | DS-E02-T09 | Tabs, Breadcrumb, Pagination, Avatar, Spinner, and Empty published |
| [DS-E02-T11](T11-add-distribution-bar.md) | DS-E02-T10 | Distribution bar published |
| [DS-E02-T12](T12-export-complete-lucide-catalog.md) | — | Every Lucide icon available from the package |
| [DS-E02-T13](T13-collect-roadmap-viewer-improvements.md) | DS-E02-T20 | Design system gaps found by the roadmap viewer decided and published, starting with a lilac StatusBadge tone |
| [DS-E02-T14](T14-add-font-size-token-below-xs.md) | — | A 10px font size token below `xs` |
| [DS-E02-T15](T15-add-card-background-surface.md) | — | A Card surface on the page background |
| [DS-E02-T16](T16-add-opt-in-static-motion.md) | — | Motion turned off by a root attribute |
| [DS-E02-T17](T17-brighten-filled-button-tones.md) | — | Filled button tones more vivid in the same hues |
| [DS-E02-T18](T18-add-caption-token-and-interactive-card.md) | — | A caption type token and an interactive Card state |
| [DS-E02-T19](T19-use-neutral-focus-and-primary.md) | — | Primary and focus ring in the light neutral, with a per-component ring color and a visible Accordion focus |
| [DS-E02-T20](T20-complete-category-palette.md) | — | Seventeen category colors with the same six shades |
| [DS-E02-T21](T21-add-component-skeletons.md) | — | Loading skeletons with the same shape as their components |
| [DS-E02-T22](T22-add-decorative-vivid-shade.md) | — | A decorative vivid shade for every category color, kept out of components |
| [DS-E02-T23](T23-fix-select-reopen-race.md) | — | Select stories that reopen the listbox without a race |
| [DS-E02-T24](T24-add-ghost-fields.md) | — | Text fields without a border at rest |
| [DS-E02-T25](T25-fix-drag-inside-dialog.md) | Maintainer merges the version PR | Items of a list inside a dialog move by mouse and touch |
| [DS-E02-T26](T26-add-icon-button-touch-area.md) | Maintainer merges the version PR | Icon-only buttons with a 44 px touch area and the same look |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every required task is `DONE`.
- [ ] Validation and decisions are recorded.
- [ ] The next eligible epic is identified.
