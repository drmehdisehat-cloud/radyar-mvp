'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');
const script = html.match(/<script>([\\s\\S]*?)<\\/script>/)?.[1] || '';

test('offline reviewer label is fixed synthetic text, not a user-asserted identity', () => {
  const field = html.match(/<input id="reviewer-name"[^>]*>/)?.[0];
  assert.ok(field, 'reviewer label field must exist');
  assert.match(field, /\\breadonly\\b/, 'the offline preview must not accept a real reviewer name');
  assert.match(field, /aria-readonly="true"/);
  assert.match(field, /value="بازبین آزمون"/);
  assert.match(html, /برچسب بازبین \\(فقط داده ساختگی؛ نام واقعی وارد نکنید\\)/);
});

test('local approval copy explicitly denies reviewer identity authentication', () => {
  assert.match(html, /هویت بازبین در این نسخه آفلاین احراز نمی‌شود/);
  assert.match(html, /ثبت بازبینی در این صفحه محلی است و هویت بازبین احراز نمی‌شود/);
  assert.match(script, /ثبت بازبینی انسانی \\(اظهار محلی؛ هویت احراز نشده\\)/);
  assert.match(script, /این اظهار محلی است و تأیید حقوقی یا احراز هویت محسوب نمی‌شود/);
});

test('offline preview cannot turn the synthetic reviewer label into a remote identity check', () => {
  const forbidden = [
    /\\bfetch\\s*\\(/,
    /\\bXMLHttpRequest\\b/,
    /\\bWebSocket\\b/,
    /\\bEventSource\\b/,
    /\\b(?:localStorage|sessionStorage|indexedDB)\\b/,
    /\\bdocument\\s*\\.\\s*cookie\\b/
  ];
  for (const pattern of forbidden) assert.doesNotMatch(script, pattern);
  assert.match(html, /connect-src 'none'/);
});
