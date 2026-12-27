# 08 · Active plan

The active plan is the one the app uses for the schedule, for "Iniciar treino", and for the warm-ups offered when adding activities. This file covers how a plan becomes active and what depends on it.

Decisions: **D1** each person builds their own training · **D2** the database is the only source, no JSON · **D3** no plan versions. See [README.md](README.md).

---

### AP-01 · One active plan per environment, not per person

- **What it says:** The app keeps one active training plan for each environment (local, preview, staging, production). The record has no workspace, so every person using the same environment shares the same active plan.
- **Where:**
  - `prisma/models/platform.prisma:79`: `PlanActivation` has no `workspaceId`.
  - `prisma/migrations/20260913011504_initial_p0/migration.sql:663`: unique index on `(logical_environment, domain)` where `superseded_at IS NULL`.
  - `src/features/training/data/prisma-training-plan-catalog-repository.ts:203` (`findActiveTrainingPlanVersionId`).
  - `src/features/training/data/prisma-training-repository.ts:574` (`findActiveTrainingPlanRow`).
- **Suggestion:** **Change.** This is the most urgent conflict with D1. With two accounts, one person's "Tornar ativo" replaces the other person's plan. The active plan must belong to the workspace: one current activation per workspace, and the plan must belong to that same workspace.
- **Owner decision:** Change. Delivered in KZ-E17-T08: one active plan per workspace.

### AP-02 · Activating a plan keeps the full activation history

- **What it says:**
  - Activating a plan marks the current activation as superseded, with a timestamp, and adds a new one.
  - The database:
    - allows only that one change on an activation, setting `superseded_at` once;
    - rejects deleting an activation;
    - keeps one current activation per environment.
  - Two activations at the same moment are retried up to three times, then answered with "conflict".
- **Where:**
  - `src/features/training/data/prisma-training-plan-catalog-repository.ts:152` and `:171` (`activateInTransaction`).
  - `prisma/migrations/20260913011504_initial_p0/migration.sql:690` (update guard) and `:856` (`history_delete`).
  - `prisma/migrations/20261214040757_training_plan_names_and_app_activation/migration.sql:9`.
- **Suggestion:**
  - **Change.** A log of every activation is history kept for its own sake, which D3 rejects for plans. The schedule needs only the date the current plan became active (SC-03).
  - Simplest model: the workspace stores its active plan and the activation date. Keep the "one at a time" guarantee and the conflict retry.
  - If you want "since when was each plan active" for reports, keep the log. See [Q-07](09-open-questions.md#q-07).
- **Owner decision:** Keep the activation log, instead of the suggested change. KZ-E17-T08 moved it to the workspace. See [Q-07](09-open-questions.md#q-07).

### AP-03 · The active plan can come from an imported pointer file

- **What it says:** An activation can point to the import batch of `data/active.json`, the JSON file that used to choose the active plan. An activation made in the app leaves this empty.
- **Where:** `prisma/models/platform.prisma:85`–`:86` (`pointerImportBatchId`); read only by `src/features/persisted-data-integrity/`.
- **Suggestion:** **Remove.** It is the JSON pointer (D2). The integrity check that reads it goes with the import machinery.
- **Owner decision:** Remove, with the import (KZ-E12-T26).

### AP-04 · Activating the plan that is already active changes nothing

- **What it says:** If the chosen plan is already active, the action answers "unchanged" and writes nothing.
- **Where:** `src/features/training/data/prisma-training-plan-catalog-repository.ts:171` (`activateInTransaction`).
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### AP-05 · Without an active plan, nothing plan-based appears

- **What it says:**
  - When no plan is active:
    - the schedule shows no plan activities;
    - "Iniciar treino" is refused with "O treino selecionado não pertence ao plano ativo.";
    - adding a structured workout to the schedule is refused;
    - the plan data used by the schedule screens reports "unavailable".
  - Sport and mobility activities can still be added.
- **Where:**
  - `src/features/training/data/ensure-scheduled-training-day.ts:95` (`loadScheduledTrainingDay` returns nothing).
  - `src/features/training/data/prisma-training-repository.ts:661` and `:1469`.
  - `src/features/training/application/get-public-training-plan.ts`.
- **Suggestion:** **Keep** the behavior. Under D1 a new person starts with no plan at all, so the empty state needs a design. See [Q-08](09-open-questions.md#q-08).
- **Owner decision:** Keep. A person with no plan sees an empty state; see [Q-08](09-open-questions.md#q-08).

### AP-06 · Only workouts of the active plan can be started or scheduled

- **What it says:** Starting a workout and adding or changing a structured workout on the schedule both require that workout to belong to the active plan. Workouts of other plans can be opened and read but not started.
- **Where:** `src/features/training/data/prisma-training-repository.ts:661` (`startTrainingWorkoutInTransaction`) and `:1469` (`resolveActivityDefinition`).
- **Suggestion:** **Keep** for now; it keeps the schedule tied to one plan. Whether a person can do a one-off workout from another plan: see [Q-09](09-open-questions.md#q-09).
- **Owner decision:** Keep.

### AP-07 · Changing the active plan does not touch recorded or materialized workouts

- **What it says:**
  - Recorded workouts keep the plan version they used.
  - Future activities already saved on the schedule keep their old workout until KZ-E06-T13 reconciles them.
  - Dates that were only projected from the old plan switch to the new plan at once.
  - The confirmation dialog says: "Os treinos já registrados continuam como foram feitos…"
- **Where:** `src/features/training/application/manage-training-plans.ts:62` (comment on `activateTrainingPlan`); the `activateHistory` message in `messages/pt-BR.json`.
- **Suggestion:** **Keep** for recorded workouts. For saved future activities: see [Q-10](09-open-questions.md#q-10).
- **Owner decision:** Keep for recorded workouts. Change saved future activities; see [Q-10](09-open-questions.md#q-10).

### AP-08 · The active plan is listed first and has no menu

- **What it says:**
  - The active plan is first in the Plans list.
  - Its page header has no "⋯" menu.
  - An inactive plan's header has a "⋯" menu with one action, "Tornar ativo", which opens a confirmation dialog naming the plan it replaces.
- **Where:** `src/features/training/application/list-training-plans.ts:69`; the plan header component (`TrainingPlanHeader`); `training-plan-activate-dialog.tsx:63`.
- **Suggestion:** **Keep.** It changes when the requested "⋯" menu is built (AP-09).
- **Owner decision:** Keep the active plan first. Its menu gains "Desativar"; see [Q-11](09-open-questions.md#q-11).

### AP-09 · Requested, not built: change the active plan from the Plans list

- **What it says:** From the "⋯" menu on a plan card in the Plans list, the person makes that plan active, without opening it first.
- **Where:** Not in the code; KZ-E06-T29.
- **Suggestion:** **Change**, meaning build it, reusing the confirmation dialog from AP-08. Whether a person can also leave no plan active: see [Q-11](09-open-questions.md#q-11).
- **Owner decision:** Change. Delivered in KZ-E06-T32.

---

Open questions for this area: [Q-03](09-open-questions.md#q-03), [Q-07](09-open-questions.md#q-07), [Q-08](09-open-questions.md#q-08), [Q-09](09-open-questions.md#q-09), [Q-10](09-open-questions.md#q-10), [Q-11](09-open-questions.md#q-11).
