# Project progress

## Resume here

**Phase 1 — Planning and requirements** is in progress. Phase 2 has not been approved.

- [x] 1.1 Vision and objectives approved.
- [x] 1.2.1 Recording behaviour agreed.
- [x] 1.2.2 Correction rules and event-based tracking approved.
- [x] 1.2.3 Daily tracking and reset rules agreed.
- [x] 1.2.4 History views, filters and manual entry for any past date agreed.
- [x] 1.2.5 Statistics, visualisation and handling incomplete data agreed.
- [ ] 1.2.6 Goals and reduction. Start with the optional first-week baseline.

See [ROADMAP.md](ROADMAP.md#functional-requirements) for FR-001 through FR-042.
This is planning work. No app functionality has been implemented or tested.

## Open decisions

1. Should the baseline use the first seven calendar days or the first seven
   recorded days if tracking has gaps?
2. When should the baseline start, and can historical records contribute?
3. How should users choose and adjust separate goals for puffs and cigarettes?

## Context for the next session

- Windows 10 and an iPhone 14 Pro Max. Git, GitHub, VS Code and Codex are configured.
- iOS first. Prioritise learning, privacy, offline use and a calm, accessible dashboard.
- Begin with tracking only. Revisit goals and first-week averages later.
- Quick recording happens on the home screen. Manual entry happens in a selected day's tracker.
- Untimed counts add to existing events in full. Users account for overlap.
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
  Keep commit messages short and specific to the milestone.

## Planning exercise

Start with 50 synthetic timestamped puffs. Add 150 untimed puffs for the same
day. Expect 200 puffs and exactly 50 timestamps. If the user intended a final
total of 150, the amount to add was 100. For a separate streak check, confirm
Monday, Tuesday, Thursday and Friday as consumption-free. Expect an unverified
gap until Wednesday is confirmed. Confirming it as consumption-free gives five
consecutive days.

## Fresh project chat prompt

> Read AGENTS.md and PROGRESS.md, then the relevant section of ROADMAP.md.
> Summarise the current position and mentor me through the next decision.
> Explain what we are doing, why and how to check it. Respect the recorded
> permissions and wait for my confirmation before advancing to another phase.
