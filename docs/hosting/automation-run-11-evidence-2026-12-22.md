# Dadyar evidence update — 2026-12-22 (automation run 11)

## Verified repository evidence
- Target branch exists: `dadyar/ai-chat-private-20261101`.
- The repository-wide recent-commit search returns `d3f02e3b0d4cd3f5d40aabc63bd5d3d93d792318` (2026-10-18). This search result is not sufficient to assert the target branch HEAD.
- Commit `4b38178eb4f006622fdd03a50130b5e480ddcab9` was fetched directly. Its diff fixes the CSP test's closing-quote backreference in `tests/dadyar-preview-deployment-boundary.test.cjs`.
- Push workflows queried for exact SHA `4b38178...`: stage-0 run 51083998786 and public-preview review run 51083998773; both completed with conclusion success.
- PR workflows queried for exact SHA `4b38178...`: 51084017684, 51084019235, 51084018029; all completed with conclusion success.
- Historical commit `4d4f7530c47f438a1d89e18afef246cec026391f` was fetched; its diff updates the synthetic cheque test to exercise the evidence selector and acknowledgement gate.
- Push run 42206234440 was fetched for exact SHA `4d4f753...`; completed/success.

## PR and release boundary
- PR17 is open and Draft. Its latest body records no independent review submissions or inline review threads at the 2026-12-13 verification and says restore, destination verification, reviewer authentication, and deployment authorization remain unverified. Treat that body as PR-maintained evidence, not a fresh host test.
- PR8 remains Draft; its own description says the 1405 delay index values are transcribed from owner-provided material and not independently authenticated.
- No evidence in this run proves an isolated IranHost restore, target-file SHA validation, real-host HTTPS/mobile testing, or deployment authorization.
- Do not deploy. Keep API/public AI disabled. Do not modify main, production files, DNS, or production database.

## Next operational gate
A permitted IranHost operator must restore the backup into an isolated sandbox and separate database, record database integrity checks, install only the public preview payload, compare destination SHA-256 with the reviewed manifest, and provide HTTPS/mobile/network-log evidence. Reviewer identity/authentication and explicit release authorization remain separate gates.
