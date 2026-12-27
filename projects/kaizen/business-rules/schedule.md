# Activities and to-dos on the schedule

How the user organizes everything outside the program: activities, tags, linked items, and to-dos. A linked item is an activity or a to-do placed inside another activity.

## Activities

<a id="kz-br-069"></a>

### KZ-BR-069 · An activity has a period or only a date

- **Status:** Approved
- **Rule:** An activity has a start and an end on quarter hours, or a date with no time.
- **Trigger:** A user creates or changes an activity.
- **Preconditions:** None.
- **Result:** An activity with a period appears on the grid, including when it crosses midnight. One with only a date appears in the strip above the grid.
- **Exceptions:** None.
- **Decision:** 2026-11-16, owner, in the approved schedule rules of Kaizen.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Crosses midnight | An activity from 23:00 to 1:00 | The user opens the first day | It appears on the grid |
| Not a quarter hour | An activity from 9:10 to 10:00 | The user saves it | It is refused |
| No time | "Buy shoes" on Friday, with no time | The user opens Friday | It appears in the strip above the grid |

<a id="kz-br-070"></a>

### KZ-BR-070 · A tag gives the activity its color

- **Status:** Approved
- **Rule:** An activity can have one tag, and the color of the tag is the color of the activity.
- **Trigger:** A user chooses or changes a tag.
- **Preconditions:** None.
- **Result:** With no tag, the activity is neutral. The user creates tags and chooses their colors.
- **Exceptions:** "Treino" and "Alimentação" always exist: their color can change, and their name cannot.
- **Decision:** 2026-11-16, owner, in the approved schedule rules of Kaizen.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| New tag | The tag "Study" in blue | The user gives it to an activity | The activity is blue |
| Fixed name | The tag "Treino" | The user tries to rename it | It is refused |

<a id="kz-br-071"></a>

### KZ-BR-071 · What opens from the schedule

- **Status:** Approved
- **Rule:** An activity opens its editor, and a workout of the program opens the workout.
- **Trigger:** A user opens a schedule item.
- **Preconditions:** None.
- **Result:** An activity can be edited on any date, including past ones and after it is completed.
- **Exceptions:** The tag "Treino" does not turn an activity into a workout.
- **Decision:** 2026-11-16, owner, in the approved schedule rules of Kaizen.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Tagged match | A beach tennis match with the tag "Treino" | The user opens it | The activity editor opens |

<a id="kz-br-072"></a>

### KZ-BR-072 · Schedule items can overlap

- **Status:** Approved
- **Rule:** Two or more schedule items can share the same time, with any tag, and Kaizen neither warns nor asks for confirmation.
- **Trigger:** A user places an item over another one.
- **Preconditions:** None.
- **Result:** Both are saved.
- **Exceptions:** Items inside the same activity cannot overlap; see [KZ-BR-076](#kz-br-076).
- **Decision:** 2026-11-16, owner, in the approved schedule rules of Kaizen.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Same time | "Work" from 14:00 to 15:00 | The user adds "Study" at the same time | Both appear, with no message |

<a id="kz-br-073"></a>

### KZ-BR-073 · More than two overlapping items are grouped

- **Status:** Approved
- **Rule:** When more than two activities share a time, the first two are shown and the others become one neutral card with their number.
- **Trigger:** The schedule shows overlapping activities.
- **Preconditions:** More than two share a time.
- **Result:** Opening the card shows the activities in it. When a to-do or an activity is dropped on it, the user chooses the activity that receives it.
- **Exceptions:** None.
- **Decision:** 2026-11-16, owner, in the approved schedule rules of Kaizen.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Four | Four activities from 14:00 to 15:00 | The user opens the day | Two activities and a "+2" card appear |

<a id="kz-br-074"></a>

### KZ-BR-074 · Passing time completes nothing

- **Status:** Approved
- **Rule:** An activity or a to-do is not marked as done or missed only because its time passed.
- **Trigger:** The end of a schedule item passes.
- **Preconditions:** None.
- **Result:** It keeps its state until the user changes it. The user can edit past days.
- **Exceptions:** None.
- **Decision:** 2026-11-16, owner, in the approved schedule rules of Kaizen.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Past | An activity of this morning | The afternoon comes | Its state is the same |

<a id="kz-br-075"></a>

### KZ-BR-075 · A change to a repeated item asks how far it goes

- **Status:** Approved
- **Rule:** Changing an occurrence of a program or of a repeated activity asks whether it applies only to this one or to this one and the following ones.
- **Trigger:** A user changes one occurrence.
- **Preconditions:** The item repeats.
- **Result:** Only the chosen occurrences change, and past days stay as they were. When a repeated activity goes inside another one, the user chooses the place first, and each following occurrence goes inside the matching one.
- **Exceptions:** Canceling changes nothing.
- **Decision:** 2026-11-16 and 2026-11-17, owner, in the approved schedule rules of Kaizen; scopes confirmed 2026-11-29, KZ-E11-T10.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Only this one | An activity every Monday at 9:00 | The user moves one to 10:00 and chooses only this one | The other Mondays stay at 9:00 |
| This and the following | The same activity | The user chooses this one and the following ones | Earlier Mondays stay at 9:00 and the later ones change to 10:00 |

## Linked items

<a id="kz-br-076"></a>

### KZ-BR-076 · An activity can go inside another one

- **Status:** Approved
- **Rule:** Dropping an activity on the body of another one links it, when its whole period fits in the free time there.
- **Trigger:** A user drops an activity on another one.
- **Preconditions:** The dropped activity has no linked items, and the other one is not inside a third.
- **Result:** It keeps its identity and duration and appears inside, at a quarter hour.
- **Exceptions:** When it does not fit or meets another linked item, nothing changes.
- **Decision:** 2026-11-17 and 2026-11-29, owner, in the approved schedule rules of Kaizen.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Fits | "Work" from 9:00 to 12:00 | The user drops a 15-minute call on it at 10:00 | The call is inside "Work" from 10:00 to 10:15 |
| Occupied | "Work" already has a call at 10:00 | The user drops another one at 10:00 | It is refused and stays where it was |
| Second level | An activity with linked items | The user drops it on "Work" | It does not go inside |

<a id="kz-br-077"></a>

### KZ-BR-077 · An activity can stay beside another one

- **Status:** Approved
- **Rule:** Dropping an activity on the side strip of another one leaves it independent at that time.
- **Trigger:** A user drops an activity on the side strip.
- **Preconditions:** None.
- **Result:** A linked activity dropped there loses only the link. The strip takes the 30% on the right.
- **Exceptions:** None.
- **Decision:** 2026-11-17 and 2026-11-29, owner, in the approved schedule rules of Kaizen.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Unlink | A call inside "Work" from 10:00 to 10:15 | The user drops it on the side strip at 10:00 | One call remains, independent, from 10:00 to 10:15 |

<a id="kz-br-078"></a>

### KZ-BR-078 · Moving an activity asks about its linked items

- **Status:** Approved
- **Rule:** Moving an activity that has linked items asks whether to shift their times or keep them.
- **Trigger:** A user moves the activity.
- **Preconditions:** It has linked items.
- **Result:** Shifting moves them by the same difference. Keeping leaves their times, and an activity that no longer fits becomes independent.
- **Exceptions:** Canceling changes nothing. When shifting, a new duration that would cut an item is refused.
- **Decision:** 2026-11-17 and 2026-11-29, owner, in the approved schedule rules of Kaizen.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Shift | "Work" from 9:00 to 12:00 with a call at 9:30 | The user moves it to 11:00 and shifts | The call is at 11:30, still linked |
| Keep | The same activities | The user moves it to 11:00 and keeps | The call stays at 9:30, independent |

<a id="kz-br-079"></a>

### KZ-BR-079 · Changing the start or the end keeps the linked items

- **Status:** Approved
- **Rule:** Changing only the start or only the end of an activity keeps the times and links of its items.
- **Trigger:** A user changes one edge of an activity.
- **Preconditions:** None.
- **Result:** The change is saved without a question.
- **Exceptions:** It is refused when it would cut a linked item. A linked activity extended beyond the one that holds it becomes independent.
- **Decision:** 2026-11-29, owner, in the approved schedule rules of Kaizen.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Cut | "Work" until 12:00 with a call from 11:30 to 12:00 | The user changes the end to 11:45 | It is refused |
| Free time | "Work" until 12:00 with nothing after 11:00 | The user changes the end to 11:00 | It is saved |

<a id="kz-br-080"></a>

### KZ-BR-080 · A simple change is saved at once

- **Status:** Approved
- **Rule:** A change that affects no linked item is saved when the user drops it, with no modal.
- **Trigger:** A user moves, resizes, or schedules an item.
- **Preconditions:** No linked item is affected.
- **Result:** The change is saved.
- **Exceptions:** Repeated items follow [KZ-BR-075](#kz-br-075).
- **Decision:** 2026-11-29, owner, in the approved schedule rules of Kaizen.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Move | An activity with no linked items | The user drops it at another time | It is saved with no question |

<a id="kz-br-081"></a>

### KZ-BR-081 · Deleting an activity asks about its linked items

- **Status:** Approved
- **Rule:** Deleting an activity that has linked items asks whether to keep them on the schedule or remove them.
- **Trigger:** A user deletes an activity.
- **Preconditions:** None.
- **Result:** The modal shows how many items are linked and starts with keeping them. Kept items stay at their times, independent. Removed items leave the schedule, and a to-do stays in its list with its mark.
- **Exceptions:** With no linked items, the modal only confirms. Canceling changes nothing.
- **Decision:** 2026-11-16, owner, in the approved schedule rules of Kaizen.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Keep | "Work" with 2 linked to-dos | The user deletes it and keeps the items | The 2 to-dos stay on the schedule with the color of their list |
| Remove | The same activity | The user deletes it and removes the items | The to-dos leave the schedule and stay in their list |

## To-dos

<a id="kz-br-082"></a>

### KZ-BR-082 · A to-do is the same in the list and on the schedule

- **Status:** Approved
- **Rule:** A to-do has one identity and one mark, wherever it appears.
- **Trigger:** A user marks a to-do.
- **Preconditions:** None.
- **Result:** The list and the schedule show the same state.
- **Exceptions:** Marking it does not record time spent: a 30-minute period is only planned time.
- **Decision:** 2026-11-16, owner, in the approved schedule rules of Kaizen.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Mark | "Review the report" in the list and on the schedule | The user marks it on the schedule | The list also shows it as done |

<a id="kz-br-083"></a>

### KZ-BR-083 · Scheduling a to-do

- **Status:** Approved
- **Rule:** A to-do dropped on an activity goes inside it from the drop time, for its estimate in multiples of 15 minutes, or for 30 minutes when it has none.
- **Trigger:** A user drops a to-do on an activity.
- **Preconditions:** The start is on a quarter hour, inside the activity.
- **Result:** The end is limited by the end of the activity and by the next linked item.
- **Exceptions:** When the start is taken by another item of the same activity, it is refused with a message. Items of other activities do not matter.
- **Decision:** 2026-11-16, owner, in the approved schedule rules of Kaizen.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| No estimate | "Study" from 6:00 to 12:00 | The user drops a to-do at 8:00 | It takes 8:00 to 8:30 |
| End of the activity | The same activity | The user drops a to-do at 11:45 | It takes 11:45 to 12:00 |
| Short gap | 15 free minutes between two linked items | The user drops a to-do at the start of the gap | It takes the 15 minutes |
| Taken | A to-do at 8:00 in "Study" | The user drops another one at 8:00 | It is refused with a message |

<a id="kz-br-084"></a>

### KZ-BR-084 · A to-do dropped on free time gets its own activity

- **Status:** Approved
- **Rule:** A to-do dropped where there is no activity creates one with the name of its list and goes inside it.
- **Trigger:** A user drops a to-do on free time.
- **Preconditions:** The start is on a quarter hour.
- **Result:** The activity and the to-do are saved together.
- **Exceptions:** Canceling the drag creates nothing.
- **Decision:** 2026-11-16, owner, in the approved schedule rules of Kaizen.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Free time | A to-do of the list "Math" and nothing at 15:00 | The user drops it at 15:00 | An activity "Math" appears from 15:00 with the to-do inside |

<a id="kz-br-085"></a>

### KZ-BR-085 · A to-do keeps its link when its activity moves away

- **Status:** Approved
- **Rule:** When an activity moves and the user keeps the times, a to-do left outside it keeps its time, its link, and its color.
- **Trigger:** A user moves an activity and keeps the times.
- **Preconditions:** The activity has a scheduled to-do.
- **Result:** The to-do appears on its own on the grid.
- **Exceptions:** An activity left outside becomes independent instead; see [KZ-BR-078](#kz-br-078).
- **Decision:** 2026-11-16, owner, in the approved schedule rules of Kaizen.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Left outside | "Work" from 9:00 to 12:00 with a to-do at 9:30 | The user moves it to 14:00 and keeps the times | The to-do stays at 9:30 with the color of "Work" |

<a id="kz-br-086"></a>

### KZ-BR-086 · Moving a to-do to another list changes its future times

- **Status:** Approved
- **Rule:** A to-do moved to another list keeps its times, and its future ones leave the activity they were in and take the color of the new list.
- **Trigger:** A user moves a to-do to another list.
- **Preconditions:** None.
- **Result:** The to-do keeps its identity and its mark.
- **Exceptions:** Times that already started or ended keep their color and link.
- **Decision:** 2026-11-16, owner, in the approved schedule rules of Kaizen.

| Case | Given | When | Then |
| --- | --- | --- | --- |
| Future | A to-do of "Work" planned for tomorrow inside an activity | The user moves it to "Home" | It stays at the same time, independent, with the color of "Home" |
| Past | The same to-do also had a time yesterday | The user moves it | Yesterday stays as it was |
