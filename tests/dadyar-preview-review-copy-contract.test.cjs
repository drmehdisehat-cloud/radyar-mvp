'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const html = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');

test('offline preview describes the reviewer label as fixed synthetic text', () => {
  assert.match(html, /برچسب نمایشی «بازبین آزمون» ثابت و غیرقابل ویرایش است/);
  assert.doesNotMatch(html, /بازبین می‌تواند نام/);
  assert.match(html, /id="reviewer-name"[^>]*value="بازبین آزمون" readonly/);
  assert.match(html, /هویت یا سمت بازبین احراز نمی‌شود/);
  assert.match(html, /تأیید محلی برای دریافت گزارش آزمایشی/);
  assert.match(html, /دریافت گزارش آزمایشی \(بازبینی محلی\)/);
});

test('copy-only preview edit preserves exact inline CSP hashes', () => {
  const csp = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/);
  assert.ok(csp, 'CSP meta tag is required');
  for (const tag of ['style', 'script']) {
    const inline = html.match(new RegExp('<' + tag + '>([\\s\\S]*?)</' + tag + '>'));
    assert.ok(inline, 'inline ' + tag + ' block is required');
    const digest = crypto.createHash('sha256').update(inline[1], 'utf8').digest('base64');
    assert.ok(csp[1].includes(tag + "-src 'sha256-" + digest + "'"),
      tag + ' CSP hash must match exact inline bytes');
  }
});
