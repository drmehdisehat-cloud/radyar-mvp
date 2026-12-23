# Dadyar owner handoff — 2026-12-23

## Verified candidate
- Experimental branch: `dadyar/ai-chat-private-20261101`
- PR #8, #16 and #17 all report this exact head: `89919d264c51b00d7667c054162dc38cb11b6f8e`.
- Push Stage-0: run `51300321446` — SUCCESS.
- Push public preview: run `51300321445` — SUCCESS. Jobs `build-public-preview` and `roundtrip-verify` both SUCCESS.
- Public-only artifact: ID `17648716818`, name `dadyar-public-preview-review-89919d264c51b00d7667c054162dc38cb11b6f8e`, size 19,912 bytes, SHA-256 `8e80969749222d8833ee2f3b9f0bd7734d12608260fd199484a6c4a74d22211b`, expires `2026-12-30T09:41:21Z`.
- Artifact URL: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51300321445/artifacts/17648716818
- PR-triggered runs on the same head: `51300333004`, `51300328708`, `51300329866`; verify-existing-frontend succeeded in all three. Artifact upload was skipped for PR events.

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

Do not change main, production files, DNS or production database. Do not request or transmit passwords, OTPs, API keys, cookies, DSNs, backup archives, database dumps, or client data in chat or GitHub.
