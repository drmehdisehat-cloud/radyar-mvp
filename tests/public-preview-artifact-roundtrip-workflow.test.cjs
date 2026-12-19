'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const workflow = fs.readFileSync(
  path.join(__dirname, '../.github/workflows/public-preview-review-artifact.yml'),
  'utf8'
);

test('public artifact upload exposes its exact artifact ID to a dependent roundtrip job', () => {
  assert.match(workflow, /outputs:\s*\n\s+artifact-id: \$\{\{ steps\.upload-public-preview\.outputs\.artifact-id \}\}/);
  assert.match(workflow, /id: upload-public-preview/);
  const roundtrip = workflow.slice(workflow.indexOf('  roundtrip-verify:'));
  assert.ok(roundtrip.length > 0, 'roundtrip verification job is required');
  assert.match(roundtrip, /needs: build-public-preview/);
  assert.match(roundtrip, /artifact-ids: \$\{\{ needs\.build-public-preview\.outputs\.artifact-id \}\}/);
  assert.match(roundtrip, /actions\/download-artifact@9000827ccba6bdab643e8b6fd33ac0654aef8333/);
});

test('roundtrip validates the extracted directory synchronously before ZIP verification', () => {
  const roundtrip = workflow.slice(workflow.indexOf('  roundtrip-verify:'));
  const inspect = roundtrip.indexOf('node scripts/verify-public-preview-roundtrip.cjs "$PAYLOAD_DIR"');
  const zip = roundtrip.indexOf('zip -q -X "$archive" index.html INTEGRITY.json');
  const verify = roundtrip.indexOf('node scripts/verify-public-preview-artifact.cjs "$archive" "$EXPECTED_COMMIT"');
  assert.ok(inspect >= 0 && zip > inspect && verify > zip);
  assert.doesNotMatch(roundtrip, /\(async\s*\(\)\s*=>/);
});

test('roundtrip downloads only the current run artifact and has no deploy or write permission', () => {
  const roundtrip = workflow.slice(workflow.indexOf('  roundtrip-verify:'));
  assert.match(roundtrip, /github-token: \$\{\{ github\.token \}\}/);
  assert.match(roundtrip, /repository: \$\{\{ github\.repository \}\}/);
  assert.match(roundtrip, /run-id: \$\{\{ github\.run_id \}\}/);
  assert.doesNotMatch(roundtrip, /\b(?:scp|sftp|rsync|ssh|ftp|deploy|public_html)\b/i);
  assert.match(workflow, /^permissions:\s*\n  contents: read\s*\n  checks: read\s*\n  actions: read$/m);
  assert.doesNotMatch(workflow, /^\s*(?:contents|checks|actions|deployments|id-token): write$/m);
});
