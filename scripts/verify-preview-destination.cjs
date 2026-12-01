'use strict';
// Offline preview integrity preflight. The destination must remain outside the
// production document root until a separately approved deployment step.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { readStableRegularFile } = require('./stable-file-integrity.cjs');
const REPO_ROOT = path.resolve(__dirname, '..');

function gitBlobSha(bytes) {
  const digest = crypto.createHash('sha1');
  digest.update('blob ' + bytes.length + String.fromCharCode(0));
  digest.update(bytes);
  return digest.digest('hex');
}
function assertNoSymlinkComponents(target, label) {
  let current = path.resolve(target);
  let leaf = true;
  while (true) {
    const message = leaf ? label + ' must not be a symbolic link' : label + ' parent must not be a symbolic link';
    assert.ok(!fs.lstatSync(current).isSymbolicLink(), message);
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
    leaf = false;
  }
}
function canonicalPath(target, label) {
  const absolute = path.resolve(target);
  assert.equal(target, absolute, label + ' path must be canonical (no dot segments or redundant separators)');
  const real = fs.realpathSync(absolute);
  assert.equal(real, absolute, label + ' path must be canonical and contain no symlink aliases');
  return real;
}
function isOutside(root, target) {
  const relative = path.relative(root, target);
  return relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative);
}
function pathsDisjoint(first, second) {
  // Require separation in both directions so an ancestor path is not accepted.
  return isOutside(first, second) && isOutside(second, first);
}
function assertTrustedOwner(stat, label) {
  if (process.platform === 'win32') return;
  const serviceUid = typeof process.geteuid === 'function'
    ? BigInt(process.geteuid())
    : null;
  assert.ok(serviceUid !== null && (stat.uid === 0n || stat.uid === serviceUid),
    label + ' must be owned by root or the current service user');
}

function snapshotSafeDirectoryAncestors(target, label) {
  if (process.platform === 'win32') return [];
  const absolute = path.resolve(target);
  const parsed = path.parse(absolute);
  const chain = [parsed.root];
  let current = parsed.root;
  const serviceUid = typeof process.geteuid === 'function' ? BigInt(process.geteuid()) : null;
  for (const component of absolute.slice(parsed.root.length).split(path.sep).filter(Boolean)) {
    current = path.join(current, component);
    chain.push(current);
  }
  const snapshots = [];
  for (let index = 0; index < chain.length; index++) {
    const directory = chain[index];
    const stat = fs.lstatSync(directory, { bigint: true });
    assert.ok(!stat.isSymbolicLink() && stat.isDirectory(),
      label + ' ancestor must be a real directory');
    assertTrustedOwner(stat, label + ' ancestor');
    const mode = stat.mode & 0o7777n;
    assert.equal(mode & 0o6000n, 0n,
      label + ' ancestor must not have setuid or setgid bits');
    const writableByOthers = (mode & 0o022n) !== 0n;
    const sticky = (mode & 0o1000n) !== 0n;
    const sharedSticky = index < chain.length - 1 && stat.uid === 0n && sticky && writableByOthers;
    if (writableByOthers) {
      assert.ok(sharedSticky,
        label + ' ancestor must not be group or world writable unless root-owned and sticky');
    }
    if (sticky) {
      assert.ok(sharedSticky, label + ' ancestor has an unapproved sticky bit');
    }
    snapshots.push(Object.freeze({
      path: directory,
      dev: stat.dev,
      ino: stat.ino,
      uid: stat.uid,
      mode: stat.mode,
      nlink: stat.nlink,
      mtimeNs: stat.mtimeNs,
      ctimeNs: stat.ctimeNs,
      sharedSticky
    }));
  }
  return snapshots;
}

function assertDirectorySnapshotsUnchanged(snapshots) {
  for (const snapshot of snapshots) {
    const current = fs.lstatSync(snapshot.path, { bigint: true });
    assert.ok(!current.isSymbolicLink() && current.isDirectory() &&
      current.dev === snapshot.dev && current.ino === snapshot.ino &&
      current.uid === snapshot.uid && current.mode === snapshot.mode &&
      current.nlink === snapshot.nlink &&
      (snapshot.sharedSticky ||
        (current.mtimeNs === snapshot.mtimeNs && current.ctimeNs === snapshot.ctimeNs)) &&
      fs.realpathSync(snapshot.path) === snapshot.path,
    'destination directory ancestry changed during read');
  }
}

function verifyPreview(source, destination, productionDocumentRoot, expectedSourceBlobSha) {
  assert.ok(typeof expectedSourceBlobSha === 'string' && /^[a-f0-9]{40}$/i.test(expectedSourceBlobSha) && !/^0{40}$/i.test(expectedSourceBlobSha),
    'expected reviewed source Git blob SHA-1 required');
  assert.ok(typeof source === 'string' && path.isAbsolute(source),
    'source must be an absolute path');
  assert.ok(typeof destination === 'string' && path.isAbsolute(destination),
    'destination must be an absolute path');
  assert.ok(typeof productionDocumentRoot === 'string' && path.isAbsolute(productionDocumentRoot),
    'production document root must be an absolute path');
  assertNoSymlinkComponents(source, 'source');
  assertNoSymlinkComponents(destination, 'destination');
  assertNoSymlinkComponents(productionDocumentRoot, 'production document root');
  const src = canonicalPath(source, 'source');
  const dst = canonicalPath(destination, 'destination');
  const protectedRoot = canonicalPath(productionDocumentRoot, 'production document root');
  const checkoutRoot = canonicalPath(REPO_ROOT, 'Git checkout root');
  assert.ok(fs.statSync(protectedRoot).isDirectory(), 'production document root must be a directory');
  assert.ok(pathsDisjoint(protectedRoot, dst), 'destination must be outside production document root and must not contain it');
  assert.notEqual(dst, src, 'destination must be a distinct staged file');
  assert.ok(pathsDisjoint(checkoutRoot, dst), 'destination must be outside Git checkout and must not contain it');
  assert.equal(path.basename(src), 'index.html', 'source must be index.html');
  assert.equal(path.basename(dst), 'index.html', 'destination must be index.html');
  assert.equal(path.basename(path.dirname(dst)), 'dadyar-preview',
    'destination must be inside the dedicated dadyar-preview directory');
  const sourcePathStat = fs.lstatSync(src, { bigint: true });
  const destinationPathStat = fs.lstatSync(dst, { bigint: true });
  assert.ok(sourcePathStat.dev !== destinationPathStat.dev || sourcePathStat.ino !== destinationPathStat.ino,
    'destination must not be a hard link to source; hard-link aliases are forbidden');

  // The immediate staging directory and every ancestor are checked below.
  // The final file's owner and mode are checked after a stable descriptor read.
  // The hosting operator must still validate the actual account and canonical
  // production Document Root on the target hosting filesystem.

  const destinationDirectoryStat = fs.statSync(path.dirname(dst), { bigint: true });
  assert.ok(destinationDirectoryStat.isDirectory(), 'destination parent must be a directory');
  if (process.platform !== 'win32') {
    assert.equal(destinationDirectoryStat.mode & 0o7000n, 0n,
      'destination directory must not have special permission bits');
    assert.equal(destinationDirectoryStat.mode & 0o022n, 0n,
      'destination directory must not be group or world writable');
  }

  // Snapshot every directory boundary before opening either file. Recheck after
  // hashing so a parent rename/replacement or permission change cannot race the
  // path and content checks.
  const directorySnapshots = [
    ...snapshotSafeDirectoryAncestors(path.dirname(src), 'source'),
    ...snapshotSafeDirectoryAncestors(path.dirname(dst), 'destination'),
    ...snapshotSafeDirectoryAncestors(protectedRoot, 'production document root'),
    ...snapshotSafeDirectoryAncestors(checkoutRoot, 'Git checkout')
  ];

  // Stable descriptor reads reject symlinks, hard-link aliases, non-regular files,
  // and content/metadata changes during hashing. Destination remains outside web root.
  const sourceRead = readStableRegularFile(src, 'source', { includeBytes: true });
  const destinationRead = readStableRegularFile(dst, 'destination', { includeBytes: true });
  assertTrustedOwner(destinationRead.stat, 'destination file');
  if (process.platform !== 'win32') {
    assert.equal(destinationRead.stat.mode & 0o7000n, 0n,
      'destination must not have special permission bits');
    assert.equal(destinationRead.stat.mode & 0o022n, 0n,
      'destination must not be group or world writable');
  }
  assert.ok(sourceRead.stat.dev !== destinationRead.stat.dev || sourceRead.stat.ino !== destinationRead.stat.ino,
    'destination must not be a hard link to source');
  const sourceBlobSha = gitBlobSha(sourceRead.bytes);
  assert.equal(sourceBlobSha.toLowerCase(), expectedSourceBlobSha.toLowerCase(),
    'source differs from pinned reviewed Git blob');
  assert.equal(destinationRead.sha256, sourceRead.sha256, 'destination differs from reviewed source');
  const html = destinationRead.bytes.toString('utf8');
  assert.match(html, /default-src 'none'/);
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /form-action 'none'/);
  assert.match(html, /id="export-ack"/);
  assert.match(html, /id="download" disabled/);
  assertDirectorySnapshotsUnchanged(directorySnapshots);
  return {
    source_blob_sha1: sourceBlobSha,
    expected_source_blob_sha1: expectedSourceBlobSha,
    source_sha256: sourceRead.sha256,
    destination_sha256: destinationRead.sha256,
    destination_realpath: dst,
    production_document_root_realpath: protectedRoot,
    git_checkout_realpath: checkoutRoot,
    destination_outside_document_root: true,
    destination_outside_git_checkout: true,
    matched: true
  };
}
if (require.main === module) {
  const [source, destination, productionDocumentRoot, expectedSourceBlobSha] = process.argv.slice(2);
  if (!source || !destination || !productionDocumentRoot || !expectedSourceBlobSha) {
    console.error('Usage: node scripts/verify-preview-destination.cjs SOURCE/index.html STAGING_DESTINATION/index.html PRODUCTION_DOCUMENT_ROOT EXPECTED_SOURCE_GIT_BLOB_SHA1');
    process.exitCode = 2;
  } else {
    try { console.log(JSON.stringify(verifyPreview(source, destination, productionDocumentRoot, expectedSourceBlobSha))); }
    catch (error) { console.error('NOT_VERIFIED:', error.message); process.exitCode = 1; }
  }
}
module.exports = { verifyPreview, pathsDisjoint };
