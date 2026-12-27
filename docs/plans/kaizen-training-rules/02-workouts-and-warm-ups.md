# 02 · Workouts and warm-ups

Inside a plan, each session is either a **workout** (role `main`) or a **warm-up** (role `preparation`). This file covers what a session holds, how it is named and ordered, and how a warm-up attaches to a workout or to a sport activity. The exercises inside a session are in [03-exercises-and-catalog.md](03-exercises-and-catalog.md).

Decisions: **D1** each person builds their own training · **D2** the database is the only source, no JSON · **D3** no plan versions. See [README.md](README.md).

---

### WO-01 · A session is a workout or a warm-up

- **What it says:** Each session of a plan has a role:
  - `main`: a workout;
  - `preparation`: a warm-up.

  The database type also allows `mobility`, but no code reads a session with that role.
- **Where:** `prisma/models/training.prisma:37` (enum `ExerciseRole`); `:137` (`TrainingSessionDefinition.assignmentRole`, default `main`).
- **Suggestion:** **Keep** `main` and `preparation`. **Remove** `mobility` as a session role: mobility exists as an activity type on the schedule ([07](07-schedule-and-weekly-programming.md)), not as a kind of session. See [Q-26](09-open-questions.md#q-26).
- **Owner decision:** Keep workouts and warm-ups. Remove the mobility session role.

### WO-02 · A session has a name, a target duration, and optional details

- **What it says:**
  - Each session has:
    - a name;
    - a target duration in minutes (required);
    - a short duration (optional);
    - an intensity text (optional);
    - notes (optional).
  - The target duration sets how long a started or scheduled workout lasts (EXE-01, SC-06). The short duration reaches the screen data, but no screen shows it and no rule uses it.
  - A session is identified by a text `sessionId`, unique inside its plan version.
- **Where:** `prisma/models/training.prisma:137`–`:156`.
- **Suggestion:**
  - **Keep** the name, target duration, and notes.
  - **Change** the identifier: use a UUID. The text `sessionId` came from the JSON file (D2).
  - **Remove** the short duration unless you want a "short version" feature, and decide on the intensity text (see [Q-25](09-open-questions.md#q-25)).
- **Owner decision:** Keep the name, target duration, notes, and intensity, which the activity card shows. Change the identifier as suggested. Remove the short duration.

### WO-03 · Workouts are listed before warm-ups, in no chosen order

- **What it says:** A plan page lists every workout first, then every warm-up. Inside each group the order is whatever order the database returns. The plan does not store an order.
- **Where:** `src/features/training/application/order-training-plan-sessions.ts` (`orderTrainingPlanSessionsForReading`).
- **Suggestion:** **Change.** When a person builds their own plan (D1), they expect workouts to stay in the order they put them ("Treino A, B, C"). Store a position per session and let the person reorder. Keep "workouts before warm-ups" if you want that grouping.
- **Owner decision:** Change. KZ-E06-T29 stores the order of workouts; choosing it on screen belongs to KZ-E06-T31. Keep workouts before warm-ups.

### WO-04 · A workout can be renamed, and the name shows everywhere

- **What it says:**
  - A workout's name can be changed in place on the plan page.
  - The new name follows the same rules as a plan name: trimmed, spaces collapsed, 1–80 characters, and the same name means "unchanged".
  - The name is stored per workspace and applies to every version of the plan.
  - It is applied when reading, so the plan page, the workout page, the schedule, and past workouts all show the new name. No recorded data is rewritten.
- **Where:**
  - `src/features/training/application/manage-training-plans.ts:33` (`renameTrainingWorkout`).
  - `src/features/training/data/prisma-training-plan-catalog-repository.ts:120`.
  - `src/features/training/data/training-session-names.ts`.
  - `prisma/migrations/20261214160000_training_workout_names/migration.sql:11` (check).
- **Suggestion:**
  - **Keep** the behavior; you chose "everywhere, history included" on 2026-12-14.
  - **Change** where the name lives. Once workouts are rows the person owns (D1), the rename updates the workout itself, and the side table `training_session_name` goes away.
- **Owner decision:** Keep the behavior. Change where the name is stored, as suggested.

### WO-05 · A warm-up cannot be renamed

- **What it says:** The rename action accepts only workouts; a warm-up keeps the name it came with.
- **Where:** `src/features/training/data/prisma-training-plan-catalog-repository.ts:132`; the plan page passes no rename to warm-up cards.
- **Suggestion:** **Change.** Under D1 the person creates the warm-up and names it, so renaming it should work like renaming a workout.
- **Owner decision:** Change. The server now renames a warm-up the same way as a workout.

### WO-06 · A workout lists compatible warm-ups; the first one is the default

- **What it says:**
  - A workout stores a list of warm-up IDs it is compatible with.
  - When the workout is started, scheduled, or added without a warm-up choice, the first compatible warm-up of the same plan is used.
  - The workout page shows that warm-up above the workout.
- **Where:**
  - `prisma/models/training.prisma:137` (`compatiblePreparationSessionIds`, JSON array).
  - `src/features/training/data/prisma-training-repository.ts:595` (`resolveStructuredPreparation`).
  - `src/features/training/data/ensure-scheduled-training-day.ts:351`.
  - `src/features/training/application/get-training-plan-workout.ts:17`.
- **Suggestion:** **Change.** You asked for "Vincular ao treino" on a warm-up. That fits a direct link better than an ordered JSON list:
  - each workout has at most one linked warm-up, stored as a real reference;
  - or a proper many-to-many table if a workout can have several.

  See [Q-04](09-open-questions.md#q-04).
- **Owner decision:** Keep the list, instead of the suggested single link. A workout can have several warm-ups, and the first is the suggested one. See [Q-04](09-open-questions.md#q-04).

### WO-07 · Starting a workout lets you pick its warm-up

- **What it says:** When starting a workout, the person picks one of three:
  - automatic: the default from WO-06;
  - none;
  - one specific warm-up.

  A specific warm-up must be a warm-up of the active plan, or the start is refused.
- **Where:** `src/app/plans/training-start-actions.ts` (`preparationSessionId`: `automatic`, `none`, or an ID); `src/features/training/data/prisma-training-repository.ts:595`.
- **Suggestion:** **Keep.** If warm-ups become shared across plans ([Q-05](09-open-questions.md#q-05)), "of the active plan" becomes "of this person".
- **Owner decision:** Keep.

### WO-08 · A warm-up is checked off, not measured in sets

- **What it says:** Warm-up exercises have no sets. Each one is only marked done or not done, and completing a workout with sets on a warm-up exercise is refused.
- **Where:** `src/features/training/data/prisma-training-repository.ts:965` ("Aquecimento não aceita séries."); `src/features/training/application/get-training-plan-workout.ts:47` (no empty sets for warm-ups).
- **Suggestion:** **Keep**, unless you want warm-ups with timed or counted sets. Note that "warm-up sets" inside a workout exercise are a different thing (SE-02).
- **Owner decision:** Keep.

### WO-09 · A sport activity gets a 10-minute warm-up automatically

- **What it says:**
  - When a person adds a sport practice or specific training to the schedule without choosing a warm-up, the app also creates a mobility activity that ends when the sport starts and lasts 10 minutes.
  - It is named "Aquecimento de {sport}", or "Mobilidade pré-treino" when there is no sport.
  - Editing the sport activity moves or renames this warm-up along with it.
- **Where:** `src/features/training/data/prisma-training-repository.ts:613` (`createManualTrainingActivity`, child at `:649`); `:351` (same logic on update).
- **Suggestion:** **Change.** An automatic extra activity the person never asked for is surprising. With D1 the person can link a warm-up they built. Make the automatic one optional or drop it: see [Q-06](09-open-questions.md#q-06).
- **Owner decision:** Remove the automatic warm-up. The person chooses one. See [Q-06](09-open-questions.md#q-06).

### WO-10 · A sport is linked to a warm-up through the plan's weekly schedule

- **What it says:**
  - When a sport activity is added, the app looks in the active plan's weekly schedule (JSON) for an entry with the same sport and a warm-up ID. If it finds one, it uses that plan warm-up instead of the automatic one (WO-09).
  - The add-activity form also suggests that warm-up.
  - Sports are compared ignoring case and accents, and "futevolei" also matches "footvolley".
- **Where:**
  - `src/features/training/data/prisma-training-repository.ts:1469` (`resolveActivityDefinition`).
  - `src/features/training/domain/training-sport.rules.ts` (`isSameTrainingSport`, alias map).
  - `src/features/training/data/prisma-training.mapper.ts:167` (`mapPreparationSuggestions`).
  - `training-activity-form.tsx:127`.
- **Suggestion:**
  - **Change** the link: it comes from JSON (D2). Store "this sport uses this warm-up" as data the person sets, in the database.
  - **Keep** the accent- and case-insensitive comparison.
  - **Remove** the hardcoded "futevolei"/"footvolley" alias, which exists only for the original personal JSON.
- **Owner decision:** Change the link into data the person sets. Keep the comparison that ignores case and accents. Remove the hardcoded alias.

### WO-11 · Footvolley from the old schedule gets a 15-minute warm-up

- **What it says:** When the older schedule format puts footvolley on a day, the app also creates "Aquecimento de futevôlei", 15 minutes before it.
- **Where:** `src/features/training/data/ensure-scheduled-training-day.ts:217`.
- **Suggestion:** **Remove.** It is personal data written into code, and the older format goes away with JSON (D2, SC-01).
- **Owner decision:** Remove.

### WO-12 · A plan workout page is read-only and shows empty sets

- **What it says:**
  - The workout page under a plan shows the workout and its default warm-up.
  - Each workout exercise gets one empty set per prescribed set, plus the person's history for that exercise.
  - Nothing can be recorded on this page; "Iniciar treino" starts it (EXE-01).
- **Where:** `src/features/training/application/get-training-plan-workout.ts:17` and `:47`; `src/app/plans/[planId]/[sessionId]/page.tsx`.
- **Suggestion:** **Keep.** It is the place to edit the workout once editing exists (KZ-E06-T29).
- **Owner decision:** Keep.

### WO-13 · Requested, not built: delete a workout

- **What it says:** From the "⋯" menu on a workout card of the plan page, the person deletes the workout. Recorded history stays.
- **Where:** Not in the code; KZ-E06-T29.
- **Suggestion:** **Change**, meaning build it after PL-03 and PL-04. What history shows afterward: see [Q-01](09-open-questions.md#q-01).
- **Owner decision:** Change. Delivered in KZ-E06-T32; recorded history stays.

### WO-14 · Requested, not built: link or delete a warm-up

- **What it says:** From the "⋯" menu on a warm-up card, the person links the warm-up to a workout ("Vincular ao treino") or deletes it.
- **Where:** Not in the code; KZ-E06-T29.
- **Suggestion:** **Change**, meaning build it together with the link model chosen in WO-06. What deleting a linked warm-up does to its workouts: see [Q-04](09-open-questions.md#q-04).
- **Owner decision:** Change. Delivered in KZ-E06-T32; see [Q-04](09-open-questions.md#q-04).

---

Open questions for this area: [Q-01](09-open-questions.md#q-01), [Q-04](09-open-questions.md#q-04), [Q-05](09-open-questions.md#q-05), [Q-06](09-open-questions.md#q-06), [Q-25](09-open-questions.md#q-25), [Q-26](09-open-questions.md#q-26).
