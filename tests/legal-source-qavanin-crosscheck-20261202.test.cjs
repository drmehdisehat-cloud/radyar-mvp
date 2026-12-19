'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const record = JSON.parse(fs.readFileSync(
  path.join(__dirname, '..', 'docs', 'check-law-qavanin-crosscheck-20261202.json'),
  'utf8'
));

assert.equal(record.observedAt, '2026-12-02');
assert.equal(record.consolidatedLaw.textPage.rendered, true);
assert.deepEqual(record.consolidatedLaw.textPage.article7.thresholdBandsRials, [
  'کمتر از 780/000/000',
  '780/000/000 تا 3/900/000/000',
  'بیشتر از 3/900/000/000'
]);
assert.equal(record.consolidatedLaw.statusIndex.affectingInstrumentRow.adoptionDateShown, '1403/03/30');
assert.equal(record.amendmentRegulation.metadataPage.officialGazetteNumberShown, '23097');
assert.equal(record.amendmentRegulation.metadataPage.officialGazettePublicationDateShown, '1403/04/23');
assert.equal(record.amendmentRegulation.metadataPage.effectiveDateShown, '1403/05/08');
assert.equal(record.amendmentRegulation.textPage.rendered, false);
assert.equal(record.verification.rawHttpResponseBytesCaptured, false);
assert.equal(record.verification.rawResponseSha256, null);
assert.equal(record.verification.officialGazetteIssueBytesRetrieved, false);
assert.equal(record.verification.primarySourceVerified, false);
assert.equal(record.verification.eventDateVersioningApproved, false);
assert.equal(record.verification.humanReviewStatus, 'pending');
assert.equal(record.verification.useInLegalAnswers, false);
assert.equal(record.decision.legalAnswerUsePermitted, false);

console.log('Qavanin cheque cross-check remains research-only without raw bytes and human review.');
