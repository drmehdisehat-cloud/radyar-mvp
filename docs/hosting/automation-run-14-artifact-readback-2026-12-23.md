# Dadyar automation run 14 — exact artifact readback — 2026-12-23

## Exact branch head before this record
- Branch: `dadyar/ai-chat-private-20261101`
- Source commit: `badc61ba0aa03a14c4c3fd303c1cd7d67c71f276`
- GitHub branch ref was read directly and resolved to the same SHA.
- This record is committed on the same experimental branch; it does not change application code or authorize deployment.

## Exact-head CI
- Push Stage-0 run `51200363211`: completed SUCCESS.
- Push public preview review-artifact run `51200363184`: completed SUCCESS.
- PR event runs `51200373546`, `51200372060`, `51200373213`: completed SUCCESS.
- The public preview workflow jobs `build-public-preview` and `roundtrip-verify` both completed SUCCESS.
- Stage-0's public artifact upload step was skipped; the separate public-preview workflow produced the downloadable artifact below.

## Downloaded artifact verification
- Artifact ID: `17605934505`
- Run: `51200363184`
- Name: `dadyar-public-preview-review-badc61ba0aa03a14c4c3fd303c1cd7d67c71f276`
- Size: 19,913 bytes
- GitHub digest and downloaded ZIP SHA-256: `3c00501c811331ca6c095afbb4ea7452d96c77a62413e9711db50531968bec00`
- ZIP entries exactly: `index.html`, `INTEGRITY.json`.
- `index.html`: 66,348 bytes; SHA-256 `55e7c931454e69131f5f468dfa4a62284ea8db6674f6951b29302e7669d91b45`.
- `INTEGRITY.json`: 967 bytes; SHA-256 `7d6852f9ae9f110d16f3c079d4d21a44183a24e511693cee030a152496bdecf2`.
- Manifest source commit: `badc61ba0aa03a14c4c3fd303c1cd7d67c71f276`.
- Manifest source Git blob: `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`, matching GitHub readback of `dadyar-preview/index.html`.
- Manifest target subpath: `/dadyar-preview/`; topic hint count: 27.
- Manifest explicitly keeps API, public AI, backup restore, destination verification and deployment authorization false; reviewer authentication is not configured.

## Historical cheque control
- Commit `4d4f7530c47f438a1d89e18afef246cec026391f` diff was re-fetched; it adds explicit selector handling and acknowledgement-gate coverage to the synthetic cheque browser test.
- Push run `42206234440` was re-fetched and is completed SUCCESS for that historical commit.

## Pull request and review status
- PR #17 is open, Draft, unmerged; its current head is this branch at `badc61ba...`. It reports 1,059 commits and 383 changed files, so it is not a reviewable narrow release diff.
- PR #16 is open, Draft, unmerged; it also points to this branch head and reports 1,064 commits and 385 changed files.
- PR #17 has no submitted review records.
- PR #40 and PR #71 remain separate Draft follow-ups; neither supplies authenticated reviewer identity or a deployment authorization for this artifact.

## Release boundary
- Artifact creation, ZIP download, ZIP SHA-256, file list, manifest, HTML SHA-256 and source Git-blob binding were verified.
- This does not validate a hosting destination or prove backup restoration.
- No cPanel session or isolated IranHost sandbox is available in this run.
- Backup size 140.38 MB remains reported only. Isolated restore, separate database health, destination realpath/link checks, destination SHA-256, live HTTPS/mobile/network evidence, authenticated independent review and owner authorization remain unverified.
- No production files, `main`, DNS, production database, API or public AI chat were changed or enabled.

## Required operator action
Use the authenticated IranHost panel to provision an isolated sandbox and separate database; restore the backup there; run read-only database/application checks; install only the public `index.html` and `INTEGRITY.json` from this exact artifact; validate canonical destination paths and SHA-256 values; test the real HTTPS subpath, mobile behavior and zero-network policy; then obtain independent authenticated review and explicit owner authorization naming this exact commit, artifact and URL. Never place credentials or real client data in chat, Git, CI or artifacts.
