

## Evidence refresh — 2026-12-23 23:10 Tehran

- Rechecked the exact candidate commit `6dc0a9a2a1d0be57f31861b826f18c7d17939152` through its Push workflow lookup: Stage-0 run `51397626810` and Public Preview run `51397626874` are both completed/SUCCESS.
- Stage-0 jobs `verify-existing-frontend` and `audit-release-posture-after-ci` succeeded. Public Preview jobs `build-public-preview` and `roundtrip-verify` succeeded. The latter includes exact-ID artifact download and manifest verification.
- Artifact endpoint for run `51397626874` returned artifact `17690560885`, 19,912 bytes, digest `sha256:a67c20254e0f894622848072b724705a09acb118d9afce0bca5b75a86a7287a9`, bound to branch `dadyar/ai-chat-private-20261101` and exact head `6dc0a9a2a1d0be57f31861b826f18c7d17939152`. It is review-only and expires 2026-12-30T17:44:39Z.
- Re-fetched the historical cheque commit `4d4f7530c47f438a1d89e18afef246cec026391f`; its diff confirms explicit export acknowledgement coverage. Push run `42206234440` remains completed/SUCCESS.
- Submitted review lists for PRs #8, #16, #17 and #71 returned empty arrays. They must not be treated as independently approved.
- Attempted live origin checks for `https://mehdisehat.ir/dadyar-preview/` and the site root from this runner; DNS resolution failed locally before an HTTP response. This is an inconclusive runner-network failure, not evidence that the origin is down or up. No deployment claim can be made.
- Restore in an isolated host sandbox, destination realpath/symlink checks and per-file SHA-256 comparison, hosted HTTPS/mobile/network evidence, authenticated reviewer identity, and exact-commit owner authorization remain unproven. Keep API/public AI disabled and do not deploy.
- No production files, `main`, DNS, or production database were changed. No secrets or real client data were accessed.


## Evidence refresh — 2026-12-24 01:10 Tehran

- Branch-name lookup confirms that `dadyar/ai-chat-private-20261101` exists. The connector used in this run did not expose a branch-ref SHA endpoint, so do not infer the live branch HEAD from a file blob SHA.
- The most recent branch-head statement visible in the open PR #8/#16/#17 descriptions is `88ad95552113e62cb9e95beff99404f7c7fc2d09` (reported there as the 2026-12-13 branch head). Fetching that commit confirms its subject is `test(preview): enforce offline human-review export contract`; its diff adds a contract test requiring all four checklist items and an approved review bound to the exact report.
- Push workflow lookup for `88ad9555...` returns runs [49011576628](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011576628) and [49011576606](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011576606), both completed/success. The combined commit-status endpoint returned no status entries; this is not evidence of failure.
- The later candidate `6dc0a9a2...` has previously documented successful runs [51397626810](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51397626810) and [51397626874](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51397626874), but this run could not independently prove that it is still the live branch ref. Treat it as a verified candidate, not proven HEAD.
- Review submissions for PRs #8, #16, and #17 returned empty arrays in this run. The PR search snapshot also shows #8/#16/#17 open and Draft. Do not describe them as approved or merged.
- Historical cheque commit `4d4f7530c47f438a1d89e18afef246cec026391f` was fetched; its Push workflow lookup returned [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440), completed/success.
- The live URL `https://mehdisehat.ir/dadyar-preview/` was retried through web access on 2026-12-24; the web fetch returned an internal access error before an HTTP response. This is inconclusive, not an uptime/down result.
- The current preview source still explicitly states that reviewer identity is not authenticated in the offline build. Its local review acknowledgement is not trusted identity verification. The source also keeps delay-index calculation blocked until official-source verification and independent legal review flags are both true.
- Restore in a separate host sandbox, destination realpath/symlink checks and per-file SHA-256 validation, hosted HTTPS/mobile/network evidence, authenticated reviewer identity, and exact-commit owner authorization remain unproven. Keep API/public AI disabled and do not deploy.
- No production files, `main`, DNS, or production database were changed. No real client data or credentials were accessed.
