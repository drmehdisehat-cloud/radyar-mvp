// Guard the host handoff runbook against weakening the release boundary.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const doc = fs.readFileSync(
  path.join(__dirname, '..', 'docs', 'iranhost-preview-acceptance-runbook.md'),
  'utf8'
);

test('host runbook requires isolated restore and rejects backup-size-only evidence', () => {
  assert.match(doc, /separate empty database/i);
  assert.match(doc, /Never point a restore command at the production database/i);
  assert.match(doc, /integrity checks/i);
  assert.match(doc, /not restore proof/i);
});

test('host runbook binds destination validation to exact files and hashes', () => {
  assert.match(doc, /public\/index\.html/);
  assert.match(doc, /public\/INTEGRITY\.json/);
  assert.match(doc, /realpath/);
  assert.match(doc, /sha256sum/);
  assert.match(doc, /Reject unexpected files and any mismatch/i);
});

test('host runbook requires real browser and zero-network acceptance before release', () => {
  assert.match(doc, /320 CSS px/);
  assert.match(doc, /zero outbound requests/i);
  assert.match(doc, /previous approval is invalidated/i);
  assert.match(doc, /reviewer identity is authenticated/i);
  assert.match(doc, /no public deployment, no API, no AI chat/i);
});
