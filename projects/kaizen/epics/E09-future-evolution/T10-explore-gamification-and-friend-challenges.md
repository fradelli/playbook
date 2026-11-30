---
id: KZ-E09-T10
epic: KZ-E09
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E08-T05]
---

# Explore gamification and friend challenges

## Objective

Define a future gamification proposal that helps users complete meaningful goals, sustain habits, and resume progress across productivity, study, training, and nutrition.

## Context

The owner requests a low-priority idea backlog on 2026-11-30, following the discussion of personal streaks, unlockable badges, and challenges with friends.
The supplied research, titled "KAIZEN — Pesquisa e proposta de desafios entre amigos", proposes a four-week consistency challenge with personal goals and weekly scoring.
The mechanics below are candidates for evaluation, with scope and thresholds to be decided when this task is prioritized.

## Inputs

- `docs/product/P0.md`: product rules and personal-use scope.
- `docs/architecture/TARGET-ARCHITECTURE.md`: execution records, ownership, and data boundaries.
- `fradelli/playbook: projects/kaizen/epics/E09-future-evolution/README.md`: future-work entry criteria.
- `fradelli/playbook: projects/kaizen/epics/E06-training-execution/README.md`: training execution context.
- `fradelli/playbook: projects/kaizen/epics/E07-nutrition-execution/README.md`: nutrition execution context.

## Deliverables

- A product proposal with a decision and rationale for each candidate mechanic.
- Example journeys for personal progress, interruption, return, and participation with friends.
- A proposed first release and a small pilot with observable success criteria.

## Subtasks

- [ ] Evaluate explicit personal goals with daily, fixed-day, and flexible weekly frequencies.
- [ ] Define streak units, rest days, partial progress, personal records, accumulated achievements, pauses, and return after interruption.
- [ ] Evaluate badges for the first completion, sustained consistency, returning after a break, and accumulated practice days; decide thresholds and repeatability.
- [ ] Evaluate progress bars, the next attainable badge, and optional completion celebrations.
- [ ] Compare private friend competitions and cooperative challenges across different goal categories, including a four-week pilot with 4–8 participants.
- [ ] Evaluate proportional weekly scoring capped at 100%, one qualifying contribution per day, shared ranks for ties, and collective weekly stars.
- [ ] Define manual confirmations, reuse of execution records, duplicate prevention, late entries, corrections, and prospective goal changes.
- [ ] Assess consent, shared summaries, identity, and access requirements for social participation.
- [ ] Assess alternatives such as XP and global streaks against meaningful completion, task fragmentation, repeated check-ins, pressure, and ease of returning.

## Validation

- Walk through a daily study goal and a flexible three-day weekly training goal, including rest, a missed period, a late entry, and a return.
- Simulate two participants with different weekly targets and repeated same-day entries; explain every score and tie.
- Inspect every reward rule for its qualifying realization and its behavior after a correction.
- Review pilot outcomes through completed commitments, participation after interruption, perceived fairness, and willingness to repeat.

## Acceptance criteria

- [ ] Each candidate mechanic has an explicit adopt, defer, or reject decision with a reason.
- [ ] Streak and badge rules specify qualifying records, frequency, rest, interruptions, corrections, and retained achievements.
- [ ] Social examples specify score calculation, ties, visibility, and goal changes across categories.
- [ ] The proposal identifies a first release and a pilot with observable success and abandonment criteria.
- [ ] Any implementation follow-ups have explicit scope and dependencies after the product decision.

## Result

Future idea captured. Product evaluation is pending prioritization.
