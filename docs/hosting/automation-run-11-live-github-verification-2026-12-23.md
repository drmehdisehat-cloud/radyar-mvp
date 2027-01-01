# Automation run 11 — live GitHub verification (2026-12-23)

## Scope and evidence
- Experimental branch name exists: `dadyar/ai-chat-private-20261101` (GitHub branch search).
- PR #16 and #17 descriptions each record a later shared-head verification dated 2026-12-13 at `88ad95552113e62cb9e95beff99404f7c7fc2d09`; this is the newest exact branch SHA exposed by the currently retrievable PR metadata. The branch-search endpoint returned the branch name but not its object SHA, so this report does not claim a freshly resolved live ref SHA.
- PR #16, #17 and #8 are open and Draft according to current PR search. Their descriptions contain historical/current-head notes, not proof that every cited run is the branch's present CI.
- Review submissions for PRs #8, #16, #17 and #71 were queried; all returned empty review arrays.

## CI on the latest SHA exposed by PR metadata
For `88ad95552113e62cb9e95beff99404f7c7fc2d09`:
- Push stage-0 run 49011576628: completed success.
- Push preview run 49011576606: completed success.
- PR-triggered runs 49011582505, 49011582709, 49011582433: completed success.
- Preview jobs `build-public-preview` and `roundtrip-verify`: success. The steps include local subpath serving, ZIP verification, public-only upload, and exact-ID download/recheck.
- Important discrepancy: the artifact-list endpoint for run 49011576606 returned an empty artifact array. Therefore this run currently supplies no retrievable artifact ID, despite the successful upload/round-trip step summaries. Do not hand off a download link or claim an artifact is available until the artifact endpoint returns one.
- Combined commit status endpoint returned an empty statuses array; workflow-run records above are the evidence for success.

## Historical cheque baseline
- Commit `4d4f7530c47f438a1d89e18afef246cec026391f` was queried directly.
- Push workflow run 42206234440 exists and completed with conclusion `success`.

## Preview safety readback
- `tests/dadyar-preview-offline-security-contract.test.cjs` was fetched from the experimental branch. It checks deny-by-default CSP, no fetch/XHR/WebSocket/EventSource/sendBeacon/service-worker or persistent storage APIs, exact-report review binding, all four local checklist items, approved-only export, and disclosure that reviewer identity is not authenticated.
- `dadyar-preview/index.html` was fetched. The preview is explicitly offline; report text states legal sources are unverified and no legal conclusion is generated. The 1405 delay-index calculator hard-codes both official-source and independent-review approvals to false, so calculation remains blocked.
- `docs/hosting/owner-handoff-2026-12-23.md` was fetched and confirms that restore, destination verification, hosted HTTPS/mobile tests, reviewer authentication and owner authorization remain outstanding.

## Hosting and release gate
- Live URL check: https://mehdisehat.ir/dadyar-preview/ was attempted through web open and returned an internal access error. This is not a successful HTTP/browser verification.
- No cPanel interactive session or host-side restore evidence is available in this run.
- Backup size/completeness alone does not prove restore. Require an isolated staging document root and separate DB/user, actual restore logs and sanitized schema health checks, destination path and per-file SHA-256 comparison against the artifact manifest, HTTPS/mobile/network-log evidence, authenticated second review, and explicit owner authorization for the exact candidate.
- No production files, main, DNS, or production database were changed. Public API/AI chat remain disabled.

## Next action
First resolve the artifact discrepancy by obtaining a non-empty artifact listing for the exact candidate run (or produce a new artifact from the exact freshly resolved branch SHA). Separately, the authorized IranHost operator must perform the isolated restore and destination verification. Do not deploy based on this report alone.
