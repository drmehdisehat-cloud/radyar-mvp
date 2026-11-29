'use strict';
// Regression contract: PR artifacts must identify the reviewed head, not GitHub's synthetic merge commit.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const workflow = fs.readFileSync(path.join(root, '.github/workflows/ci.yml'), 'utf8');
const builder = fs.readFileSync(path.join(root, 'scripts/build-offline-preview-package.cjs'), 'utf8');

test('public preview artifact pins PR source SHA separately from workflow merge SHA', () => {
  assert.match(workflow, /DADYAR_PREVIEW_SOURCE_SHA: \$\{\{ github\.event\.pull_request\.head\.sha \|\| github\.sha \}\}/);
  assert.match(workflow, /DADYAR_PREVIEW_WORKFLOW_SHA: \$\{\{ github\.sha \}\}/);
  assert.match(workflow, /name: dadyar-public-preview-\$\{\{ github\.event\.pull_request\.head\.sha \|\| github\.sha \}\}/);
  assert.match(builder, /const commit = options\.commit \|\| process\.env\.DADYAR_PREVIEW_SOURCE_SHA \|\| process\.env\.GITHUB_SHA/);
  assert.match(builder, /const workflowCommit = options\.workflowCommit \|\| process\.env\.DADYAR_PREVIEW_WORKFLOW_SHA \|\| process\.env\.GITHUB_SHA \|\| commit/);
  assert.match(builder, /source_commit: commit/);
  assert.match(builder, /workflow_commit: workflowCommit/);
  assert.match(builder, /source_branch: branch/);
});



test('public candidate branch can upload only the two audited public payload files', () => {
  const candidate = 'dadyar/public-preview-artifact-gate-20261130';
  assert.ok(workflow.includes(candidate), 'candidate branch must be explicitly listed');
  assert.match(builder, /APPROVED_PREVIEW_BRANCHES/);
  assert.ok(builder.includes(candidate), 'builder must allow the exact candidate branch');
  const buildStart = workflow.indexOf('- name: Build offline preview handoff package (not deployment)');
  const manifestStart = workflow.indexOf('- name: Create public preview integrity manifest (not deployment)');
  const uploadStart = workflow.indexOf('- name: Create public-only preview payload artifact');
  const auditStart = workflow.indexOf('# Observe repository posture');
  assert.ok(buildStart >= 0 && manifestStart > buildStart && uploadStart > manifestStart && auditStart > uploadStart);
  const buildBlock = workflow.slice(buildStart, manifestStart);
  const uploadBlock = workflow.slice(uploadStart, auditStart);
  assert.ok(buildBlock.includes(candidate), 'candidate PR head must be eligible for package build');
  assert.ok(buildBlock.includes('DADYAR_PREVIEW_BRANCH: ${{ github.event.pull_request.head.ref || github.ref_name }}'));
  assert.ok(uploadBlock.includes(candidate), 'candidate PR head must be eligible for upload');
  assert.doesNotMatch(uploadBlock, /github\.event\.repository\.private\s*==\s*true/);
  assert.match(uploadBlock, /public\/index\.html/);
  assert.match(uploadBlock, /public\/INTEGRITY\.json/);
  assert.doesNotMatch(uploadBlock, /handoff\//);
});

test('handoff metadata cannot claim authenticated review, restored backup or an approved destination', () => {
  assert.match(builder, /reviewer_authentication: 'not-configured'/);
  assert.match(builder, /reviewer_record_type: 'local-self-attestation-only'/);
  assert.match(builder, /backup_restore_verified: false/);
  assert.match(builder, /destination_verified: false/);
  assert.match(builder, /deployment_authorized: false/);
  assert.match(builder, /public_ai_enabled: false/);
});

test('preview artifact remains a non-deploying, read-only handoff', () => {
  assert.match(workflow, /permissions:\n  contents: read/);
  assert.doesNotMatch(workflow, /deployments:\s*write|contents:\s*write/);
  assert.match(builder, /release_authorized: false/);
  assert.match(builder, /api_enabled: false/);
  assert.match(builder, /deployment_authorized: false/);
});
