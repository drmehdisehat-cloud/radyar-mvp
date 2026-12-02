'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const readme = fs.readFileSync(path.resolve(__dirname, '../README.md'), 'utf8');

test('README does not mislabel chat.html as private while the repository is public', () => {
  assert.match(readme, /مخزن GitHub از نوع Public است/);
  assert.match(readme, /تمام فایل‌های track‌شده و تاریخچه Git برای عموم قابل مشاهده‌اند/);
  assert.match(readme, /فایل آزمایشی `chat\.html`[\s\S]*?خصوصی یا محافظت‌شده محسوب نمی‌شود/);
  assert.doesNotMatch(readme, /صفحه آزمایشی خصوصی `chat\.html`/);
});

test('README explicitly keeps client records and credentials out of the public repository', () => {
  assert.match(readme, /هیچ داده واقعی موکل/);
  assert.match(readme, /رمز، توکن، کلید API یا کلید خصوصی/);
  assert.match(readme, /آن را روی Document Root عمومی بارگذاری نکنید/);
});
