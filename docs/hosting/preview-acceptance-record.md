# Dadyar hosted preview acceptance record

Status: **NOT EXECUTED — hosting/operator evidence required**

This record authorizes no deployment. Candidate evidence below is pinned to the PR head observed on 2026-12-18. Regenerate after any branch movement.

## Candidate and CI evidence

- Branch: `dadyar/ai-chat-private-20261101`
- Exact shared PR head observed: `627a66647ef7b4d0327d63a2f1dd92aae03e071f`
- PR #17: https://github.com/drmehdisehat-cloud/radyar-mvp/pull/17 (open, Draft; 0 submitted reviews and 0 inline review threads at this check)
- Push Stage-0: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50297081142 — SUCCESS; both jobs succeeded.
- Push public-preview build: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50297081211 — SUCCESS; build, exact local subpath HTTP, public ZIP verification, upload and round-trip verification steps succeeded.
- PR-triggered Stage-0 checks on the same SHA: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50297089115, https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50297088831, https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50297086764 — all completed SUCCESS.
- Artifact: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50297081211/artifacts/17227347469
- Artifact name: `dadyar-public-preview-review-627a66647ef7b4d0327d63a2f1dd92aae03e071f`
- Size: 19,912 bytes; GitHub digest: `sha256:fc1deb53160d3acceca7093ae286fefdd04ded15d3bd6aa4dffc6070d25fb8c0`; created 2026-12-18 12:41:20 UTC; expires 2026-12-25 12:41:18 UTC.
- Destination under evaluation only: https://mehdisehat.ir/dadyar-preview/
- Required viewport: 390 × 844 CSS pixels.

The artifact's build, upload and download/round-trip checks succeeded on the exact source SHA above. This proves artifact integrity within GitHub Actions, not deployment or destination integrity on IranHost.

## Verified product behavior and limits

- The repository's PR #8 evidence records real Chromium/mobile coverage for the exact local `/dadyar-preview/` route at 390×844, DPR 3, touch enabled; no horizontal overflow, remote requests, API paths or unexpected same-origin requests were observed in that test.
- The synthetic cheque report flow requires a local review acknowledgement before export. Rejected review blocks export; approval enables the tested single-use export gate.
- This local acknowledgement is a usability simulation only. It does not authenticate reviewer identity or constitute legal approval.
- Delay-damages 1405 figures are transcribed from the owner-provided image and are not independently authenticated against a primary Central Bank document. The 1395 base-year interpretation is explicitly inferred. Do not present calculator output as an officially verified legal calculation.
- No real client data is permitted in preview or tests.

## Operator evidence (never include credentials)

| Gate | Required evidence | Status |
|---|---|---|
| Isolated restore | Restore log with backup identifier, isolated target, completion and integrity checks | NOT PROVIDED |
| Separate database | Separate test DB/account; successful `SELECT 1` and `SHOW TABLES` | NOT PROVIDED |
| Destination integrity | SHA-256 of every deployed public file matches the fresh artifact manifest | NOT PROVIDED |
| HTTPS/subpath | HTTP status, final URL, redirects and security headers for exact path | NOT PROVIDED |
| Hosted mobile | 390 × 844 report; no horizontal overflow or clipped controls | NOT PROVIDED |
| Hosted offline boundary | Full-flow Network log showing zero HTTP(S)/WS/API requests | NOT PROVIDED |
| Hosted synthetic cheque | Export blocked before review; rejection blocks; approval permits one export; review-note edit invalidates approval | NOT PROVIDED |
| Reviewer identity | Server-controlled authenticated identity; local checkbox/name is insufficient | NOT PROVIDED |
| Independent review | Security and legal review references, reviewer roles and decisions | NOT PROVIDED |
| Owner authorization | Explicit approval naming exact SHA and exact URL, recorded outside this public repository | NOT PROVIDED |

## Safe procedure

1. Create a disposable sandbox outside the production Document Root and a separate empty test database/account.
2. Restore the 140.38 MB IranHost backup only into that sandbox. Never restore to production.
3. Validate the isolated DB with `SELECT 1` and `SHOW TABLES`.
4. Immediately before transfer, re-read the live branch ref, PR head, workflow runs and artifact metadata. They must all identify the same source SHA. If they differ, stop and rebuild.
5. Verify archive digest, manifest and every destination file SHA-256 before transfer.
6. Transfer only the public HTML and integrity manifest. Never upload `handoff/`, operator notes, backup contents, client data, credentials or review evidence to the public directory.
7. Serve the payload at the exact HTTPS subpath. At 390 × 844, run the synthetic cheque scenario and capture browser/network evidence for the entire flow.
8. Store sanitized operator evidence in a controlled location outside this public repository.

## Stop conditions

Keep `backup_restore_verified=false`, `destination_verified=false`, and `deployment_authorized=false` until every gate above has verifiable evidence and independent review. A backup existing or marked Complete is not proof of recoverability. Successful CI, local HTTP tests, or a GitHub artifact upload are not proof of hosted deployment.

Do not change `main`, DNS, production files, production database, API credentials, or public smart chat. No API or AI conversation endpoint may be enabled by this procedure.
