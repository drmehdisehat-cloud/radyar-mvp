'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { verifyPayloadDirectory, gitBlobSha1 } = require('../scripts/verify-public-preview-roundtrip.cjs');

const COMMIT = 'c'.repeat(40);
const HTML = Buffer.from('<!doctype html><p>synthetic preview</p>', 'utf8');

function sha256(bytes) {
  return crypto.createHash('sha256').update(bytes).digest('hex');
}

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-roundtrip-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const payload = path.join(root, 'payload');
  fs.mkdirSync(payload, { mode: 0o700 });
  fs.writeFileSync(path.join(payload, 'index.html'), HTML, { mode: 0o600 });
  const manifest = {
    schema: 'dadyar-public-preview-integrity-v1',
    source_commit: COMMIT,
    workflow_commit: COMMIT,
    source_branch: 'dadyar/ai-chat-private-20261101',
    source_file: 'public/index.html',
    target_subpath: '/dadyar-preview/',
    sha256: sha256(HTML),
    git_blob_sha1: gitBlobSha1(HTML),
    topic_hint_count: 27,
    api_enabled: false,
    public_ai_enabled: false,
    reviewer_authentication: 'not-configured',
    backup_restore_verified: false,
    destination_verified: false,
    deployment_authorized: false,
    notice: 'Integrity only; not deployment authorization.'
  };
  fs.writeFileSync(path.join(payload, 'INTEGRITY.json'), JSON.stringify(manifest), { mode: 0o600 });
  return { root, payload };
}

test('accepts only the two stable regular files extracted from the exact artifact', t => {
  const f = fixture(t);
  const result = verifyPayloadDirectory(f.payload, COMMIT);
  assert.equal(result.verified, true);
  assert.deepEqual(Object.keys(result.files).sort(), ['INTEGRITY.json', 'index.html']);
  for (const name of Object.keys(result.files)) {
    const bytes = fs.readFileSync(path.join(f.payload, name));
    assert.equal(result.files[name].bytes, bytes.length);
    assert.equal(result.files[name].sha256, sha256(bytes));
  }
  assert.equal(result.expected_commit, COMMIT);
  assert.equal(result.deployment_authorized, false);
});

test('rejects additional extracted files and nested directories', t => {
  const f = fixture(t);
  fs.writeFileSync(path.join(f.payload, 'README.txt'), 'not public');
  assert.throws(() => verifyPayloadDirectory(f.payload, COMMIT), /roundtrip_exact_file_allowlist_mismatch/);
});

test('rejects a symlinked extracted file', t => {
  const f = fixture(t);
  const target = path.join(f.root, 'outside.html');
  fs.writeFileSync(target, '<p>outside</p>');
  fs.unlinkSync(path.join(f.payload, 'index.html'));
  fs.symlinkSync(target, path.join(f.payload, 'index.html'));
  assert.throws(() => verifyPayloadDirectory(f.payload, COMMIT), /ELOOP|roundtrip_file_index.html/);
});

test('rejects a hard-link alias even when the directory contains exactly two names', t => {
  const f = fixture(t);
  fs.linkSync(path.join(f.payload, 'index.html'), path.join(f.root, 'outside-hardlink.html'));
  assert.throws(() => verifyPayloadDirectory(f.payload, COMMIT), /hard-link aliases/);
});

test('rejects a symlinked directory or ancestor', t => {
  const f = fixture(t);
  const alias = path.join(f.root, 'payload-alias');
  fs.symlinkSync(f.payload, alias);
  assert.throws(() => verifyPayloadDirectory(alias, COMMIT), /roundtrip_path_contains_symlink/);
});

test('rejects non-canonical, empty and oversized payload files', t => {
  const f = fixture(t);
  assert.throws(() => verifyPayloadDirectory(f.payload + path.sep + '.', COMMIT), /roundtrip_path_must_be_absolute_and_canonical/);
  fs.writeFileSync(path.join(f.payload, 'index.html'), '');
  assert.throws(() => verifyPayloadDirectory(f.payload, COMMIT), /must not be empty/);
  fs.writeFileSync(path.join(f.payload, 'index.html'), Buffer.alloc(1024 * 1024 + 1));
  assert.throws(() => verifyPayloadDirectory(f.payload, COMMIT), /exceeds maximum size/);
});
