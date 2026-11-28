'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const observation = require('../docs/check-law-qavanin-direct-observation-20261129.json');
const registry = require('../docs/legal-source-register-v1.json');

test('2026-11-29 Qavanin 1372 amendment observation is pinned to the official direct text page', () => {
  const item = observation.records.find(record => record.id === 'check-amendment-1372');
  assert.ok(item);
  assert.equal(observation.observedAt, '2026-11-29');
  assert.equal(item.documentId, '16863897128756457315');
  assert.equal(item.directUrls.text, 'https://qavanin.ir/Law/TreeText/?IDS=16863897128756457315');
  assert.equal(item.textPage.rendered, true);
  assert.deepEqual(item.textPage.visibleLineRange, [7, 68]);
  assert.equal(item.textPage.approvalDateShown, '1372/08/11');
  assert.equal(item.textPage.guardianCouncilConfirmationDateShown, '1372/08/19');
});

test('unavailable metadata in the latest recheck does not overwrite prior metadata as newly verified', () => {
  const item = observation.records.find(record => record.id === 'check-amendment-1372');
  assert.equal(item.metadataPage.rendered, false);
  assert.equal(item.metadataPage.officialGazetteNumberObservedInThisRecheck, null);
  assert.equal(item.priorMetadataObservation.observedAt, '2026-11-25');
  assert.equal(item.priorMetadataObservation.reverifiedAt, undefined);
  assert.match(item.priorMetadataObservation.note, /not re-confirmed/);
});

test('rendered official text is not promoted without raw bytes, Gazette issue bytes and human review', () => {
  const item = observation.records.find(record => record.id === 'check-amendment-1372');
  assert.equal(item.evidence.rawHttpResponseBytesCaptured, false);
  assert.equal(item.evidence.rawResponseSha256, null);
  assert.equal(item.evidence.officialGazetteIssueBytesRetrieved, false);
  assert.equal(item.evidence.primarySourceVerified, false);
  assert.equal(item.evidence.eventDateVersioningApproved, false);
  assert.equal(item.humanReviewStatus, 'pending');
  assert.equal(item.useInLegalAnswers, false);
  assert.equal(item.decision, 'research-only');
});

test('registry adds a separate 1372 text observation without replacing the prior metadata observation', () => {
  const record = registry.records.find(item => item.id === 'check-issuance-law');
  assert.ok(record);
  assert.equal(registry.last1372TextObservationAt, '2026-11-29');
  assert.equal(registry.latest1372TextObservationFile, observation.observationFile);
  assert.equal(record.latest1372TextObservationFile, observation.observationFile);
  assert.equal(record.latest1372TextObservation.file, observation.observationFile);
  assert.equal(record.latest1372TextObservation.observedAt, '2026-11-29');
  assert.equal(record.latest1372TextObservation.primarySourceVerified, false);
  assert.equal(record.latest1372TextObservation.eventDateVersioningApproved, false);
  assert.equal(record.latest1372Observation.file, 'docs/check-law-qavanin-recheck-20261125.json');
  assert.equal(record.latest1372Observation.observedAt, '2026-11-25');
  assert.equal(record.primarySourceVerified, false);
  assert.equal(record.humanReviewStatus, 'pending');
  assert.equal(record.useInLegalAnswers, false);
  assert.equal(registry.policy.defaultUseInLegalAnswers, false);
});
