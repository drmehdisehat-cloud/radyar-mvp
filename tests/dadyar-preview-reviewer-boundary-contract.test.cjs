'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(
  path.join(__dirname, '../dadyar-preview/index.html'),
  'utf8'
);

test('public preview clearly separates local reviewer acknowledgement from authenticated approval', () => {
  assert.match(html, /id="reviewer-name"[^>]*readonly[^>]*aria-readonly="true"/);
  assert.match(html, /بازبینی محلی توسط انسان \(بدون احراز هویت\)/);
  assert.match(html, /هویت، سمت یا استقلال مرا احراز نمی‌کند/);
  assert.match(html, /احراز هویت مستقل و ثبت سروریِ امضاشده/);
});

test('public preview keeps the synthetic cheque workflow offline and source-unverified', () => {
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /default-src 'none'/);
  assert.match(html, /هیچ منبع رسمیِ احراز‌شده/);
  assert.match(html, /صرفاً داده‌های ازپیش‌ساخته/);
  assert.doesNotMatch(html, /\bfetch\s*\(|XMLHttpRequest|new WebSocket\s*\(/);
});

test('free-text intake remains local and the 27-topic classifier is only a hint', () => {
  assert.match(html, /id="free-question"/);
  const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1] || '';
  const hints = script.match(/const topicHints = \[([\s\S]*?)\n\];/)?.[1] || '';
  assert.equal((hints.match(/"id"\s*:/g) || []).length, 27);
  assert.match(html, /طبقه‌بندی موضوعی فقط به‌صورت محلی و چندموضوعی انجام می‌شود/);
});
