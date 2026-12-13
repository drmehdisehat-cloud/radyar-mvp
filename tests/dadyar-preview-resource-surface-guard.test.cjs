'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');

const networkBearingMarkup = [
  /\\b(?:srcset|imagesrcset|poster|background|ping|action|formaction)\\s*=\\s*["'][^"']*(?:https?:|\\/\\/)/i,
  /<meta\\b[^>]*http-equiv\\s*=\\s*["']?refresh/i,
  /<link\\b[^>]*rel\\s*=\\s*["'][^"']*(?:preconnect|dns-prefetch|prefetch|preload|modulepreload)/i,
  /<iframe\\b|<object\\b|<embed\\b/i
];

const cssNetworkSurface = /@import\\b|url\\s*\\(/i;
const scriptNetworkSurface = /\\b(?:fetch|XMLHttpRequest|sendBeacon|WebSocket|EventSource)\\s*\\(|navigator\\s*(?:\\.\\s*serviceWorker|\\[\\s*['"]serviceWorker['"]\\s*\\])\\s*(?:\\?\\.\\s*(?:register|\\[\\s*['"]register['"]\\s*\\])|\\.\\s*register|\\[\\s*['"]register['"]\\s*\\])/i;

test('offline preview blocks secondary HTML resource and navigation channels', () => {
  for (const pattern of networkBearingMarkup) {
    assert.doesNotMatch(html, pattern);
  }
  const styleBlocks = [...html.matchAll(/<style\\b[^>]*>([\\s\\S]*?)<\\/style>/gi)].map(match => match[1]);
  const scriptBlocks = [...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)].map(match => match[1]);
  for (const css of styleBlocks) assert.doesNotMatch(css, cssNetworkSurface);
  for (const script of scriptBlocks) assert.doesNotMatch(script, scriptNetworkSurface);
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /default-src 'none'/);
});

test('resource-surface guard catches representative non-src URL bypasses', () => {
  const fixtures = [
    '<img srcset="https://example.invalid/a.png 1x">',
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
    const markupHit = networkBearingMarkup.some(pattern => pattern.test(fixture));
    assert.ok(markupHit || cssNetworkSurface.test(fixture) || scriptNetworkSurface.test(fixture),
      'fixture escaped network-surface guard: ' + fixture);
  }
});
