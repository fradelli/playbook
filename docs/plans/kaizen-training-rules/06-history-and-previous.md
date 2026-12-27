# 06 · History and the "Anterior" column

What the app remembers about past workouts, how it finds the history of an exercise, and how the "Anterior" column on each set is filled. Deleting plans and workouts touches history too: the main open question is [Q-01](09-open-questions.md#q-01).

Decisions: **D1** each person builds their own training · **D2** the database is the only source, no JSON · **D3** no plan versions. See [README.md](README.md).

---

### HI-01 · History is the workout sets of completed activities

- **What it says:**
  - An exercise's history lists every time it was done in a completed activity of the same workspace that was not deleted, newest first.
  - "Newest" means the start instant, or the date when there is no start instant.
  - Only workout exercises count; warm-up exercises are left out.
- **Where:** `src/features/training/data/read-training-exercise-history.ts` (`readTrainingExerciseHistory`: `role: "main"`, `status: "completed"`, `deletedAt: null`).
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### HI-02 · History counts only when it is measured the same way

- **What it says:** A past result shows for an exercise only when it had the same unit, the same scope, and the same load setting as now. "Bench press, 8 reps with load" does not mix with "bench press, 30 seconds without load".
- **Where:** `src/features/training/application/get-training-day.ts:199`; `src/features/training/application/get-training-plan-workout.ts:47`.
- **Suggestion:** **Keep.** When the person can edit a workout (D1), changing an exercise from reps to seconds starts a fresh history for it, which is the honest result.
- **Owner decision:** Keep.

### HI-03 · On a given day, history stops before the workout being shown

- **What it says:** On the workout screen for a date, an exercise's history leaves out:
  - the activity being shown;
  - anything that started after it;
  - activities on later dates.

  When the person opens an old workout, "Anterior" shows what came before that day, not today's numbers.
- **Where:** `src/features/training/data/prisma-training-repository.ts:206` (filter by `startedAt` or date); `read-training-exercise-history.ts` (`upToCivilDate`).
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### HI-04 · A plan's workout page shows the whole history

- **What it says:** On the read-only workout page under a plan (WO-12), history has no date limit: it is everything recorded so far.
- **Where:** `src/features/training/application/get-training-plan-workout.ts:17`; `prisma-training-plan-catalog-repository.ts` (`listTrainingExerciseHistory`).
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### HI-05 · "Anterior" shows the same set from the last session, only if it was done

- **What it says:**
  - For set N of a given kind (work or warm-up), "Anterior" looks at the most recent session that had any set of that kind and takes its set N of the same kind.
  - It shows that set only if it was confirmed as done, as "load × repetitions", "load × left/right", or "load × each direction". Otherwise it shows nothing.
  - So if last time set 3 was skipped, or last time had only 2 sets, set 3 shows no reference, even if an older session had one.
- **Where:** `src/features/training/domain/training-set-execution.rules.ts:54` (`previousTrainingSet`); the set editor (see [04](04-sets-and-loads.md)), lines 130–165.
- **Suggestion:** **Keep** "same set number, same kind, from the last session". Whether to fall back to an older session when the last one has no done set N: see [Q-28](09-open-questions.md#q-28).
- **Owner decision:** Change. Look further back when set N was not done in the last session. See [Q-28](09-open-questions.md#q-28).

### HI-06 · A set's status in history comes from its check, or from its numbers

- **What it says:**
  - A set saved with a check is "completed" when ticked and "skipped" when not.
  - For a set saved before checks existed, the status is worked out from its measures (SE-05). That fallback ignores load.
- **Where:** `src/features/training/data/read-training-exercise-history.ts` (`set.confirmed ?? hasPerformedTrainingSetMeasures(...)`).
- **Suggestion:**
  - **Keep** the check as the source.
  - **Remove** the fallback once old records are migrated or archived; see [Q-27](09-open-questions.md#q-27).
- **Owner decision:** Keep the check as the source. Remove the fallback once old records are migrated or archived.

### HI-07 · History follows the exercise across plans

- **What it says:** History matches by exercise, not by plan or workout. Bench press done in last year's plan shows as "Anterior" in this year's plan.
- **Where:** `src/features/training/data/read-training-exercise-history.ts` (filter on `exerciseId` only).
- **Suggestion:** **Keep.** It is what a person expects when they rebuild their plan (D1). It depends on one stable exercise ID (EX-04).
- **Owner decision:** Keep.

### HI-08 · Recorded workouts point to the exact workout they used

- **What it says:**
  - Each recorded activity and each recorded exercise point to the plan version, the workout, and the prescription they were done with.
  - Those references block deletion (`Restrict`), which is how history keeps its context today.
- **Where:** `prisma/models/training.prisma:325`–`:327` (activity) and `:369` (exercise execution, to the prescription).
- **Suggestion:** **Change**, carefully. Under D3, history keeps pointing at the composition it used (the T29 exception), so these references stay. What changes is the deletion: see [Q-01](09-open-questions.md#q-01). Two options:
  - **Archive:** a deleted plan or workout is hidden from lists but kept for history.
  - **Snapshot:** history copies the names and doses it needs, so the plan can really go.
- **Owner decision:** Keep the references. Change deletion to archiving, delivered for plans in KZ-E06-T32. See [Q-01](09-open-questions.md#q-01).

### HI-09 · A renamed workout shows its new name in history

- **What it says:** Past workouts show the workout's current name, not the name it had when it was done.
- **Where:** `src/features/training/data/training-session-names.ts`; `withActivitySessionNames` in `prisma-training-repository.ts`.
- **Suggestion:** **Keep.** You chose this on 2026-12-14. It holds after the change in WO-04 as long as history points to the workout itself.
- **Owner decision:** Keep.

### HI-10 · An older set of execution tables is still in the schema

- **What it says:**
  - Before activities, workouts were recorded in other tables: `daily_training_assignment`, `training_execution`, `training_exercise_execution`, and `training_set_execution`.
  - The database rejects deleting rows from them.
  - The current screens read the assignment only to know whether a day was already planned; the backup check reads all four.
- **Where:**
  - `prisma/models/training.prisma:189`–`:289`.
  - `prisma/migrations/20260913011504_initial_p0/migration.sql:861`–`:864` (`history_delete`).
  - `src/features/training/data/ensure-scheduled-training-day.ts:95`.
  - `src/features/backup-restore-validation/`.
- **Suggestion:** **Remove** after checking whether they hold anything not already in the activity tables. Archive it in the vault first (D2), and keep the "Preserve IDs and history" repository rule by writing an explicit migration with a rollback. See [Q-27](09-open-questions.md#q-27).
- **Owner decision:** Remove, under the conditions of the suggestion: check the data, archive it, and write a migration with a rollback. Dropping the tables needs its own approval.

---

Open questions for this area: [Q-01](09-open-questions.md#q-01), [Q-27](09-open-questions.md#q-27), [Q-28](09-open-questions.md#q-28).
