# Dadyar verification — 2026-12-22 run 11

## Scope
Read-only verification of the experimental branch and its public-only preview workflow. No hosting deployment was attempted.

## Branch and source evidence
- Branch existence confirmed: `dadyar/ai-chat-private-20261101`.
- PR #17 latest-head verification note identifies `88ad95552113e62cb9e95beff99404f7c7fc2d09` as the shared experimental head (2026-12-13).
- The branch preview source `dadyar-preview/index.html` was fetched successfully. Its current Git blob SHA is `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`.
- The branch CI workflow was fetched; blob SHA `beede04229eced20dae9b652f9e7c0a3daf1ad79`. It grants read-only contents/checks/actions permissions and has no deployment job in the inspected portion.

## Exact-head CI evidence
For `88ad95552113e62cb9e95beff99404f7c7fc2d09`:
- Push stage-0: run 49011576628 — completed SUCCESS.
- Push public-only preview: run 49011576606 — completed SUCCESS.
- PR-triggered runs: 49011582505, 49011582709, 49011582433 — completed SUCCESS.
- Preview run jobs: `build-public-preview` and `roundtrip-verify` both completed SUCCESS. The job steps include Chromium/mobile gates, local subpath serving, ZIP verification, upload and exact-ID download/recheck.
- The artifact-list endpoint currently returned an empty list for run 49011576606. Therefore this verification does not claim that a downloadable artifact is presently retained.

## PR and historical regression
- PR #17 review submissions: zero; inline review threads: zero. Keep Draft.
- Commit `4d4f7530c47f438a1d89e18afef246cec026391f` was fetched. Its diff adds explicit checkbox selector handling and export acknowledgement coverage.
- Historical run 42206234440 was fetched; job `verify-existing-frontend` and its syntax, secret-signature, contract, release-blocker and headless-browser steps completed SUCCESS.

## Release boundary
- The preview source declares a default-deny CSP including `connect-src 'none'`; the page is an offline synthetic-cheque preview.
- Local acknowledgement is not authenticated reviewer identity.
- No evidence of isolated-host backup restoration, destination-file SHA validation, or a live HTTPS test was available in this run.
- No cPanel interactive session was available.
- No production files, DNS, production database, `main`, API credentials, or real client data were accessed or changed.
- Public API/chat and deployment remain disabled; release status remains NOT_READY.

## Owner/operator action required
An authorized hosting operator must provision an isolated sandbox and separate database, restore the reported backup there, verify database integrity, install only the public payload, compare destination SHA-256 with the package manifest, and provide HTTPS/mobile/network-log evidence for `/dadyar-preview/`. A second authenticated reviewer must independently sign off. Do not send credentials, OTPs, cookies, or API keys through chat.
