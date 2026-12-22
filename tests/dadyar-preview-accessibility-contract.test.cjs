'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');

test('Persian preview exposes mobile viewport and RTL document semantics', () => {
  assert.match(html, /<html lang="fa" dir="rtl">/);
  assert.match(html, /<meta name="viewport" content="width=device-width,initial-scale=1">/);
});

test('preview element identifiers are unique and every explicit label resolves', () => {
  const ids = [...html.matchAll(/\\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size, 'duplicate id breaks label and assistive-technology references');
  const targets = new Set(ids);
  const labels = [...html.matchAll(/<label\\b[^>]*\\bfor="([^"]+)"/g)].map(match => match[1]);
  assert.ok(labels.length > 0, 'explicit form labels are expected');
  for (const target of labels) assert.ok(targets.has(target), 'label target does not exist: ' + target);
});

test('keyboard focus remains visibly indicated for interactive controls', () => {
  assert.match(html, /:focus-visible\\s*\\{/);
  assert.match(html, /outline:\\s*3px\\s+solid/);
});
