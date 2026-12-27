# Exercises and sets

What a program prescribes for each exercise, and what the user records for each set.

## Exercises in a program

<a id="kz-br-022"></a>

### KZ-BR-022 · Every account uses the same exercise library

- **Status:** Approved
- **Rule:** The exercise library is shared by every account and changes only with a version of the app.
- **Trigger:** A user chooses an exercise.
- **Preconditions:** None.
- **Result:** Every user finds the same exercises, and each one keeps a stable identity so that history can follow it.
- **Exceptions:** No account can add or change an exercise.
- **Decision:** 2026-12-21, owner, KZ-E12-T25; confirmed 2026-12-27, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Same library | Two users | Both search for "Supino reto" | Both find the same exercise |

<a id="kz-br-023"></a>

### KZ-BR-023 · Each set has its own prescription

- **Status:** Approved
- **Rule:** A program prescribes each set of an exercise with a type, a dose, an optional target load, and an optional rest, and each exercise has a position and optional notes.
- **Trigger:** A user adds or changes a set in a program.
- **Preconditions:** None.
- **Result:** The dose has a unit (repetitions, seconds, or contacts), a scope (total, each side, two directions, or four directions), and a range. The text shown, such as "3 × 8–12", comes from these fields.
- **Exceptions:** A range with a minimum above its maximum is refused. A blank target load leaves the load for the workout. Drop sets are not included.
- **Decision:** 2026-12-15, owner, KZ-E06-T29; confirmed 2026-12-27, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Different sets | Set 1 with 12 repetitions and 40 kg, set 2 with 8 repetitions and 50 kg | The user saves them | Each set keeps its own dose and load |
| Invalid range | A dose of 12 to 8 repetitions | The user saves it | It is refused |

<a id="kz-br-024"></a>

### KZ-BR-024 · The priority of an exercise is optional

- **Status:** Approved
- **Rule:** An exercise in a workout can have a priority of 1, 2, or 3, or none.
- **Trigger:** A user adds or changes an exercise in a program.
- **Preconditions:** None.
- **Result:** The workout shows the priority when there is one.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| None | An exercise with no priority | The user opens the workout | No priority is shown |

<a id="kz-br-025"></a>

### KZ-BR-025 · Exercises can be done in turns

- **Status:** Approved
- **Rule:** Two or more exercises of a workout can form a group whose sets are done in turns.
- **Trigger:** A user groups exercises.
- **Preconditions:** The exercises are in the same workout.
- **Result:** The workout shows the group and the position of each exercise in it.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Three exercises | Squat, row, and plank in one workout | The user groups them | The workout shows one group with three positions |

## Sets in a workout

<a id="kz-br-026"></a>

### KZ-BR-026 · A workout opens with the prescribed sets empty

- **Status:** Approved
- **Rule:** Each exercise starts with one empty set for each prescribed set.
- **Trigger:** A workout opens.
- **Preconditions:** None.
- **Result:** The prescribed values are a target and are never filled in as if they were done.
- **Exceptions:** Exercises of a warm-up have no sets.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Three sets | An exercise with 3 prescribed sets | The workout opens | It shows 3 empty sets |

<a id="kz-br-027"></a>

### KZ-BR-027 · Warm-up sets come before working sets

- **Status:** Approved
- **Rule:** A set is a warm-up set or a working set, and each type is listed and numbered on its own, warm-up sets first.
- **Trigger:** A workout shows or adds sets.
- **Preconditions:** None.
- **Result:** Adding a warm-up set does not change the numbers of the working sets.
- **Exceptions:** None.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Add a warm-up set | Working sets 1 and 2 | The user adds a warm-up set | It appears first as warm-up 1, and the working sets stay 1 and 2 |

<a id="kz-br-028"></a>

### KZ-BR-028 · A user can add sets during a workout

- **Status:** Approved
- **Rule:** A user can add warm-up sets and working sets to any exercise of the workout, up to 100 sets for each exercise.
- **Trigger:** A user adds a set.
- **Preconditions:** The exercise is not part of a warm-up.
- **Result:** The new set takes the next number of its type, and the program does not change.
- **Exceptions:** Above 100 sets, the addition is refused.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Extra set | 3 prescribed sets | The user adds a working set | The exercise has set 4, and the program still has 3 |

<a id="kz-br-029"></a>

### KZ-BR-029 · Only an added set can be removed

- **Status:** Approved
- **Rule:** A user can remove a set they added during the workout, and never a prescribed one.
- **Trigger:** A user removes a set.
- **Preconditions:** The set was added by the user.
- **Result:** The set disappears.
- **Exceptions:** A prescribed set that was not done stays in the record as not done.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Added | Set 4, added by the user | The user removes it | The exercise has 3 sets |
| Prescribed | Prescribed set 3 | The user did not do it | It stays and is saved as not done |

<a id="kz-br-030"></a>

### KZ-BR-030 · What counts as a done set

- **Status:** Approved
- **Rule:** A set counts as done only with every measure its dose asks for, each a whole number above zero, and with the load when the exercise takes one.
- **Trigger:** A user fills in a set.
- **Preconditions:** None.
- **Result:** A total dose needs one value, each side needs left and right, two directions need forward and backward, and four directions need flexion, extension, left, and right.
- **Exceptions:** A load of zero is valid.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| One side missing | A dose for each side | The user fills in only the left side | The set does not count as done |
| Zero load | An exercise with load | The user fills in 10 repetitions and 0 kg | The set counts as done |
| No load | An exercise with load | The user fills in 10 repetitions and no load | The set does not count as done |

<a id="kz-br-031"></a>

### KZ-BR-031 · The user confirms each set

- **Status:** Approved
- **Rule:** A user can confirm a set only when it counts as done.
- **Trigger:** A user confirms or changes a set.
- **Preconditions:** The set follows [KZ-BR-030](#kz-br-030).
- **Result:** The set is confirmed.
- **Exceptions:** Changing a confirmed set so that it no longer counts as done removes the confirmation. The server checks this again when it saves.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Empty | An empty set | The user tries to confirm it | It is not confirmed |
| Value removed | A confirmed set | The user deletes the repetitions | The confirmation is removed |

<a id="kz-br-032"></a>

### KZ-BR-032 · Confirming a set starts its rest

- **Status:** Approved
- **Rule:** Confirming a set starts a countdown with the rest prescribed for that set, and only one countdown runs at a time.
- **Trigger:** A user confirms a set.
- **Preconditions:** The set has a prescribed rest.
- **Result:** A new countdown replaces the one that was running.
- **Exceptions:** Removing the confirmation cancels the countdown of that set. A set with no rest starts none.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Next set | The rest of set 1 is running | The user confirms set 2 | Only the rest of set 2 runs |
| Undo | The rest of set 1 is running | The user removes the confirmation of set 1 | The rest stops |

<a id="kz-br-033"></a>

### KZ-BR-033 · Loads are in kilograms

- **Status:** Approved
- **Rule:** A load is a number of kilograms, zero or more, with up to three decimals, and only an exercise that takes a load accepts it.
- **Trigger:** A user fills in a load.
- **Preconditions:** The exercise takes a load.
- **Result:** The load is saved. A comma works as the decimal separator.
- **Exceptions:** A load for an exercise that takes none is refused.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Decimal | A bench press set | The user types "22,5" | The load is 22.5 kg |
| Not applicable | A plank | A load is sent | It is refused |

<a id="kz-br-034"></a>

### KZ-BR-034 · Sets that were not confirmed are saved as not done

- **Status:** Approved
- **Rule:** Completing a workout saves every set, and only a confirmed set counts as done.
- **Trigger:** A user completes a workout.
- **Preconditions:** None.
- **Result:** Values typed in a set without confirmation are kept, and history shows the set as not done.
- **Exceptions:** Text that is not a whole number is refused in a measure.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Not confirmed | A set with 10 repetitions and no confirmation | The user completes the workout | History shows the set as not done |

<a id="kz-br-035"></a>

### KZ-BR-035 · Volume adds the confirmed working sets

- **Status:** Approved
- **Rule:** The volume of a workout is the sum of load times repetitions of its confirmed working sets.
- **Trigger:** The workout shows its totals.
- **Preconditions:** None.
- **Result:** For a dose on each side, the repetitions are left plus right.
- **Exceptions:** Warm-up sets, exercises without load, and doses in seconds or contacts add nothing.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Total | Two confirmed working sets of 10 × 40 kg and a warm-up set of 10 × 20 kg | The totals are shown | The volume is 800 kg |
| Each side | A confirmed set of 8 left and 8 right with 10 kg | The totals are shown | The set adds 160 kg |

<a id="kz-br-036"></a>

### KZ-BR-036 · Each exercise can be marked as done and commented on

- **Status:** Approved
- **Rule:** A user can mark each exercise as done and write a comment of up to 1,000 characters on it.
- **Trigger:** A user records an exercise.
- **Preconditions:** None.
- **Result:** The mark is separate from the sets, and an empty comment is not saved.
- **Exceptions:** A longer comment is refused.
- **Decision:** 2026-12-27, owner, KZ-E00-T29.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Partly done | An exercise with 2 of 3 sets confirmed | The user marks it as done | It is done, and set 3 stays as not done |
