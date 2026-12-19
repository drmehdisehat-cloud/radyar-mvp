'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'dadyar-preview', 'index.html'), 'utf8');
const script = html.match(/<script>([\\s\\S]*?)<\\/script>/)?.[1] || '';

test('offline preview has no outbound network capability', () => {
  assert.match(html, /connect-src 'none'/);
  assert.doesNotMatch(script, /\\bfetch\\s*\\(|XMLHttpRequest|WebSocket|sendBeacon/);
  assert.match(html, /پیش‌نمایش آفلاین و غیرعملیاتی/);
});

test('review export is bound to the exact report snapshot and one-time approval', () => {
  assert.match(script, /reviewRecord\\.reportSnapshot!==report/);
  assert.match(script, /reviewRecord=null/);
  assert.match(script, /برای دریافت دوباره باید بازبینی تازه را از ابتدا ثبت کنید/);
  assert.match(html, /هویت بازبین احراز نمی‌شود/);
});

test('legal-source dependent calculator remains fail-closed', () => {
  assert.match(script, /officialSourceVerified: false/);
  assert.match(script, /independentLegalReviewApproved: false/);
  assert.match(script, /if \\(!sourceReleaseAllowed\\(\\)\\)/);
  assert.match(script, /محاسبه مسدود است/);
});

test('preview does not claim authenticated human review or a legal conclusion', () => {
  assert.match(html, /بدون احراز هویت/);
  assert.match(html, /هیچ منبع رسمیِ احراز‌شده/);
  assert.match(html, /پاسخ خودکار حقوقی: ارائه نمی‌شود/);
});
