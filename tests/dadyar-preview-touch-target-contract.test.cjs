// Mobile touch-target regression for the offline Dadyar preview.
// This is a source-level contract; Chromium device emulation remains the runtime gate.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(
  path.join(__dirname, '..', 'dadyar-preview', 'index.html'),
  'utf8'
);
const css = html.match(/<style>([\\s\\S]*?)<\\/style>/i)?.[1] || '';

function ruleFor(selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\$&');
  const match = css.match(new RegExp('(?:^|})\\s*' + escaped + '\\s*\\{([^}]*)\\}', 'm'));
  assert.ok(match, 'missing mobile control rule: ' + selector);
  return match[1];
}

test('primary buttons and selects preserve a 44px minimum touch target', () => {
  for (const selector of ['button,select']) {
    assert.match(ruleFor(selector), /min-height\\s*:\\s*44px/i);
  }
});

test('free-question and reviewer text inputs preserve a 44px minimum touch target', () => {
  const rule = ruleFor('#free-question,#reviewer-name,#review-note,#delay-principal,#event-date');
  assert.match(rule, /min-height\\s*:\\s*44px/i);
  assert.match(rule, /width\\s*:\\s*100%/i);
});

test('checkbox controls remain large enough for touch interaction', () => {
  const rule = ruleFor('input[type=checkbox]');
  assert.match(rule, /min-width\\s*:\\s*22px/i);
  assert.match(rule, /min-height\\s*:\\s*22px/i);
});
