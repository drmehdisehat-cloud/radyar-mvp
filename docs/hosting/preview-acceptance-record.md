# Dadyar hosted preview acceptance record

Status: **NOT EXECUTED — hosting/operator evidence required**

This record authorizes no deployment. It is pinned to the exact PR head observed on 2026-12-18 and must be regenerated if the branch moves.

## Candidate and CI evidence

- Branch: `dadyar/ai-chat-private-20261101`
- Exact PR #17 head observed: `e5b3bb416cd227d281684644e6ba510461cf45e7`
- PR #17: https://github.com/drmehdisehat-cloud/radyar-mvp/pull/17 (open, Draft)
- Push Stage-0: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50287067889 (SUCCESS)
- Push public-preview workflow: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50287067857 (SUCCESS)
- Three PR CI runs on this exact head: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50287076135, https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50287073693, https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50287073633 (all SUCCESS)
- Preview job completed Chromium/mobile gates, exact local subpath HTTP, public ZIP verification, and its upload step.
- GitHub artifact-list endpoint returned no downloadable artifact for run 50287067857 at this check. Do not use an older artifact or infer an artifact ID. Obtain a fresh downloadable artifact and verify its manifest before transfer.
- Destination under evaluation only: https://mehdisehat.ir/dadyar-preview/
- Required viewport: 390 × 844 CSS pixels.

Re-read the live branch ref, PR head, workflow runs and artifact metadata immediately before any transfer. All four must identify the same source SHA. If they differ, stop and rebuild.

## Operator evidence (never include credentials)

| Gate | Required evidence | Status |
|---|---|---|
| Isolated restore | Restore log with backup identifier, isolated target, completion and integrity checks | NOT PROVIDED |
| Separate database | Separate test DB/account; successful `SELECT 1` and `SHOW TABLES` | NOT PROVIDED |
| Destination integrity | SHA-256 of every deployed public file matches the fresh artifact manifest | NOT PROVIDED |
| HTTPS/subpath | HTTP status, final URL, redirects and security headers for exact path | NOT PROVIDED |
| Mobile | 390 × 844 report/screenshot; no horizontal overflow or clipped controls | NOT PROVIDED |
| Offline boundary | Full-flow Network log showing zero HTTP(S)/WS/API requests | NOT PROVIDED |
| Synthetic cheque | Draft generated; export blocked before review; rejection blocks; approval allows one export; review-note edit invalidates approval | NOT PROVIDED |
| Reviewer identity | Server-controlled authenticated identity; local checkbox/name is insufficient | NOT PROVIDED |
| Independent review | Security and legal review references, reviewer roles and decisions | NOT PROVIDED |
| Owner authorization | Explicit approval naming exact SHA and exact URL, recorded outside this public repository | NOT PROVIDED |

## Safe procedure

1. Create a disposable sandbox outside the production Document Root and a separate empty test database/account.
2. Restore the 140.38 MB IranHost backup only into that sandbox. Never restore to production.
3. Validate the isolated DB with `SELECT 1` and `SHOW TABLES`.
4. Obtain a fresh artifact for the exact current branch SHA. Verify archive digest, manifest and every destination file SHA-256 before transfer.
5. Transfer only the public HTML and integrity manifest. Never upload `handoff/`, operator notes, backup contents, client data, credentials or review evidence to the public directory.
6. Serve the payload at the exact HTTPS subpath. At 390 × 844, run the synthetic cheque scenario and capture browser/network evidence for the entire flow.
7. Treat local review acknowledgement as a usability simulation only. It does not authenticate a reviewer or constitute legal approval.
8. Store sanitized operator evidence in a controlled location outside this public repository.

## Stop conditions

Keep `backup_restore_verified=false`, `destination_verified=false`, and `deployment_authorized=false` until every gate above has verifiable evidence and independent review. A backup existing or marked Complete is not proof of recoverability. Successful CI, local HTTP tests, or an upload step are not proof of hosted deployment.

Do not change `main`, DNS, production files, production database, API credentials, or public smart chat. No API or AI conversation endpoint may be enabled by this procedure.
