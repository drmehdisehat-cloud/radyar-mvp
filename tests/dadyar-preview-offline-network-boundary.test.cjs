'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');

test('offline preview has a fail-closed network boundary', () => {
  const csp = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/i)?.[1] || '';
  for (const directive of [
    "default-src 'none'",
    "connect-src 'none'",
    "form-action 'none'",
    "base-uri 'none'",
    "object-src 'none'",
    "frame-src 'none'",
    "worker-src 'none'"
  ]) assert.ok(csp.includes(directive), 'missing CSP directive: ' + directive);
  assert.doesNotMatch(csp, /unsafe-inline|unsafe-eval|https?:/i);

  const scripts = [...html.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/gi)].map(match => match[1]);
  assert.ok(scripts.length > 0, 'inline application script must exist');
  const application = scripts.join('\\n');
  for (const pattern of [
    /\\bfetch\\s*\\(/,
    /\\bXMLHttpRequest\\b/,
    /\\bWebSocket\\b/,
    /\\bEventSource\\b/,
    /navigator\\s*\\.\\s*sendBeacon\\b/,
    /serviceWorker\\s*\\.\\s*register\\b/,
    /\\bimportScripts\\s*\\(/
  ]) assert.doesNotMatch(application, pattern, 'network-capable API found: ' + pattern);

  assert.doesNotMatch(html, /<form\\b[^>]*\\baction\\s*=/i);
  assert.doesNotMatch(html, /<(?:script|iframe|img|link)\\b[^>]*\\b(?:src|href)\\s*=\\s*["']https?:/i);
});
