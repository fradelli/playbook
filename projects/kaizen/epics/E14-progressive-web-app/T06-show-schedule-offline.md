---
id: KZ-E14-T06
epic: KZ-E14
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E14-T03]
---

# Show the schedule offline with the last data seen

## Objective

Open the schedule without a connection with the last calendar range and task lists seen on the device.

## Context

- Kaizen has no accounts yet. [KZ-E17-T06](../E17-google-sign-in-and-hosting/T06-add-accounts-to-offline-map.md) defines how each stored item belongs to an account and what sign-out does to it.

## Decisions

- 2026-11-30, owner: the device keeps the last calendar range seen. The map is the source of the classes.

## Inputs

- `docs/plans/pwa/OFFLINE-MAP.md` — rows `src/app/workout/page.tsx`, `src/app/workout/calendar-day/route.ts`, `loadTodoLists`, and `loadTodos`, plus the sections "Where the data stays" and "Shared redesign".
- `src/app/workout/page.tsx` — server reads to keep on the device.
- `src/app/workout/calendar-day/route.ts` — the day response, which stays `no-store`.
- `src/app/workout/schedule-actions.ts` — `loadTodoLists` and `loadTodos`.
- `src/features/schedule/ui/components/calendar-range/calendar-range.cache.ts` — `CalendarDayCache`, in memory today.
- `src/features/schedule/ui/components/schedule-workspace/schedule-workspace.tsx` — where the snapshot is drawn.
- `messages/en.json` and `messages/pt-BR.json` — message catalogs.

## Expected behavior

- Offline, the schedule shows the last calendar range and the task list pages seen, with the date and time of the data and a "may be outdated" mark.
- Offline, a date that is not on the device shows an offline notice instead of an empty day.
- A "clear device data" action deletes everything Kaizen keeps on the device. It asks for confirmation when a running workout would be lost.

## Deliverables

- A device store in IndexedDB, with a schema version, that later tasks extend.
- The schedule drawn from the device store when the network fails.
- The "clear device data" action and the copy in Portuguese and English.
- A `CHANGELOG.md` entry.

## Subtasks

- [ ] Create the device store and request persistent storage with `navigator.storage.persist()`.
- [ ] Save the last calendar range and the task list pages after each successful read.
- [ ] Draw the schedule from the store when the network fails, with the date and time of the data.
- [ ] Measure how many calendar days fit without slowing the app, and record the limit.
- [ ] Add the "clear device data" action.
- [ ] Record the change in `CHANGELOG.md`.

## Validation

- Unit tests cover saving, reading, a schema version change, and a browser that refuses to store.
- In airplane mode, the installed app shows the last range on an Android phone and an iPhone.
- `pnpm lint`, `pnpm typecheck`, and `pnpm test` pass.

## Acceptance criteria

- [ ] In airplane mode, the schedule shows the last range seen with the date and time of the data.
- [ ] A date that is not on the device shows the offline notice.
- [ ] "Clear device data" leaves no Kaizen data in IndexedDB, Cache Storage, `localStorage`, or `sessionStorage`.
- [ ] The task `Result` records the number of calendar days kept and the measurement behind it.

## Out of scope

- Workout pages (KZ-E14-T07) and offline writes (KZ-E14-T08 to KZ-E14-T10).

## Result

Not started.
