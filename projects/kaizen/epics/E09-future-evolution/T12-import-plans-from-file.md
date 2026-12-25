---
id: KZ-E09-T12
epic: KZ-E09
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T29, KZ-E17-T07]
---

# Import a training or nutrition plan from a file

## Cancellation on 2026-12-22

The owner decided that training and nutrition plans are never imported. People write them in the app. The ID is kept only for history.

## Objective

Let a person upload an Excel or JSON file, review and edit the plan it produces, and save it to their own workspace.

## Context

- The import of the owner's plans from the repository files under `data/` ends with KZ-E17-T07. This task is the replacement for every account.
- KZ-E06-T29 builds the training plan editor, which the review step reuses.
- Unknown: nutrition plans have no in-app editor and no task for one yet. KZ-E17-T07 plans where nutrition plans live per workspace.

## Decisions

- 2026-12-10, owner: the import is a file input in the app, for Excel or JSON. The imported file produces the plan data, and the person edits it before saving.
- 2026-12-10, owner: priority `P3`.

## Inputs

- `docs/plans/accounts/ACCOUNT-DATA-MAP.md` — where training and nutrition plans live per workspace, from KZ-E17-T07.
- `prisma/models/workout-plans.prisma` — training plan tables.
- `src/features/training/domain/workout-prescription.ts` — measure and set rules a file must satisfy.
- `src/app/plans/` — the plan pages and the editor from KZ-E06-T29.
- `data/plans/` and `data/nutrition/` — the current files, as examples of the content a template must hold.
- `messages/pt-BR.json` and `messages/en.json` — message catalogs.

## Expected behavior

- The Plans page offers an import with a file input that accepts `.xlsx` and `.json`.
- The person can download a template for each format.
- After upload, the plan opens in the editor, not yet saved, with every problem of the file shown next to its row.
- Saving creates a plan in the person's workspace; cancelling saves nothing.

## Deliverables

- The file format for training and nutrition plans, with an Excel and a JSON template.
- A server-side parser that turns a file into an unsaved plan and a list of row problems.
- The import entry and the review step on the Plans page, in Portuguese and English.
- A `CHANGELOG.md` entry.

## Subtasks

- [ ] Define the file format and the templates from the plan model.
- [ ] Parse Excel and JSON on the server, with a size limit and no formulas or macros executed.
- [ ] Validate the rows with the domain rules and report each problem with its row.
- [ ] Open the parsed plan in the editor without saving it.
- [ ] Save the reviewed plan in the workspace of the signed-in account.
- [ ] Add nutrition plans once their workspace tables and editor exist.

## Validation

- Unit tests parse each template, a file with invalid rows, an empty file, and a file over the size limit.
- An integration test imports a file, edits a row, saves, and finds the plan only in the importing account's workspace.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:integration`, and `pnpm build` pass.

## Acceptance criteria

- [ ] Uploading a valid template opens an unsaved plan in the editor.
- [ ] A file with invalid rows shows each problem with its row and saves nothing.
- [ ] Cancelling the review leaves no plan in the workspace.
- [ ] A saved plan appears only in the workspace of the account that imported it.

## Out of scope

- The repository import from `data/`, which KZ-E17-T07 plans to remove.
- Importing executions, history, or the schedule.

## Result

Not started.
