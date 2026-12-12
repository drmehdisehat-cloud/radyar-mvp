'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const developmentServer = fs.readFileSync(path.join(root, 'backend/server.js'), 'utf8');
const reviewerGuide = fs.readFileSync(path.join(root, 'docs/REVIEWER-IDP-OWNER-INTEGRATION-FA.md'), 'utf8');
const { createConfiguredReviewReleaseHandler } = require('../backend/configured-review-release-handler.cjs');

test('unauthenticated development API never mounts the authenticated review-release route', () => {
  assert.doesNotMatch(
    developmentServer,
    /configured-review-release-handler|createConfiguredReviewReleaseHandler|\/api\/dadyar\/review-report/,
    'the loopback-only development API must not expose the signed reviewer release route'
  );
  assert.match(developmentServer, /const ALLOWED_MODES = new Set\(\[undefined, 'development'\]\)/);
  assert.match(developmentServer, /if \(deploymentModeBlocked\(\)\)/);
  assert.match(developmentServer, /Dadyar development API requires an explicit loopback TCP listener/);
});

test('signed reviewer release composition fails closed without owner-supplied OIDC identity configuration', () => {
  assert.throws(
    () => createConfiguredReviewReleaseHandler({}),
    /canonical HTTPS OIDC issuer is required/,
    'no default issuer, audience, signing keys or reviewer identity may be inferred'
  );
});

test('the owner handoff explicitly keeps the real reviewer IdP unconfigured and the public route unmounted', () => {
  assert.match(reviewerGuide, /\*\*وضعیت فعلی: NOT CONFIGURED\.\*\*/);
  assert.match(reviewerGuide, /backend\/server\.js` نباید مسیر عمومی گزارش بازبینی را ثبت کند/);
  assert.match(reviewerGuide, /API و گفت‌وگوی هوشمند عمومی خاموش می‌مانند/);
});
