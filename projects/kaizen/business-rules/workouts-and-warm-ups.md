# Workouts and warm-ups

What a workout and a warm-up hold inside a program, how they are linked, and what happens when they are renamed or deleted.

## Workouts

<a id="kz-br-013"></a>

### KZ-BR-013 · A workout has a name and a target duration

- **Status:** Approved
- **Rule:** A program holds workouts and warm-ups, and each one has a name, a target duration in minutes, and optional intensity and notes.
- **Trigger:** A user creates or changes a workout or a warm-up.
- **Preconditions:** None.
- **Result:** The target duration decides how long the workout takes on the schedule.
- **Exceptions:** Mobility is a type of activity, not a kind of workout.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Workout | "Upper body" with 60 minutes and no notes | The user saves it | It is saved and takes one hour on the schedule |

<a id="kz-br-014"></a>

### KZ-BR-014 · Workouts keep the order the user chose

- **Status:** Approved
- **Rule:** A program lists its workouts in the order chosen by the user, before its warm-ups.
- **Trigger:** A user opens or orders a program.
- **Preconditions:** To change the order, the program is not active.
- **Result:** The order is saved with the program.
- **Exceptions:** None.
- **Decision:** 2026-12-14, owner, KZ-E06-T29; confirmed 2026-12-27, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Order | Workouts A, B, C and one warm-up | The user moves C to the top | The program shows C, A, B, and then the warm-up |

<a id="kz-br-015"></a>

### KZ-BR-015 · A new name shows everywhere, history included

- **Status:** Approved
- **Rule:** Renaming a workout or a warm-up changes its name in the program, on the schedule, and in history.
- **Trigger:** A user renames a workout or a warm-up.
- **Preconditions:** The name follows the limits of [KZ-BR-003](programs.md#kz-br-003).
- **Result:** Every place shows the current name, and no recorded result changes.
- **Exceptions:** None.
- **Decision:** 2026-12-14, owner, KZ-E06-T29; confirmed 2026-12-27, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| History | "Legs" done last month | The user renames it to "Lower body" | Last month's record shows "Lower body" with the same sets |

<a id="kz-br-016"></a>

### KZ-BR-016 · Opening a workout records nothing

- **Status:** Approved
- **Rule:** The page of a workout inside a program shows its exercises, its suggested warm-up, and the history of each exercise, and records nothing.
- **Trigger:** A user opens a workout from its program.
- **Preconditions:** None.
- **Result:** The workout is shown for reading, and "Iniciar treino" starts it.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Read | A workout that was not started | The user opens and closes its page | Nothing is recorded |

<a id="kz-br-017"></a>

### KZ-BR-017 · Deleting a workout keeps what was recorded

- **Status:** Approved
- **Rule:** Deleting a workout removes it from the program, and the times it was done stay in history.
- **Trigger:** A user confirms the deletion of a workout.
- **Preconditions:** The program is not active.
- **Result:** The program no longer lists the workout, and history still shows its name, sets, and loads.
- **Exceptions:** None.
- **Decision:** 2026-12-25, owner, KZ-E06-T32; confirmed 2026-12-27, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Recorded | A workout done 5 times | The user deletes it | The program loses the workout and history keeps the 5 records |

## Warm-ups

<a id="kz-br-018"></a>

### KZ-BR-018 · A workout can have several warm-ups

- **Status:** Approved
- **Rule:** A warm-up belongs to one program and can be linked to several workouts of it, and the first warm-up linked to a workout is the suggested one.
- **Trigger:** A user links or deletes a warm-up.
- **Preconditions:** The warm-up and the workout are in the same program, and it is not active.
- **Result:** A warm-up linked through the menu becomes the suggested one, and the others stay linked. A workout started, scheduled, or added with no choice uses the suggested one.
- **Exceptions:** Deleting a warm-up unlinks it from its workouts, which can end up with none.
- **Decision:** 2026-12-25, owner, KZ-E06-T32; confirmed 2026-12-27, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Suggested | A workout with warm-up A | The user links warm-up B | B is suggested and A stays linked |
| Delete | Warm-up A is the only one of two workouts | The user deletes it | Both workouts stay, with no warm-up |

<a id="kz-br-019"></a>

### KZ-BR-019 · The user chooses the warm-up when starting

- **Status:** Approved
- **Rule:** When starting a workout, the user takes the suggested warm-up, another warm-up of the active program, or none.
- **Trigger:** A user starts a workout.
- **Preconditions:** None.
- **Result:** The workout starts with the chosen warm-up.
- **Exceptions:** A warm-up from outside the active program is refused.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Suggested | A workout with a suggested warm-up | The user starts it with no other choice | It starts with the suggested warm-up |
| None | The same workout | The user chooses no warm-up | It starts without one |

<a id="kz-br-020"></a>

### KZ-BR-020 · A warm-up is marked as done, not measured in sets

- **Status:** Approved
- **Rule:** Each exercise of a warm-up is only done or not done.
- **Trigger:** A user records a warm-up.
- **Preconditions:** None.
- **Result:** The exercise is marked, and sets sent for it are refused.
- **Exceptions:** Warm-up sets inside a workout exercise are a different thing; see [KZ-BR-027](exercises-and-sets.md#kz-br-027).
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Mark | A warm-up with "Hip mobility" | The user marks it | It is done, with no sets or load |

<a id="kz-br-021"></a>

### KZ-BR-021 · An activity gets a warm-up only when the user chooses it

- **Status:** Approved
- **Rule:** Kaizen never adds to a sport activity a warm-up that the user did not choose, and the user can define which warm-up a sport uses.
- **Trigger:** A user adds a sport activity.
- **Preconditions:** None.
- **Result:** The form suggests the warm-up defined for the sport. Sports are compared without upper case or accents.
- **Exceptions:** Mobility has no warm-up; see [KZ-BR-043](workout-recording.md#kz-br-043).
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| No choice | A sport with no warm-up defined | The user adds a match | Only the match is added |
| Defined | The user defined "Shoulders" for "Vôlei" | The user adds "Vôlei" | The form suggests "Shoulders" |
