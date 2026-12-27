# 09 · Open questions

Questions that neither the code nor the three decisions answer. Each one says where it comes from, the options I see, and which one I lean toward and why. The answer is yours.

Decisions: **D1** each person builds their own training · **D2** the database is the only source, no JSON · **D3** no plan versions. See [README.md](README.md).

---

## Plans

### Q-01

**What happens to history when a plan, workout, or warm-up is deleted?**

- **From:** PL-04, PL-13, WO-13, HI-08.
- **Why it is open:** You decided that deleting keeps history. The question is how history shows something that no longer exists. Today the database forbids the deletion because history points to the deleted rows.
- **Options:**
  - **Archive.** A deleted item disappears from lists and menus but stays in the database for history. History keeps showing its name, sets, and dose. Nothing is lost, and the change is small.
  - **Snapshot.** When a workout is recorded, history copies the name and dose it needs. Deleting then removes the plan for real. It is cleaner, but every past record needs migrating, and renaming (HI-09) would no longer reach old records.
- **I lean toward:** Archive. It keeps "renamed workouts show everywhere" working, and it matches the T29 rule that an earlier composition stays hidden while a record uses it.
- **Owner answer:** Archive. A deleted plan is hidden, and its rows stay for history. Delivered in KZ-E06-T32.

### Q-02

**In what order should the Plans list show plans after the active one?**

- **From:** PL-06.
- **Options:**
  - last changed first;
  - created first;
  - alphabetical;
  - an order the person sets by dragging.
- **I lean toward:** Last changed first. It needs nothing new on screen.
- **Owner answer:** Last changed first, after the active plan. Approved 2026-12-27.

### Q-03

**Can the active plan be deleted, and what happens if it is?**

- **From:** PL-13, AP-01.
- **Options:**
  - Forbid it: activate another plan first.
  - Allow it, and leave no active plan, so the schedule loses its plan activities.
  - Allow it, and activate another plan automatically.
- **I lean toward:** Allow it with a confirmation that says the schedule will be empty, only if [Q-11](#q-11) allows "no active plan". Otherwise forbid it.
- **Owner answer:** Forbid it: another plan must be made active, or the plan deactivated ([Q-11](#q-11)), first. Decided 2026-12-25; delivered in KZ-E06-T32.

### Q-27

**What happens to the data already in the database?**

- **From:** PL-02, HI-06, HI-10.
- **Why it is open:** Under D1 nothing is seeded. But your own plans, recorded workouts, and earlier execution tables exist today, in development and possibly in production.
- **Options:**
  - Turn your current plans and records into rows owned by your workspace, then remove the import machinery.
  - Archive everything in the personal vault and start empty.
- **I lean toward:** Convert your own data into your workspace, so your history and "Anterior" survive, and archive the JSON files and the old execution tables in the vault.
- **Owner answer:** Convert the owner's plans and records into the owner's workspace. The migrations exist (KZ-E17-T08); whether they ran on the owner's database was not checked. The JSON files go with KZ-E06-T34 and KZ-E12-T26.

### Q-29

**Can a person duplicate a plan?**

- **From:** PL-05 and D3.
- **Why it is open:** Without versions, editing a plan changes it for good. A person who wants to keep the old plan and try a variation has no way to do it.
- **Options:**
  - Add "Duplicar plano" to the "⋯" menu.
  - Do nothing; the person builds the new plan by hand.
- **I lean toward:** "Duplicar plano". It replaces what versions gave, on the person's request only.
- **Owner answer:** Yes, "Duplicar programa" in the "⋯" menu. Approved 2026-12-27.

## Workouts and warm-ups

### Q-04

**How does a warm-up link to workouts?**

- **From:** WO-06, WO-14.
- **Options:**
  - One linked warm-up per workout; a warm-up can serve several workouts.
  - Several warm-ups per workout, with one marked as default.
- **Also decide:** when a linked warm-up is deleted, its workouts simply have no warm-up. Is that right?
- **I lean toward:** One per workout, which is what "Vincular ao treino" suggests. Deleting it unlinks it.
- **Owner answer:** A workout can have several linked warm-ups, and the first is the suggested one. Deleting a warm-up unlinks it. Approved 2026-12-27; matches KZ-E06-T32.

### Q-05

**Does a warm-up belong to a plan or to the person?**

- **From:** WO-07.
- **Why it is open:** Today a warm-up is a session inside a plan. A person who builds a "pre-futevôlei" warm-up might want it in every plan.
- **Options:**
  - Warm-ups stay inside a plan.
  - Warm-ups become a personal list shared by every plan.
- **I lean toward:** Inside the plan for now; it is the smaller change. Duplicating a plan (Q-29) copies its warm-ups.
- **Owner answer:** Warm-ups stay inside a plan. Approved 2026-12-27.

### Q-06

**Keep the automatic 10-minute warm-up before sport activities?**

- **From:** WO-09.
- **Options:**
  - Keep it.
  - Make it optional on the add form.
  - Drop it and rely on linked warm-ups (WO-10).
- **I lean toward:** Drop it once a sport can have a linked warm-up.
- **Owner answer:** Drop it. The person chooses the warm-up. Approved 2026-12-27.

### Q-25

**Keep a workout's "short duration" and "intensity" fields?**

- **From:** WO-02.
- **Why it is open:** Both come from the JSON. No screen shows the short duration, and the intensity is free text.
- **I lean toward:** Remove both until there is a feature that uses them.
- **Owner answer:** Remove the short duration. Keep the intensity, which the activity card shows. Approved 2026-12-27.

### Q-26

**Is "mobility" a kind of session?**

- **From:** WO-01.
- **Why it is open:** The database allows a mobility session role, but nothing uses it. Mobility exists only as an activity type on the calendar.
- **I lean toward:** Remove the role.
- **Owner answer:** No. Remove the role. Approved 2026-12-27.

## Exercises and catalog

### Q-12

**Which exercise library survives, and who can add exercises?**

- **From:** EX-01, EX-02, EX-12.
- **Options for the library:**
  - The training list of 98, which history uses today.
  - The catalog of 1,387, which is richer but unused.
  - A merge.
- **Options for who adds exercises:**
  - A shared library only the app's maintainers change.
  - Each person can also add private exercises.
- **Also decide:** whether equipment stays in scope.
- **I lean toward:** Merge into one shared library, keeping the 98 IDs so history still matches. Let a person add private exercises later, not now. Leave equipment out.
- **Owner answer:** The library and the catalog stay shared, loaded from repository files, and no account changes them (decided 2026-12-21). The first editor uses the library of 64 exercises; using the full catalog is a later task (decided 2026-12-15).

### Q-13

**Keep exercise priority (levels 1–3)?**

- **From:** EX-06.
- **Why it is open:** It comes from the original plan. A person building their own workout may not need it.
- **I lean toward:** Keep it as an optional field, without the old-word mapping.
- **Owner answer:** Keep it as an optional field, without the old-word mapping. Approved 2026-12-27.

### Q-14

**Can a block hold more than two exercises?**

- **From:** EX-07.
- **Why it is open:** Today a block holds at most two positions (A and B). Tri-sets and circuits need more.
- **I lean toward:** Allow any number of positions. The database check and the "A/B" label would change.
- **Owner answer:** Yes, a block can hold more than two exercises. Approved 2026-12-27.

### Q-15

**Is the list of sports fixed, and are "sport practice" and "specific training" both needed?**

- **From:** EX-10, SC-07.
- **I lean toward:** Keep the fixed list for now. Ask whether the two types differ for you. If not, merge them.
- **Owner answer:** Keep the fixed list and both types. "Treino específico" was kept by decision of 2026-10-26 (KZ-E06-T20).

### Q-16

**How detailed is a prescription a person writes?**

- **From:** EX-08, EX-11, SE-14.
- **Options:**
  - **Simple:** sets, a repetition or time range, rest, and notes. This is close to today's model, with the text derived from the fields.
  - **Detailed:** each set has its own target and load, with warm-up and drop sets. This is the unused `workout-plans` model.
- **Also decide:** what happens to the unused model if you pick "Simple": delete it.
- **I lean toward:** Simple first. It covers what the app shows today. Delete the unused model, and bring the detailed one back as its own task when someone needs it.
- **Owner answer:** Per set: type, dose, target load, and rest. Delivered as data in KZ-E06-T29, which also deleted the unused model. Drop sets are not included.

## Sets and loads

### Q-17

**Can a set be removed during a workout?**

- **From:** SE-04, SE-09.
- **Options:**
  - Only sets the person added.
  - Any set, including prescribed ones.
  - None, as today.
- **I lean toward:** Only added sets. A prescribed set that was not done stays as "not done", which keeps history honest.
- **Owner answer:** Only sets the person added. Approved 2026-12-27.

### Q-18

**Are loads always in kilograms?**

- **From:** SE-08.
- **Why it is open:** The exercise has a load unit, but the column and the volume total assume kg.
- **Options:**
  - Kilograms only, and drop the unit field.
  - Let each person choose kg or lb.
- **I lean toward:** Kilograms only for now.
- **Owner answer:** Kilograms only. Approved 2026-12-27.

### Q-19

**How far back can a workout be recorded or corrected?**

- **From:** EXE-05, SE-17.
- **Why it is open:** Today there is no limit: a workout from last year can be corrected.
- **I lean toward:** No limit. It is the person's own data, and the revision check already prevents overwrites.
- **Owner answer:** No limit. Past dates were opened in KZ-E06-T27 (decided 2026-12-03 and 2026-12-04).

## Execution

### Q-20

**Should a running workout be saved on the server as it happens?**

- **From:** EXE-02, EXE-03, EXE-04.
- **Why it is open:** Today the running workout exists only in one browser.
- **Options:**
  - Keep it browser-only.
  - Save each start, pause, and set on the server, keeping the local copy for offline use.
- **I lean toward:** Save on the server. With accounts, a person may start on the phone and look on the computer. A lost browser should not lose a workout.
- **Owner answer:** The server records the start, pause, resume, and finish. Typed sets stay on the device until the workout is completed, as already approved for set recording. Accepted cost: losing the device mid-workout loses the sets. Approved 2026-12-27.

### Q-21

**Should a person be able to skip a planned workout?**

- **From:** EXE-12.
- **Why it is open:** The "skipped" status exists, but nothing sets it. Today an unwanted planned workout can only be deleted.
- **Options:**
  - Add "Pular treino", which keeps a trace in history.
  - Remove the status.
- **I lean toward:** Add it only if you want adherence numbers later; otherwise remove it.
- **Owner answer:** No. Remove the status. Approved 2026-12-27.

### Q-22

**Can a structured workout done without the app be logged afterward?**

- **From:** EXE-13.
- **Why it is open:** Sports can be recorded after the fact. A gym workout must run the clock.
- **Options:**
  - Allow entering sets and times afterward.
  - Keep the clock required.
- **I lean toward:** Allow it, with times typed in, so a forgotten phone does not leave a hole in history.
- **Owner answer:** Yes, with times and sets typed in. Approved 2026-12-27.

### Q-23

**Can a completed workout be deleted?**

- **From:** EXE-14.
- **Why it is open:** Today it cannot. A workout recorded by mistake stays forever.
- **I lean toward:** Allow it with a confirmation. It hides the activity, as other deletions do, and it leaves "Anterior" and history.
- **Owner answer:** Yes, with a confirmation. The workout is hidden and leaves "Anterior" and history. Approved 2026-12-27.

### Q-24

**Does each person have their own time zone?**

- **From:** EXE-17.
- **I lean toward:** Yes, a setting per person, defaulting to America/Sao_Paulo, read in one place.
- **Owner answer:** Yes, a setting per person that defaults to America/Sao_Paulo. Approved 2026-12-27.

## History and "Anterior"

### Q-28

**When the last session has no done set N, should "Anterior" look further back?**

- **From:** HI-05.
- **Options:**
  - Show nothing, as today.
  - Show set N from the most recent session where it was done, with that session's date.
- **I lean toward:** Look further back. A skipped set last week should not hide the reference from the week before.
- **Owner answer:** Look further back and show that session's date. Approved 2026-12-27. This settles the point left pending in the set history plan of 2026-10-29.

## Active plan and schedule

### Q-07

**Keep the full log of plan activations?**

- **From:** AP-02.
- **Options:**
  - Keep only the current plan and its activation date.
  - Keep the log, to answer "which plan was active in March".
- **I lean toward:** Only the current plan and date. History already records which workout was done.
- **Owner answer:** Keep the log, as the current code does. Approved 2026-12-27.

### Q-08

**What does a new person see before creating any plan?**

- **From:** AP-05 and D1.
- **Options:**
  - An empty state with "Criar plano".
  - Starter templates to copy.
- **Note:** under D1, templates would be shared data and would need their own decision.
- **I lean toward:** An empty state with "Criar plano". Templates can come later.
- **Owner answer:** An empty state with "Criar programa". A new account starts without plans (decided 2026-12-14). The button is part of KZ-E06-T31.

### Q-09

**Can a person start a workout from a plan that is not active?**

- **From:** AP-06.
- **I lean toward:** Not now. It keeps one plan driving the schedule and the start button. Revisit if someone asks.
- **Owner answer:** No. Only workouts of the active plan can be started. Approved 2026-12-27.

### Q-10

**After switching the active plan, what happens to future activities already saved?**

- **From:** AP-07, SC-11.
- **Options:**
  - Leave them as they are, as today.
  - Replace untouched ones with the new plan's.
  - Ask the person at activation.
- **I lean toward:** Replace the saved future activities that were never started or edited by hand, and leave the rest. That is the scope of KZ-E06-T13.
- **Owner answer:** Replace saved future activities that were never started or edited by hand, and leave the rest. Approved 2026-12-27; scope of KZ-E06-T13.

### Q-11

**Can a person have no active plan by choice?**

- **From:** AP-09, Q-03.
- **I lean toward:** Yes, through "Desativar" in the "⋯" menu. A person between programs should not be forced to keep one.
- **Owner answer:** Yes, through "Desativar" in the "⋯" menu. Approved 2026-12-27.

### Q-30

**Does the weekly program belong to the plan or to the person?**

- **From:** SC-01.
- **Options:**
  - **In the plan, as today:** activating a plan brings its week.
  - **In the person's settings:** the week names which workout goes on which day, independent of the plan.
- **I lean toward:** In the plan. A plan like "A/B/C three times a week" includes its rhythm.
- **Owner answer:** In the plan, as the approved schedule rules of 2026-11-16 say. Editing it is KZ-E06-T35.

### Q-31

**Should adding activities far in the future be limited?**

- **From:** SC-08.
- **Why it is open:** Today it is unlimited, and the unused 4-day limit suggests someone once wanted a limit.
- **I lean toward:** No limit, and remove the unused one.
- **Owner answer:** No limit. Remove the unused one. Approved 2026-12-27.
