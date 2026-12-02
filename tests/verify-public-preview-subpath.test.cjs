'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { verifyPublicPreviewSubpath } = require('../scripts/verify-public-preview-subpath.cjs');

const SOURCE = path.resolve(__dirname, '../dadyar-preview/index.html');

function gitBlobSha(bytes) {
  const hash = crypto.createHash('sha1');
  hash.update('blob ' + bytes.length + String.fromCharCode(0));
  hash.update(bytes);
  return hash.digest('hex');
}

function makeDirectory(directory, mode = 0o700) {
  fs.mkdirSync(directory, { recursive: true, mode });
  fs.chmodSync(directory, mode);
}

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-public-subpath-'));
  fs.chmodSync(root, 0o700);
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));

  const productionRoot = path.join(root, 'public_html');
  const previewDirectory = path.join(productionRoot, 'dadyar-preview');
  makeDirectory(productionRoot);
  makeDirectory(previewDirectory);
  const destination = path.join(previewDirectory, 'index.html');
  fs.copyFileSync(SOURCE, destination);
  fs.chmodSync(destination, 0o644);

  const bytes = fs.readFileSync(SOURCE);
  return {
    root,
    source: SOURCE,
    productionRoot,
    previewDirectory,
    destination,
    expectedBlob: gitBlobSha(bytes)
  };
}

test('accepts only the exact reviewed HTML at the dedicated public subpath', t => {
  const f = fixture(t);
  const result = verifyPublicPreviewSubpath(f.source, f.destination, f.productionRoot, f.expectedBlob);

  assert.equal(result.matched, true);
  assert.equal(result.destination_mode, 'dedicated-public-subpath');
  assert.equal(result.destination_within_dedicated_preview_directory, true);
  assert.equal(result.preview_directory_entries.length, 1);
  assert.equal(result.source_blob_sha1, f.expectedBlob);
  assert.equal(result.source_sha256, result.destination_sha256);
});

test('rejects non-canonical paths even when path resolution would reach the expected file', t => {
  const f = fixture(t);
  const nonCanonical = path.join(f.productionRoot, 'unused', '..', 'dadyar-preview', 'index.html');
  assert.throws(
    () => verifyPublicPreviewSubpath(f.source, nonCanonical, f.productionRoot, f.expectedBlob),
    /destination path must be canonical/
  );
});

test('rejects any extra file in the dedicated public directory', t => {
  const f = fixture(t);
  fs.writeFileSync(path.join(f.previewDirectory, '.htaccess'), 'synthetic');
  assert.throws(
    () => verifyPublicPreviewSubpath(f.source, f.destination, f.productionRoot, f.expectedBlob),
    /dedicated preview directory must contain only index.html/
  );
});

test('rejects a destination whose bytes differ from the reviewed source', t => {
  const f = fixture(t);
  fs.appendFileSync(f.destination, Buffer.from('synthetic tamper'));
  assert.throws(
    () => verifyPublicPreviewSubpath(f.source, f.destination, f.productionRoot, f.expectedBlob),
    /public destination differs from reviewed source/
  );
});

test('rejects a placeholder or mismatched source Git blob pin', t => {
  const f = fixture(t);
  assert.throws(
    () => verifyPublicPreviewSubpath(f.source, f.destination, f.productionRoot, '0'.repeat(40)),
    /expected reviewed source Git blob SHA-1 required/
  );
  assert.throws(
    () => verifyPublicPreviewSubpath(f.source, f.destination, f.productionRoot, '1'.repeat(40)),
    /source differs from pinned reviewed Git blob/
  );
});

test('rejects a symlinked preview directory', t => {
  const f = fixture(t);
  const realDirectory = path.join(f.root, 'real-preview');
  fs.renameSync(f.previewDirectory, realDirectory);
  fs.symlinkSync(realDirectory, f.previewDirectory, 'dir');
  assert.throws(
    () => verifyPublicPreviewSubpath(f.source, f.destination, f.productionRoot, f.expectedBlob),
    /destination path must not contain symlinks|preview directory path must not contain symlinks/
  );
});

test('rejects a symlinked destination file', t => {
  const f = fixture(t);
  fs.unlinkSync(f.destination);
  fs.symlinkSync(f.source, f.destination);
  assert.throws(
    () => verifyPublicPreviewSubpath(f.source, f.destination, f.productionRoot, f.expectedBlob),
    /destination path must not contain symlinks|destination must be a regular file/
  );
});

test('rejects a hard-linked destination alias to the reviewed source', t => {
  const f = fixture(t);
  const localSource = path.join(f.root, 'source', 'index.html');
  makeDirectory(path.dirname(localSource));
  fs.copyFileSync(SOURCE, localSource);
  fs.unlinkSync(f.destination);
  fs.linkSync(localSource, f.destination);
  assert.throws(
    () => verifyPublicPreviewSubpath(localSource, f.destination, f.productionRoot, f.expectedBlob),
    /public destination must not have hard-link aliases/
  );
});

test('rejects a destination outside the exact production document-root subpath', t => {
  const f = fixture(t);
  const elsewhere = path.join(f.root, 'elsewhere', 'dadyar-preview', 'index.html');
  makeDirectory(path.dirname(elsewhere));
  fs.copyFileSync(SOURCE, elsewhere);
  fs.chmodSync(elsewhere, 0o644);
  assert.throws(
    () => verifyPublicPreviewSubpath(f.source, elsewhere, f.productionRoot, f.expectedBlob),
    /public destination must be exactly DOCUMENT_ROOT\/dadyar-preview\/index.html/
  );
});

test('rejects group/world-writable preview directory and special permission bits', t => {
  if (process.platform === 'win32') return t.skip('POSIX ownership and mode semantics are unavailable');
  const f = fixture(t);
  fs.chmodSync(f.previewDirectory, 0o777);
  assert.throws(
    () => verifyPublicPreviewSubpath(f.source, f.destination, f.productionRoot, f.expectedBlob),
    /preview directory ancestor must not be group or world writable/
  );
  fs.chmodSync(f.previewDirectory, 0o2700);
  assert.throws(
    () => verifyPublicPreviewSubpath(f.source, f.destination, f.productionRoot, f.expectedBlob),
    /preview directory ancestor must not have setuid or setgid bits/
  );
});

test('rejects group/world-writable and special-bit public destination files', t => {
  if (process.platform === 'win32') return t.skip('POSIX ownership and mode semantics are unavailable');
  const f = fixture(t);
  fs.chmodSync(f.destination, 0o666);
  assert.throws(
    () => verifyPublicPreviewSubpath(f.source, f.destination, f.productionRoot, f.expectedBlob),
    /public destination must not be group or world writable/
  );
  fs.chmodSync(f.destination, 0o4644);
  assert.throws(
    () => verifyPublicPreviewSubpath(f.source, f.destination, f.productionRoot, f.expectedBlob),
    /public destination must not have special permission bits/
  );
});
