# Project progress

## Resume here

**Phase 3 — Core application and navigation** is in progress. Steps 3.1–3.6
are complete. After verifying the Step 3.6 milestone on `origin/main` and a
clean working tree, continue **3.7 — Introduce React state and event handling**
in a fresh chat. See the [Step 3.7 handover](#step-37-handover).

Semih prefers fewer knowledge checks. Keep the practical exercises and
review his code and test results. Save questions for new concepts, design
decisions or troubleshooting. Skip repeated recall questions after routine edits.

## Phase 3 — Core application and navigation

- [x] Semih approved the [11-step plan](ROADMAP.md#approved-phase-3-plan) and
  [preliminary file decisions](ROADMAP.md#phase-3-starter-file-decisions).
- [x] 3.1 Review and simplify the Expo starter.
  - [x] Reviewed the starter source, navigation, configuration and dependencies.
    The working tree was clean before the documentation update.
  - [x] Exercise 3.1.1, Steps 1–3. Semih inspected the source tree and imports,
    then traced `AnimatedIcon`, `HintRow`, `Collapsible` and `ExternalLink`.
    We reviewed platform-specific files, props and the boolean state in `Collapsible`.
  - [x] Semih agreed to remove `Collapsible` during cleanup and reconsider it
    when designing History in 3.9. No application files have changed.
  - [x] Exercise 3.1.1, Step 4. Semih chose Option A. During cleanup, remove
    the starter documentation links and imports from `explore.tsx` and
    `app-tabs.web.tsx`. Verify no callers remain before removing `external-link.tsx`.
  - [x] Reviewed all six knowledge check answers. We covered navigation,
    shared dependencies, splash screen behaviour, theming and how refactoring
    preserves observable behaviour. Semih explained how small changes help
    isolate errors.
  - [x] Semih approved removing only the “Fresh start” hint as the first edit.
  - [x] Exercise 3.1.2a, Steps 1–2. Semih started Metro and verified all three
    hints on the iPhone. Home → Explore → Home worked without errors.
  - [x] Exercise 3.1.2a, Step 3. Reviewed Semih's diff in `mobile/src/app/index.tsx`.
    Only the four lines for “Fresh start” were removed. Semih explained why
    the two remaining rows still need the `HintRow` import.
  - [x] Exercise 3.1.2a, Step 4. Semih confirmed the expected Home screen after
    Fast Refresh and successful navigation to Explore and back. We reviewed
    how regression testing can catch issues outside the edited screen.
  - [x] Exercise 3.1.2a, Step 5. Codex ran the local TypeScript compiler with
    `--noEmit` in `mobile/` (exit code 0, no diagnostics). The final application
    diff contained only the four deleted lines for “Fresh start”.
  - [x] Exercise 3.1.2b. Semih removed the heading, remaining hints and their
    container. He confirmed the logo and welcome text moved to the centre
    on the iPhone and spotted the unused `HintRow` import and `getDevMenuHint`
    function in VS Code. Reviewed the diff. TypeScript passed with exit code 0.
  - [x] Exercise 3.1.2c. Semih traced the imports and removed `getDevMenuHint()`.
    Verified that `HomeScreen` still uses `Platform` and `ThemedText`.
    TypeScript passed with exit code 0.
  - [x] Semih confirmed Home was unchanged after removing the helper and that
    VS Code greyed out `Device` and `HintRow`. Reviewed the subsequent removal of
    both imports. The component file and package remain present. TypeScript
    passed with exit code 0. We distinguished imports from inheritance.
  - [x] Exercise 3.1.2c complete. Semih confirmed that VS Code removed both
    imports automatically and the iPhone still showed the Expo logo and
    welcome heading without errors.
  - [x] Exercise 3.1.2d. Semih removed the unused `code` and `stepContainer`
    styles and explained why `Spacing` is still needed. He confirmed the logo
    and welcome text remained centred on the iPhone without errors. Verified
    the four remaining styles and a TypeScript exit code of 0.
  - [x] Exercise 3.1.2e. Verified that Semih removed `AnimatedIcon` and its
    import from Home. `_layout.tsx` still renders `AnimatedSplashOverlay`.
    TypeScript passed with exit code 0.
  - [x] On full reload, Semih saw the brief startup animation followed by the
    centred welcome heading without the Home logo. Home → Explore → Home
    worked without errors.
  - [x] Exercise 3.1.2f. Semih changed the Home heading to “Today” and
    confirmed it was centred on the iPhone with no errors.
  - [x] Exercise 3.1.2g. Reviewed the full Home diff. The safe area, themed
    components and spacing remain intact. TypeScript passed with exit code 0.
    The web-only Expo badge remains for later cleanup.
  - [x] Exercise 3.1.3, Step 1. Semih removed all five collapsible sections,
    their container, two imports and four styles. He verified Explore and
    navigation in both directions on the iPhone. TypeScript passed with exit code 0.
  - [x] Exercise 3.1.3, Step 2. Semih removed the description, documentation
    button and unused imports and styles. He cleared trailing whitespace
    manually and verified the Explore heading and both tabs on the iPhone.
    TypeScript and `git diff --check` passed.
  - [x] Exercise 3.1.4. Semih removed both `WebBadge` references and unused
    imports. Only Explore still needs `Platform` for `Platform.select`. Semih
    verified both screens and tab navigation on the iPhone. TypeScript and
    `git diff --check` passed. The unused badge component remains for cleanup.
  - [x] Exercise 3.1.5. Semih removed the custom splash overlay, manual splash
    hold and both imports. A full reload reached Today without the animation
    and both tabs worked on the iPhone. TypeScript and `git diff --check` passed.
  - [x] Exercise 3.1.6. Semih restored the final newline in `_layout.tsx`,
    deleted the six unused files and empty `ui` folder, and verified a full
    reload and both tabs. No stale source references remained. TypeScript
    and `git diff --check` passed.
  - [x] 3.1.7 Semih removed the web starter branding, Docs button and unused
    external link component. Both routes and `props.children` remain intact.
    No source references to `ExternalLink` remain. TypeScript and
    `git diff --check` passed. Semih verified both iPhone tabs. The browser
    version has not been tested.
  - [x] 3.1.8 Part A. Semih deleted the eight demo images. After a full reload
    he verified Today, both tab icons and navigation. Confirmed all configured
    assets, iOS icon layers and tab icon variants remain. TypeScript and
    `git diff --check` passed.
  - [x] 3.1.8 Part B. Semih removed the reset script, npm entry and README
    instructions. Both Semih and Codex verified the five remaining commands
    with `npm run`. Semih reported the app still worked without errors.
  - [x] 3.1.9 Reviewed the changes and checked for stale references under
    `mobile/`. All 15 asset paths checked were present. TypeScript and
    `git diff --check` passed. Dependencies and the lockfile are unchanged.
  - [x] 3.1.9 Semih restarted Metro and reopened Expo Go on the iPhone.
    Today and Explore displayed correctly, both tab icons were visible and
    Home → Explore → Home worked without errors. The final TypeScript and
    Git whitespace checks passed.
- [x] 3.2 Establish the application structure.
  - [x] 3.2.1 Semih approved the [directory responsibilities and naming conventions](ROADMAP.md#approved-application-structure-and-naming).
    Introduce files as needed. SQLite remains in Phase 4.
  - [x] 3.2.2 Semih chose Option B. Start with individual timestamped events
    in memory and derive both counts. Use practical design challenges drawing
    on Semih's JavaScript and SQL experience.
  - [x] 3.2.3 Semih designed `findUndoEventId` for reuse in 3.8. Filter by
    recorded local date and type, sort the filtered copy by instant then ID
    descending, and return the first ID or `null`. After correcting the
    `eligibleEvents` declaration in memory, strict TypeScript and eight synthetic
    cases passed, including tied timestamps, different offsets and unchanged
    input. No app code was added.
  - [x] 3.2.3 Semih approved the [event model](ROADMAP.md#phase-3-event-model)
    and the responsibilities for logging, derived counts, undo and shared
    state. The reviewed architecture was committed and pushed as `bfc8951`.
- [x] 3.3 Configure Home and History navigation.
  - [x] 3.3.1 Semih renamed the route, component and heading and updated the
    native and web tabs. Home → History → Home passed on the iPhone and
    TypeScript passed. The old icon stayed in place until 3.3.2.
  - [x] 3.3.2 Semih set the History icon to `clock.arrow.circlepath` on iOS
    and `history` on Android. After a full reload he verified the clock icon
    and both tabs on the iPhone. TypeScript passed.
  - [x] 3.3.2 Semih verified the filled Home icon when selected, its outline
    when History is selected, the History clock and both tabs on the iPhone
    after a full reload. TypeScript passed. No tab PNG references remain.
  - [x] 3.3.2 Semih removed all six starter tab PNGs and the `tabIcons` folder.
  - [x] 3.3.3 Semih restarted Metro and reopened Expo Go. Today and History
    appeared with the correct tab labels and icons. Both directions of
    navigation worked without errors on the iPhone.
  - [x] 3.3.3 TypeScript passed. Expo's generated routes include `/history`
    and exclude `/explore`. No old tab image references remain. All nine
    configured asset paths and icon resources were present. Android and
    browser navigation have not been tested at runtime.
- [x] 3.4 Establish the visual theme.
  - [x] 3.4.1 Added teal for vape puffs and indigo for cigarettes to both
    palettes. Verified both keys in `ThemeColor` and checked text contrast.
  - [x] 3.4.2 Reviewed padding, margins and gaps. Kept the existing spacing scale.
  - [x] 3.4.3 Added `count`, `cardTitle` and `buttonLabel`. TypeScript passed.
    Semih confirmed matching screen headings and working navigation on the iPhone.
  - [x] 3.4.4a–b Reviewed temporary Home previews with 24 synthetic puffs and
    3 cigarettes. Both appearances were readable. Switching from dark to light
    updated Home without a reload.
  - [x] 3.4.4c Completed text scaling tests. The largest standard size passed.
    At maximum accessibility size, the temporary Home preview failed. Today
    and Log cigarette were unreachable, Home could not scroll, and the tab bar
    obscured part of the cigarette count. History's heading remained visible
    and navigation worked. Semih restored his usual text size and deferred
    the decision on large-text layout changes to future development.
  - [x] 3.4.4d Semih verified on the iPhone that Home, History and the native
    tab bar updated automatically when switching appearances. Navigation
    worked in both modes without errors or manual reloads.
  - [x] 3.4.4e Semih removed both previews and the temporary style. Home
    matches the Step 3.3 version. TypeScript and `git diff --check` passed.
    After restarting Metro, Semih verified Today, History, both native tab
    icons, appearance switching and navigation on the iPhone without errors.
- [x] 3.5 Build the Home screen layout.
  - [x] 3.5.1 Reviewed the Home layout. Semih chose Option A, with Today
    aligned to the left edge of the stacked cards. Centre the content inside
    each card, with the teal vape card above the indigo cigarette card.
  - [x] 3.5.2 Semih removed the hero wrapper and duplicate horizontal padding.
    He verified Today at the top left and working navigation on the iPhone.
    TypeScript and `git diff --check` passed.
  - [x] 3.5.3 Semih corrected the heading indentation and added the vape
    card with a centred label and a teal synthetic count of 24. The dark-mode
    screenshot showed equal side margins. Semih verified both appearances
    and navigation on the iPhone. TypeScript and `git diff --check` passed.
  - [x] 3.5.4 Semih added the cigarette card with an indigo synthetic count
    of 3. Both cards now share one `cardContainer`. The iPhone screenshots
    confirmed that the gap decreased from 24 to 16 points and both cards
    retained identical dimensions. TypeScript and `git diff --check` passed.
  - [x] 3.5.5 Semih reported that all four synthetic count pairs passed
    (0/0, 1/9, 100/99 and 1000/100). At his usual text size, the baseline
    and Test D screenshots showed identical 1,146 × 374 px cards, 72 px
    side margins and a 48 px gap. Both counts stayed centred on one line.
    Verified that the source again uses 24 and 3. TypeScript
    and `git diff --check` passed. No layout changes were needed.
  - [x] 3.5.6 After restarting Metro, Semih confirmed a fresh iPhone launch,
    the stacked cards clear of the safe area and tabs, Home → History → Home
    navigation and automatic appearance changes on both screens. TypeScript
    and `git diff --check` passed. Only Home and this progress record changed.
    The maximum accessibility text size test from 3.4 was not repeated.
- [x] 3.6 Build a reusable consumption card.
  - [x] 3.6.1 Semih designed the required title, count and theme colour props.
    Home controls the layout and spacing between cards.
  - [x] 3.6.2 Semih created `consumption-card.tsx` with four imports and
    `ConsumptionCardProps`. TypeScript passed. In-memory checks accepted both
    sample cards and rejected a string count, a missing count and an invalid
    colour. Home is unchanged.
  - [x] 3.6.3 Semih implemented the named export with destructured props and
    the existing card style. Home is unchanged. TypeScript passed. In-memory
    JSX checks accepted both categories and zero, and rejected a string count,
    an invalid colour and each missing prop. Rendering awaits integration.
  - [x] 3.6.4 Home renders two sibling `ConsumptionCard` instances in one
    container. The card style matches Step 3.5. The dark-mode comparison
    matched the baseline below the status bar. Semih verified both appearances,
    navigation and an unchanged layout after removing the extra wrapper.
    TypeScript and `git diff --check` passed.
  - [x] 3.6.5 Design and add the recording and undo controls.
    - [x] 3.6.5a Semih chose a wide, category-coloured “+ Log” button and a
      smaller neutral “Undo” button side by side. Both cards use the same
      visible labels. Keep the category clear in each VoiceOver label.
    - [x] 3.6.5b Semih added required `onLog`, `onUndo` and `canUndo` props
      and supplied temporary callbacks from Home. He confirmed the UI stayed
      unchanged. TypeScript and whitespace checks passed. In-memory tests
      verified each callback printed its own message once when invoked.
    - [x] 3.6.5c Semih added the shared “+ Log” button. The dark-mode
      screenshot shows matching 350 × 48 point buttons. TypeScript and
      whitespace checks passed. In-memory checks verified both palettes
      and one correct console message per callback invocation. Semih fixed
      the indentation and confirmed all six iPhone checks passed, including
      light mode, category-specific callbacks, repeated taps, unchanged
      counts and navigation.
    - [x] 3.6.5d Semih connected each neutral “Undo” button to `onUndo`.
      Both rows measured 228 × 48 points for “+ Log” and 114 × 48 points
      for “Undo” with an 8-point gap. Semih confirmed all eight iPhone
      tests passed. TypeScript and whitespace checks passed.
    - [x] 3.6.5e Semih added pressed feedback and disabled Undo using
      `canUndo`. All ten iPhone tests passed. Only the cigarette Undo button
      changed in the card area of the dark-mode screenshot. Both cards are
      back to `canUndo={true}`. TypeScript, whitespace checks and 16 in-memory
      combinations of appearance, category, availability and press state passed.
    - [x] 3.6.5f Semih restarted Metro and confirmed all eight regression
      tests passed on the iPhone. These covered launch, layout, independent
      callbacks, repeated taps, pressed feedback and disabled Vape Undo,
      both appearances, navigation and final code and Git checks. Both
      `canUndo` props are restored to `true`. TypeScript and whitespace
      checks passed.
- [ ] 3.7 Introduce React state and event handling.
- [ ] 3.8 Implement temporary undo.
- [ ] 3.9 Build History with synthetic data.
- [ ] 3.10 Share temporary data between screens and verify the
  [sample walkthrough](ROADMAP.md#interface-direction).
- [ ] 3.11 Test, review and document the results.
- [ ] Semih explicitly confirms Phase 3 is complete before Phase 4 begins.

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
data. Home shows two stacked cards with static synthetic counts of 24 vape
puffs and 3 cigarettes. History remains a placeholder. SQLite integration
remains scheduled for Phase 4.

## File and Git permissions

Semih authorised ongoing updates to ROADMAP.md and PROGRESS.md only. Follow
[AGENTS.md](AGENTS.md) for other changes. Wait for explicit instructions before
each commit and push. Follow the [step and phase review workflow](ROADMAP.md#step-and-phase-review).
Record completion and the next starting point before the final review. If
approval arrives with changes to the reviewed scope, update the review first.
Keep commit messages short and specific.

## Step 3.7 handover

Continue in a fresh chat from Step 3.7. Read AGENTS.md, this progress record,
the [Phase 3 event model](ROADMAP.md#phase-3-event-model) and the
[review workflow](ROADMAP.md#step-and-phase-review). Semih writes the app
code. Explain one practical exercise at a time, then review his edits and tests.

Home supplies two `ConsumptionCard` instances with synthetic counts of 24 and 3.
The four callbacks currently print category-specific messages. The card handles
presentation, pressed feedback and disabled Undo. History is a placeholder.

Start with a read-only walkthrough of Home's callbacks and React state.
Use one in-memory array of synthetic events owned by Home. Explain how
functional state updates handle rapid taps, how increasing numeric IDs
distinguish events, and how to derive today's counts by type and recorded
local date. Each tap on “+ Log” will append one event with an offset-aware
timestamp. Keep undo confirmation and removal in 3.8, shared screen state in
3.10 and SQLite in Phase 4. Wait for explicit confirmation before Phase 4.

## Step 3.4 handover

> Continue Phase 3 at Step 3.4, establishing the visual theme. Read AGENTS.md,
> PROGRESS.md and the interface, event model and review workflow in ROADMAP.md.
> I use Windows 10, VS Code, Expo SDK 58 in `mobile/` and Expo Go on my
> iPhone 14 Pro Max. Steps 3.1–3.3 are complete. Home shows Today and the
> History screen is a placeholder. Both tabs use native icons. TypeScript
> and the fresh iPhone launch passed after the old tab PNGs were removed.
>
> Start by reviewing `mobile/src/constants/theme.ts`, `use-theme.ts`,
> `themed-text.tsx` and `themed-view.tsx`. Help me choose accessible teal
> for vape puffs and indigo for cigarettes in both light and dark appearance.
> Discuss contrast, spacing and typography before edits. We'll build the
> Home layout in 3.5. Keep synthetic events in memory and SQLite in Phase 4.
>
> Mentor me through practical tasks. Let me write the app code and review
> my changes. Ask before editing anything except ROADMAP.md and PROGRESS.md.
> Use fewer recall questions. Review each complete numbered step including
> its completion record before requesting explicit commit and push approval.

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
