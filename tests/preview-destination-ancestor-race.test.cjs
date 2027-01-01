'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { verifyPreview } = require('../scripts/verify-preview-destination.cjs');

function fixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-destination-race-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const production = path.join(dir, 'production-root');
  const sourceDir = path.join(dir, 'reviewed-source');
  const stagingParent = path.join(dir, 'staging');
  const previewDir = path.join(stagingParent, 'dadyar-preview');
  fs.mkdirSync(production);
  fs.mkdirSync(sourceDir);
  fs.mkdirSync(previewDir, { recursive: true });
  const source = path.join(sourceDir, 'index.html');
  const destination = path.join(previewDir, 'index.html');
  const html = '<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; connect-src \'none\'; form-action \'none\'"><input id="export-ack"><button id="download" disabled>Download</button>';
  fs.writeFileSync(source, html);
  fs.writeFileSync(destination, html);
  const blob = crypto.createHash('sha1')
    .update('blob ' + Buffer.byteLength(html) + String.fromCharCode(0))
    .update(html)
    .digest('hex');
  return { dir, production, source, destination, previewDir, blob };
}

test('destination verifier detects ancestor metadata mutation during the destination read', t => {
  if (process.platform === 'win32') return t.skip('POSIX directory metadata policy is not portable to Windows');
  const f = fixture(t);
  assert.equal(verifyPreview(f.source, f.destination, f.production, f.blob).matched, true);

  const originalOpenSync = fs.openSync;
  const originalReadSync = fs.readSync;
  const descriptorPaths = new Map();
  let mutated = false;
  fs.openSync = function(file, ...args) {
    const fd = originalOpenSync.call(fs, file, ...args);
    descriptorPaths.set(fd, path.resolve(file));
    return fd;
  };
  fs.readSync = function(fd, ...args) {
    const count = originalReadSync.call(fs, fd, ...args);
    if (descriptorPaths.get(fd) === f.destination && count === 0 && !mutated) {
      const transient = path.join(f.previewDir, '.transient-directory-entry');
      fs.writeFileSync(transient, 'synthetic');
      fs.unlinkSync(transient);
      mutated = true;
    }
    return count;
  };
  try {
    assert.throws(
      () => verifyPreview(f.source, f.destination, f.production, f.blob),
      /destination directory ancestry changed during read/
    );
    assert.equal(mutated, true, 'the race fixture must mutate the destination parent after its file was opened');
  } finally {
    fs.openSync = originalOpenSync;
    fs.readSync = originalReadSync;
  }
});
