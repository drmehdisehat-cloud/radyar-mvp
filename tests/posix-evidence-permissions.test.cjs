'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { requirePosixOwnershipAndMode } = require('../scripts/posix-evidence-permissions.cjs');

test('returns the effective UID when POSIX ownership and mode checks are available', () => {
  assert.equal(requirePosixOwnershipAndMode('linux', () => 1000), 1000n);
});

test('fails closed on Windows even if a test double exposes geteuid', () => {
  assert.throws(
    () => requirePosixOwnershipAndMode('win32', () => 1000),
    /posix_ownership_and_mode_checks_required/
  );
});

test('fails closed when geteuid is unavailable', () => {
  assert.throws(
    () => requirePosixOwnershipAndMode('linux', null),
    /posix_ownership_and_mode_checks_required/
  );
});

test('fails closed when geteuid throws or returns an invalid UID', () => {
  assert.throws(
    () => requirePosixOwnershipAndMode('linux', () => { throw new Error('unavailable'); }),
    /posix_ownership_and_mode_checks_required/
  );
  assert.throws(
    () => requirePosixOwnershipAndMode('linux', () => -1),
    /posix_ownership_and_mode_checks_required/
  );
  assert.throws(
    () => requirePosixOwnershipAndMode('linux', () => Number.MAX_SAFE_INTEGER + 1),
    /posix_ownership_and_mode_checks_required/
  );
});

test('both restore evidence and release preflight consume the shared fail-closed guard', () => {
  const restore = fs.readFileSync(path.join(__dirname, '../scripts/check-isolated-restore-evidence.cjs'), 'utf8');
  const preflight = fs.readFileSync(path.join(__dirname, '../scripts/preview-release-preflight.cjs'), 'utf8');
  assert.match(restore, /requirePosixOwnershipAndMode\(\)/);
  assert.match(preflight, /requirePosixOwnershipAndMode\(\)/);
});
