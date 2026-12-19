'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const record = JSON.parse(fs.readFileSync(
  path.join(__dirname, '../docs/branch-observation-20261202T163833Z.json'),
  'utf8'
));

test('branch observation pins the exact current branch head and main comparison', () => {
  assert.equal(record.branch, 'dadyar/ai-chat-private-20261101');
  assert.equal(record.head.sha, 'fc4c0f43bdc9190dbb5860f62dbfaa21a2507832');
  assert.equal(record.comparison.baseSha, 'd3f02e3b0d4cd3f5d40aabc63bd5d3d93d792318');
  assert.equal(record.comparison.aheadBy, 2081);
  assert.equal(record.comparison.behindBy, 0);
});

test('historical cheque acknowledgement fix remains tied to its successful push run', () => {
  assert.equal(record.historicalAnchor.commit, '4d4f7530c47f438a1d89e18afef246cec026391f');
  assert.equal(record.historicalAnchor.workflowRun, 42206234440);
  assert.equal(record.historicalAnchor.conclusion, 'success');
  assert.equal(record.historicalAnchor.headSha, record.historicalAnchor.commit);
});

test('exact-head push CI records the contract and browser totals without failures or skips', () => {
  const ci = record.ci.push;
  assert.equal(ci.headSha, record.head.sha);
  assert.equal(ci.conclusion, 'success');
  assert.deepEqual(ci.contractTests, { total: 1730, passed: 1730, failed: 0, skipped: 0 });
  assert.deepEqual(ci.browserTests, { total: 21, passed: 21, failed: 0, skipped: 0 });
  assert.equal(ci.jobs.verifyExistingFrontend, 'success');
  assert.equal(ci.jobs.auditReleasePostureAfterCi, 'success');
});

test('public preview artifact upload and exact-ID roundtrip are recorded separately from PR CI', () => {
  const artifact = record.ci.publicPreviewArtifact;
  assert.equal(artifact.headSha, record.head.sha);
  assert.equal(artifact.conclusion, 'success');
  assert.equal(artifact.artifactId, 15624579391);
  assert.equal(artifact.sizeBytes, 19910);
  assert.equal(artifact.uploadedSha256, artifact.downloadedSha256);
  assert.equal(artifact.roundtripConclusion, 'success');
  assert.deepEqual(artifact.files, ['index.html', 'INTEGRITY.json']);
  assert.equal(artifact.purpose, 'review-only');
  assert.equal(artifact.deploymentPerformed, false);
  assert.equal(record.ci.pullRequestEvent.artifactUploadStep, 'skipped');
  assert.equal(record.evidenceBoundary.pushCiAndArtifactWorkflowAreSeparate, true);
});

test('draft PRs have no submitted reviews in this observation', () => {
  assert.deepEqual(record.pullRequests, [
    { number: 8, state: 'open', draft: true, reviews: 0 },
    { number: 16, state: 'open', draft: true, reviews: 0 },
    { number: 17, state: 'open', draft: true, reviews: 0 }
  ]);
});

test('release remains fail-closed until independent restore, destination and identity evidence exist', () => {
  assert.equal(record.repositoryPosture.visibility, 'public');
  assert.equal(record.ci.push.releaseAudit.status, 'NOT_READY');
  assert.equal(record.ci.push.releaseAudit.sourceCoverage, '0/6');
  assert.equal(record.ci.push.releaseAudit.humanReviewCoverage, '0/6');
  assert.equal(record.ci.push.releaseAudit.uncheckedGates, 10);
  for (const key of [
    'backupRestoreVerified',
    'destinationVerified',
    'authenticatedReviewerVerified',
    'liveHttpsPreviewVerified',
    'deploymentAuthorized',
    'publicApiEnabled',
    'publicAiChatEnabled'
  ]) assert.equal(record.releaseGates[key], false, key + ' must remain false');
  assert.equal(record.evidenceBoundary.artifactRoundtripProvesArtifactIntegrityOnly, true);
  assert.equal(record.evidenceBoundary.artifactDoesNotProveHostingRestoreOrLiveDeployment, true);
  assert.equal(record.evidenceBoundary.localPreviewReviewIsNotAuthenticatedIdentity, true);
});

test('observation contains no credential-shaped values or client records', () => {
  const serialized = JSON.stringify(record);
  assert.doesNotMatch(serialized, /sk-proj-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{20,}|Bearer\s+[A-Za-z0-9._-]{16,}/i);
  assert.doesNotMatch(serialized, /(?:nationalId|clientName|caseNumber|phoneNumber)\s*:/i);
});
