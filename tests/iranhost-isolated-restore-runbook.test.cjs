'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const runbookPath = path.join(__dirname, '../docs/iranhost-isolated-restore-runbook.md');
const runbook = fs.readFileSync(runbookPath, 'utf8');

test('IranHost restore procedure is isolated and never authorizes production writes', () => {
  assert.match(runbook, /isolated staging account or disposable sandbox/);
  assert.match(runbook, /Never restore into the production database/);
  assert.match(runbook, /Do not change DNS/);
  assert.match(runbook, /synthetic records only/);
});

test('backup completeness is not treated as restore proof', () => {
  assert.match(runbook, /“Complete” and the reported 140\.38 MB size are not proof of recoverability/);
  assert.match(runbook, /successful isolated restore/);
});

test('database validation requires read-only checks and avoids exporting client rows', () => {
  assert.match(runbook, /SELECT 1/);
  assert.match(runbook, /SHOW TABLES/);
  assert.match(runbook, /Do not export real rows/);
});

test('preview validation covers exact path, mobile, rejected review, single-use export and zero egress', () => {
  assert.match(runbook, /\/dadyar-preview\//);
  assert.match(runbook, /390×844/);
  assert.match(runbook, /rejected review cannot export/);
  assert.match(runbook, /one synthetic report export only/);
  assert.match(runbook, /zero requests to API routes/);
});

test('deployment requires independent sign-off and explicit owner authorization', () => {
  assert.match(runbook, /two independent authorized reviewers/);
  assert.match(runbook, /keys whose fingerprints were pinned/);
  assert.match(runbook, /explicit owner authorization naming the exact artifact and destination/);
  assert.match(runbook, /Never commit private signing keys/);
});
