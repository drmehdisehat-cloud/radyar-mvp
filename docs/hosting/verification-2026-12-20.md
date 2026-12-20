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
