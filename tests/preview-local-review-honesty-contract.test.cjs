'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');

test('preview labels review as a local declaration, never authenticated human approval', () => {
  assert.match(html, /ثبت بازبینی در این صفحه محلی است و هویت بازبین احراز نمی‌شود/);
  assert.match(html, /ثبت بازبینی انسانی \(اظهار محلی؛ هویت احراز نشده\)/);
  assert.match(html, /این اظهار محلی است و تأیید حقوقی یا احراز هویت محسوب نمی‌شود/);
  assert.match(html, /مبنای ساعت دستگاه؛ نمایش UTC؛ قابل راستی‌آزمایی مستقل نیست/);
});

test('report export is bound to the exact current report and consumes local approval', () => {
  assert.match(html, /if\s*\(\s*!reviewRecord\s*\|\|\s*reviewRecord\.reportSnapshot\s*!==\s*report\s*\)\s*return\s*;/);
  assert.match(html, /reviewRecord=null;[\s\S]*برای دریافت دوباره باید بازبینی تازه را از ابتدا ثبت کنید/);
  assert.match(html, /تأیید محلی برای دریافت گزارش آزمایشی/);
});

test('preview does not claim local review is an authorization boundary', () => {
  assert.match(html, /این پیش‌نمایش آفلاین و غیرعملیاتی است/);
  assert.match(html, /این ثبت به‌تنهایی تأیید حقوقی یا مجوز انتشار ایجاد نمی‌کند/);
  assert.match(html, /این پیش‌نمایش صرفاً بخش مربوط به چک فرضی را پوشش می‌دهد/);
});
