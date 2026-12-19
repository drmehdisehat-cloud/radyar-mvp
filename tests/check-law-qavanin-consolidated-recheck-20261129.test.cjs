'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const observation = require('../docs/check-law-qavanin-consolidated-recheck-20261129.json');
const latestObservation = require('../docs/check-law-qavanin-consolidated-metadata-recheck-20261129.json');
const currentMetadataObservation = require('../docs/check-law-qavanin-consolidated-metadata-recheck-20261202.json');
const registry = require('../docs/legal-source-register-v1.json');
const record = registry.records.find(item => item.id === 'check-issuance-law');

test('2026-11-29 consolidated Qavanin text recheck records only the rendered official page', () => {
  const source = observation.sources.consolidatedChequeLaw;
  assert.equal(observation.observedAt, '2026-11-29');
  assert.equal(source.documentId, '11400475274213876131');
  assert.equal(source.directTextUrl, 'https://qavanin.ir/Law/TreeText/?IDS=11400475274213876131');
  assert.equal(source.textPageRendered, true);
  assert.deepEqual(source.visibleLineRange, [42, 119]);
  assert.equal(source.originalAdoptionDateShown, '1355/04/16');
  assert.equal(source.article7.amendmentMarker, 'اصلاحي 30ˏ03ˏ1403');
  assert.deepEqual(source.article7.visibleLineRange, [83, 86]);
  assert.deepEqual(source.article7.displayedBandsInRials, [
    'less-than 780/000/000',
    '780/000/000 through 3/900/000/000',
    'greater-than 3/900/000/000'
  ]);
});

test('failed metadata and separate-regulation retrieval are not silently inherited as current observations', () => {
  assert.equal(observation.sources.consolidatedChequeLaw.metadataPageAttempted, true);
  assert.equal(observation.sources.consolidatedChequeLaw.metadataPageRendered, false);
  assert.equal(observation.sources.consolidatedChequeLaw.metadataResult, 'transfer-interstitial-only');
  assert.equal(observation.sources.separate1403Regulation.textPageAttempted, true);
  assert.equal(observation.sources.separate1403Regulation.textPageRendered, false);
  assert.equal(observation.sources.separate1403Regulation.result, 'transfer-interstitial-only');
  assert.equal(observation.sources.separate1403Regulation.priorObservationAt, '2026-11-26');
});

test('rendered text and numeric thresholds remain research-only, not an approved legal source', () => {
  assert.equal(observation.verification.rawHttpResponseBytesCaptured, false);
  assert.equal(observation.verification.rawResponseSha256, null);
  assert.equal(observation.verification.officialGazetteIssueBytesRetrieved, false);
  assert.equal(observation.verification.primarySourceVerified, false);
  assert.equal(observation.verification.eventDateVersioningApproved, false);
  assert.equal(observation.verification.humanReviewStatus, 'pending');
  assert.equal(observation.verification.legalAnswerUsePermitted, false);
  assert.equal(observation.decision.registerStatus, 'research-only');
  assert.equal(observation.decision.legalConclusionPermitted, false);
});

test('source registry points to the latest consolidated observation without promoting the source', () => {
  assert.ok(record);
  assert.equal(registry.latestConsolidatedTextObservationFile, 'docs/check-law-qavanin-consolidated-metadata-recheck-20261129.json');
  assert.equal(registry.latestConsolidatedMetadataObservationFile, 'docs/check-law-qavanin-consolidated-metadata-recheck-20261202.json');
  assert.equal(registry.lastConsolidatedTextObservationAt, '2026-11-29');
  assert.equal(record.latestConsolidatedTextObservation.file, 'docs/check-law-qavanin-consolidated-metadata-recheck-20261129.json');
  assert.equal(record.latestConsolidatedTextObservation.observedAt, '2026-11-29');
  assert.equal(record.latestConsolidatedTextObservation.article7AmendmentMarker, 'اصلاحي 30ˏ03ˏ1403');
  assert.equal(record.latestConsolidatedTextObservation.metadataRendered, true);
  assert.equal(record.latestConsolidatedMetadataObservation.metadataRendered, true);
  assert.equal(record.latestConsolidatedMetadataObservation.file, 'docs/check-law-qavanin-consolidated-metadata-recheck-20261202.json');
  assert.equal(record.latestConsolidatedMetadataObservation.observedAt, '2026-12-02');
  assert.equal(record.latestConsolidatedMetadataObservation.textPageRendered, false);
  assert.equal(record.latestConsolidatedMetadataObservation.officialGazetteNumberShown, '9210');
  assert.equal(latestObservation.metadataPage.rendered, true);
  assert.equal(latestObservation.metadataPage.officialGazetteNumberShown, '9210');
  assert.equal(latestObservation.textPage.rendered, true);
  assert.equal(latestObservation.verification.rawHttpResponseBytesCaptured, false);
  assert.equal(latestObservation.verification.primarySourceVerified, false);
  assert.equal(latestObservation.verification.legalAnswerUsePermitted, false);
  assert.equal(record.latestConsolidatedTextObservation.useInLegalAnswers, false);
  assert.equal(record.primarySourceVerified, false);
  assert.equal(record.humanReviewStatus, 'pending');
  assert.equal(record.useInLegalAnswers, false);
  assert.equal(registry.policy.defaultUseInLegalAnswers, false);
});


test('2026-12-02 Qavanin recheck records metadata-only rendering and keeps the source research-only', () => {
  assert.equal(currentMetadataObservation.observedAt, '2026-12-02');
  assert.equal(currentMetadataObservation.textPage.rendered, false);
  assert.equal(currentMetadataObservation.textPage.result, 'transfer-interstitial-only');
  assert.equal(currentMetadataObservation.metadataPage.metadataPageRendered, true);
  assert.equal(currentMetadataObservation.metadataPage.officialGazetteNumberShown, '9210');
  assert.equal(currentMetadataObservation.metadataPage.officialGazetteNumberScope, 'original-1355-act-only');
  assert.equal(currentMetadataObservation.metadataPage.latestStatusShown, 'اصلاحي 1403/03/30');
  assert.equal(currentMetadataObservation.metadataPage.publicationDateFieldShown, 'blank');
  assert.equal(currentMetadataObservation.metadataPage.amendmentGazetteIssueIdentified, false);
  assert.equal(currentMetadataObservation.verification.rawHttpResponseBytesCaptured, false);
  assert.equal(currentMetadataObservation.verification.rawResponseSha256, null);
  assert.equal(currentMetadataObservation.verification.primarySourceVerified, false);
  assert.equal(currentMetadataObservation.verification.humanReviewStatus, 'pending');
  assert.equal(currentMetadataObservation.verification.eventDateVersioningApproved, false);
  assert.equal(currentMetadataObservation.verification.legalAnswerUsePermitted, false);
  assert.equal(registry.latestConsolidatedTextObservationFile, 'docs/check-law-qavanin-consolidated-metadata-recheck-20261129.json');
  assert.equal(registry.latestConsolidatedMetadataObservationFile, 'docs/check-law-qavanin-consolidated-metadata-recheck-20261202.json');
  assert.equal(registry.lastConsolidatedTextObservationAt, '2026-11-29');
  assert.equal(registry.lastConsolidatedMetadataObservationAt, '2026-12-02');
  assert.equal(record.primarySourceVerified, false);
  assert.equal(record.humanReviewStatus, 'pending');
  assert.equal(record.useInLegalAnswers, false);
});
