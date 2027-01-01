'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const observation = require('../docs/check-law-1403-threshold-metadata-recheck-20261129.json');
const register = require('../docs/legal-source-register-v1.json');
const cheque = register.records.find(item => item.id === 'check-issuance-law');

test('2026-11-29 official 1403 regulation metadata is recorded with direct URLs and exact dates', () => {
  assert.equal(observation.observedAt, '2026-11-29');
  assert.equal(observation.documentId, '634882870797924421');
  assert.equal(observation.metadataPage.rendered, true);
  assert.equal(observation.metadataPage.approvalDateShown, '1403/03/30');
  assert.equal(observation.metadataPage.notificationNumberShown, '56261/ت62298هـ');
  assert.equal(observation.metadataPage.officialGazetteNumberShown, '23097');
  assert.equal(observation.metadataPage.officialGazettePublicationDateShown, '1403/04/23');
  assert.equal(observation.metadataPage.promulgationDateShown, '1403/04/04');
  assert.equal(observation.metadataPage.effectiveDateShown, '1403/05/08');
  assert.equal(observation.metadataPage.latestStatusShown, '1403/08/27');
  assert.match(observation.directUrls.metadata, /qavanin\.ir\/Law\/Attribute/);
  assert.match(observation.directUrls.text, /qavanin\.ir\/Law\/TreeText/);
});

test('metadata-only refresh does not overwrite the separately dated prior text observation', () => {
  assert.equal(observation.textPage.rendered, false);
  assert.equal(observation.textPage.result, 'timeout');
  assert.equal(observation.textPage.priorSuccessfulObservation.observedAt, '2026-11-26');
  assert.deepEqual(observation.textPage.priorSuccessfulObservation.visibleLineRange, [787, 793]);
});

test('1403 regulation remains research-only until raw bytes, Gazette issue and independent review exist', () => {
  assert.equal(observation.verification.rawHttpResponseBytesCaptured, false);
  assert.equal(observation.verification.rawResponseSha256, null);
  assert.equal(observation.verification.officialGazetteIssueBytesRetrieved, false);
  assert.equal(observation.verification.primarySourceVerified, false);
  assert.equal(observation.verification.humanReviewStatus, 'pending');
  assert.equal(observation.verification.eventDateVersioningApproved, false);
  assert.equal(observation.verification.legalAnswerUsePermitted, false);
  assert.equal(cheque.latest1403MetadataObservation.file, 'docs/check-law-1403-threshold-metadata-recheck-20261129.json');
  assert.equal(cheque.latest1403MetadataObservation.useInLegalAnswers, false);
  assert.equal(cheque.useInLegalAnswers, false);
  assert.equal(register.policy.defaultUseInLegalAnswers, false);
});
