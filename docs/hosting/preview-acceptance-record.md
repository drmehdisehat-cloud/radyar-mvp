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


## Reconciliation note — 2026-12-18 automation check

This addendum supersedes the stale candidate SHA/artifact references above for any new transfer decision. The prior record pinned `627a66647ef7b4d0327d63a2f1dd92aae03e071f`; it must not be treated as the current candidate.

- The latest PR #17 body contains a current-head verification dated 2026-12-13 naming `88ad95552113e62cb9e95beff99404f7c7fc2d09`.
- Push CI on that SHA: stage-0 `49011576628` SUCCESS; public-only preview build `49011576606` SUCCESS.
- PR CI on that SHA: `49011582505`, `49011582709`, `49011582433`, all SUCCESS.
- PR #17 remains open and Draft. The PR body reports zero submitted independent reviews and zero inline review threads at its latest recorded check.
- Historical cheque fix `4d4f7530c47f438a1d89e18afef246cec026391f` was fetched again; push workflow run `42206234440` is completed SUCCESS.

Important: the available connector could list the branch name but did not return its live ref SHA. Therefore `88ad955...` is the latest SHA evidenced by the PR body, not independently re-confirmed as the live branch ref in this run. Re-read the branch ref and PR head immediately before producing/transferring a new artifact. Do not use the older `627a666...` artifact as a candidate for a newer head.

No hosting restore evidence, destination-file SHA evidence, hosted HTTPS/mobile/network evidence, authenticated reviewer identity, independent legal/security approval, or owner authorization was supplied in this run. Keep all release flags false. No deployment is authorized by this record.


## Automation verification — 2026-12-18 19:07 Asia/Tehran

- Re-fetched this file from the named branch; the prior blob was `50be8d8e8165a067fc6b7421fef2189c0bcc01f6`.
- Re-fetched historical cheque commit `4d4f7530c47f438a1d89e18afef246cec026391f`; its exact diff updates the synthetic-cheque test harness to fail on unknown selectors and asserts the local export acknowledgement. Push run `42206234440` is completed SUCCESS.
- The previous report's candidate commit `14e834d05a98c3f8b8f243f74169f5aa05bda07b` has two completed SUCCESS push runs: Stage-0 `50317610839` and public-only preview build `50317610820`. These runs are evidence for that commit only; they do not prove that it is still the live branch head.
- A fresh push-run query for the PR-body-reported SHA `88ad95552113e62cb9e95beff99404f7c7fc2d09` returned no runs in this check. The branch search returned the branch name but not its SHA. Therefore the live ref and exact current-head CI remain **unverified**; do not transfer either the `627a666...` or `14e834d...` artifact until the live ref, PR head, build SHA and artifact source SHA are re-read and match.
- PR #17 review submissions and inline review threads were queried directly; both lists were empty. PR remains open/Draft according to its latest returned snapshot.
- No isolated-host restore, destination-file digest, hosted HTTPS/mobile/network evidence, authenticated reviewer, independent legal/security sign-off or owner authorization was available. Release flags remain false.


## Automation verification — 2026-12-18 20:11 Asia/Tehran

- The branch-name search confirms `dadyar/ai-chat-private-20261101` exists, but the available GitHub connector did not expose its live ref SHA. Repository-wide commit search returned only October commits and is not a reliable branch-head substitute. The PR head and live branch SHA therefore remain unverified in this run.
- Re-fetched historical cheque commit `4d4f7530c47f438a1d89e18afef246cec026391f`. Its diff explicitly hardens the synthetic browser harness against unsupported selectors and tests the export acknowledgement gate. Push workflow `42206234440` is completed with conclusion `success`.
- The latest prior record still names `c0f055746aa599531bb83125d48fa204502402db`, but that SHA was not independently established as the current branch head. No CI run for the current live branch head can be claimed from this check.
- Added a stricter hosted-review acceptance rule for the next operator handoff: approval must be bound to the exact generated report digest and reviewer identity; any report/evidence edit must invalidate the approval and disable export until a new review. Test both rejected review and edit-after-approval paths. A browser checkbox is not authentication.
- No PR listing endpoint or PR #17 snapshot was available through the exposed GitHub actions in this run; prior PR status is not re-certified here.
- No cPanel session, isolated restore log, separate database validation, destination manifest/SHA-256, hosted HTTPS/mobile/Network log, authenticated reviewer evidence, independent legal/security sign-off, or owner authorization was available. Keep restore, destination, and deployment flags false. Do not deploy, touch production, or enable API/public chat.
