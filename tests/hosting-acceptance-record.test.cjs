'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const record = fs.readFileSync(path.join(__dirname, '../docs/hosting/verification-2026-12-20.md'), 'utf8');

test('hosting acceptance record fails closed until restore, destination, reviewer and owner gates are evidenced', () => {
  for (const flag of [
    'backup_restore_verified=false',
    'destination_verified=false',
    'reviewer_authenticated=false',
    'deployment_authorized=false'
  ]) assert.ok(record.includes(flag), 'missing fail-closed gate: ' + flag);
  for (const gate of [
    'Isolated restore of 140.38 MB IranHost backup',
    'Separate test database and successful validation',
    'Destination file SHA-256 matches exact artifact manifest',
    'Hosted HTTPS subpath test at /dadyar-preview/',
    'Hosted 390x844 mobile and full-flow network capture',
    'Server-authenticated reviewer identity and authorization',
    'Owner approval naming exact SHA and URL'
  ]) assert.ok(record.includes(gate), 'missing release evidence gate: ' + gate);
  assert.match(record, /Do not restore over production/);
  assert.match(record, /Keep public API and smart chat disabled/);
});
