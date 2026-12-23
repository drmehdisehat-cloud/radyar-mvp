# Dadyar automation run 11 — fresh verification — 2026-12-23

## Branch and evidence boundary
- Target branch exists: `dadyar/ai-chat-private-20261101`.
- Latest exact-head evidence currently readable on the branch is report 16, which records shared PR head `510ad6037a4929c2532ef5290ca64ee2840c571b`. Its report blob was re-read as `c0d496800ed7d6fc11ec0fa024221b465ce3e295`.
- The GitHub connector branch search returns the branch name but not its current SHA. Recent-commit search returned only older October commits and is not sufficient to assert a live branch HEAD. Do not treat the prior run's `83e38c06` as verified.
- PR #8 and #16 were updated 2026-12-23 06:34 UTC; PR #17's embedded head evidence is stale (2026-12-13 SHA `88ad955...`). All three are Draft. Submitted review counts: #8=0, #16=0, #17=0; PR #17 review threads=0.

## Exact CI evidence available for recorded head 510ad603
- Push Stage-0 run [51257830136](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51257830136): completed success. Jobs `verify-existing-frontend` and `audit-release-posture-after-ci` both success.
- Push preview run [51257830150](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51257830150): completed success. Jobs `build-public-preview` and `roundtrip-verify` both success.
- Artifact [17631251493](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51257830150/artifacts/17631251493): 19,912 bytes, not expired at inspection, digest `sha256:2c23e833f76741986486c32073f00d8fa99315cfc8250775edfcae8ba7cab268`.
- These runs are evidence for the recorded 510ad603 head, not for this report commit.

## Product test readback
- Re-read `tests/dadyar-preview-offline-security-contract.test.cjs` (blob `0891ae2fd1501bf1848cef7110e66e3a208c828a`).
- Static contract requires CSP `connect-src 'none'`; forbids fetch, XHR, WebSocket, EventSource, sendBeacon, service-worker registration and persistent browser storage; requires download disabled until an approved review record is bound to the exact report snapshot and all four checklist items are complete.
- It explicitly states local offline review does not authenticate reviewer identity. Static checks do not prove hosted network behavior.
- Re-read `dadyar-preview/index.html` (blob `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`). It presents an open Persian question field and local 27-topic hints, but explicitly limits actual analysis to synthetic cheque scenario. It discloses that no verified official legal source is available and does not claim authoritative legal answers.
- The page's CSP denies all network connections, images, fonts and external resources. This is appropriate for an offline-only preview.

## Historical cheque anchor
- Commit [4d4f7530c47f438a1d89e18afef246cec026391f](https://github.com/drmehdisehat-cloud/radyar-mvp/commit/4d4f7530c47f438a1d89e18afef246cec026391f) fetched and diff inspected.
- Push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) fetched; completed success on that historical commit.

## Hosting / release
- Direct web open of https://mehdisehat.ir/dadyar-preview/ failed with an internal access error. The live preview URL is not verified.
- Backup 140.38 MB is reported only. No isolated restore, separate database health, destination path/SHA validation, hosted HTTPS/mobile/network log, authenticated reviewer or exact release authorization is evidenced.
- No interactive cPanel/IranHost sandbox session is available to this run.
- No production files, main, DNS, production database, API or public AI chat were changed/enabled.

## Exact owner/operator action
1. Provision an isolated sandbox and separate database through the authenticated hosting account.
2. Restore the backup there and retain restore logs; run read-only DB and app health checks (including SELECT 1 and a restored sentinel).
3. Install only the public payload from the verified artifact, never the operator handoff files.
4. Validate canonical destination realpath, reject symlink/hardlink surprises, and compare SHA-256 of every destination file with the artifact manifest.
5. Test hosted HTTPS on desktop and mobile and capture browser network logs showing no API/network calls.
6. Obtain independent authenticated human review and explicit owner authorization naming the exact commit, artifact ID and URL.
Never send passwords, OTPs, API keys, credentials or real client data in chat, repository, tests or artifacts.
