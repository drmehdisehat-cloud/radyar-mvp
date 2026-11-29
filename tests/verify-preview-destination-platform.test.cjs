'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { verifyPreview } = require('../scripts/verify-preview-destination.cjs');

const originalPlatform = Object.getOwnPropertyDescriptor(process, 'platform');
const originalGeteuid = Object.getOwnPropertyDescriptor(process, 'geteuid');

function withRuntime(platform, geteuidValue, run) {
  try {
    Object.defineProperty(process, 'platform', { ...originalPlatform, value: platform });
    if (geteuidValue === 'missing') {
      Object.defineProperty(process, 'geteuid', {
        ...originalGeteuid,
        value: undefined
      });
    } else if (originalGeteuid) {
      Object.defineProperty(process, 'geteuid', originalGeteuid);
    }
    run();
  } finally {
    Object.defineProperty(process, 'platform', originalPlatform);
    if (originalGeteuid) Object.defineProperty(process, 'geteuid', originalGeteuid);
  }
}

test('destination verification rejects Windows before inspecting any path', () => {
  withRuntime('win32', 'available', () => {
    assert.throws(
      () => verifyPreview('', '', '', ''),
      /destination verification requires POSIX ownership and mode checks/
    );
  });
});

test('destination verification rejects a runtime without effective-UID support', () => {
  withRuntime('linux', 'missing', () => {
    assert.throws(
      () => verifyPreview('', '', '', ''),
      /destination verification requires POSIX ownership and mode checks/
    );
  });
});

test('Linux continues through the POSIX gate to normal source-pin validation', () => {
  withRuntime('linux', 'available', () => {
    assert.throws(
      () => verifyPreview('', '', '', ''),
      /expected reviewed source Git blob SHA-1 required/
    );
  });
});
