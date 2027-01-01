'use strict';

// Validate the exact files extracted from the just-uploaded GitHub Actions artifact.
// This is a review-artifact integrity check only; it never deploys or contacts hosting.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { readStableRegularFile } = require('./stable-file-integrity.cjs');
const { parseJsonRejectDuplicateKeys } = require('./strict-json.cjs');

const EXPECTED_BRANCH = 'dadyar/ai-chat-private-20261101';
const EXPECTED_NAMES = ['INTEGRITY.json', 'index.html'];
const MAX_HTML_BYTES = 1024 * 1024;
const MAX_MANIFEST_BYTES = 16 * 1024;
const SHA1 = /^[a-f0-9]{40}$/i;
const SHA256 = /^[a-f0-9]{64}$/i;

function fail(code) {
  throw new Error(code);
}

function sha256(bytes) {
  return crypto.createHash('sha256').update(bytes).digest('hex');
}

function gitBlobSha1(bytes) {
  const hash = crypto.createHash('sha1');
  hash.update('blob ' + bytes.length + String.fromCharCode(0));
  hash.update(bytes);
  return hash.digest('hex');
}

function readFile(file, label, maxBytes) {
  return readStableRegularFile(file, label, {
    includeBytes: true,
    maxBytes
  });
}

function verifyPayloadDirectory(input, expectedCommit = process.env.EXPECTED_COMMIT) {
  if (typeof input !== 'string' || !path.isAbsolute(input) || path.resolve(input) !== input) {
    fail('roundtrip_path_must_be_absolute_and_canonical');
  }
  if (typeof expectedCommit !== 'string' || !SHA1.test(expectedCommit) || /^0{40}$/i.test(expectedCommit)) {
    fail('roundtrip_expected_commit_required');
  }
  expectedCommit = expectedCommit.toLowerCase();

  let current = path.resolve(input);
  while (true) {
    const stat = fs.lstatSync(current);
    if (stat.isSymbolicLink()) fail('roundtrip_path_contains_symlink');
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }

  const root = fs.lstatSync(input);
  if (!root.isDirectory() || root.isSymbolicLink()) fail('roundtrip_root_not_regular_directory');
  if (fs.realpathSync(input) !== input) fail('roundtrip_root_realpath_mismatch');

  const names = fs.readdirSync(input).sort();
  if (JSON.stringify(names) !== JSON.stringify(EXPECTED_NAMES)) {
    fail('roundtrip_exact_file_allowlist_mismatch');
  }

  const htmlRead = readFile(path.join(input, 'index.html'), 'roundtrip_html', MAX_HTML_BYTES);
  const manifestRead = readFile(path.join(input, 'INTEGRITY.json'), 'roundtrip_manifest', MAX_MANIFEST_BYTES);

  let manifest;
  try {
    const decoded = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true })
      .decode(manifestRead.bytes);
    manifest = parseJsonRejectDuplicateKeys(decoded);
  } catch (error) {
    if (error instanceof SyntaxError && String(error.message).startsWith('duplicate_json_key:')) throw error;
    fail('roundtrip_manifest_invalid_json');
  }
  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) {
    fail('roundtrip_manifest_not_object');
  }
  if (manifest.schema !== 'dadyar-public-preview-integrity-v1') fail('roundtrip_manifest_schema_mismatch');
  if (manifest.source_commit !== expectedCommit || manifest.workflow_commit !== expectedCommit) {
    fail('roundtrip_source_commit_mismatch');
  }
  if (manifest.source_branch !== EXPECTED_BRANCH ||
      manifest.source_file !== 'public/index.html' ||
      manifest.target_subpath !== '/dadyar-preview/') {
    fail('roundtrip_manifest_target_mismatch');
  }
  if (manifest.topic_hint_count !== 27) fail('roundtrip_topic_hint_count_mismatch');
  if (manifest.api_enabled !== false || manifest.public_ai_enabled !== false) {
    fail('roundtrip_api_or_public_ai_must_remain_disabled');
  }
  if (manifest.reviewer_authentication !== 'not-configured') {
    fail('roundtrip_reviewer_authentication_must_remain_unconfigured');
  }
  if (manifest.backup_restore_verified !== false ||
      manifest.destination_verified !== false ||
      manifest.deployment_authorized !== false) {
    fail('roundtrip_release_flags_must_remain_false');
  }
  if (typeof manifest.notice !== 'string' || !manifest.notice.trim()) {
    fail('roundtrip_integrity_notice_missing');
  }

  const htmlSha256 = sha256(htmlRead.bytes);
  const htmlBlobSha1 = gitBlobSha1(htmlRead.bytes);
  if (!SHA256.test(manifest.sha256 || '') || manifest.sha256.toLowerCase() !== htmlSha256) {
    fail('roundtrip_html_sha256_mismatch');
  }
  if (!SHA1.test(manifest.git_blob_sha1 || '') || manifest.git_blob_sha1.toLowerCase() !== htmlBlobSha1) {
    fail('roundtrip_html_git_blob_sha1_mismatch');
  }

  return {
    verified: true,
    expected_commit: expectedCommit,
    files: {
      'index.html': { bytes: htmlRead.bytes.length, sha256: htmlSha256, git_blob_sha1: htmlBlobSha1 },
      'INTEGRITY.json': { bytes: manifestRead.bytes.length, sha256: manifestRead.sha256 }
    },
    expected_files: EXPECTED_NAMES,
    api_enabled: false,
    public_ai_enabled: false,
    backup_restore_verified: false,
    destination_verified: false,
    deployment_authorized: false
  };
}

if (require.main === module) {
  try {
    const [directory, ...extra] = process.argv.slice(2);
    if (!directory || extra.length) {
      fail('usage: EXPECTED_COMMIT=FULL_SHA node verify-public-preview-roundtrip.cjs /absolute/extracted-artifact-directory');
    }
    process.stdout.write(JSON.stringify(verifyPayloadDirectory(directory), null, 2) + '\n');
  } catch (error) {
    process.stderr.write('roundtrip_payload_rejected: ' + error.message + '\n');
    process.exitCode = 1;
  }
}

module.exports = { verifyPayloadDirectory, gitBlobSha1, sha256 };
