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
| 6. Goals and reduction tracking | Support adjustable targets and measure progress. Evaluate a first-week baseline. |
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

**Approved data model.** Store one event per puff or cigarette and calculate
totals by counting events. Keep track of whether each event came from quick
recording or manual entry so that undo can distinguish them. Design the
database schema in Step 1.7.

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
| FR-022 | Each tracking day begins at local midnight. The app calculates daily totals from events assigned to that day and retains earlier records. |
| FR-023 | At midnight, an open app immediately refreshes both counters and undo eligibility. On launch or resume, it checks the current day before displaying totals. |
| FR-024 | Users can review the previous day in history. The home screen shows no previous-day summary. |
| FR-025 | Users can mark a day with no events as consumption-free. An empty day without this confirmation remains unrecorded and does not count as a confirmed zero. |
| FR-026 | When the device changes time zones, each event retains its original local date and time and stays on its original tracking day. |

### Remaining functional topics

- **1.2.4** Consumption history
- **1.2.5** Statistics and visualisation
- **1.2.6** Goals and reduction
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
| BL-007 | Optional reduction goals based on separate first-week averages for puffs and cigarettes |

## Phase handoff

1. Review the phase checklist, explain what was learned and record verification results.
2. Ask Semih to confirm phase completion. Keep the current phase open until confirmed.
3. Update PROGRESS.md and explain the changes. Wait for Semih's instructions for each commit and push. Use a short, specific commit message.
4. Start the next phase in a fresh project chat using the handoff prompt.
