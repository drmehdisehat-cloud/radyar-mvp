// Security contract for the public, offline-only Dadyar preview.
// This is a static guard; browser/network tests remain required for release.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(
  path.join(__dirname, '..', 'dadyar-preview', 'index.html'),
  'utf8'
);

test('public preview has a deny-by-default CSP and no network-capable script APIs', () => {
  const csp = html.match(/<meta\b[^>]*http-equiv="Content-Security-Policy"[^>]*content="([^"]+)"/i);
  assert.ok(csp, 'CSP meta tag must exist');
  for (const directive of [
    "default-src 'none'",
    "connect-src 'none'",
    "form-action 'none'",
    "base-uri 'none'",
    "script-src",
    "style-src"
  ]) assert.ok(csp[1].includes(directive), 'missing CSP directive: ' + directive);

  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
    .map(match => match[1]).join('\n');
  assert.ok(scripts.length > 0, 'inline preview script must exist');

  const forbidden = [
    [/\bfetch\s*\(/, 'fetch'],
    [/\bXMLHttpRequest\b/, 'XMLHttpRequest'],
    [/\bWebSocket\b/, 'WebSocket'],
    [/\bEventSource\b/, 'EventSource'],
    [/\bnavigator\s*\.\s*sendBeacon\b/, 'sendBeacon'],
    [/\bserviceWorker\s*\.\s*register\b/, 'service worker registration'],
    [/\bimportScripts\s*\(/, 'importScripts'],
    [/\b(?:localStorage|sessionStorage|indexedDB)\b/, 'persistent browser storage']
  ];
  for (const [pattern, label] of forbidden) {
    assert.doesNotMatch(scripts, pattern, 'offline preview must not use ' + label);
  }

  assert.doesNotMatch(html, /<script\b[^>]*\bsrc\s*=/i, 'no external script may be loaded');
  assert.doesNotMatch(html, /<link\b[^>]*\brel=["']stylesheet["'][^>]*\bhref\s*=/i,
    'no external stylesheet may be loaded');
});

test('report export is gated by a fresh local review bound to the current report', () => {
  assert.match(html, /id=["']download["'][^>]*disabled/i,
    'download must start disabled');
  assert.match(html, /if\s*\(!reviewRecord\s*\|\|\s*reviewRecord\.reportSnapshot\s*!==\s*report\)\s*return/,
    'download must require a review record for the exact current report');
  assert.match(html, /reviewRecord\s*=\s*null/,
    'review state must be cleared when a new draft is generated or state is reset');
  assert.match(html, /هویت بازبین احراز نمی‌شود/,
    'the preview must disclose that local reviewer identity is not authenticated');
  assert.match(html, /connect-src 'none'/,
    'this test covers an offline preview, not a remotely authenticated review workflow');
});


test('offline review requires an approved decision and all four checked items for the exact report', () => {
  assert.match(html, /reviewChecklistComplete\(\)[\s\S]*?reviewChecklistItems\.length===4[\s\S]*?every\(item=>item\.checked===true\)/,
    'all four review checklist items must be checked');
  assert.match(html, /approvedReview=Boolean\(reviewRecord && reviewRecord\.decision==='approved' && reviewRecord\.reportSnapshot===report/,
    'only an approved review bound to the current report may unlock export');
  assert.match(html, /reviewDecision\.value\)/,
    'the selected review decision must be captured');
  assert.match(html, /decision==='approved'[\s\S]*?بازبینی انسانی با اظهار بازبین ثبت شد[\s\S]*?:[\s\S]*?بازبینی رد شد؛ دریافت گزارش غیرفعال باقی می‌ماند/,
    'a rejected review must remain non-exportable');
  assert.match(html, /هویت بازبین در این نسخه آفلاین احراز نمی‌شود/,
    'local review must not be represented as authenticated identity');
});
