---
id: PB-E02-T11
epic: PB-E02
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Create the react-hook-form standard

## Objective

Give every Fradelli React form built with react-hook-form and Zod one set of rules for the provider, the schema, the fields, step forms, and tests.

## Context

- The owner brought a form pattern already used in production in another codebase, written for react-hook-form 7.53 and Zod 3.24. It is kept in the owner's private notes, outside every Fradelli repository; only its generic rules come here.
- Suna uses react-hook-form `^7.80.0`, `@hookform/resolvers` `^5.4.0`, and Zod `^4.6.7` (`fradelli/nextjs-suna-app` at `b62bc74`). Kaizen uses Zod with Server Actions and no react-hook-form.

## Decisions

- 2026-12-10, owner: plan and implement this task at once (fast track), and turn the pattern into a generic playbook rule.
- The standard lives in `standards/frontend/react-hook-form.md`, not in a profile. The rules depend on the form library, not on the server boundary, so any React project with react-hook-form adopts them; a project without it, such as Kaizen, does not.
- Step forms use one schema and `trigger('<step key>')`, not one resolver per step. Zod 3 skipped an object refinement whenever any field failed, which forced one schema per step. Zod 4 runs it when fields fail only their checks, and its `when` option runs it when other fields fail their type. Verified with Zod 4.4.3 installed in `fradelli/nextjs-suna-app`.
- Rules that depend on react-hook-form internals (the order inside `handleSubmit`, a resolver swapped on every render) are implementation risks of the source, not shared rules, and stay out.

## Inputs

- `standards/general/writing.md` — section "Rules", for the form of each rule.
- `standards/INVENTORY.md` — section "Classes", to choose between frontend and profile.
- `standards/README.md` — section "Available now", where the standard is listed.
- `fradelli/nextjs-suna-app: package.json` — installed versions of react-hook-form, `@hookform/resolvers`, and Zod.
- `fradelli/nextjs-suna-app: src/components/examples/form-pattern-example/use-form-pattern-example.ts` — how Suna types `useForm` and memoizes a translated schema.

## Deliverables

- `standards/frontend/react-hook-form.md`.
- A link to the standard in `standards/README.md`.

## Subtasks

- [x] Write the provider, schema, and field rules from the source pattern, without product names, components, or paths.
- [x] Re-check the step form rules against Zod 4 and react-hook-form 7.80, and drop the rules that depend on library internals.
- [x] Write the test rules.
- [x] Link the standard in `standards/README.md`.
- [x] Run `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check`.

## Validation

- `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check` pass.
- Reading `standards/frontend/react-hook-form.md`, no product name, component, or path from the source codebase appears.

## Acceptance criteria

- [x] `standards/frontend/react-hook-form.md` states its scope and the library versions at the top, and each rule is one imperative list item.
- [x] The step form rules use one schema with `trigger`, and a cross-step rule uses `when`.
- [x] The standard names no product, component, or path from the source codebase.
- [x] `standards/README.md` links to the standard.

## Out of scope

- Linking the standard from the stack profiles, which PB-E02-T02 writes.
- Changing the forms of Suna or Kaizen.

## Result

[PR #110](https://github.com/fradelli/playbook/pull/110) merged as `a70c604`. The standard states its scope and versions, uses imperative rules and generic examples, and is linked from the standards index. Its step form rules use one schema and `trigger`, with an example of a cross-step refinement guarded by `when`. The PR records checks with Zod 4.4.3 and react-hook-form 7.80.

Roadmap and skill checks, the test suite, and `git diff --check` passed.
