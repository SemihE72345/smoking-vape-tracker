# Project progress

## Resume here

**Phase 1 — Planning and requirements** is in progress. Phase 2 has not been approved.

- [x] 1.1 Vision and objectives approved.
- [x] 1.2.1 Recording behaviour agreed.
- [x] 1.2.2 Correction rules and event-based tracking approved.
- [x] 1.2.3 Daily tracking and reset rules agreed.
- [x] 1.2.4 History views, filters and manual entry for any past date agreed.
- [x] 1.2.5 Statistics, visualisation and handling incomplete data agreed.
- [x] 1.2.6 Goals, baselines, progress display and reduction schedules agreed.
- [ ] 1.2.7 Settings and preferences. Start with defaults and how users change them.

See [ROADMAP.md](ROADMAP.md#functional-requirements) for FR-001 through FR-057.
This is planning work. No app functionality has been implemented or tested.

## Open decisions

1. Which recording layout should appear on first launch?
2. Should haptics and single-entry history deletion confirmation start enabled?
3. Should appearance follow iOS automatically or also allow a manual theme choice?

## Context for the next session

- Windows 10 and an iPhone 14 Pro Max. Git, GitHub, VS Code and Codex are configured.
- iOS first. Prioritise learning, privacy, offline use and a calm, accessible dashboard.
- Goals are optional. Users can start a schedule immediately or wait for a baseline
  prompt. Count 3, 7 or 14 recorded days, including confirmed zeros. Allow a
  historical range and keep older baselines after recalculation.
- Configure schedules independently for puffs and cigarettes. Choose a fixed
  reduction per interval or a final target and date. Support preset and custom
  intervals and zero or positive final targets. Preserve earlier schedules and
  daily targets after edits. No pause feature. Show excess in a second colour
  on the target bar. Revisit notifications later.
- Quick recording happens on the home screen. Manual entry happens in a selected day's tracker.
- Untimed counts add to existing events in full. Preview the existing count,
  addition and resulting total before saving. Users account for overlap.
  Use eligible timestamps for timing statistics and disclose gaps.
- Each type has its own persistent undo control for today's quick recordings only.
  Manage manual entries through history. Undo confirmation defaults to on.
- Single history deletion has its own confirmation setting. Bulk deletion always
  requires confirmation. Undo and deletion remove records from the database.
- Refresh totals and undo at local midnight. Keep each event on its original local day
  during travel. Previous days are available in history. An empty day is unrecorded
  until explicitly marked consumption-free.
- History supports calendar and list views. Day trackers group events by hour and
  filter by type and time range. Manual entry can predate first use. Adding an event
  to a confirmed consumption-free day requires confirmation.
- Statistics use calendar periods, all-time and custom ranges. Start with bar charts
  and Overview, Vape and Cigarette tabs. Show coverage and count confirmed zeros
  in daily averages while excluding unrecorded days. Compare totals and averages.
- Track cigarette-free, vape-free and combined streaks. Gaps remain unverified
  until the user fills in missing days.
- Semih authorised creating and maintaining ROADMAP.md and PROGRESS.md throughout
  development. This permission covers only these two files. Follow [AGENTS.md](AGENTS.md)
  for other changes. Wait for Semih's instructions before each commit and push.
  Commit or push only what Semih has reviewed. If the same message contains new
  answers, finish the requested Git operations first, then make the new edits
  locally for later review. Keep commit messages short and specific.

## Planning exercise

Use a synthetic schedule with a daily target of 100 puffs in week one and 90
in week two. During week two, change the target for week three from 80 to 85.
Review the first two weeks. Their targets should still be 100 and 90, and
the original schedule should remain available for comparison.

## Fresh project chat prompt

> Read AGENTS.md and PROGRESS.md, then the relevant section of ROADMAP.md.
> Summarise the current position and mentor me through the next decision.
> Explain what we are doing, why and how to check it. Respect the recorded
> permissions and wait for my confirmation before advancing to another phase.
