# Dadyar automation run 12 — live ref, exact CI and artifact — 2026-12-23

## Live branch ref
- Read Git ref API directly: refs/heads/dadyar/ai-chat-private-20261101.
- Exact current branch SHA at inspection: 4cdc23eb71004d7ce2a4cf362e111aa03cd79259.
- This corrects earlier ambiguity: 510ad603 and 83e38c06 are not the live branch tip observed in this run.
- Commit 4cdc23e adds the previous run's evidence report only; no product code changed.

## Exact-head CI
- Stage-0 push run 51278082373 completed success on 4cdc23e.
  - verify-existing-frontend: success.
  - audit-release-posture-after-ci: success.
  - Public payload upload in this legacy workflow was skipped by its condition; no artifact is claimed from this run.
- Dedicated public preview run 51278082354 completed success on the same exact SHA.
  - build-public-preview: success.
  - roundtrip-verify: success.
  - Chromium/mobile, local subpath HTTP, public ZIP and manifest checks completed successfully.
- Artifact 17639551301:
  - name dadyar-public-preview-review-4cdc23eb71004d7ce2a4cf362e111aa03cd79259
  - size 19,911 bytes
  - digest sha256:eaa223559387978de4a1bb8ab97ca0bac0cc3a572bdae9e98009b9fa1d8e2f89
  - created 2026-12-23T07:40:23Z; expires 2026-12-30T07:40:22Z.
  - exact artifact metadata ties it to head SHA 4cdc23e.
- Artifact is public review payload only, not deployment.

## Preview source and safety
- Re-read dadyar-preview/index.html (blob 8e588ee2e37fb7bd6a25a5b113b5323b89a2917a).
- It contains Persian free-question input and local 27-topic hints, but explicitly limits actual analysis to the synthetic cheque scenario.
- The CSP denies network connections and external resources. Page states no verified official legal source is available and no authoritative legal answer is produced.
- Re-read tests/dadyar-preview-offline-security-contract.test.cjs (blob 0891ae2fd1501bf1848cef7110e66e3a208c828a). Static checks require download disabled until approved local review is bound to exact report snapshot and four checklist items. It explicitly says local reviewer identity is not authenticated.
- Hosted mobile/network behavior remains untested.

## Historical cheque anchor
- Commit 4d4f7530c47f438a1d89e18afef246cec026391f fetched and diff inspected.
- Push run 42206234440 completed success on that exact historical SHA.

## PR evidence
- Exact-head run metadata associates PRs #8, #16 and #17 with head SHA 4cdc23e.
- PR #71 is an open Draft regression branch based on 319401f; its change tests that mutating a review note invalidates the prior approval. It must not be treated as merged into the target branch or as current-head CI.
- No independent authenticated reviewer approval is evidenced.

## Hosting / release
- Backup 140.38 MB is reported only. No isolated restore, separate database health, destination path/SHA validation, hosted HTTPS/mobile/network log, authenticated reviewer or exact release authorization is evidenced.
- No interactive cPanel/IranHost sandbox session is available.
- Do not deploy. Do not change main, DNS, production files/database, API or public AI chat.

## Exact operator action
1. Provision an isolated sandbox and separate database in the authenticated hosting panel.
2. Restore the backup there; retain restore logs and run read-only database/application health checks.
3. Install only the public payload from artifact 17639551301 into the isolated preview destination.
4. Validate canonical destination realpath, reject unexpected symlinks/hardlinks, and compare SHA-256 of every destination file with the artifact manifest.
5. Test hosted HTTPS on desktop and mobile; capture browser network logs proving no API/network calls.
6. Obtain independent authenticated human review and explicit owner authorization naming commit 4cdc23e, artifact 17639551301 and the exact URL.
Never place passwords, OTPs, API keys, credentials or real client data in chat, repository, tests or artifacts.
