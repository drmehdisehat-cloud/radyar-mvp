# Dadyar hosted preview acceptance record

Status: **NOT READY — no hosting deployment authorized**

Last verified: 2026-12-18 18:46 UTC. This record is pinned to the exact branch candidate below. Re-read the live branch ref, PR head, exact-head CI and artifact metadata immediately before any transfer.

## Exact candidate

- Branch: `dadyar/ai-chat-private-20261101`
- Verified candidate commit: `c1b2c5026054b9e371bf2c83e5f1f2938aeff941`
- PR #17: https://github.com/drmehdisehat-cloud/radyar-mvp/pull/17
- PR state: open, Draft; PR head SHA matches candidate.
- Independent review submissions: 0.
- Inline review threads: 0.

## Exact-head CI

Push CI on the exact candidate SHA `c1b2c5026054b9e371bf2c83e5f1f2938aeff941`:
- Stage-0: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50363639948 — completed SUCCESS.
- Public-only preview build and round-trip: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50363639901 — completed SUCCESS.
- Three PR-triggered Stage-0 runs on the same SHA: 50363651269, 50363648914 and 50363649095 — all completed SUCCESS.

Verified jobs include source syntax, full-history secret-signature audit, all committed contract tests, release-posture and cheque-source evidence audits, fail-closed release assertion, real Chromium/mobile gates, isolated public payload build, exact local HTTP subpath serving, ZIP verification, upload, exact-ID download and round-trip verification. The Stage-0 workflow intentionally skipped public artifact upload; the dedicated public preview workflow completed it.

The CI proves the tested offline package behavior only. It does not prove restore or deployment on IranHost.

## Artifact tied to this exact SHA

- Run: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50363639901
- Artifact ID: `17255973294`
- Name: `dadyar-public-preview-review-c1b2c5026054b9e371bf2c83e5f1f2938aeff941`
- Size: 19,912 bytes.
- GitHub digest: `sha256:155bb37240be206f70da2d2966c4137f280140c3ea9fd4ba1af9870b51d37881`
- Created: 2026-12-18 18:45:20 UTC.
- Expires: 2026-12-25 18:45:19 UTC.

This is a review payload, not a deployment authorization. Upload only the public payload; never publish operator handoff records, backup contents, credentials, client data or review evidence.

## Functional and legal boundaries

- Synthetic cheque data only. Local export acknowledgement is not authenticated reviewer identity or legal approval.
- Historical fix `4d4f7530c47f438a1d89e18afef246cec026391f` was re-fetched; its push workflow run `42206234440` was re-fetched and is completed SUCCESS.
- The 1405 delay-damages values remain transcribed research data unless authenticated against an official primary document. Do not label them verified official indices.
- Legal sources must remain excluded from answer generation until primary-source provenance, event-date version, direct source URL and human review are established. Unverified leads are research-only.
- Free-form user questions and behind-the-scenes multi-domain classification remain the intended product behavior; no live API/AI endpoint is authorized.
- Professional roles are simulations only. No real client data or secrets in tests/repository.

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

A backup marked Complete is not proof of recoverability. CI, local HTTP tests and GitHub artifact round-trip are not proof of hosted deployment.

Do not change `main`, DNS, production files, production database, API credentials or public smart chat. Do not enable any API or AI conversation endpoint under this acceptance record.
