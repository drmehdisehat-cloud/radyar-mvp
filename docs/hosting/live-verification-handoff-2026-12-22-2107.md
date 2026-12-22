# Dadyar live verification and IranHost handoff — 2026-12-22 21:07 Asia/Tehran

Status: CI and review artifact verified; production-host release remains NOT_READY.

## Exact branch and source
- Repository: drmehdisehat-cloud/radyar-mvp (public repository).
- Experimental branch: dadyar/ai-chat-private-20261101.
- Branch HEAD verified from GitHub branch listing and PR heads: 2b9db5ff96d1af0ac6307446a037c90077f60a65.
- Preview source: public/index.html.
- Source SHA-256: 55e7c931454e69131f5f468dfa4a62284ea8db6674f6951b29302e7669d91b45.
- Git blob SHA-1: 8e588ee2e37fb7bd6a25a5b113b5323b89a2917a.
- Intended URL path: /dadyar-preview/.

## Exact-head CI evidence
- Push Stage-0: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51112350088 — completed SUCCESS.
- Push public-preview review build: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51112350142 — completed SUCCESS.
- PR CI runs on the same head: 51112367373, 51112368837, 51112372145 — all completed SUCCESS.
- Stage-0 logs: 14/14 deployment-boundary tests passed; real Chromium cheque flow 2/2; mobile browser tests include narrow viewport 1/1 and mobile device emulation / offline review flow 1/1; subpath, local human-review download and zero API calls 2/2.
- Public artifact run: Chromium/mobile gates passed; local loopback HTTP subpath and public ZIP integrity checks passed; HTTPS transport explicitly remains false because this was loopback HTTP only.

## Review artifact and integrity
- Artifact ID: 17569108306.
- Name: dadyar-public-preview-review-2b9db5ff96d1af0ac6307446a037c90077f60a65.
- Size: 19,910 bytes; uploaded digest: sha256:2109f134da510c16d29688f8cd5c50a74f9d649bb8b909e33f07a2efadbaa9eb.
- Expires: 2026-12-29 16:41 UTC.
- Exact round-trip download and re-verification succeeded in job 157836690324.
- Public payload contains only index.html and INTEGRITY.json; operator handoff documents are excluded.
- Manifest records: api_enabled=false; public_ai_enabled=false; reviewer_authentication=not-configured; backup_restore_verified=false; destination_verified=false; deployment_authorized=false.

## Required owner/operator actions before any upload
1. In IranHost, create a disposable isolated staging account/environment and a separate database, outside production document root and outside production DB.
2. Restore the reported 140.38 MB backup there. Record backup SHA-256, restore tool/version, start/end time, exit code, DB engine/version, sanitized schema/integrity checks and application smoke test. Do not upload backup bytes, client data, credentials, OTPs, cookies, or keys to GitHub.
3. Have an independent authenticated reviewer validate the restore evidence and record the reference. The backup's reported size or “Complete” label is not proof of restorability.
4. Install only the two public artifact files into the isolated staging path, never the handoff directory or operator documents.
5. Verify installed index.html SHA-256 exactly equals 55e7c931454e69131f5f468dfa4a62284ea8db6674f6951b29302e7669d91b45; verify INTEGRITY.json against its manifest; check exact URL path, HTTPS certificate, HSTS and other security headers, mobile rendering, and sanitized browser network log showing zero API/backend calls.
6. Record authenticated reviewer decision against the exact artifact and destination hashes, security review reference, and explicit owner authorization for this exact preview release. Keep API and public AI disabled.

## Release gate
- backup_restore_verified=false
- isolated_database_verified=false
- destination_sha_verified=false
- https_mobile_network_verified=false
- authenticated_human_review=false
- owner_release_authorized=false
- deployment_authorized=false

Do not change main, DNS, production files or production database. No production deployment is performed by this record.
