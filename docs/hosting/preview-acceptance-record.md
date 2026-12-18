# Dadyar hosted preview acceptance record

Status: **NOT READY — no hosting deployment authorized**

This record is pinned to the live experimental branch head verified on 2026-12-18. Re-read the branch ref, PR head, CI runs, and artifact metadata before any transfer.

## Exact candidate

- Branch: `dadyar/ai-chat-private-20261101`
- Live branch ref SHA: `bf9958b665ee760894878d60f11de067494299f2`
- PR #17: https://github.com/drmehdisehat-cloud/radyar-mvp/pull/17
- PR state: open, Draft; head SHA matches this branch SHA.
- PR size: 968 commits, 356 changed files, 32,188 additions, 567 deletions.
- Independent review submissions: 0.
- Inline review threads: 0.

## Exact-head CI

Push event on the exact SHA:
- Stage-0: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50340930025 — completed SUCCESS.
- Public-only preview build: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50340930048 — completed SUCCESS.

The inspected job steps show:
- source syntax, full-history secret-signature audit, committed contract tests, release-posture audit, cheque-source evidence audit, and fail-closed release assertion completed successfully;
- real Chromium/mobile browser gates completed successfully;
- public payload built and served at the exact local subpath;
- ZIP and integrity manifest verification completed;
- uploaded public-only artifact was downloaded by exact ID and round-trip verified.

PR-triggered runs on the same SHA:
- https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50340942040
- https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50340939259
- https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50340939416

All three were returned as completed SUCCESS.

## Artifact tied to this exact SHA

- Run: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50340930048
- Artifact ID: `17246057799`
- Name: `dadyar-public-preview-review-bf9958b665ee760894878d60f11de067494299f2`
- Size: 19,914 bytes.
- GitHub digest: `sha256:920f19b01c3fb56518d4bf198e86a25dfc1368edb0657e169c5565e4e2435617`
- Created: 2026-12-18 16:43:33 UTC.
- Expires: 2026-12-25 16:43:32 UTC.
- Workflow metadata reports head branch and head SHA matching the candidate above.

This artifact is a review payload only. Its successful CI upload and round-trip verification do not establish IranHost destination integrity or authorize public deployment. Upload only the public payload; never publish `handoff/`, operator records, backup contents, credentials, client data, or review evidence.

## Functional and legal boundaries

- The synthetic cheque flow is test-only. Local export acknowledgement is not authenticated reviewer identity or legal approval.
- The historical fix `4d4f7530c47f438a1d89e18afef246cec026391f` was re-fetched. Its diff hardens the synthetic browser harness against unknown selectors and checks the export acknowledgement gate.
- Push workflow run `42206234440` was re-fetched and is completed SUCCESS.
- The 1405 delay-damages values remain transcribed research data unless independently authenticated against the official primary document. Do not represent them as verified official indices.
- Legal sources must remain excluded from answer generation until primary-source provenance, event-date version, direct source URL, and human review are established. Unverified leads are research-only.
- No real client data may enter tests or the repository. Professional roles in the product are simulations only.

## Host/operator gates — all outstanding

| Gate | Required evidence | Status |
|---|---|---|
| Isolated restore | Restore log identifying backup, isolated target, integrity checks and successful completion | NOT PROVIDED |
| Separate database | Independent test DB/account; successful `SELECT 1` and `SHOW TABLES` | NOT PROVIDED |
| Destination integrity | SHA-256 of every destination public file matches the fresh artifact manifest | NOT PROVIDED |
| HTTPS/subpath | Exact URL, status, redirects and security headers for `/dadyar-preview/` | NOT PROVIDED |
| Hosted mobile | 390 × 844 viewport; no horizontal overflow or clipped controls | NOT PROVIDED |
| Hosted offline boundary | Full-flow browser Network log with zero HTTP(S), WS, API or unexpected same-origin requests | NOT PROVIDED |
| Hosted synthetic cheque | Export blocked before review; rejection blocks; approval permits one export; edits invalidate approval | NOT PROVIDED |
| Reviewer authentication | Server-controlled identity and authorization; a checkbox or typed name is insufficient | NOT PROVIDED |
| Independent review | Security and legal review with reviewer identity, scope and decision | NOT PROVIDED |
| Owner authorization | Explicit approval naming this exact SHA and exact destination URL | NOT PROVIDED |

## Safe host procedure

1. An authorized IranHost operator creates a disposable sandbox outside the production Document Root and a separate empty test database/account.
2. Restore the 140.38 MB backup only into that sandbox. Never restore over production.
3. Validate the isolated database with `SELECT 1` and `SHOW TABLES`; retain sanitized logs.
4. Immediately before transfer, re-read the live branch ref, PR head, workflow runs, artifact head SHA, and digest. Stop if any SHA differs.
5. Verify the artifact digest and each file against its manifest.
6. Transfer only the public HTML payload and required integrity manifest to the isolated preview destination. Exclude all operator/handoff files.
7. Test the exact HTTPS path at 390 × 844 and capture sanitized browser and Network evidence for the entire synthetic cheque flow.
8. Keep operator evidence outside this public repository.

## Stop conditions

Keep `backup_restore_verified=false`, `destination_verified=false`, and `deployment_authorized=false` until all gates have independently verifiable evidence and the owner authorizes the exact SHA and URL.

A backup marked Complete is not proof of recoverability. CI, local HTTP tests, and GitHub artifact round-trip are not proof of hosted deployment.

Do not change `main`, DNS, production files, production database, API credentials, or public smart chat. Do not enable any API or AI conversation endpoint under this acceptance record.
