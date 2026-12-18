> **Live branch and exact-head verification — 2026-12-18 00:07 Asia/Tehran:** GitHub branch endpoint resolves `dadyar/ai-chat-private-20261101` to `47fbbee520e629e4172bfbdcba58e023c09e831d` (parent `e167c3629c479e0661bff8139b022d75ca0cba45`). Exact-head push runs [50140306884](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50140306884) (stage-0) and [50140306934](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50140306934) (public-only preview) completed SUCCESS. Three PR-triggered runs on the same SHA [50140323487](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50140323487), [50140322740](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50140322740), and [50140318516](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50140318516) completed SUCCESS. Preview artifact [17157620630](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50140306934/artifacts/17157620630), 19,911 bytes, digest `sha256:d1b57b8c0af9e61f4daa444c4e17694bcfc5d710f5c6c0589f791ecb0340c929`, expires 2026-12-24T19:39:15Z; metadata binds it to this exact branch and SHA. It is review-only. PR #17 has no submitted reviews and no inline review threads. Branch protection is disabled; repository visibility is public. Preview source explicitly states reviewer identity is not authenticated and official legal sources are not verified. Restore of the 140.38 MB host backup, isolated DB health, destination SHA, hosted HTTPS/mobile/network acceptance, independent security/legal review, and exact-release owner authorization remain unproven. Keep backup_restore_verified=false, destination_verified=false, deployment_authorized=false; keep API/public smart chat disabled. No production files, DNS, database, or main changed.
 
---

> **Authoritative exact-head refresh — 2026-12-17 23:07 Asia/Tehran:** PR #17 reports head `e167c3629c479e0661bff8139b022d75ca0cba45` on `dadyar/ai-chat-private-20261101`. Exact-head push runs [50116842797](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50116842797) (Stage-0) and [50116842937](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50116842937) (public-only preview) completed SUCCESS on that SHA. Stage-0 jobs `verify-existing-frontend` and `audit-release-posture-after-ci` succeeded; preview jobs `build-public-preview` and `roundtrip-verify` succeeded. Three PR-triggered runs on the same SHA also completed SUCCESS: [50116853964](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50116853964), [50116853235](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50116853235), [50116848988](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50116848988). Review-only artifact [17143809607](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50116842937/artifacts/17143809607): 19,909 bytes; GitHub digest `sha256:783b188cbac1d987e61b7a1aaafe528a36d5e605e15880189254f6fd0c46be8f`; artifact metadata binds its name to exact source SHA `e167c3629c479e0661bff8139b022d75ca0cba45`. It is review-only, not deployment authorization. PR #17 remains Draft with zero submitted reviews and zero review threads. PR #16 is also open/Draft. Repository is public. No evidence proves restore of the 140.38 MB host backup, isolated DB health, destination SHA match, hosted HTTPS/mobile/network acceptance, authenticated reviewer identity, independent legal/security review, or explicit owner authorization. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`; keep API/public smart chat disabled. No production deployment is authorized. Historical cheque fix `4d4f7530c47f438a1d89e18afef246cec026391f` was re-fetched; run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) is completed/success on that historical SHA only.

---

> **Authoritative exact-head refresh — 2026-12-17 16:06 Asia/Tehran:** GitHub Actions artifact metadata confirms branch `dadyar/ai-chat-private-20261101` and exact source SHA `4464312ebd5267ff1ad096977f0ffff488fc3a83`. Push Stage-0 [50044110489](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50044110489) and public-only preview [50044110461](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50044110461) both completed SUCCESS on that exact SHA. Stage-0 jobs `verify-existing-frontend` and `audit-release-posture-after-ci` succeeded. Preview jobs `build-public-preview` and `roundtrip-verify` succeeded: source syntax, full-history secret-signature audit, committed contract tests, release-blocker assertion, Chromium/mobile gates, local subpath HTTP, ZIP/manifest checks, exact-ID artifact download, and downloaded-payload re-verification all completed successfully. Review-only artifact [17110917431](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50044110461/artifacts/17110917431): 19,912 bytes; digest `sha256:0f0b21aeb8a13307f0fd2f9b91083aa67006942233cd68d1d8d3200ebaa248e3`; created 2026-12-17T11:40:07Z and expires 2026-12-24T11:40:06Z. Artifact metadata pins the exact branch and SHA. It is review-only, not deployment authorization. PR #17 remains Draft with zero submitted reviews and zero review threads. Repository remains public and branch protection disabled. Restore, isolated DB, destination SHA, hosted HTTPS/mobile/network acceptance, authenticated reviewer identity, independent legal/security review, and explicit owner authorization remain unproven. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`; keep API/public smart chat disabled. No production deployment is authorized.

---

> **Correction — 2026-12-17 15:08 Asia/Tehran:** The current AI branch head `92d99cd754a4726bdf979bc9cdd4f829d62f7e65` already contains the mobile regression for invalidating a local approval after reviewer-note edits. Verified in `tests/dadyar-preview-mobile-device-emulation.test.cjs` (blob `10f2734d6d89c19464ad0c14b12c1999ce926b95`): both `reviewerMutationInvalidatedApproval` / `freshReviewAfterMutationEnabled` and `editedNoteInvalidatesApproval` / `freshReviewAfterEditEnabled` are asserted. PR #71 remains a separate, unmerged branch based on an older base; do not treat it as the only location of this regression. This proves invalidation in the local offline UI only, not reviewer identity/authentication. Exact-head CI: Stage-0 [50034348674](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50034348674) and preview build [50034348631](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50034348631), both SUCCESS. Artifact [17106816172](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50034348631/artifacts/17106816172), 19,909 bytes, SHA-256 `2a00708987a7e89ceb8a8f87eff33127ab5e027d77e1c345ea3fee02df9acb8e`, is review-only. Release remains NOT_READY; no deployment authorization.

---

> **Authoritative live-head update — 2026-12-17 14:12 Asia/Tehran (supersedes all older candidate pins below):** GitHub live ref `dadyar/ai-chat-private-20261101` resolves to `796b44fbc7fd9195dd828d7548f5f731f6f8c2ec`. Exact-head push Stage-0 [50022700310](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50022700310) and public-only preview build [50022700434](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50022700434) completed SUCCESS. Stage-0 jobs `verify-existing-frontend` and `audit-release-posture-after-ci` succeeded. Preview jobs `build-public-preview` and `roundtrip-verify` succeeded. The build steps for source syntax, secret-history audit, all committed contract tests, release-blocker audit, cheque evidence audit, release-block assertion, Chromium/mobile gates, local subpath HTTP, ZIP verification and exact-ID round-trip all completed successfully. Artifact [17101012785](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50022700434/artifacts/17101012785): 19,913 bytes; GitHub digest `sha256:6cac3a5f583266dffd42b7f7e1bdc21ff1af677ae0c667d775cf8986dd0ac3f2`; created 2026-12-17T09:40:12Z and expires 2026-12-24T09:40:12Z. Metadata binds it to this branch and exact source SHA. It is review-only, not deployment authorization. Re-read live ref and artifact metadata immediately before any transfer; if the branch moves, discard this candidate.

> **Release decision: NOT_READY.** PR #17 is Draft; review submissions and inline review threads are empty. The acknowledgement in `dadyar-preview/index.html` is explicitly local and unauthenticated. The separate PR #71 regression for invalidating approval after reviewer-note edits is not merged into this head. No evidence proves restoration of the 140.38 MB hosting backup, isolated database health, destination SHA match, actual hosted HTTPS/security-header/mobile/network acceptance, authenticated reviewer identity, independent legal/security review, or explicit owner authorization. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`; keep API/public smart chat disabled. Repository remains public and branch protection is disabled. No production deployment is authorized.

> **Exact candidate transfer boundary:** only public `index.html` and `INTEGRITY.json` may enter the public preview directory; never upload `handoff/`, backup contents, operator notes, client data, credentials, or review evidence. Before transfer, the authorized hosting operator must restore the backup in a disposable sandbox outside production document root, validate a separate test DB with `SELECT 1` and `SHOW TABLES`, verify destination SHA-256 against this candidate's manifest, and test actual HTTPS `/dadyar-preview/` at 390×844 with zero network/API requests. Obtain independent security/legal review and separate explicit owner approval for this exact SHA and URL. If any check is missing or mismatched, do not transfer or publish.

---

> **Authoritative live-head update — 2026-12-17 13:08 Asia/Tehran (supersedes all older candidate pins below):** GitHub live ref `dadyar/ai-chat-private-20261101` resolves to `1ee920bc9a97209c7b4aba19e5091e63cf8dae45`. Exact-head push Stage-0 [50011423746](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50011423746) and public-only preview build [50011423835](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50011423835) completed SUCCESS. Stage-0 jobs `verify-existing-frontend` and `audit-release-posture-after-ci` succeeded; preview jobs `build-public-preview` and `roundtrip-verify` succeeded. The preview run's artifact [17095342200](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50011423835/artifacts/17095342200) is named for the exact source SHA, size 19,907 bytes, digest `sha256:af541dcaccdbc33dd13e72ae8750a8056afccb4c02d24a6fe38ad9a68ac0909f`, created 2026-12-17T08:35:47Z and expires 2026-12-24T08:35:47Z. Metadata binds it to branch `dadyar/ai-chat-private-20261101` and source SHA above. This artifact is review-only, not deployment authorization. Re-read the live ref and artifact metadata immediately before any transfer; if the branch moves, discard this candidate.
>
> **Current release decision: NOT_READY.** PR #17 remains Draft; review submissions and inline review threads are both empty. The local reviewer acknowledgement in `dadyar-preview/index.html` is explicitly unauthenticated. PR #71 carries a reviewer-note-change invalidation regression on a separate head and is still Draft; its PR CI success does not mean that regression is present on this branch. No evidence proves restoration of the 140.38 MB hosting backup, isolated DB health, destination SHA match, hosted HTTPS/security headers/mobile/network acceptance, authenticated reviewer identity, independent legal/security review, or explicit owner authorization. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`; keep API/public smart chat disabled. Repository is public and branch protection is disabled; owner must privatize it and enable branch protection/review requirements before any sensitive workflow. No production deployment is authorized.
>
> **Transfer gate for this candidate:** only the public HTML and `INTEGRITY.json` may enter the public preview directory; never upload `handoff/`, backup contents, operator notes, client data, credentials, or review evidence. The hosting owner/operator must first restore the backup in a disposable sandbox outside the production document root, validate a separate test DB with `SELECT 1` and `SHOW TABLES`, verify destination file SHA-256 against this candidate's manifest, and test the actual HTTPS `/dadyar-preview/` destination at 390×844 with zero network/API requests. Record evidence without secrets, then obtain independent security/legal review and separate explicit owner approval for this exact SHA and URL. If any check is missing or mismatched, do not transfer or publish.

---

> **Current-head evidence reconciliation (2026-12-17 02:41 UTC):** GitHub live ref `dadyar/ai-chat-private-20261101` resolves to `32de050cc64c9869fceafeb08524747fd9942b29`. Exact-head push Stage-0 run [49961173029](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49961173029) and public preview build [49961173036](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49961173036) completed SUCCESS. The preview build's `build-public-preview` and `roundtrip-verify` jobs succeeded, including the exact-ID artifact download and manifest recheck. Artifact [17073287801](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49961173036/artifacts/17073287801): 19,913 bytes; SHA-256 `e5e28e5ff7b11188631a391fac60530af128dcd80adb31533295b2d32c5539c6`; expires 2026-12-24T02:41:00Z. Artifact metadata binds the exact branch and source SHA. This is a review-only artifact, not deployment authorization. Re-read the live ref and artifact metadata immediately before any transfer; if the branch moves, discard this candidate.

**Release decision remains NOT_READY.** CI and artifact round-trip do not prove restoration of the 140.38 MB hosting backup, a real destination, authenticated reviewer identity, independent legal/security review, or owner authorization. Re-read the live ref and artifact metadata immediately before any transfer; if the branch moves, discard this candidate.

Status: operational procedure only. This document does not authorize deployment.

## Hard boundary

- Use a disposable hosting sandbox and a separate test database/account.
- Never restore into the production document root or production database.
- Do not change DNS, `main`, production files, production database, API credentials, or public AI chat.
- Use synthetic cheque data only. Do not place client records, secrets, passwords, session cookies, or API keys in the repository, logs, screenshots, or evidence bundle.
- Keep the preview offline. Its browser policy must continue to deny all network connections, including API endpoints.

## 1. Pin the candidate artifact

The currently verified review candidate at this document revision is commit `32de050cc64c9869fceafeb08524747fd9942b29` with artifact `17073287801`. Its archive digest is `e5e28e5ff7b11188631a391fac60530af128dcd80adb31533295b2d32c5539c6`. Before installation, re-read the live branch ref and require that it still equals this SHA; verify the artifact metadata, archive digest, public-file manifest, and destination hashes. If the branch moves, discard this candidate and repeat the checks.

## 2. Prepare the isolated destination

The authorized hosting operator should create a temporary sandbox outside the production document root, for example a separately protected subdomain or an isolated directory with access restrictions. Create a new, empty test database with a distinct name and a least-privilege test database user.

Record the sandbox hostname, directory, database name, operator, UTC start time, and cleanup deadline in the evidence record. Do not record credentials.

## 3. Restore proof

Restore the 140.38 MB hosting backup only into the isolated sandbox. Record:
- backup filename, byte size, and SHA-256 before restore;
- backup creation timestamp and available provider metadata;
- restore start/end time and the exact isolated destination;
- restore tool output and any warnings;
- resulting file inventory and database inventory.

A provider label such as “Complete” or a matching backup size is not restore proof. Run a read-only connection check against the isolated database:

```sql
SELECT 1;
SHOW TABLES;
```

Record the result, database server/version, and table count. Do not run migrations or write tests against production. If the backup contains real client information, restrict access to the sandbox, do not copy its contents into GitHub or this evidence bundle, and securely destroy the sandbox after the test.

## 4. Validate the preview payload

Inspect the archive listing before extraction. Do not upload operator handoff files, internal notes, credentials, or backup evidence to a public web root. After extraction, calculate SHA-256 for every public payload file and compare it with the archive's integrity manifest. Record the exact destination path, file size, SHA-256, and the reviewed source commit. Any mismatch is a hard stop.

The intended URL path is `/dadyar-preview/`. Do not expose it publicly until the owner has separately authorized the destination and the security review is complete.

## 5. HTTP and mobile acceptance

From a clean browser profile, verify the exact destination:
- HTTPS certificate is valid and redirects do not leave the approved hostname.
- Response is HTTP 200 and has an appropriate HTML content type.
- `Content-Security-Policy` includes `connect-src 'none'` and `frame-ancestors 'none'`.
- `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, and `Cache-Control: no-store` are present.
- At 390×844, DPR 3, touch enabled: no horizontal overflow or clipped controls.
- Synthetic cheque report is blocked before review, remains blocked after a rejected review, becomes downloadable only after an approved local review, and the approval is consumed after download.
- Editing reviewer notes after approval invalidates that approval and requires a fresh review.
- Browser network log contains no external request, same-origin API request, or unexpected asset request.

A local acknowledgement is not identity authentication. Do not describe the preview as having authenticated human review unless a separately reviewed identity provider and revocation design have been implemented and tested.

## 6. Release decision and cleanup

Release remains blocked unless all of these are independently evidenced:
- isolated restore succeeded;
- isolated database check succeeded;
- destination file hashes match the pinned artifact manifest;
- HTTPS/security headers and mobile checks passed on the actual hosted destination;
- independent code/security review is recorded;
- reviewer identity and revocation are implemented if the workflow claims authenticated review;
- the owner grants a separate, explicit authorization for this exact artifact and destination.

Otherwise record `NOT_READY`, keep API and public smart chat disabled, and do not provide a public deployment link. After evidence is reviewed, securely remove the temporary database, files, subdomain/directory, and temporary accounts. Record cleanup completion. No production resources are to be modified by this procedure.


## CI evidence refresh — 2026-12-14 (review artifact only)

- Push head observed in GitHub Actions: `5c3de265fbe3c11ae3c9ed1726938471c48ada69` on `dadyar/ai-chat-private-20261101`.
- Stage-0 push run: [49173905015](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49173905015), completed SUCCESS.
- Public preview build and round-trip run: [49173905103](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49173905103), completed SUCCESS. The build, local subpath HTTP check, ZIP integrity verification, upload, download-by-artifact-ID, and round-trip manifest verification steps completed successfully.
- Review-only artifact: [16700274246](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49173905103/artifacts/16700274246), 19,911 bytes; GitHub artifact digest `sha256:34ffaac09d2592f1a16779cbbbd4c675931321272adf57c211fe311ee931f57a`; name binds it to source SHA `5c3de265...`; expiry 2026-12-20T22:41:51Z.
- The artifact contains only the public preview payload and integrity manifest. It is a review candidate, not a deployment authorization. It does not prove restoration of the 140.38 MB hosting backup or validate any hosting destination.
- Therefore `Current release candidate: none verified.` remains the release decision until isolated restore, isolated database checks, destination SHA matching, hosted HTTPS/security-header/mobile/network tests, independent security/legal review, reviewer identity controls, and explicit owner authorization are evidenced.
- Repository visibility is still Public. PR17 is Draft; its review submissions and inline review threads are empty. Do not upload operator handoff material or real client data to the public repository.


## Exact-head evidence refresh — 2026-12-14 (0a186a6)

- Source commit: `0a186a62a79cf723e7fb00c779f2e2d66cb4a61a`.
- Stage-0 push run: [49200475762](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49200475762), completed SUCCESS. The contract/security/history/source-evidence/release-blocker/browser checks passed; artifact upload was skipped in this stage-0 workflow by design.
- Public preview build and round-trip run: [49200475769](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49200475769), completed SUCCESS. Chromium/mobile gates, exact local subpath HTTP serving, ZIP integrity, upload, download by exact artifact ID, and manifest round-trip verification all completed successfully.
- Review-only artifact: [16711859806](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49200475769/artifacts/16711859806), 19,912 bytes; digest `sha256:fa4cb1acd5d5a9eb33929740cfd5ca1c3ce097f424e76ed490a63a45cb25c85b`; artifact name binds it to source commit `0a186a62...`.
- This artifact is review-only, not deployment authorization. It does not prove restore of the 140.38 MB hosting backup or validate a hosting destination. Keep `backup_restore_verified=false`, `destination_verified=false`, and deployment authorization false until isolated restore, isolated DB checks, destination SHA matching, hosted HTTPS/security-header/mobile/network tests, reviewer identity controls, independent review, and explicit owner authorization are evidenced.
- Repository visibility remains Public; PR17 is Draft with zero submitted reviews and zero inline review threads. Do not upload operator handoff material or real client data.

## Exact-head evidence refresh — 2026-12-14 (c1c5679)

- Exact source head: `c1c567904638d805872109bbac569ca4d34b02b0`, confirmed by PR #17 head_sha and the workflow artifact metadata (head_branch matches this experimental branch).
- Stage-0 push run: [49206388357](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49206388357), completed SUCCESS. Required verification job and the read-only repository-posture audit both completed successfully; artifact upload was intentionally skipped in this workflow.
- Public-only preview build and round-trip run: [49206388279](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49206388279), completed SUCCESS. Contract tests, release-blocker assertion, Chromium/mobile gates, local subpath HTTP, ZIP verification, upload, exact-ID download, and manifest round-trip all succeeded.
- Review-only artifact: [16715111015](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49206388279/artifacts/16715111015), 19,913 bytes; digest `sha256:761e2bf87f19ab271d34e8bc9219bd8e1f5ce1d8ef51e3c234c35fef80ae9be7`; artifact metadata pins source SHA to `c1c567904638d805872109bbac569ca4d34b02b0`; expires 2026-12-21T03:36:37Z.
- PR-triggered stage-0 runs on this head: [49206395543](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49206395543), [49206393499](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49206393499), and [49206394864](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49206394864), all completed SUCCESS. These are PR checks, not additional push artifacts.
- This artifact remains review-only. It does not prove isolated restoration of the 140.38 MB hosting backup, destination hash matching, reviewer identity authentication, or deployment authorization. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`, API disabled, and the release decision `NOT_READY`.
- Repository visibility remains Public; PR17 is Draft with zero submitted reviews and zero inline review threads. Do not upload operator handoff material or real client data.


## Latest exact-head CI evidence (2026-12-14)

- Branch: `dadyar/ai-chat-private-20261101`; source commit: `508fdfdb802ad3fdacc1840a0ae97faf5b712e0c`.
- Push Stage-0 run [49221621741](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49221621741): completed SUCCESS. Both `verify-existing-frontend` and `audit-release-posture-after-ci` jobs succeeded. Contract tests, secret-history audit, browser smoke test, and release-blocker assertion succeeded; preview artifact upload was intentionally skipped in this workflow.
- Push preview run [49221621761](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49221621761): completed SUCCESS. `build-public-preview` and `roundtrip-verify` succeeded, including contract tests, Chromium/mobile gates, exact local subpath HTTP, ZIP/manifest verification, exact-ID download, and downloaded-payload re-verification.
- Review-only artifact [16721126470](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49221621761/artifacts/16721126470): 19,911 bytes; digest `sha256:35b86f208b0699db53980a061095568ea5924d7d0316a9eeda9e737cd2899f7e`; metadata binds `head_branch=dadyar/ai-chat-private-20261101` and `head_sha=508fdfdb802ad3fdacc1840a0ae97faf5b712e0c`; expires 2026-12-21T05:45:05Z.
- PR #17 currently has zero submitted reviews and zero inline review threads. Historical baseline: commit `4d4f7530c47f438a1d89e18afef246cec026391f` has successful Stage-0 run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440).
- This artifact is review-only. These CI results do not prove isolated restoration of the 140.38 MB hosting backup, authenticated human reviewer identity, production destination hash matching, or deployment authorization. Keep backup restore, destination verification, and deployment authorization false; keep public API disabled. Do not deploy from this runbook.

## Exact-head evidence refresh — 2026-12-14 (2e0b9c2)

- Branch: `dadyar/ai-chat-private-20261101`; exact source SHA: `2e0b9c27e084e9e889a6b45b394f5712e725c2c0`, confirmed by the push workflow artifact metadata.
- Push Stage-0 [49228787469](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49228787469): SUCCESS. `verify-existing-frontend` and `audit-release-posture-after-ci` jobs succeeded; syntax, full-history secret-signature audit, committed contract tests, release-blocker assertion, cheque-source evidence audit, and headless browser smoke test completed successfully. Preview artifact upload is skipped in this workflow by design.
- Push preview [49228787496](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49228787496): SUCCESS. `build-public-preview` and `roundtrip-verify` succeeded. Chromium/mobile gates, exact local subpath HTTP, ZIP/manifest validation, upload, exact-ID download, and downloaded-payload re-verification completed successfully.
- Review-only artifact [16723802525](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49228787496/artifacts/16723802525): 19,913 bytes; SHA-256 `19477c034a3053daa338bba195d51c9fcd20fbc1070ed53392a88ab6853e1e3f`; metadata pins branch `dadyar/ai-chat-private-20261101` and source SHA `2e0b9c27e084e9e889a6b45b394f5712e725c2c0`; expires 2026-12-21T06:41:04Z.
- This artifact is review-only. CI does not prove restoration of the 140.38 MB hosting backup, isolated DB health, destination SHA matching, reviewer identity authentication, independent legal/security approval, or deployment authorization. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`; keep API/public smart chat disabled. Repository remains public and PR17 remains Draft with no submitted review; do not publish operator handoff or client data.


## Exact-head evidence refresh — 2026-12-14 (latest observed branch-base SHA)

- PR #71 identifies the current base branch SHA as 319401f105813a2bde7dd355a5913335e0dee8b3; treat this as the latest branch-head evidence available in the connected GitHub records, and re-read the live ref before any packaging or transfer.
- Push Stage-0 run [47609249070](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/47609249070): completed SUCCESS.
- Push preview workflow [47609249165](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/47609249165): completed SUCCESS.
- PR-triggered Stage-0 runs associated with this SHA: [47609253159](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/47609253159), [47609254128](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/47609254128), and [47609254153](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/47609254153), all completed SUCCESS.
- No artifact ID, archive digest, or hosted destination proof was returned in this run's verified metadata; do not infer or reuse an older artifact. This refresh records CI status only.
- PR #17 review submissions: none; inline review threads: none. PR #17 remains Draft. Repository visibility and branch-protection posture still require owner verification; do not publish operator handoff material in a public repository.
- The preview source was re-read from the branch. It remains offline (CSP connect-src none), discloses that the local reviewer is unauthenticated, and states that no official legal source is currently verified for legal answers.
- Release remains NOT_READY: isolated restore of the 140.38 MB hosting backup, isolated DB checks, exact artifact/destination SHA matching, hosted HTTPS/security-header/mobile/network checks, authenticated reviewer identity, independent review, and explicit owner authorization are not evidenced.


## Exact-head evidence refresh — 2026-12-14 (c6f29be)

- Push source SHA: `c6f29be8d608004f66e74fa4f76428c6777a549c`; the preview artifact metadata independently binds `head_branch=dadyar/ai-chat-private-20261101` and this exact `head_sha`.
- Push Stage-0 [49237697892](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49237697892): completed SUCCESS. Both `verify-existing-frontend` and `audit-release-posture-after-ci` jobs completed successfully, including syntax, full-history secret-signature audit, committed contract tests, release-blocker assertion, and headless browser smoke test. Preview artifact upload is skipped in this workflow by design.
- Public-only preview build [49237697902](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49237697902): completed SUCCESS. `build-public-preview` and `roundtrip-verify` jobs succeeded. The recorded steps include contract tests, release-blocker assertion, Chromium/mobile browser gates, exact local subpath HTTP, ZIP and manifest verification, upload, exact-ID download, and downloaded-payload re-verification.
- Review-only artifact [16727538157](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49237697902/artifacts/16727538157): 19,913 bytes; SHA-256 `4bb08ccacc970d114c1f51e6db3f9fbaba64483f3a70c75bb53f20401ecc09b7`; artifact metadata pins the exact branch and source SHA above; expires 2026-12-21T07:45:02Z.
- This is a review-only artifact, not deployment authorization. No evidence here proves restoration of the 140.38 MB hosting backup, isolated database health, destination file hash matching, authenticated reviewer identity, independent legal/security approval, or owner authorization. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`; keep API and public smart chat disabled. Repository visibility remains a separate owner/security control.


## Exact-head evidence refresh — 2026-12-14 (45f9f02)

- Source commit: `45f9f024b817bdcfaf4c7d499135d523bbea5eb2`, commit title: docs: record exact-head c6f29be preview CI evidence.
- Push Stage-0 [49277410478](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49277410478): completed SUCCESS. The exact-head stage-0 workflow completed its verification and release-posture audit.
- Public-only preview build [49277410632](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49277410632): completed SUCCESS. Both `build-public-preview` and `roundtrip-verify` jobs succeeded. Recorded gates include source syntax, full-history secret-signature audit, committed contract tests, release-blocker assertion, Chromium/mobile browser checks, exact local subpath HTTP, ZIP/manifest verification, artifact upload, exact-ID download, and downloaded-payload re-verification.
- Review-only artifact [16746301238](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49277410632/artifacts/16746301238): 19,913 bytes; SHA-256 `b1d22eb0f6cdb9c5854a65a53aab48d6a2e54a9fee2cb16e75872f837531f738`; artifact metadata pins branch `dadyar/ai-chat-private-20261101` and exact source SHA `45f9f024b817bdcfaf4c7d499135d523bbea5eb2`; expires 2026-12-21T11:38:53Z.
- This artifact is review-only, not deployment authorization. No evidence proves isolated restoration of the 140.38 MB hosting backup, isolated database health, destination SHA matching, authenticated reviewer identity, independent legal/security approval, or owner authorization. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`; keep API/public smart chat disabled.


## Exact-head evidence refresh — 2026-12-14 (f9a8da0)

- Live experimental branch and PR #17 `head_sha`: `f9a8da0b9bdb4b0b2904343befe78690bbb0169f`; commit adds the Persian isolated-restore evidence form.
- Exact-head push Stage-0 [49299768221](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49299768221): completed SUCCESS. Both `verify-existing-frontend` and `audit-release-posture-after-ci` succeeded. Recorded successful steps include syntax checks, full-history secret-signature audit, every committed contract test, release-blocker assertion, cheque-source evidence audit, and headless browser smoke test.
- Exact-head public-only preview build [49299768205](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49299768205): completed SUCCESS. Both `build-public-preview` and `roundtrip-verify` succeeded. Chromium/mobile gates, exact local subpath HTTP, ZIP/manifest verification, public-only upload, exact-ID download, and downloaded-payload re-verification succeeded.
- Review-only artifact [16757342174](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49299768205/artifacts/16757342174): 19,912 bytes; digest `sha256:959c4ad7557496df5901850f1971d03e59f0d2494d78c3b75db61a8fa7153236`; metadata pins branch `dadyar/ai-chat-private-20261101` and exact source SHA `f9a8da0b9bdb4b0b2904343befe78690bbb0169f`; expires 2026-12-21T13:42:24Z.
- PR-triggered Stage-0 runs on this exact head: [49299784978](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49299784978), [49299781662](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49299781662), and [49299780354](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49299780354), all completed SUCCESS.
- PR #17 remains Draft, with zero submitted reviews and zero inline review threads. Repository visibility remains Public. Do not publish operator handoff material or client data.
- This artifact is review-only, not deployment authorization. No evidence proves isolated restoration of the 140.38 MB hosting backup, isolated DB health, destination SHA matching, hosted HTTPS/security-header/mobile/network checks, authenticated reviewer identity, independent legal/security approval, or owner authorization. Keep `backup_restore_verified=false`, `destination_verified=false`, and `deployment_authorized=false`; keep API and public smart chat disabled. Do not deploy from this runbook.


## Live branch-head reconciliation — 2026-12-14 14:41 UTC (authoritative for this run)

This section supersedes every older “latest/current head” statement above. Those historical entries are retained only as history and must not be used to select an artifact.

- Live branch API ref: `dadyar/ai-chat-private-20261101` -> `6ebc7893af5ed6028161d5b5118d492928dced97` (parent `f9a8da0b9bdb4b0b2904343befe78690bbb0169f`). Branch protection is disabled.
- PR #17 live metadata independently reports the same `head_sha=6ebc7893af5ed6028161d5b5118d492928dced97`; it remains Open and Draft. Its submitted reviews and inline review threads are both empty.
- Exact-head push Stage-0 [49311574179](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49311574179): completed SUCCESS.
- Exact-head public preview workflow [49311574349](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49311574349): completed SUCCESS. Both `build-public-preview` and `roundtrip-verify` jobs succeeded. Steps include full-history secret-signature audit, committed contract suite, release-blocker assertion, Chromium/mobile gates, local subpath HTTP, ZIP/manifest checks, upload, exact-ID download, and downloaded-payload re-verification.
- Review-only artifact [16763648179](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49311574349/artifacts/16763648179): 19,912 bytes; digest `sha256:e6cb3dfe0e42e4cc647435d8a3b5a21f1a3a6151cdaac15a9fa48431cf3e6023`; artifact metadata pins branch and exact source SHA above; expires 2026-12-21T14:41:02Z.
- Repository API reports `private=false`; branch protection reports `protected=false`. Do not place operator handoff, backup contents, credentials, or client data in this public repository.
- PR #17 current metadata: Open, Draft, 917 commits, 341 changed files; no submitted reviews or inline threads. Keep Draft; do not merge.
- Historical cheque gate remains: commit `4d4f7530c47f438a1d89e18afef246cec026391f` tests evidence selection and an explicit acknowledgement gate. Historical Stage-0 run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) is retained as the baseline, not as evidence for the current head.

**Release remains NOT_READY.** No hosting cPanel session or isolated restore evidence is available in this run. The 140.38 MB provider backup has not been restored here; isolated DB checks, destination SHA-256 comparison, actual hosted HTTPS/security headers/mobile/network tests, authenticated reviewer identity, independent legal/security review, and explicit authorization for this exact artifact and URL remain unproven. Keep API/public smart chat disabled and do not deploy. No production files, main, DNS, or production database may be changed.


## Live GitHub reconciliation — 2026-12-14 15:41 UTC (PR #17 head)

- PR #17 live head SHA: `a7778cbc4947cd356dca34026cc0d0449b21b50b`; branch `dadyar/ai-chat-private-20261101`; PR remains open and Draft. Repository visibility is Public.
- Exact-SHA workflow runs: Stage-0 [49324991031](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49324991031), [49324991473](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49324991473) and [49324988389](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49324988389) completed SUCCESS; public-only preview [49324971509](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49324971509) completed SUCCESS. All run metadata reports the same exact head SHA.
- Preview artifact [16772903838](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49324971509/artifacts/16772903838): 19,912 bytes; digest `sha256:12f49e50b22215d8b526041de931d821844c1053d975f76e7cbd47fa85e4b6c8`; not expired at inspection; expiry 2026-12-21T15:42:48Z. This is review-only and not deployment authorization.
- PR #17 review submissions endpoint returned zero reviews. Historical fix [4d4f7530c47f438a1d89e18afef246cec026391f](https://github.com/drmehdisehat-cloud/radyar-mvp/commit/4d4f7530c47f438a1d89e18afef246cec026391f) is confirmed as the synthetic cheque evidence-selector/acknowledgement-gate test. Historical run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) completed SUCCESS on 2026-11-06.
- Current preview source file `dadyar-preview/index.html` blob SHA: `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`. It explicitly states local reviewer acknowledgement is unauthenticated; CSP denies network connections via `connect-src 'none'`; legal source verification is absent and must not be represented as authoritative.
- Release remains NOT_READY: no evidence of isolated restoration of the 140.38 MB hosting backup, separate database validation, actual destination hash matching, hosted HTTPS/security-header/mobile/network acceptance, authenticated reviewer identity, independent review, or exact-artifact owner authorization. Keep API/public AI chat disabled; do not change production files, DNS, database, or main.
- Repository remains Public and PR #17 Draft with zero reviews. Owner must make the repository private and enable branch protection/review requirements. Authorized hosting operator must perform isolated restore and destination acceptance; no cPanel session is available to this run.


> **Authoritative exact-head refresh — 2026-12-17 18:10 Asia/Tehran:** GitHub Git Ref `refs/heads/dadyar/ai-chat-private-20261101` resolves to `3c7f8dd3c611a5f4ec078f606d4d36096fb9e9b6`. The branch commit list confirms this is the latest commit; parent is `4464312ebd5267ff1ad096977f0ffff488fc3a83`. Exact-SHA push workflows: Stage-0 [50054482762](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50054482762) and public-only preview [50054482599](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50054482599), both completed SUCCESS. The public preview source at this HEAD is `dadyar-preview/index.html`, blob `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`; it explicitly states no authenticated reviewer identity, no verified official legal sources, and that this branch's free-question multi-topic routing is local classification only while substantive analysis is cheque-only. CSP includes `connect-src 'none'`. This does not prove hosted HTTPS, production path, or network behavior on the host. PR #17 is open Draft, head SHA matches this branch; submitted reviews: 0; review threads: 0. Repository visibility is public. Keep Restore, isolated DB, destination checksum, hosted mobile/network verification, authenticated reviewer, independent legal/security review, and owner deployment authorization unverified; keep API/public smart chat disabled. No production deployment.

> Historical anchor rechecked 2026-12-17: commit `4d4f7530c47f438a1d89e18afef246cec026391f`; push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) completed SUCCESS on that exact SHA. Historical evidence only, not current-head CI.


## Exact-head acceptance refresh — 2026-12-17 21:11 Asia/Tehran

- PR #17 live metadata reports head SHA `97cbb8c081b3547a443aaf3b95047e893bee73bd` on `dadyar/ai-chat-private-20261101`; PR remains open/Draft. The runbook file was read from that branch before this update (blob SHA `5959dad78473e4f0d2b286cc8da04658612ea138`).
- Exact-SHA push Stage-0 [50078489881](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50078489881) and public-only preview [50078489825](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50078489825) both completed SUCCESS. Stage-0 jobs `verify-existing-frontend` and `audit-release-posture-after-ci` succeeded; preview jobs `build-public-preview` and `roundtrip-verify` succeeded. Browser/mobile, exact local subpath HTTP, ZIP/manifest, exact-ID download, and round-trip verification steps completed successfully.
- Review-only artifact [17126214648](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50078489825/artifacts/17126214648): 19,913 bytes; digest `sha256:630d4cb97e3b1e6fee4cf821cb4068987fc6b926ec9f5c1346bee0af7ec6d873`; metadata binds branch and exact source SHA `97cbb8c...`; created 2026-12-17T14:41:44Z, expires 2026-12-24T14:41:43Z. This is review-only, not deployment authorization.
- Three PR-triggered Stage-0 runs on the same head [50078511667](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50078511667), [50078513947](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50078513947), and [50078515391](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50078515391) completed SUCCESS.
- PR #17 reviews and inline review threads are both empty; PR remains Draft. Repository remains public. Keep this PR unmerged and do not upload operator handoff material or real client data.
- The preview remains offline and local-review-only: local acknowledgement is not authenticated reviewer identity; substantive legal analysis is limited to the cheque scenario; no official legal source is verified. Do not represent the 27 topic hints as 27 completed legal engines.
- Restore of the 140.38 MB provider backup, isolated DB validation, destination SHA match, actual hosted HTTPS/security-header/mobile/network acceptance, authenticated reviewer, independent legal/security review, and explicit owner authorization remain unproven. Keep `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false`; keep public API/chat disabled. No production deployment.



## Exact-head verification — 2026-12-18 02:05 Asia/Tehran

- PR #17 live metadata reports branch `dadyar/ai-chat-private-20261101` at exact head `ba0708937d6b75077dd4b133387c897f2c59e916`; PR remains open and Draft. Branch search confirms the branch exists.
- Exact-SHA push workflows: Stage-0 [50152164088](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50152164088) and public-only preview [50152164028](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50152164028), both completed SUCCESS.
- Three PR-triggered runs on the same head [50152177930](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50152177930), [50152177400](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50152177400), and [50152174154](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50152174154) completed SUCCESS.
- Review artifact [17161412459](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50152164028/artifacts/17161412459): 19,914 bytes; digest `sha256:2192dda05d0390d0b4f7d60d04cef70281459247f9c6ec17f5c824b322a866be`; created 2026-12-17T20:39:09Z; expires 2026-12-24T20:39:09Z. Metadata binds it to the exact branch and source SHA. Review-only; not deployment authorization.
- PR #17 review submissions: zero; inline review threads: zero. Repository remains public. Keep Draft and do not deploy.
- Historical cheque anchor `4d4f7530c47f438a1d89e18afef246cec026391f` was re-fetched; push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) is completed SUCCESS on that exact historical SHA (2026-11-06).
- Release remains NOT_READY: no evidence of isolated restore of the 140.38 MB hosting backup, separate database validation, destination checksum match, hosted HTTPS/mobile/network acceptance, authenticated reviewer identity, independent legal/security review, or exact-artifact owner authorization. Keep API/public smart chat disabled and do not change production files, DNS, database, or `main`. No cPanel session is available to this run.


## Exact-head acceptance refresh — 2026-12-18 05:05 Asia/Tehran

- Git ref `refs/heads/dadyar/ai-chat-private-20261101` independently resolves to `354bbec23e97e647afae988c2abdc6a41dba2ee2`; recent branch commit listing confirms it is the newest commit observed. PR #17 head matches this SHA, remains open and Draft; reviews: 0; inline review threads: 0.
- Exact-head push Stage-0 [50174451347](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50174451347): SUCCESS. Contract/syntax/history-secret audit/browser smoke/release-blocker jobs succeeded. The public artifact upload step was SKIPPED because this repository is public; no artifact is claimed from Stage-0.
- Exact-head public-only preview build [50174451320](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50174451320): SUCCESS. Both `build-public-preview` and `roundtrip-verify` jobs succeeded. Chromium/mobile, local exact-subpath HTTP, ZIP/manifest verification, upload of the public-only payload, exact-ID download, and downloaded-payload re-verification all succeeded.
- Review-only artifact [17171558235](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50174451320/artifacts/17171558235): 19,910 bytes; digest `sha256:bdee9759954d157ad711e8983e7e6245dcf7a284701a149b7b445fc44ba5418c`; metadata pins branch `dadyar/ai-chat-private-20261101` and exact source SHA `354bbec23e97e647afae988c2abdc6a41dba2ee2`; expires 2026-12-24T22:37:20Z. Review-only, not deployment authorization.
- The source preview remains offline: CSP `connect-src 'none'`; reviewer acknowledgement is local and unauthenticated; 27 topics are hints/local classification, not 27 complete legal engines; substantive legal analysis remains cheque-only and no official legal source is verified.
- Historical anchor rechecked: commit `4d4f7530c47f438a1d89e18afef246cec026391f`; push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) completed SUCCESS on that exact historical SHA (2026-11-06).
- Release remains NOT_READY: no evidence of isolated restore of the 140.38 MB hosting backup, separate DB validation, actual destination checksum match, hosted HTTPS/security/mobile/network acceptance, authenticated reviewer identity, independent legal/security approval, or exact-artifact owner authorization. Repository is public and branch protection is disabled per prior live audit; keep operator handoff/private backup material out of this repository. Keep API/public smart chat disabled. No changes to main, DNS, production files, or production DB; no hosting deployment.


## Scheduled acceptance refresh — 2026-12-18 07:05 Asia/Tehran

- Read the target branch file directly from GitHub; the runbook blob was cc5cc8b12ec89d1b10357df3c77bb9087d50db09. The latest exact-head evidence recorded for this branch remains SHA `354bbec23e97e647afae988c2abdc6a41dba2ee2`; do not infer a newer HEAD from the repository-wide commit search, which is not branch-scoped.
- Exact-SHA push runs re-fetched: Stage-0 [50174451347](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50174451347) and public-only preview [50174451320](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50174451320), both completed SUCCESS. PR-event runs [50174464627](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50174464627), [50174463903](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50174463903), and [50174465344](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50174465344) also completed SUCCESS on the same SHA.
- The public-only preview run produced review artifact [17171558235](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50174451320/artifacts/17171558235), 19,910 bytes, SHA-256 `bdee9759954d157ad711e8983e7e6245dcf7a284701a149b7b445fc44ba5418c`. Its recorded workflow evidence includes Chromium/mobile, exact-subpath HTTP, ZIP/manifest validation, exact-ID download and round-trip verification. This artifact is review-only, not deployment authorization.
- Re-fetched cheque anchor `4d4f7530c47f438a1d89e18afef246cec026391f`; push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) is completed SUCCESS on that exact historical SHA.
- PR #17 review submissions and inline review threads were queried directly; both lists are empty. Keep PR Draft. Preview source was re-read (blob `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`, 52,695 characters): it declares `connect-src 'none'`, offline synthetic-only behavior, and explicitly says local reviewer acknowledgement does not authenticate identity; legal sources are not verified and the 27 topic hints are not complete legal engines.
- Release remains NOT_READY. No isolated restore evidence for the 140.38 MB hosting backup, separate DB validation, destination checksum match, hosted HTTPS/mobile/network acceptance, authenticated reviewer, independent legal/security approval, or exact-artifact owner authorization was obtained. No cPanel session is available. Keep API/public chat disabled; do not change main, DNS, production files or production DB.


## Scheduled acceptance refresh — 2026-12-18 09:12 Asia/Tehran

- Reconciled the current branch evidence against PR #17 head and the GitHub Actions artifact metadata: exact shared branch head is `88ad95552113e62cb9e95beff99404f7c7fc2d09`. Older notes naming 354bbec, 0d2226d, or 0246d547 are historical and must not be presented as current HEAD.
- Exact-head push Stage-0 [49011576628](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011576628) and public-only preview [49011576606](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011576606) completed SUCCESS. The preview job completed Chromium/mobile, exact local subpath HTTP, public ZIP/manifest verification, upload, exact-ID download, and round-trip manifest verification.
- Artifact [16632394239](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011576606/artifacts/16632394239): 19,912 bytes; SHA-256 `aeadee5f5c00de3fed6f8996cf3a0c168bcb760da0625b96ccf30b14000e5a7e`; metadata pins branch `dadyar/ai-chat-private-20261101` and exact source SHA `88ad95552113e62cb9e95beff99404f7c7fc2d09`; expires 2026-12-19T18:43:21Z. Review-only, not deployment authorization.
- Three PR-triggered runs on the same SHA: [49011582505](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011582505), [49011582709](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011582709), [49011582433](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011582433), all SUCCESS. PR #17 review submissions and inline threads were re-queried: both empty; keep Draft.
- Re-fetched historical cheque test commit `4d4f7530c47f438a1d89e18afef246cec026391f`; push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) completed SUCCESS on that exact SHA.
- Re-read preview HTML at current head. It is synthetic/offline, has CSP `connect-src 'none'`, and clearly states local review acknowledgement is unauthenticated; 27 topics are hints, not complete legal engines; no verified official legal source or substantive legal answer beyond cheque scope is claimed. The review label is fixed to a synthetic label, and report export consumes the local review acknowledgement.
- Release remains NOT_READY: no isolated restore evidence for the 140.38 MB hosting backup, separate DB validation, actual destination checksum match, hosted HTTPS/mobile/network acceptance, authenticated reviewer identity, independent legal/security approval, or exact-artifact owner authorization. No cPanel session is available. Keep API/public smart chat disabled. No changes to main, DNS, production files, or production DB.

## Exact branch-head recheck — 2026-12-18 05:42 UTC

- Git ref `refs/heads/dadyar/ai-chat-private-20261101` was read directly. Exact HEAD: `342808f117a22a16bdfebad6d276182be1e549e3` (parent `0d2226d0cd604298e0c1acb0fe31810977d2c9ac`).
- Exact-head push Stage-0 [50234320098](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50234320098): SUCCESS. Contract tests, secret-history audit, release-blocker audit, synthetic cheque evidence audit, unapproved-release assertion and real headless browser smoke test all passed. Its public artifact upload step was intentionally skipped in this workflow.
- Exact-head public-only Preview Build [50234320245](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50234320245): SUCCESS. Chromium/mobile gates, offline handoff build, integrity manifest, exact local HTTP subpath, public ZIP verification, upload, exact-ID download and round-trip manifest verification all passed.
- Exact artifact [17198393802](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50234320245/artifacts/17198393802): 19,912 bytes; expires 2026-12-25T05:44:42Z. Artifact name pins exact source SHA `342808f117a22a16bdfebad6d276182be1e549e3`. Review-only, not deployment authorization.
- The current preview source blob remains `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`; the synthetic cheque browser test blob is `e85ad141b7c2923ada80ceacb3b0a48fef637f8a`. Tests explicitly check unauthenticated local-review labeling, disabled network egress, no network-capable primitives, and export blocked until local acknowledgement.
- PR #17 is open/Draft, head equals this exact branch HEAD, base is `dadyar/preview-package-layout-review-base-20261117`; no review submissions or review comments were returned. Other open Draft PRs include #66–#71; do not merge without independent review.
- Historical cheque fix `4d4f7530c47f438a1d89e18afef246cec026391f` was re-fetched; push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) is SUCCESS on that exact SHA. This is historical evidence, not current-head CI.
- Release remains NOT_READY. No isolated restore evidence for the 140.38 MB IranHost backup, separate DB validation, destination checksum match, hosted HTTPS/mobile/network acceptance, authenticated reviewer identity, independent legal/security approval, or exact-artifact owner authorization. No cPanel session is available. Keep public API/chat disabled. No changes to main, DNS, production files, or production DB.
