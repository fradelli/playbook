---
name: update-roadmap
description: Update Fradelli playbook task plans, status, checkpoints, dependencies, and daily status commits using its canonical roadmap workflow.
disable-model-invocation: true
argument-hint: "<ID> <what changed> | status commit"
---

# Update the roadmap

Use `$ARGUMENTS` as the requested change.

Read [the shared rules](../../../docs/agents/rules.md), then follow [the roadmap workflow](../../../docs/agents/workflows/update-roadmap.md). Resolve repository paths from this playbook checkout, not from a sibling product repository.

Keep the workflow in that shared document; this file contains only the agent entry point.
