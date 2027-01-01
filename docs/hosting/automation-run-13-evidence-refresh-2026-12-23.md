# Dadyar run 13 — evidence refresh — 2026-12-23 01:12 +0330

## Verified GitHub evidence

- PR #17 remains open and Draft. Its latest recorded head in the PR body is `0246d547b7ac79df308e619604e91ac0706adea0`.
- Exact-head PR CI runs:
  - https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/44201957010 — completed SUCCESS
  - https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/44201954212 — completed SUCCESS
  - https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/44201954123 — completed SUCCESS
- PR #17 submitted reviews: none. Inline review threads: none.
- Historical control commit `4d4f7530c47f438a1d89e18afef246cec026391f` was checked through the push workflow endpoint; run https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440 is completed SUCCESS.
- The earlier run-12 report was read back from the branch; its evidence describes `ccc8d94...` and must not be treated as the newest PR head.

## Release boundary

- Workflow success proves CI only. It does not prove IranHost restore, destination file identity, live HTTPS/mobile/network behavior, reviewer authentication, or owner authorization.
- The repository's public-only preview workflow is intentionally conditional; a successful workflow does not imply an artifact was uploaded. Confirm artifact presence and digest from the exact run before any transfer.
- Backup size/completion (140.38 MB) is not restore evidence.
- No cPanel session or isolated host sandbox is available in this run. Restore and destination validation remain unverified.
- No production files, `main`, DNS, production database, API, or public AI chat were changed or enabled.

## Required next gate

An authorized IranHost operator must provision an isolated staging root and separate database, restore the backup there, verify application/database health, install only the reviewed public payload, and capture destination SHA-256 plus HTTPS/mobile/network evidence. An independently authenticated reviewer must review the exact artifact; the owner must authorize the exact destination.
