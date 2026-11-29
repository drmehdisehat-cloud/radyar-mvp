'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const test = require('node:test');
const assert = require('node:assert/strict');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');
const one = (tag) => {
  const matches = [...html.matchAll(new RegExp('<' + tag + '>([\\s\\S]*?)</' + tag + '>', 'g'))];
  assert.equal(matches.length, 1, 'expected exactly one inline ' + tag);
  return matches[0][1];
};
const script = one('script');
const style = one('style');
const sha256Base64 = (value) => crypto.createHash('sha256').update(value, 'utf8').digest('base64');

test('document is Persian RTL, mobile-aware, unindexed, and default-deny', () => {
  assert.match(html, /<html lang="fa" dir="rtl">/);
  assert.match(html, /name="viewport" content="width=device-width,initial-scale=1"/);
  assert.match(html, /name="robots" content="noindex,nofollow,noarchive"/);
  assert.match(html, /default-src 'none'/);
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /form-action 'none'/);
  assert.match(html, /base-uri 'none'/);
  assert.doesNotMatch(html, /<script\\b[^>]*\\bsrc\\s*=/i);
  assert.doesNotMatch(html, /<link\\b[^>]*\\bhref\\s*=/i);
});

test('CSP hashes exactly bind the inline script and stylesheet', () => {
  assert.ok(html.includes("script-src 'sha256-" + sha256Base64(script) + "'"));
  assert.ok(html.includes("style-src 'sha256-" + sha256Base64(style) + "'"));
});

test('preview has no network or persistent browser-storage code path', () => {
  for (const api of ['fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon']) {
    assert.doesNotMatch(script, new RegExp('\\\\b' + api + '\\\\b'));
  }
  for (const store of ['localStorage', 'sessionStorage', 'indexedDB', 'caches']) {
    assert.doesNotMatch(script, new RegExp('\\\\b' + store + '\\\\b'));
  }
  assert.doesNotMatch(script, /document\\.cookie/);
});

test('free-text topic hints remain internal and cover exactly 27 domains', () => {
  assert.match(html, /id="free-question"/);
  assert.match(html, /طبقه‌بندی موضوعی فقط به‌صورت محلی و چندموضوعی انجام می‌شود/);
  const match = script.match(/const topicHints = (\\[[\\s\\S]*?\\]);/);
  assert.ok(match, 'topic hint list missing');
  const hints = JSON.parse(match[1]);
  assert.equal(hints.length, 27);
  assert.equal(new Set(hints.map((item) => item.id)).size, 27);
  assert.match(script, /Internal-only multi-topic hints/);
});

test('review is explicitly local and unauthenticated; only an approved matching report can export', () => {
  assert.match(html, /بازبینی محلی توسط انسان \\(بدون احراز هویت\\)/);
  assert.match(html, /هویت یا سمت بازبین احراز نمی‌شود/);
  assert.match(html, /id="reviewer-name"[^>]*readonly/);
  assert.match(html, /id="download" disabled/);
  assert.match(script, /reviewRecord\\.decision==='approved'/);
  assert.match(script, /reviewRecord\\.reportSnapshot===report/);
  assert.match(script, /reviewRecord\\.checklist\\.length===4/);
  assert.match(script, /reviewRecord\\.checklist\\.every\\(item=>item\\.checked===true\\)/);
  assert.match(script, /ثبت بازبینی انسانی \\(اظهار محلی؛ هویت احراز نشده\\)/);
});

test('report export is one-shot and its local review record is invalidated after download', () => {
  assert.match(script, /downloadButton\\.disabled=!exportEligible \\|\\| !exportAck\\.checked \\|\\| !approvedReview/);
  assert.match(script, /reviewRecord=null;\\s*exportAck\\.checked=false/);
  assert.match(script, /URL\\.revokeObjectURL\\(url\\)/);
});

test('legal limitations and simulated roles are disclosed; mobile controls meet touch sizing', () => {
  assert.match(html, /هیچ منبع رسمیِ احراز‌شده/);
  assert.match(html, /هیچ پاسخ یا استناد حقوقی قطعی ارائه نمی‌شود/);
  assert.match(html, /صرفاً شبیه‌سازی آموزشی/);
  assert.match(html, /min-height:44px/);
  assert.match(html, /prefers-reduced-motion:reduce/);
  assert.match(html, /اطلاعات واقعی وارد نکنید/);
});
