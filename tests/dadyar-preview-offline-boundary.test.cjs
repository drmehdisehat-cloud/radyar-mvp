'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(
  path.join(__dirname, '../dadyar-preview/index.html'),
  'utf8'
);

test('public preview keeps a deny-by-default network and resource policy', () => {
  const csp = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/i)?.[1];
  assert.ok(csp, 'a Content-Security-Policy meta tag is required');
  for (const directive of [
    "default-src 'none'",
    "connect-src 'none'",
    "form-action 'none'",
    "base-uri 'none'",
    "object-src 'none'"
  ]) assert.ok(csp.includes(directive), 'missing CSP directive: ' + directive);
  assert.doesNotMatch(html, /<(?:script|link|img|iframe)\\b[^>]+(?:src|href)=["']https?:/i,
    'preview must not load remote resources');
});

test('preview source contains no browser network transport entry points', () => {
  const script = html.match(/<script>([\\s\\S]*?)<\\/script>/)?.[1] || '';
  assert.ok(script, 'inline preview script must exist');
  for (const pattern of [
    /\\bfetch\\s*\\(/i,
    /\\bXMLHttpRequest\\b/i,
    /\\bWebSocket\\b/i,
    /\\bEventSource\\b/i,
    /\\bnavigator\\.sendBeacon\\b/i
  ]) assert.doesNotMatch(script, pattern, 'network transport found: ' + pattern);
});

test('review and export copy must not claim authenticated human approval', () => {
  assert.match(html, /بازبینی محلی توسط انسان \\(بدون احراز هویت\\)/);
  assert.match(html, /هویت، سمت یا استقلال بازبین احراز نمی‌شود/);
  assert.match(html, /id="reviewer-name"[^>]*readonly/i);
  assert.match(html, /id="export-ack"/);
  assert.match(html, /id="record-review"[^>]*disabled/i);
  assert.match(html, /reviewRecord\\.reportSnapshot!==report/);
});

test('free question is explicitly local and the preview disclaims legal conclusions', () => {
  assert.match(html, /id="free-question"/);
  assert.match(html, /طبقه‌بندی موضوعی فقط به‌صورت محلی و چندموضوعی انجام می‌شود/);
  assert.match(html, /هیچ منبع رسمیِ احراز‌شده/);
  assert.match(html, /هیچ پاسخ یا استناد حقوقی قطعی ارائه نمی‌شود/);
});
