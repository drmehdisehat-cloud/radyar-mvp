# Dadyar owner handoff — 2026-12-23 (refreshed 18:12 Tehran)

## Exact verified candidate
- Experimental branch: `dadyar/ai-chat-private-20261101`
- Current branch HEAD observed from GitHub branch API: `a69403a86cc91b3ab5331e7bd99c9493b21597c1`.
- This branch tip is unsigned (`verification.verified=false`); treat GitHub's repository identity and CI as provenance, not a cryptographic author signature.
- Push Stage-0 run: `51334250106` — SUCCESS.
- Push public preview run: `51334250534` — SUCCESS. Both `build-public-preview` and `roundtrip-verify` jobs and all listed steps completed successfully.
- Public-only artifact: ID `17663810425`, name `dadyar-public-preview-review-a69403a86cc91b3ab5331e7bd99c9493b21597c1`, size 19,912 bytes, SHA-256 `4b225c211bf6737f6c5563327b0eb0fe7276ddbad46b755e9df66e619928c39a`, expires `2026-12-30T12:40:04Z`.
- Artifact URL: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51334250534/artifacts/17663810425
- The exact-head CI jobs downloaded the uploaded artifact by ID and rechecked the public payload and integrity manifest. The artifact is a review handoff, not a deployment.
- Historical cheque baseline: commit `4d4f7530c47f438a1d89e18afef246cec026391f`; push run `42206234440` concluded SUCCESS on 2026-11-06. It is historical evidence, not current-head CI.
- Open PRs #8, #16 and #17 currently point to the exact branch head above. PR #71 remains a separate draft head and is not part of this candidate.

## Owner / IranHost operator actions (isolated environment only)
1. Create a separate staging subdomain or isolated document root and a separate database/user. Do not reuse production credentials or database.
2. Restore the reported 140.38 MB backup into that isolated database/environment. Record backup identifier, archive SHA-256, restore tool/version, start/end time, exit status, and sanitized schema health checks. Do not export row contents.
3. Download only the public preview artifact above from its exact workflow run. Do not publish operator handoff files or backup data.
4. Verify archive SHA-256 against the value above before extraction. After extraction, hash every destination file and compare it with the artifact integrity manifest. Record the canonical destination path.
5. Serve the exact path `/dadyar-preview/` on a staging HTTPS origin. Verify HTTP 200, no unexpected redirect, security headers, noindex, and no API/network requests using browser Network Log.
6. Run the 390x844 touch-enabled mobile scenario with synthetic cheque data. Confirm report export is disabled initially, remains disabled after rejected review, becomes available only after an approved local review, is invalidated when reviewer notes change, and is single-use.
7. Have a second authenticated operator review the restore evidence, destination hashes, HTTPS/network evidence and mobile result. Record identity through the host's approved secure process, not in this repository.
8. Obtain explicit owner authorization naming this exact commit, artifact ID, staging origin and allowed scope before any public exposure.

## Current release boundary
- Backup restore in an isolated environment: NOT PROVEN.
- Destination file hashes on IranHost: NOT VERIFIED.
- Hosted HTTPS and mobile behavior: NOT TESTED.
- Reviewer identity/authentication: NOT IMPLEMENTED in this offline preview.
- Owner deployment authorization: NOT GRANTED.
- Public API and AI chat: MUST REMAIN DISABLED.
- GitHub branch API reports this experimental branch as unprotected (`protected=false`). Do not infer enforced branch protections or mandatory reviews; owner should enable appropriate protections before relying on review gates.

Do not change `main`, production files, DNS or production database. Do not request or transmit passwords, OTPs, API keys, cookies, DSNs, backup archives, database dumps, or client data in chat or GitHub.
