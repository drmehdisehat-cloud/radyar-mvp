'use strict';
// Validate a redacted, owner-supplied IranHost inspection record.
// This is a schema/consistency check only: it cannot prove provider statements,
// perform a restore, inspect the hosting account, validate a live destination,
// or authorize deployment.
const fs = require('node:fs');
const path = require('node:path');

const REPO_ROOT = path.resolve(__dirname, '..');
const TOP_LEVEL_KEYS = [
  'evidence', 'provider', 'account_domain', 'host_ticket_reference',
  'panel_type', 'panel_name', 'panel_confirmed_for_account',
  'backup_format', 'restore_tool', 'restore_tool_version', 'restore_mode',
  'inspection_completed_at', 'sandbox'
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
  if (!safeText(input.restore_tool, 100)) add(issues, 'restore_tool_not_identified');
  if (!safeText(input.restore_tool_version, 80)) add(issues, 'restore_tool_version_not_identified');
  if (!['separate-account', 'provider-managed-sandbox'].includes(input.restore_mode)) {
    add(issues, 'restore_must_target_an_isolated_sandbox');
  }
  if (!validUtcTimestamp(input.inspection_completed_at)) add(issues, 'invalid_or_future_inspection_timestamp');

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
function readOwnerEvidenceFile(filePath) {
  if (typeof filePath !== 'string' || !path.isAbsolute(filePath)) throw Error('evidence file must be an absolute path');
  const absolute = path.resolve(filePath);
  if (!isOutsideCheckout(absolute)) throw Error('evidence file must be outside the Git checkout');
  let current = absolute;
  while (true) {
    if (fs.lstatSync(current).isSymbolicLink()) throw Error('evidence file path must not contain symlinks');
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }

  // Open once, refuse a final-component symlink where O_NOFOLLOW is supported,
  // and inspect/read the same file descriptor to avoid a lstat/read path swap.
  const noFollow = fs.constants.O_NOFOLLOW || 0;
  const descriptor = fs.openSync(absolute, fs.constants.O_RDONLY | noFollow);
  try {
    const stat = fs.fstatSync(descriptor);
    if (!stat.isFile()) throw Error('evidence file must be a regular file');
    if (stat.size > 16 * 1024) throw Error('evidence file exceeds 16 KiB');
    if (process.platform !== 'win32' && (stat.mode & 0o077) !== 0) {
      throw Error('evidence file must not be group or world accessible');
    }
    return JSON.parse(fs.readFileSync(descriptor, 'utf8'));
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
