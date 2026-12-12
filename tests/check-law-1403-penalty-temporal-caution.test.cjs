'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const record = JSON.parse(fs.readFileSync(
  path.resolve(__dirname, '../docs/check-law-1403-penalty-temporal-caution-20261201.json'),
  'utf8'
));

test('1403 cheque threshold observation keeps official portal evidence separate from source-byte verification', () => {
  assert.equal(record.status, 'research-only');
  assert.equal(record.officialPortalObservations.consolidatedChequeLaw.textPageRendered, true);
  assert.deepEqual(record.officialPortalObservations.consolidatedChequeLaw.article7RenderedLines, [83, 86]);
  assert.equal(record.officialPortalObservations.consolidatedChequeLaw.rawHttpBytesCaptured, false);
  assert.equal(record.officialPortalObservations['1403AdjustmentRegulation'].officialGazetteNumberShown, '23097');
  assert.equal(record.officialPortalObservations['1403AdjustmentRegulation'].effectiveDateShown, '1403/05/08');
  assert.equal(record.officialPortalObservations['1403AdjustmentRegulation'].textPageRenderedInThisObservation, false);
});

test('secondary advisory-opinion reproductions are never promoted to official or binding sources', () => {
  assert.deepEqual(
    record.secondaryTemporalResearchLeads.map(item => item.opinionNumber).sort(),
    ['7/1403/588', '7/1403/809']
  );
  for (const item of record.secondaryTemporalResearchLeads) {
    assert.equal(item.sourceClass, 'secondary-reproduction');
    assert.equal(item.binding, false);
    assert.equal(item.officialOriginalRetrieved, false);
  }
});

test('a later judgment date alone cannot select the 1403 cheque penalty threshold', () => {
  assert.equal(record.temporalSafetyRule.eventDateMustBeCaptured, true);
  assert.equal(record.temporalSafetyRule.judgmentDateAloneMaySelectPenaltyVersion, false);
  assert.equal(record.temporalSafetyRule.automaticVersionSelectionApproved, false);
  assert.equal(record.temporalSafetyRule.humanLegalReviewRequired, true);
  assert.match(record.temporalSafetyRule.caution, /تاریخ/);
  assert.equal(record.verification.eventDateVersioningApproved, false);
  assert.equal(record.verification.legalAnswerUsePermitted, false);
  assert.equal(record.decision.legalConclusionPermitted, false);
});

test('the temporal caution remains outside the verified legal-source inventory', () => {
  assert.equal(record.verification.primarySourceVerified, false);
  assert.equal(record.verification.humanReviewStatus, 'pending');
  assert.equal(record.verification.rawOfficialBytesCaptured, false);
  assert.equal(record.verification.reproducibleDocumentSha256Available, false);
});
