'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const observation = JSON.parse(fs.readFileSync(
  path.join(root, 'docs/check-law-qavanin-direct-observation-20261130.json'),
  'utf8'
));
const register = JSON.parse(fs.readFileSync(
  path.join(root, 'docs/legal-source-register-v1.json'),
  'utf8'
));
const record = register.records.find(item => item.id === 'check-issuance-law');

test('2026-11-30 1372 cheque observation links the official image page reached from TreeText', () => {
  const source = observation.records.find(item => item.id === 'check-amendment-1372');
  assert.ok(source);
  assert.equal(
    source.directUrls.image,
    'https://qavanin.ir/Law/ImageText/?IDS=16863897128756457315'
  );
  assert.equal(source.imagePage.attempted, true);
  assert.equal(source.imagePage.rendered, true);
  assert.equal(
    source.imagePage.navigation,
    "Reached by clicking the official 'تصویر' link on the matching TreeText page"
  );
  assert.deepEqual(source.imagePage.visibleLineRange, [7, 22]);
  assert.equal(source.imagePage.allImagesActionVisible, true);
  assert.equal(source.imagePage.printPdfActionVisible, true);
});

test('image and print-PDF controls are not misreported as retrieved Gazette bytes', () => {
  const source = observation.records.find(item => item.id === 'check-amendment-1372');
  assert.equal(source.imagePage.officialGazetteImageBytesRetrieved, false);
  assert.equal(source.imagePage.officialGazettePdfBytesRetrieved, false);
  assert.equal(source.evidence.officialGazetteImageBytesRetrieved, false);
  assert.equal(source.evidence.officialGazettePdfBytesRetrieved, false);
  assert.equal(source.evidence.rawHttpResponseBytesCaptured, false);
  assert.equal(source.evidence.rawResponseSha256, null);
  assert.equal(source.evidence.officialGazetteIssueBytesRetrieved, false);
});

test('the new image-page observation remains research-only and cannot authorize legal answers', () => {
  const source = observation.records.find(item => item.id === 'check-amendment-1372');
  assert.equal(record.latest1372Observation.file, 'docs/check-law-qavanin-direct-observation-20261130.json');
  assert.equal(record.latest1372Observation.observedAt, '2026-11-30');
  assert.equal(source.evidence.primarySourceVerified, false);
  assert.equal(source.evidence.eventDateVersioningApproved, false);
  assert.equal(source.humanReviewStatus, 'pending');
  assert.equal(source.useInLegalAnswers, false);
  assert.equal(record.primarySourceVerified, false);
  assert.equal(record.humanReviewStatus, 'pending');
  assert.equal(record.useInLegalAnswers, false);
  assert.equal(register.policy.defaultUseInLegalAnswers, false);
});
