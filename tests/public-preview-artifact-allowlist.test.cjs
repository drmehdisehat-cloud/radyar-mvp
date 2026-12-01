'use strict';
// Public preview artifacts are downloadable from this public repository.
// Keep the uploaded surface to the two reviewed public files only.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const workflowPath = path.join(root, '.github/workflows/public-preview-review-artifact.yml');
const workflow = fs.readFileSync(workflowPath, 'utf8');

function namedStep(name) {
  const marker = '- name: ' + name;
  const start = workflow.indexOf(marker);
  assert.notEqual(start, -1, 'missing workflow step: ' + name);
  const next = workflow.indexOf('\\n      - name:', start + marker.length);
  return workflow.slice(start, next === -1 ? workflow.length : next);
}

test('public preview upload is an exact two-file allowlist, never the private handoff directory', () => {
  const step = namedStep('Upload only public HTML and integrity manifest for review (not deployment)');
  const lines = step.split('\\n');
  const pathIndex = lines.findIndex(line => /^\\s*path:\\s*\\|\\s*$/.test(line));
  assert.notEqual(pathIndex, -1, 'artifact upload must declare a literal multiline path allowlist');
  const pathIndent = lines[pathIndex].match(/^[ \\t]*/)[0].length;
  const paths = [];
  for (let i = pathIndex + 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    const indent = line.match(/^[ \\t]*/)[0].length;
    if (indent <= pathIndent) break;
    paths.push(line.trim());
  }
  assert.deepEqual(paths, [
    '${{ runner.temp }}/dadyar-preview-handoff/public/index.html',
    '${{ runner.temp }}/dadyar-preview-handoff/public/INTEGRITY.json'
  ]);
  assert.ok(paths.every(value => !/handoff\\//.test(value.replace('/public/', '/'))),
    'operator-only handoff files must never be uploaded');
  assert.match(step, /^\\s*uses:\\s*[^@\\s]+@[a-f0-9]{40}(?:\\s|$)/m,
    'upload action must be pinned to an immutable commit');
  assert.match(step, /if-no-files-found:\\s*error/);
  assert.match(step, /retention-days:\\s*7/);
  assert.match(step, /name:\\s*dadyar-public-preview-review-\\$\\{\\{\\s*github\\.sha\\s*\\}\\}/);
});

test('public artifact is built only after contract, browser, integrity and local-subpath checks', () => {
  const orderedSteps = [
    'Run every committed contract test before artifact creation',
    'Run real Chromium and mobile browser gates before artifact creation',
    'Build isolated preview handoff (not deployment)',
    'Create public integrity manifest (not deployment)',
    'Serve built public payload on exact local HTTP subpath (not deployment)',
    'Verify exact public ZIP before upload (not deployment)',
    'Upload only public HTML and integrity manifest for review (not deployment)'
  ];
  const positions = orderedSteps.map(name => workflow.indexOf('- name: ' + name));
  assert.ok(positions.every(position => position >= 0), 'all release-review steps must exist');
  assert.deepEqual([...positions].sort((a, b) => a - b), positions,
    'artifact upload must remain after all required checks');
});

test('artifact round-trip re-downloads by exact artifact ID and verifies the two-file payload', () => {
  const start = workflow.indexOf('\\n  roundtrip-verify:');
  assert.notEqual(start, -1, 'round-trip job must exist');
  const roundtrip = workflow.slice(start);
  assert.match(roundtrip, /if:\\s*github\\.event_name == 'push'/);
  assert.match(roundtrip, /needs:\\s*build-public-preview/);
  assert.match(roundtrip, /artifact-ids:\\s*\\$\\{\\{\\s*needs\\.build-public-preview\\.outputs\\.artifact-id\\s*\\}\\}/);
  assert.match(roundtrip, /verify-public-preview-roundtrip\\.cjs/);
  assert.match(roundtrip, /verify-public-preview-artifact\\.cjs/);
  assert.match(roundtrip, /EXPECTED_COMMIT:\\s*\\$\\{\\{\\s*github\\.sha\\s*\\}\\}/);
});

test('public artifact workflow remains read-only and has no host deployment or secret injection', () => {
  assert.match(workflow, /^permissions:\\s*\\n\\s*contents:\\s*read\\s*\\n\\s*checks:\\s*read\\s*\\n\\s*actions:\\s*read/m);
  assert.doesNotMatch(workflow, /^\\s*(?:contents|checks|actions|id-token|packages):\\s*write\\s*$/m);
  assert.doesNotMatch(workflow, /\\$\\{\\{\\s*secrets\\./);
  assert.doesNotMatch(workflow, /^\\s*(?:deploy|environment|workflow_dispatch):/m);
  assert.doesNotMatch(workflow, /(?:\\brsync\\b|\\bscp\\b|\\bssh\\s+|mehdisehat\\.ir)/i);
});
