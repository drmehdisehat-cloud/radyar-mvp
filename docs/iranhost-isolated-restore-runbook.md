# IranHost isolated restore and preview validation runbook

Status: operational procedure only. Completing this checklist does not itself authorize production deployment.

## Safety boundary

- Use an isolated staging account or disposable sandbox that is not the production document root.
- Never restore into the production database, production files, or the public web root.
- Do not change DNS, `main`, production configuration, or API credentials during this procedure.
- Use synthetic records only. Do not copy client files, case records, credentials, or secrets into test evidence.
- Do not put passwords, OTPs, API keys, private keys, database connection strings, or session cookies in GitHub issues, commits, logs, or this report.

## 1. Identify the backup

Record the provider backup identifier, creation timestamp, source account, archive size, and SHA-256 computed from the downloaded archive. A provider label such as “Complete” and the reported 140.38 MB size are not proof of recoverability.

Keep the archive outside the public web root. Restrict access to the operator and the independent verifier.

## 2. Restore into isolation

1. Create a disposable staging location and a new, empty staging database.
2. Restore the archive only into that isolated location.
3. Record the restore start/end time, tool/version, exit status, and sanitized log location.
4. Confirm the restored files and database belong to the staging environment, not production.
5. Keep staging access restricted; disable indexing and public directory listing.

## 3. Validate the database

Using the staging database account, run read-only checks:

- `SELECT 1;`
- `SHOW TABLES;`
- Confirm expected tables exist and record the table count.
- Inspect schema/version metadata and a small set of non-sensitive structural invariants.
- Do not export real rows or place row contents in the evidence bundle.

A successful connection alone is not a successful restore. Record errors, missing tables, migration mismatches, and whether the application can read its expected schema.

## 4. Validate files and destination

- Compute SHA-256 for every deployable public file in staging.
- Compare against the reviewed artifact manifest for the exact source commit.
- Verify the only public payload is the approved preview entry point and integrity manifest; operator handoff documents must remain outside the document root.
- Record exact destination path, file sizes, SHA-256 values, owner/group, and restrictive permissions.
- Confirm no production path, database, DNS record, or API endpoint was modified.

## 5. Exercise the preview without API access

On the isolated HTTPS staging origin only:

- Request `/dadyar-preview/` and record status, final URL, response headers, and redirect chain.
- Verify the response is served from the intended staging origin and matches the approved artifact hash.
- Exercise the synthetic cheque scenario at 390×844, DPR 3, touch enabled.
- Confirm no horizontal overflow and usable keyboard focus/touch targets.
- Confirm a rejected review cannot export a report.
- Confirm an approved local review permits one synthetic report export only, then consumes/resets the approval.
- Capture browser network logs and verify zero requests to API routes, external origins, analytics, or unexpected same-origin endpoints.

The preview's local acknowledgement is not identity authentication. Do not treat it as a real human-review attestation.

## 6. Evidence and independent sign-off

Create a sanitized evidence bundle containing:

- Backup identifier, archive SHA-256, and restore result.
- Staging-only database checks and schema/table-count summary.
- Exact source commit, artifact identifier, artifact SHA-256, destination path, and destination file hashes.
- HTTPS response/headers, mobile test result, and sanitized zero-egress network summary.
- Cleanup result for the disposable environment.

Require two independent authorized reviewers to verify the evidence and sign the evidence manifest using keys whose fingerprints were pinned through an owner-controlled trusted channel. Record reviewer identity, role, timestamp, scope, and revocation contact. Never commit private signing keys.

## 7. Cleanup

After evidence is verified, remove the disposable database, staging files, temporary accounts, and temporary access. Confirm cleanup and retain only the sanitized evidence bundle under the owner's retention policy.

## Release decision

Keep deployment and public API disabled unless all of the following are independently verified: successful isolated restore, destination hash match, HTTPS/mobile/zero-egress checks, real reviewer identity and revocation, security review, legal-source review where relevant, and an explicit owner authorization naming the exact artifact and destination.