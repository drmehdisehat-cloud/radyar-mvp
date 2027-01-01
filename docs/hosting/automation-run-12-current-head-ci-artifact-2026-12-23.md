# Dadyar automation run 12 — current-head CI and artifact evidence — 2026-12-23

## Exact branch and head
- Branch: `dadyar/ai-chat-private-20261101`
- PR #16 and PR #17 both report head SHA `95be0545364c9ba76c74cd6dffe5fd0ce839bf50`.
- Commit message: `docs(ops): record current-head CI and release gate evidence`.
- Commit parent is `6799a5e67b4562f9c23b94fbeccfb36fc8872c2b`.
- Branch search confirms the requested branch exists.

## Current-head push CI
- Stage-0 run `51239729200`: completed SUCCESS on the exact head.
  - `verify-existing-frontend`: SUCCESS.
  - `audit-release-posture-after-ci`: SUCCESS.
  - The public payload artifact step was SKIPPED by its workflow condition; this is not counted as a test pass.
- Public preview run `51239729261`: completed SUCCESS on the exact head.
  - `build-public-preview`: SUCCESS.
  - `roundtrip-verify`: SUCCESS.
  - Steps include contract tests, release-blocker audit, Chromium/mobile gates, exact local subpath serving, ZIP verification, upload, exact artifact-ID download and manifest recheck.

## Exact-head artifact
- Artifact ID: `17623727211`
- Name: `dadyar-public-preview-review-95be0545364c9ba76c74cd6dffe5fd0ce839bf50`
- Size: 19,913 bytes.
- Digest: `sha256:8544f1246f03ed835b902220d9fadfb9da7e45ac5934030de878ac73b2b1c227`
- Created: `2026-12-23T03:41:31Z`; expires: `2026-12-30T03:41:30Z`.
- GitHub artifact metadata binds it to branch `dadyar/ai-chat-private-20261101` and head `95be0545364c9ba76c74cd6dffe5fd0ce839bf50`.
- The round-trip job downloaded the exact artifact ID and verified the public payload and manifest.

## PR and human review
- PR #8, #16 and #17 are open. Review submissions for #8, #16 and #17 returned empty arrays.
- PR #16 and #17 are stacked on the same current head; PR #8 also reports that head.
- No independent human approval or authenticated reviewer identity is evidenced.

## Historical anchor
- Commit `4d4f7530c47f438a1d89e18afef246cec026391f` was fetched. Its diff tightens the synthetic cheque test harness selectors and explicitly tests the export acknowledgement gate.
- Run `42206234440` was fetched: completed SUCCESS, event `push`, head SHA exactly `4d4f7530c47f438a1d89e18afef246cec026391f`.

## Release boundary
- Current CI proves an offline preview build and artifact round-trip, not hosting deployment.
- Backup size 140.38 MB remains a reported size only. Isolated restore, separate database health, destination canonical path and destination SHA-256, live HTTPS/mobile/network log, authenticated reviewer and explicit owner authorization remain unverified.
- No interactive cPanel session or isolated IranHost sandbox is available.
- No production files, `main`, DNS, production database, API or public AI chat were changed/enabled.

## Required operator action
Provision a separate sandbox and database in the authenticated hosting panel; restore the backup there; run read-only database/application health checks; install only the public files from this exact artifact; validate the canonical `/dadyar-preview/` path and destination SHA-256; test live HTTPS on desktop/mobile with network logs; then obtain independent authenticated review and owner authorization naming this exact commit, artifact and URL. Do not place credentials or real client data in Git, CI or chat.
