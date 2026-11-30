'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const workflow = fs.readFileSync(path.join(__dirname, '../.github/workflows/ci.yml'), 'utf8');
const readme = fs.readFileSync(path.join(__dirname, '../README.md'), 'utf8');
const lines = workflow.split(/\r?\n/);
const fence = String.fromCharCode(96);

function branchesFor(event) {
  const eventLine = lines.indexOf('  ' + event + ':');
  assert.notEqual(eventLine, -1, 'event missing: ' + event);
  assert.equal(lines[eventLine + 1], '    branches:', 'branch allow-list missing for ' + event);
  const branches = [];
  for (let i = eventLine + 2; i < lines.length; i++) {
    const match = /^      - (.+)$/.exec(lines[i]);
    if (!match) break;
    branches.push(match[1].trim());
  }
  return branches;
}

test('experimental CI push and pull-request scopes are explicit and documented', () => {
  const pushBranches = branchesFor('push');
  const pullRequestBranches = branchesFor('pull_request');

  assert.deepEqual(pushBranches, [
    'dadyar/mvp-sync-028',
    'dadyar/preview-auth-policy-20261030',
    'dadyar/ai-chat-private-20261101',
    'dadyar/public-preview-artifact-gate-20261130'
  ]);
  assert.deepEqual(pullRequestBranches, [
    'main',
    'dadyar/ai-chat-private-20261101',
    'dadyar/mvp-sync-028',
    'dadyar/replay-ledger-ci-base-20261117',
    'dadyar/signed-gate-review-base-20261117',
    'dadyar/restore-probe-review-base-20261117',
    'dadyar/preview-package-layout-review-base-20261117'
  ]);

  for (const branch of pushBranches) {
    assert.ok(readme.includes(fence + branch + fence), 'README omits push branch ' + branch);
  }
  for (const branch of pullRequestBranches) {
    assert.ok(readme.includes(fence + branch + fence), 'README omits pull-request target ' + branch);
  }

  assert.ok(readme.includes('رویداد ' + fence + 'pull_request' + fence + ' فقط برای PRهایی فعال است'));
  assert.match(workflow, /^permissions:\s*\r?\n  contents: read\r?\n  checks: read/m);
  assert.match(workflow, /persist-credentials: false/);

  const jobsSection = workflow.split(/^jobs:\s*$/m)[1];
  assert.ok(jobsSection, 'jobs section missing');
  const jobNames = Array.from(jobsSection.matchAll(/^  ([a-zA-Z0-9_-]+):\s*$/gm), item => item[1]);
  assert.deepEqual(jobNames, ['verify-existing-frontend', 'audit-release-posture-after-ci'],
    'only the read-only post-CI posture observer may follow the required frontend check');
  const auditJob = jobsSection.slice(jobsSection.indexOf('  audit-release-posture-after-ci:'));
  assert.match(auditJob, /needs:\s*verify-existing-frontend/);
  assert.match(auditJob, /GITHUB_RUN_ID:\s*\$\{\{ github\.run_id \}\}/);
  assert.match(auditJob, /node scripts\/audit-github-repository-posture\.cjs/);
  assert.match(auditJob, /permissions:\s*\n\s+contents: read\n\s+checks: read\n\s+actions: read/);
  assert.doesNotMatch(auditJob, /\$\{\{\s*secrets\.|contents:\s*write|checks:\s*write|actions:\s*write|deployments:\s*write|environment:/i);

  const stepNames = Array.from(jobsSection.matchAll(/^      - name:\s*(.+)$/gm), item => item[1].trim());
  assert.ok(!stepNames.some(name => /^(?:deploy|publish|upload|release)\b/i.test(name)),
    'a deployment or publication step must not enter stage-0 CI');

  // Informational text such as "never deploy" is not itself a deployment action.
  const executableWorkflow = workflow
    .split(/\r?\n/)
    .filter(line => !line.trimStart().startsWith('#'))
    .join('\n');

  assert.doesNotMatch(executableWorkflow,
    /^\s+- uses:\s*[^\n]*(?:actions-gh-pages|deploy-pages|scp-action|ssh-action)\b/im,
    'a deployment action must not enter stage-0 CI');
  assert.doesNotMatch(executableWorkflow,
    /^\s{10,}(?:rsync|scp|sftp|ftp|ssh|npm\s+publish|wrangler\s+deploy|vercel\s+--prod|netlify\s+deploy|firebase\s+deploy|aws\s+s3\s+sync)\b/im,
    'a deployment command must not enter stage-0 CI');
  assert.doesNotMatch(executableWorkflow,
    /^\s{10,}curl\b[^\n]*(?:--upload-file|\s-T\s|--request\s+PUT)\b/im,
    'an HTTP upload command must not enter stage-0 CI');
});
