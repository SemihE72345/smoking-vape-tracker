# Project progress

## Resume here

**Phase 2 — Development environment setup** is in progress.

- [x] 2.1 Semih verified Node.js v24.19.0 and npm 11.17.0 in VS Code PowerShell.
- [x] 2.2 Semih installed Expo Go, signed in and confirmed both devices share a local network.
  Use the same Expo account in Expo CLI when starting the development server.
- [x] 2.3 Semih approved a single repository with the Expo app in `mobile/`.
- [x] 2.4 Created the default SDK 58 starter with `--no-agents-md` and installed
  dependencies with npm. Expo 58.1.5, Expo Router 58.1.2, React Native 0.88.2
  and TypeScript 6.0.3. Expo's dependency check passed. Git ignores
  `node_modules/`, `.expo/` and `.env`. Review database exclusions before Phase 4.
  Semih independently verified the installation in VS Code.
- [ ] 2.5 Understanding the generated files.
  - [x] 2.5.1 Semih answered all four `package.json` questions correctly and
    confirmed that `npm run` listed the expected scripts.
  - [x] 2.5.2 Semih verified Expo 58.1.5 and confirmed why `package-lock.json`
    records exact dependency versions for reproducible installs with `npm ci`.
  - [x] 2.5.3 Semih verified the expected `npx expo config --type public` output
    and confirmed why sensitive information must stay out of `app.json`.
  - [x] 2.5.4 Semih answered all seven TypeScript questions correctly, ran
    `npx tsc --showConfig` and verified that the `AppTabs` import opens
    `mobile/src/components/app-tabs.tsx` in VS Code.
  - [x] 2.5.5 Semih traced Home and Explore to their screen files and confirmed
    how file paths define routes and tab labels control the displayed text.
  - [x] 2.5.6 Semih completed all three exercises on components, hooks and shared
    constants. We reviewed how `useColorScheme()` reports the device preference,
    `useTheme()` selects a palette and `mobile/src/constants/theme.ts` defines its colours.
  - [ ] 2.5.7 Review assets, scripts and remaining project files.

### Setup checks to revisit

- Before the first server start, plain `tsc --noEmit` reported two CSS import errors.
  `tsc --noEmit --types expo/types` passed. After Expo generates `expo-env.d.ts`
  in Step 2.6, rerun `npx tsc --noEmit` in `mobile/`.
- npm reported three moderate findings through `expo → @expo/fingerprint → minimatch`.
  Recheck for a compatible update. The proposed forced fix would downgrade Expo to SDK 52.

## Phase 1 — Planning and requirements

Semih confirmed completion.

- [x] 1.1 Personal use only. No distribution or public release.
- [x] 1.2 Functional choices recorded.
- [x] 1.3 Six [non-functional requirements](ROADMAP.md#approved-non-functional-requirements) approved.
- [x] 1.4 First version approved. CSV export is out of scope.
- [x] 1.5–1.6 [Home and History design](ROADMAP.md#interface-direction) approved.
  Home uses stacked cards, teal for vape puffs and indigo for cigarettes.
- [x] 1.7 [Single-table SQLite design](ROADMAP.md#approved-mvp-database) approved.
- [x] 1.8 [Technology stack and architecture](ROADMAP.md#approved-technology-stack) approved.
- [x] 1.9 [MVP test plan](ROADMAP.md#approved-mvp-test-plan) approved.
- [x] 1.10 Final documentation reviewed and approved.

## Next session

Semih wants a practical way to work towards quitting and to learn mobile development.
Keep explanations short, teach one concept at a time and avoid long questionnaires.
Use [the approved first version](ROADMAP.md#first-useful-version) as the starting
point. The detailed feature list is available for reference when needed.

Windows 10 and iPhone 14 Pro Max. Git, GitHub, VS Code and Codex are configured.
The SQLite schema and sample undo query passed in-memory checks with synthetic
data. The starter has yet to run on the iPhone. The Phase 2 goal is to
run an Expo starter app on the iPhone and verify that a small edit appears.

## File and Git permissions

Semih authorised ongoing updates to ROADMAP.md and PROGRESS.md only. Follow
[AGENTS.md](AGENTS.md) for other changes. Wait for explicit instructions before
each commit and push. Commit or push only reviewed changes. If the same message
includes new decisions, finish the requested Git operations first, then record
the new decisions locally for review. Keep commit messages short and specific.

## Original Phase 2 handover prompt

> I confirmed Phase 1 is complete. Begin Phase 2 — Development environment setup.
> Read AGENTS.md, PROGRESS.md and the approved MVP and stack in ROADMAP.md.
> Guide me from Windows 10 to running an Expo TypeScript starter app on my
> iPhone 14 Pro Max. Start by checking Node.js and npm in PowerShell.
> Teach one step at a time. Explain why, what to expect and how to verify it.
> Preserve the existing repository. Follow the file and Git permissions above.
> Stop after verifying a small edit on the phone and wait for my confirmation.
