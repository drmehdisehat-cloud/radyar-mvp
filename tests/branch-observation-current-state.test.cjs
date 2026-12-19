'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const observation = JSON.parse(fs.readFileSync(
  path.join(__dirname, '../docs/branch-observation-20261202T083818Z.json'), 'utf8'
));

test('branch observation is bound to the exact observed experimental head and successful CI', () => {
  assert.equal(observation.schema, 'dadyar-branch-observation-v1');
  assert.equal(observation.repository.branch, 'dadyar/ai-chat-private-20261101');
  assert.match(observation.repository.branch_head_sha, /^[a-f0-9]{40}$/);
  assert.equal(observation.ci.stage0_push.head_sha, observation.repository.branch_head_sha);
  assert.equal(observation.ci.stage0_push.conclusion, 'success');
  assert.deepEqual(observation.ci.stage0_push.contract_tests, { passed: 1691, failed: 0, skipped: 0 });
  assert.deepEqual(observation.ci.stage0_push.browser_tests, { passed: 21, failed: 0, skipped: 0 });
});

test('artifact record is exact, independently read back, and remains non-deploying', () => {
  const artifact = observation.artifact;
  assert.equal(artifact.independently_downloaded_and_verified, true);
  assert.deepEqual(artifact.archive_entries_exact, ['INTEGRITY.json', 'index.html']);
  assert.match(artifact.zip_sha256, /^[a-f0-9]{64}$/);
  assert.equal(artifact.manifest.target_subpath, '/dadyar-preview/');
  assert.equal(artifact.manifest.topic_hint_count, 27);
  assert.equal(artifact.manifest.api_enabled, false);
  assert.equal(artifact.manifest.public_ai_enabled, false);
  assert.equal(artifact.manifest.backup_restore_verified, false);
  assert.equal(artifact.manifest.destination_verified, false);
  assert.equal(artifact.manifest.deployment_authorized, false);
});

test('repository posture and missing owner-controlled evidence remain explicit blockers', () => {
  assert.equal(observation.repository.visibility, 'public');
  assert.equal(observation.repository.branch_protected, false);
  assert.deepEqual(observation.repository.posture_blockers, [
    'repository_must_be_private',
    'release_branch_protection_disabled'
  ]);
  assert.equal(observation.external_access.cpanel_session_available, false);
  assert.equal(observation.external_access.ssh_sftp_sandbox_access_available, false);
  assert.equal(observation.external_access.restore_proof, false);
  assert.equal(observation.release_readiness.status, 'NOT_READY');
  assert.equal(observation.release_readiness.unchecked_gates, 10);
  assert.equal(observation.release_readiness.deployment_authorized, false);
});

test('historical correction and open review PRs are tied to recorded evidence', () => {
  assert.equal(observation.ci.historical_baseline.commit_sha, '4d4f7530c47f438a1d89e18afef246cec026391f');
  assert.equal(observation.ci.historical_baseline.head_sha, observation.ci.historical_baseline.commit_sha);
  assert.equal(observation.ci.historical_baseline.run_id, 42206234440);
  assert.equal(observation.ci.historical_baseline.conclusion, 'success');
  assert.deepEqual(observation.pull_requests.map(pr => pr.number), [8, 16, 17]);
  assert.ok(observation.pull_requests.every(pr => pr.state === 'open' && pr.draft && pr.review_count === 0));
});
