# Restore evidence record — Dadyar preview

Status: **NOT EXECUTED / NOT APPROVED** until an authorized hosting operator completes every applicable field below.

This record is for an isolated staging environment only. Do not restore over production, alter DNS, or copy real client records into preview tests. Do not put passwords, session cookies, API keys, private keys, or personal data in this file.

## 1. Authorization and isolation
- Operator role / ticket reference:
- Owner authorization reference and exact approved commit:
- Hosting account / isolated staging identifier (non-secret):
- Staging document root:
- Staging database name (never production):
- Staging hostname and TLS certificate subject:
- Confirmation that production DNS and production document root were not changed:
- Confirmation that outbound API/network access is disabled for the offline preview:

## 2. Backup identity
- Provider-reported backup size:
- Backup filename / opaque provider reference:
- SHA-256 of downloaded backup, computed by operator:
- Backup creation timestamp and timezone:
- Backup format and database engine/version:
- Confirmation that the source backup is read-only and retained unchanged:

A reported size or provider label such as “Complete” is not proof of recoverability.

## 3. Restore execution
- Restore start/end timestamps with timezone:
- Restore method and tool version:
- Exit status / provider job reference:
- Database integrity check command and sanitized result:
- Required tables present (names/count only; no row contents):
- Application files restored:
- Database connection test against staging only:
- Error log review result (redacted):
- Operator sign-off:

## 4. Destination file integrity
Use the exact approved preview artifact and its integrity manifest. Record the SHA-256 of each deployed file after transfer; do not rely only on ZIP size.

| Relative path | Manifest SHA-256 | Destination SHA-256 | Match |
|---|---|---|---|
| dadyar-preview/index.html | | | |
| integrity manifest | | | |

- Canonical resolved document root:
- Symlink resolution checked:
- Unexpected files absent:
- File permissions reviewed:
- No production files overwritten:

## 5. Runtime acceptance tests
- Exact URL tested:
- HTTP status and redirect chain:
- TLS validation result:
- Desktop browser/version:
- Mobile viewport (include 390×844) and device emulation result:
- Horizontal overflow absent:
- Synthetic cheque scenario only:
- Rejected review blocks report export:
- Approved local review permits one report export:
- Second export is blocked:
- Editing the reviewed snapshot invalidates approval:
- Browser Network Log: zero API, fetch, XHR, WebSocket, EventSource, beacon, or unexpected remote requests:
- CSP observed, including connect-src 'none':
- Sanitized test evidence location:

## 6. Human review and release decision
The offline preview's acknowledgement is not authenticated identity. Production release requires a separate authenticated reviewer, independent security review, and explicit owner authorization for this exact commit and destination.

- Authenticated reviewer identity verified out-of-band:
- Reviewer decision and timestamp:
- Security reviewer and result:
- Exact commit SHA:
- Exact artifact ID and SHA-256:
- Owner release authorization reference:
- Decision: **BLOCKED / APPROVED FOR STAGING ONLY / APPROVED FOR SPECIFIC RELEASE**
- Outstanding exceptions:

## 7. Final guard
If any field above is missing, if a hash differs, if restore integrity is uncertain, or if the test makes any API/network request, keep the preview offline and mark **NOT READY**. Never enable the public AI/API through this procedure.
