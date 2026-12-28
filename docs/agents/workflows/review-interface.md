# Review an interface

## Role

Find the visual, text, and accessibility problems of a screen, and report each one with evidence.

## Use when

The owner asks to review a screen, its texts, or its accessibility, or interface code is ready and needs a check before its pull request.

## Do not use when

The request is to correct the problems (`implement-change`), to find components before writing code (`reuse-components`), or to judge a whole pull request (`review-pull-request`, which calls this skill for its experience lens).

## Inputs

The screens or files to review, or the base branch of a change. The style guide and the component pattern table of the target repository, its installed design system version, and its messages. The address of the running screen, when there is one, with fictitious data.

## Steps

1. Set the scope: one flow, up to three screens, or the diff of one change. Name the routes, the files, and the states to see: with data, empty, loading, error, and offline. For a larger request, propose an order and start with the first screen. Done when each screen has its files and states listed.
2. From the playbook root, run `node scripts/interface-check.mjs --repo <repository root> [--base <ref>] [path ...]` before opening the files. Each line is a candidate, not a finding: read the cited code, then keep it or discard it with a reason. A value that the platform requires as a literal, such as the browser theme color, is a valid reason. The check reads text, not types: it does not follow class names across variables, so an empty result does not prove that a rule holds. Exit code 2 means that nothing was checked. Done when every candidate has a decision.
3. Run the same command with `--texts` and read the texts as the person who uses the screen. Look for a text that repeats what is beside it, an error that does not say what to do next, a button that does not name its action, two words for the same thing, a difference in meaning between languages, and a missing message. A line with `key not resolved` needs the code: find each text it can show. Done when each screen text was read, and each unresolved line was opened.
4. Read up to six files of the scope, the screens first. Check the main action, the order of the information, the states of step 1, and the use of design system components under the [component reuse standard](../../../standards/frontend/component-reuse.md). Name the files left unread. Done when each state exists in the code or is a finding.
5. Open the screen, when it can run without real user data. Run the output of `node scripts/interface-check.mjs --page-script` in the page at 1280, 390, and 320 px wide, and again at 390 and 320 px with `document.documentElement.style.fontSize = "200%"`. Change the font size only after the page has loaded and answers to a click: an earlier change causes a hydration error of its own. Confirm that the page is the expected screen before you trust an empty result. The output lists sideways scroll of the page and of its inner areas, cut text, contrast, text that keeps its size when the root font grows (`fixedText`), small targets, and controls without a name. For a text in `fixedText`, the 200% runs prove nothing: report the fixed size, and list its large text as not checked. Confirm each item in the page before reporting it, and look at a capture of each run for what it cannot measure, such as a cut placeholder or text over an image. Done when the five runs have a result, or the report says why the screen did not open.
6. Use the screen with the keyboard only. Reach each action, see where the focus is, close each dialog with Escape, and confirm that the focus returns to the control that opened it. Done when each action was reached or is a finding, or the screen did not open and the keyboard is under "Not checked".
7. Write each finding with the severities of the [review standard](../../../standards/general/pull-request-review.md#severities). Name the design system token or component that corrects it. Never propose a new color: when no token fits, report the need and leave the choice to the owner. Drop a finding that rests only on taste or that a recorded decision explains. Done when each finding has evidence and one action.

## Done when

Every candidate, state, text, and page run in the scope has a result, and each finding has a place, evidence, and an action. Nothing that did not run is reported as passed.

## Output

A report, with no code change:

- Scope: repository and commit, screens, states, widths, and files read.
- Findings, from `blocker` to `minor`, each with severity, path and line or screen and element, problem, evidence, and action.
- Discarded candidates, with the reason.
- Not checked: what did not run, and how to check it. A screen reader always belongs here unless a person used one.

In a delivery, return the report to the calling stage. Otherwise, show it in the conversation. Do not create another record.

## Stop and ask

Ask the owner when the screen opens only with real user data, when two recorded decisions conflict, or when a correction needs a color, a component, or a pattern that the design system does not have. Correct a finding only when the owner asks for it. A delivery stage that called this skill corrects the findings of its own change, within its plan.

## Standards

- [Component reuse](../../../standards/frontend/component-reuse.md).
- [React frontend review](../../../standards/frontend/react-review.md).
- [Pull request review standard](../../../standards/general/pull-request-review.md#severities), for severities.
- [Shared rules](../rules.md).
- The style guide of the target repository.
