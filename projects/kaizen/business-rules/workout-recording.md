# Workout recording

How a workout or an activity goes from planned to done: starting, pausing, completing, correcting, and deleting it.

## During the workout

<a id="kz-br-037"></a>

### KZ-BR-037 · Only workouts of the active program can be started

- **Status:** Approved
- **Rule:** A user can start a workout, or add it to the schedule, only when it belongs to the active program.
- **Trigger:** A user starts or adds a workout.
- **Preconditions:** None.
- **Result:** A workout of another program can be opened and read, and starting it is refused.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Other program | Program A active and a workout of B | The user tries to start the workout of B | It is refused |

<a id="kz-br-038"></a>

### KZ-BR-038 · Starting a workout uses today and never duplicates it

- **Status:** Approved
- **Rule:** Starting a workout from its program opens the one already planned for today, or adds it to today when there is none.
- **Trigger:** A user starts a workout from its program.
- **Preconditions:** The workout follows [KZ-BR-037](#kz-br-037).
- **Result:** An added workout starts at the nearest quarter hour and takes its target duration, rounded up to 15 minutes. Repeating the same request opens the same workout.
- **Exceptions:** The start is never later than 23:30, and the end never later than 23:45.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Already planned | The workout is on today's schedule and not completed | The user starts it from the program | The planned one opens, with no second copy |
| Round down | It is 10:07 and nothing is planned | The user starts a 50-minute workout | It is added from 10:00 to 11:00 |
| Round up | It is 10:08 and nothing is planned | The user starts the same workout | It is added from 10:15 to 11:15 |

<a id="kz-br-039"></a>

### KZ-BR-039 · The running workout is known on every device

- **Status:** Approved
- **Rule:** The server records when a workout starts, pauses, resumes, and finishes, and the sets stay on the device until the workout is completed.
- **Trigger:** A user starts, pauses, resumes, or finishes a workout.
- **Preconditions:** None.
- **Result:** Another device shows that the workout is running or paused.
- **Exceptions:** Losing the device during a workout loses its sets.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Second device | A workout running on the phone | The user opens Kaizen on the computer | The computer shows the workout as running, without its sets |

<a id="kz-br-040"></a>

### KZ-BR-040 · One workout runs at a time

- **Status:** Approved
- **Rule:** A user has at most one running workout, on any device.
- **Trigger:** A user starts or resumes a workout.
- **Preconditions:** Another workout is running.
- **Result:** Kaizen asks whether to pause the other one. Accepting pauses it and starts the new one.
- **Exceptions:** Refusing changes nothing.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Accept | Workout A running | The user starts B and accepts | A is paused and B runs |
| Refuse | Workout A running | The user starts B and refuses | A keeps running |

<a id="kz-br-041"></a>

### KZ-BR-041 · Paused time does not count

- **Status:** Approved
- **Rule:** The duration of a workout is the sum of the periods in which it was running.
- **Trigger:** A user pauses or resumes a workout.
- **Preconditions:** The workout is not completed.
- **Result:** The clock stops at the pause and continues at the resume. A paused workout records no set until the user continues it, also after closing the completion without saving.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29. The paused sets: 2027-01-01, owner, KZ-E06-T67.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| One pause | 20 minutes running, a 10-minute pause, and 15 more minutes running | The user completes the workout | Its duration is 35 minutes |

## Completing and recording

<a id="kz-br-042"></a>

### KZ-BR-042 · Nothing is recorded in the future

- **Status:** Approved
- **Rule:** A user can start, complete, record, or correct a workout or an activity today or on any past date, and never on a future one.
- **Trigger:** A user records something on a date.
- **Preconditions:** None.
- **Result:** Any past date is accepted, with no limit.
- **Exceptions:** Planning on future dates is allowed; see [KZ-BR-065](weekly-schedule.md#kz-br-065).
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Past | A workout of last year | The user corrects it | The correction is saved |
| Future | A workout planned for tomorrow | The user tries to complete it today | It is refused |

<a id="kz-br-043"></a>

### KZ-BR-043 · Completing asks for intensity and energy

- **Status:** Approved
- **Rule:** To complete a workout or a sport activity, the user gives an intensity (low, moderate, or high) and an energy level (tired, normal, or energized), with an optional comment of up to 1,000 characters.
- **Trigger:** A user completes a workout or an activity.
- **Preconditions:** None.
- **Result:** The answers are saved with the record.
- **Exceptions:** Mobility asks for neither, has no separate warm-up, and accepts only the comment.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Missing answer | A workout ready to complete | The user gives no intensity | It is not completed |
| Mobility | A mobility activity | The user completes it | It is completed with no intensity or energy |

<a id="kz-br-044"></a>

### KZ-BR-044 · The finish time is when the user asked to finish

- **Status:** Approved
- **Rule:** A workout finishes at the moment the user presses "Concluir", even if saving takes longer.
- **Trigger:** A user completes a workout.
- **Preconditions:** None.
- **Result:** Each time is checked when the user starts, pauses, resumes, or finishes, and the exercises are checked at completion.
- **Exceptions:** A time in the future or periods that overlap are refused. Completion is refused when an exercise is missing or when a workout unknown to the server started more than 7 days ago.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Slow answer | The user presses "Concluir" at 19:00 | It is saved at 19:03 | The workout finishes at 19:00 |
| Missing exercise | A completion without one exercise of the workout | It is sent | It is refused |

<a id="kz-br-045"></a>

### KZ-BR-045 · Sending a completion twice saves it once

- **Status:** Approved
- **Rule:** Repeating the same completion saves nothing new.
- **Trigger:** The same completion arrives again.
- **Preconditions:** The workout is already completed.
- **Result:** An identical one is answered as saved.
- **Exceptions:** A different one is refused as a conflict.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Retry | The answer was lost by the network | The same completion is sent again | The user sees it as saved, with one record |

<a id="kz-br-046"></a>

### KZ-BR-046 · An activity can be recorded afterwards

- **Status:** Approved
- **Rule:** A user can mark a sport practice, a specific training, or a mobility activity with no workout as done without running the clock.
- **Trigger:** A user marks the activity as done.
- **Preconditions:** It was never started, it is not a warm-up, and its planned start has passed.
- **Result:** It is recorded with the answers of [KZ-BR-043](#kz-br-043).
- **Exceptions:** Before the planned start, it is refused. An activity that was never started cannot be completed through the clock.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| After | A match planned for 8:00 today, and it is 10:00 | The user marks it as done | It is recorded |
| Before | A match planned for 20:00 today, and it is 10:00 | The user tries to mark it | It is refused |

<a id="kz-br-047"></a>

### KZ-BR-047 · A workout can be recorded afterwards

- **Status:** Approved
- **Rule:** A user can record a workout of the program done without the app by typing its times and sets.
- **Trigger:** A user records a workout that was not started.
- **Preconditions:** The date and times are not in the future.
- **Result:** The workout counts in history like any other.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Without the phone | A workout planned for yesterday and not started | The user types 18:00 to 19:00 and the sets | It is saved and counts in history |

<a id="kz-br-048"></a>

### KZ-BR-048 · There is no skipped workout

- **Status:** Approved
- **Rule:** A workout is planned, running, paused, or completed, and nothing marks it as skipped.
- **Trigger:** The time of a planned workout passes.
- **Preconditions:** None.
- **Result:** It stays planned until the user records or deletes it.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Missed | A workout planned for yesterday | The user opens today | Yesterday's workout is still planned |

## Correcting and deleting

<a id="kz-br-049"></a>

### KZ-BR-049 · A completed workout can be corrected

- **Status:** Approved
- **Rule:** After completion, a user can correct the sets, the marks, the comments, the intensity, and the energy level, with no time limit.
- **Trigger:** A user corrects a completed workout.
- **Preconditions:** The workout is completed.
- **Result:** The same rules of the first record apply to the correction.
- **Exceptions:** Before completion, a correction of the record is refused.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Wrong load | A workout of last month with 400 kg typed by mistake | The user changes it to 40 kg | History shows 40 kg |

<a id="kz-br-050"></a>

### KZ-BR-050 · A completed workout can be deleted

- **Status:** Approved
- **Rule:** A user can delete a planned or a completed workout or activity, and a completed one asks for confirmation.
- **Trigger:** A user deletes a workout or an activity from the schedule.
- **Preconditions:** It is not running or paused.
- **Result:** It leaves the schedule, history, and "Anterior". Its data stays hidden, and its linked warm-up leaves with it.
- **Exceptions:** A running or paused one is refused until the user finishes it.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| By mistake | A completed workout recorded twice | The user deletes one and confirms | Only the other stays in history |
| Running | A running workout | The user tries to delete it | It is refused |

<a id="kz-br-051"></a>

### KZ-BR-051 · An old page never overwrites a newer change

- **Status:** Approved
- **Rule:** A change is refused when the record changed after the page was opened.
- **Trigger:** A user saves a change.
- **Preconditions:** The record changed in another tab or device.
- **Result:** Nothing is overwritten, and the user is asked to reload.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Two tabs | The same workout open in two tabs, changed in the first | The user saves in the second | It is refused, and the first change stays |

<a id="kz-br-052"></a>

### KZ-BR-052 · Dates and times use the time zone of the user

- **Status:** Approved
- **Rule:** Each user has a time zone, America/Sao_Paulo by default, that decides what "today" and the current time are.
- **Trigger:** Kaizen shows or checks a date or a time.
- **Preconditions:** None.
- **Result:** Every screen and check uses the same time zone.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Default | A user who never chose a time zone | It is 23:00 in São Paulo | Today is still the São Paulo date |
