'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'dadyar-preview', 'index.html'), 'utf8');
const script = html.match(/<script>([\\s\\S]*?)<\\/script>/)?.[1] || '';

test('the 27-domain keyword catalogue remains advisory metadata, not legal routing', () => {
  assert.match(script, /Local keyword hints only\\. They never determine legal rights, routes or outcomes\\./);
  const match = script.match(/const topicHints = (\\[[\\s\\S]*?\\n\\]);/);
  assert.ok(match, 'topic hint catalogue must remain explicit and inspectable');
  const hints = JSON.parse(match[1]);
  assert.equal(hints.length, 27, 'expected the agreed 27 topic hints');
  for (const hint of hints) {
    assert.deepEqual(Object.keys(hint).sort(), ['id', 'keywords']);
    assert.ok(typeof hint.id === 'string' && hint.id.length > 0);
    assert.ok(Array.isArray(hint.keywords) && hint.keywords.length > 0);
    assert.ok(hint.keywords.every(word => typeof word === 'string' && word.trim()));
  }
});

test('topic hints cannot silently expand the cheque-only preview into legal advice', () => {
  assert.match(html, /این پیش‌نمایش صرفاً بخش مربوط به چک فرضی را پوشش می‌دهد و سایر موضوعات را تحلیل نمی‌کند/);
  assert.match(html, /هیچ منبع رسمیِ احراز‌شده/);
  assert.match(html, /پاسخ خودکار حقوقی: ارائه نمی‌شود/);
  assert.match(script, /Local keyword hints only/);
  assert.doesNotMatch(script, /topicHints[^;]{0,500}(?:legalConclusion|courtRoute|competentCourt|legalAdvice)/);
});
