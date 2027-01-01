'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(
  path.join(__dirname, '..', 'dadyar-preview', 'index.html'),
  'utf8'
);
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
const script = scripts.map(match => match[1]).join('\n');

test('preview export requires an explicitly approved local review', () => {
  assert.match(script, /reviewRecord\.decision\s*===\s*['"]approved['"]/);
  assert.match(script, /reviewRecord\.reportSnapshot\s*===\s*report/);
  assert.match(script, /!\['approved','rejected'\]\.includes\(reviewDecision\.value\)/);
});

test('preview export requires all four review checklist items', () => {
  assert.match(script, /reviewChecklistItems\.length\s*===\s*4/);
  assert.match(script, /reviewChecklistItems\.every\(item\s*=>\s*item\.checked\s*===\s*true\)/);
});

test('changing the review invalidates its prior approval record', () => {
  assert.match(script, /function invalidateHumanReview\([\s\S]*?reviewRecord\s*=\s*null/);
  assert.match(script, /reviewDecision\.addEventListener\(['"]change['"],\s*\(\)\s*=>\s*invalidateHumanReview\(\)\)/);
  assert.match(script, /reviewNote\.addEventListener\(['"]input['"],\s*\(\)\s*=>\s*invalidateHumanReview\(\)\)/);
});

test('preview export consumes the approval and requires a fresh review', () => {
  assert.match(script, /reviewRecord\s*=\s*null;[\s\S]*?exportAck\.checked\s*=\s*false/);
  assert.match(html, /هویت بازبین احراز نمی‌شود/);
  assert.match(html, /connect-src 'none'/);
});

test('preview remains offline and does not claim authenticated human review', () => {
  assert.match(html, /اظهار محلی/);
  assert.match(html, /هویت، سمت یا استقلال مرا احراز نمی‌کند/);
  assert.doesNotMatch(script, /fetch\s*\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon\s*\(/);
});
