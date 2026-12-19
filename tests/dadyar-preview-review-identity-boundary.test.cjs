'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');

test('offline preview cannot represent local reviewer acknowledgement as verified identity', () => {
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /id="human-review"[\s\S]*?بدون احراز هویت/);
  assert.match(html, /id="reviewer-name"[^>]*readonly aria-readonly="true"/);
  assert.match(html, /id="local-review-warning"[\s\S]*?هویت، استقلال یا سمت بازبین احراز نمی‌شود/);
  assert.match(html, /id="export-ack"/);
  assert.match(html, /id="record-review" disabled/);
  assert.match(html, /id="download" disabled/);
  assert.match(html, /ثبت آن تأیید حقوقی یا مجوز انتشار نیست/);
});

test('review checklist covers facts, conflicts, source absence and synthetic-data privacy', () => {
  for (const id of [
    'review-check-facts',
    'review-check-conflicts',
    'review-check-sources',
    'review-check-privacy'
  ]) assert.match(html, new RegExp('id="' + id + '"'));
  assert.match(html, /فقط داده ساختگی/);
  assert.match(html, /منبع رسمی تأییدشده/);
});
