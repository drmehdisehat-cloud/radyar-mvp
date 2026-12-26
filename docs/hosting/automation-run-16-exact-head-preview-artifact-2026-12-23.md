# Dadyar automation run 16 — exact head and release evidence — 2026-12-23

## Exact branch head
- Branch: dadyar/ai-chat-private-20261101
- Exact head cross-checked from PR #8, #16 and #17 head_sha: 510ad6037a4929c2532ef5290ca64ee2840c571b.
- The commit adds the run-13 evidence report only; it does not change product code.
- PRs #8, #16 and #17 are open and Draft. Submitted review lists for all three are empty.

## CI on exact head
- Push Stage-0: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51257830136 — completed success.
  - verify-existing-frontend: success.
  - audit-release-posture-after-ci: success.
  - No artifact produced by this workflow; it is not counted as preview packaging.
- Push public-only preview: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51257830150 — completed success.
  - build-public-preview: success.
  - roundtrip-verify: success.
- Artifact ID: 17631251493; name dadyar-public-preview-review-510ad6037a4929c2532ef5290ca64ee2840c571b.
- Size: 19,912 bytes; digest: sha256:2c23e833f76741986486c32073f00d8fa99315cfc8250775edfcae8ba7cab268.
- Created 2026-12-23T05:38:16Z; expires 2026-12-30T05:38:15Z.
- This is an offline review artifact, not a deployment.

## Preview security contract
- Read back tests/dadyar-preview-offline-security-contract.test.cjs (blob 0891ae2fd1501bf1848cef7110e66e3a208c828a).
- Static checks require CSP connect-src 'none', no fetch/XHR/WebSocket/EventSource/sendBeacon/service-worker registration or persistent browser storage, and no external script/stylesheet.
- Export starts disabled; a fresh approval bound to the exact report snapshot and all four checklist items is required. Rejection remains non-exportable.
- The test explicitly discloses that the local offline preview does not authenticate reviewer identity. Static checks do not replace hosted browser/network verification.

## Historical cheque anchor
- Commit 4d4f7530c47f438a1d89e18afef246cec026391f fetched and inspected.
- Push run 42206234440 completed success on exactly that SHA.
- Diff updates the synthetic cheque harness to use explicit selectors and exercise the export acknowledgement gate.

## Hosting and release boundary
- Fresh web open of https://mehdisehat.ir/dadyar-preview/ failed with an internal access error; deployment is not verified.
- Backup 140.38 MB is reported only. No isolated restore, separate DB health, destination SHA/path, live HTTPS/mobile/network log, authenticated reviewer or explicit authorization is evidenced.
- No interactive cPanel/IranHost sandbox session is available.
- No production files, main, DNS, production database, API or public AI chat were changed/enabled.

## Exact operator action required
1. In the authenticated hosting panel, provision a separate sandbox and separate database.
2. Restore the backup there; retain restore logs and run read-only database/application health checks.
3. Install only the public files from artifact 17631251493 into the isolated preview destination.
4. Verify canonical /dadyar-preview/ path and SHA-256 of each destination file against the artifact manifest.
5. Test hosted HTTPS on desktop and mobile and capture browser network logs proving no API/network requests.
6. Obtain an independent authenticated reviewer approval and owner authorization naming this exact commit, artifact ID and URL.
Never place credentials, API keys, or real client data in chat, repository, or tests.
