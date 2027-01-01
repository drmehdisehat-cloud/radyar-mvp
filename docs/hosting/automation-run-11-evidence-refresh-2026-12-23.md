# Dadyar automation run 11 — evidence refresh — 2026-12-23 03:12 +0330

## Branch and exact-head evidence

- Target branch: `dadyar/ai-chat-private-20261101`.
- Latest base SHA evidenced by open PR bases and branch workflow runs: `c027336157c65d78ce8f48032340662d52f26ff5`.
- Commit message: `fix(preview): correct escaped regexes in offline contract tests`.
- Branch search confirms the target branch exists.
- Do not treat PR #17's older head `0246d547b7ac79df308e619604e91ac0706adea0` as current.
- PR #17 has no submitted reviews and no inline review threads.

## Exact SHA workflow evidence

For `c027336157c65d78ce8f48032340662d52f26ff5`:
- Push run 48400545231 — public-only preview artifact workflow — completed SUCCESS.
- Its `build-public-preview` job completed SUCCESS. Steps 4–17 all completed SUCCESS, including syntax, history secret-signature audit, contract tests, release-blocker assertion, Chromium/mobile browser gates, offline package build, integrity manifest, local HTTP subpath, ZIP verification and upload.
- Its `roundtrip-verify` job completed SUCCESS. Download by exact artifact ID and round-trip manifest verification completed SUCCESS.
- Push run 48400545727 — stage-0 experimental CI — completed SUCCESS.
- PR-event runs 48400560690, 48400557475 and 48400558037 — completed SUCCESS.

## Artifact retention correction

A fresh artifact-list query for run 48400545231 on 2026-12-23 returned an empty artifact list. The workflow logs/step summaries prove upload and round-trip succeeded at run time, but the artifact is no longer currently retrievable through the artifact listing. Do not reuse an old artifact link or claim it is presently downloadable. A new push on the target branch is required to produce a fresh review artifact.

## Historical cheque control

- Commit `4d4f7530c47f438a1d89e18afef246cec026391f` was fetched and its diff confirms the synthetic cheque export acknowledgement gate test changes.
- Push workflow run `42206234440` is completed SUCCESS for that historical commit.

## PR and review status

- PR #71 head `efe1655c54d9a95b5d4930d0cd9ab66a99635421`; exact-head PR CI run `47656470732` completed SUCCESS. Reviews and threads for PR #17 are empty.
- PR #72 is closed without merge. Its stated test scope covers offline boundary/CSP/API absence, but it must not be treated as merged into the target branch.
- PR #17's old head CI runs `44201957010`, `44201954212`, `44201954123` are historical, not exact-head proof for current branch SHA.

## Release boundary

- The public preview workflow is a review-artifact build, not deployment.
- Artifact was uploaded and round-tripped at run time, but currently absent from artifact listing.
- No cPanel session or isolated IranHost sandbox is available in this run.
- Backup size 140.38 MB is not restore proof. Restore, isolated database health, destination SHA-256, live HTTPS/mobile/network checks, authenticated independent review and owner authorization remain unverified.
- No production files, main, DNS, production database, API or public AI chat were changed or enabled.

## Required next action

Create a fresh branch push to trigger a new exact-SHA public-only review artifact, then have an authorized IranHost operator restore the backup into an isolated root and separate database, verify health, install only the reviewed public payload, capture destination SHA-256 and HTTPS/mobile/network evidence, and obtain authenticated reviewer plus owner approval for that exact destination.
