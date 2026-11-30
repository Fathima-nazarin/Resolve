# Resolve

Resolve is a local-first tracker for measurable New Year resolutions and daily habits. Record progress toward goals, keep dated entries, and check off daily habits in one place.

Resolve is currently a contribution-oriented development version and is not intended for production use.

## Features

- Create, edit, archive, restore, and delete resolutions with measurable targets.
- Log dated progress, edit or delete entries, and review entry history.
- Create, edit, archive, restore, and delete daily habits, optionally linked to a resolution.
- Check off or undo a habit once per local calendar day.
- Store application data locally in the browser with IndexedDB.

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

Resolve is part of FOSSSoC-S1. See CONTRIBUTING.md for project conventions, setup, and the pull request workflow. Browse the GitHub Issues tab for individual bug descriptions and contribution tasks. Discuss scope in an issue before making broad changes, and include tests for changes to calculations, persistence, or user workflows.

### Known Bugs & Contribution Opportunities

This project is part of FOSSSoC-S1 and contains known and intentionally introduced bugs, logical inconsistencies, UI issues, and areas for improvement. Contributors are encouraged to identify, investigate, and resolve these issues.

Participants can also propose new features and improvements by opening GitHub issues for maintainer review.

See the GitHub Issues tab for individual bug descriptions. Issue descriptions explain the observed behavior; investigate the code and tests before proposing a change.

## License

Resolve is licensed under the MIT License. See LICENSE.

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
3. Verify all checks locally (`npm run lint`, `npm run typecheck`, `npm test`, `npm run test:e2e`, `npm run build`).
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
