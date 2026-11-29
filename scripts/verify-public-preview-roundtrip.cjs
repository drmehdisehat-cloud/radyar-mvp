'use strict';

// Validate the exact files extracted from the just-uploaded GitHub Actions artifact.
// This is a review-artifact integrity check only; it never deploys or contacts hosting.
const fs = require('node:fs');
const path = require('node:path');
const { readStableRegularFile } = require('./stable-file-integrity.cjs');

const EXPECTED_NAMES = ['INTEGRITY.json', 'index.html'];
const MAX_FILE_BYTES = 1024 * 1024;

function fail(code) {
  throw new Error(code);
}

function assertNoSymlinkComponents(target) {
  let current = path.resolve(target);
  while (true) {
    const stat = fs.lstatSync(current);
    if (stat.isSymbolicLink()) fail('roundtrip_path_contains_symlink');
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
}

function verifyPayloadDirectory(input) {
  if (typeof input !== 'string' || !path.isAbsolute(input) || path.resolve(input) !== input) {
    fail('roundtrip_path_must_be_absolute_and_canonical');
  }

  assertNoSymlinkComponents(input);
  const root = fs.lstatSync(input);
  if (!root.isDirectory() || root.isSymbolicLink()) fail('roundtrip_root_not_regular_directory');
  if (fs.realpathSync(input) !== input) fail('roundtrip_root_realpath_mismatch');

  const names = fs.readdirSync(input).sort();
  if (JSON.stringify(names) !== JSON.stringify(EXPECTED_NAMES)) {
    fail('roundtrip_exact_file_allowlist_mismatch');
  }

  const files = {};
  for (const name of EXPECTED_NAMES) {
    const file = path.join(input, name);
    const read = readStableRegularFile(file, 'roundtrip_file_' + name, {
      includeBytes: false,
      maxBytes: MAX_FILE_BYTES
    });
    files[name] = {
      bytes: Number(read.stat.size),
      sha256: read.sha256
    };
  }

  return {
    verified: true,
    files,
    expected_files: EXPECTED_NAMES,
    deployment_authorized: false
  };
}

if (require.main === module) {
  try {
    const [directory, ...extra] = process.argv.slice(2);
    if (!directory || extra.length) {
      fail('usage: node verify-public-preview-roundtrip.cjs /absolute/extracted-artifact-directory');
    }
    process.stdout.write(JSON.stringify(verifyPayloadDirectory(directory), null, 2) + '\n');
  } catch (error) {
    process.stderr.write('roundtrip_payload_rejected: ' + error.message + '\n');
    process.exitCode = 1;
  }
}

module.exports = { verifyPayloadDirectory };
