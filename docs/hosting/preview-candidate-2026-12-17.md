# Dadyar preview candidate evidence — 2026-12-17

Status: review-only. This record does not authorize deployment.

## Exact push candidate
- Branch: `dadyar/ai-chat-private-20261101`
- Source commit: `3c2dde95ce8b635bd9ee56e3ffe8430f6d9a0733`
- Stage-0 push run: [50003199704](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50003199704) — SUCCESS.
- Public preview build and round-trip: [50003199705](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50003199705) — SUCCESS.
- Artifact ID: `17092188654`
- Artifact name: `dadyar-public-preview-review-3c2dde95ce8b635bd9ee56e3ffe8430f6d9a0733`
- Size: 19,913 bytes.
- GitHub artifact digest: `sha256:2107f9192d4f54513b7ef4221bfc5a3fd7e1a592f35d43a493f88fd945fd04f8`
- Created: 2026-12-17T07:44:21Z; expires: 2026-12-24T07:44:19Z.
- Artifact metadata binds `head_branch` and `head_sha` to the branch and exact source commit above.

## Verified jobs
- Stage-0: `verify-existing-frontend` and `audit-release-posture-after-ci` succeeded.
- Preview: `build-public-preview` and `roundtrip-verify` succeeded.
- The recorded steps include contract/security/source-evidence/release-blocker checks, Chromium/mobile gates, exact local subpath HTTP, ZIP/manifest verification, upload, exact-ID download, and downloaded-payload re-verification.
- The preview build intentionally asserts that an unapproved release remains blocked.

## Historical cheque baseline
- Commit: `4d4f7530c47f438a1d89e18afef246cec026391f`
- Stage-0 run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440): SUCCESS.

## Deployment boundary
This artifact is for review only. It does not prove restoration of the 140.38 MB hosting backup, isolated database health, destination realpath/file hashes, hosted HTTPS/security headers, actual hosted mobile/network behavior, authenticated reviewer identity, independent legal/security approval, or owner authorization.

Keep `backup_restore_verified=false`, `destination_verified=false`, `reviewer_authentication=not-implemented`, and `deployment_authorized=false`. Keep API and public smart chat disabled. Do not upload operator handoff files or client data to the public web root. Do not change `main`, DNS, production files, or the production database.

Before any transfer, re-read the live branch ref and artifact metadata. If the branch has moved, discard this candidate and rebuild. Deploy only after an isolated restore, isolated DB checks, destination SHA-256 matching, HTTPS/security-header/mobile/network acceptance, independent review, and separate explicit owner authorization.
