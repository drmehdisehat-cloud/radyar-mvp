'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'dadyar-preview', 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1] || '';

test('the 27-domain keyword catalogue remains advisory metadata, not legal routing', () => {
  assert.match(script, /Local keyword hints only\. They never determine legal rights, routes or outcomes\./);
  const match = script.match(/const topicHints = (\[[\s\S]*?\n\]);/);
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
  assert.match(html, /این پیش‌نمایش صرفاً بخش مربوط به چک فرضی را پوشش می‌دهد و سایر موضوعات را تحلیل حقوقی نمی‌کند/);
  assert.match(html, /هیچ منبع رسمیِ احراز‌شده/);
  assert.match(html, /پاسخ خودکار حقوقی: ارائه نمی‌شود/);
  assert.match(script, /Local keyword hints only/);
  assert.doesNotMatch(script, /topicHints[^;]{0,500}(?:legalConclusion|courtRoute|competentCourt|legalAdvice)/);
});

test('multi-topic classifier returns every matching domain for one free-text question', () => {
  const start = script.indexOf('const topicHints = [');
  const end = script.indexOf("const roleSimulationNotice=", start);
  assert.ok(start >= 0 && end > start, 'inspectable classifier catalogue and helpers must exist');
  const source = script.slice(start, end) + '\n;({ classifyQuestion, describeTopicScope })';
  const api = require('node:vm').runInNewContext(source, {}, { timeout: 1000 });
  const matches = api.classifyQuestion('چک تضمینی مرتبط با اجاره و مهریه');
  const ids = matches.map(item => item.id);
  assert.ok(ids.includes('instruments'));
  assert.ok(ids.includes('property'));
  assert.ok(ids.includes('family'));
  assert.match(api.describeTopicScope(matches, 'چک تضمینی مرتبط با اجاره و مهریه'), /چندموضوعی/);
});

test('topic classifier normalizes Arabic/Persian letter variants and plural spacing', () => {
  const start = script.indexOf('const topicHints = [');
  const end = script.indexOf("const roleSimulationNotice=", start);
  const api = require('node:vm').runInNewContext(script.slice(start, end) + '\n;({ classifyQuestion })', {}, { timeout: 1000 });
  const matches = api.classifyQuestion('چك‌های تضمینی و اجاره‌ها');
  assert.ok(matches.some(item => item.id === 'instruments' && item.matches.includes('چک تضمینی')));
  assert.ok(matches.some(item => item.id === 'property' && item.matches.includes('اجاره')));
});

test('topic classifier uses token boundaries and does not match embedded substrings', () => {
  const start = script.indexOf('const topicHints = [');
  const end = script.indexOf("const roleSimulationNotice=", start);
  const api = require('node:vm').runInNewContext(script.slice(start, end) + '\n;({ classifyQuestion })', {}, { timeout: 1000 });
  assert.equal(api.classifyQuestion('تشک نو خریدم').length, 0, 'embedded substring must not match a topic hint');
});
