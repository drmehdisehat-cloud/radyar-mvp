'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const register = JSON.parse(fs.readFileSync(path.join(root, 'docs/legal-source-register-v1.json'), 'utf8'));
const observation = JSON.parse(fs.readFileSync(path.join(root, 'docs/check-law-qavanin-direct-observation-20261201.json'), 'utf8'));

test('2026-12-01 Qavanin text and metadata observation is linked, traceable and remains non-authorizing', () => {
  const record = register.records.find(item => item.id === 'check-issuance-law');
  assert.ok(record, 'cheque law record missing');
  assert.equal(record.latestDirectPageRecheckFile, 'docs/check-law-qavanin-direct-observation-20261201.json');
  assert.equal(record.latestDirectPageRecheck.observedAt, '2026-12-01');
  assert.equal(observation.observedAt, '2026-12-01');
  assert.equal(observation.observationMethod, 'web-rendered-direct-page');
  assert.equal(observation.sourceClass, 'primary-official-qavanin-page-observation');
  assert.equal(observation.documentId, '11400475274213876131');
  assert.equal(new URL(observation.directUrls.text).hostname, 'qavanin.ir');
  assert.equal(new URL(observation.directUrls.metadata).hostname, 'qavanin.ir');
  assert.equal(observation.textPage.rendered, true);
  assert.deepEqual(observation.textPage.visibleLineRange, [7, 159]);
  assert.deepEqual(observation.metadataPage.visibleLineRange, [7, 34]);
  assert.equal(observation.textPage.article7AmendmentMarker, 'اصلاحي 30ˏ03ˏ1403');
  assert.equal(observation.metadataPage.officialGazetteNumberShown, '9210');
  assert.equal(observation.metadataPage.originalGazettePublicationDateShown, '1355/05/19');
  assert.equal(observation.metadataPage.originalEffectiveDateShown, '1355/06/04');
});

test('rendered Qavanin pages do not become verified source bytes or an event-date legal version', () => {
  const record = register.records.find(item => item.id === 'check-issuance-law');
  assert.equal(observation.textPage.rawHttpResponseBytesCaptured, false);
  assert.equal(observation.textPage.rawResponseSha256, null);
  assert.equal(observation.metadataPage.rawHttpResponseBytesCaptured, false);
  assert.equal(observation.metadataPage.rawResponseSha256, null);
  assert.equal(observation.evidence.originalGazetteIssueBytesRetrieved, false);
  assert.equal(observation.evidence.amendment1403GazetteIssueBytesRetrieved, false);
  assert.equal(observation.evidence.amendmentEffectiveDatesVerified, false);
  assert.equal(observation.evidence.primarySourceVerified, false);
  assert.equal(observation.evidence.eventDateVersioningApproved, false);
  assert.equal(observation.evidence.humanReviewStatus, 'pending');
  assert.equal(observation.evidence.useInLegalAnswers, false);
  assert.equal(record.primarySourceVerified, false);
  assert.equal(record.humanReviewStatus, 'pending');
  assert.equal(record.useInLegalAnswers, false);
});
