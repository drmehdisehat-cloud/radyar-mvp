# Dadyar hosted preview acceptance record

Status: **NOT READY — no hosting deployment authorized**

Verified: 2026-12-19 05:05 Asia/Tehran. This record is intentionally not a deployment pin: reading the live PR head immediately before transfer is mandatory because this document update itself advances the branch.

## Verified preview payload candidate

- Branch: `dadyar/ai-chat-private-20261101`
- Payload source SHA: `800094273e1d1ebf5ebc8e0c8172f01c2e4b0be7`.
- PR #17 and PR #16 were open and Draft when checked; both referenced the payload source SHA before this documentation-only update.
- Independent PR #17 reviews: 0; inline review threads: 0.
- Repository is public. Never place operator evidence, backup material, credentials, client data or private review records in public artifacts.

## CI for payload source SHA 8000942

Push:
- Stage-0: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50411926186 — completed SUCCESS.
- Public-only preview build: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50411926049 — completed SUCCESS.

PR-triggered:
- https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50411933802 — completed SUCCESS.
- https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50411932675 — completed SUCCESS.
- https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50411931788 — completed SUCCESS.

These run records establish completion and conclusion only. Do not infer individual test counts without inspecting job logs. The combined legacy commit-status endpoint returned no status entries.

## Artifact for payload source SHA 8000942

- Run: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50411926049
- Artifact ID: `17276584385`
- Name: `dadyar-public-preview-review-800094273e1d1ebf5ebc8e0c8172f01c2e4b0be7`
- Size: 19,911 bytes.
- GitHub digest: `sha256:3d38047768561ec6d194fdc9c22ee117967b947a8f0783433b4b429a29296f48`.
- Artifact metadata binds it to branch `dadyar/ai-chat-private-20261101` and payload SHA `800094273e1d1ebf5ebc8e0c8172f01c2e4b0be7`.
- Created 2026-12-18 23:40:22 UTC; expires 2026-12-25 23:40:21 UTC.

The artifact is review-only. The subsequent documentation-only commit `4ca05dc6cc4e10d39f6d121a68997552f3a4cd4f` advances the branch; CI for that documentation commit has not yet been observed. Do not describe the artifact as built from the latest branch HEAD. Re-read PR head and build a fresh artifact for any later code changes before transfer.

## Historical cheque regression

- Commit `4d4f7530c47f438a1d89e18afef246cec026391f` was re-fetched; its diff tightens the test DOM selector contract and exercises the local export acknowledgement gate.
- Push workflow run `42206234440` was re-fetched: completed SUCCESS on that exact historical commit.
- Synthetic cheque data and local acknowledgement only. A checkbox or typed reviewer label is not authenticated reviewer identity or legal approval.

## Preview and legal boundaries

- `dadyar-preview/index.html` is Persian RTL and declares free-form question input, local multi-domain routing cues and a cheque-only synthetic workshop.
- Its CSP includes `connect-src 'none'`; no remote legal source or API is configured in this offline preview.
- The page explicitly says official legal sources are not authenticated and no definitive legal answer is produced.
- Lawyer, judge, prosecutor, officer and notary roles are simulations only.
- No real client data or secrets may enter tests or repository. Public API and smart chat remain disabled.

## Host/operator gates — outstanding

| Gate | Required evidence | Status |
|---|---|---|
| Isolated restore | Restore log identifying backup, isolated target, integrity checks and successful completion | NOT PROVIDED |
| Separate database | Independent test DB/account; successful `SELECT 1` and `SHOW TABLES` | NOT PROVIDED |
| Destination integrity | SHA-256 of every destination public file matches the exact fresh artifact manifest | NOT PROVIDED |
| HTTPS/subpath | Exact URL, status, redirects and security headers for `/dadyar-preview/` | NOT PROVIDED |
| Hosted mobile | 390 × 844 viewport; no horizontal overflow or clipped controls | NOT PROVIDED |
| Hosted offline boundary | Full-flow Network log with zero HTTP(S), WS, API or unexpected same-origin requests | NOT PROVIDED |
| Hosted synthetic cheque | Export blocked before review; rejection blocks; approval permits one export; edits invalidate approval | NOT PROVIDED |
| Reviewer authentication | Server-controlled identity and authorization; checkbox or typed name is insufficient | NOT PROVIDED |
| Independent review | Security and legal review with reviewer identity, scope and decision | NOT PROVIDED |
| Owner authorization | Explicit approval naming exact current SHA and destination URL | NOT PROVIDED |

## Safe host procedure

1. Authorized IranHost operator creates a disposable sandbox outside production Document Root and a separate test database/account.
2. Restore the 140.38 MB backup only into that sandbox. Never restore over production.
3. Validate the isolated database with `SELECT 1` and `SHOW TABLES`; retain sanitized logs.
4. Immediately before transfer, re-read live PR head, branch ref, workflow runs, artifact head SHA and digest. Stop if any SHA differs.
5. Verify artifact digest and every file against its manifest.
6. Transfer only the public HTML payload and required integrity manifest to the isolated preview destination. Exclude operator/handoff files.
7. Test exact HTTPS path at 390 × 844 and capture sanitized browser and Network evidence for the entire synthetic cheque flow.
8. Keep operator evidence outside this public repository.

## Stop conditions

Keep `backup_restore_verified=false`, `destination_verified=false` and `deployment_authorized=false` until all gates have independently verifiable evidence and the owner authorizes the exact SHA and URL.

A backup marked Complete is not proof of recoverability. CI and GitHub artifact integrity are not proof of hosted deployment.

Do not change `main`, DNS, production files, production database, API credentials or public smart chat.
