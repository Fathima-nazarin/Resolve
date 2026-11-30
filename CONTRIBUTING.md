# Contributing to Resolve

Resolve is part of FOSSSoC-S1. Contributions should stay focused and preserve the competition repository's existing issues and intentionally introduced defects unless an issue or maintainer explicitly asks you to work on one.

## Development setup

1. Install Node.js 22.12 or newer in a supported release line and npm.
2. Run `npm ci`.
3. Start the app with `npm run dev`.

## Checks

Before opening a pull request, run:

    npm run lint
    npm run typecheck
    npm test
    npm run build

Describe the behavior changed and checks performed. Include screenshots when they help explain a UI change.

## Project conventions

- Keep persisted records and Dexie access in `src/data`.
- Keep shared types and pure calculations in `src/domain`.
- Group screen and workflow code by feature under `src/features`.
- Use explicit TypeScript types and retain strict checking.
- Keep habit check-ins separate from resolution progress.
- Use local `YYYY-MM-DD` strings for check-in days.
- Keep the competition build local-first. Do not add a backend, account system, analytics, paid APIs, or cloud sync without maintainer approval.
- Do not remove or silently repair known/intentional competition bugs. Work on the issue assigned to you and document what you changed.

## Contributor recognition and rights

- Contributions are credited in the repository's contributor history and, where appropriate, in `CONTRIBUTORS.md` or release notes.
- FOSSSoC-S1 competition recognition (including winner or special-contributor recognition) is decided by the event/maintainer team under the published competition rules. A leaderboard or commit count alone does not automatically determine authorship or copyright ownership.
- By submitting a contribution, you certify that you wrote it or have the right to submit it, and that you agree it may be distributed under the repository's MIT License. Include the sign-off line in each commit (`git commit -s`) to record the Developer Certificate of Origin (DCO).
- Contributors retain copyright in their original contributions. This project does not use a blanket copyright assignment. The MIT License grants the project and downstream users the permissions stated in that license.
- Do not submit third-party assets, fonts, code, or generated content unless its license/terms permit this use. Include required attribution and license details.

## Pull requests

Link the relevant issue, summarize the change, and list manual or automated checks. Keep pull requests focused; do not include unrelated formatting or generated build output. Maintainers may request clarification of provenance or licensing before merging.
