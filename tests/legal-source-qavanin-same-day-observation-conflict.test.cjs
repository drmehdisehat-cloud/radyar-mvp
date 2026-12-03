'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const readJson = name => JSON.parse(fs.readFileSync(path.join(root, 'docs', name), 'utf8'));
const crosscheck = readJson('check-law-qavanin-crosscheck-20261202.json');
const latestRecheck = readJson('check-law-qavanin-consolidated-metadata-recheck-20261202.json');
const register = readJson('legal-source-register-v1.json');
const chequeLaw = register.records.find(record => record.id === 'check-issuance-law');
const officialCandidate = chequeLaw.officialDocumentUrlCandidates.find(
  candidate => candidate.documentId === '11400475274213876131'
);

test('same-day Qavanin observations remain separate instead of overwriting retrieval history', () => {
  assert.equal(crosscheck.observedAt, '2026-12-02');
  assert.equal(crosscheck.consolidatedLaw.textPage.rendered, true);
  assert.equal(latestRecheck.observedAt, '2026-12-02');
  assert.equal(latestRecheck.textPage.rendered, false);
  assert.equal(latestRecheck.textPage.result, 'transfer-interstitial-only');
  assert.equal(latestRecheck.metadataPage.metadataPageRendered, true);
});

test('a rendered observation cannot mask the later recorded text-page retrieval limitation', () => {
  assert.equal(officialCandidate.latestMetadataObservation.observedAt, '2026-12-02');
  assert.equal(
    officialCandidate.latestMetadataObservation.observationFile,
    'docs/check-law-qavanin-consolidated-metadata-recheck-20261202.json'
  );
  assert.equal(officialCandidate.latestMetadataObservation.textPageRendered, false);
  assert.equal(
    officialCandidate.latestMetadataObservation.textPageResult,
    'transfer-interstitial-only'
  );
});

test('metadata for the original 1355 act is not relabeled as the 1403 amendment Gazette', () => {
  assert.equal(
    latestRecheck.metadataPage.officialGazetteNumberScope,
    'original-1355-act-only'
  );
  assert.equal(latestRecheck.metadataPage.officialGazetteNumberShown, '9210');
  assert.equal(latestRecheck.metadataPage.amendmentGazetteIssueIdentified, false);
  assert.equal(crosscheck.amendmentRegulation.metadataPage.officialGazetteNumberShown, '23097');
  assert.equal(crosscheck.amendmentRegulation.textPage.rendered, false);
});

test('conflicting rendered-page observations never promote the cheque law into legal answers', () => {
  assert.equal(officialCandidate.primarySourceVerified, false);
  assert.equal(officialCandidate.latestMetadataObservation.rawHttpResponseBytesCaptured, false);
  assert.equal(officialCandidate.latestMetadataObservation.rawResponseSha256, null);
  assert.equal(officialCandidate.latestMetadataObservation.humanReviewStatus, 'pending');
  assert.equal(officialCandidate.latestMetadataObservation.useInLegalAnswers, false);
  assert.equal(chequeLaw.primarySourceVerified, false);
  assert.equal(chequeLaw.humanReviewStatus, 'pending');
  assert.equal(chequeLaw.useInLegalAnswers, false);
});

