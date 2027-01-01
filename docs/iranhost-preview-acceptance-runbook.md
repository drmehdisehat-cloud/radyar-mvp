# IranHost isolated preview acceptance runbook

Status: **NOT AUTHORIZED FOR PUBLIC RELEASE** until every owner-controlled gate below has independent evidence.

This runbook is for the synthetic, offline-only preview at `/dadyar-preview/`. It does not authorize changes to `main`, DNS, production files, or the production database. Do not enable an API or AI chat as part of this procedure.

## 1. Restore proof (owner/operator only)

- [ ] Create a disposable sandbox with a separate document root and a separate empty database. Record the sandbox hostname, database name, creation time, and operator identity in the private handoff record.
- [ ] Keep the source backup read-only. Record its exact byte size and SHA-256 before copying it.
- [ ] Restore only into the disposable database. Never point a restore command at the production database.
- [ ] Capture the restore exit code and timestamp.
- [ ] Verify the restored database is reachable using a local protected client option file (for example, a mode-0600 MySQL option file); do not place credentials in shell history, CI logs, Git, or chat.
- [ ] Record database server/version, schema/table inventory, and a harmless read-only query result such as `SELECT 1`.
- [ ] Run the database engine's integrity checks appropriate to the restored engine and preserve the output privately.
- [ ] Have a second operator review the evidence. A backup file's presence, size, or “Complete” label is not restore proof.

Required evidence fields: backup SHA-256, exact byte count, sandbox identifier, restore command/exit code (with credentials redacted), timestamps, database version, table count, integrity result, operator and independent reviewer.

## 2. Destination file validation

Build the public payload from the exact reviewed branch commit. Upload **only**:

- `public/index.html`
- `public/INTEGRITY.json`

Do not upload `handoff/`, source maps, repository metadata, test fixtures, credentials, or the full repository.

On the sandbox host, verify:

```sh
set -eu
cd "$SANDBOX_DOCUMENT_ROOT/dadyar-preview"
test "$(realpath .)" = "$EXPECTED_CANONICAL_PREVIEW_DIR"
test -f index.html
test -f INTEGRITY.json
test ! -L index.html
test ! -L INTEGRITY.json
stat -c '%a %u %g %n' index.html INTEGRITY.json
sha256sum index.html INTEGRITY.json
```

Compare both hashes byte-for-byte with the manifest generated for the exact reviewed commit. Reject unexpected files and any mismatch. Keep the document root isolated from the production application.

## 3. HTTPS and browser acceptance

- [ ] Request the exact HTTPS path and record status, redirect chain, certificate validity, and response headers.
- [ ] Confirm no directory listing and no access to `handoff/`, repository files, manifests outside the two-file allowlist, or backup material.
- [ ] Confirm the page is served from the intended sandbox document root, not a production alias.
- [ ] Test current desktop Chromium and a narrow mobile viewport (at least 320 CSS px); check RTL layout, keyboard focus, readable report wrapping, and touch targets.
- [ ] Run the synthetic cheque flow: create draft, reject review and confirm download remains disabled; approve with all four checklist items and a synthetic note; download report; mutate the report/reviewer note and confirm the previous approval is invalidated.
- [ ] Capture browser Network log and verify zero outbound requests, including API, analytics, fonts, images, workers, and form submissions.
- [ ] Confirm the page states that reviewer identity is not authenticated and legal sources are not verified.

## 4. Release authorization

The preview remains **NOT READY** unless all of these are independently recorded:

- `backup_restore_verified=true` with the restore evidence above.
- `destination_verified=true` with exact path, file allowlist, and matching SHA-256 values.
- Reviewer identity is authenticated by an owner-approved identity provider; a local label or checkbox is not authentication.
- Security and legal review are recorded against the exact commit and artifact hashes.
- The owner grants a specific, version-bound authorization for this preview release.

Until then: no public deployment, no API, no AI chat, no production database access, no DNS changes, and no changes to `main`. If any check is unavailable or ambiguous, fail closed and retain the private evidence for operator review.
