# Dadyar preview verification — run 13 — 2026-12-21

## Exact branch and head
- Repository: drmehdisehat-cloud/radyar-mvp (repository visibility: public).
- Branch: `dadyar/ai-chat-private-20261101`.
- Live branch ref fetched from GitHub: `7f30baf21c9dfe60f8487ecd416509bf66c9b5f7`.
- Commit parent: `b9766060ff2cb55c9324fa66d1b0b1a72abf7bdb`.
- Branch protection: disabled (`protected=false` in branch API response). Do not treat passing CI as branch protection or approval.

## Exact-head CI (GitHub API)
- Public preview workflow [50870707420](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50870707420): completed SUCCESS on exact head; jobs include `build-public-preview` and `roundtrip-verify`, both completed SUCCESS in check-runs.
- Stage-0 runs [50870721500](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50870721500), [50870721229](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50870721229), [50870718157](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50870718157), [50870707430](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50870707430): completed SUCCESS on exact head.
- The public-preview workflow runs all committed contract tests, Chromium/mobile gates, synthetic cheque E2E, offline/subpath checks, package/manifest verification and exact artifact-ID round-trip. CI proves package integrity, not host deployment.

## Exact public artifact
- Artifact ID: `17467729389`.
- Name: `dadyar-public-preview-review-7f30baf21c9dfe60f8487ecd416509bf66c9b5f7`.
- Size: 19,913 bytes.
- SHA-256: `9fa980cac5656172b86ac31f3d188dc148bbe21e352ef308268570840212ef57`.
- Created: 2026-12-21T18:36:11Z; expires: 2026-12-28T18:36:10Z; expired=false at verification.
- [Artifact page](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50870707420/artifacts/17467729389).
- Workflow uploads exactly two files from generated handoff: `public/index.html` and `public/INTEGRITY.json`. The handoff directory itself is not uploaded.
- Package builder source is `dadyar-preview/index.html`; the generated `public/index.html` is a build output, not a repository path. Do not look for or upload `public/index.html` directly from the repository.

## PR and historical anchor
- PR #17 is OPEN and Draft; exact head is `7f30baf21c9dfe60f8487ecd416509bf66c9b5f7`.
- PR #17 review submissions and inline review comments fetched from GitHub: both empty. Keep Draft; no approval or merge.
- Historical commit `4d4f7530c47f438a1d89e18afef246cec026391f` fetched; diff changes the synthetic cheque browser test to require explicit acknowledgement before export.
- Historical run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) fetched: completed SUCCESS; head_commit is `4d4f7530c47f438a1d89e18afef246cec026391f`; `verify-existing-frontend` completed SUCCESS.

## Preview/legal safety boundary
- Source UI: `dadyar-preview/index.html`; local-only, synthetic cheque scenario, free-question field, local multi-topic hints and local export acknowledgement.
- The generated package is offline-only and CSP includes `connect-src 'none'`; no API/AI request is permitted by the preview package.
- Local acknowledgement is not authenticated human review. Reviewer identity is not authenticated in this static preview.
- The 27 topics are routing hints, not proof of legal coverage. No verified official legal corpus/versioned authority is established by this evidence. Delay-damages index values are explicitly transcribed/not independently authenticated; do not present them as authoritative.
- Lawyer/judge/prosecutor/officer/notary roles are simulations only.

## Hosting and release blockers
- Reported backup size 140.38 MB is not proof of recoverability.
- No cPanel interactive session or isolated-host evidence was available in this run. No restore, destination write, or host deployment was performed.
- Still unverified: isolated restore; restored database/schema integrity; destination SHA against manifest; HTTPS at `/dadyar-preview/`; actual-host mobile test; network log proving zero API requests; authenticated reviewer; second-operator approval; explicit owner authorization.
- Authorized host operator must create an isolated sandbox and separate database, restore the backup and verify schema/integrity without exposing client data, install only the two public artifact files under the requested subpath, verify destination hashes against `INTEGRITY.json`, test desktop/mobile HTTPS and capture network log, then obtain separately authenticated second-operator sign-off.
- Do not upload internal handoff/docs to the public document root. Keep API/public AI disabled. Do not modify `main`, production files, DNS or production database.
