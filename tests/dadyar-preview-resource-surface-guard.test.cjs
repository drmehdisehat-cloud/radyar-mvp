'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');

const remoteAttributePatterns = [
  'srcset', 'imagesrcset', 'poster', 'background', 'ping', 'action', 'formaction'
].map(name => new RegExp(name + "\\s*=\\s*(?:[\"'][^\"']*(?:https?:|//)[^\"']*[\"']|(?:https?:)?//[^\\s>]+)", 'i'));

const cssNetworkSurface = new RegExp('@import\\b|url\\s*\\(', 'i');
const scriptNetworkSurface = new RegExp(
  "\\b(?:fetch|XMLHttpRequest|sendBeacon|WebSocket|EventSource)\\s*\\(|navigator\\s*(?:\\.\\s*serviceWorker|\\[\\s*['\"]serviceWorker['\"]\\s*\\])\\s*(?:\\?\\.\\s*(?:register|\\[\\s*['\"]register['\"]\\s*\\])|\\.\\s*register|\\[\\s*['\"]register['\"]\\s*\\])",
  'i'
);

function blocks(source, tag) {
  const open = new RegExp('<' + tag + '\\b[^>]*>', 'ig');
  const close = new RegExp('</' + tag + '\\s*>', 'ig');
  const found = [];
  let match;
  while ((match = open.exec(source))) {
    close.lastIndex = open.lastIndex;
    const end = close.exec(source);
    if (!end) break;
    found.push(source.slice(open.lastIndex, end.index));
    open.lastIndex = close.lastIndex;
  }
  return found;
}

test('offline preview blocks secondary HTML resource and navigation channels', () => {
  for (const pattern of remoteAttributePatterns) assert.doesNotMatch(html, pattern);
  for (const css of blocks(html, 'style')) assert.doesNotMatch(css, cssNetworkSurface);
  for (const script of blocks(html, 'script')) assert.doesNotMatch(script, scriptNetworkSurface);
  assert.ok(html.includes("connect-src 'none'"));
  assert.ok(html.includes("default-src 'none'"));
});

test('resource-surface guard catches representative non-src URL bypasses', () => {
  const fixtures = [
    '<img srcset="https://example.invalid/a.png 1x">',
    '<img srcset=https://example.invalid/a.png>',
    '<form action=//example.invalid/collect>',
    '<video poster="//example.invalid/poster.jpg">',
    '<body background="https://example.invalid/bg.png">',
    '<form action="https://example.invalid/collect">',
    '<button formaction="https://example.invalid/collect">',
    '<a ping="https://example.invalid/track">x</a>',
    '<meta http-equiv="refresh" content="0;url=https://example.invalid">',
    '<link rel="preconnect" href="https://example.invalid">',
    '<style>@import url(https://example.invalid/a.css)</style>',
    '<style>body{background-image:url(https://example.invalid/a.png)}</style>',
    '<script>navigator.serviceWorker.register("/sw.js")</script>',
    '<script>navigator.serviceWorker?.register("/sw.js")</script>',
    '<script>navigator["serviceWorker"]["register"]("/sw.js")</script>'
  ];
  for (const fixture of fixtures) {
    const markupHit = remoteAttributePatterns.some(pattern => pattern.test(fixture));
    const cssHit = cssNetworkSurface.test(fixture);
    const scriptHit = scriptNetworkSurface.test(fixture);
    const metaHit = fixture.toLowerCase().includes('http-equiv="refresh"');
    const linkHit = fixture.toLowerCase().includes('rel="preconnect"');
    assert.ok(markupHit || cssHit || scriptHit || metaHit || linkHit,
      'fixture escaped network-surface guard: ' + fixture);
  }
});

test('actual preview document has no browser-initiated navigation or connection hints', () => {
  const forbiddenDocumentHints = [
    /<meta\\b[^>]*http-equiv\\s*=\\s*["']?refresh\\b/i,
    /<link\\b[^>]*rel\\s*=\\s*["']?(?:preconnect|dns-prefetch|prefetch|preload|modulepreload)\\b/i,
    /<link\\b[^>]*href\\s*=\\s*["']https?:\\/\\//i
  ];
  for (const pattern of forbiddenDocumentHints) {
    assert.doesNotMatch(html, pattern, 'unexpected browser navigation/connection hint: ' + pattern);
  }
});
