# Dadyar hosted preview acceptance record

Status: **NOT READY — no hosting deployment authorized**

Last verified: 2026-12-19 00:04 Asia/Tehran. This record is pinned to the live experimental branch head and must be refreshed before transfer.

## Exact candidate

- Branch: `dadyar/ai-chat-private-20261101`
- Live branch HEAD: `01d97983ca9e82c8b244a1386dacdf8da63c358c`
- PR #17: open, Draft; current PR head SHA matches this candidate.
- Independent PR reviews: 0; inline review threads: 0.
- Repository is public; branch protection is disabled.

## Exact-head CI

Push runs on exact HEAD:
- Stage-0: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50372861147 — completed SUCCESS.
- Public-only preview review build: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50372861078 — completed SUCCESS.

PR-triggered runs on the same HEAD:
- https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50372878491
- https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50372876384
- https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50372878428

All three were returned as completed SUCCESS by GitHub.

The combined commit status endpoint returned no legacy status entries; the workflow-run records above are the evidence for Actions completion. Do not infer individual test counts unless the job logs are inspected.

## Exact-head review artifact

- Run: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50372861078
- Artifact ID: `17259378836`
- Name: `dadyar-public-preview-review-01d97983ca9e82c8b244a1386dacdf8da63c358c`
- Size: 19,912 bytes
- GitHub digest: `sha256:20a2eb3eb5a1bd06c095eb61975e4a4147bed5784e5448884ca933f403a01618`
- Created: 2026-12-18 19:36:04 UTC; expires 2026-12-25 19:36:02 UTC.
- Artifact metadata binds it to the exact branch and HEAD above.

This is a review payload, not deployment authorization. Transfer only the public payload and required integrity manifest. Never publish operator handoff records, backup contents, credentials, client data or review evidence.

## Historical cheque regression

- Commit `4d4f7530c47f438a1d89e18afef246cec026391f` was re-fetched.
- Push workflow run `42206234440` was re-fetched and is completed SUCCESS.
- The regression uses synthetic cheque data and a local acknowledgement gate. A checkbox is not authenticated reviewer identity or legal approval.

## Functional and legal boundaries

- Free-form Persian questions and behind-the-scenes multi-domain classification remain intended behavior.
- Legal sources must not drive answers until primary-source provenance, event-date version, direct official URL and human review are recorded.
- Unverified legal leads are research-only; if no verified source exists, the answer must say so.
- Professional roles are simulations only. No real client data or secrets in tests or repository.
- Public API and smart chat remain disabled.

## Host/operator gates — outstanding

| Gate | Required evidence | Status |
|---|---|---|
| Isolated restore | Restore log identifying backup, isolated target, integrity checks and successful completion | NOT PROVIDED |
| Separate database | Independent test DB/account; successful `SELECT 1` and `SHOW TABLES` | NOT PROVIDED |
| Destination integrity | SHA-256 of every destination public file matches the fresh artifact manifest | NOT PROVIDED |
| HTTPS/subpath | Exact URL, status, redirects and security headers for `/dadyar-preview/` | NOT PROVIDED |
| Hosted mobile | 390 × 844 viewport; no horizontal overflow or clipped controls | NOT PROVIDED |
| Hosted offline boundary | Full-flow browser Network log with zero HTTP(S), WS, API or unexpected same-origin requests | NOT PROVIDED |
| Hosted synthetic cheque | Export blocked before review; rejection blocks; approval permits one export; edits invalidate approval | NOT PROVIDED |
| Reviewer authentication | Server-controlled identity and authorization; checkbox or typed name is insufficient | NOT PROVIDED |
| Independent review | Security and legal review with reviewer identity, scope and decision | NOT PROVIDED |
| Owner authorization | Explicit approval naming this exact SHA and exact destination URL | NOT PROVIDED |

## Safe host procedure

1. Authorized IranHost operator creates a disposable sandbox outside production Document Root and a separate empty test database/account.
2. Restore the 140.38 MB backup only into that sandbox. Never restore over production.
3. Validate the isolated database with `SELECT 1` and `SHOW TABLES`; retain sanitized logs.
4. Immediately before transfer, re-read the live branch ref, PR head, workflow runs, artifact head SHA and digest. Stop if any SHA differs.
5. Verify artifact digest and each file against its manifest.
6. Transfer only the public HTML payload and required integrity manifest to the isolated preview destination. Exclude all operator/handoff files.
7. Test the exact HTTPS path at 390 × 844 and capture sanitized browser and Network evidence for the entire synthetic cheque flow.
8. Keep operator evidence outside this public repository.

## Stop conditions

Keep `backup_restore_verified=false`, `destination_verified=false` and `deployment_authorized=false` until all gates have independently verifiable evidence and the owner authorizes the exact SHA and exact URL.

A backup marked Complete is not proof of recoverability. CI and GitHub artifact integrity are not proof of hosted deployment.

Do not change `main`, DNS, production files, production database, API credentials or public smart chat.
