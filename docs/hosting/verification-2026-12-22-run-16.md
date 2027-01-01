# Dadyar verification — 2026-12-22 run 16

## Exact branch and PR head
- Branch: `dadyar/ai-chat-private-20261101`
- PR: #17, open and draft; head SHA: `963278e53827a07e682b8baf70d32454e9f6bf48`
- Branch existence and PR head were read from GitHub during this run.
- PR reviews: none; inline review threads: none.

## Exact-head push CI
- Stage-0 run: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50917048647 — completed SUCCESS.
- Public preview run: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50917048629 — completed SUCCESS.
- Stage-0 jobs: `verify-existing-frontend` and `audit-release-posture-after-ci`, both SUCCESS. The public artifact step in Stage-0 was skipped by design.
- Preview jobs: `build-public-preview` and `roundtrip-verify`, both SUCCESS. Browser/mobile gates, local subpath serving, ZIP validation, exact artifact download and manifest recheck completed successfully.
- Artifact: ID `17486943077`, 19,912 bytes, SHA-256 `b5c4e9026acd28a09b084fc3f787ec935cb106e64ec0f6568bbe0b68119b5cfa`, expires 2026-12-28T22:42:57Z.
- Artifact metadata binds it to the exact branch and SHA above.

## Historical cheque gate
- Commit `4d4f7530c47f438a1d89e18afef246cec026391f` was fetched and its diff confirms the synthetic cheque test requires explicit export acknowledgement and checks the blocked state before acknowledgement.
- Push workflow run `42206234440` was looked up by that exact commit SHA; it completed SUCCESS. This is a workflow-run ID, not a commit SHA.

## Restore and deployment decision
- The restore evidence template was fetched from the branch and its blob SHA is `fd4d3d2592b041f12f8773aa50b14bae85d0c591`.
- No sanitized operator evidence proving isolated restore, database integrity, destination file hash, live HTTPS/mobile, zero network requests, or independent reviewer authentication was available in this run.
- Backup existence/size is not proof of recoverability.
- Decision: NOT_READY. Do not deploy. Keep public API and smart chat disabled. No production/main/DNS/database changes are authorized or reported.
- Required owner action: authorized IranHost operator creates isolated sandbox and separate DB, restores backup, validates schema/integrity, installs only public payload, verifies deployed index hash against the artifact manifest, tests HTTPS/mobile and network isolation, and records independent reviewer approval. Return only sanitized pass/fail evidence and reference IDs; never send credentials, OTPs, cookies, API keys, raw backup, or client data.
