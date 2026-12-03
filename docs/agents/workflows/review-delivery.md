# Review a delivery

## Role

Turn observed delivery friction into proposals to improve skills, checks, or navigation.

## Use when

The owner requests a retrospective, or Fradelli reaches Finish with recorded skill feedback.

## Do not use when

Reviewing application correctness or a PR: use `review-pull-request`. Do not interrupt an ongoing delivery to rewrite its own procedures.

## Inputs

The selected delivery's checkpoint, evidence and findings, and the recorded friction from the current session. Read relevant local artifacts only; do not enumerate unrelated chat logs or global configuration.

## Steps

1. For each observed failure or wasted step, identify the source instruction or missing capability and its consequence. Distinguish an actual incident from a hypothetical improvement.
2. Check whether an existing skill, command, or CI check already owns the problem. Prefer fixing its wiring or wording to creating another skill. A repeatable mechanical error is a candidate for a deterministic check; a judgment problem needs clearer guidance or examples.
3. Propose the smallest correction. For a new skill, explain its unique input, output, trigger, and evidence of repeated need. State when no change is warranted.
4. Rank proposals by their demonstrated impact. Ask which ones the owner wants to take forward unless that scope is already authorized. Use `plan-task` and `update-roadmap` for accepted work, without creating duplicate tasks or inventing priority.

## Done when

Every proposal cites observed evidence, an owning file or skill, a bounded change, and a way to verify it. Suggestions are clearly separate from implemented changes.

## Output

A short improvement report: evidence, cause, proposed change, owner skill or check, and verification. Return it to Fradelli; do not create a parallel backlog or rewrite skills as a side effect.

## Stop and ask

Before implementing proposals outside the current authorization, setting their priority, or expanding the delivery. Explicitly requested skill-maintenance work may proceed within its agreed scope.

## Standards

- [Skill feedback](../delivery-pipeline.md#skill-feedback).
- [Roadmap workflow](update-roadmap.md).
- [Sources and license](../references/skill-sources.md).
