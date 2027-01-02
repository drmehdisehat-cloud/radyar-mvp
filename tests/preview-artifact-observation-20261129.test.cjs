'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const observation = JSON.parse(fs.readFileSync(
  path.join(__dirname, '../docs/public-preview-artifact-review-15305875362-20261129.json'),
  'utf8'
));

test('preview artifact observation is pinned to the exact reviewed source and run', () => {
  assert.equal(observation.schema, 'dadyar-preview-artifact-observation-v1');
  assert.equal(observation.source.branch, 'dadyar/ai-chat-private-20261101');
  assert.match(observation.source.commit, /^[a-f0-9]{40}$/);
  assert.equal(observation.source.commit, '2ddded6e8d464a1ca8b55c4b4df1a84c1122f8b4');
  assert.equal(observation.artifact.id, 15305875362);
  assert.match(observation.artifact.sha256, /^[a-f0-9]{64}$/);
  assert.equal(observation.artifact.downloadedByExactId, true);
  assert.equal(observation.artifact.roundTrip.jobConclusion, 'success');
  assert.equal(observation.artifact.roundTrip.manifestSourceCommitMatches, true);
  assert.equal(observation.artifact.roundTrip.manifestTargetSubpath, '/dadyar-preview/');
  assert.deepEqual(observation.artifact.exactFiles, ['index.html', 'INTEGRITY.json']);
});

test('recorded CI and mobile gates are complete with no failed or skipped tests', () => {
  assert.equal(observation.ci.pushVerificationRun.conclusion, 'success');
  assert.equal(observation.ci.previewArtifactRun.conclusion, 'success');
  assert.equal(observation.ci.pushVerificationRun.contractTestsPassed, 1594);
  assert.equal(observation.ci.pushVerificationRun.browserAndMobileTestsPassed, 19);
  assert.equal(observation.ci.pushVerificationRun.failed, 0);
  assert.equal(observation.ci.pushVerificationRun.skipped, 0);
  assert.equal(observation.previewTests.syntheticCheque, true);
  assert.equal(observation.previewTests.mobileChromiumDeviceEmulation, true);
  assert.equal(observation.previewTests.rejectedLocalReviewBlocksExport, true);
  assert.equal(observation.previewTests.approvedLocalReviewEnablesSingleUseExport, true);
  assert.equal(observation.previewTests.reportMarksReviewerIdentityUnauthenticated, true);
  assert.equal(observation.previewTests.zeroRemoteRequests, true);
  assert.equal(observation.previewTests.zeroApiRequests, true);
  assert.equal(observation.previewTests.internalTopicHintCount, 27);
});

test('local artifact HTTP verification is never represented as live deployment', () => {
  assert.equal(observation.localArtifactHttpProbe.verified, true);
  assert.equal(observation.localArtifactHttpProbe.method, 'loopback-only-http');
  assert.equal(observation.localArtifactHttpProbe.productionHostContacted, false);
  assert.equal(observation.localArtifactHttpProbe.deploymentPerformed, false);
  assert.equal(observation.liveSiteProbe.status, 'not-verified');
});

test('backup, destination, reviewer identity, legal source and release remain fail-closed', () => {
  assert.equal(observation.backup.reportedSizeMiB, 140.38);
  assert.equal(observation.backup.actualArchiveBytesVerified, false);
  assert.equal(observation.backup.independentRestore, 'not-performed');
  assert.equal(observation.backup.restoreEvidenceReceived, false);
  assert.equal(observation.releaseGates.reviewerAuthentication, 'not-configured');
  assert.equal(observation.releaseGates.backupRestoreVerified, false);
  assert.equal(observation.releaseGates.destinationVerified, false);
  assert.equal(observation.releaseGates.deploymentAuthorized, false);
  assert.equal(observation.releaseGates.apiEnabled, false);
  assert.equal(observation.releaseGates.publicAiEnabled, false);
  assert.equal(observation.legalSourceRegister.records, 6);
  assert.equal(observation.legalSourceRegister.primarySourceVerified, 0);
  assert.equal(observation.legalSourceRegister.humanReviewVerified, 0);
  assert.equal(observation.legalSourceRegister.useInLegalAnswers, 0);
});
