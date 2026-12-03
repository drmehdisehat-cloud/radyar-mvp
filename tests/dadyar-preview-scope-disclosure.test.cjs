'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(
  path.join(__dirname, '../dadyar-preview/index.html'),
  'utf8'
);
const script = html.match(/<script>([\\s\\S]*?)<\\/script>/)?.[1] || '';
const hints = script.match(/const topicHints = \\[([\\s\\S]*?)\\n\\];/)?.[1] || '';
const ids = [...hints.matchAll(/"id"\\s*:\\s*"([^"]+)"/g)].map(match => match[1]);

test('preview clearly limits the 27 topic hints to local classification, not legal analysis', () => {
  assert.equal(ids.length, 27, 'exactly 27 topic hints must be present');
  assert.equal(new Set(ids).size, 27, 'topic hint identifiers must be unique');
  assert.match(html, /طبقه‌بندی موضوعی فقط به‌صورت محلی و چندموضوعی انجام می‌شود/);
  assert.match(html, /این پیش‌نمایش صرفاً بخش مربوط به چک فرضی را پوشش می‌دهد و سایر موضوعات را تحلیل نمی‌کند/);
});

test('preview must not imply verified legal sources or an authenticated reviewer', () => {
  assert.match(html, /هیچ منبع رسمیِ احراز‌شده برای پاسخ حقوقی وجود ندارد/);
  assert.match(html, /هویت بازبین احراز نمی‌شود/);
  assert.match(html, /این ثبت به‌تنهایی تأیید حقوقی یا مجوز انتشار ایجاد نمی‌کند/);
});

test('free-text intake remains offline and cannot submit to a remote API', () => {
  assert.match(html, /id="free-question"/);
  assert.match(html, /default-src 'none'/);
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /form-action 'none'/);
  assert.doesNotMatch(html, /\\bfetch\\s*\\(|XMLHttpRequest|WebSocket|EventSource|navigator\\s*\\.\\s*sendBeacon|serviceWorker\\s*\\.\\s*register|importScripts\\s*\\(/i);
  assert.doesNotMatch(html, /<form\\b|<script\\b[^>]*\\bsrc\\s*=|<iframe\\b|<img\\b[^>]*\\bsrc\\s*=/i);
  assert.doesNotMatch(html, /https?:\\/\\//i, 'preview must not embed remote HTTP(S) endpoints');
});
