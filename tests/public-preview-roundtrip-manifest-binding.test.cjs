'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { verifyPayloadDirectory, gitBlobSha1 } = require('../scripts/verify-public-preview-roundtrip.cjs');

const COMMIT = 'e22e288d060e49cf63316d80741cbdbe83de6be2';
const HTML = Buffer.from('<!doctype html><html lang="fa" dir="rtl"><title>پیش‌نمایش ساختگی</title></html>\n', 'utf8');

function sha256(bytes) {
  return crypto.createHash('sha256').update(bytes).digest('hex');
}

function makeFixture(t, overrides = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-roundtrip-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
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
    notice: 'Integrity only; not deployment authorization.',
    ...overrides
  };
  fs.writeFileSync(path.join(root, 'index.html'), HTML, { mode: 0o600 });
  fs.writeFileSync(path.join(root, 'INTEGRITY.json'), JSON.stringify(manifest), { mode: 0o600 });
  return { root, manifest };
}

test('roundtrip verifies exact payload, source commit, HTML SHA-256 and Git blob SHA-1', t => {
  const { root } = makeFixture(t);
  const result = verifyPayloadDirectory(root, COMMIT);
  assert.equal(result.verified, true);
  assert.equal(result.expected_commit, COMMIT);
  assert.equal(result.files['index.html'].sha256, sha256(HTML));
  assert.equal(result.files['index.html'].git_blob_sha1, gitBlobSha1(HTML));
  assert.deepEqual(result.expected_files, ['INTEGRITY.json', 'index.html']);
  assert.equal(result.deployment_authorized, false);
});

test('roundtrip rejects an artifact bound to another source commit', t => {
  const { root } = makeFixture(t);
  assert.throws(() => verifyPayloadDirectory(root, 'f'.repeat(40)), /roundtrip_source_commit_mismatch/);
});

test('roundtrip rejects HTML bytes that no longer match the manifest', t => {
  const { root } = makeFixture(t);
  fs.appendFileSync(path.join(root, 'index.html'), '<!-- changed -->');
  assert.throws(() => verifyPayloadDirectory(root, COMMIT), /roundtrip_html_sha256_mismatch/);
});

test('roundtrip rejects a mismatched Git blob pin even when SHA-256 matches', t => {
  const { root } = makeFixture(t, { git_blob_sha1: '0'.repeat(40) });
  assert.throws(() => verifyPayloadDirectory(root, COMMIT), /roundtrip_html_git_blob_sha1_mismatch/);
});

test('roundtrip rejects duplicate JSON keys instead of accepting parser-dependent values', t => {
  const { root, manifest } = makeFixture(t);
  const valid = JSON.stringify(manifest);
  const duplicate = valid.replace('{', '{"source_commit":"' + COMMIT + '",');
  fs.writeFileSync(path.join(root, 'INTEGRITY.json'), duplicate);
  assert.throws(() => verifyPayloadDirectory(root, COMMIT), /duplicate_json_key:source_commit/);
});

test('roundtrip refuses release flags, API enablement or public AI enablement', t => {
  for (const overrides of [
    { deployment_authorized: true },
    { backup_restore_verified: true },
    { destination_verified: true },
    { api_enabled: true },
    { public_ai_enabled: true }
  ]) {
    const { root } = makeFixture(t, overrides);
    assert.throws(() => verifyPayloadDirectory(root, COMMIT));
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('roundtrip rejects any extra file in the public artifact', t => {
  const { root } = makeFixture(t);
  fs.writeFileSync(path.join(root, 'README.txt'), 'must not ship');
  assert.throws(() => verifyPayloadDirectory(root, COMMIT), /roundtrip_exact_file_allowlist_mismatch/);
});

test('roundtrip requires a full nonzero expected commit pin', t => {
  const { root } = makeFixture(t);
  assert.throws(() => verifyPayloadDirectory(root, ''), /roundtrip_expected_commit_required/);
});

test('push workflow supplies the exact commit pin to the downloaded-artifact verifier', t => {
  const workflow = fs.readFileSync(path.join(__dirname, '..', '.github/workflows/public-preview-review-artifact.yml'), 'utf8');
  assert.match(workflow, /EXPECTED_COMMIT: \$\{\{ github\.sha \}\}/);
  assert.match(workflow, /node scripts\/verify-public-preview-roundtrip\.cjs "\$PAYLOAD_DIR"/);
});
