'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const schema = JSON.parse(fs.readFileSync(
  path.join(__dirname, '../schemas/legal-source-record.schema.json'), 'utf8'
));

test('legal source schema is closed and requires provenance plus event-time validity', () => {
  assert.equal(schema.$schema, 'https://json-schema.org/draft/2020-12/schema');
  assert.equal(schema.type, 'object');
  assert.equal(schema.additionalProperties, false);
  for (const field of [
    'source_id', 'instrument_type', 'title_fa', 'issuer', 'official_url',
    'publication_reference', 'published_at', 'effective_from', 'effective_until',
    'event_date_basis', 'document_sha256', 'version_note', 'review_status',
    'reviewed_by_role', 'reviewed_at', 'review_note'
  ]) assert.ok(schema.required.includes(field), 'required provenance field missing: ' + field);
  assert.deepEqual(
    schema.properties.instrument_type.enum,
    ['statute', 'regulation', 'official_circular', 'judicial_precedent', 'official_judgment']
  );
  assert.deepEqual(
    schema.properties.review_status.enum,
    ['unreviewed', 'needs_correction', 'verified']
  );
  assert.match(schema.properties.document_sha256.pattern, /64/);
  assert.ok(schema.allOf.some(rule => rule.if && rule.then),
    'verified status must have conditional reviewer requirements');
});

test('unreviewed source is representable but cannot be mistaken for a verified source', () => {
  const reviewStatus = schema.properties.review_status.enum;
  assert.ok(reviewStatus.includes('unreviewed'));
  assert.ok(reviewStatus.includes('verified'));
  const conditional = schema.allOf.find(rule =>
    rule.if?.properties?.review_status?.const === 'verified'
  );
  assert.ok(conditional, 'verified branch must be explicit');
  assert.equal(
    conditional.then.properties.reviewed_by_role.type,
    'string'
  );
  assert.equal(
    conditional.then.properties.reviewed_at.type,
    'string'
  );
  assert.equal(
    conditional.then.properties.review_note.type,
    'string'
  );
  assert.equal(
    conditional.then.properties.effective_from.type,
    'string'
  );
});

test('source schema contains no credential or client-record fields', () => {
  const serialized = JSON.stringify(schema).toLowerCase();
  for (const forbidden of ['password', 'api_key', 'access_token', 'client_name', 'national_id', 'case_secret']) {
    assert.equal(serialized.includes(forbidden), false, 'sensitive field added to source registry: ' + forbidden);
  }
});
