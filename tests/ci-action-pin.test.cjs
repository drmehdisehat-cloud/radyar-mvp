'use strict';
// Synthetic repository-policy regression. This does not certify GitHub's
// runners or third-party action code, but prevents floating action tags.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const workflow = fs.readFileSync(path.join(__dirname, '../.github/workflows/ci.yml'), 'utf8');

test('experimental CI actions are pinned to reviewed immutable commit IDs', () => {
  const references = [...workflow.matchAll(/^\s*- uses:\s*([^\s#]+)(?:\s*#.*)?$/gm)].map(m => m[1]);
  assert.equal(references.length, 4, 'both jobs must use only the reviewed immutable actions');
  assert.deepEqual(references, [
    'actions/checkout@f548e57e544e1ff5a4c46bf1e1b8685f8e4a348a',
    'actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1',
    'actions/checkout@f548e57e544e1ff5a4c46bf1e1b8685f8e4a348a',
    'actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1'
  ]);
  for (const ref of references) {
    assert.match(ref, /^[\w-]+\/[\w-]+@[0-9a-f]{40}$/);
  }
  assert.match(workflow, /persist-credentials:\s*false/);
  assert.match(workflow, /package-manager-cache:\s*false/);
  assert.match(workflow, /node-version:\s*'22'/);
  assert.match(workflow, /permissions:\s*\n\s*contents:\s*read\s*\n\s*checks:\s*read/);
  assert.match(workflow, /- dadyar\/mvp-sync-028/);
  assert.doesNotMatch(workflow, /^\s*(?:deploy|secrets|environment):/mi);
});


const publicArtifactWorkflow = fs.readFileSync(
  path.join(__dirname, '../.github/workflows/public-preview-review-artifact.yml'), 'utf8'
);

test('public review artifact workflow pins every third-party action to immutable commit IDs', () => {
  const references = [...publicArtifactWorkflow.matchAll(/^\\s*- uses:\\s*([^\\s#]+)(?:\\s*#.*)?$/gm)]
    .map(match => match[1]);
  assert.deepEqual(references, [
    'actions/checkout@f548e57e544e1ff5a4c46bf1e1b8685f8e4a348a',
    'actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1',
    'actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9',
    'actions/checkout@f548e57e544e1ff5a4c46bf1e1b8685f8e4a348a',
    'actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1',
    'actions/download-artifact@9000827ccba6bdab643e8b6fd33ac0654aef8333'
  ]);
  for (const reference of references) {
    assert.match(reference, /^[\\w-]+\\/[\\w-]+@[0-9a-f]{40}$/);
  }
  assert.match(publicArtifactWorkflow, /persist-credentials:\\s*false/);
  assert.match(publicArtifactWorkflow, /Upload only public HTML and integrity manifest for review/);
  assert.match(publicArtifactWorkflow, /Download uploaded artifact by exact ID after upload completes/);
  assert.doesNotMatch(publicArtifactWorkflow, /\\b(?:scp|sftp|rsync|ssh|ftp|wrangler|netlify deploy|vercel deploy)\\b/i);
});
