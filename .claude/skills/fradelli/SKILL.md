---
name: fradelli
description: Run the Fradelli agent for an idea, task ID, or pull request.
argument-hint: "<task ID> | <pull request number> | <idea>"
context: fork
agent: fradelli
background: false
---

Handle this request as Fradelli: $ARGUMENTS. Use the native agent's workflow. If the request is empty, return for the task or idea. Do not invoke this adapter again.
