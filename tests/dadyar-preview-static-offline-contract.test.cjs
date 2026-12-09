'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const htmlPath = path.resolve(__dirname, '../dadyar-preview/index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

function sha256Csp(value) {
  return 'sha256-' + crypto.createHash('sha256').update(value, 'utf8').digest('base64');
}

test('Dadyar preview is a noindex, Persian RTL, default-deny offline document', () => {
  assert.match(html, /<html\\s+lang="fa"\\s+dir="rtl"/i);
  assert.match(html, /name="robots"\\s+content="noindex,nofollow,noarchive"/i);
  assert.match(html, /name="viewport"[^>]*width=device-width/i);
  const policy = html.match(/http-equiv="Content-Security-Policy"\\s+content="([^"]+)"/i);
  assert.ok(policy, 'CSP meta policy is required');
  assert.match(policy[1], /default-src 'none'/);
  assert.match(policy[1], /connect-src 'none'/);
  assert.match(policy[1], /object-src 'none'/);
  assert.match(policy[1], /base-uri 'none'/);
  assert.doesNotMatch(policy[1], /unsafe-inline|unsafe-eval/);
});

test('inline script and stylesheet are pinned by the exact CSP hashes', () => {
  const policy = html.match(/http-equiv="Content-Security-Policy"\\s+content="([^"]+)"/i)[1];
  const style = html.match(/<style>([\\s\\S]*?)<\\/style>/i);
  const script = html.match(/<script>([\\s\\S]*?)<\\/script>/i);
  assert.ok(style, 'inline stylesheet missing');
  assert.ok(script, 'inline script missing');
  assert.ok(policy.includes(sha256Csp(style[1])), 'stylesheet CSP hash does not match source');
  assert.ok(policy.includes(sha256Csp(script[1])), 'script CSP hash does not match source');
});

test('free-text routing remains local and exposes exactly 27 internal topic hints', () => {
  assert.match(html, /id="free-question"/);
  assert.match(html, /طبقه‌بندی موضوعی فقط به‌صورت محلی و چندموضوعی/);
  const hints = html.match(/const topicHints\\s*=\\s*\\[([\\s\\S]*?)\\n\\];/);
  assert.ok(hints, 'topicHints array missing');
  assert.equal((hints[1].match(/"id"\\s*:/g) || []).length, 27);
  assert.doesNotMatch(hints[1], /https?:|fetch\\s*\\(/i);
});

test('preview source contains no browser network, cookie or persistent-storage APIs', () => {
  const scripts = [...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/gi)].map(match => match[1]).join('\\n');
  assert.doesNotMatch(scripts, /\\bfetch\\s*\\(|\\bXMLHttpRequest\\b|\\bWebSocket\\b|navigator\\.sendBeacon|document\\.cookie|localStorage|sessionStorage/);
  assert.doesNotMatch(html, /<(?:script|link)[^>]+(?:src|href)=["']https?:/i);
});

test('synthetic cheque report requires a current approved local review and one-shot export', () => {
  for (const id of ['free-question', 'reviewer-name', 'review-decision', 'review-note',
    'review-check-facts', 'review-check-conflicts', 'review-check-sources',
    'review-check-privacy', 'export-ack', 'record-review', 'download']) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  assert.match(html, /id="local-review-warning"/);
  assert.match(html, /reviewRecord\\.decision===['"]approved['"]/);
  assert.match(html, /reviewRecord\\.reportSnapshot===report/);
  assert.match(html, /reviewChecklistComplete/);
  assert.match(html, /if\\(!report \\|\\| downloadButton\\.disabled\\)return/);
  assert.match(html, /URL\\.revokeObjectURL/);
  assert.match(html, /بازبین.*احراز نمی‌شود|هویت.*احراز نمی‌شود/);
});

test('legal-source limits and simulated professional roles are explicit', () => {
  assert.match(html, /هیچ منبع رسمیِ احراز‌شده/);
  assert.match(html, /نسخه معتبر در تاریخ واقعه/);
  assert.match(html, /بازبینی انسانی مستقل/);
  assert.match(html, /صرفاً شبیه‌سازی آموزشی/);
  assert.match(html, /اطلاعات واقعی وارد نکنید/);
});
