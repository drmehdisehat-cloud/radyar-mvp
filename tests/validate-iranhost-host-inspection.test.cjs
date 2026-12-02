'use strict';
const test = require('node:test');
const { execFileSync } = require('node:child_process');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { validateHostInspection, readOwnerEvidenceFile } = require('../scripts/validate-iranhost-host-inspection.cjs');

function validRecord() {
  return {
    evidence: 'iranhost-host-inspection-v1',
    provider: 'iranhost',
    account_domain: 'mehdisehat.ir',
    host_ticket_reference: 'IH-2026-1130-042',
    panel_type: 'solidcp',
    panel_name: 'SolidCP 1.5.1',
    panel_confirmed_for_account: true,
    backup_format: 'provider-full-account-archive',
    backup_archive: {
      backup_id: 'backup-2026-11-30-01',
      created_at_utc: '2026-11-30T16:00:00Z',
      downloaded_at_utc: '2026-12-01T17:00:00Z',
      file_name: 'full-account-20261130.tar.gz',
      size_bytes: 147200000,
      sha256: 'a'.repeat(64)
    },
    restore_tool: 'IranHost isolated restore service',
    restore_tool_version: 'provider-confirmed-2026-11',
    restore_mode: 'provider-managed-sandbox',
    inspection_completed_at: '2026-11-30T17:00:00Z',
    sandbox: {
      sandbox_id: 'sandbox-2026-11-30-01',
      separate_account: true,
      production_document_root_realpath: '/srv/www/mehdisehat/public_html',
      sandbox_document_root_realpath: '/srv/staging/mehdisehat',
      separate_database: true,
      separate_database_user: true,
      access_restricted_before_content: true,
      tls_valid: true,
      outbound_integrations_disabled: true,
      rollback_available: true
    }
  };
}

test('complete synthetic host report is only ready for independent review, never release', () => {
  const report = validateHostInspection(validRecord());
  assert.equal(report.status, 'HOST_INSPECTION_READY_FOR_INDEPENDENT_REVIEW', JSON.stringify(report));
  assert.equal(report.host_inspection_ready_for_independent_review, true);
  assert.equal(report.backup_archive_bytes_verified, false);
  assert.equal(report.restore_proven, false);
  assert.equal(report.destination_validated, false);
  assert.equal(report.deployment_authorized, false);
  assert.deepEqual(report.issues, []);
});

test('rejects unknown fields, including credentials and private-key material', () => {
  for (const field of ['password', 'api_key', 'access_token', 'private_key', 'database_password']) {
    const record = validRecord();
    record[field] = 'synthetic-secret-must-never-be-accepted';
    const report = validateHostInspection(record);
    assert.equal(report.host_inspection_ready_for_independent_review, false, field);
    assert.ok(report.issues.includes('record_unsupported_field:' + field), field);
  }
});

test('rejects secret-like material embedded in otherwise allowed evidence fields without echoing it', () => {
  const cases = [
    record => { record.panel_name = 'SolidCP Bearer syntheticBearerTokenValue123456789'; },
    record => { record.restore_tool_version = ['sk', 'proj', 'syntheticProjectKeyValue123456789'].join('-'); },
    record => { record.host_ticket_reference = 'Bearer syntheticTicketBearerValue123456789'; },
    record => { record.sandbox.sandbox_id = 'sandbox-password=syntheticValue123'; },
    record => { record.restore_tool = 'mysql://synthetic-user:synthetic-password@db.invalid/name'; }
  ];
  for (const mutate of cases) {
    const record = validRecord();
    mutate(record);
    const report = validateHostInspection(record);
    assert.equal(report.host_inspection_ready_for_independent_review, false);
    assert.ok(report.issues.includes('record_secret_like_material_detected'));
    assert.doesNotMatch(JSON.stringify(report), /syntheticBearerTokenValue|syntheticProjectKeyValue|syntheticTicketBearerValue|syntheticValue123/);
  }
});

test('rejects backup Complete status or an unspecified backup format', () => {
  for (const backupFormat of ['Complete', 'unknown', 'unspecified']) {
    const report = validateHostInspection({ ...validRecord(), backup_format: backupFormat });
    assert.ok(report.issues.includes('backup_format_not_identified'));
    assert.equal(report.restore_proven, false);
  }
});

test('requires downloaded archive identity metadata, not a displayed size or Complete label', () => {
  const mutations = [
    record => { delete record.backup_archive.sha256; },
    record => { record.backup_archive.size_bytes = '140.38 MB'; },
    record => { record.backup_archive.size_bytes = 0; },
    record => { record.backup_archive.sha256 = '0'.repeat(64); },
    record => { record.backup_archive.sha256 = 'not-a-sha256'; },
    record => { record.backup_archive.file_name = '../backup.tar.gz'; },
    record => { record.backup_archive.downloaded_at_utc = '2026-11-29T17:00:00Z'; },
    record => { record.backup_archive.downloaded_at_utc = '2026-12-02T17:00:00Z'; }
  ];
  for (const mutate of mutations) {
    const record = validRecord();
    mutate(record);
    const report = validateHostInspection(record);
    assert.equal(report.host_inspection_ready_for_independent_review, false);
    assert.equal(report.backup_archive_bytes_verified, false);
    assert.equal(report.restore_proven, false);
  }
});

test('a syntactically valid archive SHA-256 remains metadata until actual archive bytes are rehashed', () => {
  const report = validateHostInspection(validRecord());
  assert.equal(report.host_inspection_ready_for_independent_review, true);
  assert.equal(report.backup_archive_bytes_verified, false);
  assert.equal(report.restore_proven, false);
  assert.equal(report.destination_validated, false);
  assert.equal(report.deployment_authorized, false);
});

test('requires the control panel to be confirmed for the exact hosting account', () => {
  const report = validateHostInspection({ ...validRecord(), panel_confirmed_for_account: false });
  assert.ok(report.issues.includes('control_panel_not_confirmed_for_this_account'));
  assert.equal(report.host_inspection_ready_for_independent_review, false);
});

test('rejects in-place restore even when every other host field is complete', () => {
  const report = validateHostInspection({ ...validRecord(), restore_mode: 'in-place' });
  assert.ok(report.issues.includes('restore_must_target_an_isolated_sandbox'));
});

test('requires a separate account, database, and database user', () => {
  for (const key of ['separate_account', 'separate_database', 'separate_database_user']) {
    const record = validRecord();
    record.sandbox[key] = false;
    const report = validateHostInspection(record);
    assert.ok(report.issues.includes('sandbox_requirement_not_confirmed:' + key));
  }
});

test('requires access restriction, TLS, disabled outbound integrations, and rollback', () => {
  for (const key of ['access_restricted_before_content', 'tls_valid', 'outbound_integrations_disabled', 'rollback_available']) {
    const record = validRecord();
    record.sandbox[key] = false;
    const report = validateHostInspection(record);
    assert.ok(report.issues.includes('sandbox_requirement_not_confirmed:' + key));
  }
});

test('rejects nested, overlapping, noncanonical, relative, and backslash host paths', () => {
  const cases = [
    ['/srv/www/mehdisehat/public_html', '/srv/www/mehdisehat/public_html/restore'],
    ['/srv/staging/mehdisehat', '/srv/staging/mehdisehat/restore'],
    ['/srv/www//public_html', '/srv/staging/mehdisehat'],
    ['/srv/www/../public_html', '/srv/staging/mehdisehat'],
    ['relative/public_html', '/srv/staging/mehdisehat'],
    ['/srv/www/mehdisehat/public_html', 'C:\\\\staging\\\\preview']
  ];
  for (const [production, staging] of cases) {
    const record = validRecord();
    record.sandbox.production_document_root_realpath = production;
    record.sandbox.sandbox_document_root_realpath = staging;
    const report = validateHostInspection(record);
    assert.equal(report.host_inspection_ready_for_independent_review, false, production + ' | ' + staging);
  }
});

test('rejects malformed, non-UTC, impossible, and future inspection timestamps', () => {
  for (const inspection_completed_at of [
    '2026-11-30',
    '2026-11-30T17:00:00+03:30',
    '2026-02-30T17:00:00Z',
    '2999-01-01T00:00:00Z'
  ]) {
    const report = validateHostInspection({ ...validRecord(), inspection_completed_at });
    assert.ok(report.issues.includes('invalid_or_future_inspection_timestamp'));
  }
});

test('rejects wrong account, wrong provider, and missing evidence fields', () => {
  const wrongAccount = validateHostInspection({ ...validRecord(), account_domain: 'example.invalid' });
  assert.ok(wrongAccount.issues.includes('account_domain_mismatch'));
  const wrongProvider = validateHostInspection({ ...validRecord(), provider: 'other-host' });
  assert.ok(wrongProvider.issues.includes('provider_must_be_iranhost'));
  const missing = validRecord();
  delete missing.restore_tool_version;
  const missingReport = validateHostInspection(missing);
  assert.ok(missingReport.issues.includes('record_missing_field:restore_tool_version'));
});

test('owner evidence reader requires an absolute path outside the checkout', () => {
  assert.throws(() => readOwnerEvidenceFile('relative.json'), /absolute path/);
  assert.throws(() => readOwnerEvidenceFile(__filename), /outside the Git checkout/);
});

test('owner evidence reader accepts only a small owner-private regular file outside the checkout', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-host-evidence-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'host-inspection.json');
  fs.writeFileSync(file, JSON.stringify(validRecord()), { mode: 0o600 });
  assert.equal(readOwnerEvidenceFile(file).evidence, 'iranhost-host-inspection-v1');

  if (process.platform !== 'win32') {
    for (const mode of [0o640, 0o604, 0o644, 0o666]) {
      fs.chmodSync(file, mode);
      assert.throws(() => readOwnerEvidenceFile(file), /group or world accessible/);
    }
    fs.chmodSync(file, 0o600);
    assert.equal(readOwnerEvidenceFile(file).evidence, 'iranhost-host-inspection-v1');
  }
});


test('owner evidence reader rejects duplicate JSON keys, including escaped aliases', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-host-evidence-duplicates-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'host-inspection.json');
  const valid = JSON.stringify(validRecord());
  const duplicateTopLevel = valid.replace(
    '"provider":"iranhost"',
    '"provider":"iranhost","provider":"other-host"'
  );
  const duplicateEscapedNested = valid.replace(
    '"tls_valid":true',
    '"tls_valid":true,"tls_\\u0076alid":true'
  );
  for (const raw of [duplicateTopLevel, duplicateEscapedNested]) {
    fs.writeFileSync(file, raw, { mode: 0o600 });
    assert.throws(() => readOwnerEvidenceFile(file), /duplicate object key/);
  }
});

test('owner evidence reader bounds bytes read if the file grows after initial stat', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-host-evidence-growth-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'host-inspection.json');
  fs.writeFileSync(file, '{}', { mode: 0o600 });

  const originalReadSync = fs.readSync;
  let injectedGrowth = false;
  let bytesRead = 0;
  fs.readSync = function(fd, buffer, offset, length, position) {
    if (!injectedGrowth) {
      injectedGrowth = true;
      fs.appendFileSync(file, Buffer.alloc(20 * 1024, 0x20));
    }
    const count = originalReadSync.call(fs, fd, buffer, offset, length, position);
    bytesRead += count;
    return count;
  };
  try {
    assert.throws(() => readOwnerEvidenceFile(file), /exceeds 16 KiB/);
    assert.equal(injectedGrowth, true);
    assert.equal(bytesRead, 16 * 1024 + 1);
  } finally {
    fs.readSync = originalReadSync;
  }
});

test('owner evidence reader rejects a parent directory replaced and restored during the descriptor read', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-host-evidence-parent-race-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const parent = path.join(root, 'evidence');
  const moved = path.join(root, 'evidence-original');
  fs.mkdirSync(parent, { mode: 0o700 });
  const file = path.join(parent, 'host-inspection.json');
  fs.writeFileSync(file, JSON.stringify(validRecord()), { mode: 0o600 });

  const originalReadSync = fs.readSync;
  let replaced = false;
  fs.readSync = function(fd, buffer, offset, length, position) {
    if (!replaced) {
      replaced = true;
      // The open descriptor continues to reference the original file while
      // the pathname is temporarily rebound to a different directory/file.
      fs.renameSync(parent, moved);
      fs.mkdirSync(parent, { mode: 0o700 });
      fs.writeFileSync(path.join(parent, 'host-inspection.json'),
        JSON.stringify(validRecord()), { mode: 0o600 });
      fs.rmSync(parent, { recursive: true, force: true });
      fs.renameSync(moved, parent);
    }
    return originalReadSync.call(fs, fd, buffer, offset, length, position);
  };
  try {
    assert.throws(
      () => readOwnerEvidenceFile(file),
      /evidence parent path changed while being read/
    );
    assert.equal(replaced, true);
  } finally {
    fs.readSync = originalReadSync;
  }
});

test('owner evidence reader rejects invalid UTF-8 instead of silently replacing bytes', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-host-evidence-utf8-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'host-inspection.json');
  fs.writeFileSync(file, Buffer.from([0x7b, 0x22, 0x61, 0x22, 0x3a, 0xff, 0x7d]), { mode: 0o600 });
  assert.throws(() => readOwnerEvidenceFile(file), /valid UTF-8 JSON/);
});

test('owner evidence reader rejects symlinked files and oversized reports', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-host-evidence-link-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const real = path.join(dir, 'real.json');
  const link = path.join(dir, 'link.json');
  fs.writeFileSync(real, JSON.stringify(validRecord()), { mode: 0o600 });
  fs.symlinkSync(real, link);
  assert.throws(() => readOwnerEvidenceFile(link), /symlinks/);
  const large = path.join(dir, 'large.json');
  fs.writeFileSync(large, ' '.repeat(16 * 1024 + 1), { mode: 0o600 });
  assert.throws(() => readOwnerEvidenceFile(large), /16 KiB/);
});

test('owner evidence reader rejects hard-link aliases', t => {
  if (process.platform === 'win32') return t.skip('POSIX hard-link and ownership checks are required');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-host-evidence-hardlink-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const real = path.join(dir, 'real.json');
  const alias = path.join(dir, 'alias.json');
  fs.writeFileSync(real, JSON.stringify(validRecord()), { mode: 0o600 });
  fs.linkSync(real, alias);
  assert.throws(() => readOwnerEvidenceFile(alias), /hard-link aliases/);
});

test('owner evidence reader rejects FIFOs before opening so validation cannot block', t => {
  if (process.platform === 'win32') return t.skip('POSIX FIFO and O_NOFOLLOW checks are required');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-host-evidence-fifo-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const fifo = path.join(dir, 'host-inspection.fifo');
  execFileSync('mkfifo', [fifo]);
  assert.throws(() => readOwnerEvidenceFile(fifo), /regular file/);
});

test('owner evidence reader rejects writable non-sticky parent directories', t => {
  if (process.platform === 'win32') return t.skip('POSIX directory ownership and mode checks are required');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dadyar-host-evidence-parent-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'host-inspection.json');
  fs.writeFileSync(file, JSON.stringify(validRecord()), { mode: 0o600 });
  fs.chmodSync(dir, 0o777);
  try {
    assert.throws(() => readOwnerEvidenceFile(file), /parent directory must not be group or world writable/);
  } finally {
    fs.chmodSync(dir, 0o700);
  }
});
