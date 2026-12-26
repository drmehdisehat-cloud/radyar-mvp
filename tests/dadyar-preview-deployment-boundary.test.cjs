'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(
  path.join(__dirname, '../dadyar-preview/index.html'),
  'utf8'
);

test('deployable preview is Persian RTL and declares a mobile viewport', () => {
  assert.match(html, /<html[^>]*lang=["']fa["']/i);
  assert.match(html, /<html[^>]*dir=["']rtl["']/i);
  assert.match(html, /<meta[^>]*name=["']viewport["'][^>]*width=device-width/i);
});

test('preview CSP denies every network connection and external resource class', () => {
  const csp = html.match(/http-equiv=(["'])Content-Security-Policy\1[^>]*content=(["'])([\s\S]*?)\2/i);
  assert.ok(csp, 'CSP meta element must exist');
  for (const directive of [
    "default-src 'none'",
    "connect-src 'none'",
    "img-src 'none'",
    "font-src 'none'",
    "object-src 'none'",
    "frame-src 'none'",
    "media-src 'none'",
    "form-action 'none'",
    "base-uri 'none'"
  ]) assert.ok(csp[3].includes(directive), 'missing CSP directive: ' + directive);
});

test('preview contains no executable network client or form submission surface', () => {
  assert.doesNotMatch(html, /\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b|\bEventSource\b|\bsendBeacon\s*\(/i);
  assert.doesNotMatch(html, /<form\b|\bformaction\s*=|\bping\s*=/i);
  assert.doesNotMatch(html, /<script[^>]+src\s*=|<link[^>]+rel=["']stylesheet["'][^>]+href\s*=/i);
});

test('preview clearly labels human review as local and unauthenticated', () => {
  assert.match(html, /بدون احراز هویت/);
  assert.match(html, /هویت بازبین احراز نمی‌شود/);
  assert.match(html, /تأیید حقوقی یا مجوز انتشار ایجاد نمی‌کند/);
});

test('preview refuses to present unverified legal sources as authoritative', () => {
  assert.match(html, /هیچ منبع رسمیِ احراز‌شده/);
  assert.match(html, /هیچ پاسخ یا استناد حقوقی قطعی ارائه نمی‌شود/);
  assert.match(html, /صرفاً شبیه‌سازی آموزشی‌اند/);
});

test('synthetic report export is bound to the exact locally reviewed snapshot and is single-use', () => {
  assert.match(html, /reviewRecord\.reportSnapshot\s*!==\s*report/);
  assert.match(html, /reviewRecord\.decision\s*===\s*'approved'/);
  assert.match(html, /reviewRecord\s*=\s*null/);
  assert.match(html, /برای دریافت دوباره باید بازبینی تازه را از ابتدا ثبت کنید/);
});

test('preview clears interview state on pagehide rather than persisting client matter data', () => {
  assert.match(html, /window\.addEventListener\('pagehide'/);
  assert.match(html, /clearInterviewState\(\)/);
  assert.doesNotMatch(html, /localStorage\.(?:setItem|removeItem)|sessionStorage\.(?:setItem|removeItem)/);
});
