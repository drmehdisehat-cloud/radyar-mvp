'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { assertEvidenceFilePermissions, assertEvidenceOutsideCheckout, assertManifestOutsideCheckout, verifyRestoreEvidenceBundle } = require('../scripts/verify-restore-evidence-bundle.cjs');

const SCRIPT = path.join(__dirname, '../scripts/verify-restore-evidence-bundle.cjs');
const digest = bytes => crypto.createHash('sha256').update(bytes).digest('hex');

function makeFixture(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-restore-evidence-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const now = Date.now();
  const restoreCompleted = new Date(now - 120000).toISOString();
  const reviewed = new Date(now - 60000).toISOString();
  const restoreTargetId = 'synthetic-isolated-target';
  const restoreDatabaseName = 'synthetic_restore_db';
  const restoreDatabaseUser = 'synthetic_restore_user';
  const databaseProbe = {
    schema: 'dadyar-isolated-db-probe-v1',
    probe_ok: true,
    query: "SELECT DATABASE(), SUBSTRING_INDEX(CURRENT_USER(), '@', 1), 1, VERSION()",
    database_name: restoreDatabaseName,
    database_user: restoreDatabaseUser,
    connection_test_value: 1,
    server_version: '8.0.36',
    restore_target_id: restoreTargetId,
    database_name_separation_verified: true,
    database_user_separation_verified: true,
    observed_at_utc: new Date(now - 90000).toISOString()
  };
  const contents = {
    archive: Buffer.from('synthetic backup archive bytes'),
    restored_marker: Buffer.from('synthetic restored marker'),
    restore_log: Buffer.from('synthetic restore completed; exit=0'),
    database_probe: Buffer.from(JSON.stringify(databaseProbe))
  };
  const restoreRoot = path.join(directory, 'isolated-restore');
  const productionRoot = path.join(directory, 'production', 'public_html');
  fs.mkdirSync(restoreRoot, { mode: 0o700 });
  fs.mkdirSync(productionRoot, { recursive: true });
  const paths = {
    archive: path.join(directory, 'archive.evidence'),
    restored_marker: path.join(restoreRoot, 'index.html'),
    restore_log: path.join(directory, 'restore.log'),
    database_probe: path.join(directory, 'database-probe.json')
  };
  for (const [name, bytes] of Object.entries(contents)) {
    fs.writeFileSync(paths[name], bytes, { mode: 0o600 });
  }
  const manifest = {
    evidence: 'independent-restore-manifest-v1',
    restore_proven: true,
    backup_provider: 'iranhost',
    source_site_origin: 'https://mehdisehat.ir',
    backup_id: 'synthetic-iranhost-backup-001',
    backup_created_at: new Date(now - 240000).toISOString(),
    archive_size_bytes: contents.archive.length,
    archive_sha256: digest(contents.archive),
    restored_marker_sha256: digest(contents.restored_marker),
    restore_log_sha256: digest(contents.restore_log),
    database_probe_sha256: digest(contents.database_probe),
    restore_exit_code: 0,
    restore_target_isolated: true,
    production_database_untouched: true,
    database_probe_passed: true,
    outbound_integrations_disabled: true,
    reviewer_attested: true,
    restore_target_id: restoreTargetId,
    restore_operator: 'Synthetic Operator',
    independent_reviewer: 'Synthetic Reviewer',
    restore_database_name: restoreDatabaseName,
    production_database_name: 'synthetic_live_db',
    restore_database_user: restoreDatabaseUser,
    production_database_user: 'synthetic_live_user',
    restore_target_path: fs.realpathSync(restoreRoot),
    restore_target_realpath: fs.realpathSync(restoreRoot),
    production_document_root: fs.realpathSync(productionRoot),
    production_document_root_realpath: fs.realpathSync(productionRoot),
    restore_completed_at: restoreCompleted,
    reviewed_at: reviewed
  };
  return { directory, restoreRoot, productionRoot, contents, paths, manifest };
}

function verify(fixture, overrides = {}) {
  return verifyRestoreEvidenceBundle({
    manifest: fixture.manifest,
    archivePath: fixture.paths.archive,
    restoredMarkerPath: fixture.paths.restored_marker,
    restoreLogPath: fixture.paths.restore_log,
    databaseProbePath: fixture.paths.database_probe,
    ...overrides
  });
}

test('all four external evidence files match the manifest without claiming restore proof', t => {
  const fixture = makeFixture(t);
  const result = verify(fixture);
  assert.equal(result.status, 'EVIDENCE_BYTES_MATCH_MANIFEST_NOT_RESTORE_PROOF');
  assert.equal(result.matched, true);
  assert.deepEqual(Object.keys(result.files).sort(), ['archive', 'database_probe', 'restore_log', 'restored_marker']);
  assert.equal(result.database_probe_schema_verified, true);
  assert.equal(result.restore_operation_independently_verified, false);
  assert.equal(result.signer_identity_verified, false);
  assert.equal(result.deployment_authorized, false);
});

test('rejects a group/world-readable restore root because it can expose restored client files', t => {
  const fixture = makeFixture(t);
  fs.chmodSync(fixture.restoreRoot, 0o755);
  assert.throws(() => verify(fixture), /restore_target_must_be_owner_only/);
  assert.equal(fixture.manifest.restore_target_realpath, fixture.restoreRoot);
});


for (const [label, field] of [
  ['archive', 'archive_sha256'],
  ['restored marker', 'restored_marker_sha256'],
  ['restore log', 'restore_log_sha256'],
  ['database probe', 'database_probe_sha256']
]) {
  test('rejects tampered ' + label + ' bytes', t => {
    const fixture = makeFixture(t);
    const key = label === 'restored marker' ? 'restored_marker' : label === 'database probe' ? 'database_probe' : label.replaceAll(' ', '_');
    fs.appendFileSync(fixture.paths[key], Buffer.from('tamper'));
    assert.throws(() => verify(fixture), new RegExp(key + '_sha256_mismatch'));
    assert.equal(typeof fixture.manifest[field], 'string');
  });
}

test('rejects a manifest archive byte count that differs from the downloaded archive', t => {
  const fixture = makeFixture(t);
  fixture.manifest.archive_size_bytes += 1;
  assert.throws(() => verify(fixture), /archive_size_bytes_mismatch/);
});

test('rejects reusing one file for two evidence roles', t => {
  const fixture = makeFixture(t);
  const shared = path.join(fixture.directory, 'shared.evidence');
  fs.writeFileSync(shared, fixture.contents.archive, { mode: 0o600 });
  assert.throws(() => verify(fixture, { archivePath: shared, restoreLogPath: shared }), /must_be_a_distinct_evidence_file/);
});

test('rejects archive evidence stored under the production document root', t => {
  const fixture = makeFixture(t);
  const unsafeArchive = path.join(fixture.productionRoot, 'backup.evidence');
  fs.writeFileSync(unsafeArchive, fixture.contents.archive, { mode: 0o600 });
  assert.throws(() => verify(fixture, { archivePath: unsafeArchive }), /archive_inside_production_document_root/);
});

test('rejects database probe evidence stored under the production document root', t => {
  const fixture = makeFixture(t);
  const unsafeProbe = path.join(fixture.productionRoot, 'database-probe.json');
  fs.writeFileSync(unsafeProbe, fixture.contents.database_probe, { mode: 0o600 });
  assert.throws(() => verify(fixture, { databaseProbePath: unsafeProbe }), /database_probe_inside_production_document_root/);
});

test('requires the restored marker to be inside the isolated restore target', t => {
  const fixture = makeFixture(t);
  const outsideMarker = path.join(fixture.directory, 'marker-outside-restore.evidence');
  fs.writeFileSync(outsideMarker, fixture.contents.restored_marker, { mode: 0o600 });
  assert.throws(() => verify(fixture, { restoredMarkerPath: outsideMarker }), /restored_marker_outside_restore_target/);
});

test('rejects a symlinked isolated restore directory', t => {
  const fixture = makeFixture(t);
  const alias = path.join(fixture.directory, 'restore-alias');
  fs.symlinkSync(fixture.restoreRoot, alias, 'dir');
  fixture.manifest.restore_target_path = alias;
  fixture.manifest.restore_target_realpath = alias;
  assert.throws(() => verify(fixture), /restore_target_path_contains_symlink/);
});


test('resolves a symlinked checkout root before classifying evidence paths', t => {
  const fixture = makeFixture(t);
  const checkoutRoot = fs.realpathSync(path.resolve(__dirname, '..'));
  const checkoutAlias = path.join(fixture.directory, 'checkout-alias');
  fs.symlinkSync(checkoutRoot, checkoutAlias, 'dir');

  assert.throws(
    () => assertEvidenceOutsideCheckout(__filename, checkoutAlias, 'archive'),
    /archive_path_inside_git_checkout/
  );
  assert.equal(assertEvidenceOutsideCheckout(fixture.paths.archive, checkoutAlias, 'archive'), true);
});

test('rejects evidence files inside the Git checkout', t => {
  const fixture = makeFixture(t);
  assert.throws(() => verify(fixture, { archivePath: __filename }), /archive_path_inside_git_checkout/);
});

test('rejects symlinked evidence paths', t => {
  const fixture = makeFixture(t);
  const alias = path.join(fixture.directory, 'archive-link');
  fs.symlinkSync(fixture.paths.archive, alias);
  assert.throws(() => verify(fixture, { archivePath: alias }), /archive_path_contains_symlink/);
});

test('rejects evidence files below a group/world-writable parent directory', t => {
  const fixture = makeFixture(t);
  const evidenceRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-shared-evidence-'));
  t.after(() => fs.rmSync(evidenceRoot, { recursive: true, force: true }));
  const unsafeArchive = path.join(evidenceRoot, 'archive.evidence');
  fs.writeFileSync(unsafeArchive, fixture.contents.archive, { mode: 0o600 });
  fs.chmodSync(evidenceRoot, 0o777);
  assert.throws(() => verify(fixture, { archivePath: unsafeArchive }),
    /archive_parent_must_not_be_group_or_world_writable/);
});

test('CLI rejects a restore manifest inside the Git checkout before parsing it', t => {
  const fixture = makeFixture(t);
  const checkoutRoot = fs.realpathSync(path.resolve(__dirname, '..'));
  const manifestDirectory = fs.mkdtempSync(path.join(checkoutRoot, '.dadyar-manifest-inside-checkout-'));
  t.after(() => fs.rmSync(manifestDirectory, { recursive: true, force: true }));
  const manifestPath = path.join(manifestDirectory, 'manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(fixture.manifest), { mode: 0o600 });

  assert.throws(
    () => assertManifestOutsideCheckout(manifestPath, checkoutRoot),
    /manifest_inside_git_checkout/
  );

  const result = spawnSync(process.execPath, [
    SCRIPT,
    '--manifest', manifestPath,
    '--archive', fixture.paths.archive,
    '--restored-marker', fixture.paths.restored_marker,
    '--restore-log', fixture.paths.restore_log,
    '--database-probe', fixture.paths.database_probe
  ], { encoding: 'utf8', timeout: 5000 });
  assert.equal(result.status, 1);
  assert.match(result.stdout, /manifest_inside_git_checkout/);
  assert.equal(JSON.parse(result.stdout).deployment_authorized, false);
});

test('rejects an external symlink alias whose real manifest target is inside the Git checkout', t => {
  const fixture = makeFixture(t);
  const checkoutRoot = fs.realpathSync(path.resolve(__dirname, '..'));
  const internalManifestTarget = path.join(checkoutRoot, 'README.md');
  const externalAlias = path.join(fixture.directory, 'manifest-alias.json');
  fs.symlinkSync(internalManifestTarget, externalAlias);

  assert.throws(
    () => assertManifestOutsideCheckout(externalAlias, checkoutRoot),
    /manifest_inside_git_checkout/
  );
});

test('CLI verifies synthetic external evidence and emits non-authorizing status', t => {
  const fixture = makeFixture(t);
  const manifestPath = path.join(fixture.directory, 'manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(fixture.manifest), { mode: 0o600 });
  const result = spawnSync(process.execPath, [
    SCRIPT,
    '--manifest', manifestPath,
    '--archive', fixture.paths.archive,
    '--restored-marker', fixture.paths.restored_marker,
    '--restore-log', fixture.paths.restore_log,
    '--database-probe', fixture.paths.database_probe
  ], { encoding: 'utf8', timeout: 5000 });
  assert.equal(result.status, 0, result.stderr);
  const output = JSON.parse(result.stdout);
  assert.equal(output.matched, true);
  assert.equal(output.deployment_authorized, false);
});

test('rejects FIFOs without blocking the verifier', t => {
  if (process.platform === 'win32') return t.skip('mkfifo is POSIX-only');
  const fixture = makeFixture(t);
  const fifo = path.join(fixture.directory, 'archive.pipe');
  const created = spawnSync('mkfifo', [fifo], { encoding: 'utf8' });
  if (created.error || created.status !== 0) return t.skip('mkfifo unavailable');
  const manifestPath = path.join(fixture.directory, 'manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(fixture.manifest), { mode: 0o600 });
  const result = spawnSync(process.execPath, [
    SCRIPT,
    '--manifest', manifestPath,
    '--archive', fifo,
    '--restored-marker', fixture.paths.restored_marker,
    '--restore-log', fixture.paths.restore_log,
    '--database-probe', fixture.paths.database_probe
  ], { encoding: 'utf8', timeout: 2000 });
  assert.notEqual(result.error?.code, 'ETIMEDOUT', 'FIFO evidence must not block the CLI');
  assert.equal(result.status, 1);
  assert.match(result.stdout, /archive_must_be_regular_file/);
});


test('rejects an isolated restore target that contains the production document root', t => {
  const fixture = makeFixture(t);
  const nestedProductionRoot = path.join(fixture.restoreRoot, 'production', 'public_html');
  fs.mkdirSync(nestedProductionRoot, { recursive: true });
  const canonicalProductionRoot = fs.realpathSync(nestedProductionRoot);
  fixture.manifest.production_document_root = canonicalProductionRoot;
  fixture.manifest.production_document_root_realpath = canonicalProductionRoot;
  assert.throws(() => verify(fixture), /restore_manifest_schema_or_consistency_invalid/);
});

for (const [label, pathKey, contentKey] of [
  ['archive', 'archivePath', 'archive'],
  ['restore log', 'restoreLogPath', 'restore_log'],
  ['database probe', 'databaseProbePath', 'database_probe']
]) {
  test('rejects ' + label + ' evidence stored inside the isolated restore target', t => {
    const fixture = makeFixture(t);
    const insideRestore = path.join(fixture.restoreRoot, 'evidence-' + contentKey + '.bin');
    fs.writeFileSync(insideRestore, fixture.contents[contentKey], { mode: 0o600 });
    assert.throws(() => verify(fixture, { [pathKey]: insideRestore }), new RegExp(contentKey + '_inside_restore_target'));
  });
}

for (const [label, protectedRoot] of [
  ['isolated restore target', 'restoreRoot'],
  ['production document root', 'productionRoot']
]) {
  test('CLI rejects a manifest stored inside the ' + label, t => {
    const fixture = makeFixture(t);
    const manifestPath = path.join(fixture[protectedRoot], 'manifest.json');
    fs.writeFileSync(manifestPath, JSON.stringify(fixture.manifest), { mode: 0o600 });
    const result = spawnSync(process.execPath, [
      SCRIPT,
      '--manifest', manifestPath,
      '--archive', fixture.paths.archive,
      '--restored-marker', fixture.paths.restored_marker,
      '--restore-log', fixture.paths.restore_log,
      '--database-probe', fixture.paths.database_probe
    ], { encoding: 'utf8', timeout: 5000 });
    assert.equal(result.status, 1);
    assert.match(result.stdout, /manifest_inside_protected_root/);
    assert.equal(JSON.parse(result.stdout).deployment_authorized, false);
  });
}


if (process.platform !== 'win32') {
  for (const [label, pathKey, mode] of [
    ['archive', 'archive', 0o644],
    ['restore log', 'restore_log', 0o640],
    ['database probe', 'database_probe', 0o604]
  ]) {
    test('rejects group/world-accessible ' + label + ' evidence', t => {
      const fixture = makeFixture(t);
      fs.chmodSync(fixture.paths[pathKey], mode);
      assert.throws(() => verify(fixture), /must_be_owner_only/);
    });
  }

  test('rejects a group/world-writable restored marker', t => {
    const fixture = makeFixture(t);
    fs.chmodSync(fixture.paths.restored_marker, 0o666);
    assert.throws(() => verify(fixture), /restored_marker_must_not_be_group_or_world_writable/);
  });

  test('CLI rejects a group/world-readable manifest before parsing it', t => {
    const fixture = makeFixture(t);
    const manifestPath = path.join(fixture.directory, 'manifest.json');
    fs.writeFileSync(manifestPath, JSON.stringify(fixture.manifest), { mode: 0o600 });
    fs.chmodSync(manifestPath, 0o644);
    const result = spawnSync(process.execPath, [
      SCRIPT,
      '--manifest', manifestPath,
      '--archive', fixture.paths.archive,
      '--restored-marker', fixture.paths.restored_marker,
      '--restore-log', fixture.paths.restore_log,
      '--database-probe', fixture.paths.database_probe
    ], { encoding: 'utf8', timeout: 5000 });
    assert.equal(result.status, 1);
    assert.match(result.stdout, /manifest_must_be_owner_only/);
    assert.equal(JSON.parse(result.stdout).deployment_authorized, false);
  });

  test('CLI rejects a manifest below a group/world-writable parent directory', t => {
    const fixture = makeFixture(t);
    const manifestRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-shared-manifest-'));
    t.after(() => fs.rmSync(manifestRoot, { recursive: true, force: true }));
    const manifestPath = path.join(manifestRoot, 'manifest.json');
    fs.writeFileSync(manifestPath, JSON.stringify(fixture.manifest), { mode: 0o600 });
    fs.chmodSync(manifestRoot, 0o777);
    const result = spawnSync(process.execPath, [
      SCRIPT,
      '--manifest', manifestPath,
      '--archive', fixture.paths.archive,
      '--restored-marker', fixture.paths.restored_marker,
      '--restore-log', fixture.paths.restore_log,
      '--database-probe', fixture.paths.database_probe
    ], { encoding: 'utf8', timeout: 5000 });
    assert.equal(result.status, 1);
    assert.match(result.stdout, /manifest_parent_must_not_be_group_or_world_writable/);
    assert.equal(JSON.parse(result.stdout).deployment_authorized, false);
  });
}


if (process.platform !== 'win32') {
  test('accepts evidence files owned by root or the service user', () => {
    const serviceUid = BigInt(process.geteuid());
    for (const uid of new Set([0n, serviceUid])) {
      assert.doesNotThrow(() => assertEvidenceFilePermissions({ uid, mode: 0o600n }, 'archive', true));
      assert.doesNotThrow(() => assertEvidenceFilePermissions({ uid, mode: 0o644n }, 'restored_marker', false));
    }
  });

  test('rejects evidence files owned by an unrelated account', () => {
    const serviceUid = BigInt(process.geteuid());
    const foreignUid = serviceUid === 0n ? 1n : serviceUid + 1n;
    assert.throws(
      () => assertEvidenceFilePermissions({ uid: foreignUid, mode: 0o644n }, 'restored_marker', false),
      /restored_marker_must_be_owned_by_root_or_service_user/
    );
    assert.throws(
      () => assertEvidenceFilePermissions({ uid: foreignUid, mode: 0o600n }, 'manifest', true),
      /manifest_must_be_owned_by_root_or_service_user/
    );
  });
}

if (process.platform !== 'win32') {
  test('rejects setuid/setgid/sticky permission bits on sensitive evidence', t => {
    const fixture = makeFixture(t);
    fs.chmodSync(fixture.paths.archive, 0o4700);
    assert.throws(() => verify(fixture), /archive_special_permission_bits_forbidden/);
  });
}

test('rejects an isolated restore target inside the Git checkout', t => {
  const fixture = makeFixture(t);
  const repoRoot = path.resolve(__dirname, '..');
  const unsafeRestoreRoot = fs.mkdtempSync(path.join(repoRoot, '.dadyar-restore-inside-checkout-'));
  t.after(() => fs.rmSync(unsafeRestoreRoot, { recursive: true, force: true }));
  const marker = path.join(unsafeRestoreRoot, 'index.html');
  fs.writeFileSync(marker, fixture.contents.restored_marker, { mode: 0o600 });
  fixture.manifest.restore_target_path = fs.realpathSync(unsafeRestoreRoot);
  fixture.manifest.restore_target_realpath = fs.realpathSync(unsafeRestoreRoot);
  fixture.paths.restored_marker = marker;
  assert.throws(() => verify(fixture), /restore_target_overlaps_git_checkout/);
});


if (process.platform !== 'win32') {
  test('rejects a group-writable isolated restore target directory', t => {
    const fixture = makeFixture(t);
    fs.chmodSync(fixture.restoreRoot, 0o775);
    assert.throws(() => verify(fixture), /restore_target_must_not_be_group_or_world_writable/);
  });

  test('rejects a world-writable production document root', t => {
    const fixture = makeFixture(t);
    fs.chmodSync(fixture.productionRoot, 0o777);
    assert.throws(() => verify(fixture), /production_document_root_must_not_be_group_or_world_writable/);
  });

  test('rejects a group-writable ancestor of the isolated restore target', t => {
    const fixture = makeFixture(t);
    fs.chmodSync(fixture.directory, 0o777);
    assert.throws(() => verify(fixture), /restore_target_ancestor_must_not_be_group_or_world_writable/);
  });
}
