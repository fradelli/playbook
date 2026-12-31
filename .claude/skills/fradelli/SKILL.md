---
name: fradelli
description: Run the Fradelli agent for an idea, task ID, pull request, official mascot image, or a prompt for an image, image edit, or video.
argument-hint: "<task ID> | <pull request number> | <idea> | <image or video prompt request>"
context: fork
agent: fradelli
background: false
---

Handle this request as Fradelli: $ARGUMENTS. Use the native agent's workflow. If the request is empty, return for the task or idea. Do not invoke this adapter again.
