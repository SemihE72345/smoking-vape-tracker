# Project progress

## Resume here

**Phase 1 — Planning and requirements** is in progress. Phase 2 has not been approved.

- [x] 1.1 Personal use only. No distribution or public release.
- [x] 1.2 Functional choices recorded.
- [x] 1.3 Six [non-functional requirements](ROADMAP.md#approved-non-functional-requirements) approved.
- [x] 1.4 First version approved. CSV export is out of scope.
- [x] 1.5–1.6 [Home and History design](ROADMAP.md#interface-direction) approved.
  Home uses stacked cards, teal for vape puffs and indigo for cigarettes.
- [x] 1.7 [Single-table SQLite design](ROADMAP.md#approved-mvp-database) approved.
- [ ] 1.8 Review how the proposed tools work together when recording a puff.
- [ ] 1.9–1.10 Review tests and documentation, then confirm Phase 1 completion.

## Next session

Semih wants a practical way to work towards quitting and to learn mobile development.
Keep explanations short, teach one concept at a time and avoid long questionnaires.
Use [the approved first version](ROADMAP.md#first-useful-version) as the starting
point. The detailed feature list is available for reference when needed.

Windows 10 and iPhone 14 Pro Max. Git, GitHub, VS Code and Codex are configured.
No app functionality has been implemented or tested. Use synthetic data only.

**First practical check.** Offline, record two puffs and one cigarette. Undo a
puff and reopen the app. Expect one of each. After midnight, check that both
records are in yesterday's history and today's counts are zero. Check that
yesterday's daily, weekly and monthly totals each include the two saved events.

## File and Git permissions

Semih authorised ongoing updates to ROADMAP.md and PROGRESS.md only. Follow
[AGENTS.md](AGENTS.md) for other changes. Wait for explicit instructions before
each commit and push. Commit or push only reviewed changes. If the same message
includes new decisions, finish the requested Git operations first, then record
the new decisions locally for review. Keep commit messages short and specific.

## Fresh project chat prompt

> Read AGENTS.md and PROGRESS.md, then the relevant section of ROADMAP.md.
> Summarise the current position and mentor me through the next decision.
> Explain what we are doing, why and how to check it. Respect the recorded
> permissions and wait for my confirmation before advancing to another phase.
