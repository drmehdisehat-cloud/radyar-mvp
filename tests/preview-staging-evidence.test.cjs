'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const zlib = require('node:zlib');
const { verifyEvidence, publicKeyFingerprint } = require('../scripts/verify-preview-staging-evidence.cjs');
const { signPayload, readPrivateKeyFile } = require('../scripts/sign-preview-staging-evidence.cjs');
function hash(bytes) { return crypto.createHash('sha256').update(bytes).digest('hex'); }

function crc32(bytes) {
  let value = 0xffffffff;
  for (const byte of bytes) {
    value ^= byte;
    for (let bit = 0; bit < 8; bit += 1) value = (value & 1) ? (0xedb88320 ^ (value >>> 1)) : (value >>> 1);
  }
  return (value ^ 0xffffffff) >>> 0;
}
function makeZip(entries, options = {}) {
  const localRecords = [];
  const centralRecords = [];
  let localOffset = 0;
  for (const entry of entries) {
    const name = Buffer.from(entry.name, 'utf8');
    const content = Buffer.from(entry.bytes);
    const compressed = zlib.deflateRawSync(content);
    const checksum = crc32(content);
    const descriptor = options.dataDescriptor === true;
    const flags = 0x0800 | (descriptor ? 0x0008 : 0);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(flags, 6);
    local.writeUInt16LE(8, 8);
    local.writeUInt32LE(descriptor ? 0 : checksum, 14);
    local.writeUInt32LE(descriptor ? 0 : compressed.length, 18);
    local.writeUInt32LE(descriptor ? 0 : content.length, 22);
    local.writeUInt16LE(name.length, 26);
    local.writeUInt16LE(0, 28);
    let record = Buffer.concat([local, name, compressed]);
    if (descriptor) {
      const dataDescriptor = Buffer.alloc(16);
      dataDescriptor.writeUInt32LE(0x08074b50, 0);
      dataDescriptor.writeUInt32LE(checksum, 4);
      dataDescriptor.writeUInt32LE(compressed.length, 8);
      dataDescriptor.writeUInt32LE(content.length, 12);
      record = Buffer.concat([record, dataDescriptor]);
    }
    localRecords.push(record);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(0x0314, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(flags, 8);
    central.writeUInt16LE(8, 10);
    central.writeUInt32LE(checksum, 16);
    central.writeUInt32LE(compressed.length, 20);
    central.writeUInt32LE(content.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE((((entry.mode || 0o100644) & 0xffff) * 0x10000) >>> 0, 38);
    central.writeUInt32LE(localOffset, 42);
    centralRecords.push(Buffer.concat([central, name]));
    localOffset += record.length;
  }
  const centralBytes = Buffer.concat(centralRecords);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(0, 4);
  end.writeUInt16LE(0, 6);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(centralBytes.length, 12);
  end.writeUInt32LE(localOffset, 16);
  end.writeUInt16LE(0, 20);
  return Buffer.concat([...localRecords, centralBytes, end]);
}

function makeTarBytes(content = Buffer.from('synthetic backup payload\n')) {
  const body = Buffer.from(content);
  const header = Buffer.alloc(512);
  function writeText(value, offset, length) {
    Buffer.from(value, 'ascii').copy(header, offset, 0, length);
  }
  function writeOctal(value, offset, length) {
    writeText(value.toString(8).padStart(length - 1, '0') + '\0', offset, length);
  }
  writeText('synthetic-backup.txt', 0, 100);
  writeOctal(0o644, 100, 8);
  writeOctal(0, 108, 8);
  writeOctal(0, 116, 8);
  writeOctal(body.length, 124, 12);
  writeOctal(0, 136, 12);
  header.fill(0x20, 148, 156);
  writeText('0', 156, 1);
  writeText('ustar\0', 257, 6);
  writeText('00', 263, 2);
  let checksum = 0;
  for (const byte of header) checksum += byte;
  writeText(checksum.toString(8).padStart(6, '0') + '\0 ', 148, 8);
  const paddedBody = Buffer.alloc(Math.ceil(body.length / 512) * 512);
  body.copy(paddedBody);
  return Buffer.concat([header, paddedBody, Buffer.alloc(1024)]);
}
function makeTarBytesWithEntries(entries) {
  const parts = [];
  for (const entry of entries) {
    const body = Buffer.from(entry.content || '');
    const header = Buffer.alloc(512);
    function writeText(value, offset, length) {
      Buffer.from(value, 'utf8').copy(header, offset, 0, length);
    }
    function writeOctal(value, offset, length) {
      writeText(value.toString(8).padStart(length - 1, '0') + '\0', offset, length);
    }
    writeText(entry.name, 0, 100);
    writeOctal(0o644, 100, 8);
    writeOctal(0, 108, 8);
    writeOctal(0, 116, 8);
    writeOctal(body.length, 124, 12);
    writeOctal(0, 136, 12);
    header.fill(0x20, 148, 156);
    writeText(entry.typeflag || '0', 156, 1);
    if (entry.linkname) writeText(entry.linkname, 157, 100);
    writeText('ustar\0', 257, 6);
    writeText('00', 263, 2);
    let checksum = 0;
    for (const byte of header) checksum += byte;
    writeText(checksum.toString(8).padStart(6, '0') + '\0 ', 148, 8);
    const paddedBody = Buffer.alloc(Math.ceil(body.length / 512) * 512);
    body.copy(paddedBody);
    parts.push(header, paddedBody);
  }
  return Buffer.concat([...parts, Buffer.alloc(1024)]);
}
function rewriteTarHeaderSize(bytes, size, offset = 0) {
  const archive = Buffer.from(bytes);
  const header = archive.subarray(offset, offset + 512);
  header.fill(0, 124, 136);
  Buffer.from(size.toString(8).padStart(11, '0') + '\0', 'ascii').copy(header, 124);
  header.fill(0x20, 148, 156);
  let checksum = 0;
  for (let index = 0; index < 512; index += 1) checksum += header[index];
  Buffer.from(checksum.toString(8).padStart(6, '0') + '\0 ', 'ascii').copy(header, 148);
  return archive;
}
function makePaxRecord(key, value) {
  const payload = key + '=' + value + '\n';
  let length = Buffer.byteLength(payload, 'utf8') + 2;
  while (true) {
    const record = Buffer.from(String(length) + ' ' + payload, 'utf8');
    if (record.length === length) return record;
    length = record.length;
  }
}
function makeTarGz(content) {
  return zlib.gzipSync(makeTarBytes(content));
}

function makeFixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-restore-evidence-'));
  const production = path.join(root, 'production');
  const repository = path.join(root, 'repository');
  const staging = path.join(root, 'staging');
  const restore = path.join(staging, 'restore');
  const destination = path.join(staging, 'public', 'dadyar-preview');
  const backupDirectory = path.join(root, 'backup');
  for (const directory of [production, repository, restore, destination, backupDirectory]) fs.mkdirSync(directory, { recursive: true });
  const backupPath = path.join(backupDirectory, 'synthetic-backup.tar');
  const sentinelPath = path.join(restore, '.dadyar-restore-proof');
  const artifactPath = path.join(backupDirectory, 'synthetic-preview.zip');
  const htmlPath = path.join(destination, 'index.html');
  const integrityPath = path.join(destination, 'INTEGRITY.json');
  const sourceCommit = 'a'.repeat(40);
  const html = '<!doctype html><html lang="fa" dir="rtl"><title>synthetic</title></html>\n';
  const backupBytes = makeTarGz(Buffer.from('synthetic backup payload\\n'));
  fs.writeFileSync(backupPath, backupBytes);
  fs.writeFileSync(sentinelPath, 'restored into isolated staging only\n');
  fs.writeFileSync(artifactPath, 'synthetic preview artifact bytes');
  fs.writeFileSync(htmlPath, html);
  const integrity = {
    schemaVersion: 1,
    artifactType: 'dadyar-public-preview-review-only',
    sourceCommit,
    workflowCommit: sourceCommit,
    route: '/dadyar-preview/',
    files: ['index.html', 'INTEGRITY.json'],
    htmlSha256: hash(Buffer.from(html)),
    release: {
      status: 'NOT_READY',
      apiEnabled: false,
      publicAiEnabled: false,
      reviewerAuthentication: 'not-configured',
      backupRestoreVerified: false,
      destinationVerified: false,
      deploymentAuthorized: false
    }
  };
  fs.writeFileSync(integrityPath, JSON.stringify(integrity, null, 2) + '\n');
  fs.writeFileSync(artifactPath, makeZip([
    { name: 'index.html', bytes: fs.readFileSync(htmlPath) },
    { name: 'INTEGRITY.json', bytes: fs.readFileSync(integrityPath) }
  ], { dataDescriptor: true }));
  const operator = crypto.generateKeyPairSync('ed25519');
  const reviewer = crypto.generateKeyPairSync('ed25519');
  const operatorPrivate = operator.privateKey.export({ type: 'pkcs8', format: 'pem' });
  const reviewerPrivate = reviewer.privateKey.export({ type: 'pkcs8', format: 'pem' });
  const operatorPublicPath = path.join(root, 'operator.pub.pem');
  const reviewerPublicPath = path.join(root, 'reviewer.pub.pem');
  fs.writeFileSync(operatorPublicPath, operator.publicKey.export({ type: 'spki', format: 'pem' }));
  fs.writeFileSync(reviewerPublicPath, reviewer.publicKey.export({ type: 'spki', format: 'pem' }));
  const payload = {
    schemaVersion: 1,
    sourceCommit,
    environment: {
      kind: 'isolated-staging', stagingRoot: staging, productionDocumentRoot: production, repositoryRoot: repository,
      isolation: {
        mechanism: 'container',
        stagingBoundaryFingerprint: 'd'.repeat(64),
        productionBoundaryFingerprint: 'e'.repeat(64),
        productionFilesystemAccess: 'none',
        productionDatabaseAccess: 'none'
      }
    },
    backup: {
      archivePath: backupPath,
      archiveFormat: 'tar.gz',
      archiveBytes: fs.statSync(backupPath).size,
      sha256: hash(fs.readFileSync(backupPath)),
      restoreRoot: restore,
      sentinelPath,
      sentinelSha256: hash(fs.readFileSync(sentinelPath)),
      restoreExitCode: 0,
      restoreCompletedAt: '2026-11-26T09:00:00Z'
    },
    previewArtifact: { archivePath: artifactPath, sha256: hash(fs.readFileSync(artifactPath)) },
    databaseProbe: {
      success: true, query: 'SELECT 1', value: 1,
      stagingFingerprint: 'b'.repeat(64), productionFingerprint: 'c'.repeat(64),
      testedAt: '2026-11-26T09:05:00Z'
    },
    destination: {
      directoryPath: destination,
      files: [
        { name: 'index.html', sha256: hash(fs.readFileSync(htmlPath)) },
        { name: 'INTEGRITY.json', sha256: hash(fs.readFileSync(integrityPath)) }
      ]
    }
  };
  const evidence = { payload, attestations: {} };
  function resign() {
    evidence.attestations.operator = signPayload(payload, operatorPrivate);
    evidence.attestations.reviewer = signPayload(payload, reviewerPrivate);
  }
  resign();
  const options = {
    expectedSourceCommit: sourceCommit,
    expectedPreviewArtifactSha256: hash(fs.readFileSync(artifactPath)),
    operatorPublicKeyPath: operatorPublicPath,
    operatorFingerprint: publicKeyFingerprint(operator.publicKey),
    reviewerPublicKeyPath: reviewerPublicPath,
    reviewerFingerprint: publicKeyFingerprint(reviewer.publicKey)
  };
  return {
    root, production, repository, staging, restore, destination, backupPath, sentinelPath, artifactPath, htmlPath,
    operatorPrivate, operatorPublicPath, reviewerPublicPath, payload, evidence, options, resign,
    cleanup() { fs.rmSync(root, { recursive: true, force: true }); }
  };
}
test('stale signed evidence from a previous commit is rejected against the exact current target commit', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  f.payload.sourceCommit = 'd'.repeat(40);
  f.resign();
  await assert.rejects(
    () => verifyEvidence(f.evidence, f.options),
    /source_commit_does_not_match_expected/
  );
});

test('the CI artifact digest is pinned before any evidence-supplied path is opened', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  f.payload.backup.archivePath = path.join(f.root, 'missing-backup.tar');
  f.options.expectedPreviewArtifactSha256 = 'f'.repeat(64);
  await assert.rejects(
    () => verifyEvidence(f.evidence, f.options),
    /preview_artifact_sha256_does_not_match_expected/
  );
});

test('staging verifier CLI and runbook require trusted expected commit and artifact digest', () => {
  const verifier = fs.readFileSync(path.join(__dirname, '..', 'scripts', 'verify-preview-staging-evidence.cjs'), 'utf8');
  const runbook = fs.readFileSync(path.join(__dirname, '..', 'docs', 'preview-staging-restore-runbook.md'), 'utf8');
  for (const required of ['expectedSourceCommit', 'expectedPreviewArtifactSha256']) {
    assert.ok(verifier.includes(required), 'verifier must require: ' + required);
  }
  for (const required of ['--expected-source-commit', '--expected-preview-artifact-sha256']) {
    assert.ok(verifier.includes(required), 'verifier CLI must expose: ' + required);
    assert.ok(runbook.includes(required), 'runbook must document: ' + required);
  }
});

test('signed restore and staging evidence passes only for isolated, hash-matched preview files', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const result = await verifyEvidence(f.evidence, f.options);
  assert.equal(result.status, 'EVIDENCE_MATCHED_NOT_RELEASE_AUTHORIZED');
  assert.equal(result.keyFingerprintsPinned, true);
  assert.equal(result.environmentIsolationAttested, true);
  assert.equal(result.environmentIsolationIndependentlyVerified, false);
  assert.equal(result.environmentIsolationMechanism, 'container');
  assert.equal(result.signerIdentityIndependentlyVerified, false);
  assert.equal(result.restoreOperationIndependentlyVerified, false);
  assert.equal(result.deploymentAuthorized, false);
  assert.equal(result.previewArtifactMembersVerified, true);
  assert.equal(result.sourceCommit, 'a'.repeat(40));
  assert.deepEqual(result.destinationFiles, ['INTEGRITY.json', 'index.html']);
  assert.notEqual(result.operatorFingerprint, result.reviewerFingerprint);
});

test('preview artifact ZIP members must be byte-identical to the isolated destination', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const result = await verifyEvidence(f.evidence, f.options);
  assert.equal(result.previewArtifactMembersVerified, true);
  assert.equal(result.destinationSha256['index.html'], hash(fs.readFileSync(f.htmlPath)));
});
test('preview artifact ZIP with different HTML is rejected even when its archive hash is signed', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const alteredHtml = Buffer.from(fs.readFileSync(f.htmlPath).toString('utf8') + '<!-- different package -->');
  const zip = makeZip([
    { name: 'index.html', bytes: alteredHtml },
    { name: 'INTEGRITY.json', bytes: fs.readFileSync(path.join(f.destination, 'INTEGRITY.json')) }
  ]);
  fs.writeFileSync(f.artifactPath, zip);
  f.payload.previewArtifact.sha256 = hash(zip);
  f.options.expectedPreviewArtifactSha256 = f.payload.previewArtifact.sha256;
  f.resign();
  await assert.rejects(
    () => verifyEvidence(f.evidence, f.options),
    /preview_artifact_member_sha256_mismatch:index\.html/
  );
});
test('preview artifact ZIP rejects an unexpected member', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const zip = makeZip([
    { name: 'index.html', bytes: fs.readFileSync(f.htmlPath) },
    { name: 'INTEGRITY.json', bytes: fs.readFileSync(path.join(f.destination, 'INTEGRITY.json')) },
    { name: 'notes.txt', bytes: Buffer.from('synthetic') }
  ]);
  fs.writeFileSync(f.artifactPath, zip);
  f.payload.previewArtifact.sha256 = hash(zip);
  f.options.expectedPreviewArtifactSha256 = f.payload.previewArtifact.sha256;
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /preview_artifact_member_set_mismatch/);
});
test('preview artifact ZIP rejects a symlink member', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const zip = makeZip([
    { name: 'index.html', bytes: fs.readFileSync(f.htmlPath), mode: 0o120777 },
    { name: 'INTEGRITY.json', bytes: fs.readFileSync(path.join(f.destination, 'INTEGRITY.json')) }
  ]);
  fs.writeFileSync(f.artifactPath, zip);
  f.payload.previewArtifact.sha256 = hash(zip);
  f.options.expectedPreviewArtifactSha256 = f.payload.previewArtifact.sha256;
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /preview_artifact_member_not_regular_file/);
});

test('database probe before restore completion is rejected', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  f.payload.databaseProbe.testedAt = '2026-11-26T08:59:59Z';
  f.resign();
  await assert.rejects(
    () => verifyEvidence(f.evidence, f.options),
    /database_probe_must_follow_restore_completion/
  );
});
test('database probe at the same instant as restore completion is rejected', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  f.payload.databaseProbe.testedAt = f.payload.backup.restoreCompletedAt;
  f.resign();
  await assert.rejects(
    () => verifyEvidence(f.evidence, f.options),
    /database_probe_must_follow_restore_completion/
  );
});
test('invalid attestation is rejected before any evidence-supplied path is opened', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  f.payload.backup.archivePath = path.join(f.root, 'missing-backup.tar');
  await assert.rejects(
    () => verifyEvidence(f.evidence, f.options),
    /operator_signature_invalid/
  );
});
test('a non-archive file with a valid signed digest is rejected as a backup', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  fs.writeFileSync(f.backupPath, 'synthetic backup archive bytes');
  f.payload.backup.archiveBytes = fs.statSync(f.backupPath).size;
  f.payload.backup.sha256 = hash(fs.readFileSync(f.backupPath));
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /backup_archive_gzip_magic_invalid/);
});
test('a gzip stream that does not contain a POSIX tar archive is rejected', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const invalid = zlib.gzipSync(Buffer.from('not a tar archive'));
  fs.writeFileSync(f.backupPath, invalid);
  f.payload.backup.archiveBytes = invalid.length;
  f.payload.backup.sha256 = hash(invalid);
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /backup_archive_tar_terminator_invalid|backup_archive_tar_header_invalid|backup_archive_tar_block_truncated/);
});
test('a gzip backup with a corrupted trailer is rejected even when its new digest is signed', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const corrupted = Buffer.from(fs.readFileSync(f.backupPath));
  corrupted[corrupted.length - 1] ^= 0x01;
  fs.writeFileSync(f.backupPath, corrupted);
  f.payload.backup.archiveBytes = corrupted.length;
  f.payload.backup.sha256 = hash(corrupted);
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /backup_archive_container_invalid/);
});
test('a raw POSIX tar backup is accepted when the host confirms that exact format', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const archive = makeTarBytes(Buffer.from('synthetic raw tar payload\n'));
  fs.writeFileSync(f.backupPath, archive);
  f.payload.backup.archiveFormat = 'tar';
  f.payload.backup.archiveBytes = archive.length;
  f.payload.backup.sha256 = hash(archive);
  f.resign();
  const result = await verifyEvidence(f.evidence, f.options);
  assert.equal(result.status, 'EVIDENCE_MATCHED_NOT_RELEASE_AUTHORIZED');
  assert.equal(result.restoreOperationIndependentlyVerified, false);
});
test('POSIX tar scanner validates every member and accepts an in-root symlink', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const archive = makeTarBytesWithEntries([
    { name: 'home/account/cheque.txt', content: 'synthetic cheque' },
    { name: 'home/account/public/link', typeflag: '2', linkname: '../cheque.txt' }
  ]);
  fs.writeFileSync(f.backupPath, archive);
  f.payload.backup.archiveFormat = 'tar';
  f.payload.backup.archiveBytes = archive.length;
  f.payload.backup.sha256 = hash(archive);
  f.resign();
  const result = await verifyEvidence(f.evidence, f.options);
  assert.equal(result.status, 'EVIDENCE_MATCHED_NOT_RELEASE_AUTHORIZED');
});
test('tar directory entries may contain ordinary descendants without ambiguity', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const archive = makeTarBytesWithEntries([
    { name: 'home/', typeflag: '5' },
    { name: 'home/account/', typeflag: '5' },
    { name: 'home/account/cheque.txt', content: 'synthetic cheque' }
  ]);
  fs.writeFileSync(f.backupPath, archive);
  f.payload.backup.archiveFormat = 'tar';
  f.payload.backup.archiveBytes = archive.length;
  f.payload.backup.sha256 = hash(archive);
  f.resign();
  const result = await verifyEvidence(f.evidence, f.options);
  assert.equal(result.status, 'EVIDENCE_MATCHED_NOT_RELEASE_AUTHORIZED');
});

test('tar member cannot traverse an earlier in-root symlink', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const archive = makeTarBytesWithEntries([
    { name: 'home/account/cheque.txt', content: 'synthetic cheque' },
    { name: 'home/account/public/link', typeflag: '2', linkname: '../cheque.txt' },
    { name: 'home/account/public/link/child.txt', content: 'must not be written through a link' }
  ]);
  fs.writeFileSync(f.backupPath, archive);
  f.payload.backup.archiveFormat = 'tar';
  f.payload.backup.archiveBytes = archive.length;
  f.payload.backup.sha256 = hash(archive);
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /backup_archive_tar_member_parent_not_directory/);
});

test('tar member cannot replace a path that already has descendants', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const archive = makeTarBytesWithEntries([
    { name: 'home/account/public/child.txt', content: 'synthetic child' },
    { name: 'home/account/public', typeflag: '2', linkname: '../cheque.txt' }
  ]);
  fs.writeFileSync(f.backupPath, archive);
  f.payload.backup.archiveFormat = 'tar';
  f.payload.backup.archiveBytes = archive.length;
  f.payload.backup.sha256 = hash(archive);
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /backup_archive_tar_non_directory_conflicts_with_descendant/);
});

test('tar paths that normalize to the same destination are rejected', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const archive = makeTarBytesWithEntries([
    { name: 'home/account/./cheque.txt', content: 'first synthetic version' },
    { name: 'home/account/cheque.txt', content: 'second synthetic version' }
  ]);
  fs.writeFileSync(f.backupPath, archive);
  f.payload.backup.archiveFormat = 'tar';
  f.payload.backup.archiveBytes = archive.length;
  f.payload.backup.sha256 = hash(archive);
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /backup_archive_tar_duplicate_member_path/);
});

test('a later tar member with a bad checksum is rejected', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const archive = makeTarBytesWithEntries([
    { name: 'first.txt', content: 'one' },
    { name: 'second.txt', content: 'two' }
  ]);
  archive[1024 + 148] ^= 1;
  fs.writeFileSync(f.backupPath, archive);
  f.payload.backup.archiveFormat = 'tar';
  f.payload.backup.archiveBytes = archive.length;
  f.payload.backup.sha256 = hash(archive);
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /backup_archive_tar_checksum_invalid/);
});
test('tar header fields reject non-zero bytes after a NUL terminator', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const archive = makeTarBytesWithEntries([{ name: 'safe.txt\0../outside.txt', content: 'synthetic' }]);
  fs.writeFileSync(f.backupPath, archive);
  f.payload.backup.archiveFormat = 'tar';
  f.payload.backup.archiveBytes = archive.length;
  f.payload.backup.sha256 = hash(archive);
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /backup_archive_tar_name_invalid/);
});
test('tar member paths cannot escape the archive root', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const archive = makeTarBytesWithEntries([{ name: '../outside.txt', content: 'synthetic' }]);
  fs.writeFileSync(f.backupPath, archive);
  f.payload.backup.archiveFormat = 'tar';
  f.payload.backup.archiveBytes = archive.length;
  f.payload.backup.sha256 = hash(archive);
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /backup_archive_tar_member_path_invalid/);
});
test('tar symlink targets cannot escape the archive root', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const archive = makeTarBytesWithEntries([
    { name: 'home/account/public/link', typeflag: '2', linkname: '../../../../outside' }
  ]);
  fs.writeFileSync(f.backupPath, archive);
  f.payload.backup.archiveFormat = 'tar';
  f.payload.backup.archiveBytes = archive.length;
  f.payload.backup.sha256 = hash(archive);
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /backup_archive_tar_link_target_invalid/);
});
test('PAX path overrides cannot escape the archive root', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const archive = makeTarBytesWithEntries([
    { name: 'PaxHeaders/entry', typeflag: 'x', content: makePaxRecord('path', '../outside.txt') },
    { name: 'safe.txt', content: 'synthetic' }
  ]);
  fs.writeFileSync(f.backupPath, archive);
  f.payload.backup.archiveFormat = 'tar';
  f.payload.backup.archiveBytes = archive.length;
  f.payload.backup.sha256 = hash(archive);
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /backup_archive_tar_pax_path_invalid/);
});
test('tar entries cannot claim more data than the archive contains', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const archive = rewriteTarHeaderSize(makeTarBytesWithEntries([{ name: 'truncated.txt', content: 'x' }]), 2048);
  fs.writeFileSync(f.backupPath, archive);
  f.payload.backup.archiveFormat = 'tar';
  f.payload.backup.archiveBytes = archive.length;
  f.payload.backup.sha256 = hash(archive);
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /backup_archive_tar_member_truncated/);
});
test('non-zero archive content after the tar terminator is rejected', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const valid = makeTarBytesWithEntries([{ name: 'one.txt', content: 'one' }]);
  const prefix = valid.subarray(0, valid.length - 1024);
  const archive = Buffer.concat([prefix, Buffer.alloc(1024), Buffer.alloc(512, 0x41), Buffer.alloc(1024)]);
  fs.writeFileSync(f.backupPath, archive);
  f.payload.backup.archiveFormat = 'tar';
  f.payload.backup.archiveBytes = archive.length;
  f.payload.backup.sha256 = hash(archive);
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /backup_archive_tar_data_after_terminator/);
});
test('backup archive byte count must match the actual file before it is accepted', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  f.payload.backup.archiveBytes += 1;
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /backup_archive_size_mismatch/);
});
test('tampered backup archive is rejected', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  fs.appendFileSync(f.backupPath, 'tamper');
  f.payload.backup.archiveBytes = fs.statSync(f.backupPath).size;
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /backup_archive_sha256_mismatch/);
});
test('tampered destination file is rejected', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  fs.appendFileSync(f.htmlPath, 'tamper');
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /destination_file_sha256_mismatch:index\.html/);
});
test('staging root overlapping production is rejected', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  f.payload.environment.productionDocumentRoot = path.join(f.staging, 'public');
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /staging_root_overlaps_production_document_root/);
});
test('a staging database fingerprint equal to production is rejected', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  f.payload.databaseProbe.stagingFingerprint = f.payload.databaseProbe.productionFingerprint;
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /staging_database_matches_production/);
});
test('hard-linked backup archive is rejected before hashing', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const external = path.join(f.root, 'external-backup');
  fs.copyFileSync(f.backupPath, external);
  fs.unlinkSync(f.backupPath);
  fs.linkSync(external, f.backupPath);
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /backup_archive_hardlink_forbidden/);
});

test('hard-linked preview artifact is rejected before hashing', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const external = path.join(f.root, 'external-preview');
  fs.copyFileSync(f.artifactPath, external);
  fs.unlinkSync(f.artifactPath);
  fs.linkSync(external, f.artifactPath);
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /preview_artifact_hardlink_forbidden/);
});

test('reviewer public key is opened without following a symlink', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const link = path.join(f.root, 'reviewer-link.pub.pem');
  fs.symlinkSync(f.reviewerPublicPath, link);
  f.options.reviewerPublicKeyPath = link;
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /reviewer_key_symlink_forbidden/);
});

test('hard-linked restore sentinel is rejected even when its bytes match', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const external = path.join(f.root, 'external-sentinel');
  fs.copyFileSync(f.sentinelPath, external);
  fs.unlinkSync(f.sentinelPath);
  fs.linkSync(external, f.sentinelPath);
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /restore_sentinel_hardlink_forbidden/);
});
test('empty restore sentinel is rejected even when its empty-file hash is correctly signed', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  fs.writeFileSync(f.sentinelPath, Buffer.alloc(0));
  f.payload.backup.sentinelSha256 = hash(Buffer.alloc(0));
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /restore_sentinel_size_invalid/);
});

test('restore sentinel must use the documented fixed filename', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const renamed = path.join(f.restore, 'operator-note.txt');
  fs.renameSync(f.sentinelPath, renamed);
  f.payload.backup.sentinelPath = renamed;
  f.payload.backup.sentinelSha256 = hash(fs.readFileSync(renamed));
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /restore_sentinel_name_invalid/);
});

test('restore tree outside the isolated staging root is rejected', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  f.payload.backup.restoreRoot = f.production;
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /restore_root_outside_staging/);
});
test('symlinked destination file is rejected even when its target hash matches', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const external = path.join(f.root, 'external-index.html');
  fs.copyFileSync(f.htmlPath, external);
  fs.unlinkSync(f.htmlPath);
  fs.symlinkSync(external, f.htmlPath);
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /symlink_forbidden/);
});
test('hard-linked destination file is rejected even when its bytes match', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const protectedFile = path.join(f.production, 'index.html');
  fs.copyFileSync(f.htmlPath, protectedFile);
  fs.unlinkSync(f.htmlPath);
  fs.linkSync(protectedFile, f.htmlPath);
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /destination_file_hardlink_forbidden:index\.html/);
});
test('operator and reviewer must use distinct trusted Ed25519 keys', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  f.evidence.attestations.reviewer = signPayload(f.payload, f.operatorPrivate);
  f.options.reviewerPublicKeyPath = f.operatorPublicPath;
  f.options.reviewerFingerprint = f.options.operatorFingerprint;
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /operator_and_reviewer_must_be_distinct/);
});
test('signature tampering is rejected', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  f.evidence.attestations.reviewer.signatureBase64 = Buffer.alloc(64, 7).toString('base64');
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /reviewer_signature_invalid/);
});
test('untrusted public-key fingerprint is rejected', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  f.options.reviewerFingerprint = 'd'.repeat(64);
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /reviewer_trusted_key_fingerprint_mismatch/);
});
test('secret-bearing evidence fields are rejected', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  f.payload.apiKey = 'synthetic-secret-placeholder';
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /sensitive_field_forbidden/);
});
test('unknown evidence fields are rejected before any attestation is trusted', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  f.payload.operatorNote = 'synthetic-only';
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /payload_fields_mismatch/);
});
test('pull_request merge-SHA artifact is not eligible for staging', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const integrityPath = path.join(f.destination, 'INTEGRITY.json');
  const manifest = JSON.parse(fs.readFileSync(integrityPath, 'utf8'));
  manifest.workflowCommit = 'b'.repeat(40);
  fs.writeFileSync(integrityPath, JSON.stringify(manifest, null, 2) + '\n');
  f.payload.destination.files.find(item => item.name === 'INTEGRITY.json').sha256 = hash(fs.readFileSync(integrityPath));
  const updatedArtifact = makeZip([
    { name: 'index.html', bytes: fs.readFileSync(f.htmlPath) },
    { name: 'INTEGRITY.json', bytes: fs.readFileSync(integrityPath) }
  ]);
  fs.writeFileSync(f.artifactPath, updatedArtifact);
  f.payload.previewArtifact.sha256 = hash(updatedArtifact);
  f.options.expectedPreviewArtifactSha256 = f.payload.previewArtifact.sha256;
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /destination_manifest_source_commit_mismatch/);
});
test('review artifact cannot claim deployment readiness', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  const integrityPath = path.join(f.destination, 'INTEGRITY.json');
  const manifest = JSON.parse(fs.readFileSync(integrityPath, 'utf8'));
  manifest.release.deploymentAuthorized = true;
  fs.writeFileSync(integrityPath, JSON.stringify(manifest, null, 2) + '\n');
  f.payload.destination.files.find(item => item.name === 'INTEGRITY.json').sha256 = hash(fs.readFileSync(integrityPath));
  const updatedArtifact = makeZip([
    { name: 'index.html', bytes: fs.readFileSync(f.htmlPath) },
    { name: 'INTEGRITY.json', bytes: fs.readFileSync(integrityPath) }
  ]);
  fs.writeFileSync(f.artifactPath, updatedArtifact);
  f.payload.previewArtifact.sha256 = hash(updatedArtifact);
  f.options.expectedPreviewArtifactSha256 = f.payload.previewArtifact.sha256;
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /review_artifact_release_boundary_invalid/);
});


test('IranHost restore handoff confirms the account panel and archive format before any restore command', () => {
  const runbook = fs.readFileSync(path.join(__dirname, '..', 'docs', 'preview-staging-restore-runbook.md'), 'utf8');
  const start = runbook.indexOf('## تأیید نوع پنل و قالب بکاپ پیش از هر دستور');
  assert.ok(start >= 0, 'restore runbook must contain a panel/archive preflight section');
  const section = runbook.slice(start).split(/\n## /, 1)[0];
  for (const required of [
    'cPanel',
    'SolidCP',
    'قالبی',
    'ابزار و نسخه',
    'Restore درجا',
    'Sandbox مستقل',
    'نشست تعاملی',
    'OTP',
    'کلید API'
  ]) {
    assert.ok(section.includes(required), 'restore preflight must explicitly cover: ' + required);
  }
  assert.match(section, /Complete/);
  assert.match(section, /۱۴۰٫۳۸ مگابایت/);
  for (const required of ['tar.gz', 'POSIX ustar', 'archiveFormat', 'archiveBytes', 'مسیرهای تکراری پس از نرمال‌سازی']) {
    assert.ok(runbook.includes(required), 'restore runbook must document archive validation: ' + required);
  }
});


test('artifact readback record binds the exact push artifact and preserves every release blocker', () => {
  const record = fs.readFileSync(path.join(__dirname, '..', 'docs', 'preview-artifact-readback-15137958832-20261126.md'), 'utf8');
  for (const required of [
    '15137958832',
    '45861616298',
    '45861624092',
    '5513fca9d35e0b712e2a6bdfb3072501c0f89fd7',
    '03cefd03bc962e8e42f1e283112e8228ee80dd285e6774be0b332242281becbe',
    '2bcd63edbeb1490032b92aacd384b28537e6eef33d90f882b3068b1f65bcc1c1',
    'NOT_READY',
    'backupRestoreVerified = false',
    'destinationVerified = false',
    'deploymentAuthorized = false'
  ]) {
    assert.ok(record.includes(required), 'artifact readback must preserve: ' + required);
  }
  assert.match(record, /رویداد ساخت: `push`/);
  assert.match(record, /رویداد `pull_request` عمداً Skip شدند/);
  assert.match(record, /با هر Commit جدید، Artifact جدید باید جداگانه ساخته و اعتبارسنجی شود/);
});


test('preview evidence signer accepts a private key file restricted to its owner', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-signing-key-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const pair = crypto.generateKeyPairSync('ed25519');
  const pem = pair.privateKey.export({ type: 'pkcs8', format: 'pem' });
  const keyPath = path.join(root, 'reviewer.pem');
  fs.writeFileSync(keyPath, pem, { mode: 0o600 });
  fs.chmodSync(keyPath, 0o600);
  assert.equal(readPrivateKeyFile(keyPath).toString(), pem);
  assert.equal(typeof signPayload({ schemaVersion: 1 }, readPrivateKeyFile(keyPath)).signatureBase64, 'string');
});

test('preview evidence signer rejects a symlinked private key path', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-signing-key-link-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const pair = crypto.generateKeyPairSync('ed25519');
  const pem = pair.privateKey.export({ type: 'pkcs8', format: 'pem' });
  const target = path.join(root, 'target.pem');
  const link = path.join(root, 'link.pem');
  fs.writeFileSync(target, pem, { mode: 0o600 });
  fs.chmodSync(target, 0o600);
  fs.symlinkSync(target, link);
  assert.throws(() => readPrivateKeyFile(link), /private_key_symlink_forbidden/);
});

test('preview evidence signer rejects group-readable or world-readable private keys', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-signing-key-mode-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const pair = crypto.generateKeyPairSync('ed25519');
  const pem = pair.privateKey.export({ type: 'pkcs8', format: 'pem' });
  const keyPath = path.join(root, 'too-open.pem');
  fs.writeFileSync(keyPath, pem, { mode: 0o644 });
  fs.chmodSync(keyPath, 0o644);
  assert.throws(() => readPrivateKeyFile(keyPath), /private_key_file_permissions_too_open/);
});


test('IranHost Complete label and backup size metadata cannot substitute for isolated restore evidence', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  // Provider-side status and byte count are metadata only. They must not be
  // accepted as proof in the signed evidence payload or bypass restore checks.
  f.payload.backup.status = 'Complete';
  f.payload.backup.sizeBytes = 140.38 * 1024 * 1024;
  f.resign();
  await assert.rejects(
    () => verifyEvidence(f.evidence, f.options),
    /backup_fields_mismatch/
  );
});


test('restore evidence timestamps require strict RFC3339 rather than Date.parse natural-language input', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  f.payload.backup.restoreCompletedAt = 'Nov 26, 2026 09:00:00Z';
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /backup_restore_invalid_timestamp/);
});

test('restore evidence timestamps reject impossible calendar dates and out-of-range offsets', async t => {
  const invalidValues = [
    '2026-02-30T09:00:00Z',
    '2026-11-26T09:00:00+25:00',
    '2026-11-26T09:00:00+03:75',
    '2026-11-26T09:00:00-00:00'
  ];
  for (const value of invalidValues) {
    const f = makeFixture();
    try {
      f.payload.databaseProbe.testedAt = value;
      f.resign();
      await assert.rejects(
        () => verifyEvidence(f.evidence, f.options),
        /database_probe_invalid_timestamp/,
        'must reject ' + value
      );
    } finally {
      f.cleanup();
    }
  }
});

test('restore evidence accepts a valid explicit timezone offset and compares its instant', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  f.payload.databaseProbe.testedAt = '2026-11-26T12:31:00+03:30';
  f.resign();
  const result = await verifyEvidence(f.evidence, f.options);
  assert.equal(result.status, 'EVIDENCE_MATCHED_NOT_RELEASE_AUTHORIZED');
});


test('signed evidence rejects missing or unsupported OS-level isolation metadata', async t => {
  const f = makeFixture(); t.after(f.cleanup);
  delete f.payload.environment.isolation;
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /environment_fields_mismatch/);
  f.payload.environment.isolation = {
    mechanism: 'shared-document-root',
    stagingBoundaryFingerprint: 'd'.repeat(64),
    productionBoundaryFingerprint: 'e'.repeat(64),
    productionFilesystemAccess: 'none',
    productionDatabaseAccess: 'none'
  };
  f.resign();
  await assert.rejects(() => verifyEvidence(f.evidence, f.options), /environment_isolation_mechanism_unsupported/);
});

test('signed evidence rejects equal isolation boundaries and any staging access to production', async t => {
  const cases = [
    { mutate: isolation => { isolation.productionBoundaryFingerprint = isolation.stagingBoundaryFingerprint; }, expected: /environment_isolation_boundaries_must_differ/ },
    { mutate: isolation => { isolation.productionFilesystemAccess = 'read-only'; }, expected: /staging_production_filesystem_access_forbidden/ },
    { mutate: isolation => { isolation.productionDatabaseAccess = 'read-only'; }, expected: /staging_production_database_access_forbidden/ },
    { mutate: isolation => { isolation.stagingBoundaryFingerprint = 'not-a-fingerprint'; }, expected: /environment_isolation_fingerprint_invalid/ }
  ];
  for (const item of cases) {
    const f = makeFixture();
    try {
      item.mutate(f.payload.environment.isolation);
      f.resign();
      await assert.rejects(() => verifyEvidence(f.evidence, f.options), item.expected);
    } finally {
      f.cleanup();
    }
  }
});

test('restore runbook requires signed OS-boundary fingerprints and zero production access', () => {
  const runbook = fs.readFileSync(path.join(__dirname, '..', 'docs', 'preview-staging-restore-runbook.md'), 'utf8');
  for (const required of [
    'stagingBoundaryFingerprint',
    'productionBoundaryFingerprint',
    'productionFilesystemAccess',
    'productionDatabaseAccess',
    'dedicated-os-user',
    'container',
    'separate-vm',
    'environmentIsolationIndependentlyVerified',
    'عمداً false می‌ماند'
  ]) {
    assert.ok(runbook.includes(required), 'restore runbook must document: ' + required);
  }
});
