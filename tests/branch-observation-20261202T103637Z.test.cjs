'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// Immutable evidence snapshot. It records the state observed before this
// snapshot-only commit; it is not a live status probe or deployment approval.
const observation = JSON.parse(fs.readFileSync(
  path.join(__dirname, '../docs/branch-observation-20261202T103637Z.json'), 'utf8'
));
const SHA1 = /^[a-f0-9]{40}$/i;
const SHA256 = /^[a-f0-9]{64}$/i;

test('snapshot pins the exact branch head and main comparison', () => {
  assert.equal(observation.schema, 'dadyar-branch-observation-v3');
  assert.equal(observation.repository.experimental_branch, 'dadyar/ai-chat-private-20261101');
  assert.match(observation.repository.head_sha, SHA1);
  assert.equal(observation.repository.main_sha, 'd3f02e3b0d4cd3f5d40aabc63bd5d3d93d792318');
  assert.equal(observation.repository.ahead_by, 2064);
  assert.equal(observation.repository.behind_by, 0);
  assert.equal(observation.head_commit.sha, observation.repository.head_sha);
});

test('exact-head CI and browser results are bound to the same SHA', () => {
  const ci = observation.ci.stage0_push;
  assert.equal(ci.head_sha, observation.repository.head_sha);
  assert.equal(ci.conclusion, 'success');
  assert.equal(ci.required_job, 'verify-existing-frontend');
  assert.equal(ci.required_job_conclusion, 'success');
  assert.deepEqual(ci.contract_tests, { passed: 1704, failed: 0, skipped: 0 });
  assert.deepEqual(ci.browser_mobile_tests, { passed: 21, failed: 0, skipped: 0 });
  assert.ok(observation.ci.pull_request_runs.length === 3);
  assert.ok(observation.ci.pull_request_runs.every(run =>
    run.conclusion === 'success' && run.head_sha === observation.repository.head_sha
  ));
});

test('current public artifact is tied to exact commit, digest, allowlist and successful round-trip', () => {
  const artifact = observation.ci.public_preview_artifact;
  assert.equal(artifact.head_sha, observation.repository.head_sha);
  assert.equal(artifact.roundtrip_job_conclusion, 'success');
  assert.match(artifact.github_artifact_sha256, SHA256);
  assert.match(artifact.html_sha256, SHA256);
  assert.match(artifact.html_git_blob_sha1, SHA1);
  assert.match(artifact.manifest_sha256, SHA256);
  assert.deepEqual(artifact.archive_entries_exact, ['INTEGRITY.json', 'index.html']);
  assert.equal(observation.artifact_manifest.source_commit, observation.repository.head_sha);
  assert.equal(observation.artifact_manifest.target_subpath, '/dadyar-preview/');
});

test('historical cheque correction remains tied to its successful exact-head workflow', () => {
  const baseline = observation.ci.historical_baseline;
  assert.equal(baseline.commit_sha, '4d4f7530c47f438a1d89e18afef246cec026391f');
  assert.equal(baseline.head_sha, baseline.commit_sha);
  assert.equal(baseline.run_id, 42206234440);
  assert.equal(baseline.conclusion, 'success');
  assert.deepEqual(baseline.contract_tests, { passed: 432, failed: 0, skipped: 0 });
  assert.deepEqual(baseline.browser_tests, { passed: 3, failed: 0, skipped: 0 });
});

test('open review PRs and repository posture remain explicit blockers', () => {
  assert.deepEqual(observation.pull_requests.map(pr => pr.number), [8, 16, 17]);
  assert.ok(observation.pull_requests.every(pr =>
    pr.state === 'open' && pr.draft === true &&
    pr.head_sha === observation.repository.head_sha && pr.submitted_reviews === 0
  ));
  assert.equal(observation.repository.visibility, 'public');
  assert.equal(observation.repository.branch_protected, false);
  assert.deepEqual(observation.repository.posture_blockers, [
    'repository_must_be_private',
    'release_branch_protection_disabled'
  ]);
});

test('hosting and restore metadata cannot authorize deployment', () => {
  assert.equal(observation.external_hosting.cpanel_session_available, false);
  assert.equal(observation.external_hosting.ssh_sftp_sandbox_access_available, false);
  assert.equal(observation.external_hosting.restore_proof, false);
  assert.equal(observation.external_hosting.backup_size_independently_revalidated_this_run, false);
  assert.equal(observation.artifact_manifest.api_enabled, false);
  assert.equal(observation.artifact_manifest.public_ai_enabled, false);
  assert.equal(observation.artifact_manifest.reviewer_authentication, 'not-configured');
  assert.equal(observation.artifact_manifest.backup_restore_verified, false);
  assert.equal(observation.artifact_manifest.destination_verified, false);
  assert.equal(observation.artifact_manifest.deployment_authorized, false);
  assert.equal(observation.release_readiness.status, 'NOT_READY');
  assert.equal(observation.release_readiness.deployment_authorized, false);
});
