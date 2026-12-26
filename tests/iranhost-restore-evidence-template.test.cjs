// Fail-closed contract tests for the IranHost restore evidence template.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const templatePath = path.join(__dirname, '..', 'docs', 'iranhost-restore-evidence-template.json');
const evidence = JSON.parse(fs.readFileSync(templatePath, 'utf8'));

test('restore evidence template is an evidence record, never a release authorization', () => {
  assert.equal(evidence.schemaVersion, 1);
  assert.match(evidence.purpose, /does not authorize deployment/i);
  assert.equal(evidence.environment.isolatedFromProduction, false);
  assert.equal(evidence.restoreVerification.restoreExecutedInIsolatedEnvironment, false);
  assert.equal(evidence.restoreVerification.databaseIntegrityCheckPassed, false);
});

test('destination verification starts closed and requires exact manifest match', () => {
  const d = evidence.destinationVerification;
  assert.equal(d.destinationIsDedicatedPreviewRoot, false);
  assert.equal(d.symlinksRejected, false);
  assert.deepEqual(d.uploadedFiles, []);
  assert.equal(d.destinationFilesMatchManifest, false);
  assert.equal(d.httpsSubpathSmokeTestPassed, false);
  assert.equal(d.mobileSmokeTestPassed, false);
  assert.equal(d.outboundApiRequestsObserved, null);
});

test('review and every release permission default to denied', () => {
  assert.equal(evidence.review.reviewerAuthenticated, false);
  assert.equal(evidence.review.independentSecurityReview, false);
  assert.equal(evidence.releaseGate.backupRestoreVerified, false);
  assert.equal(evidence.releaseGate.destinationVerified, false);
  assert.equal(evidence.releaseGate.reviewerAuthenticated, false);
  assert.equal(evidence.releaseGate.deploymentAuthorized, false);
  assert.equal(evidence.releaseGate.apiEnabled, false);
});

test('template has no credential or client-data field names', () => {
  const keys = [];
  function collectKeys(value) {
    if (!value || typeof value !== 'object') return;
    for (const [key, child] of Object.entries(value)) {
      keys.push(key);
      collectKeys(child);
    }
  }
  collectKeys(evidence);
  assert.deepEqual(
    keys.filter((key) => /password|passwd|otp|api[_-]?key|client[_-]?data|national[_-]?id/i.test(key)),
    []
  );
});
