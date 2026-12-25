'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');

test('deployed preview source exposes free Persian question input and exactly 27 local topic hints', () => {
  assert.match(html, /<textarea[^>]+id="free-question"[^>]+maxlength="300"/);
  const hints = html.match(/const topicHints\s*=\s*\[([\s\S]*?)\n\];/);
  assert.ok(hints, 'local topic hint table exists');
  const ids = [...hints[1].matchAll(/"id"\s*:\s*"([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, 27);
  assert.equal(new Set(ids).size, 27);
  assert.match(html, /function classifyQuestion\(text\)/);
  assert.match(html, /return topicHints\.flatMap/);
  assert.match(html, /function describeTopicScope\(matches, question\)/);
});

test('public preview is offline by construction and fails closed for external requests', () => {
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /default-src 'none'/);
  assert.doesNotMatch(html, /\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b|navigator\.sendBeacon|\bEventSource\b/i);
  assert.doesNotMatch(html, /<script\s+src=|<link[^>]+href=["']https?:/i);
  assert.match(html, /form-action 'none'/);
});

test('report export remains gated by local review decision and all four checklist items', () => {
  for (const id of [
    'review-check-facts',
    'review-check-conflicts',
    'review-check-sources',
    'review-check-privacy'
  ]) assert.match(html, new RegExp('id="' + id + '"'));
  assert.match(html, /id="review-decision"/);
  assert.match(html, /id="export-ack"/);
  assert.match(html, /reviewer_authentication|هویت بازبین احراز نمی‌شود/);
  assert.match(html, /connect-src 'none'/);
});
