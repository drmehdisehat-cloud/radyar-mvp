'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');

test('public preview keeps all 27 topic hints internal and local-only', () => {
  const script = html.match(/<script>([\\s\\S]*?)<\\/script>/)?.[1] || '';
  const block = script.match(/const topicHints\\s*=\\s*\\[([\\s\\S]*?)\\];/);
  assert.ok(block, 'topicHints declaration exists');
  const ids = [...block[1].matchAll(/"id"\\s*:\\s*"([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, 27, 'exactly 27 internal topic hints are expected');
  assert.equal(new Set(ids).size, 27, 'topic hint identifiers must be unique');
  assert.match(html, /طبقه‌بندی موضوعی فقط به‌صورت محلی و چندموضوعی انجام می‌شود/);
});

test('preview fails closed when verified legal sources and independent review are absent', () => {
  assert.match(html, /officialSourceVerified:\\s*false/);
  assert.match(html, /independentLegalReviewApproved:\\s*false/);
  assert.match(html, /محاسبه مسدود است/);
  assert.match(html, /هیچ منبع رسمیِ احراز‌شده/);
  assert.match(html, /نسخه معتبر در تاریخ واقعه/);
});

test('preview does not send user content to network-capable APIs', () => {
  assert.match(html, /connect-src 'none'/);
  assert.doesNotMatch(html, /\\bfetch\\s*\\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon/);
  assert.doesNotMatch(html, /<form\\b/i);
  assert.match(html, /داده‌های ازپیش‌ساخته؛ بدون ارسال اطلاعات/);
});

test('review receipt is explicitly local, unauthenticated and single-use', () => {
  assert.match(html, /هویت بازبین احراز نمی‌شود/);
  assert.match(html, /اظهار محلی/);
  assert.match(html, /Consume the approval; a fresh review record is required/);
  assert.match(html, /reviewRecord\\.reportSnapshot===report/);
  assert.match(html, /reviewChecklistItems\\.every\\(item=>item\\.checked===true\\)/);
});
