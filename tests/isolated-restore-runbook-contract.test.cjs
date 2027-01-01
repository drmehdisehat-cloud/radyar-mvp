'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('isolated restore runbook keeps production and release gates explicit', () => {
  const file = path.join(__dirname, '../docs/hosting/isolated-restore-runbook.md');
  const runbook = fs.readFileSync(file, 'utf8');

  for (const required of [
    'Never restore into the production document root or production database.',
    'SELECT 1;',
    'SHOW TABLES;',
    'Current release candidate: none verified.',
    '`/dadyar-preview/`',
    "connect-src 'none'",
    '390×844',
    'Editing reviewer notes after approval invalidates that approval',
    'Release remains blocked unless all of these are independently evidenced',
    'NOT_READY',
    'No production resources are to be modified'
  ]) {
    assert.ok(runbook.includes(required), 'runbook is missing required acceptance gate: ' + required);
  }
  assert.doesNotMatch(runbook, /Artifact ID: `16657594802`|1dac1fafe48522b560deb6d096a9a25bd27c71278f1beb3789efcd9ac775b8dc/);
  assert.match(runbook, /Do not record credentials/);
  assert.match(runbook, /synthetic cheque data only/i);
});
