'use strict';
// Fail-closed local integrity gate for an isolated restore. No network, secrets or production writes.
// This script cannot perform a restore: an operator must restore the archive separately.
const fs = require('node:fs');
const path = require('node:path');
const { readStableRegularFile } = require('./stable-file-integrity.cjs');
const { requirePosixOwnershipAndMode } = require('./posix-evidence-permissions.cjs');
const REPO_ROOT = path.resolve(__dirname, '..');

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
function snapshotTrustedDirectoryChain(target, label) {
  if (typeof target !== 'string' || !path.isAbsolute(target) || path.resolve(target) !== target) {
    throw Error(label + ' directory path must be absolute and canonical');
  }
  const parsed = path.parse(target);
  const components = path.relative(parsed.root, target).split(path.sep).filter(Boolean);
  const chain = [parsed.root];
  let current = parsed.root;
  for (const part of components) {
    current = path.join(current, part);
    chain.push(current);
  }
  const snapshots = [];
  for (let index = 0; index < chain.length; index++) {
    const directory = chain[index];
    const stat = fs.lstatSync(directory, { bigint: true });
    if (stat.isSymbolicLink() || !stat.isDirectory() || fs.realpathSync(directory) !== directory) {
      throw Error(label + ' directory ancestry must contain only canonical real directories');
    }
    let sharedSticky = false;
    if (process.platform !== 'win32') {
      const serviceUid = requirePosixOwnershipAndMode();
      if (stat.uid !== 0n && stat.uid !== serviceUid) {
        throw Error(label + ' directory ancestry must be root or service-user owned');
      }
      const mode = stat.mode & 0o7777n;
      if ((mode & 0o6000n) !== 0n) {
        throw Error(label + ' directory ancestry has forbidden setuid/setgid bits');
      }
      const writableByOthers = (mode & 0o022n) !== 0n;
      const sticky = (mode & 0o1000n) !== 0n;
      // Permit only the conventional root-owned sticky shared ancestor (for
      // example /tmp). The restore root, production root and archive parent
      // themselves must never be shared writable directories.
      sharedSticky = index < chain.length - 1 && stat.uid === 0n && sticky && writableByOthers;
      if (writableByOthers && !sharedSticky) {
        throw Error(label + ' directory ancestry must not be group or world writable');
      }
      if (sticky && !sharedSticky) {
        throw Error(label + ' directory ancestry has an unapproved sticky bit');
      }
    }
    snapshots.push(Object.freeze({
      path: directory,
      dev: stat.dev,
      ino: stat.ino,
      uid: stat.uid,
      mode: stat.mode,
      sharedSticky,
      mtimeNs: stat.mtimeNs,
      ctimeNs: stat.ctimeNs
    }));
  }
  return snapshots;
}

function assertTrustedDirectoryChainsUnchanged(snapshots) {
  for (const snapshot of snapshots) {
    const current = fs.lstatSync(snapshot.path, { bigint: true });
    if (current.isSymbolicLink() || !current.isDirectory() ||
        current.dev !== snapshot.dev || current.ino !== snapshot.ino ||
        current.uid !== snapshot.uid || current.mode !== snapshot.mode ||
        (!snapshot.sharedSticky &&
          (current.mtimeNs !== snapshot.mtimeNs || current.ctimeNs !== snapshot.ctimeNs)) ||
        fs.realpathSync(snapshot.path) !== snapshot.path) {
      throw Error('restore evidence directory ancestry changed during read');
    }
  }
}

function assertEvidenceFilePermissions(stat, label, ownerOnly = false) {
  // Backup bytes must remain private to root/the service account. A restored
  // marker may be readable for inspection, but never writable by another user.
  const serviceUid = requirePosixOwnershipAndMode();
  if (stat.uid !== 0n && stat.uid !== serviceUid) {
    throw Error(label + ' must be owned by root or the current service user');
  }
  const mode = stat.mode & 0o7777n;
  if ((mode & 0o7000n) !== 0n) throw Error(label + ' special permission bits are forbidden');
  if ((mode & 0o022n) !== 0n) throw Error(label + ' must not be group or world writable');
  if (ownerOnly && (mode & 0o077n) !== 0n) throw Error(label + ' must be owner-only');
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
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw Error('restore evidence input must be an object');
  }
  // Never accept backup/restore evidence on a platform where POSIX mode and UID checks are unavailable.
  requirePosixOwnershipAndMode();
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
  if (!fs.statSync(productionRoot).isDirectory()) throw Error('production document root must be a directory');
  if (!fs.statSync(root).isDirectory()) throw Error('restored root is not a directory');
  // Snapshot every directory ancestor that protects the archive, restore tree
  // and production boundary. This closes the writable-parent gap and detects
  // replacement or permission changes during the subsequent descriptor reads.
  const trustedDirectorySnapshots = [
    ...snapshotTrustedDirectoryChain(path.dirname(archivePath), 'archive parent'),
    ...snapshotTrustedDirectoryChain(root, 'restored root'),
    ...snapshotTrustedDirectoryChain(productionRoot, 'production document root')
  ];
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
  const archiveEvidence = readStableRegularFile(archivePath, 'archive');
  const markerEvidence = readStableRegularFile(realMarker, 'restored marker');
  assertEvidenceFilePermissions(archiveEvidence.stat, 'archive', true);
  assertEvidenceFilePermissions(markerEvidence.stat, 'restored marker', false);
  if (archiveEvidence.stat.dev === markerEvidence.stat.dev &&
      archiveEvidence.stat.ino === markerEvidence.stat.ino) {
    throw Error('restored marker must not be a hard link to archive');
  }
  if (archiveEvidence.sha256.toLowerCase() !== expectedArchiveSha256.toLowerCase()) throw Error('archive SHA-256 mismatch');
  if (markerEvidence.sha256.toLowerCase() !== expectedMarkerSha256.toLowerCase()) throw Error('restored marker SHA-256 mismatch');
  assertTrustedDirectoryChainsUnchanged(trustedDirectorySnapshots);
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
module.exports = { assertRestoreEvidence, pathsDisjoint };
