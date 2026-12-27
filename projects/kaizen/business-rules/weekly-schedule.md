# Weekly schedule of a program

How the active program fills the schedule, and how the user adds, moves, and deletes its workouts and the sport and mobility activities.

## From the program to the schedule

<a id="kz-br-058"></a>

### KZ-BR-058 · The weekly schedule belongs to the program

- **Status:** Approved
- **Rule:** A program can have a weekly schedule that says which workouts, activities, and rest go on each weekday and at what time.
- **Trigger:** A user changes the weekly schedule or makes a program active.
- **Preconditions:** None.
- **Result:** Making a program active brings its week to the schedule.
- **Exceptions:** A program with no weekly schedule adds nothing by itself.
- **Decision:** 2026-11-16, owner, approved schedule rules of Kaizen; confirmed 2026-12-27, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Three days | A program with workouts on Monday, Wednesday, and Friday | The user makes it active | Those three days show the workouts |

<a id="kz-br-059"></a>

### KZ-BR-059 · Looking at a day saves nothing

- **Status:** Approved
- **Rule:** The schedule shows the workouts planned by the active program without saving them, and saves a workout only when the user acts on it.
- **Trigger:** A user opens a date.
- **Preconditions:** A program is active.
- **Result:** A change in the program shows at once today and on every future date the user did not touch.
- **Exceptions:** Past days keep the schedule they had before the change.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Look | A future week never opened | The user opens it | The workouts appear and nothing is saved |
| Act | A planned workout | The user moves it to another time | Only that workout is saved |

<a id="kz-br-060"></a>

### KZ-BR-060 · A program fills the schedule from its activation

- **Status:** Approved
- **Rule:** A program fills the schedule from the day it became active, and on that day it also fills the day before.
- **Trigger:** A user opens a date.
- **Preconditions:** The program is active.
- **Result:** Earlier dates show nothing planned by it.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Yesterday | A program made active today | The user opens yesterday | The workout planned for that weekday appears |
| Older activation | A program made active 10 days ago | The user opens the day before the activation | Nothing planned by it appears |
| Earlier | A program made active today | The user opens a date two days ago | Nothing planned by it appears |

<a id="kz-br-061"></a>

### KZ-BR-061 · A deleted planned workout does not come back

- **Status:** Approved
- **Rule:** Deleting a planned workout from a date removes it only from that date, for good.
- **Trigger:** A user deletes a planned workout.
- **Preconditions:** It is not running or paused.
- **Result:** The program does not add it to that date again.
- **Exceptions:** How this combines with the question of [KZ-BR-075](schedule.md#kz-br-075) waits for the owner; see the [discrepancies](discrepancies.md).
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Delete once | A workout planned for every Monday | The user deletes it from this Monday | This Monday stays without it, and the next one shows it |

<a id="kz-br-062"></a>

### KZ-BR-062 · A rest day has nothing else from the program

- **Status:** Approved
- **Rule:** A weekday marked as rest in the program has no workout or activity of the program.
- **Trigger:** A user changes the weekly schedule.
- **Preconditions:** None.
- **Result:** The day shows that rest is planned.
- **Exceptions:** A weekday with rest and a workout is refused.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Conflict | Sunday marked as rest | A workout is added to Sunday in the program | It is refused |

## Workouts and sport activities

<a id="kz-br-063"></a>

### KZ-BR-063 · Times follow quarter hours inside one day

- **Status:** Approved
- **Rule:** Workouts and sport, specific training, and mobility activities start and end on a quarter hour, end after they start, and stay inside one day.
- **Trigger:** A program or a user plans one of them.
- **Preconditions:** None.
- **Result:** A start time of the weekly schedule is rounded up to the next quarter hour, and a time outside a quarter hour typed for one activity is refused. A workout with no end time takes its target duration, rounded up to 15 minutes.
- **Exceptions:** Other activities can cross midnight; see [KZ-BR-069](schedule.md#kz-br-069).
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Not a quarter hour | A match from 8:10 to 9:00 | The user adds it | It is refused |
| Past midnight | A match from 23:30 to 0:30 | The user adds it | It is refused |

<a id="kz-br-064"></a>

### KZ-BR-064 · Each type has its own requirements

- **Status:** Approved
- **Rule:** The schedule accepts workouts, sport practices, specific training, and mobility, each with a name of 1 to 120 characters.
- **Trigger:** A user adds one of them.
- **Preconditions:** None.
- **Result:** A workout takes its name from the active program. A sport practice and a specific training need a sport, chosen from the fixed list of the app, and have no workout.
- **Exceptions:** Mobility has no warm-up.
- **Decision:** 2026-10-26, owner, KZ-E06-T20; confirmed 2026-12-27, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| No sport | A sport practice with no sport | The user saves it | It is refused |

<a id="kz-br-065"></a>

### KZ-BR-065 · The user can plan on any date

- **Status:** Approved
- **Rule:** A user can add, change, or delete a planned workout or activity on any date, with no limit in the past or in the future.
- **Trigger:** A user changes a date.
- **Preconditions:** None.
- **Result:** The change is saved.
- **Exceptions:** Recording it as done follows [KZ-BR-042](workout-recording.md#kz-br-042).
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Far away | A tournament six months from now | The user adds it | It is added |

<a id="kz-br-066"></a>

### KZ-BR-066 · Moving keeps the same workout

- **Status:** Approved
- **Rule:** A workout or an activity moved to another date is the same one, with its linked warm-up.
- **Trigger:** A user moves it.
- **Preconditions:** None.
- **Result:** It appears only on the new date, and the program does not create it again on the old one.
- **Exceptions:** How this combines with the question of [KZ-BR-075](schedule.md#kz-br-075) waits for the owner; see the [discrepancies](discrepancies.md).
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Move | A workout with a warm-up on Monday | The user moves it to Tuesday | Both appear on Tuesday, and Monday stays without them |

<a id="kz-br-067"></a>

### KZ-BR-067 · Changing the time does not change the workout

- **Status:** Approved
- **Rule:** Editing a planned workout keeps its content unless the user chooses another workout.
- **Trigger:** A user edits a planned workout.
- **Preconditions:** None.
- **Result:** The workout keeps the exercises it had, even when another program is active. A new choice comes from the active program.
- **Exceptions:** For an activity, the warm-up changes only when its type, sport, or warm-up choice changes.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Only the time | A saved workout of program A, with B active now | The user changes its time | It is still the workout of A |

<a id="kz-br-068"></a>

### KZ-BR-068 · The week starts on Sunday

- **Status:** Approved
- **Rule:** The schedule shows one day, one week from Sunday to Saturday, or a number of days up to 14.
- **Trigger:** A user opens the schedule.
- **Preconditions:** None.
- **Result:** The chosen period appears.
- **Exceptions:** A chosen number of days starts on the chosen date. More than 14 days, or fewer than 1, shows the default period.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Week | The date is a Wednesday | The user opens the week | It starts on the Sunday before |
