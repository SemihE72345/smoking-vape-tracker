# Smoking and Vape Tracker roadmap

Read [AGENTS.md](AGENTS.md) for the teaching and development rules. See
[PROGRESS.md](PROGRESS.md) for the current step, decisions and open questions.

## Purpose

Build a private, offline tracker for one person on one iPhone. The aim is to
understand personal habits and work towards quitting smoking and vaping.
Sharing the app and publishing it are out of scope.

The learning goal is to understand, maintain and extend the app independently.
Explain each design choice together before implementing it. Test each increment
with synthetic data and keep personal records and secrets out of Git.

## First useful version

The approved minimum viable product (MVP) covers four everyday tasks.

1. Record a puff or cigarette with one tap and an automatic timestamp.
2. See today's separate counts and undo the latest quick entry of either type.
3. Review consumption history stored locally in SQLite, available offline across restarts and midnight.
4. Check daily, weekly and monthly totals for each type.

Use the tracker before adding more features. Revisit goals, charts and extra
settings when they solve a problem in daily use or teach a skill worth practising.

### Approved non-functional requirements

1. **Performance.** Recording a puff or cigarette should feel immediate.
2. **Reliability.** Saved records survive app restarts and daily resets.
3. **Privacy.** Consumption data stays on the iPhone.
4. **Offline use.** All core features work without an internet connection.
5. **Usability.** One tap from the home screen records either type.
6. **Maintainability.** Keep the code readable, organised and easy for Semih to explain and change.

### Interface direction

The approved first version uses familiar iOS controls and two tabs.
Home stacks a teal vape card above an indigo cigarette card. Each card
groups its count with its own recording and undo buttons. History uses
the same colours for daily, weekly and monthly totals and lists individual days.

**Walkthrough with sample data.** Start with 24 puffs and 3 cigarettes today.
Tap Log puff once. Expect 25 puffs and 3 cigarettes. Tap Undo on the puff card
and confirm. Expect 24 puffs and 3 cigarettes again on both Home and History.

### Approved MVP database

Store one row per tap in a single SQLite table. Count rows by type and date
for totals. Undo removes the latest matching row for today.

```sql
CREATE TABLE consumption_events (
    id INTEGER PRIMARY KEY,
    type TEXT NOT NULL CHECK (type IN ('vape', 'cigarette')),
    occurred_at TEXT NOT NULL
);
```

Store the event's local date and time with its UTC offset. In Phase 4, test
ordering across offsets and use the ID to break ties when timestamps match.

### Approved technology stack

Build the iPhone app with React Native, Expo and TypeScript. Use Expo Router
for Home and History, Expo SQLite for local storage, and Git and GitHub for
version control.

Keep the screens, recording rules and database operations separate. For example,
when Semih taps Log puff, Home requests a new event, the recording logic assigns
its type and time, and the database saves it. Home then shows the updated count.

### Approved MVP test plan

Use synthetic records on the iPhone and check each feature as it is built.

1. **Recording and undo.** Offline, start at zero and log two puffs and one
   cigarette. Confirm Undo Vape. Both screens should show one of each.
2. **Persistence.** Reopen the app offline. Counts and timestamps should match
   the saved entries.
3. **Midnight.** Start a new local day. Today's counts should be zero, and
   yesterday's entries should remain in History and be ineligible for undo.
4. **Totals.** Use known records on both sides of week and month boundaries.
   Compare daily, weekly and monthly totals with hand counts for each type.

## Development phases

| Phase | What to learn and demonstrate |
| --- | --- |
| 1. Planning and requirements | Turn everyday use cases into testable requirements and agree on scope, screens, data and architecture. |
| 2. Development environment setup | Run a starter app on the iPhone from Windows and explain the development workflow. |
| 3. Core application and navigation | Build reusable components and navigate between screens using sample data. |
| 4. Database integration | Save and correct events offline. Verify that changes survive reopening the app. |
| 5. Statistics and consumption history | Calculate daily, weekly and monthly totals and check them across date boundaries. |
| 6. Goals and reduction tracking | Calculate optional baselines, schedule adjustable targets and show progress for each consumption type. |
| 7. Advanced functionality | Prioritise optional features based on experience with the core app and test each addition. |
| 8. Testing and documentation | Run end-to-end checks and document setup, usage and maintenance. |

## Phase 1 plan

| Step | Topic |
| --- | --- |
| 1.1 | Application vision and objectives |
| 1.2 | Functional requirements, grouped below |
| 1.3 | Non-functional requirements, including privacy, accessibility and reliability |
| 1.4 | Feature priorities and the minimum viable product (MVP) |
| 1.5 | User stories and acceptance criteria |
| 1.6 | Screen design and navigation |
| 1.7 | Database and data modelling |
| 1.8 | Technology stack and architecture |
| 1.9 | Testing strategy |
| 1.10 | Documentation and final review |

## Approved Phase 3 plan

Build the [Home and History interface](#interface-direction) using
[synthetic events held in memory](#phase-3-event-model). A full reload can
reset the sample data. Phase 4 persists events and undo operations in SQLite.
Phase 5 verifies daily, weekly and monthly totals across calendar boundaries.

| Step | Topic | What to demonstrate |
| --- | --- | --- |
| 3.1 | Review and simplify the Expo starter | Trace dependencies, remove demo content in stages and verify that both starter tabs still open. |
| 3.2 | Establish the application structure | Explain where screens, reusable components, shared styles and recording rules belong. Add files as needed. |
| 3.3 | Configure Home and History navigation | Rename Explore to History, update routes, labels and icons, and switch between both tabs on the iPhone. |
| 3.4 | Establish the visual theme | Define shared colours, spacing and typography. Check readability in light and dark appearance. |
| 3.5 | Build the Home screen layout | Stack the teal vape card above the indigo cigarette card with sample counts clear of the safe area and tabs. |
| 3.6 | Build a reusable consumption card | Use one component with typed props for each card's title, count, colour and controls. |
| 3.7 | Introduce React state and event handling | Append one timestamped event per tap. Derive today's counts and verify rapid taps. |
| 3.8 | Implement temporary undo | Confirm or cancel removal of the latest matching event today. Handle an empty result. |
| 3.9 | Build the History screen | Use synthetic events to show individual days and preview daily, weekly and monthly views. |
| 3.10 | Share temporary data between screens | Give Home and History one shared event list. Verify both screens agree after logging and undo. |
| 3.11 | Test, review and document | Run TypeScript checks, test on the iPhone, review accessibility and architecture, and record results before requesting phase confirmation. |

### Phase 3 starter file decisions

Keep the working two-tab navigator. Simplify the starter manually without
running `reset-project`. These preliminary decisions guide the review.
Ask before making any application file changes. Paths are relative to `mobile/`.

| Decision | Files and rationale |
| --- | --- |
| Keep | Preserve documentation, licensing, Git and VS Code settings, package files, TypeScript and Expo configuration, and assets referenced by `app.json`. Leave generated files and installed dependencies alone. |
| Reuse | Keep `src/components/themed-text.tsx`, `themed-view.tsx`, the appearance hooks in `src/hooks/` and `src/global.css` for the existing theme. |
| Modify | Simplify `src/app/_layout.tsx` and `index.tsx`. Simplify `explore.tsx` before renaming it to `history.tsx` in 3.3. Update `src/components/app-tabs.tsx` and `app-tabs.web.tsx` together. Extend `src/constants/theme.ts` in 3.4. |
| Review for removal | Check both `animated-icon` components, `animated-icon.module.css`, `hint-row.tsx`, `web-badge.tsx`, `ui/collapsible.tsx`, `external-link.tsx` and unused demo images. Review `scripts/reset-project.js` together with its npm script in `package.json`. |

Trace imports and asset references before removing anything. During Step 3.1,
Semih removed the custom splash overlay together with the manual splash hold
in `_layout.tsx`. He removed the Docs link from the web tab bar before deleting
`ExternalLink`. He also retired the reset script, its npm entry and the README
instructions. Verify each cleanup with TypeScript and an iPhone check.

### Approved application structure and naming

Keep the existing `mobile/src/` layout. Add files and directories when a feature
first needs them. The examples below describe where future code belongs.

| Directory | Responsibility | Example |
| --- | --- | --- |
| `app/` | Screens, routes and shared layout | `index.tsx` |
| `components/` | Reusable interface elements | `consumption-card.tsx` |
| `constants/` | Shared colours, spacing and other constants | `theme.ts` |
| `hooks/` | Reusable React behaviour | `use-consumption.ts` |
| `types/` | Shared TypeScript data structures | `consumption.ts` |
| `services/` | Recording rules and operations | `consumption-service.ts` |
| `database/` | SQLite operations from Phase 4 | `consumption-events.ts` |

Use lowercase directories and kebab-case filenames, preserving Expo Router's
special names such as `_layout.tsx`. Use `.tsx` for JSX and `.ts` otherwise.
Use PascalCase for components, types and shared theme objects, camelCase for
variables and functions, and a `use` prefix for hooks. Use UPPER_SNAKE_CASE for
fixed primitive constants and snake_case for SQLite tables and columns.

### Phase 3 event model

Semih chose Option B for Phase 3. Keep one array of synthetic consumption
events in memory. Each tap creates one event. Calculate the displayed counts
from this array so that logging and undo each require just one state change.

| TypeScript field | Meaning | Phase 4 SQLite column |
| --- | --- | --- |
| `id` | Unique numeric identifier. Use increasing IDs to distinguish rapid taps. | `id` |
| `type` | Either `'vape'` or `'cigarette'` | `type` |
| `occurredAt` | Local date and time with the UTC offset at recording | `occurred_at` |

**Responsibilities approved in 3.2.3**

1. Home passes each card its count and callbacks for logging and undo. The
   card reports taps. Home presents the undo confirmation.
2. Recording logic creates an event for a tap, counts events by recorded
   local day and type, and selects the latest eligible event for undo.
   All Phase 3 events are quick entries. Compare timestamps by instant
   and break ties with the higher ID.
3. Home initially owns the event array. Apply each change to the latest
   state and return a new array. Confirmed undo removes one selected ID.
   Cancellation or no eligible event leaves the array unchanged.
4. In 3.10, move ownership above the tabs so Home and History read the same
   array. A React Context provider is one option. Keep database calls out
   of the screens when SQLite is introduced in Phase 4.

**Regression case.** Give two puffs the same timestamp, then log a cigarette.
Confirm Undo Vape. Only the higher-ID puff should disappear. Check the
remaining event IDs as well as the totals on each screen.

## Functional requirements

Use this section as a reference for decisions already made. Only the features
selected for the first version need detailed design and tests at this stage.

**Future recording options.** If manual entries or untimed counts are added,
extend the schema so home-screen undo can still identify quick recordings.

### 1.2.1 Consumption recording

| ID | Expected behaviour |
| --- | --- |
| FR-001 | One tap on the home screen records one vape puff. |
| FR-002 | One tap on the home screen records one cigarette. |
| FR-003 | Each quick recording receives the current date and time automatically. |
| FR-004 | Vape puffs and cigarettes have separate counts. |
| FR-005 | A successful recording immediately updates the corresponding count. |
| FR-006 | A successful recording provides visible feedback. |
| FR-007 | Users can turn haptic feedback on or off. |
| FR-008 | Users can choose equal recording buttons, a larger vape button or a larger cigarette button. |
| FR-009 | The app remembers layout and feedback preferences between sessions. |
| FR-010 | Each tap counts, including rapid consecutive taps. |
| FR-011 | The home screen always shows separate Undo Vape and Undo Cigarette controls. |
| FR-012 | Users can manually add an event from the tracker for a selected day. |
| FR-013 | A manual entry lets the user specify the consumption type and time for that day. |

### 1.2.2 Event correction and management

| ID | Expected behaviour |
| --- | --- |
| FR-014 | Each home-screen undo removes the most recent quick recording of its type today. It skips manual entries and other types. |
| FR-015 | Users can repeat undo for the current day. Undo never reaches into earlier days. |
| FR-016 | By default, every undo asks for confirmation. Cancelling keeps the event and counts unchanged. |
| FR-017 | Users can turn undo confirmation off or back on in settings. When off, undo acts immediately. |
| FR-018 | In a day's history, users can edit an event's timestamp and consumption type. |
| FR-019 | Users can delete one event from a day's history. The confirmation preference for this action is independent of home-screen undo. |
| FR-020 | Users can select and delete multiple events from a day's history. Bulk deletion always requires confirmation, regardless of either preference. |
| FR-021 | Undo and deletion remove the affected records from the app database (hard delete). |

### 1.2.3 Daily tracking and resets

| ID | Expected behaviour |
| --- | --- |
| FR-022 | Each tracking day begins at local midnight. The app shows totals for the current local day and retains earlier records. |
| FR-023 | At midnight, an open app immediately refreshes both counters and undo eligibility. On launch or resume, it checks the current day before displaying totals. |
| FR-024 | Users can review the previous day in history. The home screen shows no previous-day summary. |
| FR-025 | Users can mark a day with no recorded consumption as consumption-free. An empty day without this confirmation remains unrecorded and does not count as a confirmed zero. |
| FR-026 | When the device changes time zones, each event retains its original local date and time and stays on its original tracking day. |

### 1.2.4 Consumption history

| ID | Expected behaviour |
| --- | --- |
| FR-027 | Users can switch between a calendar and a chronological list of days. Selecting a day in either view opens its tracker. |
| FR-028 | The day tracker groups events by the hour when consumption occurred. |
| FR-029 | Users can filter a day's events by consumption type, time range or both together. |
| FR-030 | The calendar uses both colour and symbols to distinguish days with consumption, confirmed consumption-free days and unrecorded days. It also identifies today and future dates. |
| FR-031 | Before adding consumption to a confirmed consumption-free day, the app asks for confirmation. Confirming removes the status and saves the entry together. Cancelling leaves the day unchanged. |
| FR-032 | Users can manually enter events for any past date, including dates before first use, to transfer records from notebooks or other apps. |

### 1.2.5 Statistics and visualisation

| ID | Expected behaviour |
| --- | --- |
| FR-033 | Users can add untimed counts for a date and consumption type. Add the full quantity to existing counts and preserve individual events. Users account for overlap themselves. |
| FR-034 | Users can select a calendar day, week, month or year, all recorded history or a custom date range. Weekly and monthly views follow calendar boundaries. |
| FR-035 | The statistics screen has Overview, Vape and Cigarette tabs. The overview keeps puffs and cigarettes in separate units. |
| FR-036 | Show total consumption (S01), daily average (S02) and the highest and lowest consumption days (S03 and S04). |
| FR-037 | Exclude unrecorded days from the daily average, include confirmed zeros and show coverage, such as “5 of 7 days recorded”. |
| FR-038 | Calculate average time between events (S06) and time since last consumption (S07) from eligible timestamps. Label partial results and show “Insufficient data” when timing cannot be established. Never assign times to untimed counts. |
| FR-039 | Show percentage changes in both total consumption and daily average against the previous equivalent calendar period (S08). |
| FR-040 | Show longest and current streaks (S10 and S11) for cigarette-free days, vape-free days and days free of both. |
| FR-041 | Use bar charts for the initial statistics views. |
| FR-042 | If a day is unrecorded, mark continuity across that gap as unverified. Let users confirm missing days retrospectively and recalculate the affected streaks. |
| FR-043 | Before saving a manual historical count, preview the existing count for that day and type, the quantity being added and the resulting total. Let the user confirm or cancel. |

**Acceptance criteria to refine in Step 1.5.** Cover percentage comparisons with
a zero or missing previous value, how users confirm a day free of one type,
and when an untimed count makes the latest consumption time uncertain.

### 1.2.6 Goals and reduction

| ID | Expected behaviour |
| --- | --- |
| FR-044 | Users can set a goal immediately without waiting for a baseline, or start with tracking alone. |
| FR-045 | For users who defer goal setup, offer a goal based on their average once the baseline is ready. Users can decline and activate goals later. |
| FR-046 | Before logging begins, let users choose the baseline length. Offer 3 days, 1 week or 2 weeks, with a maximum of 14 recorded days. |
| FR-047 | Calculate a separate daily average for each type using the first selected number of recorded days. Skip unrecorded days and include confirmed zeros. |
| FR-048 | Users can start a new baseline period or select a historical date range to use existing records. |
| FR-049 | Support gradual reductions using a schedule configured by the user. |
| FR-050 | Users can independently enable, disable and configure goals, targets and reduction schedules for puffs and cigarettes. |
| FR-051 | Users can manually recalculate a baseline and keep previous baselines for comparison. |
| FR-052 | Fill each progress bar up to its daily target. When consumption exceeds the target, keep the target portion full and show the excess in a second colour on the same bar. |
| FR-053 | Users can specify a fixed reduction per interval or provide a final target and completion date for the app to calculate the schedule. |
| FR-054 | Offer daily, weekly, fortnightly and monthly intervals, plus custom intervals such as every five days. |
| FR-055 | Users can choose zero or a positive final target. Scheduled reductions stop at that target. |
| FR-056 | Active schedules do not support pausing. Users can still edit a schedule or disable a goal independently for each type. |
| FR-057 | Users can edit an active schedule. Preserve previous configurations and the targets that applied on past dates so edits leave historical comparisons intact. |

**Example for review.** With a target of 100 and 115 recorded, the target
portion represents 100 and the excess represents 15. A text label such as
“15 over target” would make the distinction accessible without relying on colour.

**Acceptance criteria to refine in Step 1.5.** Cover rounding when a reduction
does not divide evenly across intervals, displaying a zero target, and when
schedule edits take effect. Target notifications are deferred (BL-010).

### 1.2.7 Settings and preferences

| ID | Expected behaviour |
| --- | --- |
| FR-058 | Follow the iPhone's appearance by default. Users can select Light, Dark or System. |
| FR-059 | Offer the three recording layouts during initial setup. Use equal-sized buttons by default when both types are enabled. |
| FR-060 | Users can independently enable or disable vape and cigarette tracking. Hide controls and views for a disabled type throughout the app and retain its history when disabled. |
| FR-061 | Enable haptic feedback, recording animations, undo confirmation and single-entry deletion confirmation by default. Each has its own switch. Bulk deletion always requires confirmation. |
| FR-062 | Follow the device's regional settings by default. Allow manual overrides for date format, 12- or 24-hour time and the first day of the week. |
| FR-063 | Offer guided setup for consumption types, recording layout, baseline duration and optional goals. Users can skip setup and revisit it from Settings. |
| FR-064 | Users can reset one category of preferences or all preferences. Preserve consumption history and existing goal records in either case. |

**Acceptance criteria to refine in Step 1.5.** Check that re-enabling a type
restores access to its history. Decide how to handle attempts to disable both
types and which baseline duration applies when users skip setup.

### 1.2.8 Data management

| ID | Expected behaviour |
| --- | --- |
| FR-065 | Deferred. Revisit full-history CSV export only if a personal need arises. |

The following options are outside the MVP.

- **Export and import.** Add full-history JSON export later. Defer external file imports.
- **Backup.** Start with manual backups to a chosen location. Include events,
  untimed counts, tracking status, baselines, goals, schedules, goal history and
  preferences. Decide on protection before implementing backups. Revisit automation later.
- **Restore.** Offer a choice between replacing current data and merging it.
- **Deletion.** Keep individual and selected-event deletion (D01–D02). Support a day
  (D03), date range (D04), all puffs (D05), all cigarettes (D06), all consumption
  history (D07), goal and baseline history (D08) and a factory reset (D09).
  Require a typed confirmation phrase for significant deletions and factory reset.

## Ideas for later review

| ID | Candidate feature |
| --- | --- |
| BL-001 | Bulk recording |
| BL-002 | Optional mood tracking |
| BL-003 | Optional stress tracking |
| BL-004 | Consumption triggers |
| BL-005 | Craving intensity |
| BL-006 | Personal notes |
| BL-007 | Baseline-based goals moved into FR-044 to FR-051. |
| BL-008 | Additional chart types, such as line charts or heatmaps |
| BL-009 | Standalone fixed targets and percentage-based goals alongside scheduled reduction |
| BL-010 | Revisit optional target notifications in a later phase |
| BL-011 | Consider optional app authentication, such as Face ID or a PIN, in Phase 7 |

## Step and phase review

Apply this workflow to each numbered step such as 3.3 and to the phase as
a whole. Group exercises such as 3.3.1 and 3.3.2 into their parent step.

1. Verify the work, review what was learned and resolve outstanding issues.
2. Record the test results, decisions, completed checklist and next starting
   point in PROGRESS.md before the final Git review. Update ROADMAP.md where
   needed. Wait for Semih's confirmation before marking a phase complete.
3. Review the full milestone together, including code, assets, documentation,
   new files, deletions and any handover. If the scope changes, refresh the
   review before committing.
4. Wait for explicit instructions to commit and push. Include the whole
   reviewed milestone in the commit. Verify the remote commit, working tree
   and published completion checklist before starting the next step.

## Phase handoff

Include a concise handover in the final review for each phase. Start the
next phase in a fresh project chat after Semih confirms phase completion.
Also use a fresh chat within Phase 3 after the Step 3.3 milestone, starting
with Step 3.4.
