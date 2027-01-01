# Dadyar preview verification — run 12 — 2026-12-21

## Exact source and CI
- Repository: drmehdisehat-cloud/radyar-mvp
- Experimental branch: `dadyar/ai-chat-private-20261101`.
- Exact head SHA: `b9766060ff2cb55c9324fa66d1b0b1a72abf7bdb`, confirmed by the uploaded artifact's workflow_run.head_sha and by direct commit fetch.
- Push Stage-0: [50860630686](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50860630686), completed success.
  - `verify-existing-frontend`: success.
  - `audit-release-posture-after-ci`: success.
  - Public payload artifact step intentionally skipped in this workflow.
- Push Public Preview: [50860630701](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50860630701), completed success.
  - `build-public-preview`: success.
  - `roundtrip-verify`: success.
  - Source syntax, full-history secret audit, contract tests, release-blocker and cheque evidence audits, unapproved-release guard, Chromium/mobile browser gates, isolated handoff build, integrity manifest, exact local subpath serving, ZIP verification, upload, exact-ID download, and downloaded payload/manifest verification all completed successfully.
- PR-triggered Stage-0 runs for this SHA: 50860641379, 50860641250, 50860638292; all completed success.

## Exact artifact
- Artifact ID: `17464275723`.
- Name: `dadyar-public-preview-review-b9766060ff2cb55c9324fa66d1b0b1a72abf7bdb`.
- Size: 19,912 bytes.
- Digest: `sha256:837664d9e9d12cb6882090b4d157b1113fb9880bfc2426e46c964746b7754b2e`.
- Created: 2026-12-21T17:42:39Z; expires: 2026-12-28T17:42:38Z; expired=false at verification.
- [Artifact page](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50860630701/artifacts/17464275723).
- CI proves packaging and round-trip integrity, not installation on the hosting account.

## PR review
- PR #17 review submissions: empty.
- PR #17 inline review threads: empty.
- Keep Draft; no approval or merge.

## Preview and legal-safety boundary
- The preview file declares offline-only behavior and restrictive CSP `connect-src 'none'`; test data is synthetic.
- Free-question field and multi-topic hints are local-only. The 27 areas are hints, not proof of substantive legal coverage.
- Export gate is a local acknowledgement only. Reviewer identity is not authenticated; this is not an authenticated human legal review.
- No verified official legal source corpus is currently established by this evidence. The delay-damages index data in the page is marked unverified and not legally reviewed; do not present it as authoritative.
- Lawyer, judge, prosecutor, officer, and notary roles are simulations only.

## Historical anchor
- Commit `4d4f7530c47f438a1d89e18afef246cec026391f` fetched; diff confirms tests for acknowledgement before export.
- Historical Stage-0 [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) freshly fetched: completed success; `verify-existing-frontend` and listed steps all success.

## Hosting / release blockers
- Reported backup size 140.38 MB is not evidence of recoverability.
- Isolated restore, restored database/schema integrity, destination file hash, real HTTPS at `/dadyar-preview/`, mobile test on the actual host, network log proving zero API requests, authenticated reviewer, independent second-operator approval, and explicit release authorization remain unverified.
- No cPanel interactive session or isolated-host evidence is available. No restore or host deployment was performed.
- Required authorized operator action: create isolated sandbox and separate database; restore backup; verify schema/integrity without exposing client data; install only the public payload from exact artifact; compare destination hashes to manifest; test HTTPS/subpath on desktop and mobile; capture network log; obtain separately authenticated second-operator sign-off.
- Do not upload this internal handoff record to public document root.
- Keep public API/AI disabled. Do not modify `main`, production files, DNS, or production database.
