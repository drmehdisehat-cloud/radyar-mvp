

## Evidence refresh — 2026-12-23 23:10 Tehran

- Rechecked the exact candidate commit `6dc0a9a2a1d0be57f31861b826f18c7d17939152` through its Push workflow lookup: Stage-0 run `51397626810` and Public Preview run `51397626874` are both completed/SUCCESS.
- Stage-0 jobs `verify-existing-frontend` and `audit-release-posture-after-ci` succeeded. Public Preview jobs `build-public-preview` and `roundtrip-verify` succeeded. The latter includes exact-ID artifact download and manifest verification.
- Artifact endpoint for run `51397626874` returned artifact `17690560885`, 19,912 bytes, digest `sha256:a67c20254e0f894622848072b724705a09acb118d9afce0bca5b75a86a7287a9`, bound to branch `dadyar/ai-chat-private-20261101` and exact head `6dc0a9a2a1d0be57f31861b826f18c7d17939152`. It is review-only and expires 2026-12-30T17:44:39Z.
- Re-fetched the historical cheque commit `4d4f7530c47f438a1d89e18afef246cec026391f`; its diff confirms explicit export acknowledgement coverage. Push run `42206234440` remains completed/SUCCESS.
- Submitted review lists for PRs #8, #16, #17 and #71 returned empty arrays. They must not be treated as independently approved.
- Attempted live origin checks for `https://mehdisehat.ir/dadyar-preview/` and the site root from this runner; DNS resolution failed locally before an HTTP response. This is an inconclusive runner-network failure, not evidence that the origin is down or up. No deployment claim can be made.
- Restore in an isolated host sandbox, destination realpath/symlink checks and per-file SHA-256 comparison, hosted HTTPS/mobile/network evidence, authenticated reviewer identity, and exact-commit owner authorization remain unproven. Keep API/public AI disabled and do not deploy.
- No production files, `main`, DNS, or production database were changed. No secrets or real client data were accessed.
