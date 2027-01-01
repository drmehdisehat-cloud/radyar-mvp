'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');

test('preview refuses legal calculations until official source and independent review are both approved', () => {
  assert.match(html, /data-source-status="transcribed-not-independently-authenticated"/);
  assert.match(html, /data-legal-review-status="not-reviewed"/);
  assert.match(html, /SOURCE_APPROVALS\.officialSourceVerified\s*===\s*true/);
  assert.match(html, /SOURCE_APPROVALS\.independentLegalReviewApproved\s*===\s*true/);
  assert.match(html, /if\s*\(!sourceReleaseAllowed\(\)\)\s*\{[\s\S]*?calculateButton\.disabled\s*=\s*true/);
});

test('event date is not treated as proof of the legally applicable source version', () => {
  assert.match(html, /تاریخ واردشده برای انتخاب نسخه قانون استفاده نمی‌شود/);
  assert.match(html, /نسخه معتبر در تاریخ واقعه/);
  assert.match(html, /هیچ منبع رسمیِ احراز‌شده برای پاسخ حقوقی وجود ندارد/);
});

test('preview remains offline and makes no legal-source network request', () => {
  assert.match(html, /connect-src 'none'/);
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
    .map(match => match[1]).join('\n');
  for (const pattern of [/\bfetch\s*\(/, /\bXMLHttpRequest\b/, /\bWebSocket\b/, /\bEventSource\b/]) {
    assert.doesNotMatch(scripts, pattern);
  }
});
