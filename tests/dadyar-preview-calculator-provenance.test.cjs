'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');

test('delay-damages calculator never presents transcribed owner indices as verified official data', () => {
  const match = html.match(/<section id="delay-damages-calculator"([^>]*)>/);
  assert.ok(match, 'calculator section exists');
  const attrs = match[1];
  assert.match(attrs, /data-source-status="transcribed-not-independently-authenticated"/);
  assert.match(attrs, /data-legal-review-status="not-reviewed"/);
  assert.match(attrs, /data-base-year-status="inferred-from-1395-average-100-in-owner-image; not-independently-verified"/);
  assert.match(html, /از تصویر ارسالی مالک رونویسی شده‌اند/);
  assert.match(html, /هنوز با جدول رسمی بانک مرکزی تطبیق مستقل نشده‌اند/);
  assert.match(html, /پیش از استفاده قضایی، جدول رسمی، سال پایه، متن معتبر رأی وحدت رویه ۸۵۰ و تاریخ اعتبار باید بررسی و تأیید انسانی شوند/);
});

test('calculator refuses to imply legal eligibility or extrapolate missing months', () => {
  assert.match(html, /نه تعیین مبلغ قانونی یا احراز استحقاق خسارت/);
  assert.match(html, /برای سال‌های دیگر یا ماه‌های فاقد شاخص، عدد حدس زده نمی‌شود/);
  assert.match(html, /مبدأ قانونی ماده ۵۲۲ یا شرایط مطالبه را تعیین نمی‌کند/);
});
