# Dadyar evidence reconciliation — 2026-12-22 run 13

## Scope and safety
Read-only inspection of the designated branch, preview source, release contract test, recent-commit search, open PR search, and historical cheque commit. No hosting, DNS, production database, main, API, or deployment changes were made.

## Branch and source evidence
- GitHub branch search confirms `dadyar/ai-chat-private-20261101` exists.
- GitHub's repository-scoped recent-commit search returned commits dated 2026-10-18 (latest returned: `d3f02e3b0d4cd3f5d40aabc63bd5d3d93d792318`). This search result does not establish the current branch HEAD; do not treat it as the branch tip.
- The prior run-12 report was fetched from the branch and has blob SHA `fd5e1bdf68839c90a2a0907fe0ca024e6ab0b85d`.
- Preview source fetched from the branch: `dadyar-preview/index.html`, blob SHA `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`.
- Release contract test fetched from the branch: `tests/dadyar-preview-release-readiness-contract.test.cjs`, blob SHA `5066c21edf89dc879212ab5b776979165ef3e373`.

## Current source observations
- The page states that the cheque scenario uses synthetic data, does not send information, and that the local reviewer identity is not authenticated.
- CSP contains `connect-src 'none'`.
- The release contract test asserts 27 unique local topic hints, fail-closed legal-source status, no network-capable APIs, local unauthenticated single-use review receipt, and absence of selected secondary resource-loading tokens.
- These are source-level observations only. No browser or mobile execution was performed in this run.

## Historical regression
- Commit `4d4f7530c47f438a1d89e18afef246cec026391f` was fetched directly. Its diff adds explicit evidence-selector handling and acknowledgement-gated cheque export tests.
- The commit's metadata confirms the historical change. The workflow-run lookup for that SHA with event `push` returned no runs. Therefore this run does not independently verify run `42206234440` status; retain the historical SUCCESS claim only as previously reported, not freshly re-proven here.

## PR and CI boundary
- Open PR search shows multiple Draft proposals, including PRs 67–71, on isolated heads. They are not proof that their changes are present on the designated branch.
- No exact current branch HEAD SHA was established by the available recent-commit search response; consequently no CI result is attributed to a current branch HEAD in this report.
- PR #17's review submissions and review threads were not freshly retrieved in this run.

## Backup and deployment
- The reported 140.38 MB IranHost backup has not been restored in an independently controlled sandbox in the evidence available to this run.
- No isolated database integrity result, destination SHA-256, live HTTPS/mobile test, or sanitized network log was supplied.
- No interactive cPanel session is available.
- Release remains NOT_READY. The preview must not be published yet; public API/chat remains disabled.

## Exact owner/operator action
An authorized IranHost operator must provision an isolated sandbox and separate database, restore the backup there, record sanitized integrity results, install only the approved public payload, compare the destination file SHA-256 to its manifest, and provide live HTTPS/mobile/network-log evidence for `/dadyar-preview/`. An independent authenticated reviewer must approve the exact artifact SHA and destination, followed by explicit owner authorization. Do not transmit passwords, OTPs, cookies, API keys, raw backups, or client data in chat.
