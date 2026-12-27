# 07 · Schedule and weekly programming

How training reaches the calendar: the weekly program stored in a plan, how each date is filled from it, and how a person adds, edits, moves, and removes activities. Starting and finishing them is in [05-execution.md](05-execution.md).

Decisions: **D1** each person builds their own training · **D2** the database is the only source, no JSON · **D3** no plan versions. See [README.md](README.md).

In this file, **the projection** means `src/features/training/data/ensure-scheduled-training-day.ts`, and **the repository** means `src/features/training/data/prisma-training-repository.ts`.

---

### SC-01 · The weekly program is JSON inside the plan, in two formats

- **What it says:** Each plan can carry a weekly schedule, stored as JSON in the plan row together with its SHA-256 hash. Two shapes are accepted:
  - **Current (`schema_version` 2.0.0):** a list of entries. Each entry has:
    - a weekday;
    - a type: structured training, specific training, sport practice, mobility, or rest;
    - start and end times;
    - and, depending on the type, a workout, a warm-up, a name, and a sport.
  - **Older:** two weekly models, "game on Saturday" and "game on Sunday", chosen by a weekend-game setting, plus a fixed footvolley duration.
- **Where:**
  - `prisma/models/training.prisma:115` (`weeklySchedule`, `weeklyScheduleSha256`).
  - The projection, from line 1 (zod schemas `weeklyScheduleSchema`, `legacyScheduleSchema`).
  - `src/features/training/domain/training-weekly-schedule.types.ts`.
- **Suggestion:** **Change.**
  - Under D2 the weekly program becomes database rows the person edits: weekday, type, times, and workout, warm-up, or sport.
  - **Remove** the older format with its weekend-game and footvolley logic; it describes one person's routine.
  - Whether the program belongs to the plan or to the person: see [Q-30](09-open-questions.md#q-30).
- **Owner decision:** Change. The weekly program stays in the plan and becomes editable rows (KZ-E06-T35). Remove the older format. See [Q-30](09-open-questions.md#q-30).

### SC-02 · Plan activities are shown without being saved until touched

- **What it says:**
  - For each date, the calendar computes the active plan's activities from the weekly program and shows them without writing anything.
  - An activity is saved to the database ("materialized") only when someone edits, starts, completes, records, or deletes it.
- **Where:** the projection, line 95 (`loadScheduledTrainingDay`); `src/features/training/data/query-training-calendar.ts`; the repository, line 1243 (`materializeProjectedActivity`).
- **Suggestion:** **Keep.** It avoids filling the database with weeks nobody opened, and a changed program shows at once on untouched dates.
- **Owner decision:** Keep.

### SC-03 · A plan fills the calendar only from the day it was activated

- **What it says:**
  - Dates before the plan's activation day show no plan activities.
  - A plan activated today also fills yesterday, so a workout done late at night still has its slot.
- **Where:** `src/features/training/domain/training-edit-window.ts` (`firstProjectedTrainingDate`); the projection, line 113.
- **Suggestion:** **Keep.** It needs the activation date (AP-02).
- **Owner decision:** Keep.

### SC-04 · A projected activity has a fixed ID, and a deleted one stays deleted

- **What it says:**
  - A projected activity gets an ID computed from the workspace, the date, the plan, and its position in the day. Opening the same day twice gives the same activities.
  - When a person deletes a projected activity, a hidden "deleted" row with that ID stays behind, so the plan does not bring it back.
- **Where:** the projection, line 163 (hash) and line 169 (tombstones).
- **Suggestion:** **Keep.** With an editable program (SC-01), the "position in the day" part of the ID shifts when the person inserts an entry earlier in the day. Building the ID from the program entry's own ID would be steadier.
- **Owner decision:** Keep. Build the ID from the program entry once the program is editable.

### SC-05 · A rest day stands alone

- **What it says:**
  - A day with a rest entry can have no other entry; otherwise the plan is reported as invalid ("Descanso não pode coexistir com treino programado.").
  - The day shows "Descanso previsto no plano semanal". The older format's light-mobility option shows "Descanso ou mobilidade leve" instead.
- **Where:** the projection, line 143 and the `reason` built after it.
- **Suggestion:** **Keep** rest as a day type. **Remove** "rest or light mobility", which belongs to the older format.
- **Owner decision:** Keep rest as a day type. Remove "rest or light mobility".

### SC-06 · Program times sit on a 15-minute grid inside the day

- **What it says:**
  - Program entries:
    - start times are rounded up to the next quarter hour;
    - a structured workout with no end time lasts its target duration, rounded up;
    - other types must have an end time and a name;
    - an entry that would end after midnight is invalid.
  - Activities added by hand must use quarter hours, end after they start, and stay inside the day.
- **Where:**
  - The projection, line 332 (`buildWeeklyActivity`), line 371 (rounding), and line 375 (end of day).
  - The repository, line 1432 (`validateActivitySchedule`: "Use intervalos de 15 minutos.").
  - `src/features/training/domain/training-schedule-time.ts` (`plannedClockPattern`).
- **Suggestion:** **Keep.** Whether an activity can cross midnight: today it cannot, and nobody asked.
- **Owner decision:** Keep.

### SC-07 · Four activity types, each with its own requirements

- **What it says:**
  - Every activity has a name of 1 to 120 characters.
  - Each type has its own requirements:
    - **Structured training:** needs a workout of the active plan, and takes the workout's name.
    - **Sport practice and specific training:** need a sport of up to 80 characters, and cannot point to a workout.
    - **Mobility:** takes no warm-up.
- **Where:** the repository, line 1432 (`validateActivitySchedule`) and line 1469 (`resolveActivityDefinition`); `src/app/workout/training-actions.ts` (form schema).
- **Suggestion:** **Keep.** Specific training and sport practice differ only in name today. Confirm you want both. See [Q-15](09-open-questions.md#q-15).
- **Owner decision:** Keep both sport practice and specific training.

### SC-08 · Activities can be added on any date, past or future

- **What it says:**
  - A person can add, edit, or delete an activity on any valid date, with no limit forward or back.
  - A separate "4 days ahead" limit exists in `ensureScheduledTrainingDay`, but no screen calls that function. The projection itself has no future limit.
- **Where:**
  - `src/features/training/domain/training-edit-window.ts` (`isTrainingAgendaDateEditable`).
  - `src/features/training/application/resolve-training-day-date.ts` (`MAXIMUM_AGENDA_EDIT_DAYS = 4`).
  - The projection, line 63 (`ensureScheduledTrainingDay`).
- **Suggestion:**
  - **Keep** open dates for planning.
  - **Remove** the unused 4-day limit and the unused `ensureScheduledTrainingDay` entry point; the code that moves activities uses the inner function directly.

  See [Q-31](09-open-questions.md#q-31).
- **Owner decision:** Keep open dates. Remove the unused 4-day limit and its entry point.

### SC-09 · Moving an activity keeps its identity

- **What it says:**
  - Moving an activity to another date keeps its ID, and its linked warm-up moves with it.
  - The target date is filled from the plan first. A hidden marker at the old date stops the plan from recreating the activity there.
- **Where:** the repository, line 261 (`updateTrainingActivity`, `moving`); `src/features/training/data/training-activity-rescheduling.ts` (`recordTrainingActivityReschedule`).
- **Suggestion:** **Keep.**
- **Owner decision:** Keep.

### SC-10 · Editing keeps the original workout unless the workout changes

- **What it says:**
  - When a structured activity is edited and its workout stays the same, it keeps the exact workout it pointed to, even if the active plan changed meanwhile.
  - Choosing another workout reads it from the active plan.
  - For sport and specific activities, the warm-up is kept unless the type, the sport, or the warm-up choice changes.
- **Where:** the repository, line 261 (`preserveSession`, `preservePreparation`).
- **Suggestion:** **Keep.** It protects a planned day from silent changes.
- **Owner decision:** Keep.

### SC-11 · Switching plans leaves saved future activities alone

- **What it says:** After another plan is activated, activities already saved for future dates keep the old plan's workouts. Only untouched dates follow the new plan. KZ-E06-T13 is meant to reconcile this.
- **Where:** `src/features/training/application/manage-training-plans.ts:62` (comment); SC-02.
- **Suggestion:** **Open.** See [Q-10](09-open-questions.md#q-10).
- **Owner decision:** Change. See [Q-10](09-open-questions.md#q-10).

### SC-12 · The calendar shows up to 14 days, and weeks start on Sunday

- **What it says:** A calendar view shows one day or one week. A view asking for more than 14 days, or fewer than 1, falls back to the default, and weeks begin on Sunday.
- **Where:** `src/features/training/domain/training-calendar-range.ts` (`maxCalendarDays`, `civilWeekStart`, `parseCalendarDays`); `src/features/training/data/query-training-calendar.ts:37`.
- **Suggestion:** **Keep.** Whether weeks should start on Monday is a product choice; today Sunday is used everywhere.
- **Owner decision:** Keep.

### SC-13 · Training shares the calendar with the agenda

- **What it says:** The calendar page also shows to-dos and other agenda items from the general agenda feature, which reads training activities to place them in the same grid.
- **Where:** `src/features/schedule/` (for example `data/query-calendar-page.ts`).
- **Suggestion:** **Keep.** These are not training rules, so this review does not cover them. Any change to how activities are stored (SC-01, EXE-03) must keep that reader working.
- **Owner decision:** Keep.

---

Open questions for this area: [Q-10](09-open-questions.md#q-10), [Q-15](09-open-questions.md#q-15), [Q-30](09-open-questions.md#q-30), [Q-31](09-open-questions.md#q-31).
