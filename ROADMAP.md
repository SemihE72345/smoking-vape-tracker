# Smoking and Vape Tracker roadmap

Read [AGENTS.md](AGENTS.md) for the teaching and development rules. See
[PROGRESS.md](PROGRESS.md) for the current step, decisions and open questions.

## Purpose

Build a private, accessible iOS app for personal use, with the option to share it
with friends and family later. Public release is undecided. Start with accurate
offline tracking. Later, support gradual reduction towards cessation with
adjustable goals and non-judgemental feedback.

The learning goal is to understand, maintain and extend the app independently.
Explain each design choice together before implementing it. Test each increment
with synthetic data and keep personal records and secrets out of Git.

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

## Functional requirements

These describe intended behaviour. Step 1.4 will determine which requirements
belong in the first release. Keep identifiers stable when refining wording.

**Recording model.** Each individually recorded puff or cigarette is an event.
Distinguish quick recordings from manual entries for undo. Users can also add
untimed counts to a historical day. Keep that distinction
when designing the database in Step 1.7.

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

### Remaining functional topics

- **1.2.7** Settings and preferences
- **1.2.8** Data management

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

## Phase handoff

1. Review the phase checklist, explain what was learned and record verification results.
2. Ask Semih to confirm phase completion. Keep the current phase open until confirmed.
3. Update PROGRESS.md and explain the changes. Wait for Semih's instructions for each commit and push. Use a short, specific commit message.
4. Start the next phase in a fresh project chat using the handoff prompt.

When a commit or push request also contains new decisions, complete the requested
Git operations on the reviewed version first. Keep the new decisions in local
edits for the next review.
