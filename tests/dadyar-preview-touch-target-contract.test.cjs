// Mobile touch-target regression for the offline Dadyar preview.
// Chromium device emulation remains the runtime gate; this guards CSS regressions.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'dadyar-preview', 'index.html'), 'utf8');
const css = html.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || '';

test('buttons and selects retain a 44px minimum touch target', () => {
  assert.match(css, /button,select\{[^}]*min-height:44px/i);
});

test('free question and reviewer fields retain full-width 44px targets', () => {
  assert.match(css, /#free-question,#reviewer-name,#review-note,#delay-principal,#event-date\{[^}]*width:100%[^}]*min-height:44px/i);
});

test('checkbox controls retain at least 22px dimensions', () => {
  assert.match(css, /input\[type=checkbox\]\{[^}]*min-width:22px[^}]*min-height:22px/i);
});
