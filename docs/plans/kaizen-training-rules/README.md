# Kaizen training rules review

Review of every training business rule in Kaizen, written on 2026-12-14 from the code on branch `claude/KZ-E06-T30-redesign-plans-list` (PR fradelli/nextjs-kaizen-app#120). Nothing in the code was changed for this review.

Paths are relative to the Kaizen repository (`nextjs-kaizen-app`). A line number points at the start of the function or statement that holds the rule.

## Status

- **Approved by the owner on 2026-12-27**, as a whole: the recommendations presented that day for the questions still open, the items to confirm, and the remaining rule suggestions that were still valid.
- **Compared with** `fradelli/nextjs-kaizen-app`, branch `developer`, at `4ce2bf1`. Code and documents were read; the app was not run.
- **The "Owner decision" and "Owner answer" fields are the current record.** "What it says", "Where", "Suggestion", and the findings below describe the code of 2026-12-14 and may be outdated. Where a field differs from its suggestion, the field wins.
- "Delivered" means the code already does it. The remaining changes are planned in KZ-E06-T40 to KZ-E06-T48, KZ-E12-T32 to KZ-E12-T34, and the tasks named in each field. The [roadmap](../../../projects/kaizen/README.md) holds their status.
- The interface now says "Programa" (KZ-E12-T31); these files still say "plan".

## The three decisions behind every suggestion

- **D1. Each person builds their own training.** Google sign-in is coming and each person will have an account. No plan, workout, or exercise is seeded or imported for them. Nothing that belongs to one person is versioned.
- **D2. The database is the only source.** Nothing is controlled by JSON. JSON data that is still needed is archived in the personal vault for now.
- **D3. No plan versions.** When a plan changes, the old version is not kept. The only exception, recorded in KZ-E06-T29: an earlier composition stays, hidden, while a recorded workout still uses it.

Owner choices already made, which the suggestions respect:

- A renamed workout shows its new name everywhere, history included (2026-12-14).
- Deleting a plan, workout, or warm-up keeps the recorded history (KZ-E06-T29).
- The "⋯" card menu (delete a workout, link or delete a warm-up, delete or activate a plan) was requested on 2026-12-14 and delivered in KZ-E06-T32.

## Files

| File | Area | Rule IDs |
| --- | --- | --- |
| [01-plans.md](01-plans.md) | Plans | PL-01 to PL-13 |
| [02-workouts-and-warm-ups.md](02-workouts-and-warm-ups.md) | Workouts and warm-ups | WO-01 to WO-14 |
| [03-exercises-and-catalog.md](03-exercises-and-catalog.md) | Exercises and catalog | EX-01 to EX-12 |
| [04-sets-and-loads.md](04-sets-and-loads.md) | Sets and loads | SE-01 to SE-17 |
| [05-execution.md](05-execution.md) | Execution: start, pause, complete | EXE-01 to EXE-18 |
| [06-history-and-previous.md](06-history-and-previous.md) | History and the "Anterior" column | HI-01 to HI-10 |
| [07-schedule-and-weekly-programming.md](07-schedule-and-weekly-programming.md) | Schedule and weekly programming | SC-01 to SC-13 |
| [08-active-plan.md](08-active-plan.md) | Active plan | AP-01 to AP-09 |
| [09-open-questions.md](09-open-questions.md) | Open questions: neither the code nor the decisions answer them | Q-01 to Q-31 |

## How to fill it in

Each rule has the same five parts:

- **What it says:** the rule in plain words.
- **Where:** the file and line that enforce it. "UI only" means the server does not check it.
- **Suggestion:** Keep, Change, or Remove, and the reason in light of D1, D2, and D3.
- **Owner decision:** Keep, Change, or Remove, plus any note.

Rules marked **Requested, not built** describe behavior you asked for that the code does not have yet. They are listed so the review covers the target, not only today's code.

## Findings that cut across areas (2026-12-14)

These are the facts that most affect the cleanup. Each one is detailed in its area file.

1. **Plans belong to nobody.** A plan has no owner column. Every workspace sees every plan; only plan and workout names are per workspace (PL-01).
2. **The active plan is global.** One active plan per environment (local, preview, staging, production), not per person. With two accounts, one person's "Tornar ativo" would change the other's plan (AP-01).
3. **Plans cannot be created, edited, or deleted in the app.** Database triggers reject any change or deletion of plans, workouts, exercises, and prescriptions. The only way in is the JSON import (PL-02, PL-03, PL-04).
4. **The weekly schedule is JSON inside the plan**, in two formats. The older one is built around a weekend footvolley game (SC-01).
5. **Two exercise lists exist.** Training uses 98 exercises imported from `data/exercises.json`. A separate catalog of 1,387 exercises and 179 pieces of equipment is used only by a seed script (EX-02).
6. **A started workout lives only in the browser** until "Concluir". The server never records "in progress" or "paused". A closed browser or a second device loses the running workout (EXE-03, EXE-12).
7. **The workspace is fixed.** Every Server Action uses `resolveFixedWorkspace`, so the app serves one person today (PL-12).
8. **The time zone is fixed** to America/Sao_Paulo for every date and clock rule (EXE-17).
9. **Built for later, never used:** the `workout-plans.prisma` models and `validatePrescribedSets` describe a richer prescription (warm-up, work, and drop sets with stages) that no screen uses (EX-11, SE-14).
