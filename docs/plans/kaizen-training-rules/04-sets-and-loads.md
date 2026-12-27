# 04 · Sets and loads

What a person records for each exercise of a workout: sets, their measures, the load, confirming a set, rest, and totals. How the workout is started and finished is in [05-execution.md](05-execution.md). The "Anterior" column is in [06-history-and-previous.md](06-history-and-previous.md).

Decisions: **D1** each person builds their own training · **D2** the database is the only source, no JSON · **D3** no plan versions. See [README.md](README.md).

In this file, **the set editor** means `src/features/training/ui/components/training-day-page/components/training-session/components/training-exercise/components/training-local-exercise-editor/training-local-exercise-editor.tsx`.

---

### SE-01 · A workout exercise starts with one empty set per prescribed set

- **What it says:** When a workout opens, each workout exercise shows as many empty sets as its prescription says. Warm-up exercises show none (WO-08).
- **Where:** `src/features/training/application/get-training-plan-workout.ts:47`; `src/features/training/ui/hooks/use-training-exercise-draft/use-training-exercise-draft.utils.ts` (`createTrainingSetDrafts`).
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### SE-02 · A set is a work set or a warm-up set

- **What it says:**
  - Each recorded set is `work` or `warmup`, and the database checks the value.
  - Warm-up sets are listed first and numbered on their own: "Aquecimento 1, 2…", then "Série 1, 2…".
  - These warm-up sets belong to one exercise. They are not the warm-up session of WO-08.
- **Where:** `prisma/migrations/20261029190000_training_set_confirmation/migration.sql:2`; set editor, line 80 (order) and line 104 (numbering).
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### SE-03 · A person can add sets, up to 100 per exercise

- **What it says:**
  - During a workout, the person adds a work set or a warm-up set to any exercise.
  - A new set takes the next number, and the limit is 100 sets per exercise.
  - The server accepts set numbers from 1 to 100, with no repeats.
- **Where:** set editor, line 58 (`addSet`) and line 252 (limit); `src/features/training/data/prisma-training-repository.ts:1608` (`validateCompleteExerciseSetInput`); `src/app/workout/training-actions.ts` (`setNumber` max 100).
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### SE-04 · A set cannot be removed

- **What it says:** The set editor has no way to remove a set, whether prescribed or added by mistake. An unused set is left empty and saved as not done.
- **Where:** set editor (no remove action).
- **Suggestion:** **Change.** Allow removing a set added by mistake. Whether a prescribed set can be removed too, or must stay as "not done", is open: see [Q-17](09-open-questions.md#q-17).
- **Owner decision:** Change. Only sets the person added can be removed. See [Q-17](09-open-questions.md#q-17).

### SE-05 · What counts as a performed set

- **What it says:**
  - A set is performed only when its measures are whole numbers above zero. Which measures depends on the dose scope (EX-08):
    - total: one value (repetitions, seconds, or contacts);
    - each side: both left and right;
    - two directions: forward and backward;
    - four directions: flexion, extension, left, and right.
  - When the exercise takes a load, the load must also be filled. It must be a number of zero or more with up to three decimals, and a comma is accepted.
- **Where:** `src/features/training/domain/training-set-execution.rules.ts:30` (`hasPerformedTrainingSetMeasures`) and `:62` (`requiredDirections`).
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### SE-06 · A set is confirmed with a check, only once it is performed

- **What it says:**
  - The check on a set can only be ticked when the set is performed (SE-05).
  - If a measure is later changed so the set no longer counts, the check clears by itself.
  - When the workout is saved, the server recomputes "confirmed" from the measures, so a check cannot be forced.
- **Where:** set editor, line 29 (`updateSetMeasure`) and line 41 (`toggleSetConfirmation`); `src/features/training/data/prisma-training-repository.ts:434` and the completion at `:784` (both recompute `confirmed`).
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### SE-07 · Confirming a set starts the rest timer

- **What it says:**
  - Ticking a set starts a rest countdown for the exercise's rest time, if it has one.
  - Only one rest timer runs at a time, across all exercises; starting one clears the others.
  - Unticking the set, or editing it so it stops counting, cancels its timer.
- **Where:** set editor, line 41; `src/features/training/ui/hooks/use-training-activity-draft/use-training-activity-draft.ts` (`updateExercise` clears other timers).
- **Suggestion:** **Keep.** The rest time comes from the prescription (EX-05), one value per exercise. Rest per set would need the richer model (EX-11).
- **Owner decision:** Keep. The rest time follows each set once KZ-E06-T33 is done.

### SE-08 · Load only where the exercise takes load

- **What it says:**
  - The load field is disabled for an exercise that does not take load, and the server rejects a load sent for one ("Este exercício não aceita carga.").
  - A load is zero or more, with up to three decimals; a comma is stored as a dot.
  - The column is a decimal with up to three decimal places, checked as zero or more.
  - The column header shows the exercise's load unit, "kg" by default. The column is named `load_kg`.
- **Where:**
  - `src/features/training/data/prisma-training-repository.ts:1208` (`normalizeLoad`).
  - `prisma/models/training.prisma:390`.
  - `prisma/migrations/20260919040000_unify_training_activity_execution/migration.sql:176` (check).
  - Set editor (load field disabled).
- **Suggestion:**
  - **Keep** the rules.
  - Note that the unit can differ from kg ("load unit" on the exercise) while the column says kg. Decide whether loads are always kg: see [Q-18](09-open-questions.md#q-18).
- **Owner decision:** Keep. Loads are always in kilograms; see [Q-18](09-open-questions.md#q-18).

### SE-09 · At least as many work sets as prescribed must be sent

- **What it says:**
  - When a workout is completed, each workout exercise must send at least the prescribed number of work sets. It can send more, up to 100.
  - Sets left empty are saved as not done, so in practice the person never has to fill every set.
  - A set that is ticked must really be performed.
- **Where:** `src/features/training/data/prisma-training-repository.ts:1608` (first branch of `validateCompleteExerciseSetInput`).
- **Suggestion:** **Keep**, but revisit together with SE-04 and [Q-17](09-open-questions.md#q-17): if a prescribed set can be removed, "at least as many as prescribed" must change.
- **Owner decision:** Keep. A prescribed set cannot be removed, so the minimum still holds.

### SE-10 · Older saving path: exact count, in order, no gaps

- **What it says:**
  - When sets arrive without the "confirmed" flag, a stricter old rule applies:
    - exactly the prescribed number of sets;
    - numbered 1, 2, 3 with no gaps;
    - no performed set after a set that was not performed.
  - The current screens always send the flag.
- **Where:** `src/features/training/data/prisma-training-repository.ts:1608` (second branch, after the `confirmed` check).
- **Suggestion:** **Remove.** It serves records from before set confirmation existed. No current screen uses it.
- **Owner decision:** Remove.

### SE-11 · An empty field counts as zero when the workout is saved

- **What it says:** When the workout is completed, an empty measure is saved as 0. Text that is not a whole number is rejected with "Revise os valores das séries."
- **Where:** `src/features/training/data/prisma-training-repository.ts:1121` (`parseDraftInteger`).
- **Suggestion:** **Keep.** A zero set is not performed (SE-05), so it shows as not done in history.
- **Owner decision:** Keep.

### SE-12 · Volume counts load × repetitions of confirmed work sets

- **What it says:**
  - The workout total adds load × repetitions for each work set that is confirmed and performed.
  - For each-side exercises, repetitions are left plus right.
  - These count nothing:
    - warm-up sets;
    - exercises without load;
    - exercises measured in seconds or contacts.
- **Where:** `src/features/training/domain/training-set-execution.rules.ts:12` (`trainingSetVolumeKg`); `workout-totals.tsx`.
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### SE-13 · Sets with data but no check are still saved

- **What it says:** Every set on the screen is saved at completion, ticked or not. History later shows an unticked set as "skipped".
- **Where:** `src/features/training/data/prisma-training-repository.ts:784`; `src/features/training/data/read-training-exercise-history.ts` (status from `confirmed`).
- **Suggestion:** **Keep.** It preserves what the person typed. See HI-05 for how this affects "Anterior".
- **Owner decision:** Keep.

### SE-14 · There is no target load or target repetitions per set

- **What it says:** A prescription has only a set count, a dose range, and a text. Nothing stores "set 2: 60 kg × 10". The unused model (EX-11) can hold per-set targets, including blank target loads.
- **Where:** `prisma/models/training.prisma:161`; `src/features/training/domain/workout-prescription.ts` (no consumer).
- **Suggestion:** **Open.** It depends on what a person enters when building a workout (D1). See [Q-16](09-open-questions.md#q-16).
- **Owner decision:** Change. Each set has its own target dose, load, and rest. KZ-E06-T29 stores them; KZ-E06-T33 shows them in the workout.

### SE-15 · An exercise comment has at most 1,000 characters

- **What it says:** Each exercise of a recorded workout can carry a comment. It is trimmed, and an empty comment is stored as nothing. The limit of 1,000 characters is checked by the action, the server, and the database.
- **Where:** `src/features/training/data/prisma-training-repository.ts:1230` (`normalizeComment`); `prisma/migrations/20260919040000_unify_training_activity_execution/migration.sql:140`.
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### SE-16 · Each exercise is marked done on its own

- **What it says:** Besides its sets, each exercise has a done flag, stored as the moment it was marked. Warm-up exercises use only this flag (WO-08).
- **Where:** `src/features/training/data/prisma-training-repository.ts:434` and `:784` (`completedAt` on the exercise execution).
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### SE-17 · A recorded exercise can be corrected after the workout

- **What it says:**
  - After a workout is completed, the person can correct an exercise's sets, done flag, and comment.
  - The rules of SE-05 to SE-09 apply again.
  - Each exercise has its own revision number, so two tabs cannot overwrite each other.
  - Exercises can only be corrected once the workout is completed.
- **Where:** `src/features/training/data/prisma-training-repository.ts:434` (`saveTrainingActivityExercise`) and `:1140` (`resolveActivityPrescription`, "Exercícios só podem ser corrigidos depois de finalizar a atividade.").
- **Suggestion:** **Keep.** Whether a correction has a time limit: see [Q-19](09-open-questions.md#q-19).
- **Owner decision:** Keep, with no time limit.

---

Open questions for this area: [Q-16](09-open-questions.md#q-16), [Q-17](09-open-questions.md#q-17), [Q-18](09-open-questions.md#q-18), [Q-19](09-open-questions.md#q-19).
