'use strict';
// Fail-closed local integrity gate for an isolated restore. No network, secrets or production writes.
// This script cannot perform a restore: an operator must restore the archive separately.
const fs = require('node:fs');
const path = require('node:path');
const { readStableRegularFile } = require('./stable-file-integrity.cjs');
const REPO_ROOT = path.resolve(__dirname, '..');
function assertSupportedEvidencePlatform(platform = process.platform) {
  if (platform === 'win32') {
    throw Error('restore evidence verification requires POSIX ownership and mode checks; Windows is unsupported');
  }
}

function rejectSymlinkComponents(target, label) {
  let current = path.resolve(target);
  while (true) {
    if (fs.lstatSync(current).isSymbolicLink()) throw Error(label + ' path must not contain symlinks');
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
}
function isOutside(root, target) {
  const relative = path.relative(root, target);
  return relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative);
}
function pathsDisjoint(first, second) {
  // Require separation in both directions: neither path may contain the other.
  return isOutside(first, second) && isOutside(second, first);
}
function canonicalPath(target, label) {
  const absolute = path.resolve(target);
  if (target !== absolute) throw Error(label + ' path must be canonical (no dot segments or redundant separators)');
  const real = fs.realpathSync(absolute);
  if (real !== absolute) throw Error(label + ' path must be canonical and contain no symlink aliases');
  return real;
}
function assertTrustedOwner(stat, label) {
  const serviceUid = typeof process.getuid === 'function' ? BigInt(process.getuid()) : null;
  if (serviceUid === null || (stat.uid !== 0n && stat.uid !== serviceUid)) {
    throw Error(label + ' must be owned by root or the current service user');
  }
}
function assertPrivateOwnedPath(stat, label, requiredOwnerBits = 0) {
  assertTrustedOwner(stat, label);
  const mode = stat.mode & 0o7777n;
  const required = BigInt(requiredOwnerBits);
  if ((mode & required) !== required) {
    throw Error(label + ' must grant required owner permissions');
  }
  if ((mode & 0o077n) !== 0n) {
    throw Error(label + ' must not be accessible by group or other users');
  }
  if ((mode & 0o7000n) !== 0n) {
    throw Error(label + ' must not have special permission bits');
  }
}
function assertOwnerReadableNoPublicWrite(stat, label) {
  assertTrustedOwner(stat, label);
  const mode = stat.mode & 0o7777n;
  if ((mode & 0o400n) === 0n) {
    throw Error(label + ' must be owner-readable');
  }
  if ((mode & 0o022n) !== 0n) {
    throw Error(label + ' must not be writable by group or other users');
  }
  if ((mode & 0o7000n) !== 0n) {
    throw Error(label + ' must not have special permission bits');
  }
}
function sameEvidenceSnapshot(a, b) {
  return a.dev === b.dev && a.ino === b.ino && a.mode === b.mode &&
    a.uid === b.uid && a.gid === b.gid && a.size === b.size &&
    a.nlink === b.nlink && a.mtimeNs === b.mtimeNs && a.ctimeNs === b.ctimeNs;
}
function snapshotTrustedDirectoryChain(target, label, includeTarget = false) {
  let current = includeTarget ? path.resolve(target) : path.dirname(path.resolve(target));
  const snapshots = [];
  while (true) {
    const stat = fs.lstatSync(current, { bigint: true });
    if (stat.isSymbolicLink() || !stat.isDirectory()) {
      throw Error(label + ' parent path must contain only real directories');
    }
    assertTrustedOwner(stat, label + ' parent directory');
    const mode = stat.mode & 0o7777n;
    const writableByGroupOrOther = (mode & 0o022n) !== 0n;
    const trustedStickyRootDirectory = stat.uid === 0n && (mode & 0o1000n) !== 0n;
    if (writableByGroupOrOther && !trustedStickyRootDirectory) {
      throw Error(label + ' parent directory must not be writable by group or other users');
    }
    snapshots.push({
      path: current,
      dev: stat.dev,
      ino: stat.ino,
      mode: stat.mode,
      uid: stat.uid,
      gid: stat.gid
    });
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  return snapshots;
}
function sameDirectoryChain(first, second) {
  return first.length === second.length && first.every((entry, index) => {
    const other = second[index];
    return entry.path === other.path && entry.dev === other.dev &&
      entry.ino === other.ino && entry.mode === other.mode &&
      entry.uid === other.uid && entry.gid === other.gid;
  });
}
const ALLOWED_EVIDENCE_FIELDS = new Set([
  'archive',
  'restoredRoot',
  'productionDocumentRoot',
  'marker',
  'expectedArchiveSha256',
  'expectedMarkerSha256'
]);
function assertRestoreEvidence(input) {
  assertSupportedEvidencePlatform();
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw Error('restore evidence input must be an object');
  }
  const unsupported = Object.keys(input).filter(key => !ALLOWED_EVIDENCE_FIELDS.has(key)).sort();
  if (unsupported.length) {
    throw Error('unsupported restore evidence fields: ' + unsupported.join(', '));
  }
  const { archive, restoredRoot, productionDocumentRoot, marker, expectedArchiveSha256, expectedMarkerSha256 } = input;
  if (!/^[a-f0-9]{64}$/i.test(expectedArchiveSha256 || '')) throw Error('expected archive SHA-256 required');
  if (!/^[a-f0-9]{64}$/i.test(expectedMarkerSha256 || '')) throw Error('expected restored marker SHA-256 required');
  for (const [value, label] of [[archive, 'archive'], [restoredRoot, 'restored root'], [productionDocumentRoot, 'production document root']]) {
    if (typeof value !== 'string' || !path.isAbsolute(value)) throw Error(label + ' must be an absolute path');
    rejectSymlinkComponents(value, label);
  }
  const archivePath = canonicalPath(archive, 'archive');
  const root = canonicalPath(restoredRoot, 'restored root');
  const productionRoot = canonicalPath(productionDocumentRoot, 'production document root');
  const checkoutRoot = canonicalPath(REPO_ROOT, 'Git checkout root');
  const directoryChainsBefore = [
    { path: archivePath, label: 'archive', includeTarget: false },
    { path: root, label: 'restored root', includeTarget: true },
    { path: productionRoot, label: 'production document root', includeTarget: true },
    { path: checkoutRoot, label: 'Git checkout root', includeTarget: true }
  ].map(item => ({
    ...item,
    snapshots: snapshotTrustedDirectoryChain(item.path, item.label, item.includeTarget)
  }));
  if (!fs.statSync(productionRoot).isDirectory()) throw Error('production document root must be a directory');
  const restoredRootStatBefore = fs.lstatSync(root, { bigint: true });
  if (!restoredRootStatBefore.isDirectory() || restoredRootStatBefore.isSymbolicLink()) {
    throw Error('restored root is not a real directory');
  }
  assertPrivateOwnedPath(restoredRootStatBefore, 'restored root', 0o500);
  // Keep all backup/restore material out of both the live web root and the Git checkout.
  // This prevents a real archive or restored client data from entering a repository tree.
  if (!pathsDisjoint(productionRoot, root)) throw Error('restored root must be outside production document root and must not contain it');
  if (!pathsDisjoint(productionRoot, archivePath)) throw Error('archive must be outside production document root and must not contain it');
  if (!pathsDisjoint(checkoutRoot, root)) throw Error('restored root must be outside Git checkout and must not contain it');
  if (!pathsDisjoint(checkoutRoot, archivePath)) throw Error('archive must be outside Git checkout and must not contain it');
  // The source archive and restored tree must be siblings or otherwise disjoint.
  if (!pathsDisjoint(root, archivePath)) throw Error('archive must be outside restored root and must not contain it');
  if (typeof marker !== 'string' || path.isAbsolute(marker) || marker.split(/[\\\\/]/).includes('..')) throw Error('marker must be a relative path inside restored root');
  const markerPath = path.resolve(root, marker);
  if (!markerPath.startsWith(root + path.sep)) throw Error('marker escapes restored root');
  // Reject symlinks at every marker path component, not only the final marker.
  let component = root;
  for (const part of marker.split(/[\\\\/]/)) {
    if (!part || part === '.') continue;
    component = path.join(component, part);
    if (fs.lstatSync(component).isSymbolicLink()) throw Error('restore marker path must not contain symlinks');
  }
  const realMarker = canonicalPath(markerPath, 'restore marker');
  if (!realMarker.startsWith(root + path.sep)) throw Error('restore marker escapes restored root');

  // Open each file with O_NOFOLLOW, require a single-link regular file, and hash the bytes
  // through the descriptor while checking inode/size/timestamps before and after the read.
  // This reduces final-component and read-time substitution risks. Parent-directory
  // trust still depends on the isolated host and its permissions; Node path APIs do
  // not pin every ancestor with openat-style directory handles.
  const archivePathStatBefore = fs.lstatSync(archivePath, { bigint: true });
  if (archivePathStatBefore.isSymbolicLink() || !archivePathStatBefore.isFile()) {
    throw Error('archive must be a regular file');
  }
  assertPrivateOwnedPath(archivePathStatBefore, 'archive', 0o400);
  const archiveEvidence = readStableRegularFile(archivePath, 'archive');
  assertPrivateOwnedPath(archiveEvidence.stat, 'archive', 0o400);
  if (!sameEvidenceSnapshot(archivePathStatBefore, archiveEvidence.stat)) {
    throw Error('archive changed before evidence read');
  }
  const markerPathStatBefore = fs.lstatSync(realMarker, { bigint: true });
  if (markerPathStatBefore.isSymbolicLink() || !markerPathStatBefore.isFile()) {
    throw Error('restored marker must be a regular file');
  }
  assertOwnerReadableNoPublicWrite(markerPathStatBefore, 'restored marker');
  const markerEvidence = readStableRegularFile(realMarker, 'restored marker');
  assertOwnerReadableNoPublicWrite(markerEvidence.stat, 'restored marker');
  if (!sameEvidenceSnapshot(markerPathStatBefore, markerEvidence.stat)) {
    throw Error('restored marker changed before evidence read');
  }
  const restoredRootStatAfter = fs.lstatSync(root, { bigint: true });
  if (!restoredRootStatAfter.isDirectory() || restoredRootStatAfter.isSymbolicLink() ||
      restoredRootStatAfter.dev !== restoredRootStatBefore.dev ||
      restoredRootStatAfter.ino !== restoredRootStatBefore.ino ||
      restoredRootStatAfter.mode !== restoredRootStatBefore.mode ||
      restoredRootStatAfter.uid !== restoredRootStatBefore.uid ||
      restoredRootStatAfter.gid !== restoredRootStatBefore.gid ||
      restoredRootStatAfter.nlink !== restoredRootStatBefore.nlink ||
      restoredRootStatAfter.mtimeNs !== restoredRootStatBefore.mtimeNs ||
      restoredRootStatAfter.ctimeNs !== restoredRootStatBefore.ctimeNs) {
    throw Error('restored root changed while evidence was read');
  }
  assertPrivateOwnedPath(restoredRootStatAfter, 'restored root');
  for (const item of directoryChainsBefore) {
    const snapshotsAfter = snapshotTrustedDirectoryChain(item.path, item.label, item.includeTarget);
    if (!sameDirectoryChain(item.snapshots, snapshotsAfter)) {
      throw Error(item.label + ' parent directories changed while evidence was read');
    }
  }
  if (archiveEvidence.stat.dev === markerEvidence.stat.dev &&
      archiveEvidence.stat.ino === markerEvidence.stat.ino) {
    throw Error('restored marker must not be a hard link to archive');
  }
  if (archiveEvidence.sha256.toLowerCase() !== expectedArchiveSha256.toLowerCase()) throw Error('archive SHA-256 mismatch');
  if (markerEvidence.sha256.toLowerCase() !== expectedMarkerSha256.toLowerCase()) throw Error('restored marker SHA-256 mismatch');
  return {
    archive_sha256: archiveEvidence.sha256,
    restored_marker_sha256: markerEvidence.sha256,
    marker,
    production_document_root_realpath: productionRoot,
    restored_root_realpath: root,
    git_checkout_realpath: checkoutRoot,
    archive_outside_git_checkout: true,
    restored_root_outside_git_checkout: true,
    evidence: 'archive-integrity-and-restored-file-only',
    restore_proven: false
  };
}
if (require.main === module) {
  const [archive, restoredRoot, productionDocumentRoot, marker, expectedArchiveSha256, expectedMarkerSha256] = process.argv.slice(2);
  try {
    if (![archive, restoredRoot, productionDocumentRoot, marker, expectedArchiveSha256, expectedMarkerSha256].every(Boolean)) {
      throw Error('Usage: node scripts/check-isolated-restore-evidence.cjs ARCHIVE RESTORED_ROOT PRODUCTION_DOCUMENT_ROOT RELATIVE_MARKER EXPECTED_ARCHIVE_SHA256 EXPECTED_MARKER_SHA256');
    }
    console.log(JSON.stringify(assertRestoreEvidence({ archive, restoredRoot, productionDocumentRoot, marker, expectedArchiveSha256, expectedMarkerSha256 })));
  } catch (error) {
    console.error('NOT_READY:', error.message);
    process.exitCode = 1;
  }
}
module.exports = { assertRestoreEvidence, assertSupportedEvidencePlatform, pathsDisjoint };
