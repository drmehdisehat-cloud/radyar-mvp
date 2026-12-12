'use strict';

// Evidence validation must fail closed when POSIX ownership/mode semantics
// cannot be inspected. A Windows no-op is not a successful permission check.
function requirePosixOwnershipAndMode(platform = process.platform, getEuid = process.geteuid) {
  if (platform === 'win32' || typeof getEuid !== 'function') {
    throw new Error('posix_ownership_and_mode_checks_required');
  }
  let uid;
  try {
    uid = getEuid();
  } catch {
    throw new Error('posix_ownership_and_mode_checks_required');
  }
  if (!Number.isSafeInteger(uid) || uid < 0) {
    throw new Error('posix_ownership_and_mode_checks_required');
  }
  return BigInt(uid);
}

module.exports = { requirePosixOwnershipAndMode };
