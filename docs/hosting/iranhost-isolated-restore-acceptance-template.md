# IranHost isolated restore and preview acceptance record

Status: TEMPLATE ONLY — no restore, destination validation, or deployment is implied.

## Safety boundary
- Use a disposable sandbox and a separate database, outside the production document root.
- Do not use production credentials, production database, real client files, or secrets.
- Never attach a raw backup, password, OTP, cookie, API key, or private key to this record.
- Do not change `main`, DNS, production files, or production databases.

## Backup identity
- Backup object identifier (non-secret):
- Reported size: 140.38 MB (reported only; not proof of restorability)
- Source timestamp and timezone:
- SHA-256 computed before restore:
- Operator identity/reference (no personal secrets):

## Isolated restore evidence
- Sandbox identifier:
- Separate database identifier:
- Restore start/end timestamps with timezone:
- Restore command/tool and version:
- Exit status:
- Database engine/version:
- Schema/table count before and after (if safely measurable):
- Integrity checks performed and sanitized results:
- Application-level smoke test result:
- Evidence location accessible only to authorized reviewers:
- Independent reviewer and authenticated review reference:

## Public preview destination
- Exact intended URL: https://mehdisehat.ir/dadyar-preview/
- Artifact run ID:
- Artifact commit SHA:
- Artifact manifest SHA-256:
- Installed public file path (must be the public payload only):
- Destination file SHA-256:
- Manifest comparison: PASS / FAIL / NOT RUN
- HTTPS response/status and timestamp:
- Mobile viewport/device emulation and result:
- Sanitized browser network log confirms zero API/backend requests: YES / NO / NOT RUN
- No unexpected external resource requests: YES / NO / NOT RUN

## Human approval and authorization
- Authenticated reviewer identity provider/reference:
- Reviewer decision: APPROVED / REJECTED / PENDING
- Exact artifact SHA reviewed:
- Exact destination SHA reviewed:
- Security review reference:
- Explicit owner authorization reference for this exact preview release:
- Authorization expiry/revocation reference:

## Release gate
Set each boolean to true only when the evidence above exists and has been independently checked:
- backup_restore_verified=false
- isolated_database_verified=false
- destination_sha_verified=false
- https_mobile_network_verified=false
- authenticated_human_review=false
- owner_release_authorized=false
- deployment_authorized=false

Any missing, mismatched, or unverifiable item means STOP. This template does not authorize deployment. Public API/chat stays disabled.
