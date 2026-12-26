'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');

test('1405 delay calculator remains blocked until both source and legal review approvals are pinned', () => {
  assert.match(html, /officialSourceVerified:\s*false/);
  assert.match(html, /independentLegalReviewApproved:\s*false/);
  assert.match(html, /SOURCE_APPROVALS\.officialSourceVerified === true/);
  assert.match(html, /SOURCE_APPROVALS\.independentLegalReviewApproved === true/);
  assert.match(html, /if \(!sourceReleaseAllowed\(\)\)\s*\{\s*calculateButton\.disabled = true;/);
  assert.match(html, /محاسبه مسدود است: شاخص‌ها هنوز با سند رسمی تطبیق و توسط بازبین حقوقی تأیید نشده‌اند/);
});

test('calculator does not treat owner-transcribed indices as authenticated legal source data', () => {
  assert.match(html, /data-source-status="transcribed-not-independently-authenticated"/);
  assert.match(html, /data-legal-review-status="not-reviewed"/);
  assert.match(html, /ارقام فروردین تا مهر ۱۴۰۵ از تصویر ارسالی مالک رونویسی شده‌اند/);
  assert.match(html, /جدول رسمی بانک مرکزی تطبیق مستقل نشده‌اند/);
});
