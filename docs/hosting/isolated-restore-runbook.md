> **Live-ref reconciliation (2026-12-13):** GitHub's branch endpoint currently resolves `dadyar/ai-chat-private-20261101` to `6edb0603b55b1e4e35610fbd64df386af1f72601` (parent `4d2c358a6edd9298a1867b27d592a3de287d178a`). The previously cited push runs `49011576628` and `49011576606` report `head_sha=88ad95552113e62cb9e95beff99404f7c7fc2d09`, so they are **not CI evidence for the live ref**. No CI run or deployable artifact for live HEAD `6edb060` was verified in this check. Artifact `16682009609` is tied to older commit `83b6c34`; do not deploy it. Re-check branch ref, exact-head CI, artifact source SHA, and archive digest immediately before any staging copy.

Status: operational procedure only. This document does not authorize deployment.

## Hard boundary

- Use a disposable hosting sandbox and a separate test database/account.
- Never restore into the production document root or production database.
- Do not change DNS, `main`, production files, production database, API credentials, or public AI chat.
- Use synthetic cheque data only. Do not place client records, secrets, passwords, session cookies, or API keys in the repository, logs, screenshots, or evidence bundle.
- Keep the preview offline. Its browser policy must continue to deny all network connections, including API endpoints.

## 1. Pin the candidate artifact

The live branch ref was observed at `6edb0603b55b1e4e35610fbd64df386af1f72601` during the 2026-12-13 reconciliation. The recorded workflow runs `49011576628` and `49011576606` have `head_sha=88ad95552113e62cb9e95beff99404f7c7fc2d09`; they are not evidence for the live branch head. Artifact `16682009609` belongs to older commit `83b6c34` and is historical only.

**Current release candidate: none verified.** Do not copy any previously listed artifact. Before staging, obtain a new successful push CI run whose `head_sha` exactly equals the live branch ref, then verify the artifact metadata, source SHA, archive digest, public-file manifest, and destination hashes. If the branch moves, restart this pinning step.

## 2. Prepare the isolated destination

The authorized hosting operator should create a temporary sandbox outside the production document root, for example a separately protected subdomain or an isolated directory with access restrictions. Create a new, empty test database with a distinct name and a least-privilege test database user.

Record the sandbox hostname, directory, database name, operator, UTC start time, and cleanup deadline in the evidence record. Do not record credentials.

## 3. Restore proof

Restore the 140.38 MB hosting backup only into the isolated sandbox. Record:

- backup filename, byte size, and SHA-256 before restore;
- backup creation timestamp and available provider metadata;
- restore start/end time and the exact isolated destination;
- restore tool output and any warnings;
- resulting file inventory and database inventory.

A provider label such as “Complete” or a matching backup size is not restore proof.

Run a read-only connection check against the isolated database:

```sql
SELECT 1;
SHOW TABLES;
```

Record the result, database server/version, and table count. Do not run migrations or write tests against production. If the backup contains real client information, restrict access to the sandbox, do not copy its contents into GitHub or this evidence bundle, and securely destroy the sandbox after the test.

## 4. Validate the preview payload

Inspect the archive listing before extraction. Do not upload operator handoff files, internal notes, credentials, or backup evidence to a public web root.

After extraction, calculate SHA-256 for every public payload file and compare it with the archive's integrity manifest. Record the exact destination path, file size, SHA-256, and the reviewed source commit. Any mismatch is a hard stop.

The intended URL path is `/dadyar-preview/`. Do not expose it publicly until the owner has separately authorized the destination and the security review is complete.

## 5. HTTP and mobile acceptance

From a clean browser profile, verify the exact destination:

- HTTPS certificate is valid and redirects do not leave the approved hostname.
- Response is HTTP 200 and has an appropriate HTML content type.
- `Content-Security-Policy` includes `connect-src 'none'` and `frame-ancestors 'none'`.
- `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, and `Cache-Control: no-store` are present.
- At 390×844, DPR 3, touch enabled: no horizontal overflow or clipped controls.
- Synthetic cheque report is blocked before review, remains blocked after a rejected review, becomes downloadable only after an approved local review, and the approval is consumed after download.
- Editing reviewer notes after approval invalidates that approval and requires a fresh review.
- Browser network log contains no external request, same-origin API request, or unexpected asset request.

A local acknowledgement is not identity authentication. Do not describe the preview as having authenticated human review unless a separately reviewed identity provider and revocation design have been implemented and tested.

## 6. Release decision and cleanup

Release remains blocked unless all of these are independently evidenced:

- isolated restore succeeded;
- isolated database check succeeded;
- destination file hashes match the pinned artifact manifest;
- HTTPS/security headers and mobile checks passed on the actual hosted destination;
- independent code/security review is recorded;
- reviewer identity and revocation are implemented if the workflow claims authenticated review;
- the owner grants a separate, explicit authorization for this exact artifact and destination.

Otherwise record `NOT_READY`, keep API and public smart chat disabled, and do not provide a public deployment link.

After evidence is reviewed, securely remove the temporary database, files, subdomain/directory, and temporary accounts. Record cleanup completion. No production resources are to be modified by this procedure.
