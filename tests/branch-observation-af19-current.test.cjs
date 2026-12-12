'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// This is an immutable, dated evidence snapshot, not a live GitHub or hosting probe.
const observation = JSON.parse(fs.readFileSync(
  path.join(__dirname, '../docs/branch-observation-20261202T093620Z.json'), 'utf8'
));

test('snapshot binds the exact experimental head to successful push and PR CI', () => {
  const head = 'af19f18d3741ebed436cee9480c417c63f9df861';
  assert.equal(observation.schema, 'dadyar-branch-observation-v2');
  assert.equal(observation.repository.experimental_branch, 'dadyar/ai-chat-private-20261101');
  assert.equal(observation.repository.head_sha, head);
  assert.equal(observation.repository.main_sha, 'd3f02e3b0d4cd3f5d40aabc63bd5d3d93d792318');
  assert.equal(observation.repository.ahead_by, 2061);
  assert.equal(observation.repository.behind_by, 0);
  assert.equal(observation.ci.push.head_sha, head);
  assert.equal(observation.ci.push.conclusion, 'success');
  assert.deepEqual(observation.ci.push.contract_tests, { passed: 1695, failed: 0, skipped: 0 });
  assert.deepEqual(observation.ci.push.browser_mobile_tests, { passed: 21, failed: 0, skipped: 0 });
  assert.ok(observation.ci.pull_request_runs.every(run =>
    run.conclusion === 'success' && run.associated_head_sha === head
  ));
});

test('artifact snapshot pins the downloaded ZIP and exact two-file payload', () => {
  const artifact = observation.ci.artifact_roundtrip;
  assert.equal(artifact.conclusion, 'success');
  assert.equal(artifact.head_sha, observation.repository.head_sha);
  assert.equal(artifact.artifact_id, 15583984483);
  assert.equal(artifact.downloaded_and_hashed_in_current_run, true);
  assert.deepEqual(artifact.archive_entries_exact, ['index.html', 'INTEGRITY.json']);
  assert.match(artifact.zip_sha256, /^[a-f0-9]{64}$/);
  assert.equal(artifact.files.find(file => file.path === 'index.html').sha256,
    '17285f201de117922cf3e9e604060a59a820853c1a13865e54413d2d33684a8a');
});

test('review PRs remain open and unreviewed, and the historical baseline is exact', () => {
  assert.deepEqual(observation.pull_requests.map(pr => pr.number), [8, 16, 17]);
  assert.ok(observation.pull_requests.every(pr =>
    pr.state === 'open' && pr.draft === true &&
    pr.head_sha === observation.repository.head_sha && pr.submitted_reviews === 0
  ));
  assert.equal(observation.ci.historical_baseline.commit_sha,
    '4d4f7530c47f438a1d89e18afef246cec026391f');
  assert.equal(observation.ci.historical_baseline.head_sha,
    observation.ci.historical_baseline.commit_sha);
  assert.equal(observation.ci.historical_baseline.run_id, 42206234440);
  assert.equal(observation.ci.historical_baseline.conclusion, 'success');
});

test('artifact and hosting evidence never authorize a production release', () => {
  const manifest = observation.artifact_manifest;
  assert.equal(manifest.target_subpath, '/dadyar-preview/');
  assert.equal(manifest.topic_hint_count, 27);
  assert.equal(manifest.api_enabled, false);
  assert.equal(manifest.public_ai_enabled, false);
  assert.equal(manifest.reviewer_authentication, 'not-configured');
  assert.equal(manifest.backup_restore_verified, false);
  assert.equal(manifest.destination_verified, false);
  assert.equal(manifest.deployment_authorized, false);
  assert.equal(observation.external_hosting.restore_proof, false);
  assert.equal(observation.external_hosting.backup_size_independently_revalidated_this_run, false);
  assert.equal(observation.release_readiness.status, 'NOT_READY');
});

test('repository security posture remains an explicit owner-controlled blocker', () => {
  assert.equal(observation.repository.visibility, 'public');
  assert.equal(observation.repository.branch_protected, false);
  assert.deepEqual(observation.repository.posture_blockers, [
    'repository_must_be_private',
    'release_branch_protection_disabled'
  ]);
});
