# Dadyar deployment verification — run 14 — 2026-12-22

## Exact evidence reviewed
- Repository: drmehdisehat-cloud/radyar-mvp; branch: `dadyar/ai-chat-private-20261101`.
- Latest verified branch commit used for this run: `bf42e4fc63363e29c1e1339040b676df79f796d2`.
- Push CI: stage-0 run [50882950033](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50882950033) and public preview run [50882950037](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50882950037), both completed SUCCESS for this exact SHA.
- Public artifact: ID `17474026575`, 19,913 bytes, digest `sha256:9953e8eb9868ed3b857169a0723c548fece428c572a242a861cbbb77d4aaa56e`; created 2026-12-21T19:41:32Z, expires 2026-12-28T19:41:31Z. Artifact metadata binds head_branch and head_sha to the exact branch and commit.
- Artifact URL: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50882950037/artifacts/17474026575

## Historical regression anchor
- Commit `4d4f7530c47f438a1d89e18afef246cec026391f` fetched directly; diff updates the synthetic-cheque browser harness to require explicit acknowledgement before enabling export.
- Historical push run [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) fetched directly: completed SUCCESS, exact head SHA matches the historical commit.

## PR review
- PR #17 remains open and Draft (latest PR search result).
- Review submissions and inline review threads were fetched directly; both lists are empty. Do not mark ready or merge.

## Preview safety
- Source is `dadyar-preview/index.html`; generated public payload is built by CI. Do not upload repository handoff/docs to the public document root.
- Preview remains local/offline. Local checkbox/acknowledgement is NOT authenticated human review; reviewer identity is not established by the static page.
- The 27 subject areas are routing hints, not verified legal coverage. No authenticated official/versioned legal corpus is established by this evidence. The delay-index transcription remains unauthenticated.
- API/public AI remain disabled.

## Hosting release gate
- Reported 140.38 MB backup size is not proof of recoverability.
- No authorized cPanel interactive session or isolated-host evidence was available in this run. No restore, destination write, or deployment was performed.
- Still unverified: isolated restore; restored DB/schema integrity; destination SHA against artifact manifest; HTTPS at `/dadyar-preview/`; actual-host mobile test; host network log proving zero API requests; authenticated reviewer and second-operator sign-off; explicit owner release authorization.
- Authorized host operator must create an isolated sandbox and separate DB, restore and verify integrity without exposing client data, install only the public payload files, compare destination hashes to the manifest, test desktop/mobile HTTPS and capture network logs, then obtain independent second-operator sign-off.
- Keep `main`, production files, DNS and production database unchanged. No secrets or client data in GitHub.
