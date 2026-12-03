'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ticket = fs.readFileSync(
  path.join(__dirname, '../docs/IRANHOST-SANDBOX-TICKET-FA.md'),
  'utf8'
);

test('owner ticket is scoped to the exact hosting account and identifies the actual panel', () => {
  assert.match(ticket, /mehdisehat\.ir/);
  assert.match(ticket, /cPanel، SolidCP/);
  assert.match(ticket, /قالب واقعی آرشیو/);
  assert.match(ticket, /ابزار Restore و نسخه آن/);
});

test('owner ticket requires byte-level backup evidence and a genuinely isolated restore', () => {
  assert.match(ticket, /اندازه دقیق فایل برحسب بایت/);
  assert.match(ticket, /SHA-256/);
  assert.match(ticket, /Document Root تولید/);
  assert.match(ticket, /realpath/);
  assert.match(ticket, /دیتابیس و کاربر جداگانه/);
  assert.match(ticket, /Restore درجا روی حساب تولید/);
  assert.match(ticket, /کد خروج صفر/);
  assert.match(ticket, /SELECT 1/);
});

test('owner ticket requires a restricted HTTPS staging origin and exact preview path', () => {
  assert.match(ticket, /مبدأ HTTPS محدود و غیرتولیدی/);
  assert.match(ticket, /\/dadyar-preview\//);
  assert.match(ticket, /Cache-Control: no-store/);
  assert.match(ticket, /frame-ancestors 'none'/);
});

test('owner ticket explicitly forbids production changes and credential disclosure', () => {
  assert.match(ticket, /هیچ Restore، کپی فایل/);
  assert.match(ticket, /تغییر DNS/);
  assert.match(ticket, /دیتابیس تولید/);
  assert.match(ticket, /هیچ رمز، کد یک‌بارمصرف یا کلید خصوصی/);
  assert.match(ticket, /اطلاعات موکل/);
  assert.doesNotMatch(ticket, /(?:password\s*=|Bearer\s+[A-Za-z0-9._-]{16,}|sk-proj-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{20,})/i);
});
