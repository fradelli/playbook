# Inventory of the Kaizen rule sources

Where each source section of the [Kaizen business rules](README.md) went, or why it stays in the app. Written on 2026-12-27 for KZ-E00-T29.

## Sources

- **Approved review:** [Kaizen training rules review](../../../docs/plans/kaizen-training-rules/README.md) at playbook commit `8bb11a3d07fdf28e37ca78fddca425ca039a7485`, approved by the owner on 2026-12-27.
- **App:** `fradelli/nextjs-kaizen-app`, branch `developer`, at `c2d509e`. The review was compared with `4ce2bf1`; the two commits after it change only styles and brand texts, and no rule.
- **Schedule:** the review leaves the general schedule out (SC-13). Its rules come from `agenda-regras-de-produto.md`, which records the owner decisions of 2026-11-16, 2026-11-17, and 2026-11-29.

## Overlap with other tasks

KZ-E00-T14 analyzes the Kaizen documentation, and KZ-E00-T15 reorganizes it. Both work on files of the app, and this task changes none of them. The two tasks can use this inventory to decide what to remove. KZ-E00-T30 links the app to these rules, and the old text is removed only after that.

## Review

| Item | Subject | Destination |
| --- | --- | --- |
| PL-01 | A plan has no owner | [KZ-BR-001](programs.md#kz-br-001) |
| PL-02 | A plan can only come from the JSON import | [KZ-BR-002](programs.md#kz-br-002) |
| PL-03 | A plan never changes after it is stored | [KZ-BR-004](programs.md#kz-br-004) |
| PL-04 | A plan can never be deleted | [KZ-BR-008](programs.md#kz-br-008) |
| PL-05 | A plan exists in numbered versions | [KZ-BR-004](programs.md#kz-br-004) |
| PL-06 | The plans list shows one entry per plan, active plan first | [KZ-BR-006](programs.md#kz-br-006) |
| PL-07 | A plan name is optional, trimmed, and 1–80 characters | [KZ-BR-003](programs.md#kz-br-003) |
| PL-08 | A plan carries its source status and source dates | No rule: the source status and dates are removed (KZ-E12-T32). |
| PL-09 | Opening an older version redirects to the version shown | [KZ-BR-004](programs.md#kz-br-004) |
| PL-10 | A plan card counts only workouts, not warm-ups | [KZ-BR-005](programs.md#kz-br-005) |
| PL-11 | A plan address must hold a valid UUID | [KZ-BR-001](programs.md#kz-br-001) |
| PL-12 | Plan actions check origin, and the server resolves the workspace | [KZ-BR-001](programs.md#kz-br-001) |
| PL-13 | Requested, not built: delete a plan | [KZ-BR-008](programs.md#kz-br-008) |
| WO-01 | A session is a workout or a warm-up | [KZ-BR-013](workouts-and-warm-ups.md#kz-br-013) |
| WO-02 | A session has a name, a target duration, and optional details | [KZ-BR-013](workouts-and-warm-ups.md#kz-br-013) |
| WO-03 | Workouts are listed before warm-ups, in no chosen order | [KZ-BR-014](workouts-and-warm-ups.md#kz-br-014) |
| WO-04 | A workout can be renamed, and the name shows everywhere | [KZ-BR-015](workouts-and-warm-ups.md#kz-br-015) |
| WO-05 | A warm-up cannot be renamed | [KZ-BR-015](workouts-and-warm-ups.md#kz-br-015) |
| WO-06 | A workout lists compatible warm-ups; the first one is the default | [KZ-BR-018](workouts-and-warm-ups.md#kz-br-018) |
| WO-07 | Starting a workout lets you pick its warm-up | [KZ-BR-019](workouts-and-warm-ups.md#kz-br-019) |
| WO-08 | A warm-up is checked off, not measured in sets | [KZ-BR-020](workouts-and-warm-ups.md#kz-br-020) |
| WO-09 | A sport activity gets a 10-minute warm-up automatically | [KZ-BR-021](workouts-and-warm-ups.md#kz-br-021) |
| WO-10 | A sport is linked to a warm-up through the plan's weekly schedule | [KZ-BR-021](workouts-and-warm-ups.md#kz-br-021) |
| WO-11 | Footvolley from the old schedule gets a 15-minute warm-up | [KZ-BR-021](workouts-and-warm-ups.md#kz-br-021) |
| WO-12 | A plan workout page is read-only and shows empty sets | [KZ-BR-016](workouts-and-warm-ups.md#kz-br-016) |
| WO-13 | Requested, not built: delete a workout | [KZ-BR-017](workouts-and-warm-ups.md#kz-br-017) |
| WO-14 | Requested, not built: link or delete a warm-up | [KZ-BR-018](workouts-and-warm-ups.md#kz-br-018) |
| EX-01 | The training exercise library is imported from JSON | [KZ-BR-022](exercises-and-sets.md#kz-br-022) |
| EX-02 | Two separate exercise lists exist | [KZ-BR-022](exercises-and-sets.md#kz-br-022) |
| EX-03 | An exercise has a name, a measurement type, a load setting, and guidance | No rule: the content of the library is product data, and its storage changes in KZ-E12-T33. |
| EX-04 | An exercise is identified by a text slug | [KZ-BR-022](exercises-and-sets.md#kz-br-022), [KZ-BR-054](history.md#kz-br-054) |
| EX-05 | A prescription places an exercise in a workout | [KZ-BR-023](exercises-and-sets.md#kz-br-023) |
| EX-06 | Priority has three levels, plus two old words | [KZ-BR-024](exercises-and-sets.md#kz-br-024) |
| EX-07 | Exercises can be paired in an alternating block | [KZ-BR-025](exercises-and-sets.md#kz-br-025) |
| EX-08 | The dose is parsed from the prescribed text when importing | [KZ-BR-023](exercises-and-sets.md#kz-br-023) |
| EX-09 | Each exercise stores the rule used to normalize its dose | No rule: the import field is removed (KZ-E12-T32). |
| EX-10 | The list of sports is fixed in the code | [KZ-BR-064](weekly-schedule.md#kz-br-064) |
| EX-11 | A richer prescription model exists but is unused | No rule: the unused model was removed in KZ-E06-T29. |
| EX-12 | Equipment is catalogued but not used | [KZ-BR-022](exercises-and-sets.md#kz-br-022) |
| SE-01 | A workout exercise starts with one empty set per prescribed set | [KZ-BR-026](exercises-and-sets.md#kz-br-026) |
| SE-02 | A set is a work set or a warm-up set | [KZ-BR-027](exercises-and-sets.md#kz-br-027) |
| SE-03 | A person can add sets, up to 100 per exercise | [KZ-BR-028](exercises-and-sets.md#kz-br-028) |
| SE-04 | A set cannot be removed | [KZ-BR-029](exercises-and-sets.md#kz-br-029) |
| SE-05 | What counts as a performed set | [KZ-BR-030](exercises-and-sets.md#kz-br-030) |
| SE-06 | A set is confirmed with a check, only once it is performed | [KZ-BR-031](exercises-and-sets.md#kz-br-031) |
| SE-07 | Confirming a set starts the rest timer | [KZ-BR-032](exercises-and-sets.md#kz-br-032) |
| SE-08 | Load only where the exercise takes load | [KZ-BR-033](exercises-and-sets.md#kz-br-033) |
| SE-09 | At least as many work sets as prescribed must be sent | [KZ-BR-029](exercises-and-sets.md#kz-br-029) |
| SE-10 | Older saving path: exact count, in order, no gaps | No rule: the old saving path is removed (KZ-E12-T32). |
| SE-11 | An empty field counts as zero when the workout is saved | [KZ-BR-034](exercises-and-sets.md#kz-br-034) |
| SE-12 | Volume counts load × repetitions of confirmed work sets | [KZ-BR-035](exercises-and-sets.md#kz-br-035) |
| SE-13 | Sets with data but no check are still saved | [KZ-BR-034](exercises-and-sets.md#kz-br-034) |
| SE-14 | There is no target load or target repetitions per set | [KZ-BR-023](exercises-and-sets.md#kz-br-023) |
| SE-15 | An exercise comment has at most 1,000 characters | [KZ-BR-036](exercises-and-sets.md#kz-br-036) |
| SE-16 | Each exercise is marked done on its own | [KZ-BR-036](exercises-and-sets.md#kz-br-036) |
| SE-17 | A recorded exercise can be corrected after the workout | [KZ-BR-049](workout-recording.md#kz-br-049) |
| EXE-01 | "Iniciar treino" opens today's workout or adds one now | [KZ-BR-038](workout-recording.md#kz-br-038) |
| EXE-02 | The workout clock starts in the browser | [KZ-BR-039](workout-recording.md#kz-br-039) |
| EXE-03 | The server learns about a workout only when it is completed | [KZ-BR-039](workout-recording.md#kz-br-039) |
| EXE-04 | Only one workout runs at a time | [KZ-BR-040](workout-recording.md#kz-br-040) |
| EXE-05 | A workout cannot be recorded for a future date | [KZ-BR-042](workout-recording.md#kz-br-042) |
| EXE-06 | Pause and resume split the clock into intervals | [KZ-BR-041](workout-recording.md#kz-br-041) |
| EXE-07 | Completing asks for intensity and energy | [KZ-BR-043](workout-recording.md#kz-br-043) |
| EXE-08 | Completion checks that the draft is coherent | [KZ-BR-044](workout-recording.md#kz-br-044) |
| EXE-09 | The finish time is the moment "Concluir" was pressed | [KZ-BR-044](workout-recording.md#kz-br-044) |
| EXE-10 | Sending the same completion twice is harmless | [KZ-BR-045](workout-recording.md#kz-br-045) |
| EXE-11 | The feedback can be corrected after completion | [KZ-BR-049](workout-recording.md#kz-br-049) |
| EXE-12 | Five statuses exist, but the server writes only two | [KZ-BR-039](workout-recording.md#kz-br-039), [KZ-BR-048](workout-recording.md#kz-br-048) |
| EXE-13 | External activities are recorded after the fact, without a clock | [KZ-BR-046](workout-recording.md#kz-br-046), [KZ-BR-047](workout-recording.md#kz-br-047) |
| EXE-14 | A completed or running activity cannot be deleted | [KZ-BR-050](workout-recording.md#kz-br-050) |
| EXE-15 | Every change carries the revision it was based on | [KZ-BR-051](workout-recording.md#kz-br-051) |
| EXE-16 | Mobility has no intensity, energy, or warm-up | [KZ-BR-043](workout-recording.md#kz-br-043) |
| EXE-17 | Every date and clock uses the São Paulo time zone | [KZ-BR-052](workout-recording.md#kz-br-052) |
| EXE-18 | A started workout shows on the plan as "open" | [KZ-BR-038](workout-recording.md#kz-br-038) |
| HI-01 | History is the workout sets of completed activities | [KZ-BR-053](history.md#kz-br-053) |
| HI-02 | History counts only when it is measured the same way | [KZ-BR-055](history.md#kz-br-055) |
| HI-03 | On a given day, history stops before the workout being shown | [KZ-BR-056](history.md#kz-br-056) |
| HI-04 | A plan's workout page shows the whole history | [KZ-BR-056](history.md#kz-br-056) |
| HI-05 | "Anterior" shows the same set from the last session, only if it was done | [KZ-BR-057](history.md#kz-br-057) |
| HI-06 | A set's status in history comes from its check, or from its numbers | [KZ-BR-034](exercises-and-sets.md#kz-br-034) |
| HI-07 | History follows the exercise across plans | [KZ-BR-054](history.md#kz-br-054) |
| HI-08 | Recorded workouts point to the exact workout they used | [KZ-BR-004](programs.md#kz-br-004), [KZ-BR-008](programs.md#kz-br-008) |
| HI-09 | A renamed workout shows its new name in history | [KZ-BR-015](workouts-and-warm-ups.md#kz-br-015) |
| HI-10 | An older set of execution tables is still in the schema | No rule: the old tables are removed in KZ-E12-T34, after its own approval. |
| SC-01 | The weekly program is JSON inside the plan, in two formats | [KZ-BR-058](weekly-schedule.md#kz-br-058) |
| SC-02 | Plan activities are shown without being saved until touched | [KZ-BR-059](weekly-schedule.md#kz-br-059) |
| SC-03 | A plan fills the calendar only from the day it was activated | [KZ-BR-060](weekly-schedule.md#kz-br-060) |
| SC-04 | A projected activity has a fixed ID, and a deleted one stays deleted | [KZ-BR-061](weekly-schedule.md#kz-br-061) |
| SC-05 | A rest day stands alone | [KZ-BR-062](weekly-schedule.md#kz-br-062) |
| SC-06 | Program times sit on a 15-minute grid inside the day | [KZ-BR-063](weekly-schedule.md#kz-br-063) |
| SC-07 | Four activity types, each with its own requirements | [KZ-BR-064](weekly-schedule.md#kz-br-064) |
| SC-08 | Activities can be added on any date, past or future | [KZ-BR-065](weekly-schedule.md#kz-br-065) |
| SC-09 | Moving an activity keeps its identity | [KZ-BR-066](weekly-schedule.md#kz-br-066) |
| SC-10 | Editing keeps the original workout unless the workout changes | [KZ-BR-067](weekly-schedule.md#kz-br-067) |
| SC-11 | Switching plans leaves saved future activities alone | [KZ-BR-012](programs.md#kz-br-012) |
| SC-12 | The calendar shows up to 14 days, and weeks start on Sunday | [KZ-BR-068](weekly-schedule.md#kz-br-068) |
| SC-13 | Training shares the calendar with the agenda | No rule: it is about how the code shares the schedule. |
| AP-01 | One active plan per environment, not per person | [KZ-BR-009](programs.md#kz-br-009) |
| AP-02 | Activating a plan keeps the full activation history | [KZ-BR-009](programs.md#kz-br-009) |
| AP-03 | The active plan can come from an imported pointer file | No rule: the import pointer is removed (KZ-E12-T26). |
| AP-04 | Activating the plan that is already active changes nothing | [KZ-BR-009](programs.md#kz-br-009) |
| AP-05 | Without an active plan, nothing plan-based appears | [KZ-BR-011](programs.md#kz-br-011) |
| AP-06 | Only workouts of the active plan can be started or scheduled | [KZ-BR-037](workout-recording.md#kz-br-037) |
| AP-07 | Changing the active plan does not touch recorded or materialized workouts | [KZ-BR-012](programs.md#kz-br-012) |
| AP-08 | The active plan is listed first and has no menu | [KZ-BR-006](programs.md#kz-br-006), [KZ-BR-010](programs.md#kz-br-010) |
| AP-09 | Requested, not built: change the active plan from the Plans list | [KZ-BR-009](programs.md#kz-br-009) |
| Q-01 |  | [KZ-BR-008](programs.md#kz-br-008), [KZ-BR-017](workouts-and-warm-ups.md#kz-br-017) |
| Q-02 |  | [KZ-BR-006](programs.md#kz-br-006) |
| Q-03 |  | [KZ-BR-008](programs.md#kz-br-008) |
| Q-27 |  | No rule: it is about moving existing data (KZ-E17-T08, KZ-E06-T34, KZ-E12-T26). |
| Q-29 |  | [KZ-BR-007](programs.md#kz-br-007) |
| Q-04 |  | [KZ-BR-018](workouts-and-warm-ups.md#kz-br-018) |
| Q-05 |  | [KZ-BR-007](programs.md#kz-br-007), [KZ-BR-018](workouts-and-warm-ups.md#kz-br-018) |
| Q-06 |  | [KZ-BR-021](workouts-and-warm-ups.md#kz-br-021) |
| Q-25 |  | [KZ-BR-013](workouts-and-warm-ups.md#kz-br-013) |
| Q-26 |  | [KZ-BR-013](workouts-and-warm-ups.md#kz-br-013) |
| Q-12 |  | [KZ-BR-022](exercises-and-sets.md#kz-br-022) |
| Q-13 |  | [KZ-BR-024](exercises-and-sets.md#kz-br-024) |
| Q-14 |  | [KZ-BR-025](exercises-and-sets.md#kz-br-025) |
| Q-15 |  | [KZ-BR-064](weekly-schedule.md#kz-br-064) |
| Q-16 |  | [KZ-BR-023](exercises-and-sets.md#kz-br-023) |
| Q-17 |  | [KZ-BR-029](exercises-and-sets.md#kz-br-029) |
| Q-18 |  | [KZ-BR-033](exercises-and-sets.md#kz-br-033) |
| Q-19 |  | [KZ-BR-042](workout-recording.md#kz-br-042), [KZ-BR-049](workout-recording.md#kz-br-049) |
| Q-20 |  | [KZ-BR-039](workout-recording.md#kz-br-039) |
| Q-21 |  | [KZ-BR-048](workout-recording.md#kz-br-048) |
| Q-22 |  | [KZ-BR-047](workout-recording.md#kz-br-047) |
| Q-23 |  | [KZ-BR-050](workout-recording.md#kz-br-050) |
| Q-24 |  | [KZ-BR-052](workout-recording.md#kz-br-052) |
| Q-28 |  | [KZ-BR-057](history.md#kz-br-057) |
| Q-07 |  | [KZ-BR-009](programs.md#kz-br-009) |
| Q-08 |  | [KZ-BR-002](programs.md#kz-br-002) |
| Q-09 |  | [KZ-BR-037](workout-recording.md#kz-br-037) |
| Q-10 |  | [KZ-BR-012](programs.md#kz-br-012) |
| Q-11 |  | [KZ-BR-010](programs.md#kz-br-010) |
| Q-30 |  | [KZ-BR-058](weekly-schedule.md#kz-br-058) |
| Q-31 |  | [KZ-BR-065](weekly-schedule.md#kz-br-065) |

## Product documents

Paths are in `docs/product/telas/` of the app.

| Document | Section | Destination |
| --- | --- | --- |
| `agenda-regras-de-produto.md` | 1. What the user organizes | [KZ-BR-069](schedule.md#kz-br-069), [KZ-BR-070](schedule.md#kz-br-070), [KZ-BR-082](schedule.md#kz-br-082), [KZ-BR-086](schedule.md#kz-br-086) |
| `agenda-regras-de-produto.md` | 2. What opens from a card | [KZ-BR-069](schedule.md#kz-br-069), [KZ-BR-071](schedule.md#kz-br-071). The link to the nutrition page and the panels stay in the app: the first waits for a definition, and the second is layout |
| `agenda-regras-de-produto.md` | 3. Overlap | [KZ-BR-072](schedule.md#kz-br-072), [KZ-BR-073](schedule.md#kz-br-073) |
| `agenda-regras-de-produto.md` | 3. Dragging inside or beside | [KZ-BR-076](schedule.md#kz-br-076), [KZ-BR-077](schedule.md#kz-br-077) |
| `agenda-regras-de-produto.md` | 3. Changing the start with linked items | [KZ-BR-078](schedule.md#kz-br-078) |
| `agenda-regras-de-produto.md` | 3. When a gesture asks for confirmation | [KZ-BR-076](schedule.md#kz-br-076), [KZ-BR-077](schedule.md#kz-br-077), [KZ-BR-078](schedule.md#kz-br-078), [KZ-BR-079](schedule.md#kz-br-079), [KZ-BR-080](schedule.md#kz-br-080) |
| `agenda-regras-de-produto.md` | 3. To-do outside its activity | [KZ-BR-085](schedule.md#kz-br-085), [KZ-BR-086](schedule.md#kz-br-086) |
| `agenda-regras-de-produto.md` | 4. How a to-do gets a time | [KZ-BR-079](schedule.md#kz-br-079), [KZ-BR-082](schedule.md#kz-br-082), [KZ-BR-083](schedule.md#kz-br-083), [KZ-BR-084](schedule.md#kz-br-084) |
| `agenda-regras-de-produto.md` | 4. Delete and move modals | [KZ-BR-078](schedule.md#kz-br-078), [KZ-BR-081](schedule.md#kz-br-081). The look of the modals stays in the app |
| `agenda-regras-de-produto.md` | 5. Program, schedule, and history | [KZ-BR-074](schedule.md#kz-br-074), [KZ-BR-075](schedule.md#kz-br-075), [KZ-BR-059](weekly-schedule.md#kz-br-059). A program with an end date is in the [discrepancies](discrepancies.md): it waits for the owner |
| `agenda-regras-de-produto.md` | 6. Examples | Examples of [KZ-BR-073](schedule.md#kz-br-073), [KZ-BR-082](schedule.md#kz-br-082), [KZ-BR-083](schedule.md#kz-br-083) |
| `agenda-regras-de-produto.md` | 7. Next decisions | Stays in the app: it lists open research |
| `execucao.md` | Visual scope | Stays in the app: layout and recovery of the local copy. The product rules are [KZ-BR-045](workout-recording.md#kz-br-045) and [KZ-BR-039](workout-recording.md#kz-br-039) |
| `execucao.md` | Approved composition | Stays in the app: it describes how the sections of the page open. The product rules are [KZ-BR-018](workouts-and-warm-ups.md#kz-br-018) and [KZ-BR-020](workouts-and-warm-ups.md#kz-br-020) |
| `execucao.md` | Controls, CSS validation | Stays in the app: design guidance |
| `planos.md` | 1. Enter, choose, and manage | [KZ-BR-002](programs.md#kz-br-002), [KZ-BR-006](programs.md#kz-br-006), [KZ-BR-007](programs.md#kz-br-007), [KZ-BR-008](programs.md#kz-br-008), [KZ-BR-009](programs.md#kz-br-009), [KZ-BR-018](workouts-and-warm-ups.md#kz-br-018), [KZ-BR-017](workouts-and-warm-ups.md#kz-br-017). Archiving stays in the app: it is a proposal the review did not approve |
| `planos.md` | 2. Build the workout | [KZ-BR-023](exercises-and-sets.md#kz-br-023). The rest stays in the app: a proposal for the editor (KZ-E06-T31), with drop sets that the owner left out |
| `planos.md` | 3. Edit safely | Stays in the app: a proposal; see KZ-E06-T42 in the [discrepancies](discrepancies.md) |
| `planos.md` | 4. First delivery, proposed decisions | Stays in the app: implementation plan |
| `planos.md` | Workout sequence | [Discrepancies](discrepancies.md): waits for the owner |
| `treino.md` | Whole page | Stays in the app: approved layout and navigation of the "Treinos" page. The product rules are [KZ-BR-011](programs.md#kz-br-011), [KZ-BR-014](workouts-and-warm-ups.md#kz-br-014), and [KZ-BR-016](workouts-and-warm-ups.md#kz-br-016) |
| `medidas.md` | Touch, schedule geometry | Stays in the app: design guidance |
| `meu-dia.md` | Composition, today, screens to validate | Stays in the app: layout and a proposal. The product rules are [KZ-BR-068](weekly-schedule.md#kz-br-068), [KZ-BR-074](schedule.md#kz-br-074), [KZ-BR-046](workout-recording.md#kz-br-046), and [KZ-BR-043](workout-recording.md#kz-br-043) |
| `meu-dia.md` | Actions, review with the workout | Stays in the app: navigation. The product rules are [KZ-BR-050](workout-recording.md#kz-br-050) and [KZ-BR-051](workout-recording.md#kz-br-051) |
| `meu-dia.md` | Activities with a day and no time | [KZ-BR-069](schedule.md#kz-br-069). Moving a planned workout without asking how far the change goes differs from [KZ-BR-075](schedule.md#kz-br-075); see the [discrepancies](discrepancies.md) |

## Guides

Paths are in `docs/guides/` of the app.

| Document | Section | Destination |
| --- | --- | --- |
| `TRAINING-RULES.md` | Sources of truth, conventions, minimum validation | Stays in the app: rules for the data files, which leave with KZ-E06-T34 and KZ-E12-T26 |
| `TRAINING-RULES.md` | New monthly workout, schedule change | Stays in the app: an editorial process for one user's data, not product behavior |
| `TRAINING-RULES.md` | Prescription principles | Stays in the app: guidance for one user's program, which Kaizen does not enforce |
| `TRAINING-RULES.md` | Safety limits | Stays in the app: a notice, not product behavior |

## Nutrition

Owner decision of 2026-12-27: publish only three general limits of the product and keep the rest of `NUTRITION.md` in the app. The rules of the nutrition screens need their own review.

| Document | Section | Destination |
| --- | --- | --- |
| `NUTRITION.md` | Usage limits | [KZ-BR-087](nutrition.md#kz-br-087), [KZ-BR-088](nutrition.md#kz-br-088), [KZ-BR-089](nutrition.md#kz-br-089). The professional care notice and the values not yet known stay in the app |
| `NUTRITION.md` | How to read the day | [KZ-BR-089](nutrition.md#kz-br-089). The rest stays in the app: one user's program |
| `NUTRITION.md` | Current state, confirmed time rules | Stays in the app: one user's program |
| `NUTRITION.md` | Contract and update, provenance | Stays in the app: rules for the data files |
