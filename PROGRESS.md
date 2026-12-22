# Project progress

## Resume here

**Phase 1 — Planning and requirements** is in progress. Phase 2 has not been approved.

- [x] 1.1 Vision and objectives approved.
- [x] 1.2.1 Recording behaviour agreed.
- [x] 1.2.2 Correction rules and event-based tracking approved.
- [x] 1.2.3 Daily tracking and reset rules agreed.
- [ ] 1.2.4 Define how users browse consumption history and review a specific day.

See [ROADMAP.md](ROADMAP.md#functional-requirements) for FR-001 through FR-026.
This is planning work. No app functionality has been implemented or tested.

## Open decisions

1. Should history open as a calendar, a list of days or a switchable view?
2. How should history distinguish unrecorded days from confirmed consumption-free days?
3. What should happen if a user adds an event to a day previously marked consumption-free?

## Context for the next session

- Windows 10 and an iPhone 14 Pro Max. Git, GitHub, VS Code and Codex are configured.
- iOS first. Prioritise learning, privacy, offline use and a calm, accessible dashboard.
- Begin with tracking only. Revisit goals and first-week averages later.
- Quick recording happens on the home screen. Manual entry happens in a selected day's tracker.
- Store one event per puff or cigarette and derive totals from events. Design the schema in 1.7.
- Each type has its own persistent undo control for today's quick recordings only.
  Manage manual entries through history. Undo confirmation defaults to on.
- Single history deletion has its own confirmation setting. Bulk deletion always
  requires confirmation. Undo and deletion remove records from the database.
- Refresh totals and undo at local midnight. Keep each event on its original local day
  during travel. Previous days are available in history. An empty day is unrecorded
  until explicitly marked consumption-free.
- Semih authorised creating and maintaining ROADMAP.md and PROGRESS.md throughout
  development. This permission covers only these two files. Follow [AGENTS.md](AGENTS.md)
  for other changes. Wait for Semih's instructions before each commit and push.
  Keep commit messages short and specific to the milestone.

## Planning exercise

Use a synthetic puff recorded at 23:59. At local midnight, both counters should
show zero and undo must leave yesterday's puff intact. Verify the same result
after reopening the app. In history, compare an empty unrecorded day with one
explicitly marked consumption-free. Only the latter is a confirmed zero.

## Fresh project chat prompt

> Read AGENTS.md and PROGRESS.md, then the relevant section of ROADMAP.md.
> Summarise the current position and mentor me through the next decision.
> Explain what we are doing, why and how to check it. Respect the recorded
> permissions and wait for my confirmation before advancing to another phase.
