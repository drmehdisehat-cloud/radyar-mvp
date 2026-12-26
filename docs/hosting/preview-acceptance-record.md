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


## Current-head verification — 2026-12-19 06:04 Asia/Tehran

- Live branch ref and PR #17 head both resolve to `04bfd2f0f90e7da9800291cdc7075385114647de` at verification time.
- The PR description still contains an older head claim (`0246d547...`) and older CI references. Treat that prose as stale; the live branch endpoint and run metadata are authoritative for this snapshot.
- Push CI on exact current head: stage-0 [50426277534](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50426277534) and public-only preview review artifact [50426277527](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50426277527), both completed SUCCESS.
- PR-triggered CI on the same exact head: [50426283251](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50426283251), [50426284018](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50426284018), [50426281937](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50426281937), all completed SUCCESS. The first PR build and push public-only artifact jobs both completed their round-trip verification successfully. Two later PR runs show the release-posture audit skipped; do not count that audit as passing in those runs.
- Artifact for exact payload SHA `04bfd2f...`: ID `17284431279`, size 19,913 bytes, digest `sha256:d5b95ec907c74998c1f0fe1023c3ff1cf5cc1ad303bcb6201f854212b9bc8250`; created 2026-12-19 01:37:52 UTC; expires 2026-12-26 01:37:51 UTC. Review-only, not deployment authorization.
- PR #17 is open, Draft, mergeable; independent review submissions: 0; inline review threads: 0. Branch protection is disabled and repository visibility is public.
- Historical cheque baseline rechecked: commit `4d4f7530c47f438a1d89e18afef246cec026391f`; run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) completed SUCCESS on that exact commit.
- This documentation update advances the branch. The above CI and artifact evidence belongs to payload source SHA `04bfd2f...`, not to the new documentation commit. Re-read the branch and build a fresh artifact before any later transfer.
- Restore in isolated IranHost sandbox, separate DB validation, destination SHA verification, hosted HTTPS/subpath test, hosted mobile/network test, authenticated reviewer and explicit owner authorization remain NOT PROVIDED. Keep backup restore, destination verification and deployment authorization false. No production, main, DNS, production DB, API or public smart-chat changes.


## Current-head verification — 2026-12-19 08:06 Asia/Tehran

- The branch's latest verified code commit is `ef0a3670b04678e9059936a36b3736a86fe98a47` (`fix(test): correct offline preview boundary assertions`), confirmed by workflow run metadata naming head branch `dadyar/ai-chat-private-20261101` and exact head SHA.
- Push Stage-0 [50439043736](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50439043736) completed SUCCESS. Its `verify-existing-frontend` job passed syntax, full-history secret-signature audit, all committed contract tests, release-blocker audit, cheque evidence audit, fail-closed release assertion and real headless browser smoke. Artifact packaging and manifest creation passed; public upload was correctly skipped in this push workflow.
- Public-only preview build [50439043732](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50439043732) completed SUCCESS. `build-public-preview`, `roundtrip-verify` and all listed steps passed, including exact local HTTP subpath serving, ZIP/manifest verification, upload of public HTML plus integrity manifest only, download by exact artifact ID and post-download re-verification.
- Review artifact ID `17289473192`, 19,912 bytes, digest `sha256:cf9892ed75cc0b4c3e53afb135e34ff884dc713d65cb22d5b41d372f5b971822`, created 2026-12-19 03:43:20 UTC; expires 2026-12-26 03:43:19 UTC. It is review-only, not deployment authorization.
- Three PR-event runs on exact code SHA `ef0a367...`: [50439048458](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50439048458), [50439047614](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50439047614), [50439046968](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50439046968); all completed SUCCESS. Push and PR runs are tied to the exact code SHA above.
- PR #17 review submissions: 0; inline review threads: 0. PR #17 remains open and Draft. PR #8 and #16 also remain open and Draft.
- Historical cheque baseline rechecked: commit `4d4f7530c47f438a1d89e18afef246cec026391f`; exact push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) completed SUCCESS.
- Hosted restore, separate database validation, destination file SHA verification, live HTTPS/subpath test, hosted 390×844 mobile/network test, authenticated reviewer identity, independent security/legal review and explicit owner authorization remain NOT PROVIDED. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`, API and public smart chat disabled. No production, main, DNS or production database changes.
- The workflow proves a local CI subpath/browser test and GitHub artifact round-trip only. It does not prove cPanel restore or deployment to `mehdisehat.ir/dadyar-preview/`.


## Current-head verification — 2026-12-19 10:06 Asia/Tehran

- Live Git ref `refs/heads/dadyar/ai-chat-private-20261101` resolves to `49db7c0c4e58c75471cddc0cb2c299365ec6e5ef`. The immediately preceding code commit is `ef0a3670b04678e9059936a36b3736a86fe98a47`; `49db7c0` is documentation-only and its parent is exactly `ef0a367`.
- Exact-HEAD push runs on `49db7c0`: Stage-0 [50444239306](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50444239306), [50444237485](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50444237485), [50444237007](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50444237007), [50444233203](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50444233203), and public-only preview artifact [50444233206](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50444233206) all report completed SUCCESS on the exact SHA.
- These five run records establish workflow completion/conclusion. Do not infer individual test counts without inspecting job logs. The public-only artifact run is the candidate to inspect for artifact ID, digest, contents and expiry; no live-host validation is implied.
- Open PR inventory now includes #71–#62 and #59–#55 in the first 15 returned results; these are draft PRs targeting this branch, with distinct head SHAs. This is not evidence that PR #17/#16/#8 were closed; query those individually before relying on their current state. Avoid opening further duplicate PRs.
- Historical baseline rechecked: commit `4d4f7530c47f438a1d89e18afef246cec026391f`; run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) is completed SUCCESS on that exact SHA.
- The live branch has advanced since the earlier `88ad955` claim: the current ref is `49db7c0`. Treat the earlier `88ad955` statement as unverified/stale; it is not the current branch head.
- Live URL check for `https://mehdisehat.ir/dadyar-preview/` was inaccessible to the web verifier. No publication claim or link is authorized.
- Isolated backup restore, separate database validation, destination SHA/manifest comparison, hosted HTTPS/subpath and 390×844 mobile/network checks, authenticated reviewer, independent security/legal review and explicit owner authorization remain NOT PROVIDED. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`; keep API and public smart chat disabled. No production, main, DNS or production database changes.


## Current-head verification — 2026-12-19 11:05 Asia/Tehran

- Branch file readback returned blob SHA `8a44a0bfea218304e141cc352c271ff20aee67a3`; the record contains the 10:06 verification snapshot. Commit `5edafc9609933318c3ff50024446423cf21dc498` is the subsequent documentation update and its exact-SHA workflow runs were queried directly.
- Exact commit push workflows: Stage-0 [50455257498](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50455257498) and public-only preview review artifact [50455257406](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50455257406), both completed SUCCESS.
- Exact commit PR-event Stage-0 runs [50455264703](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50455264703), [50455264563](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50455264563), and [50455261542](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50455261542), all completed SUCCESS. These run records establish workflow conclusion only; do not infer test counts or hosted tests without job logs.
- The branch name was found by GitHub branch search. This connector readback did not expose the branch ref's raw object SHA; therefore this snapshot does not independently assert that `5edafc9` remains the live branch tip after the workflow events. Re-read the live ref before any transfer or write.
- PR #17 review submissions: 0; inline review threads: 0. PR #17 remains unreviewed for purposes of release authorization. PR search returned current open draft work including #71 (review-note mutation invalidation), #70 (secondary offline resource channels), #69 (offline source/review hardening), and #68 (two-file public artifact allowlist). Avoid duplicating these changes; inspect and consolidate them through focused review.
- Historical cheque baseline rechecked: commit `4d4f7530c47f438a1d89e18afef246cec026391f`; exact push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) is completed SUCCESS.
- Hosted isolated restore, separate DB validation, destination SHA/manifest comparison, hosted HTTPS/subpath and 390×844 mobile/network tests, authenticated reviewer identity, independent security/legal review and explicit owner authorization remain NOT PROVIDED. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`; keep API and public smart chat disabled. No production, main, DNS or production database changes.


## Current-head verification — 2026-12-19 13:06 Asia/Tehran

- Live branch endpoint confirms HEAD `6dd09303670a87f3e372fb626c6dc3d3ea60eb15`; parent is `5edafc9609933318c3ff50024446423cf21dc498`. Branch is unprotected (`protected=false`); repository is public.
- Exact-HEAD push Stage-0 run [50460598891](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50460598891) completed SUCCESS. Its `verify-existing-frontend` job passed source syntax, full-history secret-signature audit, all committed contract tests, informational release-blocker audit, cheque evidence audit, fail-closed release assertion, real headless browser smoke, offline handoff package and integrity manifest. Public upload was skipped in this workflow by design.
- Exact-HEAD public preview workflow [50460598993](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50460598993) completed SUCCESS. `build-public-preview` and `roundtrip-verify` passed. Job steps explicitly passed Chromium/mobile browser gates, local HTTP subpath serving, ZIP verification, upload of public HTML plus integrity manifest only, download by exact artifact ID and post-download manifest verification.
- Exact-HEAD PR-event Stage-0 runs [50460604403](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50460604403), [50460602660](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50460602660), and [50460602404](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50460602404) completed SUCCESS. This establishes CI completion for this SHA, not hosted deployment.
- Review artifact: ID `17298139593`, name `dadyar-public-preview-review-6dd09303670a87f3e372fb626c6dc3d3ea60eb15`, size 19,909 bytes, digest `sha256:a9487b53a99e963858ed0b6106ff0e8eaf3f709744c39053847d80f3fdbaa974`; created 2026-12-19 07:37:15 UTC; expires 2026-12-26 07:37:14 UTC. It is a review artifact, not a hosted deployment.
- PR #17 and #16 both point to this exact head SHA and remain open/Draft. PR #17 review submissions: 0; inline review threads: 0. PR #16 is titled “Review-only: isolated MySQL probe and restore evidence validation”; its CI does not constitute a real cPanel restore or separate-host database restore.
- Historical cheque regression rechecked: commit `4d4f7530c47f438a1d89e18afef246cec026391f` changes `tests/synthetic-cheque-browser.test.cjs` to enforce the exact checkbox selector and explicit local export acknowledgement; push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) is completed SUCCESS on that exact SHA.
- The branch ref and run metadata agree on `6dd0930`; earlier claims of `88ad955`, `0246d54` or `5edafc9` as current HEAD are stale for this snapshot.
- No evidence has been supplied for isolated restore of the 140.38 MB IranHost backup, independent database validation, destination-file SHA comparison, live HTTPS/subpath response, hosted mobile/network capture, authenticated reviewer identity, independent security/legal review, or owner authorization naming the exact SHA and URL. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`; API and public smart chat remain disabled.
- No production files, `main`, DNS, or production database were changed. This documentation update itself advances the branch; the CI above belongs to payload source SHA `6dd0930`, not to the resulting documentation commit. Re-read live HEAD and rebuild a fresh review artifact before any transfer.


## Current-head verification — 2026-12-19 14:10 Asia/Tehran

- Direct Git ref read: `refs/heads/dadyar/ai-chat-private-20261101` resolves to `e7e98647d8363d4b6f2287467e032858a3f2cffe`.
- Exact-HEAD push runs [50471635400](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50471635400) and public preview build [50471635393](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50471635393) completed SUCCESS. Three exact-HEAD PR-event runs [50471640925](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50471640925), [50471640340](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50471640340), [50471639635](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50471639635) also completed SUCCESS.
- Public preview workflow jobs `build-public-preview` and `roundtrip-verify` completed SUCCESS. Steps included syntax, full-history secret-signature audit, all committed contract tests, release-blocker audit, cheque evidence audit, fail-closed release assertion, real Chromium/mobile browser gates, isolated handoff build, integrity manifest, exact local HTTP subpath, ZIP verification, upload of public HTML + manifest only, exact-ID artifact download and post-download manifest verification.
- Review-only artifact ID `17303650427`, name `dadyar-public-preview-review-e7e98647d8363d4b6f2287467e032858a3f2cffe`, size 19,913 bytes, digest `sha256:275bf7eb8880781a9507b224fdea5a39c93d423736b0a933f21eaaa68cba7885`; created 2026-12-19 09:38:10 UTC; expires 2026-12-26 09:38:09 UTC. It is review-only, not host deployment authorization.
- PR #17 review submissions: 0; inline review threads: 0. PR #16 and #8 remain open; PR #16 is review-only restore/MySQL evidence validation, not proof of an actual isolated restore. PR inventory includes open Draft work #71–#62 and #59–#55; do not duplicate these branches or infer merge readiness.
- Current preview HTML readback SHA `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`. It declares RTL, free-form question field, local multi-domain routing scope, cheque-only synthetic workflow, and CSP `connect-src 'none'`. It explicitly states that reviewer identity is not authenticated and official legal sources are not verified. The offline UI must not be described as an authenticated legal service.
- Current offline boundary test readback SHA `4c70ba702582c5686321c1e066982d726780d92c`; assertions cover no outbound network, report-snapshot-bound one-time approval, fail-closed legal-source calculator and no claim of authenticated review/legal conclusion. These files were read, not newly executed outside CI.
- Historical cheque baseline rechecked: commit `4d4f7530c47f438a1d89e18afef246cec026391f`; exact push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) completed SUCCESS.
- Isolated restore of the 140.38 MB IranHost backup, separate DB validation, destination SHA comparison, live HTTPS/subpath, hosted mobile/network capture, authenticated reviewer, independent security/legal review and owner authorization naming exact SHA + URL remain NOT PROVIDED. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`; API and public smart chat disabled.
- No production files, `main`, DNS or production database changed. This record update advances the branch; CI/artifact evidence above belongs to payload source SHA `e7e9864`, not the resulting documentation commit. Re-read branch and rebuild a fresh artifact before transfer.


## Verification run — 2026-12-19 15:09 Asia/Tehran

- Branch name lookup confirms `dadyar/ai-chat-private-20261101` exists. The connector did not expose a direct branch-ref SHA in this run; therefore do not claim a newly observed live HEAD beyond the last commit explicitly fetched below.
- Fetched commit `74a834053849ff4a33ea395cac316148cd7d2c9e`: documentation-only change to this acceptance record.
- Exact commit push CI: stage-0 [50477456902](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50477456902) and public-only preview artifact workflow [50477456872](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50477456872), both completed SUCCESS.
- Exact commit PR-event CI: [50477461743](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50477461743), [50477461168](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50477461168), and [50477461374](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50477461374), all completed SUCCESS.
- Re-read `dadyar-preview/index.html` from the named branch; Git blob SHA `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`. It remains offline with CSP `connect-src 'none'`, synthetic-cheque scope, free-form question field, and explicit warnings that reviewer identity and official legal sources are not authenticated. The page says other subject areas are not analyzed in this preview.
- Re-read `tests/preview-offline-review-boundary.test.cjs`; blob SHA `4c70ba702582c5686321c1e066982d726780d92c`. Static regression assertions cover no outbound network APIs, report-snapshot-bound one-time approval, fail-closed legal-source calculator, and no claim of authenticated review or legal conclusion. These assertions were read, not independently executed outside CI.
- PR #17 review submissions: 0; review threads: 0. PR #16 and #17 remain open/Draft according to current search results.
- Historical cheque regression rechecked: commit `4d4f7530c47f438a1d89e18afef246cec026391f`; exact push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) completed SUCCESS.
- The five successful runs above are CI evidence only. No evidence of isolated restore of the 140.38 MB IranHost backup, separate DB validation, destination SHA comparison, live HTTPS/subpath test, hosted mobile/network capture, authenticated reviewer identity, independent security/legal review, or explicit owner authorization for a named SHA and URL was available in this run. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`; API/public smart chat remain disabled.
- No cPanel interactive session or host sandbox is available through the connected GitHub access. Required operator action: create a non-production sandbox outside the production document root, restore the backup there, validate the separate DB, compare destination SHA-256 values with the package manifest, and provide the hosted HTTPS/mobile/network evidence. Do not transfer credentials in chat.
- No production files, `main`, DNS, or production database were changed. The CI above belongs to commit `74a8340`; no claim is made that it proves host deployment.


## Automation verification — 2026-12-20 01:06 Asia/Tehran

- Re-read this acceptance record from `dadyar/ai-chat-private-20261101`; current blob SHA before this update: `ce4a1fd6ab6776754d57e70df08bcfdde9675475`.
- The latest appended snapshot in the branch records source payload commit `5edafc9609933318c3ff50024446423cf21dc498`. Exact-head push runs [50455257498](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50455257498) (Stage-0) and [50455257406](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50455257406) (public preview review artifact) completed SUCCESS. Three exact-head PR-event runs [50455264703](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50455264703), [50455264563](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50455264563), and [50455261542](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50455261542) also completed SUCCESS.
- Job-level readback for run 50455257406 confirms both `build-public-preview` and `roundtrip-verify` succeeded. The logged steps include Chromium/mobile gates, exact local HTTP subpath, ZIP verification, public-only artifact upload, exact-ID download, and post-download manifest verification. This is a CI review artifact, not deployment.
- The connected branch search confirms the requested branch exists. The current connector's branch-search response does not expose its raw tip SHA; the acceptance file is the authoritative readback used here, and no newer source SHA is claimed.
- PR #17 remains open/Draft; GitHub review submissions and inline review threads both read as empty. No independent human review is evidenced.
- Historical baseline rechecked: commit `4d4f7530c47f438a1d89e18afef246cec026391f`; exact push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) completed SUCCESS.
- The offline preview source and test were re-read. The page remains scoped to synthetic cheque intake, free-form question, local-only routing, CSP `connect-src 'none'`; it explicitly does not authenticate reviewer identity or verify official legal sources. Regression tests cover report-snapshot-bound one-time approval, rejected/pending review blocking export, invalidation after reviewer-field/checklist edits, and suppression of raw free-form question text from the downloadable report.
- No evidence of isolated restore of the 140.38 MB IranHost backup, separate DB validation, destination SHA comparison, live HTTPS/subpath response, hosted mobile/network capture, authenticated reviewer identity, independent legal/security review, or owner authorization naming an exact SHA and URL was available. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`; API/public smart chat remain disabled.
- Required host action remains: an authorized IranHost operator must create a non-production sandbox outside the production document root, restore the backup there, validate the separate DB (including a post-restore query), compare destination SHA-256 values to the exact package manifest, then capture HTTPS/subpath and 390×844 mobile/network evidence. No cPanel session or host sandbox is available through this connected GitHub access.
- No production files, `main`, DNS, or production database were changed.


## Automation verification — 2026-12-20 02:13 Asia/Tehran

- The requested branch exists. The latest acceptance-record snapshot was re-read; its blob SHA before this update was `9f2926faad854524b03694e53a240e05044f2719`. This connector did not expose the branch ref's raw tip SHA, so this record does not claim a new independently observed branch-tip SHA.
- Exact commit `f125291506cdd368bcd17337161e079133ead9e2` has completed push CI: Stage-0 [50542837204](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50542837204) and public-only preview build [50542837267](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50542837267), both SUCCESS. Job-level inspection confirms contract tests, secret-history audit, release-blocker audit, cheque evidence audit, fail-closed release assertion and browser smoke succeeded in Stage-0. Preview build and roundtrip verification succeeded, including Chromium/mobile gates, exact local HTTP subpath, ZIP/manifest verification, upload of public HTML plus integrity manifest only, exact-ID download and post-download verification. The Stage-0 public artifact upload was skipped by design; the separate preview workflow uploaded and verified a review-only artifact. These are CI/Artifact results, not hosted deployment evidence.
- PR-event CI associated with the same commit also returned three completed SUCCESS runs: [50542842727](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50542842727), [50542841141](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50542841141), and [50542841050](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50542841050).
- Current open PR search shows #71, #70, #69, #68 and earlier work still open/Draft. PR #17 review submissions and inline review threads were independently queried and both returned empty arrays. PR #49 documents a read-only restore-evidence checker and its historical exact-head test results, but explicitly states `restore_proven=false`; this is not a real host restore.
- Historical cheque baseline re-fetched: commit `4d4f7530c47f438a1d89e18afef246cec026391f`; exact push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) is completed SUCCESS.
- The latest acceptance record still reports the preview as offline, cheque-synthetic-only, with free-text intake and local topic hints. Reviewer identity is not authenticated; official legal sources are not authenticated; the 27 domains are not represented as fully operational legal coverage. No real client data or secrets belong in fixtures.
- No evidence supplied for isolated restore of the 140.38 MB IranHost backup, separate DB validation, destination SHA/manifest comparison, live HTTPS/subpath test, hosted 390x844 mobile/network capture, authenticated reviewer, independent security/legal review, or owner authorization naming exact SHA and URL. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`; API and public smart chat remain disabled.
- Required owner/operator action: authorized IranHost operator creates a disposable sandbox outside production Document Root, restores the backup only there, validates a separate database with post-restore queries, compares every destination public-file SHA-256 against the exact fresh artifact manifest, and supplies sanitized HTTPS/subpath, mobile and zero-network evidence. No cPanel interactive session or host sandbox is available through this GitHub connection. Do not send credentials in chat.
- No `main`, production files, DNS or production database were changed.


## Verification run — 2026-12-20 03:05 Asia/Tehran

- Re-read the branch acceptance record; pre-update blob SHA: `5df4e10edd9fa293c61e7d7b3d5fb2f6a5abf662`. Re-read `dadyar-preview/index.html` (blob `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`) and `tests/preview-offline-review-boundary.test.cjs` (blob `2e0aba3124e8fd44f36c3bbba7200e448d03cc60`). The page remains RTL, offline, synthetic-cheque-only, with CSP `connect-src 'none'`; it explicitly says reviewer identity is not authenticated and no official legal source is verified. The test source asserts no fetch/XHR/WebSocket/sendBeacon, snapshot-bound one-time approval, rejection blocking export, invalidation after reviewer-field/checklist edits, and no raw free-text question in the report. These were source readbacks, not a fresh independent test execution.
- Exact push workflow query for commit `f125291506cdd368bcd17337161e079133ead9e2` returned Stage-0 [50542837204](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50542837204) and public preview review artifact [50542837267](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50542837267), both completed SUCCESS. This is CI evidence for that exact commit, not proof that it is still the live branch tip or that the site was deployed.
- PR #17 review submissions and inline review threads were queried directly; both arrays are empty. PR #16 and #17 remain open/Draft in the latest PR search. The PR descriptions report branch protection disabled; this run did not obtain an authoritative raw branch-protection response, so treat protection as unverified pending direct repository settings read.
- Historical cheque baseline rechecked: commit `4d4f7530c47f438a1d89e18afef246cec026391f`; exact push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) returned completed SUCCESS.
- Current branch-tip SHA could not be independently read through the available GitHub connector in this run. Recent commit search returned old repository initialization/history rather than a reliable current tip; do not infer a new HEAD from it. This record update will itself create a new commit; read back its returned SHA and file before claiming success.
- No evidence of isolated restore of the 140.38 MB IranHost backup, separate database validation, destination SHA-256 comparison against the exact artifact manifest, live HTTPS/subpath response, hosted 390x844 mobile/network capture, authenticated reviewer identity, independent security/legal review, or owner authorization naming exact SHA and URL. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`; API and public smart chat remain disabled.
- Required authorized IranHost operator action: create a disposable sandbox outside production Document Root, restore the backup only there, validate the separate DB with post-restore queries, compare every destination public-file SHA-256 against a freshly built exact-SHA manifest, then provide sanitized HTTPS/subpath, mobile and zero-network evidence. No cPanel interactive session or host sandbox is available through this GitHub connection. Do not send credentials in chat.
- No `main`, production files, DNS, or production database were changed.
