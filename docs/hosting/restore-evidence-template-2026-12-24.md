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

## 2. Pinned public preview artifact (read-only evidence)

The current review artifact was downloaded from GitHub Actions and inspected as a ZIP. These values pin the exact candidate payload; they do not authorize installation.

- Source branch: `dadyar/ai-chat-private-20261101`
- Source / workflow commit: `27f34e3c3e9af84a9f4a4fb199505e893847def7`
- Workflow run: [51493629735](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/51493629735)
- Artifact ID: `17730187979`
- Artifact ZIP size: `19,912` bytes
- Artifact ZIP SHA-256 (GitHub digest): `cca1f1d73432f6ecf564329a3ba1eb240b3e3a3c53f47d26be81b2ac63eb93c5`
- Extracted file allowlist: exactly `index.html` and `INTEGRITY.json`
- Extracted `index.html` SHA-256: `55e7c931454e69131f5f468dfa4a62284ea8db6674f6951b29302e7669d91b45`
- Extracted `index.html` Git blob SHA-1: `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`
- Extracted `INTEGRITY.json` SHA-256: `2459d0d206b380a2773c6e1d5fe75b88f012ff138230513574fad6074f941db7`

Operator commands (run on the downloaded artifact before copying it to staging, then repeat the file checks on the staged destination):

```sh
sha256sum dadyar-preview-27f34e3c.zip
unzip -Z1 dadyar-preview-27f34e3c.zip | LC_ALL=C sort
# Expected entries: INTEGRITY.json and index.html only
mkdir -m 700 extracted-preview
unzip -q dadyar-preview-27f34e3c.zip -d extracted-preview
(
  cd extracted-preview
  printf '%s  %s\\n' \\
    '55e7c931454e69131f5f468dfa4a62284ea8db6674f6951b29302e7669d91b45' index.html \\
    '2459d0d206b380a2773c6e1d5fe75b88f012ff138230513574fad6074f941db7' INTEGRITY.json \\
    | sha256sum -c -
  test "$(find . -mindepth 1 -maxdepth 1 | wc -l)" -eq 2
  test -z "$(find . -mindepth 1 -maxdepth 1 -type l -print -quit)"
)
```

Record the operator's actual command output and timestamp below. Do not copy the artifact to the public Document Root until the independent restore and all release gates are approved.

- Artifact ZIP hash verified by operator:
- Extracted file list verified by operator:
- Extracted file hashes verified by operator:
- Staging destination file hashes after transfer:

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
