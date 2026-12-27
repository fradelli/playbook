# Workout history

What counts as history of an exercise, and what the "Anterior" column shows in a workout.

<a id="kz-br-053"></a>

### KZ-BR-053 · History is what was completed

- **Status:** Approved
- **Rule:** The history of an exercise lists every completed workout of the user that has it, the newest first.
- **Trigger:** A user opens the history of an exercise.
- **Preconditions:** None.
- **Result:** Each entry shows the sets of that day.
- **Exceptions:** Deleted workouts and exercises of a warm-up are left out.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Order | Squats done on Monday and on Thursday | The user opens the history | Thursday comes first |
| Deleted | The workout of Thursday was deleted | The user opens the history | Only Monday appears |

<a id="kz-br-054"></a>

### KZ-BR-054 · History follows the exercise across programs

- **Status:** Approved
- **Rule:** The history of an exercise does not depend on the program or the workout where it was done.
- **Trigger:** A user opens an exercise.
- **Preconditions:** None.
- **Result:** Results of earlier programs appear.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| New program | Bench press done in program A | The user opens bench press in program B | The results of A appear |

<a id="kz-br-055"></a>

### KZ-BR-055 · Only results measured the same way are compared

- **Status:** Approved
- **Rule:** A past result appears for an exercise only when it has the same unit, the same scope, and the same use of load.
- **Trigger:** A workout shows a past result.
- **Preconditions:** None.
- **Result:** Other results are left out.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Another unit | A plank recorded in seconds and now prescribed in repetitions | The user opens the workout | The results in seconds do not appear |

<a id="kz-br-056"></a>

### KZ-BR-056 · A workout shows only what came before it

- **Status:** Approved
- **Rule:** On the workout of a date, history stops before that workout.
- **Trigger:** A user opens a workout on the schedule.
- **Preconditions:** None.
- **Result:** The workout itself and anything later are left out.
- **Exceptions:** The page of the workout inside its program shows the whole history.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Old workout | Squats done on March 1, 8, and 15 | The user opens March 8 | Only March 1 appears |

<a id="kz-br-057"></a>

### KZ-BR-057 · "Anterior" shows the last time each set was done

- **Status:** Approved
- **Rule:** For each set, "Anterior" shows the set of the same number and type from the most recent workout in which it was done.
- **Trigger:** A workout shows its sets.
- **Preconditions:** The result follows [KZ-BR-055](#kz-br-055) and [KZ-BR-056](#kz-br-056).
- **Result:** The reference shows the load and the measures, and also the date when it does not come from the last workout.
- **Exceptions:** A set that was never done shows no reference.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Last workout | Set 1 done last week with 40 kg × 10 | The user opens the workout | Set 1 shows 40 kg × 10 |
| Further back | Set 3 not done last week and done two weeks ago | The user opens the workout | Set 3 shows the result of two weeks ago, with its date |
| Types apart | A warm-up set 1 and a working set 1 | The user opens the workout | Each one shows the last set 1 of its own type |
