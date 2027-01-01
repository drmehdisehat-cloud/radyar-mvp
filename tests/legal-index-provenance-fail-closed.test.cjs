// Fail-closed provenance contract for the 1405 delay-damages index.
// The owner's image is transcription evidence, not an authenticated primary source.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const status = fs.readFileSync(path.join(root, 'docs/1405-delay-index-source-status.md'), 'utf8');
const preview = fs.readFileSync(path.join(root, 'dadyar-preview/index.html'), 'utf8');

test('1405 index remains explicitly unauthenticated until primary-source verification', () => {
  assert.match(status, /رونویسی‌شده از تصویر مالک؛ تأییدنشده/);
  assert.match(status, /primarySourceVerified.*false/);
  assert.match(status, /humanReviewStatus.*pending/);
  assert.match(status, /useInLegalAnswers.*false/);
  assert.match(status, /دریافت اصل جدول یا نامه رسمی بانک مرکزی/);
  assert.match(status, /تعیین تکلیف تعارض خرداد/);
});

test('secondary publications and owner transcription cannot silently become legal authority', () => {
  assert.match(status, /منبع رسمی یا تأیید مستقل نیست/);
  assert.match(status, /قابلیت مقایسه نامعلوم است/);
  assert.match(status, /نباید خروجی را به‌عنوان مبلغ قطعی قابل استناد قضایی معرفی کند/);
  assert.match(preview, /منبع.*تأیید|تأیید.*منبع|تأییدنشده/);
});

test('preview remains offline and the index calculator stays fail-closed', () => {
  assert.match(preview, /connect-src 'none'/);
  assert.match(preview, /شاخص.*تأیید|تأیید.*شاخص|منبع.*رسمی/);
  assert.match(status, /محاسبه‌گر پیش‌نمایش همچنان.*مسدود است/);
});
