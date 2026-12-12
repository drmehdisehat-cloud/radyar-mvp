'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const workflowPath = path.join(
  __dirname,
  '../.github/workflows/public-preview-review-artifact.yml'
);
const workflow = fs.readFileSync(workflowPath, 'utf8');

test('public preview workflow is review-only and cannot deploy', () => {
  assert.match(workflow, /name:\s*Dadyar public-only preview review artifact/i);
  assert.match(workflow, /on:\s*\n\s+push:/);
  // YAML step labels are descriptive metadata, not executable commands.
  // Exclude both top-level and list-item names, plus full-line comments.
  const executableWorkflow = workflow.split(/\r?\n/)
    .filter(line => !/^\s*#/.test(line) && !/^\s*(?:-\s*)?name:\s/.test(line))
    .join('\n');
  assert.doesNotMatch(executableWorkflow, /\bdeploy(?:ment)?\b|rsync|scp\s|ftp-action|ssh-action/i,
    'review artifact workflow must not contain deployment mechanisms');
});

test('workflow permissions remain read-only', () => {
  assert.match(workflow, /permissions:\s*\n\s+contents:\s*read\s*\n\s+checks:\s*read\s*\n\s+actions:\s*read/);
  assert.doesNotMatch(workflow, /(?:contents|checks|actions):\s*write/);
});

test('artifact allowlist contains only the public preview and integrity manifest', () => {
  const upload = workflow.match(/uses:\s*actions\/upload-artifact@[\w]+[\s\S]*?with:\s*\n([\s\S]*?)(?=\n\s{6}\w|\n\s{4}\w|$)/);
  assert.ok(upload, 'public artifact upload step must exist');
  const block = upload[1];
  assert.match(block, /public\/index\.html/);
  assert.match(block, /public\/INTEGRITY\.json/);
  assert.doesNotMatch(block, /handoff\/(?!public\/)|\.env|secrets|private|handoff\/operator/i,
    'private/operator material must not enter the public artifact');
  assert.match(block, /if-no-files-found:\s*error/);
});

test('checkout does not persist credentials and artifact is bound to the triggering SHA', () => {
  assert.match(workflow, /persist-credentials:\s*false/);
  assert.match(workflow, /name:\s*dadyar-public-preview-review-\$\{\{\s*github\.sha\s*\}\}/);
  assert.match(workflow, /EXPECTED_COMMIT:\s*\$\{\{\s*github\.sha\s*\}\}/);
  assert.match(workflow, /verify-public-preview-artifact\.cjs[^\n]*\$EXPECTED_COMMIT/);
});
