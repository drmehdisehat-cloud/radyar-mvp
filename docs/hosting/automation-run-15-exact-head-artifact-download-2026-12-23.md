# Dadyar automation run 15 — exact-head artifact download — 2026-12-23

## Branch and source
- Branch: `dadyar/ai-chat-private-20261101`
- Source HEAD used by preview workflow: `91091b319c76e18d4d4438c5a35ec1b6a1771c85`
- Confirmed from the artifact's workflow_run.head_branch and head_sha fields.
- Historical cheque change `4d4f7530c47f438a1d89e18afef246cec026391f` was fetched again; its diff explicitly covers the evidence selector and export acknowledgement gate.
- Historical run `42206234440` was fetched again; job `verify-existing-frontend` completed SUCCESS.

## Exact-head CI
- Push public-preview run `51210952157`: completed SUCCESS.
- Jobs `build-public-preview` and `roundtrip-verify`: both completed SUCCESS.
- Build steps include committed contract tests, secret-signature audit, release-blocker audit, real Chromium/mobile gates, exact local HTTP subpath, ZIP verification and public-only upload.
- Exact-head Stage-0 push run `51210952240`: completed SUCCESS; `verify-existing-frontend` and `audit-release-posture-after-ci` succeeded.
- PR-event Stage-0 runs `51210960256`, `51210960601`, and `51210963162`: completed SUCCESS. Run `51210963162` skipped its post-CI audit job because of workflow conditions; do not count that skipped job as a test pass.
- Combined commit status endpoint returned no status entries; workflow-run and job records above are the evidence for CI conclusions.

## Fresh artifact download and byte verification
- Artifact ID: `17611941281`
- Workflow run: `51210952157`
- Artifact name: `dadyar-public-preview-review-91091b319c76e18d4d4438c5a35ec1b6a1771c85`
- Size: 19,910 bytes; not expired at lookup.
- GitHub artifact digest and downloaded ZIP SHA-256: `a5a9df9851ffc26a8eccb501ee0fcf4ceb783b5aac84ac5d628612cb5845de4d`.
- ZIP contains exactly `index.html` and `INTEGRITY.json`.
- `index.html`: 66,348 bytes; SHA-256 `55e7c931454e69131f5f468dfa4a62284ea8db6674f6951b29302e7669d91b45`.
- `INTEGRITY.json`: 967 bytes; SHA-256 `7b302d6c73c390a1615b5e3df40dbe8d4a45dbc40d2a274a928ab8dcff81a9a9`.
- Manifest source commit and workflow commit both equal `91091b319c76e18d4d4438c5a35ec1b6a1771c85`.
- Manifest source file is `public/index.html`; target is `/dadyar-preview/`; topic hint count is 27.
- Manifest explicitly says API/public AI disabled, reviewer authentication not configured, backup restore unverified, destination unverified and deployment unauthorized.
- Independent ZIP inspection found no `fetch(`, XMLHttpRequest, WebSocket or serviceWorker token in the HTML. This static scan is supplementary; browser/network CI remains the stronger runtime check.

## PR review
- PR #17 and PR #16 review-list endpoints returned empty review arrays in this lookup. Both therefore lack submitted review records in the returned data.
- PR #17 remains the broad draft preview PR; do not treat CI success as human approval.

## Release boundary and remaining blocker
- The artifact is currently downloadable and its archive digest, two-file allowlist, HTML hash and manifest values were independently checked.
- This does not validate the hosting destination or prove backup restoration.
- No authenticated cPanel session or isolated IranHost sandbox is available in this run.
- Backup size 140.38 MB remains reported only. Isolated restore, separate DB health, destination canonical-path/link checks, destination SHA-256, live HTTPS/mobile/network evidence, authenticated independent reviewer and owner authorization remain unverified.
- No production files, `main`, DNS, production database, API or public AI chat were changed or enabled.

## Required operator action
Provision an isolated sandbox and separate database in the authenticated IranHost panel; restore the backup there; perform read-only DB/application checks; install only the two files from this exact artifact; validate canonical destination paths and SHA-256; test the real HTTPS subpath, mobile behavior and zero-network policy; then obtain independent authenticated review and explicit owner authorization naming this commit, artifact and URL. Do not put credentials or real client data in chat, Git, CI or artifacts.
