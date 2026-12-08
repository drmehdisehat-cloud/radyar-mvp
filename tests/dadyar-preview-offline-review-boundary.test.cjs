'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const previewPath = path.join(__dirname, '../dadyar-preview/index.html');
const html = fs.readFileSync(previewPath, 'utf8');

test('Dadyar preview remains network-isolated', () => {
  assert.match(html, /connect-src\\s+'none'/i, 'CSP must deny all network connections');
  assert.doesNotMatch(html, /\\bfetch\\s*\\(|\\bXMLHttpRequest\\b|new\\s+WebSocket\\s*\\(|navigator\\.sendBeacon\\s*\\(/,
    'preview must not contain browser network APIs');
});

test('local review acknowledgement is disclosed as unauthenticated', () => {
  assert.match(html, /هویت احراز نشده/, 'review record must disclose that reviewer identity is not authenticated');
  assert.match(html, /این اظهار محلی است و تأیید حقوقی یا احراز هویت محسوب نمی‌شود/,
    'downloaded report must carry the local-review limitation');
});

test('report export is bound to the reviewed report and approval is single-use', () => {
  assert.match(html, /reviewRecord\\.reportSnapshot\\s*!==\\s*report/,
    'a changed report must invalidate the review acknowledgement');
  assert.match(html, /reviewRecord\\s*=\\s*null/,
    'successful export must consume the local approval');
  assert.match(html, /downloadButton\\.disabled/,
    'export must remain disabled until the local review gate allows it');
});
