'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const observation=require('../docs/check-law-qavanin-direct-observation-20261201.json');
const register=require('../docs/legal-source-register-v1.json');
const canonical=require('../docs/legal-source-registry-check.json');

const record=register.records.find(item=>item.id==='check-issuance-law');
const candidate=record.officialDocumentUrlCandidates.find(item=>item.documentId==='11400475274213876131');

test('2026-12-01 direct Qavanin recheck records metadata without claiming a fresh text retrieval',()=>{
  assert.equal(observation.observedAt,'2026-12-01');
  assert.equal(observation.directUrls.metadata,'https://qavanin.ir/Law/Attribute/?IDS=11400475274213876131');
  assert.equal(observation.metadataPage.rendered,true);
  assert.equal(observation.metadataPage.instrumentTitleShown,'قانون صدور چك');
  assert.equal(observation.metadataPage.originalAdoptionDateShown,'1355/04/16');
  assert.equal(observation.metadataPage.originalGazetteNumberShown,'9210');
  assert.equal(observation.metadataPage.originalGazettePublicationDateShown,'1355/05/19');
  assert.equal(observation.metadataPage.latestStatusShown,'اصلاحي 1403/03/30');
  assert.equal(observation.textPage.rendered,false);
  assert.equal(observation.textPage.result,'transfer-interstitial-only');
  assert.equal(observation.imagePage.result,'selector-shell-only');
  assert.equal(observation.imagePage.pageImagesRetrieved,false);
  assert.equal(observation.imagePage.officialGazettePdfBytesRetrieved,false);
});

test('the fresh metadata observation is linked from both registries but remains non-authorizing',()=>{
  assert.equal(register.latestDirectMetadataObservationAt,'2026-12-01');
  assert.equal(register.latestDirectMetadataObservationFile,'docs/check-law-qavanin-direct-observation-20261201.json');
  assert.equal(record.latestDirectMetadataObservation.file,'docs/check-law-qavanin-direct-observation-20261201.json');
  assert.equal(candidate.latestDirectMetadataObservation.file,'docs/check-law-qavanin-direct-observation-20261201.json');
  assert.equal(canonical.observations.latestDirectMetadataObservationAt,'2026-12-01');
  assert.equal(canonical.observations.latestDirectMetadataObservationFile,'docs/check-law-qavanin-direct-observation-20261201.json');
  for(const source of [observation.verification,record.latestDirectMetadataObservation,candidate.latestDirectMetadataObservation]){
    assert.equal(source.rawHttpResponseBytesCaptured,false);
    assert.equal(source.rawResponseSha256,null);
    assert.equal(source.primarySourceVerified,false);
    assert.equal(source.humanReviewStatus,'pending');
    assert.equal(source.eventDateVersioningApproved,false);
    assert.equal(source.useInLegalAnswers,false);
  }
  assert.equal(record.primarySourceVerified,false);
  assert.equal(record.humanReviewStatus,'pending');
  assert.equal(record.useInLegalAnswers,false);
  assert.equal(canonical.status,'research-only');
  assert.equal(canonical.releaseSourceEligible,false);
  assert.equal(canonical.legalConclusionPermitted,false);
  assert.equal(canonical.textSha256,null);
  assert.equal(canonical.humanReview,null);
});

test('the prior 2026-11-29 rendered text observation remains historical rather than being inherited as current text',()=>{
  assert.equal(record.latestConsolidatedTextObservation.observedAt,'2026-11-29');
  assert.equal(record.latestConsolidatedTextObservation.textRendered,true);
  assert.equal(record.latestDirectMetadataObservation.textPageRendered,false);
  assert.equal(register.policy.defaultUseInLegalAnswers,false);
});
