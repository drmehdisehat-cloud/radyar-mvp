'use strict';
// Validate a redacted, owner-supplied IranHost inspection record.
// This is a schema/consistency check only: it cannot prove provider statements,
// perform a restore, inspect the hosting account, validate a live destination,
// or authorize deployment.
const fs = require('node:fs');
const path = require('node:path');
const { TextDecoder } = require('node:util');

const REPO_ROOT = path.resolve(__dirname, '..');
const TOP_LEVEL_KEYS = [
  'evidence', 'provider', 'account_domain', 'host_ticket_reference',
  'panel_type', 'panel_name', 'panel_confirmed_for_account',
  'backup_format', 'backup_archive', 'restore_tool', 'restore_tool_version', 'restore_mode',
  'inspection_completed_at', 'sandbox'
];
const BACKUP_ARCHIVE_KEYS = [
  'backup_id', 'created_at_utc', 'downloaded_at_utc',
  'file_name', 'size_bytes', 'sha256'
];
const SANDBOX_KEYS = [
  'sandbox_id', 'separate_account',
  'production_document_root_realpath', 'sandbox_document_root_realpath',
  'separate_database', 'separate_database_user',
  'access_restricted_before_content', 'tls_valid',
  'outbound_integrations_disabled', 'rollback_available'
];

function add(issues, code) {
  if (!issues.includes(code)) issues.push(code);
}
function exactKeys(value, allowed, label, issues) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    add(issues, label + '_must_be_object');
    return false;
  }
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) add(issues, label + '_unsupported_field:' + key);
  }
  for (const key of allowed) {
    if (!Object.prototype.hasOwnProperty.call(value, key)) add(issues, label + '_missing_field:' + key);
  }
  return true;
}
function safeText(value, max = 160) {
  if (typeof value !== 'string' || value.length === 0 ||
      value.length > max || value !== value.trim()) return false;
  for (const character of value) {
    const code = character.codePointAt(0);
    if (code <= 0x1f || (code >= 0x7f && code <= 0x9f) ||
        code === 0x061c || code === 0x200b ||
        (code >= 0x200e && code <= 0x202e) ||
        (code >= 0x2060 && code <= 0x206f) || code === 0xfeff) return false;
  }
  return true;
}
function canonicalAbsolutePosix(value) {
  if (typeof value !== 'string' || !value.startsWith('/') ||
      value === '/' || value.includes('\\') ||
      path.posix.normalize(value) !== value) return false;
  const parts = value.slice(1).split('/');
  return parts.length > 0 && parts.every(part => part.length > 0 && part !== '.' && part !== '..');
}
function isOutside(root, target) {
  const relative = path.posix.relative(root, target);
  return relative === '..' || relative.startsWith('../') || path.posix.isAbsolute(relative);
}
function disjoint(a, b) {
  return isOutside(a, b) && isOutside(b, a);
}
const SECRET_MATERIAL_PATTERNS = [
  /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----/i,
  /\bBearer\s+[A-Za-z0-9._~+/-]{12,}={0,2}\b/i,
  /\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})\b/,
  /\bsk-(?:proj-)?[A-Za-z0-9_-]{20,}\b/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bxox[baprs]-[A-Za-z0-9-]{20,}\b/,
  /\b(?:password|passwd|client_secret|api[_-]?key|access[_-]?token|refresh[_-]?token)\s*[:=]\s*[^\s,;]+/i,
  /\b(?:mysql|postgres(?:ql)?):\/\/[^/\s:@]+:[^@\s]+@/i,
  /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/
];

function containsSecretMaterial(value, seen = new Set()) {
  if (typeof value === 'string') {
    return SECRET_MATERIAL_PATTERNS.some(pattern => pattern.test(value));
  }
  if (!value || typeof value !== 'object' || seen.has(value)) return false;
  seen.add(value);
  return (Array.isArray(value) ? value : Object.values(value))
    .some(item => containsSecretMaterial(item, seen));
}

function validUtcTimestamp(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(value)) return false;
  const time = Date.parse(value);
  return Number.isFinite(time) && new Date(time).toISOString().replace('.000Z', 'Z') === value && time <= Date.now();
}

function validateHostInspection(input) {
  const issues = [];
  if (containsSecretMaterial(input)) add(issues, 'record_secret_like_material_detected');
  if (!exactKeys(input, TOP_LEVEL_KEYS, 'record', issues)) return result(issues);
  if (input.evidence !== 'iranhost-host-inspection-v1') add(issues, 'wrong_evidence_type');
  if (input.provider !== 'iranhost') add(issues, 'provider_must_be_iranhost');
  if (input.account_domain !== 'mehdisehat.ir') add(issues, 'account_domain_mismatch');
  if (!safeText(input.host_ticket_reference, 80) ||
      !/^[A-Za-z0-9][A-Za-z0-9._/-]{0,79}$/.test(input.host_ticket_reference || '')) {
    add(issues, 'invalid_host_ticket_reference');
  }
  if (!['cpanel', 'solidcp', 'other'].includes(input.panel_type)) add(issues, 'unsupported_panel_type');
  if (!safeText(input.panel_name, 80)) add(issues, 'invalid_panel_name');
  if (input.panel_confirmed_for_account !== true) add(issues, 'control_panel_not_confirmed_for_this_account');
  if (!safeText(input.backup_format, 80) || /^(unknown|unspecified|complete)$/i.test(input.backup_format || '')) {
    add(issues, 'backup_format_not_identified');
  }
  const archive = input.backup_archive;
  let archiveDownloadedAtValid = false;
  if (exactKeys(archive, BACKUP_ARCHIVE_KEYS, 'backup_archive', issues)) {
    if (!safeText(archive.backup_id, 80) || !/^[A-Za-z0-9][A-Za-z0-9._/-]{0,79}$/.test(archive.backup_id || '')) {
      add(issues, 'backup_archive_id_invalid');
    }
    if (!safeText(archive.file_name, 128) || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/.test(archive.file_name || '')) {
      add(issues, 'backup_archive_file_name_invalid');
    }
    if (!Number.isSafeInteger(archive.size_bytes) || archive.size_bytes <= 0 || archive.size_bytes > 50 * 1024 ** 3) {
      add(issues, 'backup_archive_size_bytes_invalid');
    }
    if (typeof archive.sha256 !== 'string' || !/^[a-f0-9]{64}$/i.test(archive.sha256) || /^0{64}$/i.test(archive.sha256)) {
      add(issues, 'backup_archive_sha256_invalid');
    }
    const createdAtValid = validUtcTimestamp(archive.created_at_utc);
    archiveDownloadedAtValid = validUtcTimestamp(archive.downloaded_at_utc);
    if (!createdAtValid) add(issues, 'backup_archive_created_at_invalid');
    if (!archiveDownloadedAtValid) add(issues, 'backup_archive_downloaded_at_invalid');
    if (createdAtValid && archiveDownloadedAtValid && Date.parse(archive.downloaded_at_utc) < Date.parse(archive.created_at_utc)) {
      add(issues, 'backup_archive_download_precedes_creation');
    }
  }
  if (!safeText(input.restore_tool, 100)) add(issues, 'restore_tool_not_identified');
  if (!safeText(input.restore_tool_version, 80)) add(issues, 'restore_tool_version_not_identified');
  if (!['separate-account', 'provider-managed-sandbox'].includes(input.restore_mode)) {
    add(issues, 'restore_must_target_an_isolated_sandbox');
  }
  const inspectionCompletedAtValid = validUtcTimestamp(input.inspection_completed_at);
  if (!inspectionCompletedAtValid) add(issues, 'invalid_or_future_inspection_timestamp');
  if (archiveDownloadedAtValid && inspectionCompletedAtValid &&
      Date.parse(input.backup_archive.downloaded_at_utc) > Date.parse(input.inspection_completed_at)) {
    add(issues, 'backup_archive_download_after_inspection');
  }

  const sandbox = input.sandbox;
  if (exactKeys(sandbox, SANDBOX_KEYS, 'sandbox', issues)) {
    if (!safeText(sandbox.sandbox_id, 80) ||
        !/^[A-Za-z0-9][A-Za-z0-9._/-]{0,79}$/.test(sandbox.sandbox_id || '')) {
      add(issues, 'invalid_sandbox_id');
    }
    for (const key of [
      'separate_account', 'separate_database', 'separate_database_user',
      'access_restricted_before_content', 'tls_valid',
      'outbound_integrations_disabled', 'rollback_available'
    ]) {
      if (sandbox[key] !== true) add(issues, 'sandbox_requirement_not_confirmed:' + key);
    }
    const production = sandbox.production_document_root_realpath;
    const staging = sandbox.sandbox_document_root_realpath;
    if (!canonicalAbsolutePosix(production)) add(issues, 'production_document_root_not_canonical_absolute');
    if (!canonicalAbsolutePosix(staging)) add(issues, 'sandbox_document_root_not_canonical_absolute');
    if (canonicalAbsolutePosix(production) && canonicalAbsolutePosix(staging) &&
        !disjoint(production, staging)) {
      add(issues, 'sandbox_and_production_document_roots_not_disjoint');
    }
  }
  return result(issues);
}
function result(issues) {
  const ready = issues.length === 0;
  return {
    status: ready ? 'HOST_INSPECTION_READY_FOR_INDEPENDENT_REVIEW' : 'NOT_READY',
    host_inspection_ready_for_independent_review: ready,
    backup_archive_bytes_verified: false,
    restore_proven: false,
    destination_validated: false,
    deployment_authorized: false,
    issues
  };
}
function isOutsideCheckout(target) {
  const relative = path.relative(REPO_ROOT, target);
  return relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative);
}
function assertPosixEvidenceRuntime() {
  if (process.platform === 'win32' || typeof process.geteuid !== 'function' ||
      typeof fs.constants.O_NOFOLLOW !== 'number') {
    throw Error('evidence file validation requires POSIX ownership, mode, and O_NOFOLLOW checks');
  }
}
function assertSafeEvidenceAncestors(target) {
  const absolute = path.resolve(target);
  const parsed = path.parse(absolute);
  let current = parsed.root;
  const components = absolute.slice(parsed.root.length).split(path.sep).filter(Boolean);
  const serviceUid = BigInt(process.geteuid());
  const snapshots = [];
  for (const component of components) {
    current = path.join(current, component);
    const stat = fs.lstatSync(current, { bigint: true });
    if (stat.isSymbolicLink() || !stat.isDirectory()) {
      throw Error('evidence parent path must contain only real directories');
    }
    const rootOwned = stat.uid === 0n;
    if (!rootOwned && stat.uid !== serviceUid) {
      throw Error('evidence parent directory must be owned by root or the current service user');
    }
    const mode = stat.mode & 0o7777n;
    if ((mode & 0o6000n) !== 0n) {
      throw Error('evidence parent directory must not have setuid or setgid bits');
    }
    const sharedStickyParent = rootOwned && (mode & 0o1000n) !== 0n && (mode & 0o022n) !== 0n;
    if ((mode & 0o022n) !== 0n && !sharedStickyParent) {
      throw Error('evidence parent directory must not be group or world writable');
    }
    snapshots.push({ path: current, stat, sharedStickyParent });
  }
  return snapshots;
}
function assertEvidenceAncestorsUnchanged(snapshots) {
  for (const entry of snapshots) {
    const current = fs.lstatSync(entry.path, { bigint: true });
    const sameIdentity = current.dev === entry.stat.dev &&
      current.ino === entry.stat.ino &&
      current.mode === entry.stat.mode &&
      current.uid === entry.stat.uid &&
      current.gid === entry.stat.gid;
    const unchanged = entry.sharedStickyParent
      ? sameIdentity
      : sameEvidenceSnapshot(entry.stat, current);
    if (current.isSymbolicLink() || !current.isDirectory() ||
        !unchanged || fs.realpathSync(entry.path) !== entry.path) {
      throw Error('evidence parent path changed while being read');
    }
  }
}
function sameEvidenceSnapshot(a, b) {
  return a.dev === b.dev && a.ino === b.ino && a.mode === b.mode &&
    a.uid === b.uid && a.gid === b.gid && a.size === b.size &&
    a.nlink === b.nlink && a.mtimeNs === b.mtimeNs && a.ctimeNs === b.ctimeNs;
}

function assertNoDuplicateJsonObjectKeys(text) {
  let index = 0;
  const fail = message => { throw Error(message || 'evidence JSON is malformed'); };
  const isWhitespace = character => character === ' ' || character === '\t' || character === '\n' || character === '\r';
  const skipWhitespace = () => {
    while (index < text.length && isWhitespace(text[index])) index += 1;
  };
  function parseString() {
    const start = index;
    if (text[index] !== '"') fail();
    index += 1;
    while (index < text.length) {
      const code = text.charCodeAt(index);
      if (code === 0x22) {
        index += 1;
        try { return JSON.parse(text.slice(start, index)); }
        catch { fail(); }
      }
      if (code === 0x5c) {
        index += 2;
        continue;
      }
      if (code < 0x20) fail();
      index += 1;
    }
    fail();
  }
  function parseValue(depth) {
    if (depth > 64) fail('evidence JSON nesting exceeds 64 levels');
    skipWhitespace();
    const current = text[index];
    if (current === '{') return parseObject(depth + 1);
    if (current === '[') return parseArray(depth + 1);
    if (current === '"') { parseString(); return; }
    const start = index;
    while (index < text.length && !isWhitespace(text[index]) && text[index] !== ',' && text[index] !== ']' && text[index] !== '}') index += 1;
    if (start === index) fail();
    try { JSON.parse(text.slice(start, index)); }
    catch { fail(); }
  }
  function parseObject(depth) {
    index += 1;
    skipWhitespace();
    if (text[index] === '}') { index += 1; return; }
    const keys = new Set();
    while (index < text.length) {
      skipWhitespace();
      const key = parseString();
      if (keys.has(key)) fail('evidence JSON contains a duplicate object key');
      keys.add(key);
      skipWhitespace();
      if (text[index] !== ':') fail();
      index += 1;
      parseValue(depth);
      skipWhitespace();
      if (text[index] === ',') { index += 1; continue; }
      if (text[index] === '}') { index += 1; return; }
      fail();
    }
    fail();
  }
  function parseArray(depth) {
    index += 1;
    skipWhitespace();
    if (text[index] === ']') { index += 1; return; }
    while (index < text.length) {
      parseValue(depth);
      skipWhitespace();
      if (text[index] === ',') { index += 1; continue; }
      if (text[index] === ']') { index += 1; return; }
      fail();
    }
    fail();
  }
  skipWhitespace();
  parseValue(0);
  skipWhitespace();
  if (index !== text.length) fail();
}

function readBoundedDescriptor(descriptor, maximumBytes) {
  // A pre-read fstat size check is not a byte limit: a concurrently growing
  // file could otherwise make readFileSync allocate beyond the 16 KiB budget.
  // Read at most one byte beyond the limit, then fail closed.
  const buffer = Buffer.allocUnsafe(maximumBytes + 1);
  let total = 0;
  while (total < buffer.length) {
    const bytesRead = fs.readSync(descriptor, buffer, total, buffer.length - total, null);
    if (bytesRead === 0) return buffer.subarray(0, total);
    total += bytesRead;
  }
  throw Error('evidence file exceeds 16 KiB');
}

function readOwnerEvidenceFile(filePath) {
  assertPosixEvidenceRuntime();
  if (typeof filePath !== 'string' || !path.isAbsolute(filePath)) throw Error('evidence file must be an absolute path');
  const absolute = path.resolve(filePath);
  if (absolute !== filePath) throw Error('evidence file path must be canonical');
  if (!isOutsideCheckout(absolute)) throw Error('evidence file must be outside the Git checkout');
  const ancestorSnapshots = assertSafeEvidenceAncestors(path.dirname(absolute));
  const finalPathStat = fs.lstatSync(absolute, { bigint: true });
  if (finalPathStat.isSymbolicLink()) throw Error('evidence file path must not contain symlinks');
  // Reject FIFOs, sockets, devices, and directories before openSync: opening a
  // read-only FIFO can block indefinitely when no writer is connected.
  if (!finalPathStat.isFile()) throw Error('evidence file must be a regular file');

  const noFollow = fs.constants.O_NOFOLLOW;
  const descriptor = fs.openSync(absolute, fs.constants.O_RDONLY | noFollow);
  try {
    const before = fs.fstatSync(descriptor, { bigint: true });
    if (!before.isFile()) throw Error('evidence file must be a regular file');
    if (before.size > 16 * 1024) throw Error('evidence file exceeds 16 KiB');
    if (before.nlink !== 1n) throw Error('evidence file must not have hard-link aliases');
    if (before.uid !== 0n && before.uid !== BigInt(process.geteuid())) {
      throw Error('evidence file must be owned by root or the current service user');
    }
    const mode = before.mode & 0o7777n;
    if ((mode & 0o7000n) !== 0n) throw Error('evidence file must not have special permission bits');
    if ((mode & 0o077n) !== 0n) throw Error('evidence file must not be group or world accessible');

    const pathBefore = fs.lstatSync(absolute, { bigint: true });
    if (pathBefore.isSymbolicLink() || !pathBefore.isFile() ||
        !sameEvidenceSnapshot(before, pathBefore) || fs.realpathSync(absolute) !== absolute) {
      throw Error('evidence file path changed before read');
    }

    const recordBytes = readBoundedDescriptor(descriptor, 16 * 1024);
    let recordText;
    try {
      recordText = new TextDecoder('utf-8', { fatal: true }).decode(recordBytes);
    } catch {
      throw Error('evidence file must contain valid UTF-8 JSON');
    }
    assertNoDuplicateJsonObjectKeys(recordText);
    const after = fs.fstatSync(descriptor, { bigint: true });
    const pathAfter = fs.lstatSync(absolute, { bigint: true });
    if (!sameEvidenceSnapshot(before, after) ||
        !sameEvidenceSnapshot(before, pathAfter) || pathAfter.isSymbolicLink() ||
        fs.realpathSync(absolute) !== absolute) {
      throw Error('evidence file changed while being read');
    }
    // Recheck every trusted parent after reading. A parent can be renamed out
    // and restored while the open descriptor remains valid; file-only snapshots
    // would miss that path substitution if the original file reappears.
    assertEvidenceAncestorsUnchanged(ancestorSnapshots);
    return JSON.parse(recordText);
  } finally {
    fs.closeSync(descriptor);
  }
}
if (require.main === module) {
  const args = process.argv.slice(2);
  const index = args.indexOf('--input');
  try {
    if (index < 0 || !args[index + 1] || args[index + 1].startsWith('--') ||
        args.some(arg => !['--input', args[index + 1], '--enforce'].includes(arg))) {
      throw Error('Usage: node scripts/validate-iranhost-host-inspection.cjs --input /ABSOLUTE/OUTSIDE-CHECKOUT/host-inspection.json [--enforce]');
    }
    const record = readOwnerEvidenceFile(args[index + 1]);
    const report = validateHostInspection(record);
    console.log(JSON.stringify(report, null, 2));
    if (args.includes('--enforce') && !report.host_inspection_ready_for_independent_review) process.exitCode = 1;
  } catch (error) {
    console.error('NOT_READY:', error.message);
    process.exitCode = 1;
  }
}
module.exports = { validateHostInspection, readOwnerEvidenceFile };
