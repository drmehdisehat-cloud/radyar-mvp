# IranHost isolated restore acceptance runbook

Status: operator procedure only. This document does not authorize deployment.

## Safety preconditions

- Use an IranHost-created staging account or isolated sandbox, not the production hosting account's live document root.
- Create a separate test database with a distinct name and credentials.
- Confirm the sandbox document root and database identifiers are not production resources before uploading or restoring anything.
- Never paste passwords, OTPs, API keys, client records, or unredacted database dumps into GitHub, issues, chat, or CI logs.
- If the hosting panel cannot prove isolation, stop. Do not restore.

## Restore evidence to collect

1. Record the backup filename, byte size, and SHA-256 from the authenticated hosting panel. Size alone is not restore evidence.
2. Restore the backup only into the isolated sandbox and separate test database.
3. Capture the restore completion time and the hosting operation identifier, with account identifiers and secrets redacted.
4. From the sandbox database session, run a read-only connectivity check such as `SELECT 1;`, then inspect expected table names and row-count ranges without exporting personal data.
5. Record a database fingerprint generated from schema/table metadata only. Do not publish row contents or credentials.
6. Keep a sanitized screenshot or operator-signed report showing the sandbox host, separate database name, restore operation, and successful validation.

## Destination file validation

1. Download the exact review artifact for the approved commit. Do not use a stale artifact or a PR merge SHA in place of the source commit SHA.
2. Extract only the public payload files listed by that artifact's manifest. Keep operator handoff files outside the public document root.
3. Resolve the destination with the hosting file manager or shell and record its canonical real path. Confirm it is inside the isolated preview document root and not a symlink or hard-link alias to production.
4. Calculate SHA-256 for each destination file and compare it byte-for-byte with the manifest for that exact artifact.
5. Record file type, size, permissions, canonical path, and hashes. Do not expose account paths that contain private identifiers.

## Hosted preview acceptance

- Serve only the static offline preview under `/dadyar-preview/`.
- Verify HTTPS returns 200 without redirect loops and inspect security headers.
- Exercise a synthetic cheque scenario at 390x844 with touch enabled.
- Capture a sanitized browser network log proving there are no API, analytics, or other external requests.
- Confirm report export remains blocked on rejected review, incomplete checklist, stale report, and repeated download.
- The offline reviewer label is not authentication. Do not mark `reviewer_authenticated=true` until a server-side identity provider, authorization check, audit trail, and revocation behavior have been independently tested.

## Required sign-offs

The release record must link to:
- exact source commit and artifact ID;
- artifact manifest and destination SHA-256 results;
- isolated restore evidence and separate database validation;
- hosted HTTPS/mobile/network evidence;
- independent security and legal review;
- owner authorization naming the exact commit and preview URL.

Until every item is independently evidenced, keep:
- `backup_restore_verified=false`
- `destination_verified=false`
- `reviewer_authenticated=false`
- `deployment_authorized=false`

No production document root, database, DNS, `main`, public API, or public smart-chat activation is part of this procedure.
