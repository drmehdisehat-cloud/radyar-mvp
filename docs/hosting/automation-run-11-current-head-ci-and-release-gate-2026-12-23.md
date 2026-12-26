# Dadyar automation run 11 — exact branch head and release gate — 2026-12-23

## Exact branch state
- Branch: `dadyar/ai-chat-private-20261101`
- Ref endpoint returned HEAD `6799a5e67b4562f9c23b94fbeccfb36fc8872c2b`.
- Commit parent: `91091b319c76e18d4d4438c5a35ec1b6a1771c85`.
- Commit message: docs(ops): record exact-head preview artifact download verification.
- Latest ten-commit listing confirms this is the branch tip.

## CI for the exact current HEAD
- Push run `51221191021`: completed SUCCESS.
  - `build-public-preview`: SUCCESS; syntax, secret-signature audit, all committed contract tests, release-blocker audit, Chromium/mobile gates, local exact-subpath serving, ZIP verification and upload all succeeded.
  - `roundtrip-verify`: SUCCESS; downloaded the exact uploaded artifact by ID and rechecked its public payload and manifest.
- Push run `51221191036`: completed SUCCESS.
  - `verify-existing-frontend`: SUCCESS; all committed contract tests, browser smoke test and offline handoff build succeeded.
  - `audit-release-posture-after-ci`: SUCCESS.
  - `create-public-preview-payload-artifact`: SKIPPED by workflow condition; not a test pass and not counted as a build.
- Combined status endpoint returned no separate status entries; run/job records are the CI evidence.

## Current artifact
- Artifact ID: `17615393279`
- Run: `51221191021`
- Name: `dadyar-public-preview-review-6799a5e67b4562f9c23b94fbeccfb36fc8872c2b`
- Size: 19,912 bytes
- Digest: `sha256:48e5ed38079e9a69a8f77190d61cd93c8c1e194bdeeeefca542341e8fce702d7`
- Created: 2026-12-23T01:45:29Z; expires: 2026-12-30T01:45:28Z.
- Artifact metadata binds it to the exact current branch and HEAD above.
- Round-trip job passed; artifact is unexpired at this lookup.

## Offline preview contract
- `dadyar-preview/index.html` has CSP `default-src 'none'`, `connect-src 'none'`, `form-action 'none'`, `base-uri 'none'`; scripts are inline and hash-authorized.
- `tests/dadyar-preview-offline-security-contract.test.cjs` exists (blob `0891ae2fd1501bf1848cef7110e66e3a208c828a`) and checks network-capable APIs, persistent storage, external scripts/styles, exact-report review binding, all four checklist items and approved-only export.
- The exact-head CI ran all committed contract tests successfully.
- The preview explicitly says local reviewer identity is not authenticated and official legal sources are not verified. It supports a free-text prompt as local synthetic input but currently limits actual analysis to the synthetic cheque workshop; it does not claim multi-topic legal analysis.

## PR state
- PR #16: open, Draft, head equals current SHA; review list returned [].
- PR #17: open, Draft, head equals current SHA; review list returned [].
- PR #71: open, Draft, but its head is separate branch `dadyar/review-invalidation-current-head-20261206` at `efe1655c54d9a95b5d4930d0cd9ab66a99635421`; do not treat it as merged into the target branch.
- No independent human approval was found for PR #16 or #17.

## Historical cheque anchor
- Commit `4d4f7530c47f438a1d89e18afef246cec026391f` fetched; it changes `tests/synthetic-cheque-browser.test.cjs` to enforce explicit selectors and evidence selection.
- Run `42206234440` fetched: completed SUCCESS, head SHA equals that historical commit; job `verify-existing-frontend` completed SUCCESS.

## Release boundary
- Artifact is built and its round-trip verification succeeded. This is not a deployment.
- Public site URL `https://mehdisehat.ir/dadyar-preview/` could not be verified by the web lookup; no working public link is asserted.
- Backup size 140.38 MB is reported only. Isolated restore, separate DB health, destination canonical path, destination SHA-256, live HTTPS/mobile/network log, authenticated reviewer and explicit owner authorization remain unverified.
- No cPanel interactive session or isolated IranHost sandbox is available in this run.
- No production files, `main`, DNS, production database, API or public AI chat were changed/enabled.

## Required operator action
In the authenticated hosting panel, provision a separate sandbox and database, restore the backup there, run read-only DB/application health checks, install only the two files from this exact artifact, validate canonical path and SHA-256, test the real HTTPS subpath on desktop/mobile with network logs, then obtain independent authenticated review and owner authorization naming this commit, artifact and URL. Never place credentials or real client data in chat, Git, CI or artifacts.
