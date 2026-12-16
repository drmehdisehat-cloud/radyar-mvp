// Static network-egress guard for the public offline preview.
// This complements the CSP and browser smoke test; it is not a substitute for
// observing the deployed page's network log.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(
  path.join(__dirname, '..', 'dadyar-preview', 'index.html'),
  'utf8'
);

test('offline preview has no executable network transport calls', () => {
  const script = [...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/g)]
    .map(match => match[1]).join('\\n');
  assert.ok(script.length > 0, 'inline preview script exists');
  const forbidden = [
    [/\\bfetch\\s*\\(/, 'fetch'],
    [/\\bXMLHttpRequest\\b/, 'XMLHttpRequest'],
    [/\\bWebSocket\\b/, 'WebSocket'],
    [/\\bEventSource\\b/, 'EventSource'],
    [/\\bsendBeacon\\s*\\(/, 'sendBeacon'],
    [/\\bimportScripts\\s*\\(/, 'importScripts']
  ];
  for (const [pattern, name] of forbidden) {
    assert.doesNotMatch(script, pattern, name + ' must not be used');
  }
});

test('offline preview keeps restrictive network and form CSP directives', () => {
  const csp = html.match(/Content-Security-Policy[^>]*content="([^"]+)"/i)?.[1] || '';
  assert.match(csp, /connect-src 'none'/);
  assert.match(csp, /form-action 'none'/);
  assert.match(csp, /default-src 'none'/);
});
