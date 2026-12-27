# 05 · Execution: start, pause, complete

How a workout goes from planned to done: starting it, the clock, pausing and resuming, finishing with feedback, recording an external activity after the fact, and deleting. Sets and loads are in [04-sets-and-loads.md](04-sets-and-loads.md).

Decisions: **D1** each person builds their own training · **D2** the database is the only source, no JSON · **D3** no plan versions. See [README.md](README.md).

In this file, **the draft hook** means `src/features/training/ui/hooks/use-training-activity-draft/use-training-activity-draft.ts`, and **the repository** means `src/features/training/data/prisma-training-repository.ts`.

---

### EXE-01 · "Iniciar treino" opens today's workout or adds one now

- **What it says:** Starting a workout from a plan always uses today, in the training time zone (EXE-17). The server checks three things, in order:
  1. **The same request was already handled.** The request ID becomes the activity ID, so the same activity is returned and nothing is duplicated.
  2. **The same workout is already on today's schedule and not finished.** That activity opens, whether it is saved or only projected from the plan.
  3. **Otherwise, a new activity is added:**
     - it starts at the nearest quarter hour: up to 7 minutes past rounds down, 8 or more rounds up (10:07 becomes 10:00, 10:08 becomes 10:15);
     - it lasts the workout's target duration rounded up to 15 minutes, with a minimum of 15;
     - the start is capped at 23:30 and the end at 23:45.
- **Where:**
  - `src/features/training/application/start-training-workout.ts`.
  - The repository, line 243 (`startTrainingWorkout`, up to three attempts) and line 661 (`startTrainingWorkoutInTransaction`).
  - `src/features/training/domain/training-schedule-time.ts` (`planTrainingStartToday`, `roundToNearestQuarterHour`).
  - `src/features/training/application/resolve-scheduled-training-starts.ts`.
- **Suggestion:** **Keep.** It prevents duplicate workouts and reuses what the schedule already planned.
- **Owner decision:** Keep.

### EXE-02 · The workout clock starts in the browser

- **What it says:**
  - Pressing start on the workout screen starts the clock.
  - The running workout is stored only in the browser's local storage: start time, intervals, and every set typed so far. It is keyed by date and activity.
  - If the browser cannot store it, the clock does not start.
  - If storage fails later, closing the page asks for confirmation.
- **Where:** the draft hook, line 218 (`start`) and line 114 (`protectUnstoredExecution`).
- **Suggestion:** See EXE-03.
- **Owner decision:** Change. The server also records the start; the local draft stays. See [Q-20](09-open-questions.md#q-20).

### EXE-03 · The server learns about a workout only when it is completed

- **What it says:**
  - Nothing reaches the server while a workout runs: not the start, the pauses, or the sets.
  - Everything is sent in one piece at "Concluir".
  - A workout running on the phone is not visible on the computer.
  - Clearing the browser, or losing the phone, loses the running workout.
- **Where:** the draft hook (all state in `localStorage`); only the completion writes intervals and sets (the repository, line 784, `completeTrainingActivityFromDraft`).
- **Suggestion:** **Change.**
  - With Google sign-in, one person on several devices (D1) is the normal case.
  - Save the start, each pause and resume, and the typed sets on the server as they happen.
  - Keep the local copy only as an offline buffer.

  This also gives "in progress" and "paused" a real meaning (EXE-12). See [Q-20](09-open-questions.md#q-20).
- **Owner decision:** Change, with less than suggested. The server records the start, pause, resume, and finish. Sets stay on the device until the workout is completed. See [Q-20](09-open-questions.md#q-20).

### EXE-04 · Only one workout runs at a time

- **What it says:** Starting or resuming a workout while another one is running asks "Há outra atividade em andamento. Pausá-la e iniciar esta?" If the person agrees, the other workout is paused. This check reads the local storage, so it only sees workouts in the same browser.
- **Where:** the draft hook, line 121 (`pauseOtherActivity`); the message `training.pauseOtherActivity` in `messages/pt-BR.json:53`.
- **Suggestion:** **Keep** the rule. **Change** its scope to the person (server-side) together with EXE-03.
- **Owner decision:** Keep the rule. Change its scope to the person, checked on the server.

### EXE-05 · A workout cannot be recorded for a future date

- **What it says:**
  - Starting, completing, or correcting a workout is allowed for today and any past date.
  - A future date is refused with "Não é possível registrar uma execução futura."
  - Past dates have no lower limit.
- **Where:** `src/features/training/domain/training-edit-window.ts` (`isTrainingExecutionDateEditable`); `src/features/training/application/mutate-training-day.ts` (`controlTrainingActivity`, `saveTrainingActivityExercise`, `executionDateLocked`).
- **Suggestion:** **Keep** "no future". Whether old dates need a limit: see [Q-19](09-open-questions.md#q-19).
- **Owner decision:** Keep, with no limit for past dates.

### EXE-06 · Pause and resume split the clock into intervals

- **What it says:**
  - Pausing closes the current interval.
  - Resuming opens a new one, and is allowed only for a paused workout on a date that is not in the future.
  - The clock shows the sum of the closed intervals plus the open one.
- **Where:** the draft hook, line 233 (`pause`) and line 239 (`resume`); `use-training-activity-draft.utils.ts` (`trainingActivityDraftTimerInput`).
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### EXE-07 · Completing asks for intensity and energy

- **What it says:**
  - To complete a workout, the person gives an intensity (low, moderate, or high) and an energy level (tired, normal, or energized), plus an optional comment of up to 1,000 characters.
  - Mobility activities skip intensity and energy and store none.
- **Where:** the repository, line 784 ("Informe a intensidade e a disposição para finalizar."); `src/app/workout/training-actions.ts` (enums and comment limit); the feedback check in `prisma/migrations/20260919040000_unify_training_activity_execution/migration.sql:87`.
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### EXE-08 · Completion checks that the draft is coherent

- **What it says:** On "Concluir", the server refuses the draft when any of these fails:
  - **The draft matches the activity:** same activity, date, and revision.
  - **The start time is sound:**
    - not in the future, with 2 minutes of tolerance;
    - for an activity never started on the server, not more than 7 days ago;
    - for one already started, equal to the recorded start.
  - **The intervals are sound:**
    - in order, not overlapping, and none in the future;
    - only the last one may be open, and only while running;
    - intervals already saved cannot be changed.
  - **The exercises are complete:**
    - the draft has every exercise of the warm-up and the workout;
    - nothing from another workout.
- **Where:** the repository, line 784 (`completeTrainingActivityFromDraft`); the 7-day limit at line 837.
- **Suggestion:** **Keep.** If EXE-03 changes, most of these checks move to each pause and resume call, and completion only closes the workout.
- **Owner decision:** Keep. Move the clock checks to the start, pause, and resume calls when EXE-03 changes.

### EXE-09 · The finish time is the moment "Concluir" was pressed

- **What it says:**
  - "Concluir" first pauses the clock and records that moment as the finish time.
  - The finish time cannot be before the start, before the last interval, or in the future.
  - The workout stores its start and end as minutes of the day in the training time zone (EXE-17), plus the exact instants.
- **Where:** the draft hook (`prepareCompletion`); the repository, line 784 (`completionRequestedAt`, `actualStartMinute`, `actualEndMinute`).
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### EXE-10 · Sending the same completion twice is harmless

- **What it says:**
  - If the same completion arrives again, for example after a network retry, the server compares it with what it saved:
    - identical: it answers "saved";
    - different: it answers "conflict".
  - A completed workout cannot be completed again ("Esta atividade não pode ser finalizada novamente.").
- **Where:** the repository, line 784 (the `replay` branch).
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### EXE-11 · The feedback can be corrected after completion

- **What it says:** After a workout is completed, its intensity, energy, and comment can be changed, with the same rules as EXE-07. Only a completed activity accepts this ("Somente uma atividade concluída aceita correção da avaliação.").
- **Where:** the repository, line 383 (`controlTrainingActivity`, action `update_feedback`).
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### EXE-12 · Five statuses exist, but the server writes only two

- **What it says:**
  - An activity can be scheduled, in progress, paused, completed, or skipped, and the database checks the timestamps that go with each.
  - The server only ever writes "scheduled" and "completed". "In progress" and "paused" are read back if present, from an earlier design.
  - No code writes "skipped".
- **Where:**
  - `src/features/training/domain/training-day.types.ts` (`TrainingActivityStatus`).
  - `prisma/migrations/20261004120000_allow_retrospective_external_activity/migration.sql:8` (timestamps check).
  - `use-training-activity-draft.utils.ts` (`resumePersistedTrainingActivityDraft`).
- **Suggestion:** **Change.**
  - Make "in progress" and "paused" real with EXE-03, or remove them.
  - For "skipped", either add "Pular treino" or remove the status. See [Q-21](09-open-questions.md#q-21).
- **Owner decision:** Change. "In progress" and "paused" become real with EXE-03. Remove "skipped"; see [Q-21](09-open-questions.md#q-21).

### EXE-13 · External activities are recorded after the fact, without a clock

- **What it says:**
  - A sport practice or specific training can be marked done without running the clock.
  - The person gives intensity, energy, and an optional comment.
  - Allowed only when all of these hold:
    - it is the main activity, not a warm-up;
    - it was never started;
    - its planned start time has passed.
  - A structured workout cannot be recorded this way; it must go through the clock.
  - The reverse is also enforced: an external activity that was never started cannot be completed through the clock ("Use o registro retrospectivo para esta atividade externa.").
- **Where:** the repository, line 741 (`recordCompletedExternalActivity`); `src/features/training/domain/training-retrospective-record.rules.ts`; `src/features/training/domain/training-edit-window.ts` (`hasTrainingActivityStarted`).
- **Suggestion:** **Keep.** Whether a structured workout done without the app can be logged afterward: see [Q-22](09-open-questions.md#q-22).
- **Owner decision:** Keep for external activities, which since KZ-E06-T39 include mobility without a session. Change structured workouts: they can also be recorded afterward. See [Q-22](09-open-questions.md#q-22).

### EXE-14 · A completed or running activity cannot be deleted

- **What it says:**
  - A completed activity cannot be deleted ("Uma atividade concluída não pode ser excluída.").
  - A running or paused one must be finished first ("Finalize a execução antes de remover esta atividade.").
  - Any other activity is hidden, not erased: it gets a deletion date. Its linked warm-up activity is hidden with it.
- **Where:** the repository, line 537 (`deleteTrainingActivity`; messages at lines 549 and 552).
- **Suggestion:** **Keep** hiding over erasing. Whether a completed workout logged by mistake can be deleted: see [Q-23](09-open-questions.md#q-23).
- **Owner decision:** Change. A completed workout can be deleted, with a confirmation, and is hidden. A running or paused one must still be finished first. See [Q-23](09-open-questions.md#q-23).

### EXE-15 · Every change carries the revision it was based on

- **What it says:**
  - Each change sends the revision number the screen last saw. If the activity changed meanwhile, the server answers "Este registro foi alterado em outra aba. Recarregue antes de tentar novamente."
  - Changes run in database transactions, and starting a workout retries up to three times on a clash.
- **Where:** the repository, line 1577 (`activityMutationWhere`) and the `conflict` helper; `runTrainingMutationTransaction`.
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### EXE-16 · Mobility has no intensity, energy, or warm-up

- **What it says:**
  - A mobility activity stores no intensity or energy.
  - It cannot receive a separate warm-up ("Mobilidade não recebe aquecimento separado.").
  - Choosing mobility removes any warm-up the activity had.
- **Where:** the repository, line 383, line 784, and line 1469 (`resolveActivityDefinition`).
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### EXE-17 · Every date and clock uses the São Paulo time zone

- **What it says:** "Today", the current minute, the first projected date, the finish minute, and every date check use America/Sao_Paulo, fixed in the code.
- **Where:**
  - `src/features/training/domain/training-edit-window.ts` (`TRAINING_TIME_ZONE`).
  - `src/features/training/application/resolve-training-day-date.ts` (its own copy).
  - The repository (`saoPauloClockMinute`).
- **Suggestion:** **Change.** With accounts (D1), the time zone belongs to the person, defaulting to São Paulo. The three copies should become one setting. See [Q-24](09-open-questions.md#q-24).
- **Owner decision:** Change. The time zone belongs to the person and defaults to America/Sao_Paulo. See [Q-24](09-open-questions.md#q-24).

### EXE-18 · A started workout shows on the plan as "open"

- **What it says:** On the plan pages, a workout already scheduled for today and not finished shows its "Iniciar treino" as opening that activity, instead of adding a new one.
- **Where:** `src/features/training/application/resolve-scheduled-training-starts.ts` (`getTodayScheduledTrainingStarts`).
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

---

Open questions for this area: [Q-19](09-open-questions.md#q-19), [Q-20](09-open-questions.md#q-20), [Q-21](09-open-questions.md#q-21), [Q-22](09-open-questions.md#q-22), [Q-23](09-open-questions.md#q-23), [Q-24](09-open-questions.md#q-24).
