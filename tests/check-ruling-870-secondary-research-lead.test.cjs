'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const inventory = JSON.parse(fs.readFileSync(path.join(root, 'docs/phase1-legal-research-candidates.json'), 'utf8'));
const lead = JSON.parse(fs.readFileSync(path.join(root, 'docs/check-ruling-870-secondary-research-lead-20261201.json'), 'utf8'));
const register = JSON.parse(fs.readFileSync(path.join(root, 'docs/legal-source-register-v1.json'), 'utf8'));
const id = 'uniform-opinion-870-1404-07-22';

test('Supreme Court uniform opinion 870 is linked as a check-topic research lead', () => {
  const check = inventory.topics.find(item => item.id === 'check');
  assert.ok(check);
  const candidate = check.candidateAuthorities.find(item => item.id === id);
  assert.ok(candidate);
  assert.equal(candidate.status, 'secondary-research-lead-only');
  assert.equal(candidate.researchLeadFile, 'docs/check-ruling-870-secondary-research-lead-20261201.json');
  assert.equal(candidate.decisionDate, '1404-07-22');
});

test('secondary rendered pages do not promote opinion 870 to an official source or legal answer citation', () => {
  assert.equal(lead.schema, 'dadyar-secondary-legal-research-lead-v1');
  assert.equal(lead.observationMethod, 'web-rendered-secondary-pages');
  assert.equal(lead.instrument.id, id);
  assert.equal(lead.instrument.type, 'uniform-opinion');
  assert.equal(lead.instrument.decisionDate, '1404-07-22');
  assert.equal(lead.instrument.reportedOfficialLetterNumber, '110/10021/9000');
  assert.equal(lead.instrument.reportedOfficialLetterDate, '1404-08-10');
  assert.equal(lead.secondaryResearchSources.length, 2);
  for (const source of lead.secondaryResearchSources) {
    assert.equal(source.sourceClass, 'secondary');
    assert.ok(['hoghogh.ai', 'hoshyarvakil.ir'].includes(new URL(source.url).hostname));
  }
  assert.equal(lead.officialSource.officialDocumentUrl, null);
  assert.equal(lead.officialSource.officialGazetteIssue, null);
  assert.equal(lead.officialSource.officialPublicationDate, null);
  assert.equal(lead.officialSource.rawOfficialBytesRetrieved, false);
  assert.equal(lead.officialSource.rawOfficialSha256, null);
  assert.equal(lead.review.primarySourceVerified, false);
  assert.equal(lead.review.eventDateVersioningApproved, false);
  assert.equal(lead.review.humanReviewStatus, 'pending');
  assert.equal(lead.review.useInLegalAnswers, false);
  assert.equal(register.records.some(item => item.id === id), false,
    'research-only lead must not enter the verified legal source register');
});
