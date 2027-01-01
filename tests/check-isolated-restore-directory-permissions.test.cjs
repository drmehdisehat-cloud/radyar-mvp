'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { assertRestoreEvidence } = require('../scripts/check-isolated-restore-evidence.cjs');

const sha = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');

function fixture(t, prefix) {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  t.after(() => fs.rmSync(base, { recursive: true, force: true }));
  const archive = path.join(base, 'backup.tar.gz');
  const restoredRoot = path.join(base, 'isolated');
  const productionDocumentRoot = path.join(base, 'public_html');
  fs.mkdirSync(restoredRoot);
  fs.mkdirSync(productionDocumentRoot);
  fs.writeFileSync(archive, 'synthetic archive bytes; not a real backup');
  if (process.platform !== 'win32') fs.chmodSync(archive, 0o600);
  const marker = path.join(restoredRoot, 'index.html');
  fs.writeFileSync(marker, '<html>synthetic restored marker</html>');
  return {
    base, archive, restoredRoot, productionDocumentRoot, marker,
    args: {
      archive, restoredRoot, productionDocumentRoot, marker: 'index.html',
      expectedArchiveSha256: sha(archive),
      expectedMarkerSha256: sha(marker)
    }
  };
}

test('trusted directory ancestry permits ordinary private staging paths and still reports no restore proof', t => {
  if (process.platform === 'win32') return t.skip('POSIX O_NOFOLLOW and ownership checks are required');
  const f = fixture(t, 'dadyar-restore-dir-safe-');
  const result = assertRestoreEvidence(f.args);
  assert.equal(result.restore_proven, false);
  assert.equal(result.archive_sha256, sha(f.archive));
  assert.equal(result.restored_marker_sha256, sha(f.marker));
});

test('group/world-writable restored root is rejected even when marker bytes match', t => {
  if (process.platform === 'win32') return t.skip('POSIX permission checks are required');
  const f = fixture(t, 'dadyar-restore-dir-root-write-');
  fs.chmodSync(f.restoredRoot, 0o777);
  assert.throws(() => assertRestoreEvidence(f.args), /restored root directory ancestry must not be group or world writable/);
});

test('group/world-writable production document root is rejected', t => {
  if (process.platform === 'win32') return t.skip('POSIX permission checks are required');
  const f = fixture(t, 'dadyar-restore-dir-production-write-');
  fs.chmodSync(f.productionDocumentRoot, 0o777);
  assert.throws(() => assertRestoreEvidence(f.args), /production document root directory ancestry must not be group or world writable/);
});

test('group/world-writable archive parent is rejected before evidence is accepted', t => {
  if (process.platform === 'win32') return t.skip('POSIX permission checks are required');
  const f = fixture(t, 'dadyar-restore-dir-archive-write-');
  fs.chmodSync(f.base, 0o777);
  assert.throws(() => assertRestoreEvidence(f.args), /archive parent directory ancestry must not be group or world writable/);
});

test('sticky bit is not accepted on the restore target itself', t => {
  if (process.platform === 'win32') return t.skip('POSIX permission checks are required');
  const f = fixture(t, 'dadyar-restore-dir-sticky-');
  fs.chmodSync(f.restoredRoot, 0o1777);
  assert.throws(() => assertRestoreEvidence(f.args), /restored root directory ancestry must not be group or world writable|restored root directory ancestry has an unapproved sticky bit/);
});
