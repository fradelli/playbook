# KZ-E06 — Training execution

## Expected outcome
The day's workout, preparation, mobility, or rest can be viewed and recorded in the fixed workspace, preserving plan and history.

## Order
| Task    | Depends on | Outcome                                                  |
| ------- | ---------- | -------------------------------------------------------- |
| KZ-E06-T01 | KZ-E05-T05    | Plan and execution projection of the fixed workspace     |
| KZ-E06-T02 | KZ-E04-T04, KZ-E06-T01 | Daily workout page                              |
| KZ-E06-T03 | KZ-E06-T02    | Preparation, sets, and comments                          |
| KZ-E06-T04 | KZ-E06-T03    | Provenance and history                                   |
| KZ-E06-T05 | KZ-E06-T04    | Validated flow                                           |
| KZ-E06-T06 | KZ-E06-T03    | Target load per exercise or per set                      |
| KZ-E06-T07 | KZ-E06-T03    | Last execution per set as a reference                    |
| KZ-E06-T08 | KZ-E06-T03    | Progress conditioned on applicable measures              |
| KZ-E06-T09 | KZ-E06-T03    | Rest timer UX approved                                   |
| KZ-E06-T10 | KZ-E06-T09    | Non-modal rest timer                                     |
| KZ-E06-T11 | KZ-E06-T03    | Daily plan lifecycle decided                             |
| KZ-E06-T12 | KZ-E06-T11    | Daily editing refined according to gaps                  |
| KZ-E06-T13 | KZ-E06-T11    | Future reconciled after a plan change                    |
| KZ-E06-T14 | KZ-E04-T04    | Bottom primary navigation on mobile                      |
| KZ-E06-T15 | KZ-E06-T11    | Weekly schedule without a fixed sport                    |
| KZ-E06-T16 | KZ-E06-T15    | New plan and warm-ups validated                          |
| KZ-E06-T17 | KZ-E06-T11    | Controlled and recoverable operational reset             |
| KZ-E06-T18 | KZ-E06-T16    | Guided execution of the combined blocks                  |
| KZ-E06-T19 | KZ-E06-T12    | Planned end calculated from the session duration         |
| KZ-E06-T20 | KZ-E06-T12    | Canceled; Specific workout remains available             |
| KZ-E06-T21 | KZ-E06-T16    | Canceled; training plans are never imported              |
| KZ-E06-T22 | KZ-E06-T12    | Editable future schedule without early execution         |
| KZ-E06-T23 | KZ-E06-T12, KZ-E06-T27 | Retrospective recording of external activities under review |
| KZ-E06-T24 | KZ-E06-T12, KZ-E06-T19 | Selectable warm-up and safe rescheduling |
| KZ-E06-T25 | KZ-E06-T24 | Add and edit modals with local drafts |
| KZ-E06-T27 | — | Completion checkbox for external activities on any past date |
| KZ-E06-T28 | — | Plans list, plan page, and workout start from a plan |
| KZ-E06-T29 | KZ-E06-T28 | Editable plans saved atomically, with a per-set prescription |
| KZ-E06-T30 | KZ-E06-T28 | Plans list, plan page, and read-only workout page by plan name, with in-place renaming of plans and workouts and activation in the app |
| KZ-E06-T31 | KZ-E06-T29, KZ-E06-T50 | Shared program workout screen, full catalog picker and local drafts |
| KZ-E06-T32 | KZ-E06-T29 | "⋯" menus to delete workouts and plans, link warm-ups, and activate plans |
| KZ-E06-T33 | KZ-E06-T29 | Workout screen and history follow the per-set prescription |
| KZ-E06-T34 | KZ-E06-T29, KZ-E06-T31 | Training plans read only from the database |
| KZ-E06-T35 | KZ-E06-T31, KZ-E17-T08 | Weekly schedule of a plan edited in the app |
| KZ-E06-T36 | — | Corrections of completed workouts keep every change, and activities can start at midnight |
| KZ-E06-T37 | KZ-E06-T30 | Training page with the workouts of the active plan |
| KZ-E06-T38 | — | Training screens and editors keep their content after a failed save or read |
| KZ-E06-T39 | — | Typed training data survives edits and failures, and every activity can be created and completed |
| KZ-E06-T40 | KZ-E06-T32 | Programs can be duplicated or deactivated |
| KZ-E06-T41 | — | The server knows which workout is running, on any device |
| KZ-E06-T42 | KZ-E06-T13, KZ-E06-T31, KZ-E06-T41 | The active program can be edited when no workout is running |
| KZ-E06-T43 | — | Added sets can be removed, and "Anterior" finds the last time each set was done |
| KZ-E06-T44 | — | A workout done without the app can be recorded with its times and sets |
| KZ-E06-T45 | — | A workout recorded by mistake can be deleted |
| KZ-E06-T46 | KZ-E06-T31 | A group of combined exercises can hold three or more |
| KZ-E06-T47 | — | Kaizen creates no warm-up that the user did not choose |
| KZ-E06-T48 | KZ-E17-T04 | Dates and times follow the time zone of the user |
| KZ-E06-T49 | — | Users see the muscles worked during a workout and before saving it |
| KZ-E06-T50 | KZ-E06-T29 | The full catalog exposes execution mappings and filters for the editor |
| KZ-E06-T51 | KZ-E06-T50 | The 22 exercises that only the small library has are in the catalog |
| KZ-E06-T52 | — | Each muscle of the catalog has one name and one group, and inferred muscles are marked |
| KZ-E06-T53 | KZ-E06-T31 | Users recognize muscle groups and equipment by image and label in the exercise picker |
| KZ-E06-T54 | KZ-E06-T31 | Starting and finishing a workout keep the same screen, and its progress stays on the device |
| KZ-E06-T55 | — | Users recognize equipment by original illustrations beside filter labels |
| KZ-E06-T56 | KZ-E06-T49 | Users identify muscle groups by a close-up of the existing atlas |
| KZ-E06-T57 | KZ-E06-T31 | A user sees the muscles and equipment of an exercise before adding it |
| KZ-E06-T58 | KZ-E06-T31 | Every acceptance item of the program editor is proven, fixed, or decided |
| KZ-E06-T59 | KZ-E06-T50 | A program uses the catalog exercise in place of its copy in the small library |
| KZ-E06-T60 | KZ-E06-T59 | A catalog exercise shows its reviewed instructions in the language of the app |
| KZ-E06-T61 | KZ-E06-T50 | The set rules say how distance, distance with time, and assistance work |
| KZ-E06-T62 | KZ-E06-T61 | Each set shows only the fields that its exercise uses |
| KZ-E06-T63 | KZ-E06-T54, KZ-E06-T65 | The program page shows its muscles, colored from the least to the most used |
| KZ-E06-T64 | KZ-E06-T54 | Saving an edit during a workout lists the sets that the program does not have yet |
| KZ-E06-T65 | KZ-E06-T54 | Programs and workouts use exactly the same card |
| KZ-E06-T66 | KZ-E06-T65, KZ-E10-T15 | Dragging a program to the top makes it the main one |
| KZ-E06-T67 | KZ-E06-T54 | A user pauses a running workout from its top, and a paused workout records no set |
| KZ-E06-T68 | — | Correcting a completed workout keeps the time of a distance-and-time set |

Tasks KZ-E06-T06 to KZ-E06-T22 are a complementary round. None starts
automatically or expands the KZ-E06-T05 gate without new prioritization. When
selecting any of them, reanalyze the already integrated base, present a solution
and plan, and wait for approval before implementing.

## Priority to start using the new schedule

On 27/10/2026, the user prioritized KZ-E06-T24 to fix warm-up inclusion and
rescheduling before Diet. KZ-E06-T20 remains canceled.

The short list prioritized on 26/10/2026 is closed: KZ-E06-T19 is done and
KZ-E06-T20 was canceled by the user. There is no third small fix explicitly
prioritized in that list.

The next immediate pending item is KZ-E06-T27, the completion checkbox that
unblocks the retrospective manual validation of KZ-E06-T23. KZ-E06-T14 still depends on a real device. KZ-E06-T04 and KZ-E06-T05
remain necessary to close the epic; combined blocks and progression
were not automatically promoted to priority.

On 2026-12-04, the owner put the Plans page before Diet: KZ-E06-T28 adds "Planos"
to the navigation, with a plan list, a read-only page per plan, and starting a
workout from it. KZ-E06-T29 then adds creating and editing plans. Both are `P1`.

1. KZ-E06-T11 decides the day's rules before expanding the schedule.
2. After the user reviews the roadmap changes, KZ-E06-T17 only resets
   data after the environment, scope, backup, and specific authorization are chosen.
   The authorized local reset was completed with a restorable backup.
3. KZ-E06-T15 generalizes the week; after receiving the new workout, KZ-E06-T16 imports it,
   and reserve sessions stay out of the current version until specific approval.
4. KZ-E06-T06 and KZ-E06-T08 can be evaluated together; KZ-E06-T07 comes before
   comparing later executions. KZ-E06-T09 precedes KZ-E06-T10. KZ-E06-T14 can be
   delivered separately. KZ-E06-T12 depends on the gaps identified in T11.
5. KZ-E06-T13 can be reevaluated if the controlled reset removes the immediate need
   to reconcile old future activities; it is not canceled.
6. KZ-E06-T21 is canceled since 2026-12-22: people write training plans in the app and
   never import them.

The new plan contains combined blocks: KZ-E06-T16 preserves their structure and shows
A/B subtitles with manual navigation. The guided flow remains deferred in KZ-E06-T18,
with a new review before implementing. KZ-E06-T04 and KZ-E06-T05 remain necessary to close the epic.

## Out of scope
- Importing training plans, by the owner's decision of 2026-12-22.
- Automatic recommendation based on pain, fatigue, or diagnosis.

## Closing criteria
- [ ] The user finds the correct workout for the day.
- [ ] Load appears only when applicable and sets can be saved partially.
- [ ] Mobility and rest do not create artificial exercises.
- [ ] Missing data is presented without inference.
- [ ] Plan origin and version are traceable.

## Registered complementary tasks

Canonical status in the [roadmap](../../README.md). This table completes the navigation without changing priority or dependencies.

| Task | Depends on | Outcome |
| --- | --- | --- |
| [KZ-E06-T26](T26-set-execution.md) | KZ-E06-T03, KZ-E09-T09 | Independent set execution and history |
