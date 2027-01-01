# IranHost isolated-restore evidence handoff — 2026-12-22

Purpose: collect enough non-secret evidence to decide whether the public-only Dadyar preview may be installed at `/dadyar-preview/`. This template does not authorize deployment.

## Hard boundaries

- Do not restore into, connect to, or write to the production database.
- Do not change `main`, DNS, production files, or production credentials.
- Use a newly created isolated sandbox, separate document root, and separate database/user.
- Never place a backup, SQL dump, credentials, session cookies, API keys, client files, or operator handoff documents in the public document root.
- Use synthetic records only for preview tests. Redact hostnames, usernames, database names, customer data, and personal data from evidence.
- Do not send passwords, OTPs, API keys, cookies, or raw backup contents in chat.

## Evidence required from the authorized IranHost operator

Record only sanitized values:

1. Sandbox created: yes/no; creation time (timezone included); isolation method.
2. Restore source: backup identifier, reported size, archive SHA-256 calculated before restore, and timestamp. Do not attach the backup.
3. Restore result: command/control-panel task ID, start/end timestamps, exit/result status, and sanitized error summary if any.
4. Database validation: database engine/version; schema/table count; migration/version marker if present; integrity-check result. Do not provide rows or dumps.
5. Filesystem validation: restored document-root path category (not the literal private path); file count; symlink check; permissions check; no executable upload directory exposed.
6. Preview payload: exact source commit SHA, artifact ID, archive SHA-256, extracted public file list, and SHA-256 of deployed `index.html`. Only the public payload may be copied.
7. Route validation: HTTPS request to `/dadyar-preview/`, HTTP status, redirect result, content type, cache/security headers, and a mobile viewport/browser result.
8. Network isolation: browser DevTools/HAR summary showing zero outbound API, fetch, XHR, WebSocket, beacon, or third-party requests during load, synthetic cheque flow, review gate, and report download. Share only a sanitized summary, never cookies or full HAR if it contains identifiers.
9. Human review: independent reviewer identity verified by the operator's own identity system; record reviewer role, review timestamp, checklist outcome, and approval reference. Do not publish personal identity data.
10. Cleanup: confirm sandbox disposal or retained-isolated state; confirm no production resource was changed.

## Acceptance gates

All must be true before a preview installation is called verified:

- Restore completed successfully in an isolated environment.
- Database integrity and schema checks passed.
- The deployed public file hash matches the approved artifact manifest.
- HTTPS route and mobile test passed.
- No outbound API/network request was observed in the preview flow.
- Report export is unavailable until the human review gate is completed; the UI must continue to state that local acknowledgement is not identity authentication.
- Independent reviewer and site owner approve the exact artifact SHA and destination.
- No production/main/DNS/database changes occurred.

Any missing item means `NOT_READY`. A backup file existing or being labelled “Complete” is not evidence of recoverability.

## Operator response (sanitized)

- Sandbox restore: NOT_RUN / PASS / FAIL
- Database validation: NOT_RUN / PASS / FAIL
- Artifact SHA match: NOT_RUN / PASS / FAIL
- HTTPS + mobile: NOT_RUN / PASS / FAIL
- Network isolation: NOT_RUN / PASS / FAIL
- Independent review: NOT_RUN / PASS / FAIL
- Production untouched: YES / NO
- Evidence reference IDs (no secrets): 
