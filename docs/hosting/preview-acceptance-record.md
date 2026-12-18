# Dadyar hosted preview acceptance record

Status: **NOT EXECUTED — operator evidence required**

This record is for the disposable hosting sandbox only. It is not deployment approval.

## Candidate pin

- Branch: `dadyar/ai-chat-private-20261101`
- Candidate source SHA: `47fbbee520e629e4172bfbdcba58e023c09e831d`
- Review artifact: `17157620630`
- Artifact SHA-256: `d1b57b8c0af9e61f4daa444c4e17694bcfc5d710f5c6c0589f791ecb0340c929`
- Required destination: `https://mehdisehat.ir/dadyar-preview/`
- Required viewport: 390 × 844 CSS pixels

Re-read the branch ref and artifact metadata immediately before transfer. If the ref has moved, discard this candidate and regenerate the record for the new exact SHA.

## Operator evidence (do not include credentials)

| Gate | Required evidence | Status |
|---|---|---|
| Isolated restore | Restore log showing source backup identifier, isolated target, completion and integrity checks | NOT PROVIDED |
| Separate database | Test account/database identity plus successful `SELECT 1` and `SHOW TABLES` output; redact host/user details if sensitive | NOT PROVIDED |
| Destination integrity | SHA-256 of each deployed public file matching the candidate manifest | NOT PROVIDED |
| HTTPS and subpath | HTTP response, final URL, redirect and security-header evidence for the exact path | NOT PROVIDED |
| Mobile layout | Screenshot or test report at 390 × 844, with no horizontal overflow or clipped controls | NOT PROVIDED |
| Offline boundary | Browser Network log showing zero HTTP(S)/WS requests during load, synthetic cheque flow, review and export | NOT PROVIDED |
| Synthetic cheque flow | Test record showing draft generation, export blocked before review, rejection blocks export, approval permits one export, and any review-note edit invalidates approval | NOT PROVIDED |
| Reviewer identity | Independent evidence that the reviewer is authenticated by a server-controlled identity mechanism; a local checkbox/name is insufficient | NOT PROVIDED |
| Independent review | Security and legal review references, reviewer roles and decisions | NOT PROVIDED |
| Exact release authorization | Owner approval naming the exact SHA and exact URL, recorded outside this repository | NOT PROVIDED |

## Safe test procedure

1. Create a disposable sandbox outside the production document root and a separate empty test database/account.
2. Restore the backup only into that sandbox. Never restore to production.
3. Validate the isolated database with `SELECT 1` and `SHOW TABLES`.
4. Verify the downloaded artifact digest and every destination file SHA-256 against its manifest.
5. Serve only the public preview payload at the exact HTTPS subpath. Do not upload handoff material, backup contents, operator notes, client data, credentials or review evidence.
6. At 390 × 844, run the synthetic cheque scenario. Confirm that report export is unavailable before review; a rejected review blocks export; an approved review permits one export; editing the reviewer note invalidates that approval and requires a fresh review.
7. Inspect the browser Network log for the entire flow. There must be zero network/API requests.
8. Treat the preview's local review acknowledgement as a usability simulation only. It does not authenticate a person or establish legal approval.
9. Attach sanitized evidence to the operator's controlled record, not to this public repository.

## Release stop conditions

Keep `backup_restore_verified=false`, `destination_verified=false`, and `deployment_authorized=false` unless every required gate above has evidence and independent review. A backup file existing or being marked complete is not proof of recoverability. A successful CI build or artifact round-trip is not proof of a hosted deployment.

Do not change `main`, DNS, production files, production database, API credentials, or public smart chat under this procedure. No API or AI conversation endpoint may be enabled by this record.
