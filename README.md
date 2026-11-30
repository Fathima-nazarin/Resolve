# Resolve

Resolve is a local-first New Year resolution companion. Track measurable goals and daily habits, reflect on progress through recurring check-ins, and get gentle encouragement from Glop, the pixel-art FOSSSoC mascot.

Resolve is currently a contribution-oriented competition build. The local-first app is a foundation for a later community release; background reminders, cross-device sync, and server-backed features are not included in this competition version.

## Features

- Create, edit, archive, restore, and delete resolutions with measurable targets.
- Log dated progress, edit or delete entries, and review entry history.
- Create, edit, archive, restore, and delete daily habits, optionally linked to a resolution.
- Check off or undo a habit once per local calendar day.
- Store application data locally in the browser with IndexedDB.
- Save personal progress reviews with a 1–5 rating, reflection, and next small step.
- Show Glop throughout the experience and in browser notifications.
- Offer a weekly check-in reminder when the app is opened (with notification permission); browsers do not deliver these reminders while the app is closed in this local-only build.
- Keep the competition version local-first, without accounts, a server, or cloud sync.

## Tech stack

- React and TypeScript
- Vite
- React Router
- Dexie and IndexedDB
- Vitest, Testing Library, and Playwright

## Installation and setup

Requirements: Node.js 22.12 or newer in a supported release line, and npm.

    npm ci
    npx playwright install chromium
    npm run dev

Vite prints the local development URL after startup.

## Development and testing commands

    npm run dev          # Start the development server
    npm run lint         # Run ESLint
    npm run typecheck    # Run TypeScript checks
    npm test             # Run unit tests
    npm run test:e2e     # Run Playwright browser tests
    npm run build        # Type-check and create a production build
    npm run preview      # Preview the production build locally

## Project structure

- src/features — dashboard, resolution, and habit screens
- src/domain — shared types, date handling, validation, and progress calculations
- src/data — Dexie database and repository operations
- src/components — shared interface components
- e2e — Playwright workflows
- .github/workflows — CI and GitHub Pages workflow

## Local data and limitations

Resolve stores records in IndexedDB in the current browser profile. Data remains on that device and browser profile; it is not backed up or synchronized to an account or server. Clearing the browser's site data removes it. Habit check-ins use local calendar dates. Use the same browser profile to access the same local data.

## Contributing

Resolve is part of FOSSSoC-S1. See CONTRIBUTING.md for project conventions, setup, contributor recognition, and the pull request workflow. See DCO.md for the contribution sign-off, CONTRIBUTORS.md for recognition, and BRANDING.md for mascot and brand usage notes. Browse the GitHub Issues tab for individual bug descriptions and contribution tasks. Discuss scope in an issue before making broad changes, and include tests for changes to calculations, persistence, or user workflows.

### Known Bugs & Contribution Opportunities

This project is part of FOSSSoC-S1 and contains known and intentionally introduced bugs, logical inconsistencies, UI issues, and areas for improvement. Contributors are encouraged to identify, investigate, and resolve these issues.

Participants can also propose new features and improvements by opening GitHub issues for maintainer review.

See the GitHub Issues tab for individual bug descriptions. Issue descriptions explain the observed behavior; investigate the code and tests before proposing a change.

## Copyright and license

Copyright © 2026 FOSS TKMCE and the respective contributors. Resolve software is licensed under the MIT License; see `LICENSE`. Contributors retain copyright in their original contributions and submit them for distribution under the project license. The repository uses the Developer Certificate of Origin (DCO), not a blanket copyright assignment. Project names, logos, and mascot artwork may have separate rights; see `BRANDING.md` and preserve asset attributions. Competition awards and contributor recognition are administered separately from copyright ownership.

## Expanded companion features

- **Glop Coach** (`#/coach`) provides category-aware, non-medical habit-building suggestions for health, fitness, nutrition, hydration, learning, and productivity goals. Advice is deterministic and works offline; it is not an AI service.
- **Insights** (`#/insights`) summarizes recent habit check-ins, today's completion, resolution count, and reflection ratings from local records.
- **Settings & privacy** (`#/settings`) lets users configure the in-app reminder cadence, request browser notification permission, export a JSON backup, and merge a backup into the current local database.
- Reminder cadence defaults to seven days and can be set to 3, 7, 14, or 30 days. Browser delivery still depends on opening the app; reliable closed-app scheduling requires a hosted service worker/push backend and is intentionally deferred.
- Backup import merges records by ID; it does not erase unrelated local records. Export backups may contain personal reflections, so store them securely.

## Community-release roadmap

The competition build remains local-first. Optional account-based cloud sync, cross-device conflict resolution, server-scheduled push notifications, and hosted AI coaching are not activated here. Those require an explicitly designed backend, authentication, consent, retention policy, and security review before public deployment.

---

## 🚀 FOSSSoC Season 1 Contribution Guidelines

This repository is an official project for **FOSSSoC Season 1 (December Phase: Dec 1 – Dec 31)** hosted by **[TKM FOSS](https://github.com/tkmfoss)**.

- 📋 **Active Issues:** Browse open challenges on the [Issues Tab](https://github.com/tkmfoss/Resolve/issues) (tagged `soc-s1`).

### 1. How to Claim an Issue
1. Browse open issues tagged with `soc-s1`.
2. Comment `/claim` on an unassigned issue.
3. Our automated bot will assign you if you meet the eligibility criteria.
4. 🛡️ **Author Priority (24h):** Issue authors get 24 hours of exclusive first rights to claim their own newly reported issue (unless they comment `/pass` or it is tagged `up-for-grabs`).
5. ⚠️ **1-Issue Rule:** You can only have **ONE active claimed issue at any time** across all FOSSSoC repositories. You must have your pull request merged or closed before claiming another.
6. ⏳ **Tiered Inactivity Window:** You have **3 days (72 hours)** for Easy issues, and **5 days (120 hours)** for Medium and Hard issues to open a pull request. If no PR is opened in time, the bot automatically unassigns the issue.

### 2. How to Submit Your Solution
1. Fork this repository to your personal GitHub account.
2. Create a descriptive branch from `main` (e.g., `fix/habit-streak-reset`).
3. Verify checks locally (`npm run lint`, `npm run typecheck`, `npm test`, `npm run build`).
4. Open a Pull Request targeting `main` of `tkmfoss/Resolve`.
5. 🔗 **CRITICAL:** Include `Fixes #<issue_number>` in your pull request description (e.g., `Fixes #1`). This automatically links the issue, closes it upon merge, and ensures the automated leaderboard tracks your score!

### 3. Scoring & Points

| Difficulty | Tag | Points | Description |
|---|---|---|---|
| 🟢 Easy | `level:easy` | **10 pts** | Localized UI fixes, minor validation, docs/tests |
| 🟡 Medium | `level:medium` | **25 pts** | Feature workflows, date edge cases, Dexie persistence |
| 🔴 Hard | `level:hard` | **50 pts** | Complex domain calculations, E2E coverage, major flows |

- ⚡ **Early Bird Bonus:** **+5 bonus points** on your earliest scored PR opened during Week 1 (December 1 – December 7).
- 🌟 **Quality Bonus:** **+5 bonus points** for clean, well-tested code with thorough PR descriptions (awarded via `quality:excellent` label).
- 🛑 **Repository Cap:** Maximum of **5 scored PRs** per repository.
