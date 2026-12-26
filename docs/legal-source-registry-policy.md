# Legal source registry policy for Dadyar

Status: design contract; no source is approved merely by being entered here.

## Purpose
Keep free-form Persian questions and multi-topic routing separate from legal authority. A response may cite only source records whose review status is `verified` and whose effective interval covers the event date.

## Required source record
Each record must contain:
- `source_id`: stable internal identifier.
- `instrument_type`: statute, regulation, official circular, judicial precedent, or official judgment.
- `title_fa`: exact official title.
- `issuer`: issuing authority as shown on the primary source.
- `official_url`: direct URL to the primary-source document, not a search result or secondary commentary.
- `publication_reference`: official gazette / case / circular number and publication date, where applicable.
- `published_at`: ISO date or null when not established.
- `effective_from` and `effective_until`: ISO dates; null only when the primary source does not establish the boundary.
- `event_date_basis`: the date field used to select the applicable version, with calendar type and conversion evidence where relevant.
- `document_sha256`: SHA-256 of the exact acquired source bytes.
- `version_note`: amendments, repeal, correction, or consolidation status.
- `review_status`: `unreviewed`, `needs_correction`, or `verified`.
- `reviewed_by_role`, `reviewed_at`, and `review_note`: human review provenance; never store credentials or personal client data.

## Fail-closed rules
1. Search results, blogs, law-firm summaries, and AI-generated text are discovery aids, not authorities.
2. If the official URL, exact document bytes, digest, issuing authority, or relevant effective date is missing, set `review_status=unreviewed`.
3. If multiple versions may apply or the event date/calendar conversion is uncertain, do not choose one silently. State that the applicable version cannot yet be established.
4. Repealed, amended, or superseded text must remain versioned; never overwrite historical bytes.
5. A source can be cited in a legal answer only when `review_status=verified`, the digest matches the retained bytes, and the event date falls within the verified effective interval.
6. If no verified source supports a proposition, the assistant must explicitly say that no verified source is available and must not fabricate an article number or holding.

## Multi-topic routing
The user's free-form question remains unrestricted. Internal routing may attach multiple candidate topic labels from the existing 27-domain taxonomy. Routing labels do not prove legal relevance and must not filter out contrary facts or sources.

## Roles and privacy
Lawyer, judge, prosecutor, law-enforcement officer, and notary roles are educational simulations only. Use synthetic scenarios in tests. Never commit client names, case identifiers, pleadings, secrets, access tokens, API keys, or source credentials.

## Release boundary
This policy does not enable an API, public AI chat, authenticated reviewer workflow, backup restore, or deployment. Those remain separate release gates.
