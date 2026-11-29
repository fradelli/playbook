---
id: PB-E03-T05
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [PB-E03-T01]
---

# Use Lucide icons in the roadmap viewer

## Objective

The roadmap viewer draws its icons with the Lucide drawings that the design system asks for, without installed packages.

## Context

- `fradelli/design-system: docs/governance/shared-ui-style.md` asks for Lucide icons. The viewer uses text characters (`↗`, `←`, `→`, `›`, `✓`) and the browser's own arrow on selects and `details`.
- The icons of `@fradelli/ui` are React components in a restricted package. Its `lucide-icons` entry exports only `Trash2` on 2026-11-28, and its larger catalog is the older Phosphor set.
- The design system pins `lucide-react` `1.71.0`, under the ISC license, which requires the copyright and permission notice in every copy.

## Decisions

- 2026-11-28, maintainer: copy into the viewer only the Lucide drawings it uses, with the version recorded.

## Inputs

- `fradelli/design-system: docs/governance/shared-ui-style.md` — the icon rule.
- `fradelli/design-system: package.json` — the pinned `lucide-react` version.
- `viewer/app.js` — the `↗`, `←`, `→`, and `›` characters and the three `<select>` elements.
- `viewer/markdown.js` — the `✓` of a done checklist item.
- `viewer/styles.css` — `.md a.file-link::after`, the select styles, and `details.card summary`.

## Deliverables

- `viewer/icons.js` with the drawings the viewer uses, the Lucide version, and the ISC notice.
- `viewer/app.js`, `viewer/markdown.js`, and `viewer/styles.css` with the characters and browser arrows replaced.

## Subtasks

- [ ] Choose the Lucide drawing for each character: external link, previous, next, breadcrumb separator, check, select arrow, and `details` arrow.
- [ ] Add the drawings to `viewer/icons.js` at the version that the design system pins, with the ISC notice.
- [ ] Replace the characters and the browser arrows.
- [ ] Hide each decorative icon from assistive technology and keep the visible label of each control.

## Validation

- `npm test` and `npm run roadmap:check` pass.
- `rg -n "[↗←→›✓]" viewer/` finds no character used as an icon.
- `npm run roadmap:view`: the icons show on a task page, an epic page, the documents tab, and the filters, with the network blocked too.
- At 390 and 320 px no page has horizontal scroll.

## Acceptance criteria

- [ ] Every icon in the viewer is a Lucide drawing from `viewer/icons.js`, except the Fradelli logo and the status, live, and map shapes.
- [ ] `viewer/icons.js` names the Lucide version and includes the ISC copyright and permission notice.
- [ ] Each icon takes its color from the text around it.
- [ ] The viewer works with no installed packages, and the icons load without a network connection.

## Out of scope

- Exporting more Lucide icons from the design system.
- The Fradelli logo, whose kit is provisional, and the status, live, and map shapes, which are not icons.

## Risks

- A copy does not follow the design system when it changes its Lucide version. The recorded version shows the difference.

## Result

Not started.
