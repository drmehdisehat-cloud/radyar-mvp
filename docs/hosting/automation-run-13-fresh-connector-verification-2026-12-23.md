# Dadyar automation run 13 — fresh connector verification — 2026-12-23

## Branch and exact product head
- Requested branch exists: dadyar/ai-chat-private-20261101.
- PR #16 and PR #17 latest snapshots identify product head 95be0545364c9ba76c74cd6dffe5fd0ce839bf50.
- Fetched commit 95be054; it is an operations evidence commit whose parent is 6799a5e67b4562f9c23b94fbeccfb36fc8872c2b.
- The branch search endpoint returned the branch name but not its SHA; the exact head is cross-checked against the latest PR snapshots and prior branch report, not claimed from branch-search output alone.

## Exact-head CI
- Push run 51239729261 on 95be054: completed SUCCESS.
  - build-public-preview: SUCCESS; syntax, history secret-signature audit, committed contract tests, release-blocker audit, Chromium/mobile gates, exact local subpath serving, ZIP verification and upload all succeeded.
  - roundtrip-verify: SUCCESS; downloaded the exact uploaded artifact by ID and rechecked public payload and manifest.
- Push run 51239729200 on 95be054: completed SUCCESS.
  - verify-existing-frontend: SUCCESS; contract tests, browser smoke and offline handoff build succeeded.
  - audit-release-posture-after-ci: SUCCESS.
  - create-public-preview-payload-artifact: SKIPPED by workflow condition; not counted as a test pass.
- Combined commit status endpoint returned no separate status entries; workflow run/job records are the CI evidence.

## Artifact
- Artifact ID 17623727211, run 51239729261.
- Size 19,913 bytes; digest sha256:8544f1246f03ed835b902220d9fadfb9da7e45ac5934030de878ac73b2b1c227.
- Created 2026-12-23T03:41:31Z; expires 2026-12-30T03:41:30Z.
- Round-trip job succeeded. Artifact is an offline review package, not a deployment.

## PR and human review
- PR #8, #16, #17 are open; review submissions fetched for all three are empty.
- PR #16 and #17 latest bodies identify 95be054 as their head. PR #71 is separate and must not be treated as merged into this branch.
- No independent human approval or authenticated reviewer identity is evidenced.

## Historical anchor
- Fetched commit 4d4f7530c47f438a1d89e18afef246cec026391f; diff updates the synthetic cheque test harness to use explicit selectors and exercise the export acknowledgement gate.
- Fetched push run 42206234440: completed SUCCESS on exactly that historical SHA.

## Live site and release boundary
- Fresh web open of https://mehdisehat.ir/dadyar-preview/ failed with an internal access error; this is not evidence that the path is deployed or working.
- Backup size 140.38 MB is reported only. Isolated restore, separate DB health, destination canonical path and SHA-256, live HTTPS/mobile/network log, authenticated reviewer and explicit owner authorization remain unverified.
- No interactive cPanel session or isolated IranHost sandbox is available.
- No production files, main, DNS, production database, API or public AI chat were changed/enabled.

## Required operator action
Provision a separate sandbox and database in the authenticated hosting panel; restore the backup there; run read-only database/application health checks; install only the public files from the exact reviewed artifact; validate canonical /dadyar-preview/ path and destination SHA-256; test live HTTPS on desktop/mobile and capture network logs; then obtain independent authenticated review and owner authorization naming this commit, artifact and URL. Do not put credentials or real client data in chat, Git or CI.
