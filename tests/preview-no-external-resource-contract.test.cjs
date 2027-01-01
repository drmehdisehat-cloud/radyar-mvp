'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');

test('offline preview contains no external resource or navigation endpoints', () => {
  assert.match(html, /default-src 'none'; connect-src 'none'/);
  assert.match(html, /form-action 'none'; base-uri 'none'/);
  assert.doesNotMatch(html, /<\s*(?:script|link|img|iframe|frame|object|embed|audio|video|source)\b[^>]*(?:src|href|data)\s*=/i);
  assert.doesNotMatch(html, /<\s*form\b[^>]*\baction\s*=/i);
  // Inspect CSS only. JavaScript's URL.createObjectURL is a local Blob download,
  // not a CSS resource fetch, and must not trigger this stylesheet contract.
  const styles = [...html.matchAll(/<style(?:\s[^>]*)?>([\s\S]*?)<\/style>/gi)]
    .map(match => match[1]).join('\n');
  assert.doesNotMatch(styles, /@import\s/i);
  assert.doesNotMatch(styles, /url\s*\(\s*['"]?(?:https?:|\/\/|data:|javascript:)/i);
});

test('inline preview code does not expose browser network primitives', () => {
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
    .map(match => match[1]).join('\n');
  for (const pattern of [
    /\bfetch\s*\(/,
    /\bXMLHttpRequest\b/,
    /\bWebSocket\b/,
    /\bEventSource\b/,
    /\bsendBeacon\s*\(/
  ]) assert.doesNotMatch(scripts, pattern);
});
