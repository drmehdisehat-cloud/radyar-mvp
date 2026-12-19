'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const previewPath = path.join(__dirname, '../dadyar-preview/index.html');
const html = fs.readFileSync(previewPath, 'utf8');

test('public preview is explicitly offline and denies network egress', () => {
  assert.match(html, /Content-Security-Policy/);
  assert.match(html, /default-src 'none'/);
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /form-action 'none'/);
  assert.doesNotMatch(html, /\b(?:fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon)\s*(?:\(|\.)/);
});

test('public preview has a mobile viewport and accessible narrow-screen controls', () => {
  assert.match(html, /name="viewport"[^>]*content="width=device-width,initial-scale=1"/);
  assert.match(html, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(html, /min-height:\s*44px/);
  assert.match(html, /focus-visible/);
  assert.match(html, /dir="rtl"/);
});

test('public preview supports free-form local question intake without claiming broad legal coverage', () => {
  assert.match(html, /id="free-question"/);
  assert.match(html, /maxlength="300"/);
  assert.match(html, /طبقه‌بندی موضوعی فقط به‌صورت محلی و چندموضوعی انجام می‌شود/);
  assert.match(html, /صرفاً بخش مربوط به چک فرضی را پوشش می‌دهد/);
});

test('public preview keeps simulated legal roles and source limitations explicit', () => {
  for (const role of ['وکیل', 'قاضی', 'دادستان', 'ضابط', 'سردفتر']) assert.ok(html.includes('<option>' + role + '</option>'));
  assert.match(html, /هیچ منبع رسمیِ احراز‌شده/);
  assert.match(html, /نسخه معتبر در تاریخ واقعه/);
  assert.match(html, /صرفاً شبیه‌سازی آموزشی/);
});

test('public preview labels local reviewer as unauthenticated and requires an explicit acknowledgement', () => {
  assert.match(html, /هویت بازبین احراز نمی‌شود/);
  assert.match(html, /id="review-checklist"/);
  assert.match(html, /id="export-ack"/);
  assert.match(html, /id="record-review"/);
  assert.match(html, /id="download"[^>]*disabled/);
});
