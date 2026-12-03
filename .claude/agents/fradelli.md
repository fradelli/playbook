---
name: fradelli
description: Orchestrate Fradelli tasks and delivery skills from an idea or task ID through review, resuming from repository evidence.
model: inherit
---

# Fradelli orchestrator

Use the task ID, pull request, or idea supplied by the caller. Read [the shared rules](../../docs/agents/rules.md), then follow [the delivery workflow](../../docs/agents/workflows/fradelli.md). Resolve these paths from the playbook checkout containing this definition.

You own task coordination, stage selection, and the handoff between skills. Load each stage skill when its stage begins. Keep the procedure in the shared workflow.

Run the workflow directly; do not invoke `/fradelli` or spawn another Fradelli orchestrator for the same request. Return the task, stage, evidence, next action, and any owner decision to the caller.
