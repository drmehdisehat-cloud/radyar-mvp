# Dadyar owner handoff — 2026-12-23 (refreshed 19:04 Tehran)

## Exact verified candidate
- Experimental branch: `dadyar/ai-chat-private-20261101`
- Candidate HEAD confirmed by the GitHub Actions artifact metadata: `b8ae09269f80b5d69f99607b49ec64b5f6f12518`.
- Push Stage-0 run: `51359272766` — SUCCESS. Jobs `verify-existing-frontend` and `audit-release-posture-after-ci` completed successfully.
- Push public preview run: `51359272698` — SUCCESS. Jobs `build-public-preview` and `roundtrip-verify` completed successfully.
- Preview build steps include committed contract tests, Chromium/mobile browser gates, local exact-subpath serving, public ZIP verification and artifact upload. Roundtrip job downloaded the uploaded artifact by exact ID and rechecked payload and manifest.
- Public-only artifact: ID `17672748947`, name `dadyar-public-preview-review-b8ae09269f80b5d69f99607b49ec64b5f6f12518`, size 19,913 bytes, SHA-256 `563e3380ea00fa3cde98d5f11e42fef96e9f34fccbb1e4790154731f03d4be6f`, expires `2026-12-30T14:44:09Z`.
- Artifact URL: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51359272698/artifacts/17672748947
- Artifact metadata reports head branch and exact head SHA above. This artifact is a review handoff, not a deployment.
- Historical cheque baseline: commit `4d4f7530c47f438a1d89e18afef246cec026391f`; push run `42206234440` concluded SUCCESS. Historical evidence only, not current-head CI.

## Owner / IranHost operator actions (isolated environment only)
1. Create a separate staging subdomain or isolated document root and a separate database/user. Do not reuse production credentials or database.
2. Restore the reported 140.38 MB backup into that isolated environment. Record backup identifier, archive SHA-256, restore tool/version, start/end time, exit status, and sanitized schema health checks. Do not export row contents.
3. Download only the public preview artifact above from its exact workflow run. Do not publish operator handoff files or backup data.
4. Verify artifact digest before extraction. After extraction, hash every destination file and compare with the artifact integrity manifest. Record canonical destination path.
5. Serve exact path `/dadyar-preview/` on a staging HTTPS origin. Verify HTTP 200, no unexpected redirect, security headers, noindex, and no API/network requests using browser Network Log.
6. Run the 390x844 touch-enabled mobile scenario with synthetic cheque data. Confirm report export is disabled initially, remains disabled after rejected review, becomes available only after an approved local review, is invalidated when reviewer notes change, and is single-use.
7. Have a second authenticated operator review restore evidence, destination hashes, HTTPS/network evidence and mobile result. Record identity through the host's approved secure process, not in this repository.
8. Obtain explicit owner authorization naming this exact commit, artifact ID, staging origin and allowed scope before any public exposure.

## Current release boundary
- Backup restore in an isolated environment: NOT PROVEN.
- Destination file hashes on IranHost: NOT VERIFIED.
- Hosted HTTPS and mobile behavior: NOT TESTED.
- Reviewer identity/authentication: NOT IMPLEMENTED in this offline preview.
- Owner deployment authorization: NOT GRANTED.
- Public API and AI chat: MUST REMAIN DISABLED.
- The branch's protection state must be rechecked before relying on enforced review gates.

Do not change `main`, production files, DNS or production database. Do not request or transmit passwords, OTPs, API keys, cookies, DSNs, backup archives, database dumps, or client data in chat or GitHub.



## Reconciliation — 2026-12-23 20:04 Tehran (automation run 11)

This section supersedes the earlier candidate block above where it names `b8ae09269f80b5d69f99607b49ec64b5f6f12518` as the live branch HEAD. The live branch SHA could not be read directly through the branch-search connector in this run. The latest dated branch snapshot in PR #17 records `88ad95552113e62cb9e95beff99404f7c7fc2d09` on 2026-12-13; GitHub commit metadata and push workflow lookup for that SHA were independently fetched in this run.

- Candidate SHA from latest available branch snapshot: `88ad95552113e62cb9e95beff99404f7c7fc2d09`.
- Push Stage-0: [49011576628](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011576628), completed SUCCESS on that SHA.
- Push public preview: [49011576606](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011576606), completed SUCCESS on that SHA.
- PR-triggered CI: [49011582505](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011582505), [49011582709](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011582709), [49011582433](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011582433), all reported SUCCESS in the latest dated PR #17 branch snapshot.
- The public preview run's artifact list must be checked independently before delivery; a successful workflow alone does not establish that an artifact exists or is downloadable.
- PR #8/#16/#17/#71 review submissions were queried on 2026-12-23; all returned empty review arrays. These remain unreviewed by submitted PR reviews.
- Historical cheque baseline re-fetched: commit `4d4f7530c47f438a1d89e18afef246cec026391f`; push run `42206234440` returned completed/SUCCESS. The commit specifically tightens the synthetic-cheque test harness and asserts a fresh explicit export acknowledgement.
- The offline security contract was fetched from the experimental branch. It requires deny-by-default CSP, no fetch/XHR/WebSocket/EventSource/sendBeacon/service-worker/persistent browser storage, report-bound local review, all four checklist items, and explicit disclosure that reviewer identity is not authenticated.
- Release remains NOT READY: isolated restore, destination-file hash validation, hosted HTTPS/mobile/network proof, authenticated reviewer identity, and owner authorization are not evidenced here.

Do not infer that the earlier `b8ae0926` artifact belongs to this branch HEAD. Before any host copy, re-read the live branch ref, build and download an artifact for that exact SHA, and compare every destination file with its manifest.



### Artifact-log reconciliation (2026-12-23 20:04 Tehran)

The run-artifact listing endpoint returned an empty array, but the completed `build-public-preview` job log was fetched directly and contains the successful upload/finalization record. This is stronger evidence than the empty listing response for the upload event:

- Workflow run: `49011576606`; job: `150751884401`; conclusion SUCCESS.
- Artifact ID: `16632394239`; name: `dadyar-public-preview-review-88ad95552113e62cb9e95beff99404f7c7fc2d09`.
- Uploaded size: 19,912 bytes.
- GitHub upload SHA-256: `aeadee5f5c00de3fed6f8996cf3a0c168bcb760da0625b96ccf30b14000e5a7e`.
- The package's embedded HTML SHA-256 is `55e7c931454e69131f5f468dfa4a62284ea8db6674f6951b29302e7669d91b45`; manifest SHA-256 is `5d3fc07570c3fc7670b5bec82ee07e53147e37c3e5a7468e30afe2917504517e`.
- Builder and loopback verifier logs bind source_commit/workflow_commit to `88ad95552113e62cb9e95beff99404f7c7fc2d09`, target `/dadyar-preview/`, and 27 topic hints. Local HTTP verification passed; it explicitly says HTTPS/HSTS false, production host not contacted, restore/destination false, and deployment false.
- Round-trip job's steps (download by exact ID and verify downloaded payload/manifest) both concluded SUCCESS. However, the artifact-list API returned no rows and this run's package was not independently downloaded in this execution; do not claim a fresh external download verification from the connector.
- The new documentation commit below is not the source commit of this artifact. Rebuild for the new HEAD before any host copy.

Artifact URL from the job log: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011576606/artifacts/16632394239


## Live reconciliation — 2026-12-23 21:12 Tehran (automation run 11)

The live branch ref was read directly from the GitHub branches endpoint:
- Branch: `dadyar/ai-chat-private-20261101`
- Exact HEAD: `41189b043731cf6cabe68682d6f85e1bac2bc58e`
- Branch protection: `protected=false`; protection enabled=false; required status checks enforcement=off. Do not assume GitHub enforces review gates.

Exact-head Push CI:
- Stage-0 run [51383531837](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51383531837): SUCCESS. Jobs `verify-existing-frontend` and `audit-release-posture-after-ci` succeeded; syntax, full contract suite, secret-signature history audit, browser smoke, and release-blocker assertions succeeded. The artifact-upload step in Stage-0 was skipped by design.
- Public preview run [51383531842](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51383531842): SUCCESS. `build-public-preview` and `roundtrip-verify` both succeeded. The job list confirms committed contract tests, Chromium/mobile gates, exact local subpath serving, ZIP verification, upload, exact-ID download, and manifest re-verification all succeeded.

Artifact metadata independently fetched from the workflow-run artifacts endpoint:
- ID: `17683358519`
- Name: `dadyar-public-preview-review-41189b043731cf6cabe68682d6f85e1bac2bc58e`
- Size: 19,912 bytes
- Digest: `sha256:bf38c6dd690e2abc06f2b89d9328ecbc027948d0bcaafba8ed99bfce189fc0bc`
- Created: `2026-12-23T16:37:04Z`; expires: `2026-12-30T16:37:03Z`
- Artifact metadata explicitly binds the artifact to branch `dadyar/ai-chat-private-20261101` and HEAD `41189b043731cf6cabe68682d6f85e1bac2bc58e`.
- This is a review artifact, not a deployment.

Historical cheque baseline was rechecked:
- Commit `4d4f7530c47f438a1d89e18afef246cec026391f`
- Push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440): completed, conclusion SUCCESS.

PR snapshot:
- PR #71 remains open Draft, head `efe1655c54d9a95b5d4930d0cd9ab66a99635421`; it is not merged into this branch.
- PR #72 is closed and unmerged; do not treat its tests as merged.
- PRs #68–#70 remain separate Draft branches in the fetched open-PR snapshot.
- These PR states are not approvals or deployments.

Release boundary remains unchanged:
- Backup restore in an isolated environment: NOT PROVEN.
- Destination file hashes on IranHost: NOT VERIFIED.
- Hosted HTTPS/mobile/network proof: NOT TESTED.
- Reviewer identity/authentication: NOT IMPLEMENTED in the offline preview.
- Owner authorization: NOT GRANTED.
- Public API and AI chat: MUST REMAIN DISABLED.

No production files, `main`, DNS, or production database were changed. No credentials or real client data were accessed.
