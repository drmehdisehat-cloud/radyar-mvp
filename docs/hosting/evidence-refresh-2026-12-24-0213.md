# Dadyar evidence refresh — 2026-12-24 02:13 Tehran

## Branch and candidate commit
- PRs #8, #16 and #17 currently report the same head SHA: `d7c71221d00d0ea3c41c6cb2904ace7c3a63f015`.
- PR #71 remains on separate head `efe1655c54d9a95b5d4930d0cd9ab66a99635421`.
- Treat `d7c71221...` as the shared preview candidate evidenced by the three PR heads; this run did not obtain a direct refs/heads API response.
- Commit subject: `docs(ops): refresh Dadyar evidence and branch-head caveats`.

## Exact-head CI
- Push Stage-0: [51444527633](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51444527633), completed SUCCESS. Jobs `verify-existing-frontend` and `audit-release-posture-after-ci` succeeded.
- Push Public Preview: [51444527726](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51444527726), completed SUCCESS. Jobs `build-public-preview` and `roundtrip-verify` succeeded.
- Preview steps included committed contract tests, Chromium/mobile gates, exact local HTTP subpath serving, ZIP verification, upload, exact-ID download and manifest recheck.
- Artifact [17710760119](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51444527726/artifacts/17710760119), 19,908 bytes, SHA-256 `87d324b50fb88e6cc275aeb1bdd081b7c0ed0ee188b4585109cf454d13fd28c3`; branch `dadyar/ai-chat-private-20261101`, exact head `d7c71221...`; expires 2026-12-30T21:41:32Z.
- PR-event Stage-0 runs on the same SHA: [51444540520](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51444540520), [51444539127](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51444539127), [51444541270](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51444541270), all completed SUCCESS.

## PR review state
- PRs #8, #16, #17 and #71 are open Drafts in the current PR snapshots.
- Review submissions returned empty arrays for all four. No independent approval is evidenced.
- PR #8/#16/#17 head SHA is `d7c71221...`; PR #71 head remains separate.

## Preview-source checks
- Re-read `dadyar-preview/index.html` at `d7c71221...`; Git blob SHA `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`.
- Source contains CSP `connect-src 'none'` and explicitly warns that reviewer identity is not authenticated in this offline version.
- The local review acknowledgement is not an authenticated human identity check.
- The current CI job's named steps show Chromium/mobile gates and exact `/dadyar-preview/` local HTTP subpath serving passed. This is not a live-host HTTPS test.

## Historical cheque anchor
- Commit [4d4f753](https://github.com/drmehdisehat-cloud/radyar-mvp/commit/4d4f7530c47f438a1d89e18afef246cec026391f) was fetched; its diff covers the explicit export acknowledgement gate.
- Push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) is completed SUCCESS; job `verify-existing-frontend` and all listed steps succeeded.

## Hosting and release gate
- Web open of `https://mehdisehat.ir/dadyar-preview/` failed inside the web access tool before an HTTP response. This is inconclusive; do not claim the origin is down or up.
- Backup reported as 140.38 MB remains unproven by an isolated restore.
- Still missing: independent host sandbox, successful restore report, database integrity evidence, destination realpath/symlink checks, per-file SHA-256 match to manifest, live HTTPS/mobile/network log, authenticated reviewer identity, and exact-commit owner authorization.
- Required host action: authorized IranHost/WHM operator creates isolated document root and separate database, restores backup there, supplies restore/database-integrity report, installs only the public artifact, and records destination hashes and live HTTPS/mobile/network evidence. No production files, DNS, database, or `main` may be changed.
- Keep API/public AI disabled and do not deploy. No credentials or real client data were accessed.
