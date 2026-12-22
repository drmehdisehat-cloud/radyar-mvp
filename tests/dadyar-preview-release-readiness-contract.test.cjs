'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');

test('public preview keeps all 27 topic hints internal and local-only', () => {
  const script = html.split('<script>')[1]?.split('</script>')[0] || '';
  const block = script.split('const topicHints =')[1]?.split('];')[0] || '';
  assert.ok(block, 'topicHints declaration exists');
  const ids = [...block.matchAll(/"id"\s*:\s*"([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, 27, 'exactly 27 internal topic hints are expected');
  assert.equal(new Set(ids).size, 27, 'topic hint identifiers must be unique');
  assert.ok(html.includes('طبقه‌بندی موضوعی فقط به‌صورت محلی و چندموضوعی انجام می‌شود'));
});

test('preview fails closed when verified legal sources and independent review are absent', () => {
  assert.ok(html.includes('officialSourceVerified: false'));
  assert.ok(html.includes('independentLegalReviewApproved: false'));
  assert.ok(html.includes('محاسبه مسدود است'));
  assert.ok(html.includes('هیچ منبع رسمیِ احراز‌شده'));
  assert.ok(html.includes('نسخه معتبر در تاریخ واقعه'));
});

test('preview does not send user content to network-capable APIs', () => {
  assert.ok(html.includes("connect-src 'none'"));
  assert.doesNotMatch(html, /\bfetch\s*\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon/);
  assert.doesNotMatch(html, /<form\b/i);
  assert.ok(html.includes('داده‌های ازپیش‌ساخته؛ بدون ارسال اطلاعات'));
});

test('review receipt is explicitly local, unauthenticated and single-use', () => {
  assert.ok(html.includes('هویت بازبین احراز نمی‌شود'));
  assert.ok(html.includes('اظهار محلی'));
  assert.ok(html.includes('Consume the approval; a fresh review record is required'));
  assert.ok(html.includes('reviewRecord.reportSnapshot===report'));
  assert.ok(html.includes('reviewChecklistItems.every(item=>item.checked===true)'));
});

test('preview blocks secondary resource-loading channels', () => {
  assert.doesNotMatch(html, /\\bsrcset\\s*=|\\bposter\\s*=|\\bping\\s*=|\\baction\\s*=|\\bformaction\\s*=|<meta[^>]+http-equiv\\s*=\\s*["']?refresh/i);
  assert.doesNotMatch(html, /@import\\b|url\\s*\\(/i);
  assert.doesNotMatch(html, /serviceWorker\\s*\\.\\s*register\\s*\\(/);
});
