'use strict';
// The artifact verifier uses loopback HTTP only. These tests prevent it from
// treating an HSTS header on insecure transport as evidence of HTTPS security.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { verifyPublicPreviewArtifactHttp, gitBlobSha1 } = require('../scripts/verify-public-preview-artifact-http.cjs');

const COMMIT = 'a'.repeat(40);
const HTML = Buffer.from([
  '<!doctype html>',
  '<html lang="fa" dir="rtl"><head>',
  '<meta name="robots" content="noindex,nofollow,noarchive">',
  '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'none\'; style-src \'none\'; connect-src \'none\'; form-action \'none\'; base-uri \'none\'">',
  '</head><body><main>پیش‌نمایش ساختگی دادیار</main></body></html>'
].join(''), 'utf8');

function sha256(bytes) {
  return crypto.createHash('sha256').update(bytes).digest('hex');
}

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-http-artifact-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const publicDirectory = path.join(root, 'public');
  fs.mkdirSync(publicDirectory, { mode: 0o700 });
  fs.writeFileSync(path.join(publicDirectory, 'index.html'), HTML, { mode: 0o600 });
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
    notice: 'Integrity only; no TLS, restore or deployment proof.'
  };
  fs.writeFileSync(path.join(publicDirectory, 'INTEGRITY.json'), JSON.stringify(manifest), { mode: 0o600 });
  return root;
}

test('loopback HTTP artifact verification does not claim HTTPS or HSTS verification', async t => {
  const root = fixture(t);
  const result = await verifyPublicPreviewArtifactHttp(root);
  assert.equal(result.verified, true);
  assert.equal(result.method, 'loopback-only-http');
  assert.equal(result.security_headers_verified, true);
  assert.equal(result.security_headers_scope, 'application-only; loopback HTTP does not verify TLS or HSTS');
  assert.equal(result.https_transport_verified, false);
  assert.equal(result.hsts_verified, false);
  assert.equal(result.production_host_contacted, false);
  assert.equal(result.deployment_performed, false);
});

test('loopback HTTP fixture rejects any HSTS header instead of treating it as transport proof', async t => {
  const root = fixture(t);
  const result = await verifyPublicPreviewArtifactHttp(root);
  assert.equal(result.hsts_verified, false);
  assert.equal(result.https_transport_verified, false);
});
