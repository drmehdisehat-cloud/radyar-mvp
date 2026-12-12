'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const crosscheck = JSON.parse(fs.readFileSync(
  path.join(root, 'docs/check-law-qavanin-crosscheck-20261202.json'), 'utf8'
));
const metadataRecheck = JSON.parse(fs.readFileSync(
  path.join(root, 'docs/check-law-qavanin-consolidated-metadata-recheck-20261202.json'), 'utf8'
));
const legalRegister = JSON.parse(fs.readFileSync(
  path.join(root, 'docs/legal-source-register-v1.json'), 'utf8'
));

test('same-day Qavanin observations are recognized as conflicting for the exact same document', () => {
  assert.equal(crosscheck.observedAt, '2026-12-02');
  assert.equal(metadataRecheck.observedAt, '2026-12-02');
  assert.equal(crosscheck.consolidatedLaw.documentId, '11400475274213876131');
  assert.equal(metadataRecheck.documentId, crosscheck.consolidatedLaw.documentId);
  assert.equal(crosscheck.consolidatedLaw.textPage.rendered, true);
  assert.equal(metadataRecheck.textPage.rendered, false);
  assert.equal(metadataRecheck.textPage.result, 'transfer-interstitial-only');
});

test('the crosscheck records both observations without silently preferring either', () => {
  const conflict = crosscheck.sameDayObservationConflict;
  assert.ok(conflict);
  assert.equal(conflict.observationDate, '2026-12-02');
  assert.equal(conflict.documentId, crosscheck.consolidatedLaw.documentId);
  assert.equal(conflict.status, 'conflicting_same_day_render_observations');
  assert.equal(conflict.policy, 'unresolved_do_not_choose_or_merge');
  assert.deepEqual(conflict.observations.map(item => item.file).sort(), [
    'docs/check-law-qavanin-consolidated-metadata-recheck-20261202.json',
    'docs/check-law-qavanin-crosscheck-20261202.json'
  ].sort());
  assert.equal(conflict.observations[0].rawHttpResponseBytesCaptured, false);
  assert.equal(conflict.observations[1].rawHttpResponseBytesCaptured, false);
});

test('conflicting rendered observations cannot promote the source into legal answers', () => {
  const disposition = crosscheck.sameDayObservationConflict.conservativeDisposition;
  assert.equal(disposition.primarySourceVerified, false);
  assert.equal(disposition.eventDateVersioningApproved, false);
  assert.equal(disposition.humanReviewStatus, 'pending');
  assert.equal(disposition.useInLegalAnswers, false);
  assert.equal(disposition.legalConclusionPermitted, false);
  assert.equal(crosscheck.verification.rawHttpResponseBytesCaptured, false);
  assert.equal(crosscheck.verification.rawResponseSha256, null);
  assert.equal(crosscheck.verification.officialGazettePdfBytesRetrieved, false);
  assert.equal(crosscheck.verification.humanReviewStatus, 'pending');
  assert.equal(crosscheck.verification.useInLegalAnswers, false);
  assert.equal(crosscheck.decision.status, 'research-only');
  assert.equal(crosscheck.decision.legalAnswerUsePermitted, false);
  assert.equal(metadataRecheck.decision.legalConclusionPermitted, false);
});

test('the 1355 Gazette metadata remains scoped to the original act, not the 1403 amendment', () => {
  assert.equal(
    crosscheck.consolidatedLaw.metadataPage.scopeNote,
    'Gazette 9210 and 1355 dates describe the original act only, not the 1403 amendment.'
  );
  assert.equal(crosscheck.consolidatedLaw.statusIndex.affectingInstrumentRow.adoptionDateShown, '1403/03/30');
  assert.equal(crosscheck.amendmentRegulation.metadataPage.officialGazetteNumberShown, '23097');
  assert.equal(crosscheck.amendmentRegulation.metadataPage.effectiveDateShown, '1403/05/08');
  assert.equal(crosscheck.verification.officialGazetteIssueBytesRetrieved, false);
});

test('the legal source register links the conflict and keeps the cheque law research-only', () => {
  assert.equal(legalRegister.observedAt, '2026-12-02');
  const record = legalRegister.records.find(item => item.id === 'check-issuance-law');
  assert.ok(record);
  assert.equal(record.primarySourceVerified, false);
  assert.equal(record.humanReviewStatus, 'pending');
  assert.equal(record.useInLegalAnswers, false);
  const candidate = record.officialDocumentUrlCandidates.find(
    item => item.documentId === '11400475274213876131'
  );
  assert.ok(candidate);
  assert.equal(candidate.sameDayObservationConflict.status, 'conflicting_same_day_render_observations');
  assert.equal(candidate.sameDayObservationConflict.policy, 'unresolved_do_not_choose_or_merge');
  assert.equal(candidate.sameDayObservationConflict.rawHttpResponseBytesCaptured, false);
  assert.equal(candidate.sameDayObservationConflict.rawResponseSha256, null);
  assert.equal(candidate.sameDayObservationConflict.useInLegalAnswers, false);
});
