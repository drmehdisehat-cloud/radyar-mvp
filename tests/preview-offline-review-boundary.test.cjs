'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'dadyar-preview', 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1] || '';

test('offline preview has no outbound network capability', () => {
  assert.match(html, /connect-src 'none'/);
  assert.doesNotMatch(script, /\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon/);
  assert.match(html, /پیش‌نمایش آفلاین و غیرعملیاتی/);
});

test('review export is bound to the exact report snapshot and one-time approval', () => {
  assert.match(script, /reviewRecord\.reportSnapshot!==report/);
  assert.match(script, /reviewRecord=null/);
  assert.match(script, /برای دریافت دوباره باید بازبینی تازه را از ابتدا ثبت کنید/);
  assert.match(html, /هویت بازبین احراز نمی‌شود/);
});

test('legal-source dependent calculator remains fail-closed', () => {
  assert.match(script, /officialSourceVerified: false/);
  assert.match(script, /independentLegalReviewApproved: false/);
  assert.match(script, /if \(!sourceReleaseAllowed\(\)\)/);
  assert.match(script, /محاسبه مسدود است/);
});

test('preview does not claim authenticated human review or a legal conclusion', () => {
  assert.match(html, /بدون احراز هویت/);
  assert.match(html, /هیچ منبع رسمیِ احراز‌شده/);
  assert.match(html, /پاسخ خودکار حقوقی: ارائه نمی‌شود/);
});

test('free-form Persian question is bounded, accessible, and honest about preview scope', () => {
  assert.match(html, /<textarea id="free-question"[^>]*maxlength="300"/);
  assert.match(html, /aria-describedby="free-question-scope-note free-question-counter"/);
  assert.match(html, /<output id="free-question-counter" for="free-question">/);
  assert.match(html, /این پیش‌نمایش صرفاً بخش مربوط به چک فرضی را پوشش می‌دهد و سایر موضوعات را تحلیل حقوقی نمی‌کند/);
  assert.match(script, /free-question-counter/);
  assert.match(script, /۳۰۰/);
});

test('free-form intake never copies raw question into the downloadable report and blocks sensitive identifiers', () => {
  assert.match(script, /پرسش آزاد: متن خام پرسش در گزارش درج نمی‌شود/);
  assert.match(script, /hasSensitiveIdentifier/);
  assert.match(script, /hasSensitiveIdentifier\s*\?/);
  assert.match(script, /شناسه حساس احتمالی در پرسش آزاد وجود دارد/);
  assert.match(script, /دریافت گزارش غیرفعال است/);
});


test('free-form question is discarded before report assembly and pagehide clears the interview', () => {
  const discardAt = script.indexOf("freeQuestion='';");
  const reportAt = script.indexOf("report=['");
  assert.notEqual(discardAt, -1, 'raw question reference must be explicitly discarded');
  assert.notEqual(reportAt, -1, 'report assembly must remain present');
  assert.ok(discardAt < reportAt, 'raw question must be discarded before report assembly');
  const reportAssembly = script.slice(reportAt, script.indexOf("].join('\\n');", reportAt));
  assert.doesNotMatch(reportAssembly, /freeQuestion(Field)?\.value|freeQuestion\s*\+/);
  assert.match(script, /window\.addEventListener\('pagehide',[\s\S]*?clearInterviewState\(\)/);
  assert.match(script, /function clearInterviewState\([\s\S]*?free-question'\)\.value\s*=\s*''/);
});


test('pending or rejected human review can never authorize report download', () => {
  assert.match(script, /reviewRecord\.decision==='approved'/);
  assert.match(script, /downloadButton\.disabled=!exportEligible \|\| !exportAck\.checked \|\| !approvedReview/);
  assert.match(script, /decision==='approved'[\s\S]*?بازبینی رد شد؛ دریافت گزارش غیرفعال باقی می‌ماند/);
});

test('editing reviewer identity, decision, note, or checklist invalidates prior approval', () => {
  assert.match(script, /reviewerName\.addEventListener\('input',\(\)=>invalidateHumanReview\(\)\)/);
  assert.match(script, /reviewDecision\.addEventListener\('change',\(\)=>invalidateHumanReview\(\)\)/);
  assert.match(script, /reviewNote\.addEventListener\('input',\(\)=>invalidateHumanReview\(\)\)/);
  assert.match(script, /reviewChecklistItems\.forEach\(item=>item\.addEventListener\('change',\(\)=>invalidateHumanReview\(/);
});
