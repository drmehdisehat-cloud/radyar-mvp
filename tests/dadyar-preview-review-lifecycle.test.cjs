'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');

test('a new draft invalidates the prior review before another export', () => {
  assert.match(html, /reviewRecord\s*=\s*null/);
  assert.match(html, /reviewRecord\.reportSnapshot\s*!==\s*report/);
  assert.match(html, /reviewRecord\s*=\s*\{[\s\S]*?reportSnapshot\s*:\s*report/);
});

test('export consumes the approval and requires a fresh review for another download', () => {
  const downloadHandler = html.match(/document\.getElementById\('download'\)\.addEventListener\('click',[\s\S]*?\n\}\);/);
  assert.ok(downloadHandler, 'download click handler must exist');
  assert.match(downloadHandler[0], /reviewRecord\s*=\s*null/);
  assert.match(downloadHandler[0], /exportAck\.checked\s*=\s*false/);
  assert.match(downloadHandler[0], /reviewChecklistItems\.forEach\(item=>\{item\.checked=false;\}\)/);
  assert.match(downloadHandler[0], /برای دریافت دوباره باید بازبینی تازه را از ابتدا ثبت کنید/);
});

test('rejected or pending local review cannot unlock the report download', () => {
  assert.match(html, /approvedReview=Boolean\(reviewRecord && reviewRecord\.decision==='approved' && reviewRecord\.reportSnapshot===report/);
  assert.match(html, /reviewDecision\.value/);
  assert.match(html, /بازبینی رد شد؛ دریافت گزارش غیرفعال باقی می‌ماند/);
});

test('the preview never upgrades a local acknowledgement into authenticated identity', () => {
  assert.match(html, /هویت بازبین در این نسخه آفلاین احراز نمی‌شود/);
  assert.match(html, /هویت یا سمت بازبین احراز نمی‌شود/);
  assert.match(html, /connect-src 'none'/);
});
