'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');
const script = [...html.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/gi)]
  .map(match => match[1]).join('\\n');

function element(id) {
  const escaped = id.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');
  return html.match(new RegExp('<([a-z][a-z0-9]*)\\b(?=[^>]*\\bid=["\\']' + escaped + '["\\'])[^>]*>', 'i'))?.[0] || '';
}

test('the shipped public preview, not only the experimental fixture, has a mobile viewport and offline CSP', () => {
  assert.match(html, /<meta\\s+name=["']viewport["']\\s+content=["']width=device-width/i);
  const csp = html.match(/http-equiv=["']Content-Security-Policy["']\\s+content=["']([^"']+)/i)?.[1] || '';
  for (const directive of ["default-src 'none'", "connect-src 'none'", "form-action 'none'", "base-uri 'none'", "worker-src 'none'"]) {
    assert.ok(csp.includes(directive), 'missing CSP directive: ' + directive);
  }
  assert.doesNotMatch(csp, /unsafe-inline|unsafe-eval|https?:/i);
});

test('public preview exposes the synthetic cheque flow and free Persian question field', () => {
  for (const id of ['free-question', 'generate', 'result', 'report', 'download', 'export-ack']) {
    assert.ok(element(id), 'missing public preview control: ' + id);
  }
  assert.match(html, /صرفاً داده‌های ازپیش‌ساخته/);
  assert.match(html, /اطلاعات واقعی وارد نکنید/);
  assert.match(html, /طبقه‌بندی موضوعی فقط به‌صورت محلی/);
});

test('public preview makes the human review explicitly local and unauthenticated', () => {
  for (const id of ['reviewer-name', 'review-decision', 'review-note', 'review-check-facts', 'review-check-conflicts', 'review-check-sources', 'review-check-privacy', 'record-review']) {
    assert.ok(element(id), 'missing human-review control: ' + id);
  }
  assert.match(html, /هویت یا سمت بازبین احراز نمی‌شود/);
  assert.match(html, /هویت، استقلال یا سمت بازبین احراز نمی‌شود/);
  assert.match(html, /ثبت سروریِ امضاشده/);
  assert.match(element('record-review'), /\\bdisabled\\b/);
  assert.match(element('download'), /\\bdisabled\\b/);
  assert.match(element('review-decision'), /value=["']pending["']/);
});

test('public preview script contains no network-capable browser APIs or external form targets', () => {
  for (const pattern of [
    /\\bfetch\\s*\\(/, /\\bXMLHttpRequest\\b/, /\\bWebSocket\\b/,
    /\\bEventSource\\b/, /navigator\\s*\\.\\s*sendBeacon\\b/,
    /serviceWorker\\s*\\.\\s*register\\b/, /\\bimportScripts\\s*\\(/
  ]) assert.doesNotMatch(script, pattern, 'network-capable API found: ' + pattern);
  assert.doesNotMatch(html, /<form\\b[^>]*\\baction\\s*=/i);
  assert.doesNotMatch(html, /<(?:script|iframe|img|link)\\b[^>]*\\b(?:src|href)\\s*=\\s*["']https?:/i);
});

test('public preview clearly refuses to present unverified law as an authoritative answer', () => {
  assert.match(html, /هیچ منبع رسمیِ احراز‌شده/);
  assert.match(html, /هیچ پاسخ یا استناد حقوقی قطعی ارائه نمی‌شود/);
  assert.match(html, /صرفاً شبیه‌سازی آموزشی/);
});
