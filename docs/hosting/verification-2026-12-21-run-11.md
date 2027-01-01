# Dadyar preview verification — 2026-12-21

## Scope and source identity
- Repository: `drmehdisehat-cloud/radyar-mvp`.
- Experimental branch: `dadyar/ai-chat-private-20261101`.
- PR #17 was fetched directly from GitHub and reports head SHA `b0e1ae0666fb5d620861dff594120ad6b28df33c`, base `dadyar/preview-package-layout-review-base-20261117`, state open, draft=true.
- The branch search confirms the branch name exists. The PR's head_sha is the source of the exact SHA above; do not infer branch head from stale prose embedded earlier in the PR body.

## Exact-head CI evidence
- Push Stage-0 run [50835433601](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50835433601): completed, conclusion=success.
  - `verify-existing-frontend`: success.
  - `audit-release-posture-after-ci`: success.
  - Artifact creation step intentionally skipped in this workflow.
- Push public preview run [50835433000](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50835433000): completed, conclusion=success.
  - `build-public-preview`: success.
  - `roundtrip-verify`: success.
  - Successful steps include source syntax, full-history secret-signature audit, committed contract tests, informational release-blocker audit, cheque evidence-gap audit, assertion that unapproved release remains blocked, real Chromium/mobile gates, public handoff build, integrity manifest, exact local HTTP subpath serving, ZIP verification, upload of public HTML+manifest, download by exact artifact ID, and downloaded payload/manifest verification.
- Artifact on the exact run:
  - ID `17450479881`, name `dadyar-public-preview-review-b0e1ae0666fb5d620861dff594120ad6b28df33c`.
  - Size 19,912 bytes; digest `sha256:1148d74b14dafb1a6816f33daf2aac2f1dacd2b9645670f3a392dbc59a9b5dd9`.
  - Created 2026-12-21T15:35:41Z; expires 2026-12-28T15:35:41Z; expired=false at verification.
  - [Artifact download page](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50835433000/artifacts/17450479881).
- These are CI/package checks, not a production-host deployment or restore test.

## PR review state
- PR #17: open, draft, not merged; 363 changed files and 1,019 commits reported by GitHub.
- Review submissions: empty.
- Inline review threads: empty.
- Keep Draft; no approval or merge performed.

## Preview source observations
- `dadyar-preview/index.html` was fetched at the exact PR head; blob SHA `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`.
- The page declares offline-only behavior, a restrictive CSP with `connect-src 'none'`, synthetic cheque data, free-question input (max 300 characters), local-only multi-topic hints, local review checklist, and export gate requiring local reviewer declaration.
- The page explicitly states reviewer identity is not authenticated and no verified official legal source is available. Roles (lawyer, judge, prosecutor, officer, notary) are simulations only.
- The file says the preview currently covers the synthetic cheque scenario, not analysis of all 27 topic areas. The 27 areas are hints, not verified legal coverage.
- The local reviewer declaration is not authenticated human review. Do not describe it as legally approved or as deployment authorization.
- The page itself contains a delay-damages index dataset marked as transcribed/not independently authenticated and not legally reviewed. It must not be represented as an authoritative calculator until the source image, transcription, methodology, and legal review are independently verified.

## Historical anchor
- Commit `4d4f7530c47f438a1d89e18afef246cec026391f` was fetched; its diff covers the approval-before-export gate.
- Historical Stage-0 run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) was freshly fetched: completed, conclusion=success; job `verify-existing-frontend` and its listed steps completed successfully.

## Hosting and release blockers
- Backup reported as 140.38 MB: existence/completeness does not prove recoverability.
- Isolated restore, restored database/schema integrity, destination file hash, real HTTPS at `/dadyar-preview/`, host headers, network log, authenticated reviewer, independent second-operator approval, and explicit release authorization remain unverified.
- No cPanel interactive session or host sandbox evidence is available in this run. No host deployment or restore was performed.
- Required owner/operator action: create isolated sandbox and separate database; restore the backup there; verify schema/integrity without exposing client data; install only the public payload from the exact artifact; compare destination file hashes with its manifest; test HTTPS/subpath on desktop and mobile; capture a network log proving no API requests; have a separately authenticated reviewer approve the release evidence.
- Never upload operator handoff files or internal metadata to the public document root.
- Keep API/public AI disabled. Do not change `main`, production files, DNS, or production database.

## Historical safety boundary
This record documents evidence only. It does not authorize deployment, enable API access, or certify legal-source coverage.
