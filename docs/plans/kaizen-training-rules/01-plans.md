# 01 · Plans

A plan groups workouts and warm-ups, and today it also carries the weekly schedule. This file covers what a plan is, who owns it, how it is named, listed, and opened. Choosing the active plan is in [08-active-plan.md](08-active-plan.md); the workouts inside a plan are in [02-workouts-and-warm-ups.md](02-workouts-and-warm-ups.md).

Decisions: **D1** each person builds their own training · **D2** the database is the only source, no JSON · **D3** no plan versions. See [README.md](README.md).

---

### PL-01 · A plan has no owner

- **What it says:** A plan is stored with no person or workspace attached. Every workspace lists and opens every plan in the database. Only the plan name and workout names are per workspace.
- **Where:**
  - `prisma/models/training.prisma:115`: `TrainingPlanVersion` has no `workspaceId`.
  - `src/features/training/data/prisma-training-plan-catalog-repository.ts:44`: `listTrainingPlans` reads every plan with no workspace filter.
  - `src/features/training/data/prisma-training-plan-catalog-repository.ts:80`: `findTrainingPlanVersion` opens any plan by ID.
- **Suggestion:** **Change.** Under D1 each plan must belong to one workspace. Every read and write filters by the workspace the server resolves. Opening another person's plan returns "not found", never "forbidden", so the plan's existence is not revealed.
- **Owner decision:** Change. Delivered in KZ-E17-T08: each plan belongs to one workspace.

### PL-02 · A plan can only come from the JSON import

- **What it says:** No screen creates a plan. Plans enter the database only through the import of `data/plans/*.json`, and each plan must point to the import batch that brought it.
- **Where:**
  - `prisma/models/training.prisma:126`: `importBatchId` is required, and `training_plan_version_u2` makes it unique.
  - `src/features/plan-definition-import/`: reads the JSON files from git and writes them.
  - `scripts/import-versioned-plan-definitions.ts` and the `data:import` package script.
- **Suggestion:** **Change.** D1 and D2 require creating a plan in the app. Drop the import batch link and the import path. The existing JSON files move to the personal vault, as already decided.
- **Owner decision:** Change. Saving plans in the app was delivered in KZ-E06-T29. The editor is KZ-E06-T31; the import ends with KZ-E06-T34 and KZ-E12-T26.

### PL-03 · A plan never changes after it is stored

- **What it says:** The database rejects any update to a plan, its workouts, its exercises, or its prescriptions, with the error `DEFINITION_IMMUTABLE`. Changing a plan means importing a new version.
- **Where:**
  - `prisma/migrations/20260913011504_initial_p0/migration.sql:671`: function `reject_definition_change`.
  - Same file, lines 872–875: trigger `definition_immutable` on `exercise_definition`, `training_plan_version`, `training_session_definition`, and `training_exercise_definition`.
- **Suggestion:** **Change.** Under D3 a plan is edited in place. The KZ-E06-T29 rule still holds: when an edit removes or changes something a recorded workout used, keep that earlier composition hidden while the record exists. Every other edit simply overwrites. The trigger goes away for these tables.
- **Owner decision:** Change. Delivered in KZ-E06-T29 for plans saved in the app: a composition a recorded workout uses stays, hidden. The active plan still refuses edits; see [Q-20](09-open-questions.md#q-20) and [Q-10](09-open-questions.md#q-10).

### PL-04 · A plan can never be deleted

- **What it says:** The database rejects deleting a plan, a workout, an exercise, or a prescription, even when nothing uses it.
- **Where:**
  - `prisma/migrations/20260913011504_initial_p0/migration.sql:665`: function `reject_history_delete`.
  - Same file, lines 857–860: trigger `history_delete` on the same four tables.
  - Every foreign key to these tables uses `onDelete: Restrict` (`prisma/models/training.prisma:149`, `:178`, `:179`, `:325`–`:327`).
- **Suggestion:** **Change.** The owner asked to delete plans, workouts, and warm-ups, and decided that deleting keeps the history. A plan nothing refers to is removed for real. A plan that recorded workouts used needs a defined behavior: see [Q-01](09-open-questions.md#q-01).
- **Owner decision:** Change. Delivered in KZ-E06-T32, with one difference from the suggestion: deleting always hides the plan and keeps its rows. See [Q-01](09-open-questions.md#q-01).

### PL-05 · A plan exists in numbered versions

- **What it says:** A plan is identified by a text `planId` plus a `version` string, and the pair is unique. The same plan can exist in many versions, and each version is a separate row with its own workouts.
- **Where:** `prisma/models/training.prisma:132` (`training_plan_version_u1`); versions are compared numerically in `src/features/training/application/list-training-plans.ts:62`.
- **Suggestion:** **Remove.** D3 removes versions. A plan becomes one row with a UUID. The text `planId` was a JSON file identifier and goes too.
- **Owner decision:** Remove. The person sees one plan with no versions (owner, 2026-12-14; KZ-E06-T29). Earlier compositions stay only as hidden data for recorded workouts.

### PL-06 · The plans list shows one entry per plan, active plan first

- **What it says:** The list groups versions by plan and shows the active version, or the newest one when the plan is not active. The active plan comes first. The rest are sorted by `planId` from Z to A, then by newest version.
- **Where:** `src/features/training/application/list-training-plans.ts:18` (`listTrainingPlans`), `:56` (`pickDisplayedVersion`), `:69` (`compareTrainingPlansForList`).
- **Suggestion:** **Change.** Keep "active plan first". Without versions (D3) there is nothing to group. Sorting by `planId` only worked because the JSON IDs began with a date. Sort the rest by last change, newest first, or let the person order them: see [Q-02](09-open-questions.md#q-02).
- **Owner decision:** Change. Active plan first, then last changed first. See [Q-02](09-open-questions.md#q-02).

### PL-07 · A plan name is optional, trimmed, and 1–80 characters

- **What it says:**
  - A plan has no name until someone renames it; the screens then show "Plano sem nome".
  - A rename trims the text and collapses inner spaces. The result must have 1 to 80 characters, and the database checks the same limit.
  - Saving the current name again changes nothing.
  - The name applies to every version of the plan.
- **Where:**
  - `src/features/training/application/manage-training-plans.ts:6` (limit) and `:53` (`normalizeName`).
  - `prisma/migrations/20261214040757_training_plan_names_and_app_activation/migration.sql:33` (check).
  - `src/features/training/data/prisma-training-plan-catalog-repository.ts:98` (`renameTrainingPlan`).
  - The "Plano sem nome" fallback is the `unnamedPlan` message, used in `training-plan-card.tsx:24`.
- **Suggestion:**
  - **Keep** trimming, collapsing spaces, the 80-character limit, and "unchanged" for the same name.
  - **Change** the rest. When a person creates the plan, the name is required, so "Plano sem nome" goes away. The name becomes a column of the owned plan, and the side table `training_plan_name` goes away.
- **Owner decision:** Keep the name rules. Change the rest as suggested. KZ-E06-T29 already requires a name for a plan saved in the app; imported plans can still have none.

### PL-08 · A plan carries its source status and source dates

- **What it says:** Each plan stores the `source_status`, `source_created_on`, and `source_updated_on` read from its JSON file. The status reaches the plan screen data as `sourceStatus`.
- **Where:** `prisma/models/training.prisma:115`–`:126`; `src/features/training/application/get-public-training-plan.ts` (`projectAvailablePublicTrainingPlan`).
- **Suggestion:** **Remove.** These describe the JSON file, not the plan (D2). Keep only `created_at` and `updated_at` written by the database.
- **Owner decision:** Remove.

### PL-09 · Opening an older version redirects to the version shown

- **What it says:** If the address names a version that is neither active nor the newest, the page redirects to the active version or, failing that, the newest one.
- **Where:** `src/app/plans/[planId]/page.tsx:18`.
- **Suggestion:** **Remove** with versions (D3). An unknown or deleted plan ID shows "not found".
- **Owner decision:** Change, instead of the suggested removal. The address of an earlier composition opens the current plan (KZ-E06-T29). An unknown or deleted plan shows "not found".

### PL-10 · A plan card counts only workouts, not warm-ups

- **What it says:** The number shown on a plan card counts sessions with the role "main". Warm-ups are not counted.
- **Where:** `src/features/training/data/prisma-training-plan-catalog-repository.ts:44` (`_count` with `assignmentRole: "main"`).
- **Suggestion:** **Keep.** A warm-up is not a workout.
- **Owner decision:** Keep.

### PL-11 · A plan address must hold a valid UUID

- **What it says:** A plan page or action with a malformed ID is treated as not found (pages) or invalid (actions), without touching the database.
- **Where:** `src/features/training/application/manage-training-plans.ts:8`; `src/features/training/application/get-training-plan.ts`; `z.uuid()` in `src/app/plans/training-plan-actions.ts`.
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### PL-12 · Plan actions check origin, and the server resolves the workspace

- **What it says:** Every plan action:
  - rejects a request from another origin;
  - rejects any form that sends `workspaceId` or `workspace_id`;
  - takes the workspace from the server. Today this is always the fixed personal workspace set in `PERSONAL_WORKSPACE_ID`.
- **Where:** `src/app/plans/training-plan-actions.ts` (`rejectUntrustedRequest`); `src/lib/security/workspace.ts:10` (`resolveFixedWorkspace`).
- **Suggestion:**
  - **Keep** the origin and form checks; the repository rules require them.
  - **Change** the fixed workspace into the signed-in person's workspace when Google sign-in lands (D1). Every plan read and write must then also check ownership (PL-01).
- **Owner decision:** Keep the origin and form checks. Change the fixed workspace into the signed-in person's workspace (KZ-E17-T04 and KZ-E17-T05).

### PL-13 · Requested, not built: delete a plan

- **What it says:** From the "⋯" menu on the Plans page, a person deletes a plan. Recorded workouts stay in history (KZ-E06-T29).
- **Where:** Not in the code. Recorded in `projects/kaizen/epics/E06-training-execution/T29-create-and-edit-training-plans.md` (playbook).
- **Suggestion:** **Change**, meaning build it after PL-03 and PL-04 are changed. What happens when the deleted plan is the active one: see [Q-03](09-open-questions.md#q-03).
- **Owner decision:** Change. Delivered in KZ-E06-T32. The active plan cannot be deleted; see [Q-03](09-open-questions.md#q-03).

---

Open questions for this area: [Q-01](09-open-questions.md#q-01), [Q-02](09-open-questions.md#q-02), [Q-03](09-open-questions.md#q-03), [Q-27](09-open-questions.md#q-27), [Q-29](09-open-questions.md#q-29).
