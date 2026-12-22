# Dadyar verification — 2026-12-22 run 12

## Scope
Fresh GitHub verification of the designated experimental branch and the public-only preview workflow. No hosting deployment was attempted.

## Branch and exact-head evidence
- Branch existence confirmed: `dadyar/ai-chat-private-20261101`.
- PR #17's latest recorded shared experimental head is `88ad95552113e62cb9e95beff99404f7c7fc2d09` (its body records the 2026-12-13 live-ref check).
- The preview source was fetched from the designated branch: `dadyar-preview/index.html`, blob SHA `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`.
- The owner restore evidence template was fetched: `docs/hosting/owner-restore-evidence-template-2026-12-22.md`, blob SHA `fd4d3d2592b041f12f8773aa50b14bae85d0c591`.

## Exact-head CI
For `88ad95552113e62cb9e95beff99404f7c7fc2d09`:
- Push stage-0 run `49011576628`: completed SUCCESS.
- Push public-only preview run `49011576606`: completed SUCCESS.
- PR-triggered runs `49011582505`, `49011582709`, `49011582433`: completed SUCCESS.
- Preview jobs `build-public-preview` and `roundtrip-verify`: completed SUCCESS. The job-step records show contract checks, release-blocker audit, Chromium/mobile checks, exact local subpath serving, ZIP verification, public payload/manifest upload, exact-ID artifact download and round-trip verification all completed.
- The artifact-list endpoint currently returns an empty list for run `49011576606`; no currently retained downloadable artifact is claimed.

## PR review
- PR #17 is open and Draft.
- Review submissions: 0.
- Inline review threads: 0.
- PR body records that restore, destination validation, reviewer authentication, and explicit deployment authorization remain unverified.

## Historical regression
- The earlier verification record identifies commit `4d4f7530c47f438a1d89e18afef246cec026391f` and historical run `42206234440` as the checkbox-selection/export-acknowledgement regression baseline. This run's current exact-head checks do not substitute for that historical baseline.

## Preview and release boundary
- The fetched page is an offline synthetic-cheque preview with default-deny CSP including `connect-src 'none'`.
- Local review acknowledgement is explicitly unauthenticated and is not legal approval.
- No evidence was available for isolated-host backup restoration, database integrity in a separate sandbox, destination SHA-256 validation, or live HTTPS/mobile/network testing at `/dadyar-preview/`.
- No interactive cPanel session is available to this run.
- No production files, DNS, production database, `main`, API credentials, or real client data were accessed or changed.
- Deployment and public API/chat remain disabled. Release status: NOT_READY.

## Required owner/operator action
An authorized IranHost operator must create an isolated sandbox and separate database; restore the reported backup there; record sanitized restore and database-integrity results; install only the public payload; compare the destination `index.html` SHA-256 with the approved manifest; and provide HTTPS, mobile, and sanitized network-log evidence for `/dadyar-preview/`. An independent authenticated reviewer and explicit owner approval of the exact artifact SHA and destination are also required. Do not send passwords, OTPs, cookies, API keys, raw backups, or client data through chat.
