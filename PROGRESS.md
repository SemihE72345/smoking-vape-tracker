# Project progress

## Resume here

**Phase 2 — Development environment setup** is complete. Semih stopped Metro
and confirmed completion. Use the [Phase 3 handover prompt](#phase-3-handover-prompt)
in a fresh project chat.

## Phase 2 — Development environment setup

- [x] 2.1 Semih verified Node.js v24.19.0 and npm 11.17.0 in VS Code PowerShell.
- [x] 2.2 Semih installed Expo Go, signed in and confirmed both devices share a local network.
  Use the same Expo account in Expo CLI when starting the development server.
- [x] 2.3 Semih approved a single repository with the Expo app in `mobile/`.
- [x] 2.4 Created the default SDK 58 starter with `--no-agents-md` and installed
  dependencies with npm. Expo 58.1.5, Expo Router 58.1.2, React Native 0.88.2
  and TypeScript 6.0.3. Expo's dependency check passed. Git ignores
  `node_modules/`, `.expo/` and `.env`. Review database exclusions before Phase 4.
  Semih independently verified the installation in VS Code.
- [x] 2.5 Understanding the generated files.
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
  - [x] 2.5.7 Semih traced the icon variants, inspected the reset script and
    verified the Git ignore rules. We reviewed all nine knowledge check answers.
- [x] 2.6 Start the development server.
  - [x] 2.6.1 Semih signed in to Expo CLI, verified the username with
    `npx expo whoami` and confirmed that Expo Go uses the same account.
  - [x] 2.6.2 Semih completed all three exercises and explained Metro's bundling
    stages, the local connection to Expo Go and Fast Refresh.
  - [x] 2.6.3 Semih ran `npm start` and saw the QR code without warnings or errors.
    The local server responded on port 8081 and offered an Expo Go link for iOS.
  - [x] 2.6.4 Semih completed all three terminal exercises and the eight questions.
    Metro was running and the iPhone had yet to scan the QR code.
  - [x] 2.6.5 Semih independently ran `npx tsc --noEmit` after Metro started.
    No diagnostics appeared and `$LASTEXITCODE` returned 0. Both CSS errors
    cleared once `expo-env.d.ts` referenced Expo's type declarations.
- [x] 2.7 Semih opened the starter in Expo Go on the iPhone 14 Pro Max.
  Home loaded, Explore opened and scrolled, and returning to Home worked without errors.
- [x] 2.8 Semih verified Fast Refresh twice on the iPhone. Saving a temporary
  Home heading and restoring the original both updated the screen automatically.
  `mobile/src/app/index.tsx` matches the committed version. The final TypeScript
  check passed with exit code 0.
- [x] 2.9 Reviewed the [Phase 2 objective](ROADMAP.md#development-phases) and
  recorded the results. Semih can run the starter from Windows, explain how
  Metro delivers changes to Expo Go and verify a saved edit on the iPhone.
- [x] Semih reviewed the results and confirmed Phase 2 is complete.

### Run the starter again

1. From the repository root, run `cd mobile` and then `npm start`.
2. Keep Metro running. On the same local network, use the iPhone Camera to
   scan the QR code and open Expo Go. Check that Home and Explore both load.
3. To check types, run `npx tsc --noEmit` in a second terminal in `mobile/`.
   Expect no diagnostics and exit code 0.
4. When finished, press Ctrl+C in the Metro terminal.

### Setup checks to revisit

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
data. The Expo starter and Fast Refresh both worked on the iPhone. The starter
still uses Home and Explore. Tracker screens and SQLite integration remain ahead.

## File and Git permissions

Semih authorised ongoing updates to ROADMAP.md and PROGRESS.md only. Follow
[AGENTS.md](AGENTS.md) for other changes. Wait for explicit instructions before
each commit and push. Commit or push only reviewed changes. If the same message
includes new decisions, finish the requested Git operations first, then record
the new decisions locally for review. Keep commit messages short and specific.

## Phase 3 handover prompt

> I confirmed Phase 2 is complete. Begin Phase 3 — Core application and navigation.
> Read AGENTS.md, PROGRESS.md and the approved MVP, interface and architecture
> in ROADMAP.md. The Expo starter in mobile/ ran on my iPhone 14 Pro Max from
> Windows 10. TypeScript and Fast Refresh passed. Metro is stopped.
> Start by walking me through what to keep or change in the Home and Explore
> starter tabs for our approved Home and History design. Use synthetic data.
> Teach one step at a time and explain how to verify each change. Ask before
> changing any files except ROADMAP.md and PROGRESS.md. Wait for explicit
> instructions to commit or push reviewed changes.

## Original Phase 2 handover prompt

> I confirmed Phase 1 is complete. Begin Phase 2 — Development environment setup.
> Read AGENTS.md, PROGRESS.md and the approved MVP and stack in ROADMAP.md.
> Guide me from Windows 10 to running an Expo TypeScript starter app on my
> iPhone 14 Pro Max. Start by checking Node.js and npm in PowerShell.
> Teach one step at a time. Explain why, what to expect and how to verify it.
> Preserve the existing repository. Follow the file and Git permissions above.
> Stop after verifying a small edit on the phone and wait for my confirmation.
