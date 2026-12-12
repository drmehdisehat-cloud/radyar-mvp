'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'dadyar-preview', 'index.html'), 'utf8');

function oneInlineBlock(tag) {
  const all = [...html.matchAll(new RegExp('<' + tag + '\\b[^>]*>([\\s\\S]*?)<\\/' + tag + '>', 'gi'))];
  assert.equal(all.length, 1, 'preview must contain exactly one inline ' + tag + ' block');
  assert.doesNotMatch(all[0][0].slice(0, all[0][0].indexOf('>')), /\b(?:src|href)\s*=/i);
  return all[0][1];
}

function cspValue() {
  const match = html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i);
  assert.ok(match, 'a restrictive CSP meta policy must exist');
  return match[1];
}

test('offline preview CSP hashes match the exact inline bytes', () => {
  const script = oneInlineBlock('script');
  const style = oneInlineBlock('style');
  const csp = cspValue();
  const scriptHash = crypto.createHash('sha256').update(script, 'utf8').digest('base64');
  const styleHash = crypto.createHash('sha256').update(style, 'utf8').digest('base64');

  assert.ok(csp.includes("default-src 'none'"));
  assert.ok(csp.includes("connect-src 'none'"));
  assert.ok(csp.includes("form-action 'none'"));
  assert.ok(csp.includes("img-src 'none'"));
  assert.ok(csp.includes("object-src 'none'"));
  assert.ok(csp.includes("frame-src 'none'"));
  assert.ok(csp.includes("base-uri 'none'"));
  assert.ok(csp.includes("script-src 'sha256-" + scriptHash + "'"), 'script hash must bind the exact script bytes');
  assert.ok(csp.includes("style-src 'sha256-" + styleHash + "'"), 'style hash must bind the exact style bytes');
  assert.doesNotMatch(html, /<(?:script|link)\b[^>]*(?:src|href)\s*=\s*["']https?:/i);
  assert.doesNotMatch(script, /\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b|\bEventSource\b|\bsendBeacon\b/);
  assert.doesNotMatch(script, /\beval\s*\(|\bnew\s+Function\s*\(/);
  assert.doesNotMatch(html, /\son[a-z]+\s*=/i);
  assert.doesNotMatch(html, /(?:href|src)\s*=\s*["\']\s*javascript:/i);
});

test('free question stays open while 27 topic hints remain internal and multi-topic', () => {
  assert.match(html, /<textarea\b[^>]*id="free-question"/);
  assert.match(html, /طبقه‌بندی موضوعی فقط به‌صورت محلی و چندموضوعی انجام می‌شود/);
  const hints = html.match(/const topicHints\s*=\s*\[([\s\S]*?)\n\];/);
  assert.ok(hints, 'internal topic hint table must exist');
  assert.equal((hints[1].match(/"id"\s*:/g) || []).length, 27);
  assert.match(html, /function classifyQuestion\(text\)/);
  assert.match(html, /internalTopicMatches\s*=\s*hasSensitiveIdentifier\s*\?\s*\[\]\s*:\s*classifyQuestion\(freeQuestion\)/);
  assert.doesNotMatch(html, /<select\b[^>]*id="(?:topic|legal-topic|category)"/i);
});

test('absence of verified legal sources is explicit in the page and exported draft', () => {
  assert.match(html, /id="legal-source-status"[^>]*>[\s\S]*?هیچ منبع رسمیِ احراز‌شده/);
  assert.match(html, /متن خام سند و SHA-256/);
  assert.match(html, /پیوند مستقیمِ نسخه قابل استناد/);
  assert.match(html, /نسخه معتبر در تاریخ واقعه/);
  assert.match(html, /بازبینی انسانی مستقل هنوز تکمیل نشده‌اند/);
  assert.match(html, /منابع قانونی: تأییدنشده؛ هیچ استناد قانونی ارائه نمی‌شود/);
  assert.match(html, /انتخاب نسخه قانون بر اساس تاریخ واقعه: انجام نشد/);
});

test('report export is bound to approved local review of the exact report snapshot', () => {
  assert.match(html, /بازبینی محلی توسط انسان \(بدون احراز هویت\)/);
  assert.match(html, /reviewChecklistItems\.length===4/);
  assert.match(html, /reviewRecord\.decision==='approved'/);
  assert.match(html, /reviewRecord\.reportSnapshot===report/);
  assert.match(html, /reviewRecord\.checklist\.every\(item=>item\.checked===true\)/);
  assert.match(html, /downloadButton\.disabled=!exportEligible \|\| !exportAck\.checked \|\| !approvedReview/);
  assert.match(html, /هویت، استقلال یا سمت بازبین احراز نمی‌شود/);
  assert.match(html, /function invalidateDraft\(\)/);
  assert.match(html, /function invalidateHumanReview/);
});

test('simulated legal roles and delay-index source remain visibly unverified', () => {
  assert.match(html, /نقش‌های وکیل، قاضی، دادستان، ضابط و سردفتر[\s\S]*?صرفاً شبیه‌سازی آموزشی‌اند/);
  assert.match(html, /officialSourceVerified:\s*false/);
  assert.match(html, /independentLegalReviewApproved:\s*false/);
  assert.match(html, /data-source-status="transcribed-not-independently-authenticated"/);
  assert.match(html, /منبع داده: تصویر مالک؛ تأیید رسمی و حقوقی نشده است/);
});
