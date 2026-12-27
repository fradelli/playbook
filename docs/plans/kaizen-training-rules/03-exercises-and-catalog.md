# 03 · Exercises and catalog

An **exercise** is a movement in the library, such as "Supino reto". A **prescription** places an exercise inside a workout, with its order, sets, dose, and rest. This file covers both, plus the separate catalog. What a person records for each set is in [04-sets-and-loads.md](04-sets-and-loads.md).

Decisions: **D1** each person builds their own training · **D2** the database is the only source, no JSON · **D3** no plan versions. See [README.md](README.md).

---

### EX-01 · The training exercise library is imported from JSON

- **What it says:**
  - Training uses the `exercise_definition` table: 98 exercises imported from `data/exercises.json`.
  - Each exercise points to two import batches, one for the library and one for its metadata.
  - The database rejects changing or deleting an exercise, the same as for plans.
- **Where:**
  - `prisma/models/training.prisma:94` (`ExerciseDefinition`, `libraryImportBatchId` and `metadataImportBatchId` required).
  - `prisma/migrations/20260913011504_initial_p0/migration.sql:857` and `:872` (triggers).
- **Suggestion:** **Change.** Under D2 the library lives in the database with no import batch. The file goes to the personal vault, and the rows stay as the starting library. Who may add or edit exercises: see [Q-12](09-open-questions.md#q-12).
- **Owner decision:** Change. The library stays shared and loads from versioned product files, without import batches (owner, 2026-12-21; KZ-E12-T25). This replaces moving the file to the vault.

### EX-02 · Two separate exercise lists exist

- **What it says:**
  - Besides the training library (EX-01), the database holds a catalog:
    - `catalog_exercise`: 1,387 exercises;
    - `catalog_equipment`: 179 items;
    - aliases, requirements, and sports.
  - It was loaded from `data/catalogs/*.json` by `scripts/seed-catalog.mjs` (`catalog:check`, `catalog:apply`). No screen and no training rule reads it.
- **Where:** `prisma/models/catalog.prisma`; `scripts/seed-catalog.mjs`; `package.json` scripts `catalog:check` and `catalog:apply`.
- **Suggestion:** **Change.** Keep one exercise library. Either the training library absorbs the catalog's richer data, or the catalog becomes the library and training points to it. The seed script and its JSON go (D2); the vault already holds the catalog research. See [Q-12](09-open-questions.md#q-12).
- **Owner decision:** Keep both for now, instead of the suggested merge. See [Q-12](09-open-questions.md#q-12).

### EX-03 · An exercise has a name, a measurement type, a load setting, and guidance

- **What it says:**
  - Each exercise has:
    - a Portuguese name;
    - a measurement type: repetitions, seconds, contacts, or per side;
    - whether it takes a load, and the load unit;
    - guidance: how-to steps, cues, and risks.
  - The guidance sits inside a JSON column (`definition`) and is read with checks; a malformed value stops the page with an error.
- **Where:** `prisma/models/training.prisma:94`–`:105`; `src/features/training/data/prisma-training.mapper.ts:105`–`:111`; `src/features/training/domain/training-day.rules.ts` (`readStringArrayProperty`, `readNullableStringProperty`).
- **Suggestion:**
  - **Keep** the content: name, measurement, load, and guidance.
  - **Change** the guidance into real columns or child tables. The JSON blob is a copy of the import file shape (D2). With real columns the database checks the data, instead of the page failing on read.
- **Owner decision:** Keep the content. Change the guidance into checked columns or child tables.

### EX-04 · An exercise is identified by a text slug

- **What it says:**
  - An exercise is known by a text `exerciseId`, such as `bench_press`. It is unique only together with its two import batches, so the same exercise can appear once per import.
  - History and the "Anterior" column match exercises by this text, across plans (HI-07).
- **Where:** `prisma/models/training.prisma:110` (`exercise_definition_u1`); `src/features/training/data/read-training-exercise-history.ts` (filter on `exercise.exerciseId`).
- **Suggestion:** **Change.** One row per exercise with a UUID. History matches by that ID. The slug can stay as a readable code if useful, unique on its own.
- **Owner decision:** Change. Each exercise gets one stable key (KZ-E12-T25).

### EX-05 · A prescription places an exercise in a workout

- **What it says:**
  - Inside a workout, each exercise has:
    - a position, unique inside the workout;
    - a number of sets;
    - a prescribed text, such as "3 × 8–12";
    - a rest time in seconds (optional);
    - a priority (optional);
    - notes (optional);
    - an optional block;
    - a normalized dose (EX-08).
- **Where:** `prisma/models/training.prisma:161`–`:185` (`TrainingExerciseDefinition`, `training_exercise_definition_u1` on session and position).
- **Suggestion:** **Keep** the concept. Under D1 the person creates and edits prescriptions in the app, which needs PL-03 changed. Whether the prescribed text stays as free text: see EX-08.
- **Owner decision:** Keep. Each set now has its own dose, load, and rest (KZ-E06-T29).

### EX-06 · Priority has three levels, plus two old words

- **What it says:**
  - The priority shows as level 1, 2, or 3.
  - The old values map to levels: `complementary` becomes 1 and `fundamental` becomes 3.
  - Any other value shows no priority.
- **Where:** `src/features/training/domain/training-exercise-priority.ts`.
- **Suggestion:**
  - **Remove** the old-word mapping; it serves the imported JSON only (D2).
  - Whether a person sets a priority on their own exercises at all: see [Q-13](09-open-questions.md#q-13).
- **Owner decision:** Keep priority as an optional field. Remove the old-word mapping.

### EX-07 · Exercises can be paired in an alternating block

- **What it says:**
  - A prescription can belong to a block. The block mode is `single` or `alternating`, and each position is 1 or 2. The database checks this shape.
  - An alternating block shows as "Bloco N A" and "Bloco N B", so two exercises are done in turns.
- **Where:** `prisma/migrations/20260925010000_training_exercise_blocks/migration.sql:8` (check); `src/features/training/application/format-training-exercise-block-label.ts`.
- **Suggestion:** **Keep.** Whether a block can hold more than two exercises (tri-sets, circuits): see [Q-14](09-open-questions.md#q-14).
- **Owner decision:** Keep, and allow more than two exercises. See [Q-14](09-open-questions.md#q-14).

### EX-08 · The dose is parsed from the prescribed text when importing

- **What it says:**
  - Each prescription stores a normalized dose:
    - the source text;
    - a minimum and a maximum, with the minimum never above the maximum;
    - a unit: repetitions, seconds, or contacts;
    - a scope: total, each side, two directions, or four directions;
    - an optional qualifier.
  - It is checked when read, and a bad value stops the page.
  - The scope decides which fields a set asks for (SE-05).
- **Where:** `src/features/training/domain/training-day.rules.ts:44` (`parseNormalizedTrainingDose`); `prisma/models/training.prisma:161` (`normalizedDose` JSON).
- **Suggestion:**
  - **Keep** unit, scope, minimum, and maximum. They drive the set fields and the history match (HI-02).
  - **Change** how they are entered: the person picks them in a form when building the workout (D1), and they are stored as checked columns, not JSON (D2). The prescribed text is then derived from them, for example "3 × 8–12".
- **Owner decision:** Keep unit, scope, minimum, and maximum. Change the entry as suggested: the person fills in fields, and the text is derived.

### EX-09 · Each exercise stores the rule used to normalize its dose

- **What it says:** Each exercise keeps a JSON `normalization_rule`, the rule the import used to turn text into a dose.
- **Where:** `prisma/models/training.prisma:94` (`normalizationRule`).
- **Suggestion:** **Remove.** It exists only for the import (D2).
- **Owner decision:** Remove.

### EX-10 · The list of sports is fixed in the code

- **What it says:** The add-activity form offers 43 sports, written in the code, from "Futebol de campo" to "Alongamento".
- **Where:** `src/features/training/domain/sport-modalities.ts`; `training-activity-form.tsx`.
- **Suggestion:** **Keep** for now. It is a product list in code, not JSON, so D2 does not apply. The unused `catalog_sport` table (EX-02) would be the place if it should become data. See [Q-15](09-open-questions.md#q-15).
- **Owner decision:** Keep.

### EX-11 · A richer prescription model exists but is unused

- **What it says:**
  - The schema has tables for:
    - workout plans and planned workouts;
    - prescription versions, blocks, exercises, sets, and stages;
    - equipment groups.
  - A rule checks prescribed sets of kinds warm-up, work, and drop, with stages, target load, and rest. No screen, action, or import uses any of it.
- **Where:** `prisma/models/workout-plans.prisma`; `src/features/training/domain/workout-prescription.ts` (`validatePrescribedSets`, only its test calls it).
- **Suggestion:** **Change or Remove, your call.** This is the most useful decision for KZ-E06-T29.
  - It already models what a person building their own workout needs: per-set targets, drop sets, and rest per set.
  - Either make it the base of user-created plans, adapted to D3 by removing "prescription version", or delete it. The repository rules forbid structure with no consumer.

  See [Q-16](09-open-questions.md#q-16).
- **Owner decision:** Remove. Delivered in KZ-E06-T29, which dropped the unused tables.

### EX-12 · Equipment is catalogued but not used

- **What it says:** The catalog lists 179 pieces of equipment, and the unused prescription model has equipment groups. No training rule asks what equipment an exercise needs or what a person has.
- **Where:** `prisma/models/catalog.prisma` (`CatalogEquipment`, `CatalogRequirement`); `prisma/models/workout-plans.prisma` (`EquipmentGroup`).
- **Suggestion:** **Remove** from the training scope unless filtering exercises by available equipment is planned. The data is already in the personal vault. See [Q-12](09-open-questions.md#q-12).
- **Owner decision:** Remove from the training rules. The equipment catalog stays as shared data (owner, 2026-12-21).

---

Open questions for this area: [Q-12](09-open-questions.md#q-12), [Q-13](09-open-questions.md#q-13), [Q-14](09-open-questions.md#q-14), [Q-15](09-open-questions.md#q-15), [Q-16](09-open-questions.md#q-16).
