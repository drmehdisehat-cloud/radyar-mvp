'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');
const script = html.match(/<script>([\\s\\S]*?)<\\/script>/)?.[1] || '';

test('preview keeps free-text intake offline at the browser policy boundary', () => {
  assert.match(html, /id="free-question"/);
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /default-src 'none'/);
  assert.match(html, /form-action 'none'/);
  assert.doesNotMatch(script, /\\bfetch\\s*\\(|\\bXMLHttpRequest\\b|\\bWebSocket\\b|\\bEventSource\\b|\\bsendBeacon\\b/);
});

test('local review cannot be represented as authenticated professional approval', () => {
  assert.match(html, /بدون احراز هویت/);
  assert.match(html, /هویت یا سمت بازبین احراز نمی‌شود/);
  assert.match(html, /این اظهار به معنای تأیید قانونی/);
});

test('report warns that legal sources and event-date validity are not verified', () => {
  assert.match(html, /منابع قانونی و تاریخ اعتبار بررسی نشده‌اند/);
  assert.match(html, /انتخاب نسخه قانون بر اساس تاریخ واقعه: انجام نشد/);
  assert.match(html, /پاسخ خودکار حقوقی: ارائه نمی‌شود/);
});

test('review export remains explicit, approval-gated and one-shot', () => {
  assert.match(html, /id="review-decision"/);
  assert.match(html, /id="export-ack"/);
  assert.match(html, /id="record-review"/);
  assert.match(html, /downloadButton\\.disabled=!exportEligible \\|\\| !exportAck\\.checked \\|\\| !approvedReview/);
  assert.match(script, /exportAck\\.checked=false/);
});
