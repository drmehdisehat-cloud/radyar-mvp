# Dadyar verification snapshot — 2026-12-20

Status: NOT READY. This record is not deployment authorization.

## Repository evidence
- Target branch: `dadyar/ai-chat-private-20261101`.
- The branch exists in GitHub branch search.
- Acceptance-record blob currently read from the branch: `122fea3c45f5c27448e95f4b38cf359d018eff6d`.
- Commit `60c5965cd991f01937a470b3035d3e38635e7285` has exact-SHA push workflows:
  - Stage-0: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50554562070 — completed SUCCESS.
  - Public-only preview artifact: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50554562067 — completed SUCCESS.
- These results are CI evidence only. They do not establish cPanel restore, hosted HTTPS, destination integrity, or authenticated reviewer identity.
- Historical cheque regression commit `4d4f7530c47f438a1d89e18afef246cec026391f` was re-fetched. Exact push run `42206234440` completed SUCCESS on that SHA:
  https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440

## Code reviewed
- `tests/preview-offline-review-boundary.test.cjs` declares that the preview has no outbound network capability, that review approval is tied to a report snapshot, and that reviewer identity is not authenticated.
- `tests/synthetic-cheque-browser.test.cjs` uses synthetic cheque data and checks local acknowledgement, role simulation, stale draft invalidation, and offline behavior.
- `dadyar-preview/index.html` is a static offline preview. Its CSP includes `connect-src 'none'`. The UI explicitly says reviewer identity is not authenticated. A local checkbox/name is not server-side authentication.
- The preview explicitly does not provide a definitive legal answer; official legal sources are not authenticated.

## Release gates
| Gate | State |
|---|---|
| CI on commit 60c5965 | PASS |
| Historical cheque CI 42206234440 | PASS |
| Isolated restore of 140.38 MB IranHost backup | NOT PROVIDED |
| Separate test database and successful validation | NOT PROVIDED |
| Destination file SHA-256 matches exact artifact manifest | NOT PROVIDED |
| Hosted HTTPS subpath test at /dadyar-preview/ | NOT PROVIDED |
| Hosted 390x844 mobile and full-flow network capture | NOT PROVIDED |
| Server-authenticated reviewer identity and authorization | NOT PROVIDED |
| Independent security/legal review | NOT PROVIDED |
| Owner approval naming exact SHA and URL | NOT PROVIDED |

Keep these release flags false:
- `backup_restore_verified=false`
- `destination_verified=false`
- `reviewer_authenticated=false`
- `deployment_authorized=false`

## Required operator action
An authorized IranHost operator must create an isolated sandbox outside production Document Root and a separate test database, restore the backup only there, validate the DB, calculate SHA-256 for every destination file against the exact fresh artifact manifest, and capture sanitized HTTPS/mobile/network evidence. Do not restore over production. Implement reviewer authentication server-side before treating a reviewer action as authenticated.

## Safety boundary
Do not change `main`, DNS, production files, or production database. Keep public API and smart chat disabled. Do not put credentials, backup contents, client data, or operator evidence in this public repository.


## Exact-head follow-up — 2026-12-20T05:09+03:30

- Fail-closed test commit: `bc5ae0519ac04c7e1ad39a1a353e70a3400ffa85`; fetched commit diff confirms the test asserts all four release flags remain false and requires isolated restore, separate DB validation, destination SHA-256, hosted HTTPS/mobile/network evidence, server-authenticated reviewer identity, and exact-SHA owner approval.
- Exact push CI for that commit: Stage-0 [50560116560](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50560116560) SUCCESS; public-only preview build [50560116579](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50560116579) SUCCESS.
- Stage-0 jobs: source syntax, full-history secret-signature audit, every committed contract test, release-blocker audit, cheque amendment research audit, fail-closed release assertion, headless browser smoke, package and manifest creation all completed successfully. Public payload upload step was skipped in Stage-0.
- Preview jobs: syntax, secret audit, contract suite, release posture audit, cheque research audit, release-block assertion, real Chromium/mobile gates, isolated handoff build, manifest, exact local HTTP subpath, ZIP verification, public-only artifact upload and exact-ID roundtrip verification all completed successfully.
- PR-triggered runs on the same commit: [50560122857](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50560122857), [50560119738](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50560119738), [50560118436](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50560118436); all SUCCESS.
- PR #17 review submissions and inline review threads were queried directly; both lists are empty. Keep Draft.
- Historical commit `4d4f7530c47f438a1d89e18afef246cec026391f` was fetched again; push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) is completed SUCCESS.
- This remains CI evidence only. No cPanel restore, production-host HTTPS test, destination file validation, authenticated reviewer integration, or deployment authorization is evidenced. Keep all four release flags false. No production, main, DNS, or production database changes.


## Exact-head verification — 2026-12-20T06:10+03:30

- GitHub commit list for `dadyar/ai-chat-private-20261101` resolves to HEAD `7cdc1a7214e50fb794ab2d0bc4e3f94c0a61d0c2`; its parent is `bc5ae0519ac04c7e1ad39a1a353e70a3400ffa85`.
- Exact-head push workflow runs:
  - Public-only preview review artifact [50566143230](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50566143230): completed SUCCESS.
  - Stage-0 experimental CI [50566143232](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50566143232): completed SUCCESS.
- Preview workflow jobs `build-public-preview` and `roundtrip-verify` both succeeded. The round-trip job downloaded the uploaded artifact by exact ID and re-verified the public payload and manifest.
- Stage-0 `verify-existing-frontend` and `audit-release-posture-after-ci` both succeeded. Artifact upload in this Stage-0 workflow was skipped by design; the separate public-only workflow performed upload and round-trip.
- PR #17 was fetched directly at this head. It remains open and Draft; GitHub reports 999 commits and 361 changed files. Submitted review list and inline review-thread list are both empty.
- GitHub repository rulesets endpoint returned an empty list. This does not itself prove every legacy branch-protection setting, but no repository ruleset is present in that response.
- Historical cheque fix commit `4d4f7530c47f438a1d89e18afef246cec026391f` was fetched again; exact push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) is completed SUCCESS.
- No evidence was available for cPanel sandbox restore, separate DB validation, destination realpath/inode checks, destination SHA-256, hosted HTTPS/mobile/network capture, authenticated reviewer identity, or owner authorization naming this exact SHA.
- Keep `backup_restore_verified=false`, `destination_verified=false`, `reviewer_authenticated=false`, and `deployment_authorized=false`. No deployment, API activation, main/DNS/production-file/database change.
