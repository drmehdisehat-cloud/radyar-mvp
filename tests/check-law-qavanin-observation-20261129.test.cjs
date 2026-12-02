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

test('2026-11-29 Qavanin Attribute recheck confirms the prior Gazette metadata', () => {
  const item = observation.records.find(record => record.id === 'check-amendment-1372');
  assert.equal(item.metadataPage.rendered, true);
  assert.deepEqual(item.metadataPage.metadataVisibleLineRange, [19, 34]);
  assert.equal(item.metadataPage.officialGazetteNumberObservedInThisRecheck, '14189');
  assert.equal(item.metadataPage.publicationDateObservedInThisRecheck, '1372/09/01');
  assert.equal(item.metadataPage.promulgationDateObservedInThisRecheck, '1372/08/25');
  assert.equal(item.metadataPage.effectiveDateObservedInThisRecheck, '1372/09/17');
  assert.equal(item.metadataPage.notificationNumberShown, '52663');
  assert.equal(item.priorMetadataObservation.observedAt, '2026-11-25');
  assert.equal(item.priorMetadataObservation.reverifiedAt, '2026-11-29');
  assert.equal(item.priorMetadataObservation.reverifiedOnLatestObservation, true);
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

test('registry tracks the 2026-11-30 1372 recheck while retaining the 2026-11-29 observation file', () => {
  const record = registry.records.find(item => item.id === 'check-issuance-law');
  assert.ok(record);
  assert.equal(registry.last1372TextObservationAt, '2026-11-30');
  assert.equal(registry.latest1372TextObservationFile, 'docs/check-law-qavanin-direct-observation-20261130.json');
  assert.equal(record.latest1372TextObservationFile, 'docs/check-law-qavanin-direct-observation-20261130.json');
  assert.equal(record.latest1372TextObservation.file, 'docs/check-law-qavanin-direct-observation-20261130.json');
  assert.equal(record.latest1372TextObservation.observedAt, '2026-11-30');
  assert.equal(record.latest1372TextObservation.metadataRendered, true);
  assert.equal(record.latest1372TextObservation.officialGazetteNumberShown, '14189');
  assert.equal(record.latest1372TextObservation.officialGazettePublicationDateShown, '1372/09/01');
  assert.equal(record.latest1372TextObservation.effectiveDateShown, '1372/09/17');
  assert.equal(record.latest1372TextObservation.priorMetadataObservation.reverifiedAt, '2026-11-30');
  assert.equal(record.latest1372TextObservation.primarySourceVerified, false);
  assert.equal(record.latest1372TextObservation.eventDateVersioningApproved, false);
  assert.equal(record.latest1372Observation.file, 'docs/check-law-qavanin-direct-observation-20261130.json');
  assert.equal(record.latest1372Observation.observedAt, '2026-11-30');
  assert.equal(record.primarySourceVerified, false);
  assert.equal(record.humanReviewStatus, 'pending');
  assert.equal(record.useInLegalAnswers, false);
  assert.equal(registry.policy.defaultUseInLegalAnswers, false);
});

test('top-level Qavanin observation summary agrees with both rendered endpoint records', () => {
  const item = observation.records.find(record => record.id === 'check-amendment-1372');
  assert.ok(item);
  assert.equal(item.textPage.rendered, true);
  assert.equal(item.metadataPage.rendered, true);
  assert.equal(observation.observationMethod, item.observationMethod);
  assert.equal(observation.scope, item.scope);
  assert.match(observation.observationMethod, /TreeText and Attribute pages; both endpoints rendered separately/);
  assert.match(observation.scope, /no raw HTTP response bytes/);
});
