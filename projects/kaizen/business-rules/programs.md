# Programs

How a user creates, names, lists, changes, and deletes the programs with their workouts, and what the active program decides.

## The program

<a id="kz-br-001"></a>

### KZ-BR-001 · A program belongs to one workspace

- **Status:** Approved
- **Rule:** Each program belongs to one workspace, and only the user of that workspace lists, opens, or changes it.
- **Trigger:** A user opens or changes a program.
- **Preconditions:** None.
- **Result:** The server finds the workspace by itself and never accepts it from the page. A program of another workspace answers as not found, so its existence is not revealed.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Own program | A user with the program "Strength" | The user opens it | It opens |
| Other workspace | A program of another user | The user opens its address | The page shows not found |
| Malformed address | An address that is not a valid program ID | The user opens it | The page shows not found |

<a id="kz-br-002"></a>

### KZ-BR-002 · A user creates their own programs

- **Status:** Approved
- **Rule:** A new account starts with no program, and the user creates programs in the app.
- **Trigger:** A user opens the program list or creates a program.
- **Preconditions:** None.
- **Result:** With no program, the list is empty and offers "Criar programa". No program is created for the user.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| New account | An account with no program | The user opens the list | The empty list offers "Criar programa" |

<a id="kz-br-003"></a>

### KZ-BR-003 · A program has a name of 1 to 80 characters

- **Status:** Approved
- **Rule:** A program needs a name, which is trimmed, has repeated spaces joined into one, and has 1 to 80 characters.
- **Trigger:** A user creates or renames a program.
- **Preconditions:** None.
- **Result:** A valid name is saved, an invalid one is refused, and saving the current name again changes nothing.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Extra spaces | The name "  Strength   A " | The user saves it | The name is "Strength A" |
| Empty | A name with only spaces | The user saves it | It is refused |
| Too long | A name with 81 characters | The user saves it | It is refused |

<a id="kz-br-004"></a>

### KZ-BR-004 · A user sees one program, with no versions

- **Status:** Approved
- **Rule:** Changing a program replaces what the user sees, and a recorded workout keeps the exercises and doses it was done with.
- **Trigger:** A user saves a change to a program.
- **Preconditions:** The program is not active.
- **Result:** The program shows only its current content. The earlier content stays hidden while a recorded workout uses it, and an old address opens the current program.
- **Exceptions:** A new name is always accepted. The active program refuses other changes to its workouts; see the [discrepancies](discrepancies.md).
- **Decision:** 2026-12-14, owner, KZ-E06-T29; confirmed 2026-12-27, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Change | A recorded workout with 3 sets of squats | The user changes the program to 4 sets | The program shows 4 sets and the recorded workout still shows 3 |
| Old address | An address saved before the change | The user opens it | The current program opens |

<a id="kz-br-005"></a>

### KZ-BR-005 · A program counts only its workouts

- **Status:** Approved
- **Rule:** The number of workouts shown for a program does not include warm-ups.
- **Trigger:** The program list is shown.
- **Preconditions:** None.
- **Result:** Each program shows its number of workouts.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Warm-ups left out | A program with 3 workouts and 2 warm-ups | The user opens the list | The program shows 3 workouts |

<a id="kz-br-006"></a>

### KZ-BR-006 · The active program comes first

- **Status:** Approved
- **Rule:** The program list shows the active program first and then the others, in the order that the user made by dragging. A program that the user never ordered comes right after the active one, the newest first.
- **Trigger:** A user opens the program list.
- **Preconditions:** None.
- **Result:** The programs appear in that order.
- **Exceptions:** With no active program, the list starts with the programs that were never ordered.
- **Decision:** 2026-12-27, owner, KZ-E00-T29. 2026-12-31, owner, KZ-E06-T66: the order of the user replaces the order by last change.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Order | Program A active, and the user put C before B | The user opens the list | The order is A, C, B |
| New program | The same list, and the user creates D | The user opens the list | The order is A, D, C, B |

<a id="kz-br-007"></a>

### KZ-BR-007 · A user can duplicate a program

- **Status:** Approved
- **Rule:** "Duplicar programa" creates an independent copy with the workouts, warm-ups, and weekly schedule of the program.
- **Trigger:** A user duplicates a program.
- **Preconditions:** The program belongs to the user's workspace.
- **Result:** The copy is not active and has no recorded workout. Changing one program does not change the other.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Copy | An active program with 2 workouts and 1 warm-up | The user duplicates it | An inactive copy with 2 workouts and 1 warm-up appears, and the original stays active |

<a id="kz-br-008"></a>

### KZ-BR-008 · Deleting a program keeps the recorded workouts

- **Status:** Approved
- **Rule:** A user can delete a program that is not active, and the workouts recorded with it stay in history.
- **Trigger:** A user confirms the deletion of a program.
- **Preconditions:** The program is not active.
- **Result:** The program leaves the list and its address shows not found. Its data stays hidden for history.
- **Exceptions:** The active program is refused: the user first makes another program active or deactivates it.
- **Decision:** 2026-12-25, owner, KZ-E06-T32; confirmed 2026-12-27, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Not active | A program with 10 recorded workouts | The user deletes it | The program disappears and the 10 workouts stay in history |
| Active | The active program | The user tries to delete it | It is refused |

## The active program

<a id="kz-br-009"></a>

### KZ-BR-009 · A workspace has at most one active program

- **Status:** Approved
- **Rule:** Making a program active replaces the active one of the same workspace, and the date of each activation is kept.
- **Trigger:** A user confirms making a program active.
- **Preconditions:** The program belongs to the user's workspace.
- **Result:** The chosen program becomes the only active one. Other workspaces do not change.
- **Exceptions:** Making the active program active again changes nothing.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Replace | Program A active | The user makes B active | B is active and A is not |
| Already active | Program A active | The user makes A active | Nothing changes, and the activation date stays |
| Two users | Each user has an active program | One of them makes another program active | The program of the other user stays active |

<a id="kz-br-010"></a>

### KZ-BR-010 · A user can have no active program by choice

- **Status:** Approved
- **Rule:** "Desativar" leaves the workspace with no active program.
- **Trigger:** A user confirms deactivating the active program.
- **Preconditions:** The program is active.
- **Result:** The program stays in the list, not active, and its recorded workouts stay.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Deactivate | Program A active | The user deactivates it | No program is active, and A can be deleted |

<a id="kz-br-011"></a>

### KZ-BR-011 · Without an active program, the schedule has nothing planned

- **Status:** Approved
- **Rule:** With no active program, the schedule shows nothing planned by a program, and the user cannot start or add a workout.
- **Trigger:** A user opens the schedule or tries to start a workout.
- **Preconditions:** No program is active.
- **Result:** Starting or adding a workout is refused.
- **Exceptions:** Activities can still be added, and workouts already recorded stay visible.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Schedule | No active program | The user opens the week | Nothing planned by a program appears |
| Activity | No active program | The user adds a beach tennis match | The activity is added |

<a id="kz-br-012"></a>

### KZ-BR-012 · Changing the active program replaces only untouched workouts

- **Status:** Approved
- **Rule:** When another program becomes active, recorded workouts stay as they were done, and future workouts that were never started or changed by hand follow the new program.
- **Trigger:** A user makes another program active.
- **Preconditions:** None.
- **Result:** Untouched future dates show the new program.
- **Exceptions:** A future workout that the user started or changed by hand stays as it is.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Recorded | A workout of program A done yesterday | B becomes active | The workout still shows what was done in A |
| Untouched | A workout of A saved for Friday and never changed | B becomes active | Friday shows the workout of B |
| Changed by hand | A workout of A that the user moved to Saturday | B becomes active | Saturday keeps the workout of A |
