'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');

const networkBearingMarkup = [
  /\b(?:srcset|imagesrcset|poster|background|ping|action|formaction)\s*=\s*["'][^"']*(?:https?:|\/\/)/i,
  /<meta\b[^>]*http-equiv\s*=\s*["']?refresh/i,
  /<link\b[^>]*rel\s*=\s*["'][^"']*(?:preconnect|dns-prefetch|prefetch|preload|modulepreload)/i,
  /<iframe\b|<object\b|<embed\b/i
];

const cssNetworkSurface = /@import\b|url\s*\(/i;
const scriptNetworkSurface = /\b(?:fetch|XMLHttpRequest|sendBeacon|WebSocket|EventSource)\s*\(|navigator\s*(?:\.\s*serviceWorker|\[\s*['"]serviceWorker['"]\s*\])\s*(?:\?\.\s*(?:register|\[\s*['"]register['"]\s*\])|\.\s*register|\[\s*['"]register['"]\s*\])/i;

test('offline preview blocks secondary HTML resource and navigation channels', () => {
  for (const pattern of networkBearingMarkup) {
    assert.doesNotMatch(html, pattern);
  }
  const styleBlocks = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(match => match[1]);
  const scriptBlocks = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(match => match[1]);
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


test('cheque report export is gated by a fresh local review of the exact report', () => {
  assert.match(html, /<button[^>]*id="download"[^>]*disabled/i);
  assert.match(html, /<button[^>]*id="record-review"[^>]*disabled/i);
  assert.match(html, /<input[^>]*type="checkbox"[^>]*id="export-ack"|<input[^>]*id="export-ack"[^>]*type="checkbox"/i);
  assert.match(html, /id="review-decision"[^>]*>[\s\S]*?<option value="pending"/i);
  assert.match(html, /id="review-checklist"[\s\S]*?<input type="checkbox"/i);

  // The browser must bind approval to the exact report snapshot and all four
  // review checks, not merely to a user-controlled "approved" select value.
  assert.match(html, /reviewRecord\.decision==='approved'/);
  assert.match(html, /reviewRecord\.reportSnapshot===report/);
  assert.match(html, /reviewRecord\.checklist\.length===4/);
  assert.match(html, /reviewRecord\.checklist\.every\(item=>item\.checked===true\)/);
  assert.match(html, /downloadButton\.disabled=!exportEligible \|\| !exportAck\.checked \|\| !approvedReview/);
  assert.match(html, /if\(!reviewRecord \|\| reviewRecord\.reportSnapshot!==report\)return/);
});

test('case changes invalidate prior approval and keep export disabled', () => {
  assert.match(html, /function invalidateHumanReview\([\s\S]*?reviewRecord=null/);
  assert.match(html, /function invalidateDraft\([\s\S]*?reviewRecord=null/);
  assert.match(html, /reviewChecklistItems\.forEach\(item=>item\.addEventListener\('change',\(\)=>invalidateHumanReview/);
  assert.match(html, /for\(const answer of document\.querySelectorAll\('#interview select'\)\) answer\.addEventListener\('change',invalidateDraft\)/);
  assert.match(html, /document\.getElementById\('free-question'\)\.addEventListener\('input',invalidateDraft\)/);
});
